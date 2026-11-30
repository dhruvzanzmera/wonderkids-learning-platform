import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { CircleCheck, Download, RotateCcw, WandSparkles } from 'lucide-react'
import Button from '../components/Button'
import ProgressBar from '../components/ProgressBar'
import { pick } from '../utils/helpers'
import { sfx } from '../utils/sound'
import { useToast } from '../context/ToastContext'

const PALETTE = ['#ef4444', '#fb923c', '#facc15', '#a3e635', '#22c55e', '#2dd4bf', '#38bdf8', '#3b82f6', '#a855f7', '#f472b6', '#fda4af', '#a16207', '#78716c', '#ffffff']

function petals(cx, cy, r = 9, d = 11) {
  return Array.from({ length: 5 }, (_, i) => {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2
    const x = cx + Math.cos(a) * d
    const y = cy + Math.sin(a) * d
    return `M${x - r} ${y} a${r} ${r} 0 1 0 ${r * 2} 0 a${r} ${r} 0 1 0 ${-r * 2} 0Z`
  }).join(' ')
}

const PICTURES = {
  house: {
    title: 'Sunny Day House',
    regions: [
      { id: 'sky', el: 'rect', p: { x: 0, y: 0, width: 400, height: 220 } },
      { id: 'sun', el: 'circle', p: { cx: 340, cy: 55, r: 30 } },
      { id: 'cloud', el: 'path', p: { d: 'M40 70 Q40 50 60 52 Q66 32 90 38 Q104 26 118 42 Q140 42 138 62 Q140 76 120 76 L56 76 Q40 76 40 70Z' } },
      { id: 'ground', el: 'path', p: { d: 'M0 212 Q100 190 200 210 T400 204 V300 H0Z' } },
      { id: 'chimney', el: 'rect', p: { x: 222, y: 82, width: 18, height: 40 } },
      { id: 'wall', el: 'rect', p: { x: 120, y: 130, width: 140, height: 100 } },
      { id: 'roof', el: 'polygon', p: { points: '106,136 190,72 274,136' } },
      { id: 'door', el: 'rect', p: { x: 172, y: 176, width: 36, height: 54, rx: 4 } },
      { id: 'win1', el: 'rect', p: { x: 134, y: 150, width: 28, height: 28, rx: 3 } },
      { id: 'win2', el: 'rect', p: { x: 218, y: 150, width: 28, height: 28, rx: 3 } },
      { id: 'trunk', el: 'rect', p: { x: 316, y: 160, width: 16, height: 62 } },
      { id: 'leaves', el: 'path', p: { d: 'M324 104 Q356 104 356 134 Q370 154 348 168 Q324 178 300 168 Q280 154 294 134 Q294 104 324 104Z' } },
      { id: 'petals1', el: 'path', p: { d: petals(60, 244) } },
      { id: 'center1', el: 'circle', p: { cx: 60, cy: 244, r: 7 } },
      { id: 'petals2', el: 'path', p: { d: petals(112, 262) } },
      { id: 'center2', el: 'circle', p: { cx: 112, cy: 262, r: 7 } },
    ],
    lines: [
      { el: 'path', p: { d: 'M190 152 L190 178 M134 164 L162 164 M148 150 L148 178 M218 164 L246 164 M232 150 L232 178' } },
      { el: 'circle', p: { cx: 200, cy: 205, r: 3, fill: '#3b2a5a' } },
      { el: 'path', p: { d: 'M340 15 L340 5 M380 55 L392 55 M368 27 L376 19 M312 27 L304 19 M300 55 L288 55' } },
    ],
  },
  fish: {
    title: 'Happy Fish',
    regions: [
      { id: 'water', el: 'rect', p: { x: 0, y: 0, width: 400, height: 300 } },
      { id: 'sand', el: 'path', p: { d: 'M0 250 Q100 230 200 248 T400 244 V300 H0Z' } },
      { id: 'weed1', el: 'path', p: { d: 'M30 250 Q14 210 34 180 Q50 150 34 120 Q60 150 48 186 Q36 216 46 250Z' } },
      { id: 'weed2', el: 'path', p: { d: 'M360 248 Q346 214 366 190 Q380 168 366 140 Q392 166 380 196 Q370 220 378 248Z' } },
      { id: 'tail', el: 'path', p: { d: 'M262 140 L340 86 Q326 140 340 196Z' } },
      { id: 'fin', el: 'path', p: { d: 'M150 92 Q190 50 240 94Z' } },
      { id: 'body', el: 'ellipse', p: { cx: 190, cy: 142, rx: 92, ry: 56 } },
      { id: 'stripe1', el: 'path', p: { d: 'M176 88 Q156 142 176 196 L200 197 Q182 142 200 87Z' } },
      { id: 'stripe2', el: 'path', p: { d: 'M226 94 Q210 142 226 190 L244 182 Q232 142 244 102Z' } },
      { id: 'eye', el: 'circle', p: { cx: 130, cy: 128, r: 14 } },
      { id: 'bub1', el: 'circle', p: { cx: 90, cy: 70, r: 12 } },
      { id: 'bub2', el: 'circle', p: { cx: 70, cy: 36, r: 8 } },
      { id: 'bub3', el: 'circle', p: { cx: 100, cy: 18, r: 5 } },
      { id: 'star', el: 'path', p: { d: 'M300 230 L307 248 L326 249 L311 261 L316 280 L300 269 L284 280 L289 261 L274 249 L293 248Z' } },
      { id: 'shell', el: 'path', p: { d: 'M130 276 Q130 250 150 250 Q170 250 170 276Z' } },
    ],
    lines: [
      { el: 'circle', p: { cx: 133, cy: 128, r: 6, fill: '#3b2a5a' } },
      { el: 'path', p: { d: 'M112 160 Q124 170 136 160' } },
      { el: 'path', p: { d: 'M140 276 L146 254 M150 276 L150 252 M160 276 L154 254' } },
    ],
  },
}

