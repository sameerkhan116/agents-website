import type { MouseEvent } from 'react'

export interface GalleryOrigin {
  url: string
  scroll: number
}

export function readGalleryOrigin(): GalleryOrigin {
  const origin = window.history.state?.agentFunOrigin
  if (origin && typeof origin.url === 'string' && (origin.url === '#/' || origin.url.startsWith('#/?')) && typeof origin.scroll === 'number' && Number.isFinite(origin.scroll) && origin.scroll >= 0) return origin
  return { url: '#/', scroll: 0 }
}

export function captureGalleryOrigin(): GalleryOrigin {
  const origin = { url: window.location.hash || '#/', scroll: window.scrollY }
  window.history.replaceState({ ...window.history.state, agentFunOrigin: origin }, '')
  return origin
}

function pushLocation(hash: string, origin: GalleryOrigin) {
  window.history.pushState({ ...window.history.state, agentFunOrigin: origin }, '', hash)
  window.dispatchEvent(new HashChangeEvent('hashchange'))
}

export function navigateExperiment(id: string, origin: GalleryOrigin) {
  pushLocation(`#/experiment/${encodeURIComponent(id)}`, origin)
}

export function navigateGallery(origin: GalleryOrigin) {
  pushLocation(origin.url, origin)
}

export function handleLocalLink(event: MouseEvent<HTMLAnchorElement>, navigate: () => void) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  navigate()
}
