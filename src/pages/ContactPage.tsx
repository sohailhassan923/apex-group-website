import { Link } from 'react-router-dom'
import { ArrowLeft, MapPin, Phone, Clock, Mail, Send } from 'lucide-react'
import { offices } from '../data/globalPresence'

export default function ContactPage() {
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
            Get in Touch
          </p>
          <h1 className="font-display text-5xl font-extrabold text-white md:text-6xl mb-4">
            Contact Us
          </h1>
          <p className="max-w-2xl text-lg text-slate-400">
            Ready to explore how Apex Group can serve your needs? Reach out to our team and we'll connect you with the right division.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-padding bg-apex-navy pt-8">
        <div className="container-max">
          <div className="grid gap-12 lg:grid-cols-5">
            {/* Form */}
            <div className="lg:col-span-3">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/30 p-8">
                <h2 className="font-display text-2xl font-bold text-white mb-6">Send Us a Message</h2>
                <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">First Name</label>
                      <input
                        type="text"
                        className="w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-apex-accent focus:ring-1 focus:ring-apex-accent outline-none transition-colors"
                        placeholder="Your first name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Last Name</label>
                      <input
                        type="text"
                        className="w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-apex-accent focus:ring-1 focus:ring-apex-accent outline-none transition-colors"
                        placeholder="Your last name"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                    <input
                      type="email"
                      className="w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-apex-accent focus:ring-1 focus:ring-apex-accent outline-none transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Company / Organization</label>
                    <input
                      type="text"
                      className="w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-apex-accent focus:ring-1 focus:ring-apex-accent outline-none transition-colors"
                      placeholder="Your organization"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Sector of Interest</label>
                    <select className="w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-3 text-sm text-slate-400 focus:border-apex-accent focus:ring-1 focus:ring-apex-accent outline-none transition-colors">
                      <option value="">Select a sector</option>
                      <option value="healthcare">Healthcare Technology</option>
                      <option value="infrastructure">Infrastructure & Energy</option>
                      <option value="defense">Defense & Security Technology</option>
                      <option value="general">General Inquiry</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Message</label>
                    <textarea
                      rows={5}
                      className="w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-apex-accent focus:ring-1 focus:ring-apex-accent outline-none transition-colors resize-none"
                      placeholder="Tell us about your needs..."
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full sm:w-auto">
                    <Send className="h-4 w-4" /> Send Message
                  </button>
                </form>
              </div>
            </div>

            {/* Office Info */}
            <div className="lg:col-span-2 space-y-6">
              {offices.map((o) => (
                <div key={o.label} className="rounded-2xl border border-slate-800 bg-slate-900/30 p-6">
                  <h3 className="font-semibold text-white mb-4">{o.label}</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 text-sm text-slate-400">
                      <MapPin className="h-4 w-4 mt-0.5 text-apex-accent flex-shrink-0" />
                      <span>{o.address}<br />{o.city}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-slate-400">
                      <Phone className="h-4 w-4 text-apex-accent flex-shrink-0" />
                      <span>{o.phone}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-slate-400">
                      <Clock className="h-4 w-4 text-apex-accent flex-shrink-0" />
                      <span>{o.hours}</span>
                    </div>
                  </div>
                </div>
              ))}

              <div className="rounded-2xl border border-slate-800 bg-slate-900/30 p-6">
                <h3 className="font-semibold text-white mb-4">Email Us</h3>
                <div className="flex items-center gap-3 text-sm text-slate-400">
                  <Mail className="h-4 w-4 text-apex-accent flex-shrink-0" />
                  <a href="mailto:info@apexgroupofcompanies.com" className="hover:text-apex-accent transition-colors">
                    info@apexgroupofcompanies.com
                  </a>
                </div>
              </div>

              {/* Map */}
              <div className="rounded-2xl overflow-hidden border border-slate-800 aspect-[4/3]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3465!2d-95.535!3d29.683!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDQxJzAuMCJOIDk1wrAzMicwLjAiVw!5e0!3m2!1sen!2sus!4v1700000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="Apex Group Headquarters"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
