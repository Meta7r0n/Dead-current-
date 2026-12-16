type Startup = {
  status: (label: string, percent: number) => void
  stopped: () => boolean
  ready: () => void
  fail: (label: string, reason: string) => void
}
declare global {
  interface Window {
    dcStartup: Startup
  }
}
export const boot = window.dcStartup
export const touchDevice =
  matchMedia('(pointer:coarse)').matches ||
  navigator.maxTouchPoints > 0 ||
  new URLSearchParams(location.search).get('touch') === '1'
export const lowBoot = new URLSearchParams(location.search).get('low') === '1'
export const compact = touchDevice || lowBoot
export async function phase(label: string, progress: number) {
  if (boot.stopped()) throw new Error('Startup interrupted')
  boot.status(label, progress)
  // Return control to the browser so it can paint before each CPU-intensive step.
  await new Promise<void>((resolve) => setTimeout(resolve, 20))
  if (boot.stopped()) throw new Error('Startup interrupted')
}
