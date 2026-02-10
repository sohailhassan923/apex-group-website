import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import VerticalPage from './pages/VerticalPage'
import NewsPage from './pages/NewsPage'
import ContactPage from './pages/ContactPage'
import { verticals } from './data/verticals'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          {verticals.map((v) => (
            <Route key={v.slug} path={`/sectors/${v.slug}`} element={<VerticalPage vertical={v} />} />
          ))}
          <Route path="/news" element={<NewsPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
