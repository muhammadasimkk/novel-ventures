import CTASection from '../components/CTASection'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { heroContent, industries } from '../data/siteData'

function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Packaging programs tailored to demanding sectors."
        description="We support teams managing compliance, transport complexity, shelf presence, and cost pressure across a wide range of industries."
        primaryLabel="Discuss Your Industry"
        primaryTo="/contact"
        secondaryLabel="Explore Products"
        secondaryTo="/products"
        image={heroContent.image}
      />

      <section className="section-pad">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Market focus"
            title="Built for categories where packaging has to perform."
            description="Novel Ventures combines material intelligence, structural design, and production planning to adapt each format to sector-specific constraints."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {industries.map((industry, index) => (
              <Reveal key={industry} delay={index * 0.07}>
                <div className="panel h-full px-6 py-8">
                  <div className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-brand">
                    Sector {index + 1}
                  </div>
                  <h3 className="text-2xl font-semibold tracking-[-0.03em] text-navy">{industry}</h3>
                  <p className="mt-4 text-sm leading-7 text-slate">
                    Packaging solutions designed around handling conditions, customer expectations,
                    regulatory needs, and commercial presentation.
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}

export default IndustriesPage
