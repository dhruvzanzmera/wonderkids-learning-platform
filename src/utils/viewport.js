import { useEffect, useRef, useState } from 'react'

/*
 * Shared IntersectionObserver pools so dozens of Reveal blocks, ProgressRings,
 * CountUps and animated cards share just two browser observers instead of
 * instantiating one per component.
 */

const revealCallbacks = new WeakMap()
let revealObserver = null

function getRevealObserver() {
  if (revealObserver || typeof IntersectionObserver === 'undefined') return revealObserver
  revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const cb = revealCallbacks.get(entry.target)
        revealCallbacks.delete(entry.target)
        revealObserver.unobserve(entry.target)
        cb?.()
      }
    },
    { threshold: 0.08, rootMargin: '40px 0px' },
  )
  return revealObserver
}

export function observeOnce(el, onEnter) {
  if (!el) return () => {}
  const io = getRevealObserver()
  if (!io) {
    onEnter()
    return () => {}
  }
  revealCallbacks.set(el, onEnter)
  io.observe(el)
  return () => {
    revealCallbacks.delete(el)
    io.unobserve(el)
  }
}

const visCallbacks = new WeakMap()
let visObserver = null

function getVisObserver() {
  if (visObserver || typeof IntersectionObserver === 'undefined') return visObserver
  visObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const cb = visCallbacks.get(entry.target)
        cb?.(entry.isIntersecting)
      }
    },
    { rootMargin: '140px 0px' },
  )
  return visObserver
}

/* Tracks whether an element is near/in the viewport to pause off-screen animations. */
export function useInViewport(initial = true) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(initial)

  useEffect(() => {
    const el = ref.current
    const io = getVisObserver()
    if (!el || !io) return
    visCallbacks.set(el, setVisible)
    io.observe(el)
    return () => {
      visCallbacks.delete(el)
      io.unobserve(el)
    }
  }, [])

  return [ref, visible]
}
