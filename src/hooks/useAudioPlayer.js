import { useState, useRef, useEffect, useCallback } from 'react';
import { PLAYLIST } from '../data/paperData';

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec <= 0) return '0:00';
  const mins = Math.floor(sec / 60);
  const secs = Math.floor(sec % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

export function useAudioPlayer() {
  const audioRef = useRef(null);
  const lastSrcRef = useRef(PLAYLIST[0].src);
  const handledSyncRef = useRef(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [errorMsg, setErrorMsg] = useState('');

  const track = PLAYLIST[currentIndex];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      audio.muted = false;
      audio.volume = volume;
    } catch {
      // iOS Safari treats audio.volume as read-only
    }
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (handledSyncRef.current) {
      handledSyncRef.current = false;
      lastSrcRef.current = track.src;
      return;
    }

    if (lastSrcRef.current !== track.src) {
      lastSrcRef.current = track.src;
      setCurrentTime(0);
      setDuration(0);
      setErrorMsg('');
      audio.load();
      if (isPlaying) {
        audio.play().catch((err) => {
          setIsPlaying(false);
          setErrorMsg(err?.message || 'Tap play to start audio.');
        });
      }
    } else if (audio.readyState >= 1 && Number.isFinite(audio.duration) && audio.duration > 0) {
      setDuration(audio.duration);
    }
  }, [currentIndex, track.src]); // eslint-disable-line react-hooks/exhaustive-deps

  const switchTrack = useCallback((delta) => {
    const nextIdx = (currentIndex + delta + PLAYLIST.length) % PLAYLIST.length;
    const nextItem = PLAYLIST[nextIdx];
    const audio = audioRef.current;

    setCurrentTime(0);
    setDuration(0);
    setErrorMsg('');

    if (audio && nextItem) {
      const shouldPlay = !audio.paused || audio.ended;
      handledSyncRef.current = true;
      audio.src = nextItem.src;
      if (shouldPlay) {
        const p = audio.play();
        if (p && typeof p.catch === 'function') {
          p.catch((err) => {
            setIsPlaying(false);
            setErrorMsg(err?.message || 'Tap play to start audio.');
          });
        }
      }
    }

    setCurrentIndex(nextIdx);
  }, [currentIndex]);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    setErrorMsg('');

    try {
      audio.muted = false;
      audio.volume = volume;
    } catch {
      // iOS Safari treats audio.volume as read-only
    }

    if (audio.paused) {
      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch((err) => {
          setIsPlaying(false);
          setErrorMsg(err?.message || 'Tap play again to start audio.');
        });
      }
    } else {
      audio.pause();
    }
  }, [volume]);

  const prevTrack = useCallback(() => switchTrack(-1), [switchTrack]);
  const nextTrack = useCallback(() => switchTrack(1), [switchTrack]);

  const seek = useCallback((pct) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
    const nextTime = (pct / 100) * audio.duration;
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  }, []);

  const progressPct = duration > 0 ? (currentTime / duration) * 100 : 0;

  return {
    audioRef,
    track,
    isPlaying,
    setIsPlaying,
    currentTimeFormatted: formatTime(currentTime),
    durationFormatted: formatTime(duration),
    progressPct,
    volume,
    setVolume,
    setCurrentTime,
    setDuration,
    errorMsg,
    setErrorMsg,
    togglePlay,
    prevTrack,
    nextTrack,
    seek,
  };
}
