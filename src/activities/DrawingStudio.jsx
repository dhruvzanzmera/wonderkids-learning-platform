import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Brush, Download, Eraser, Save, Trash, Undo2, Images, X } from 'lucide-react'
import Button from '../components/Button'
import { readJSON, writeJSON } from '../utils/storage'
import { useToast } from '../context/ToastContext'

const COLORS = ['#3b2a5a', '#ef4444', '#fb923c', '#facc15', '#22c55e', '#06b6d4', '#3b82f6', '#a855f7', '#f472b6', '#a16207', '#ffffff']
const SIZES = [4, 10, 18, 30]
const STAMPS = ['★', '♥', '☀', '✿', '☁']
const W = 960
const H = 600

export default function DrawingStudio({ onComplete }) {
  const canvasRef = useRef(null)
  const drawing = useRef(false)
  const last = useRef(null)
  const history = useRef([])
  const [color, setColor] = useState(COLORS[1])
  const [size, setSize] = useState(10)
  const [tool, setTool] = useState('brush')
  const [stamp, setStamp] = useState(STAMPS[0])
  const [gallery, setGallery] = useState(() => readJSON('gallery', []))
  const toast = useToast()

  const ctx = () => canvasRef.current.getContext('2d')

  const fillWhite = useCallback(() => {
    const c = ctx()
    c.fillStyle = '#ffffff'
    c.fillRect(0, 0, W, H)
  }, [])

  useEffect(() => {
    fillWhite()
  }, [fillWhite])

  const snapshot = () => {
    history.current = [...history.current.slice(-19), ctx().getImageData(0, 0, W, H)]
  }

  const pos = (e) => {
    const rect = canvasRef.current.getBoundingClientRect()
    return { x: ((e.clientX - rect.left) / rect.width) * W, y: ((e.clientY - rect.top) / rect.height) * H }
  }

  const down = (e) => {
    e.preventDefault()
    canvasRef.current.setPointerCapture?.(e.pointerId)
    snapshot()
    const p = pos(e)
    if (tool === 'stamp') {
      const c = ctx()
      c.font = `${size * 4 + 20}px "Fredoka", sans-serif`
      c.fillStyle = color
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      c.fillText(stamp, p.x, p.y)
      return
    }
    drawing.current = true
    last.current = p
    const c = ctx()
    c.beginPath()
    c.fillStyle = tool === 'eraser' ? '#ffffff' : color
    c.arc(p.x, p.y, size / 2, 0, Math.PI * 2)
    c.fill()
  }

  const move = (e) => {
    if (!drawing.current) return
    const p = pos(e)
    const c = ctx()
    c.strokeStyle = tool === 'eraser' ? '#ffffff' : color
    c.lineWidth = size
    c.lineCap = 'round'
    c.lineJoin = 'round'
    c.beginPath()
    c.moveTo(last.current.x, last.current.y)
    c.lineTo(p.x, p.y)
    c.stroke()
    last.current = p
  }

  const up = () => {
    drawing.current = false
  }

  const undo = () => {
    const prev = history.current.pop()
    if (prev) ctx().putImageData(prev, 0, 0)
    else toast.info('Nothing to undo', 'Start drawing something amazing!')
  }

  const clear = () => {
    snapshot()
    fillWhite()
  }

  const download = () => {
    const a = document.createElement('a')
    a.href = canvasRef.current.toDataURL('image/png')
    a.download = 'wonderkids-drawing.png'
    a.click()
    toast.success('Drawing downloaded!', 'Find it in your downloads folder.')
  }

  const save = () => {
    // Save a small JPEG thumbnail so LocalStorage does not fill up.
    const thumb = document.createElement('canvas')
    thumb.width = 320
    thumb.height = 200
    thumb.getContext('2d').drawImage(canvasRef.current, 0, 0, 320, 200)
    const item = { id: Date.now(), src: thumb.toDataURL('image/jpeg', 0.75) }
    const next = [item, ...gallery].slice(0, 8)
    if (!writeJSON('gallery', next)) {
      toast.error('Gallery is full', 'Delete an old drawing to save a new one.')
      return
    }
    setGallery(next)
    toast.success('Saved to your gallery!')
    onComplete?.()
  }

  const remove = (id) => {
    const next = gallery.filter((g) => g.id !== id)
    setGallery(next)
    writeJSON('gallery', next)
  }

  const tools = [
    { id: 'brush', label: 'Brush', icon: Brush },
    { id: 'eraser', label: 'Eraser', icon: Eraser },
    { id: 'stamp', label: 'Stickers', icon: null },
  ]

  return (
    <div>
      <div className="grid gap-5 lg:grid-cols-[1fr_250px]">
        <div className="overflow-hidden rounded-[28px] bg-white p-2 shadow-card ring-4 ring-pink-100">
          <canvas
            ref={canvasRef}
            width={W}
            height={H}
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={up}
            onPointerLeave={up}
            className="block aspect-[8/5] w-full cursor-crosshair touch-none rounded-[20px]"
            aria-label="Drawing canvas"
          />
        </div>
        <div className="space-y-4 rounded-[28px] bg-white/80 p-4">
          <div>
            <p className="mb-2 text-sm font-extrabold">Tool</p>
            <div className="grid grid-cols-3 gap-2">
              {tools.map((t) => (
                <button key={t.id} onClick={() => setTool(t.id)} className={`flex flex-col items-center gap-1 rounded-2xl py-2 text-xs font-extrabold transition ${tool === t.id ? 'bg-pink-500 text-white' : 'bg-violet-50 hover:bg-violet-100'}`}>
                  {t.icon ? <t.icon size={18} /> : <span className="text-lg leading-none">★</span>}
                  {t.label}
                </button>
              ))}
            </div>
          </div>
          {tool === 'stamp' && (
            <div>
              <p className="mb-2 text-sm font-extrabold">Sticker</p>
              <div className="flex flex-wrap gap-2">
                {STAMPS.map((s) => (
                  <button key={s} onClick={() => setStamp(s)} className={`grid h-10 w-10 place-items-center rounded-xl text-xl ${stamp === s ? 'bg-pink-500 text-white' : 'bg-violet-50'}`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div>
            <p className="mb-2 text-sm font-extrabold">Color</p>
            <div className="grid grid-cols-6 gap-2">
              {COLORS.map((c) => (
                <motion.button
                  key={c}
                  whileTap={{ scale: 0.85 }}
                  onClick={() => {
                    setColor(c)
                    if (tool === 'eraser') setTool('brush')
                  }}
                  className={`aspect-square rounded-full ring-offset-2 transition ${color === c ? 'ring-4 ring-ink' : 'ring-1 ring-black/10'}`}
                  style={{ background: c }}
                  aria-label={`Color ${c}`}
                />
              ))}
            </div>
          </div>
          <div>
            <p className="mb-2 text-sm font-extrabold">Size</p>
            <div className="flex items-center gap-2">
              {SIZES.map((s) => (
                <button key={s} onClick={() => setSize(s)} className={`grid h-11 flex-1 place-items-center rounded-2xl ${size === s ? 'bg-violet-500' : 'bg-violet-50 hover:bg-violet-100'}`} aria-label={`Brush size ${s}`}>
                  <span className="rounded-full" style={{ width: Math.min(s, 26), height: Math.min(s, 26), background: size === s ? '#fff' : '#3b2a5a' }} />
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button size="sm" variant="secondary" onClick={undo}><Undo2 size={16} /> Undo</Button>
            <Button size="sm" variant="danger" onClick={clear}><Trash size={16} /> Clear</Button>
            <Button size="sm" variant="sky" onClick={download}><Download size={16} /> Download</Button>
            <Button size="sm" variant="green" onClick={save}><Save size={16} /> Save</Button>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="mb-3 flex items-center gap-2 text-2xl font-semibold"><Images className="text-pink-500" /> My gallery</h3>
        {gallery.length === 0 ? (
          <p className="rounded-3xl bg-white/70 p-6 text-center font-semibold text-ink-soft">Your saved drawings will appear here. Press “Save” to add one!</p>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {gallery.map((g) => (
              <motion.div key={g.id} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="group relative overflow-hidden rounded-2xl bg-white p-1.5 shadow-soft">
                <img src={g.src} alt="Saved drawing" className="aspect-[8/5] w-full rounded-xl object-cover" />
                <button onClick={() => remove(g.id)} className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-rose-500 shadow transition sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100" aria-label="Delete drawing">
                  <X size={16} />
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
