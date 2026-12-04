/* Cartoon speech bubble; re-animates via CSS whenever `text` changes. */
export default function SpeechBubble({ text, className = '', tail = 'bottom-left' }) {
  const tailCls = {
    'bottom-left': 'left-8 -bottom-2.5',
    'bottom-right': 'right-8 -bottom-2.5',
    'bottom-center': 'left-1/2 -translate-x-1/2 -bottom-2.5',
  }[tail]
  return (
    <div
      key={text}
      className={`wk-bubble-in relative w-max max-w-[240px] rounded-3xl bg-white px-4 py-2.5 font-display text-base font-medium text-ink shadow-card ring-2 ring-violet-100 ${className}`}
    >
      {text}
      <span className={`absolute h-5 w-5 rotate-45 rounded-sm bg-white ring-2 ring-violet-100 [clip-path:polygon(100%_0,100%_100%,0_100%)] ${tailCls}`} />
    </div>
  )
}
