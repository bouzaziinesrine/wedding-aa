import { useState, useEffect, useRef, useCallback } from 'react'

export default function MusicPlayer() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  const setIcon = useCallback((p) => setPlaying(p), [])

  useEffect(() => {
    const music = audioRef.current
    if (!music) return

    function startMusic() {
      if (music.paused === false || music.ended) {
        // already playing, do nothing
      }
      music.muted = false
      music.play().then(() => {
        setIcon(true)
        try { localStorage.setItem('wedding-music', 'on') } catch (e) {}
      }).catch(() => {})
    }

    function onFirstGesture() {
      document.removeEventListener('click', onFirstGesture)
      document.removeEventListener('touchstart', onFirstGesture)
      startMusic()
    }
    document.addEventListener('click', onFirstGesture)
    document.addEventListener('touchstart', onFirstGesture)

    function onVisibility() {
      if (document.hidden) {
        if (!music.paused) music.pause()
      } else {
        let pref = ''
        try { pref = localStorage.getItem('wedding-music') } catch (e) {}
        if (pref !== 'off') {
          music.play().then(() => setIcon(true)).catch(() => {})
        }
      }
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      document.removeEventListener('click', onFirstGesture)
      document.removeEventListener('touchstart', onFirstGesture)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [setIcon])

  function toggle() {
    const music = audioRef.current
    if (!music) return
    if (playing) {
      music.pause()
      setPlaying(false)
      try { localStorage.setItem('wedding-music', 'off') } catch (e) {}
    } else {
      music.muted = false
      music.play().then(() => {
        setPlaying(true)
        try { localStorage.setItem('wedding-music', 'on') } catch (e) {}
      }).catch(() => {})
    }
  }

  return (
    <>
      <audio ref={audioRef} src="/audio/wedding-music1.mp3" loop autoPlay muted playsInline />
      <button className="music-toggle" aria-label="تشغيل/إيقاف الموسيقى" onClick={toggle}>
        <svg className="icon-play" viewBox="0 0 24 24" fill="currentColor" style={{ display: playing ? 'none' : 'block' }}>
          <path d="M8 5v14l11-7z" />
        </svg>
        <svg className="icon-pause" viewBox="0 0 24 24" fill="currentColor" style={{ display: playing ? 'block' : 'none' }}>
          <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
        </svg>
      </button>
    </>
  )
}
