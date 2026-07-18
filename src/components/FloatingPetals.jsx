import { useState, useEffect, useRef, useCallback } from 'react'

const PETAL_IMGS = ['/images/petal.png', '/images/petal1.png', '/images/petal2.png']
const MAX_PETALS = 30

export default function FloatingPetals() {
  const layerRef = useRef(null)
  const [visible, setVisible] = useState(false)
  const countRef = useRef(0)
  const visibleRef = useRef(false)

  useEffect(() => {
    visibleRef.current = visible
  }, [visible])

  const checkPetals = useCallback(() => {
    const hero = document.getElementById('hero')
    if (!hero) return
    const rect = hero.getBoundingClientRect()
    setVisible(rect.bottom < window.innerHeight * 0.5)
  }, [])

  useEffect(() => {
    checkPetals()
    window.addEventListener('scroll', checkPetals, { passive: true })
    return () => window.removeEventListener('scroll', checkPetals)
  }, [checkPetals])

  useEffect(() => {
    const id = setInterval(() => {
      if (!visibleRef.current || !layerRef.current) return
      if (countRef.current >= MAX_PETALS) return

      const img = new Image()
      img.src = PETAL_IMGS[Math.floor(Math.random() * PETAL_IMGS.length)]
      img.className = 'float-petal'
      img.style.left = Math.random() * 100 + 'vw'
      img.style.width = (45 + Math.random() * 55) + 'px'
      img.style.animationDuration = (6 + Math.random() * 5) + 's'
      img.style.top = (-100 - Math.random() * 200) + 'px'

      countRef.current++
      layerRef.current.appendChild(img)

      let removed = false
      function remove() {
        if (!removed) {
          removed = true
          countRef.current--
          if (img.parentNode) img.parentNode.removeChild(img)
        }
      }
      img.addEventListener('animationend', remove)
      setTimeout(remove, 15000)
    }, 800)

    return () => clearInterval(id)
  }, [])

  return (
    <div
      ref={layerRef}
      className={`float-layer${visible ? ' visible' : ''}`}
    />
  )
}
