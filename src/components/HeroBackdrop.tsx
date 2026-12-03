import { motion } from 'motion/react'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'

// ponytail: three.js is ~140 KB gzip, split it so the shell paints first
const ServerField = lazy(() => import('./ServerField'))

const SLIDE_MS = 8000, FADE_S = 1.2, TICK = 100
const labels = ['Infraestrutura cloud', 'Datacenter']
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches

export function HeroBackdrop() {
  // single wall-clock; everything else is derived from it so no nested state updates
  const startRef = useRef(0)
  const [elapsed, setElapsed] = useState(0)
  useEffect(() => {
    if (reduced) return
    startRef.current = Date.now()
    const id = setInterval(() => setElapsed(Date.now() - startRef.current), TICK)
    return () => clearInterval(id)
  }, [])
  const go = (i: number) => {
    startRef.current = Date.now() - i * SLIDE_MS
    setElapsed(i * SLIDE_MS)
  }

  const active = Math.floor(elapsed / SLIDE_MS) % 2
  const progress = (elapsed % SLIDE_MS) / SLIDE_MS
  const showImage = active === 0
  const kb = showImage && !reduced

  return (
    <>
      {/* blurred filler so the full image can be shown with object-contain */}
      <img src="/hero-cloud.jpg" alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-70" />
      <motion.img
        src="/hero-cloud.jpg"
        alt=""
        animate={{ opacity: showImage ? 1 : 0, scale: kb ? 1.06 : 1, x: kb ? '-1.5%' : '0%' }}
        transition={{ opacity: { duration: FADE_S }, scale: { duration: SLIDE_MS / 1000 + FADE_S, ease: 'linear' }, x: { duration: SLIDE_MS / 1000 + FADE_S, ease: 'linear' } }}
        className="absolute inset-0 w-full h-full object-cover object-[60%_center] lg:object-contain lg:object-right"
      />
      {!reduced && (
        <motion.div animate={{ opacity: showImage ? 0 : 1 }} transition={{ duration: FADE_S }} className="absolute inset-0">
          <Suspense fallback={null}>
            <ServerField paused={showImage} />
          </Suspense>
        </motion.div>
      )}

      {!reduced && (
        <div className="absolute bottom-20 right-5 lg:right-8 z-20 flex items-center gap-2" role="group" aria-label="Cena de fundo">
          {labels.map((l, i) => (
            <button
              key={l}
              type="button"
              aria-label={l}
              aria-pressed={active === i}
              onClick={() => go(i)}
              className="relative h-1.5 rounded-full bg-white/25 overflow-hidden transition-[width] duration-300"
              style={{ width: active === i ? 40 : 14 }}
            >
              {active === i && <span className="absolute inset-y-0 left-0 bg-white/90" style={{ width: `${progress * 100}%` }} />}
            </button>
          ))}
        </div>
      )}
    </>
  )
}
