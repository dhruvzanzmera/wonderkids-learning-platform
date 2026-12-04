import { Children } from 'react'

/*
 * Responsive collection layout:
 *  - phones: a horizontal, snap-scrolling carousel (keeps pages short)
 *  - md and up: a regular grid (`grid` prop holds the md+/lg column classes)
 */
export default function Rail({ children, grid = 'md:grid-cols-2 lg:grid-cols-3', label, item = 'w-[80%] sm:w-[46%]' }) {
  return (
    <div
      role="list"
      aria-label={label}
      className={`wk-rail -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-10 pt-4 sm:-mx-6 sm:px-6 md:mx-0 md:grid md:gap-6 md:overflow-visible md:px-0 md:pb-0 md:pt-0 ${grid}`}
    >
      {Children.map(children, (child) => (
        <div role="listitem" className={`flex shrink-0 snap-center flex-col ${item} md:w-auto`}>
          {child}
        </div>
      ))}
    </div>
  )
}