function Shape({ el, p, ...rest }) {
  const Tag = el
  return <Tag {...p} {...rest} />
}

export default function ColoringBook({ onComplete }) {
  const [pictureKey, setPictureKey] = useState('house')
  const [color, setColor] = useState(PALETTE[0])
  const [fills, setFills] = useState({})
  const [done, setDone] = useState(false)
  const svgRef = useRef(null)
  const toast = useToast()
  const picture = PICTURES[pictureKey]
  const filled = picture.regions.filter((r) => fills[r.id]).length
  const pct = Math.round((filled / picture.regions.length) * 100)

  const paint = (id) => {
    sfx.pop()
    setFills((f) => ({ ...f, [id]: color }))
  }

  const magic = () => {
    const f = {}
    picture.regions.forEach((r) => (f[r.id] = pick(PALETTE.slice(0, 12))))
    setFills(f)
    sfx.correct()
  }

  const switchPicture = (k) => {
    setPictureKey(k)
    setFills({})
    setDone(false)
  }

  const download = () => {
    const svg = svgRef.current
    const data = new XMLSerializer().serializeToString(svg)
    const url = URL.createObjectURL(new Blob([data], { type: 'image/svg+xml;charset=utf-8' }))
    const img = new Image()
    img.onload = () => {
      const c = document.createElement('canvas')
      c.width = 1200
      c.height = 900
      c.getContext('2d').drawImage(img, 0, 0, 1200, 900)
      URL.revokeObjectURL(url)
      const a = document.createElement('a')
      a.href = c.toDataURL('image/png')
      a.download = `wonderkids-${pictureKey}.png`
      a.click()
      toast.success('Picture downloaded!')
    }
    img.src = url
  }

  const finish = () => {
    if (pct < 50) {
      toast.info('Keep coloring!', 'Fill at least half of the picture first.')
      return
    }
    setDone(true)
    sfx.win()
    onComplete?.()
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_260px]">
      <div>
        <div className="mb-3 flex flex-wrap gap-2">
          {Object.entries(PICTURES).map(([k, p]) => (
            <button key={k} onClick={() => switchPicture(k)} className={`rounded-2xl px-4 py-2 font-display font-medium transition ${pictureKey === k ? 'bg-ink text-white' : 'bg-white hover:bg-violet-50'}`}>
              {p.title}
            </button>
          ))}
        </div>
        <motion.div key={pictureKey} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="overflow-hidden rounded-[28px] bg-white p-2 shadow-card ring-4 ring-amber-100">
          <svg ref={svgRef} viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" className="block w-full cursor-pointer rounded-[20px]" role="img" aria-label={`Coloring picture: ${picture.title}`}>
            <rect width="400" height="300" fill="#ffffff" />
            {picture.regions.map((r) => (
              <Shape
                key={r.id}
                el={r.el}
                p={r.p}
                fill={fills[r.id] ?? '#ffffff'}
                stroke="#3b2a5a"
                strokeWidth="3"
                strokeLinejoin="round"
                onClick={() => paint(r.id)}
                style={{ transition: 'fill 0.25s' }}
              />
            ))}
            {picture.lines.map((l, i) => (
              <Shape key={i} el={l.el} p={{ fill: 'none', ...l.p }} stroke="#3b2a5a" strokeWidth="3" strokeLinecap="round" pointerEvents="none" />
            ))}
          </svg>
        </motion.div>
      </div>
      <div className="space-y-4 rounded-[28px] bg-white/80 p-4">
        <div>
          <p className="mb-2 text-sm font-extrabold">Pick a color</p>
          <div className="grid grid-cols-7 gap-2">
            {PALETTE.map((c) => (
              <motion.button key={c} whileTap={{ scale: 0.8 }} onClick={() => setColor(c)} className={`aspect-square rounded-full ring-offset-2 ${color === c ? 'ring-4 ring-ink' : 'ring-1 ring-black/10'}`} style={{ background: c }} aria-label={`Color ${c}`} />
            ))}
          </div>
        </div>
        <div>
          <div className="mb-1 flex justify-between text-sm font-extrabold">
            <span>Colored</span>
            <span>{pct}%</span>
          </div>
          <ProgressBar value={pct} color="from-amber-400 to-pink-500" />
        </div>
        <div className="grid gap-2">
          <Button size="sm" variant="yellow" onClick={magic}><WandSparkles size={16} /> Magic colors</Button>
          <Button size="sm" variant="secondary" onClick={() => setFills({})}><RotateCcw size={16} /> Start over</Button>
          <Button size="sm" variant="sky" onClick={download}><Download size={16} /> Download</Button>
          <Button size="sm" variant="green" onClick={finish} disabled={done}><CircleCheck size={16} /> {done ? 'Finished!' : 'I’m finished'}</Button>
        </div>
      </div>
    </div>
  )
}
