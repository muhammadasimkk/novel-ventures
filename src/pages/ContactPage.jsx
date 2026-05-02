import { useState } from 'react'
import CTASection from '../components/CTASection'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { contactDetails, heroContent } from '../data/siteData'

const initialState = {
  name: '',
  email: '',
  message: '',
}

function ContactPage() {
  const [formState, setFormState] = useState(initialState)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormState((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setFormState(initialState)
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get in touch with Novel Ventures (Pvt) Ltd."
        description="Share your packaging requirement, quantity, product type, or timeline and our team will get back to you with the right next step."
        primaryLabel="Send an Inquiry"
        primaryTo="/contact"
        secondaryLabel="Talk to Our Team"
        secondaryTo="/contact"
        image={heroContent.image}
      />

      <section className="section-pad">
        <div className="container-shell grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <div className="panel px-6 py-7 sm:px-8">
              <SectionHeading
                eyebrow="Inquiry form"
                title="Tell us what you need."
                description="Use the form below to share your packaging requirement. This frontend form is ready for backend or CRM integration."
              />
              <form className="mt-8 grid gap-5" onSubmit={handleSubmit}>
                <label className="grid gap-2">
                  <span className="text-sm font-medium text-navy">Name</span>
                  <input
                    type="text"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="rounded-2xl border border-navy/10 bg-ice px-4 py-3.5 outline-none transition focus:border-brand"
                    required
                  />
                </label>
                <label className="grid gap-2">
                  <span className="text-sm font-medium text-navy">Email</span>
                  <input
                    type="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="rounded-2xl border border-navy/10 bg-ice px-4 py-3.5 outline-none transition focus:border-brand"
                    required
                  />
                </label>
                <label className="grid gap-2">
                  <span className="text-sm font-medium text-navy">Message</span>
                  <textarea
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    placeholder="Tell us about your product, timeline, and packaging needs."
                    rows="6"
                    className="rounded-2xl border border-navy/10 bg-ice px-4 py-3.5 outline-none transition focus:border-brand"
                    required
                  />
                </label>
                <button type="submit" className="primary-btn w-full sm:w-auto">
                  Submit Inquiry
                </button>
              </form>
            </div>
          </Reveal>

          <div className="grid gap-6">
            <Reveal delay={0.08}>
              <div className="panel px-6 py-7 sm:px-8">
              <SectionHeading
                eyebrow="Company info"
                title="Reach us directly."
                description="These direct contact details help customers connect quickly and build confidence before starting a project."
              />
                <div className="mt-8 grid gap-5">
                  {contactDetails.map((detail) => (
                    <div key={detail.label} className="rounded-2xl border border-navy/8 bg-ice px-4 py-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">
                        {detail.label}
                      </p>
                      <p className="mt-2 text-sm leading-7 text-slate">{detail.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="panel overflow-hidden">
                <div className="border-b border-navy/8 px-6 py-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand">
                    Map placeholder
                  </p>
                  <p className="mt-2 text-sm text-slate">
                    Replace this section with an embedded Google Map for your live office location.
                  </p>
                </div>
                <div className="flex min-h-[280px] items-center justify-center bg-[linear-gradient(135deg,#d9e9fb,#f8fbff)] px-6 text-center text-sm leading-7 text-slate">
                  Google Maps embed placeholder
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}

export default ContactPage
