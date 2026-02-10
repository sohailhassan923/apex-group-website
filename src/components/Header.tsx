import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'
import { verticals } from '../data/verticals'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSectorsOpen, setIsSectorsOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMenuOpen(false)
    setIsSectorsOpen(false)
  }, [location])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-apex-navy/95 backdrop-blur-md shadow-lg shadow-black/30'
          : 'bg-transparent'
      }`}
    >
      <div className="container-max flex items-center justify-between px-4 py-4 md:px-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-apex-accent/20 border border-apex-accent/30 group-hover:bg-apex-accent/30 transition-colors">
            <span className="font-display text-xl font-extrabold text-apex-accent">A</span>
          </div>
          <div className="leading-tight">
            <span className="block font-display text-lg font-bold text-white">
              Apex Group
            </span>
            <span className="block text-[10px] font-medium tracking-[0.2em] uppercase text-slate-400">
              of Companies
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          <Link to="/about" className="text-sm font-medium text-slate-300 transition-colors hover:text-white">
            About
          </Link>

          {/* Sectors Dropdown */}
          <div className="relative"
            onMouseEnter={() => setIsSectorsOpen(true)}
            onMouseLeave={() => setIsSectorsOpen(false)}
          >
            <button className="flex items-center gap-1 text-sm font-medium text-slate-300 transition-colors hover:text-white">
              Sectors <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isSectorsOpen ? 'rotate-180' : ''}`} />
            </button>
            {isSectorsOpen && (
              <div className="absolute top-full left-0 mt-2 w-64 rounded-xl bg-apex-dark/95 backdrop-blur-md border border-slate-700/50 shadow-xl p-2">
                {verticals.map((v) => (
                  <Link
                    key={v.slug}
                    to={`/sectors/${v.slug}`}
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-300 hover:bg-white/5 hover:text-white transition-colors"
                  >
                    <v.icon className={`h-4 w-4 ${v.accentText}`} />
                    {v.title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link to="/news" className="text-sm font-medium text-slate-300 transition-colors hover:text-white">
            News
          </Link>
          <Link to="/contact" className="text-sm font-medium text-slate-300 transition-colors hover:text-white">
            Contact
          </Link>
          <Link to="/contact" className="btn-primary !py-2.5 !px-5 !text-sm">
            Get in Touch
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden text-slate-300 hover:text-white">
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <nav className="lg:hidden bg-apex-navy/98 backdrop-blur-md border-t border-slate-800 px-4 pb-6 pt-2">
          <Link to="/about" className="block py-3 text-slate-300 hover:text-white transition-colors">About</Link>
          <div className="py-2">
            <p className="text-xs font-semibold tracking-wider uppercase text-slate-500 mb-1">Sectors</p>
            {verticals.map((v) => (
              <Link
                key={v.slug}
                to={`/sectors/${v.slug}`}
                className="flex items-center gap-2 py-2 pl-2 text-slate-300 hover:text-white transition-colors"
              >
                <v.icon className={`h-4 w-4 ${v.accentText}`} />
                {v.title}
              </Link>
            ))}
          </div>
          <Link to="/news" className="block py-3 text-slate-300 hover:text-white transition-colors">News</Link>
          <Link to="/contact" className="block py-3 text-slate-300 hover:text-white transition-colors">Contact</Link>
          <Link to="/contact" className="btn-primary mt-4 w-full text-center">Get in Touch</Link>
        </nav>
      )}
    </header>
  )
}
