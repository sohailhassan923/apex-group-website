import { Link } from 'react-router-dom'
import { MapPin, Phone, Clock, Facebook, Twitter, Linkedin } from 'lucide-react'
import { verticals } from '../data/verticals'
import { offices } from '../data/globalPresence'

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/60 bg-apex-navy px-4 py-14 md:px-8">
      <div className="container-max">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-apex-accent/20 border border-apex-accent/30">
                <span className="font-display text-lg font-extrabold text-apex-accent">A</span>
              </div>
              <div className="leading-tight">
                <span className="block font-display text-base font-bold text-white">Apex Group</span>
                <span className="block text-[10px] font-medium tracking-[0.2em] uppercase text-slate-400">of Companies</span>
              </div>
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed mb-4">
              Leaders in providing business consulting, healthcare technology, infrastructure, energy, and defense solutions across the globe.
            </p>
            <div className="flex gap-3">
              {[Facebook, Twitter, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800/60 text-slate-400 hover:bg-apex-accent/20 hover:text-apex-accent transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Sectors */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">Sectors</h4>
            <div className="space-y-2.5">
              {verticals.map((v) => (
                <Link
                  key={v.slug}
                  to={`/sectors/${v.slug}`}
                  className="block text-sm text-slate-400 hover:text-white transition-colors"
                >
                  {v.title}
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">Company</h4>
            <div className="space-y-2.5">
              {[
                { label: 'About Us', to: '/about' },
                { label: 'News & Updates', to: '/news' },
                { label: 'Contact Us', to: '/contact' },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="block text-sm text-slate-400 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Headquarters */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">Headquarters</h4>
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-apex-accent flex-shrink-0" />
                <span>{offices[0].address}<br />{offices[0].city}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-apex-accent flex-shrink-0" />
                <span>{offices[0].phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-apex-accent flex-shrink-0" />
                <span>{offices[0].hours}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800/60 pt-6 text-center text-xs text-slate-600">
          &copy; {new Date().getFullYear()} Apex Group of Companies. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
