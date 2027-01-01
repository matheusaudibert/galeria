import { useState } from 'react'
import { createPortal } from 'react-dom'
import Modal from './Modal'
import Description from './Description'
import { formatDate, localize } from '../i18n'

export default function PhotoSet({ post }) {
  const [open, setOpen] = useState(false)
  const basePath = `/photos/${post.folder}/`
  const preview = post.preview || post.photos.slice(0, 3).map((p) => p.file)
  const count = post.photos.length

  return (
    <article className="post">
      <time className="post-date" dateTime={post.date}>
        {formatDate(post.date)}
      </time>
      <div
        className="photo-stack"
        role="button"
        tabIndex={0}
        aria-label={`Ver todas as ${count} fotos`}
        onClick={(e) => {
          if (e.target.closest('.stack-tooltip a')) return
          setOpen(true)
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setOpen(true)
          }
        }}
      >
        {preview.map((file, i) => (
          <div className="stack-card" key={i}>
            <img src={`${basePath}${file}`} alt="" loading="lazy" />
          </div>
        ))}
<div className="stack-tooltip">
          <Description parts={localize(post.description)} />
        </div>
      </div>

      {createPortal(
        <Modal post={post} open={open} onClose={() => setOpen(false)} />,
        document.body
      )}
    </article>
  )
}
