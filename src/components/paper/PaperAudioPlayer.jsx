import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import { ExternalLinkIcon } from './PaperIcons';

function VolumeIcon({ volume }) {
  return (
    <svg width="18" height="18" viewBox="0 0 29 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      {volume === 0 ? (
        <>
          <line x1="23" y1="9" x2="17" y2="15" />
          <line x1="17" y1="9" x2="23" y2="15" />
        </>
      ) : (
        <>
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          {volume >= 0.33 && <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />}
          {volume >= 0.66 && <path d="M22.6 1.4a15 15 0 0 1 0 21.2" />}
        </>
      )}
    </svg>
  );
}

export function PaperAudioPlayer() {
  const {
    audioRef,
    track,
    isPlaying,
    setIsPlaying,
    currentTimeFormatted,
    durationFormatted,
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
  } = useAudioPlayer();

  return (
    <>
      <section className="nadrilleno-player">
        <div className="nadrilleno-container">
          <img src={track.cover} alt={`${track.title} COVER`} className="nadrilleno-cover" />
          <div className="nadrilleno-content">
            <div className="nadrilleno-header">
              <span className="nadrilleno-label text-primary">NOW PLAYING</span>
            </div>
            <div className="nadrilleno-track">
              <h3 className="nadrilleno-title">{track.title}</h3>
              <p className="nadrilleno-artist">{track.artist}</p>
            </div>

            <div className="nadrilleno-progress-area">
              <span className="nadrilleno-time">{currentTimeFormatted}</span>
              <input
                type="range"
                className="nadrilleno-slider"
                min="0"
                max="100"
                step="0.01"
                value={progressPct}
                onChange={(e) => seek(parseFloat(e.target.value))}
              />
              <span className="nadrilleno-time">{durationFormatted}</span>
            </div>

            <div className="nadrilleno-footer">
              <span className="nadrilleno-label-small flex gap-3">
                CONNECT WITH MUSIC -
                <a
                  href="https://open.spotify.com/user/31xhbiq4onpk5vw6tdibvb3gkz54?si=ca1c1e7be55345fc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline flex gap-2 items-center"
                >
                  SPOTIFY
                  <ExternalLinkIcon size={12} />
                </a>
              </span>
            </div>

            <div className="nadrilleno-controls flex items-center justify-between">
              <div>
                <button type="button" onClick={prevTrack} className="nadrilleno-icon-btn" title="Anterior">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="19 20 9 12 19 4 19 20" />
                    <line x1="5" y1="19" x2="5" y2="5" />
                  </svg>
                </button>
                <button type="button" onClick={togglePlay} className="nadrilleno-icon-btn play-btn" title="Reproducir/Pausar">
                  {isPlaying ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="6" y="4" width="4" height="16" />
                      <rect x="14" y="4" width="4" height="16" />
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                  )}
                </button>
                <button type="button" onClick={nextTrack} className="nadrilleno-icon-btn" title="Siguiente">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="5 4 15 12 5 20 5 4" />
                    <line x1="19" y1="5" x2="19" y2="19" />
                  </svg>
                </button>
              </div>

              <div className="nadrilleno-volume">
                <VolumeIcon volume={volume} />
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  className="nadrilleno-volume-slider"
                />
              </div>
            </div>
          </div>
        </div>

        <audio
          ref={audioRef}
          src={track.src}
          preload="metadata"
          playsInline
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          onDurationChange={(e) => setDuration(e.currentTarget.duration)}
          onCanPlay={(e) => setDuration(e.currentTarget.duration)}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onError={() => setErrorMsg(`Could not load audio track (${track.src})`)}
          onEnded={nextTrack}
        />
        {errorMsg && (
          <p className="text-center text-xs font-mono text-red-600 mt-3">{errorMsg}</p>
        )}
      </section>

      <p className="text-center text-xs font-mono text-muted-foreground/60 mt-12">
        © 2026{' '}
        <a href="https://github.com/udaysai12" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
          udaysaisetti
        </a>
      </p>
    </>
  );
}
