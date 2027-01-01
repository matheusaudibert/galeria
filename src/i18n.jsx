import { createContext, useContext } from 'react'

const translations = {
  'pt-BR': {
    bio: ', um desenvolvedor de software. Bem-vindo à minha galeria! Aqui compartilho registros da minha jornada como dev, em eventos, hackathons, encontros, projetos e experiências que marcaram minha trajetória na comunidade.',
    greeting: 'Oi, eu sou ',
    networks: 'Redes:',
    close: 'Fechar',
    copied: 'Copiado!',
    email: 'Email',
    months: [
      'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
      'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
    ],
    datePrefix: 'de',
  },
  en: {
    bio: ', a software developer. Welcome to my gallery! Here I share moments from my journey as a dev, events, hackathons, meetups, projects and experiences that marked my path in the community.',
    greeting: "Hi, I'm ",
    networks: 'Links:',
    close: 'Close',
    copied: 'Copied!',
    email: 'Email',
    months: [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December',
    ],
    datePrefix: '',
  },
}

function detectLocale() {
  const params = new URLSearchParams(window.location.search)
  const urlLang = params.get('lang')
  if (urlLang === 'en') return 'en'
  if (urlLang === 'pt') return 'pt-BR'
  const lang = navigator.language || navigator.userLanguage || 'en'
  return lang.startsWith('pt') ? 'pt-BR' : 'en'
}

const locale = detectLocale()
const I18nContext = createContext(translations[locale])

export function I18nProvider({ children }) {
  return (
    <I18nContext.Provider value={translations[locale]}>
      {children}
    </I18nContext.Provider>
  )
}

export function useT() {
  return useContext(I18nContext)
}

export function formatDate(dateStr) {
  const t = translations[locale]
  const [y, m, d] = dateStr.split('-')
  const month = t.months[parseInt(m, 10) - 1]
  const day = parseInt(d, 10)
  if (locale === 'pt-BR') {
    return `${day} ${t.datePrefix} ${month}, ${y}`
  }
  return `${month} ${day}, ${y}`
}

export function localize(value) {
  if (!value) return value
  if (typeof value === 'string' || Array.isArray(value)) return value
  if (value[locale]) return value[locale]
  return value['pt-BR'] || value.en || value
}

export { locale }
