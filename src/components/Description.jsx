import Mention from './Mention'
import EventLink from './EventLink'

export default function Description({ parts, className }) {
  return (
    <p className={className}>
      {parts.map((part, i) => {
        if (typeof part === 'string') return <span key={i}>{part}</span>
        if (part.type === 'mention') return <Mention key={i} {...part} />
        if (part.type === 'event') return <EventLink key={i} {...part} />
        return null
      })}
    </p>
  )
}
