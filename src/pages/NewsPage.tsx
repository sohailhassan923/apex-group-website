import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { newsItems } from '../data/news'

export default function NewsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 px-4 md:px-8 overflow-hidden">
        <div className="absolute inset-0 grid-pattern" />
        <div className="container-max relative z-10">
          <Link to="/" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-300 transition-colors mb-6">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
          </Link>
          <p className="text-sm font-semibold tracking-[0.3em] uppercase text-apex-accent mb-3">
            Latest Updates
          </p>
          <h1 className="font-display text-5xl font-extrabold text-white md:text-6xl">
            News & Updates
          </h1>
        </div>
      </section>

      {/* News Grid */}
      <section className="section-padding bg-apex-navy pt-8">
        <div className="container-max">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {newsItems.map((item) => (
              <article
                key={item.id}
                className="group rounded-2xl border border-slate-800 bg-slate-900/30 overflow-hidden hover:border-slate-700 transition-all hover:-translate-y-1"
              >
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="rounded-full bg-apex-accent/10 px-3 py-1 text-xs font-semibold text-apex-accent">
                      {item.category}
                    </span>
                    <span className="text-xs text-slate-500">{item.date}</span>
                  </div>

                  {item.externalUrl ? (
                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <h3 className="font-display text-lg font-bold text-white mb-3 group-hover:text-apex-accent transition-colors leading-snug">
                        {item.title}
                        <ArrowUpRight className="inline h-4 w-4 ml-1 text-slate-600" />
                      </h3>
                    </a>
                  ) : (
                    <h3 className="font-display text-lg font-bold text-white mb-3 leading-snug">
                      {item.title}
                    </h3>
                  )}

                  <p className="text-sm text-slate-400 leading-relaxed">
                    {item.excerpt}
                  </p>

                  {item.externalUrl && (
                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 mt-4 text-sm font-semibold text-apex-accent hover:gap-2 transition-all"
                    >
                      Read More <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
