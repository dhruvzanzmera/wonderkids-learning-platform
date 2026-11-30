import { useCallback, useRef, useState } from 'react'

/*
 * Drives an auth-page mascot from form focus:
 *  - password focused  → covers its eyes ("I won't peek!")
 *  - password revealed → surprised ("Oops, I can see it!")
 *  - other field       → happy, with a hint for that field
 *  - flash(mood, say)  → temporary reaction (e.g. error or success)
 */
export function useMascot(idle = 'Hi! Let’s get started!', hints = {}) {
  const [focus, setFocus] = useState(null)
  const [peek, setPeek] = useState(false)
  const [flashState, setFlash] = useState(null)
  const timer = useRef(null)

  const flash = useCallback((mood, say, ms = 2200) => {
    clearTimeout(timer.current)
    setFlash({ mood, say })
    timer.current = setTimeout(() => setFlash(null), ms)
  }, [])

  const field = (name) => ({
    onFocus: () => setFocus(name),
    onBlur: () => setFocus((f) => (f === name ? null : f)),
  })

  const password = (name = 'password') => ({
    ...field(name),
    onShowChange: setPeek,
  })

  let mood = 'smile'
  let say = idle
  if (focus && focus.startsWith('password')) {
    mood = peek ? 'wow' : 'cover'
    say = peek ? 'Oops, I can see it!' : 'Don’t worry, I won’t peek!'
  } else if (focus) {
    mood = 'happy'
    say = hints[focus] ?? idle
  }
  if (flashState) ({ mood, say } = flashState)

  return { mood, say, field, password, flash }
}
