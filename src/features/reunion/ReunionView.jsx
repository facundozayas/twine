import { useEffect, useState } from 'react'
import { T, getPartner } from '../../constants/index.js'
import Confetti from '../goals/components/Confetti.jsx'
import { REUNION } from './reunion.js'

const pad = n => String(n).padStart(2, '0')

function useNow() {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  return now
}

// Hearts drifting up behind the counter
const HEARTS = Array.from({ length: 14 }, (_, i) => ({
  left: (i * 37) % 100,
  delay: (i * 0.9) % 7,
  dur: 7 + (i % 5),
  size: 14 + (i % 4) * 6,
  ch: ['💕', '❤️', '💖', '💗', '🩷'][i % 5],
}))

function FloatingHearts() {
  return (
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', borderRadius: T.radius.xxl }}>
      {HEARTS.map((h, i) => (
        <span key={i} style={{
          position: 'absolute', bottom: -30, left: `${h.left}%`, fontSize: h.size, opacity: 0,
          animation: `heartFloat ${h.dur}s ease-in ${h.delay}s infinite`,
        }}>{h.ch}</span>
      ))}
    </div>
  )
}

function Unit({ value, label, color }) {
  return (
    <div style={{ flex: 1, background: T.surface2, border: `1px solid ${T.border}`, borderRadius: T.radius.lg, padding: '14px 4px 10px', textAlign: 'center' }}>
      <div className="mono" style={{ fontSize: 34, fontWeight: 500, color, lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 11, color: T.textMuted, marginTop: 6, textTransform: 'uppercase', letterSpacing: 1 }}>{label}</div>
    </div>
  )
}

export default function ReunionView({ currentUser }) {
  const now = useNow()
  const partner = getPartner(currentUser.id)
  const isJanina = currentUser.id === 'janina'
  const left = Math.max(0, REUNION.arrival.getTime() - now)
  const arrived = left === 0
  const [confetti, setConfetti] = useState(false)

  useEffect(() => { if (arrived) setConfetti(true) }, [arrived])

  const totalSec = Math.floor(left / 1000)
  const hours = Math.floor(totalSec / 3600)
  const minutes = Math.floor((totalSec % 3600) / 60)
  const seconds = totalSec % 60
  const totalMin = Math.ceil(left / 60000)

  const title = isJanina ? 'Until you land in Berlin' : `Until ${partner.name} is home`
  const color = partner.color // the person you're waiting for

  return (
    <div className="fade-up" style={{ paddingTop: 8 }}>
      <style>{`
        @keyframes heartFloat { 0% { transform: translateY(0) scale(0.8); opacity: 0; } 15% { opacity: 0.55; } 100% { transform: translateY(-460px) scale(1.15) rotate(12deg); opacity: 0; } }
        @keyframes heartBeat  { 0%,100% { transform: scale(1); } 15% { transform: scale(1.18); } 30% { transform: scale(1); } 45% { transform: scale(1.12); } }
      `}</style>

      <div style={{ position: 'relative', background: T.surface, border: `1px solid ${T.border}`, borderRadius: T.radius.xxl, padding: '28px 18px 24px', textAlign: 'center', overflow: 'hidden' }}>
        <FloatingHearts />
        <div style={{ position: 'relative' }}>
          <div style={{ fontSize: 64, animation: 'heartBeat 1.4s ease-in-out infinite', display: 'inline-block' }}>{arrived ? '💞' : '❤️'}</div>

          {arrived ? (
            <>
              <p className="display" style={{ fontSize: 32, marginTop: 8 }}>Together again</p>
              <p style={{ fontSize: 14, color: T.textMuted, marginTop: 6 }}>{isJanina ? 'Welcome home 🌸' : `${partner.name} is home 🌸`}</p>
            </>
          ) : (
            <>
              <p className="display" style={{ fontSize: 28, marginTop: 6 }}>{title}</p>
              <div style={{ display: 'flex', gap: 8, marginTop: 20 }}>
                <Unit value={hours} label="hours" color={color} />
                <Unit value={pad(minutes)} label="minutes" color={color} />
                <Unit value={pad(seconds)} label="seconds" color={color} />
              </div>
              <div style={{ marginTop: 16, padding: '12px', borderRadius: T.radius.lg, background: partner.colorSoft, border: `1px solid ${partner.colorBorder}` }}>
                <span className="mono" style={{ fontSize: 22, color }}>{totalMin.toLocaleString('en-US')}</span>
                <span style={{ fontSize: 13, color: T.textMuted }}> minutes in total 💕</span>
              </div>
            </>
          )}
        </div>
      </div>

      <div style={{ marginTop: 14, background: T.surface, border: `1px solid ${T.border}`, borderRadius: T.radius.xl, padding: '14px 16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <span style={{ fontSize: 12, color: T.textMuted }}>✈️ Lufthansa {REUNION.flight}</span>
          <span style={{ fontSize: 12, color: T.textMuted }}>{REUNION.dateLabel}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div className="mono" style={{ fontSize: 20 }}>{REUNION.departs}</div>
            <div style={{ fontSize: 12, color: T.textMuted }}>{REUNION.from}</div>
          </div>
          <div style={{ flex: 1, margin: '0 12px', borderTop: `1px dashed ${T.textDim}`, position: 'relative' }}>
            <span style={{ position: 'absolute', left: '50%', top: -11, transform: 'translateX(-50%)', fontSize: 14, background: T.surface, padding: '0 4px' }}>💗</span>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div className="mono" style={{ fontSize: 20, color }}>{REUNION.lands}</div>
            <div style={{ fontSize: 12, color: T.textMuted }}>{REUNION.to}</div>
          </div>
        </div>
        <p style={{ fontSize: 11, color: T.textDim, marginTop: 10 }}>Berlin time · scheduled landing</p>
      </div>

      {confetti && <Confetti onDone={() => setConfetti(false)} />}
    </div>
  )
}
