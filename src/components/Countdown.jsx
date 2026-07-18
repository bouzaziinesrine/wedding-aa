import { useState, useEffect } from 'react'

const TARGET = new Date(2026, 7, 8, 20, 0, 0)

function pad(n) {
  return n < 10 ? '0' + n : '' + n
}

function getTimeLeft() {
  const diff = TARGET - new Date()
  if (diff <= 0) return null
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    mins: Math.floor((diff % 3600000) / 60000),
    secs: Math.floor((diff % 60000) / 1000),
  }
}

export default function Countdown() {
  const [time, setTime] = useState(getTimeLeft)

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  if (!time) {
    return (
      <section id="countdown-section">
        <div className="wrap">
          <p className="section-eyebrow reveal">لم يتبقَّ الكثير</p>
          <h2 className="section-title reveal">العد التنازلي لليوم الموعود</h2>
          <div className="countdown-grid reveal">
            <p className="countdown-done">اليوم الموعود قد حان</p>
          </div>
        </div>
      </section>
    )
  }

  const cells = [
    { val: time.days, label: 'يوم' },
    { val: time.hours, label: 'ساعة' },
    { val: time.mins, label: 'دقيقة' },
    { val: time.secs, label: 'ثانية' },
  ]

  return (
    <section id="countdown-section">
      <div className="wrap">
        <p className="section-eyebrow reveal">لم يتبقَّ الكثير</p>
        <h2 className="section-title reveal">العد التنازلي لليوم الموعود</h2>
        <div className="countdown-grid reveal" role="timer" aria-live="polite" aria-label="العد التنازلي لموعد الزفاف">
          {cells.map((c) => (
            <div className="count-cell" key={c.label}>
              <div className="count-num">{pad(c.val)}</div>
              <div className="count-label">{c.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
