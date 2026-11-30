/*
 * Gently floats / bobs its children forever. Pure CSS (compositor-friendly),
 * so dozens of floating characters cost no JavaScript per frame.
 */
export default function Floating({ children, className = '', amplitude = 14, duration = 5, delay = 0, rotate = 3 }) {
  return (
    <div
      className={`wk-floating ${className}`}
      style={{ '--amp': `${-amplitude}px`, '--rot': `${rotate}deg`, animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
    >
      {children}
    </div>
  )
}
