export default function EventLink({ text, url }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="event-link">
      {text}
    </a>
  )
}
