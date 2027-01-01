import PhotoSet from './PhotoSet'
import SinglePhoto from './SinglePhoto'
import { monthKey } from '../utils'

export default function Gallery({ posts }) {
  const months = {}

  posts.forEach((post) => {
    const mk = monthKey(post.date)
    if (!months[mk]) months[mk] = []
    months[mk].push(post)
  })

  return (
    <main className="content">
      {Object.keys(months).sort().map((mk) => (
        <section id={`month-${mk}`} className="month-section" key={mk}>
          {months[mk].map((post, i) => {
            if (post.type === 'set') return <PhotoSet key={i} post={post} />
            if (post.type === 'single') return <SinglePhoto key={i} post={post} />
            return null
          })}
        </section>
      ))}
    </main>
  )
}
