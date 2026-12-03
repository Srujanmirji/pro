import { useSyncExternalStore } from 'react'

const query = '(prefers-reduced-motion: reduce)'
let preference: MediaQueryList | undefined

function getPreference() {
  return preference ??= window.matchMedia(query)
}

function subscribe(onChange: () => void) {
  const media = getPreference()
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

export default function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => getPreference().matches, () => true)
}
