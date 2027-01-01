import Sidebar from './components/Sidebar'
import Gallery from './components/Gallery'
import { GALLERY } from './data'
import { I18nProvider } from './i18n'

export default function App() {
  return (
    <I18nProvider>
      <div className="layout">
        <Sidebar posts={GALLERY} />
        <Gallery posts={GALLERY} />
      </div>
    </I18nProvider>
  )
}
