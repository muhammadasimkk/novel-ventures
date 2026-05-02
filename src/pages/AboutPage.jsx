import CTASection from '../components/CTASection'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { heroContent, processSteps } from '../data/siteData'

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Novel Ventures"
        title="We bring industrial discipline to modern packaging programs."
        description="Novel Ventures was built to bridge strategy, engineering, and supply execution for brands that need reliable packaging at scale."
        primaryLabel="Talk to Our Team"
        primaryTo="/contact"
        secondaryLabel="See Products"
        secondaryTo="/products"
        image={heroContent.image}
      />

      <section className="section-pad">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <SectionHeading
              eyebrow="Our approach"
              title="Clear communication, dependable manufacturing, better delivery outcomes."
              description="We design packaging around real operational demands: protection, throughput, compliance, print quality, and cost visibility."
            />
          </Reveal>
          <Reveal delay={0.12}>
            <div className="panel px-6 py-7 sm:px-8">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand">
                    Mission
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate">
                    Help ambitious companies ship better products through packaging systems that are
                    durable, branded, and operationally efficient.
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand">
                    Standard
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate">
                    Move from concept to production without ambiguity, using structured reviews and
                    manufacturing-ready documentation.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-white/40">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Process"
            title="A production-minded workflow from brief to scale."
            description="Our packaging programs stay aligned because design, validation, and manufacturing decisions are made in sequence."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.08}>
                <div className="panel h-full px-6 py-7">
                  <div className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-brand">
                    0{index + 1}
                  </div>
                  <h3 className="text-2xl font-semibold tracking-[-0.03em] text-navy">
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

export default AboutPage
