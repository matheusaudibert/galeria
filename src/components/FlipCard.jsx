import { useState, useRef, useCallback, useEffect } from 'react'
import { createPortal } from 'react-dom'
import Description from './Description'
import Location from './Location'

export default function FlipCard({ src, description, location, flipped: controlledFlipped, onFlip }) {
  const [internalFlipped, setInternalFlipped] = useState(false)
  const flipped = controlledFlipped !== undefined ? controlledFlipped : internalFlipped
  const [fullscreen, setFullscreen] = useState(null)
  const imgRef = useRef(null)
  const hasDescription = !!description

  function handleClick(e) {
    e.stopPropagation()
    if (!hasDescription) return
    if (onFlip) onFlip()
    else setInternalFlipped((f) => !f)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      if (!hasDescription) return
      if (onFlip) onFlip()
      else setInternalFlipped((f) => !f)
    }
  }

  function openFullscreen(e) {
    e.stopPropagation()
    const rect = imgRef.current.getBoundingClientRect()
    setFullscreen({ rect, phase: 'enter' })
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setFullscreen((prev) => prev ? { ...prev, phase: 'active' } : null)
      })
    })
  }

  const closeFullscreen = useCallback(() => {
    if (!fullscreen || fullscreen.phase === 'exit') return
    const rect = imgRef.current.getBoundingClientRect()
    setFullscreen({ rect, phase: 'exit' })
    setTimeout(() => setFullscreen(null), 350)
  }, [fullscreen])

  useEffect(() => {
    if (!fullscreen) return
    function onKey(e) {
      if (e.key === 'Escape') {
        e.stopImmediatePropagation()
        closeFullscreen()
      }
    }
    document.addEventListener('keydown', onKey, true)
    return () => document.removeEventListener('keydown', onKey, true)
  }, [fullscreen, closeFullscreen])

  function getImageStyle() {
    if (!fullscreen) return {}
    const { rect, phase } = fullscreen

    if (phase === 'enter' || phase === 'exit') {
      return {
        position: 'fixed',
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
        transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
        borderRadius: '12px',
        zIndex: 2001,
        objectFit: 'cover',
      }
    }

    const vw = window.innerWidth
    const vh = window.innerHeight
    const imgAspect = rect.width / rect.height
    const maxW = vw * 0.9
    const maxH = vh * 0.9
    let w, h
    if (maxW / maxH > imgAspect) {
      h = maxH
      w = h * imgAspect
    } else {
      w = maxW
      h = w / imgAspect
    }

    return {
      position: 'fixed',
      top: (vh - h) / 2,
      left: (vw - w) / 2,
      width: w,
      height: h,
      transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
      borderRadius: '8px',
      zIndex: 2001,
      objectFit: 'contain',
    }
  }

  return (
    <div className={`flip-card-wrapper${hasDescription ? ' has-description' : ''}`}>
      <div
        className={`flip-card${flipped ? ' flipped' : ''}${!hasDescription ? ' no-flip' : ''}`}
        tabIndex={0}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
      >
        <div className="flip-card-inner">
          <div className="flip-card-front" style={fullscreen ? { borderColor: 'transparent' } : undefined}>
            <img ref={imgRef} src={src} alt="" loading="lazy" style={fullscreen ? { visibility: 'hidden' } : undefined} />
            <button className="fullscreen-btn" onClick={openFullscreen} aria-label="Tela cheia">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 3 21 3 21 9" />
                <polyline points="9 21 3 21 3 15" />
                <line x1="21" y1="3" x2="14" y2="10" />
                <line x1="3" y1="21" x2="10" y2="14" />
              </svg>
            </button>
          </div>
          {hasDescription && (
            <div className="flip-card-back">
              {Array.isArray(description)
                ? <Description parts={description} />
                : <p>{description}</p>
              }
              {location && <Location name={location.name} query={location.query} />}
            </div>
          )}
          {hasDescription && <div className="bookmark-marker" style={fullscreen ? { visibility: 'hidden' } : undefined} />}
        </div>
      </div>

      {fullscreen && createPortal(
        <>
          <div
            className={`fullscreen-backdrop${fullscreen.phase === 'active' ? ' active' : ''}`}
            onClick={closeFullscreen}
          />
          <img
            src={src}
            alt=""
            style={getImageStyle()}
            onClick={(e) => e.stopPropagation()}
          />
        </>,
        document.body
      )}
    </div>
  )
}
