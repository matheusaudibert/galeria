import { useEffect, useState } from 'react'
import Mention from './Mention'
import { useT } from '../i18n'

function EmailCopy() {
  const t = useT()
  const [copied, setCopied] = useState(false)

  function handleClick(e) {
    e.preventDefault()
    navigator.clipboard.writeText('hi@audibert.dev')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <span className="email-copy" onClick={handleClick}>
      {copied ? t.copied : t.email}
    </span>
  )
}

function monthKey(dateStr) {
  const [y, m] = dateStr.split('-')
  return `${y}-${m}`
}

function yearLabel(dateStr) {
  return dateStr.split('-')[0]
}

export default function Sidebar({ posts }) {
  const t = useT()
  const [activeMonth, setActiveMonth] = useState('')

  const months = {}
  const years = {}

  posts.forEach((post) => {
    const mk = monthKey(post.date)
    if (!months[mk]) {
      months[mk] = { date: post.date }
      const y = yearLabel(post.date)
      if (!years[y]) years[y] = []
      years[y].push(mk)
    }
  })

  function monthLabel(dateStr) {
    return t.months[parseInt(dateStr.split('-')[1], 10) - 1]
  }

  useEffect(() => {
    function handleScroll() {
      const sections = document.querySelectorAll('.month-section')
      let current = ''
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= 120) {
          current = section.id
        }
      })
      setActiveMonth(current)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <aside className="sidebar">
      <div className="sidebar-content">
        <div className="sidebar-header">
          <p className="bio">
            {t.greeting}
            <Mention name="Matheus Audibert" avatar="/avatars/matheusaudibert.jpeg" />
            {t.bio}
          </p>
          <div className="socials">
            <span className="socials-label">{t.networks}</span>
            <a href="https://www.linkedin.com/in/matheusaudibert/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://github.com/matheusaudibert" target="_blank" rel="noopener noreferrer">GitHub</a>
            <EmailCopy />
          </div>
          <div className="socials">
            <a href="https://x.com/audibertdev" target="_blank" rel="noopener noreferrer">X</a>
            <a href="https://www.instagram.com/audibert.dev" target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
        </div>

        <div className="divider" />

        <nav className="timeline">
          {Object.keys(years).sort().reverse().map((year) => (
            <div className="timeline-year" key={year}>
              <span className="year-label">{year}</span>
              <ul className="month-list">
                {years[year].map((mk) => (
                  <li key={mk}>
                    <a
                      href={`#month-${mk}`}
                      className={`month-link${activeMonth === `month-${mk}` ? ' active' : ''}`}
                    >
                      {monthLabel(months[mk].date)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </aside>
  )
}
