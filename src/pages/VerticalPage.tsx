import { Link } from 'react-router-dom'
import { ArrowRight, ArrowLeft, Check, Building2 } from 'lucide-react'
import { Vertical, verticals } from '../data/verticals'

interface VerticalPageProps {
  vertical: Vertical
}

export default function VerticalPage({ vertical: v }: VerticalPageProps) {
  const otherVerticals = verticals.filter((ov) => ov.slug !== v.slug)

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-4 md:px-8 overflow-hidden">
        <div className="absolute inset-0 grid-pattern" />
        <div className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(ellipse at 30% 50%, ${
              v.color === 'emerald' ? 'rgba(16,185,129,0.08)' :
              v.color === 'amber' ? 'rgba(245,158,11,0.08)' :
              'rgba(14,165,233,0.08)'
            } 0%, transparent 50%)`,
          }}
        />
        <div className="container-max relative z-10">
          <Link to="/" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-300 transition-colors mb-6">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
          </Link>
          <div className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ${v.accentBg} border ${v.accentBorder}`}>
            <v.icon className={`h-8 w-8 ${v.accentText}`} />
          </div>
          <h1 className="font-display text-5xl font-extrabold text-white md:text-6xl mb-3">
            {v.title}
          </h1>
          <p className={`text-xl font-medium ${v.accentText} mb-6`}>{v.subtitle}</p>
          <p className="max-w-3xl text-lg text-slate-400 leading-relaxed">
            {v.overview}
          </p>
        </div>
      </section>

      {/* Key Solutions */}
      <section className="section-padding bg-apex-dark/50">
        <div className="container-max">
          <p className={`text-sm font-semibold tracking-[0.3em] uppercase ${v.accentText} mb-3`}>
            Capabilities
          </p>
          <h2 className="font-display text-3xl font-bold text-white mb-10">Key Solutions</h2>
          <div className="grid gap-3 sm:grid-cols-2 max-w-4xl">
            {v.solutions.map((s) => (
              <div key={s} className="flex items-start gap-3 rounded-xl border border-slate-800/60 bg-slate-900/20 px-5 py-4">
                <Check className={`mt-0.5 h-5 w-5 flex-shrink-0 ${v.accentText}`} />
                <span className="text-slate-300 text-sm">{s}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Target Customers */}
      <section className="section-padding bg-apex-navy">
        <div className="container-max">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className={`text-sm font-semibold tracking-[0.3em] uppercase ${v.accentText} mb-3`}>
                Who We Serve
              </p>
              <h2 className="font-display text-3xl font-bold text-white mb-8">Target Customers</h2>
              <div className="space-y-3">
                {v.targetCustomers.map((c) => (
                  <div key={c} className="flex items-center gap-3">
                    <div className={`h-2 w-2 rounded-full ${v.accentText === 'text-emerald-400' ? 'bg-emerald-400' : v.accentText === 'text-amber-400' ? 'bg-amber-400' : 'bg-sky-400'}`} />
                    <span className="text-slate-300">{c}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Case Studies */}
            <div>
              <p className="text-sm font-semibold tracking-[0.3em] uppercase text-apex-gold-light mb-3">
                Track Record
              </p>
              <h2 className="font-display text-3xl font-bold text-white mb-8">Highlights</h2>
              <div className="space-y-4">
                {v.caseStudies.map((cs, i) => (
                  <div key={i} className="rounded-xl border border-slate-800 bg-slate-900/30 p-5">
                    <div className="flex items-start gap-3">
                      <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-apex-gold/10 text-xs font-bold text-apex-gold-light">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <p className="text-slate-400 text-sm leading-relaxed">{cs}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Member Companies */}
      <section className="section-padding bg-apex-dark/50">
        <div className="container-max">
          <p className={`text-sm font-semibold tracking-[0.3em] uppercase ${v.accentText} mb-3`}>
            Our Companies
          </p>
          <h2 className="font-display text-3xl font-bold text-white mb-10">
            Member Companies in {v.title}
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {v.companies.map((co) => (
              <div key={co.name} className={`rounded-2xl border ${v.accentBorder} bg-slate-900/30 p-6 hover:bg-slate-900/50 transition-colors`}>
                <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${v.accentBg}`}>
                  <Building2 className={`h-5 w-5 ${v.accentText}`} />
                </div>
                <h3 className="font-display text-lg font-bold text-white mb-2">{co.name}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{co.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other Sectors */}
      <section className="section-padding bg-apex-navy">
        <div className="container-max">
          <h2 className="font-display text-2xl font-bold text-white mb-8 text-center">Explore Other Sectors</h2>
          <div className="grid gap-6 sm:grid-cols-2 max-w-3xl mx-auto">
            {otherVerticals.map((ov) => (
              <Link
                key={ov.slug}
                to={`/sectors/${ov.slug}`}
                className={`group flex items-center gap-4 rounded-xl border ${ov.accentBorder} bg-slate-900/30 p-5 hover:bg-slate-900/50 transition-colors`}
              >
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${ov.accentBg} flex-shrink-0`}>
                  <ov.icon className={`h-6 w-6 ${ov.accentText}`} />
                </div>
                <div>
                  <h3 className="font-semibold text-white group-hover:text-white/90">{ov.title}</h3>
                  <p className="text-xs text-slate-500">{ov.companies.length} companies</p>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-600 ml-auto group-hover:text-slate-400 transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-apex-dark/50 text-center">
        <div className="container-max">
          <h2 className="font-display text-4xl font-bold text-white mb-4">
            Interested in {v.title}?
          </h2>
          <p className="mx-auto max-w-xl text-slate-400 mb-8">
            Connect with our team to explore how Apex can deliver tailored solutions for your needs.
          </p>
          <Link to="/contact" className="btn-primary">
            Contact Us <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
