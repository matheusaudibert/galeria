import FlipCard from './FlipCard'
import { formatDate, localize } from '../i18n'

export default function SinglePhoto({ post }) {
  const basePath = `/photos/${post.folder}/`

  return (
    <article className="post">
      <time className="post-date" dateTime={post.date}>
        {formatDate(post.date)}
      </time>
      <div className="single-photo">
        <FlipCard
          src={`${basePath}${post.photo}`}
          description={localize(post.description)}
        />
      </div>
    </article>
  )
}
