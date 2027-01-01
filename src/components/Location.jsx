export default function Location({ name, query }) {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query.replace(/\+/g, ' '))}`
  const embedUrl = `https://maps.google.com/maps?q=${query}&t=&z=15&ie=UTF8&iwloc=&output=embed`

  return (
    <div className="location-wrapper">
      <a
        className="location"
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
      >
        <svg className="location-pin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
        {name}
      </a>
      <div className="location-tooltip" onClick={(e) => e.stopPropagation()}>
        <iframe
          src={embedUrl}
          title={name}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  )
}
