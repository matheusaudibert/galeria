import { useEffect, useCallback, useState } from 'react'
import { motion, AnimatePresence, useDragControls } from 'motion/react'
import FlipCard from './FlipCard'
import Description from './Description'
import { formatDate, useT, localize } from '../i18n'

export default function Modal({ post, open, onClose }) {
  const basePath = `/photos/${post.folder}/`
  const controls = useDragControls()
  const t = useT()
  const [flippedSet, setFlippedSet] = useState(new Set())

  function toggleFlip(file) {
    setFlippedSet((prev) => {
      const next = new Set(prev)
      if (next.has(file)) next.delete(file)
      else next.add(file)
      return next
    })
  }

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [open])

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') onClose()
  }, [onClose])

  useEffect(() => {
    if (open) {
      document.addEventListener('keydown', handleKeyDown)
      return () => document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, handleKeyDown])

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="drawer-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />
          <motion.div
            className="drawer"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            drag="y"
            dragControls={controls}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 150 || info.velocity.y > 500) onClose()
            }}
          >
            <div
              className="drawer-handle"
              onPointerDown={(e) => controls.start(e)}
            >
              <div className="drawer-handle-bar" />
            </div>
            <div className="drawer-body">
              <div className="modal-header">
                <time className="modal-date" dateTime={post.date}>{formatDate(post.date)}</time>
                <Description parts={localize(post.description)} className="modal-description" />
              </div>
              <div className="modal-grid">
                {post.photos.map((photo) => (
                  <FlipCard
                    key={photo.file}
                    src={`${basePath}${photo.file}`}
                    description={localize(photo.description)}
                    location={photo.location}
                    flipped={flippedSet.has(photo.file)}
                    onFlip={() => toggleFlip(photo.file)}
                  />
                ))}
              </div>
              <button className="modal-close-bottom" onClick={onClose}>{t.close}</button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
