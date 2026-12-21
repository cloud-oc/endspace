// Let Next.js emit the theme's recording with its other static assets.
export function recordingUrl() {
  return new URL('../interface.wav', import.meta.url).href
}
