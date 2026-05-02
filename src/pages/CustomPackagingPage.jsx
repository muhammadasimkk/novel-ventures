import CTASection from '../components/CTASection'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { heroContent, processSteps } from '../data/siteData'

function CustomPackagingPage() {
  return (
    <>
      <PageHero
        eyebrow="Custom Packaging"
        title="Bespoke packaging systems built around your exact workflow."
        description="When standard formats fall short, we develop custom structures, insert systems, and branded finishes tailored to your product and packing line."
        primaryLabel="Start a Custom Brief"
        primaryTo="/contact"
        secondaryLabel="View Process"
        secondaryTo="/about"
        image={heroContent.image}
      />

      <section className="section-pad">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <SectionHeading
              eyebrow="What we customize"
              title="Structures, materials, and finishes aligned to your product reality."
              description="We solve for fit protection, assembly speed, unboxing quality, warehousing efficiency, and consistent brand presence."
            />
          </Reveal>
          <Reveal delay={0.12}>
            <div className="panel grid gap-4 px-6 py-7 sm:grid-cols-2 sm:px-8">
              {[
                'Rigid inserts and fitments',
                'Retail shelf-ready configurations',
                'Protective export packaging',
                'Premium print and embellishment',
                'Multi-SKU kits and assortments',
                'Sustainable material substitutions',
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-navy/8 bg-ice px-4 py-4 text-sm text-navy">
                  {item}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-white/40">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Delivery model"
            title="Custom packaging without vague handoffs."
            description="Our process keeps engineering decisions visible so procurement and brand stakeholders stay aligned."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.08}>
                <div className="panel h-full px-6 py-7">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand">
                    Phase 0{index + 1}
                  </p>
                  <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-navy">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-slate">{step.description}</p>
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

export default CustomPackagingPage
