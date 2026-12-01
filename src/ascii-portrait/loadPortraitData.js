let cachedPromise = null;

/**
 * Fetch and cache the Living ASCII Portrait cell dataset once per session.
 */
export function loadPortraitData() {
  if (!cachedPromise) {
    cachedPromise = fetch('/data/portrait-data.json').then((res) => {
      if (!res.ok) {
        throw new Error(`Failed to load portrait-data.json (${res.status})`);
      }
      return res.json();
    });
  }
  return cachedPromise;
}
