import { Link } from 'react-router-dom'
import { ArrowRight, Eye, Target, Globe, Award, Users, Shield } from 'lucide-react'
import { countries, offices } from '../data/globalPresence'

const sectors = [
  'Co-Production, Maintenance & Support related to Shipbuilding',
  'Heating, Ventilation, and Air-Conditioning Equipment',
  'Automobiles & Automobile Parts',
  'Electrical / Electronic Supplies',
  'Off-Grid Solar Installations',
  'Construction Equipment & Supplies',
  'Real Estate Development & Acquisition',
  'Power Generation Supplies',
  'Chemicals, Cleaning & Toiletries Supplies',
  'Office Supplies & Equipment',
  'All Kinds of Gases',
  'Medical Equipment, Devices & Supplies',
]

const services = [
  'Real estate development & construction',
  'Real estate management',
  'Safety and security consulting',
  'Hospital technology, infrastructure and processes consulting',
  'Energy conservation',
  'International trade',
  'Logistics and supply chain management',
  'Credit card payment processing',
  'Insurance and financial services',
  'IT consulting',
  'Software development',
  'IT resource planning, hiring and placement',
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-4 md:px-8 overflow-hidden">
        <div className="absolute inset-0 grid-pattern" />
        <div className="container-max relative z-10">
          <p className="text-sm font-semibold tracking-[0.3em] uppercase text-apex-accent mb-3">About Us</p>
          <h1 className="font-display text-5xl font-extrabold text-white md:text-6xl mb-6">
            What We Do
          </h1>
          <p className="max-w-3xl text-lg text-slate-400 leading-relaxed">
            Apex specializes in supply chain management, with a particular focus on the oil and gas, defense, security, and healthcare sectors. We excel in providing comprehensive logistical support, procurement, and supply chain management services. With over 30 years of experience, Apex has successfully served clients such as the U.S. Military and its prime vendors across the Middle East and Asia.
          </p>
          <p className="max-w-3xl text-lg text-slate-400 leading-relaxed mt-4">
            Our diverse client base also includes government entities, non-governmental organizations (NGOs), and private sector partners. Beyond our expertise in supply chain solutions, Apex is also actively involved in real estate acquisition and development, focusing on strategic property investments and development projects that support infrastructure growth.
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-apex-dark/50">
        <div className="container-max">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/30 p-8">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-apex-accent/10">
                <Eye className="h-7 w-7 text-apex-accent" />
              </div>
              <h2 className="font-display text-2xl font-bold text-white mb-4">The Vision</h2>
              <p className="text-slate-400 leading-relaxed">
                The Apex Group envisions becoming a global leader in providing comprehensive solutions across supply chain management, real estate development, and strategic investments. We aim to continuously enhance our capabilities in logistical support, procurement, and end-to-end sourcing, ensuring the timely delivery of high-quality goods and services.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/30 p-8">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-apex-gold/10">
                <Target className="h-7 w-7 text-apex-gold-light" />
              </div>
              <h2 className="font-display text-2xl font-bold text-white mb-4">The Mission</h2>
              <p className="text-slate-400 leading-relaxed">
                Our commitment to excellence extends to fostering strong partnerships, driving innovation, and delivering exceptional customer service across all sectors we serve, including oil and gas, defense, healthcare, and real estate. We strive to be the trusted partner of choice for organizations worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Chairman */}
      <section className="section-padding bg-apex-navy">
        <div className="container-max">
          <div className="grid gap-12 lg:grid-cols-5 items-start">
            {/* Photo placeholder */}
            <div className="lg:col-span-2">
              <div className="aspect-[3/4] rounded-2xl bg-gradient-to-b from-apex-blue/40 to-apex-dark border border-slate-700/50 flex items-end justify-center overflow-hidden">
                <div className="text-center pb-8">
                  <div className="w-32 h-32 rounded-full bg-apex-accent/10 border border-apex-accent/20 mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-16 w-16 text-apex-accent/40" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">Lutfi Hassan</h3>
                  <p className="text-apex-accent text-sm font-semibold mt-1">Chairman & CEO</p>
                </div>
              </div>
            </div>

            {/* Message */}
            <div className="lg:col-span-3">
              <p className="text-sm font-semibold tracking-[0.3em] uppercase text-apex-accent mb-3">
                Chairman's Message
              </p>
              <h2 className="font-display text-3xl font-bold text-white mb-6">Apex Leadership</h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>
                  At Apex Group of Companies, innovation and resilience have been the cornerstones of our success. Since our inception, we have embraced challenges as opportunities to grow and thrive. Guided by a commitment to excellence, our passionate team of professionals has built a diversified enterprise serving industries such as oil & gas, defense, healthcare, and real estate development.
                </p>
                <p>
                  With over three decades of experience, we continue to expand our global footprint, offering tailored solutions that address the complex needs of our clients. From strategic consulting to comprehensive supply chain management, Apex is dedicated to driving progress and fostering sustainable development.
                </p>
                <p>
                  Thank you for entrusting us with your vision. Together, we will continue shaping the future, one achievement at a time.
                </p>
              </div>
              <div className="mt-8 flex items-center gap-4">
                <div className="h-px flex-1 bg-slate-800" />
                <span className="font-display text-lg font-bold text-white italic">Lutfi Hassan</span>
                <div className="h-px flex-1 bg-slate-800" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="section-padding bg-apex-dark/50">
        <div className="container-max">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold tracking-[0.3em] uppercase text-apex-accent mb-3">Who We Serve</p>
            <h2 className="font-display text-4xl font-bold text-white md:text-5xl">Our Clients</h2>
            <p className="mx-auto mt-4 max-w-3xl text-slate-400">
              Apex serves a diverse clientele that includes Defense Forces, Government Organizations, United Nations Agencies, and Private Corporations, providing a wide range of goods, services, and real estate solutions across the globe.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 max-w-4xl mx-auto">
            {[
              { icon: Shield, label: 'Defense Forces' },
              { icon: Globe, label: 'Government Agencies' },
              { icon: Users, label: 'United Nations' },
              { icon: Award, label: 'Fortune 500' },
              { icon: Globe, label: 'NGOs' },
              { icon: Shield, label: 'Naval Forces' },
              { icon: Users, label: 'Private Corporations' },
              { icon: Award, label: 'Prime Vendors' },
            ].map((c) => (
              <div key={c.label} className="rounded-xl border border-slate-800 bg-slate-900/30 p-4 text-center">
                <c.icon className="h-5 w-5 text-apex-accent mx-auto mb-2" />
                <span className="text-sm text-slate-300">{c.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services & Sectors */}
      <section className="section-padding bg-apex-navy">
        <div className="container-max">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Services */}
            <div>
              <p className="text-sm font-semibold tracking-[0.3em] uppercase text-apex-accent mb-3">What We Provide</p>
              <h2 className="font-display text-3xl font-bold text-white mb-6">Services</h2>
              <div className="space-y-2">
                {services.map((s) => (
                  <div key={s} className="flex items-center gap-3 text-slate-400 text-sm">
                    <div className="h-1.5 w-1.5 rounded-full bg-apex-accent flex-shrink-0" />
                    {s}
                  </div>
                ))}
              </div>
            </div>

            {/* Sectors worked in */}
            <div>
              <p className="text-sm font-semibold tracking-[0.3em] uppercase text-apex-gold-light mb-3">Track Record</p>
              <h2 className="font-display text-3xl font-bold text-white mb-6">Sectors Served</h2>
              <div className="space-y-2">
                {sectors.map((s) => (
                  <div key={s} className="flex items-center gap-3 text-slate-400 text-sm">
                    <div className="h-1.5 w-1.5 rounded-full bg-apex-gold flex-shrink-0" />
                    {s}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Presence */}
      <section className="section-padding bg-apex-dark/50">
        <div className="container-max text-center">
          <p className="text-sm font-semibold tracking-[0.3em] uppercase text-apex-accent mb-3">Worldwide</p>
          <h2 className="font-display text-4xl font-bold text-white md:text-5xl mb-12">Global Presence</h2>
          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto mb-12">
            {countries.map((c) => (
              <span
                key={c}
                className="rounded-full bg-slate-800/60 border border-slate-700/40 px-5 py-2 text-sm text-slate-300"
              >
                {c}
              </span>
            ))}
          </div>

          <div className="grid gap-6 sm:grid-cols-2 max-w-2xl mx-auto">
            {offices.map((o) => (
              <div key={o.label} className="rounded-xl border border-slate-800 bg-slate-900/30 p-6 text-left">
                <h3 className="font-semibold text-white text-sm mb-3">{o.label}</h3>
                <p className="text-slate-400 text-sm">{o.address}</p>
                <p className="text-slate-400 text-sm">{o.city}</p>
                <p className="text-slate-400 text-sm mt-2">{o.phone}</p>
                <p className="text-slate-500 text-xs mt-1">{o.hours}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-apex-navy text-center">
        <div className="container-max">
          <h2 className="font-display text-4xl font-bold text-white mb-4">Partner with Apex</h2>
          <p className="mx-auto max-w-xl text-slate-400 mb-8">
            Discover how Apex Group can deliver solutions tailored to your industry and region.
          </p>
          <Link to="/contact" className="btn-primary">
            Contact Us <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
