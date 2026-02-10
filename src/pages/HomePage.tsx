import { Link } from 'react-router-dom'
import { ArrowRight, Globe, Building2, Users, ChevronRight } from 'lucide-react'
import { verticals } from '../data/verticals'
import { newsItems } from '../data/news'
import { countries } from '../data/globalPresence'

export default function HomePage() {
  const latestNews = newsItems.slice(0, 3)

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 grid-pattern" />
        <div className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(ellipse at 20% 50%, rgba(37,99,235,0.12) 0%, transparent 50%),
                              radial-gradient(ellipse at 80% 20%, rgba(201,149,46,0.08) 0%, transparent 40%)`,
          }}
        />

        <div className="relative z-10 container-max px-4 md:px-8 pt-28 pb-20">
          <div className="max-w-3xl">
            <div className="animate-fade-in-up">
              <span className="inline-flex items-center gap-2 rounded-full bg-apex-accent/10 border border-apex-accent/20 px-4 py-1.5 text-xs font-semibold tracking-wider uppercase text-apex-accent mb-6">
                <Globe className="h-3.5 w-3.5" />
                Houston, TX &middot; Global Operations
              </span>
            </div>

            <h1 className="animate-fade-in-up animate-delay-100 font-display text-5xl font-extrabold leading-[1.1] text-white md:text-6xl lg:text-7xl">
              Global Solutions.<br />
              <span className="text-apex-accent">Strategic Impact.</span>
            </h1>

            <p className="animate-fade-in-up animate-delay-200 mt-6 max-w-xl text-lg text-slate-400 leading-relaxed">
              The Apex Group of Companies is a consortium of leaders providing solutions across healthcare technology, infrastructure & energy, and defense & security. With over 30 years of experience and presence in 13 countries.
            </p>

            <div className="animate-fade-in-up animate-delay-300 mt-10 flex flex-col gap-4 sm:flex-row">
              <Link to="/about" className="btn-primary">
                Discover Apex <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="btn-secondary">
                Contact Us
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="animate-fade-in-up animate-delay-400 mt-20 grid grid-cols-2 gap-6 sm:grid-cols-4 max-w-3xl">
            {[
              { value: '30+', label: 'Years Experience' },
              { value: '13', label: 'Countries' },
              { value: '14', label: 'Member Companies' },
              { value: '3', label: 'Core Sectors' },
            ].map((stat) => (
              <div key={stat.label} className="border-l border-slate-700/50 pl-4">
                <span className="block font-display text-3xl font-bold text-white">{stat.value}</span>
                <span className="text-sm text-slate-500">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTORS */}
      <section className="section-padding bg-apex-dark/50">
        <div className="container-max">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold tracking-[0.3em] uppercase text-apex-accent mb-3">
              Our Focus
            </p>
            <h2 className="font-display text-4xl font-bold text-white md:text-5xl">
              Three Core Sectors
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              Apex delivers integrated solutions across three strategic verticals, each powered by specialized member companies and decades of domain expertise.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {verticals.map((v) => (
              <Link
                key={v.slug}
                to={`/sectors/${v.slug}`}
                className={`group relative rounded-2xl border ${v.accentBorder} bg-slate-900/30 p-8 transition-all hover:bg-slate-900/60 hover:shadow-xl hover:-translate-y-1`}
              >
                <div className={`mb-5 flex h-14 w-14 items-center justify-center rounded-xl ${v.accentBg}`}>
                  <v.icon className={`h-7 w-7 ${v.accentText}`} />
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-2">{v.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">{v.subtitle}</p>
                <p className="text-slate-500 text-xs mb-6">
                  {v.companies.length} member {v.companies.length === 1 ? 'company' : 'companies'}
                </p>
                <span className={`inline-flex items-center gap-1 text-sm font-semibold ${v.accentText} group-hover:gap-2 transition-all`}>
                  Explore <ChevronRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="section-padding bg-apex-navy">
        <div className="container-max">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <p className="text-sm font-semibold tracking-[0.3em] uppercase text-apex-accent mb-3">
                About Us
              </p>
              <h2 className="font-display text-4xl font-bold text-white md:text-5xl mb-6">
                30+ Years of<br />Global Excellence
              </h2>
              <p className="text-slate-400 leading-relaxed mb-4">
                Apex specializes in supply chain management, with a particular focus on the oil and gas, defense, security, and healthcare sectors. We excel in providing comprehensive logistical support, procurement, and supply chain management services.
              </p>
              <p className="text-slate-400 leading-relaxed mb-8">
                With over 30 years of experience, Apex has successfully served clients such as the U.S. Military and its prime vendors across the Middle East and Asia. Our diverse client base includes government entities, NGOs, and private sector partners worldwide.
              </p>
              <Link to="/about" className="btn-secondary">
                Learn More <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Key capabilities */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Building2, label: 'Supply Chain Management', desc: 'End-to-end procurement and logistics' },
                { icon: Globe, label: 'Global Presence', desc: '13 countries across 5 continents' },
                { icon: Users, label: 'Government & Defense', desc: 'Trusted by military and government agencies' },
                { icon: Building2, label: 'Real Estate Development', desc: 'Strategic investments and construction' },
              ].map((cap) => (
                <div key={cap.label} className="rounded-xl border border-slate-800 bg-slate-900/30 p-5">
                  <cap.icon className="h-6 w-6 text-apex-accent mb-3" />
                  <h4 className="font-semibold text-white text-sm mb-1">{cap.label}</h4>
                  <p className="text-xs text-slate-500">{cap.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GLOBAL PRESENCE */}
      <section className="section-padding bg-apex-dark/50">
        <div className="container-max text-center">
          <p className="text-sm font-semibold tracking-[0.3em] uppercase text-apex-accent mb-3">
            Worldwide Reach
          </p>
          <h2 className="font-display text-4xl font-bold text-white md:text-5xl mb-12">
            Global Presence
          </h2>
          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {countries.map((c) => (
              <span
                key={c}
                className="rounded-full bg-slate-800/60 border border-slate-700/40 px-5 py-2 text-sm text-slate-300 hover:bg-apex-accent/10 hover:border-apex-accent/30 hover:text-white transition-colors"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* LATEST NEWS */}
      <section className="section-padding bg-apex-navy">
        <div className="container-max">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-sm font-semibold tracking-[0.3em] uppercase text-apex-accent mb-3">
                Latest Updates
              </p>
              <h2 className="font-display text-4xl font-bold text-white md:text-5xl">
                News & Updates
              </h2>
            </div>
            <Link to="/news" className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-apex-accent hover:gap-2 transition-all">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {latestNews.map((item) => (
              <article key={item.id} className="group rounded-2xl border border-slate-800 bg-slate-900/30 overflow-hidden hover:border-slate-700 transition-colors">
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="rounded-full bg-apex-accent/10 px-3 py-1 text-xs font-semibold text-apex-accent">
                      {item.category}
                    </span>
                    <span className="text-xs text-slate-500">{item.date}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white mb-3 group-hover:text-apex-accent transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed line-clamp-3">
                    {item.excerpt}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <Link to="/news" className="sm:hidden btn-secondary mt-8 w-full text-center">
            View All News <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-apex-dark/50 relative overflow-hidden">
        <div className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(ellipse at 50% 50%, rgba(37,99,235,0.1) 0%, transparent 60%)`,
          }}
        />
        <div className="container-max relative z-10 text-center">
          <h2 className="font-display text-4xl font-bold text-white md:text-5xl mb-4">
            Ready to Work with Apex?
          </h2>
          <p className="mx-auto max-w-xl text-slate-400 mb-10">
            Whether you're looking for healthcare innovation, infrastructure development, or defense solutions, our team is ready to deliver.
          </p>
          <Link to="/contact" className="btn-primary text-lg">
            Get in Touch <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </>
  )
}
