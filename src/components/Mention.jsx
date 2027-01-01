export default function Mention({ name, avatar, url }) {
  const content = (
    <>
      <img src={avatar} alt={name} className="mention-avatar" />
      <span>{name}</span>
    </>
  )

  if (url) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" className="mention">
        {content}
      </a>
    )
  }

  return <span className="mention">{content}</span>
}
