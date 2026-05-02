import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles, Workflow } from 'lucide-react'
import { Link } from 'react-router-dom'
import CTASection from '../components/CTASection'
import PageHero from '../components/PageHero'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import {
  heroContent,
  offerItems,
  processSteps,
  products,
  reasons,
  services,
  stats,
  trustItems,
} from '../data/siteData'

const whyIcons = [ShieldCheck, Workflow, Sparkles, CheckCircle2]

function HomePage() {
  return (
    <>
      <PageHero
        eyebrow={heroContent.eyebrow}
        title={heroContent.title}
        description={heroContent.description}
        primaryLabel={heroContent.primaryAction}
        primaryTo="/contact"
        secondaryLabel={heroContent.secondaryAction}
        secondaryTo="/contact"
        image={heroContent.image}
      />

      <section className="pb-10 sm:pb-14">
        <div className="container-shell grid gap-4 md:grid-cols-4">
          {trustItems.map((item, index) => (
            <Reveal key={item} delay={index * 0.06}>
              <div className="panel flex items-center gap-3 px-5 py-5">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand/12 text-brand">
                  <CheckCircle2 size={18} />
                </div>
                <p className="text-sm font-semibold text-navy">{item}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="pb-10 sm:pb-14">
        <div className="container-shell grid gap-4 md:grid-cols-3">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.08}>
              <div className="panel px-6 py-6">
                <p className="text-3xl font-semibold tracking-[-0.04em] text-navy">{stat.value}</p>
                <p className="mt-2 text-sm leading-7 text-slate">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <SectionHeading
            eyebrow="About Us"
            title="Built for businesses that need reliable packaging."
            description="Novel Ventures (Pvt) Ltd. is a modern packaging, trading, and logistics company focused on delivering practical and high-quality solutions. We work closely with businesses to understand their requirements and provide custom packaging that fits both product and budget."
          />
          <Reveal className="mt-8 panel px-6 py-7 sm:px-8">
            <p className="text-sm leading-7 text-slate">
              Our approach is simple: understand your needs, design the right solution, and deliver
              consistently. With a hands-on approach and strong coordination, we ensure every
              project is handled professionally from start to finish.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-white/40">
        <div className="container-shell">
          <SectionHeading
            eyebrow="What We Offer"
            title="Packaging and support designed around real business needs."
            description="From standard corrugated packaging to custom branded formats and logistics coordination, we focus on solutions that are practical, cost-aware, and dependable."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={index * 0.08}>
                <div className="panel h-full px-6 py-7">
                  <div className="mb-5 inline-flex rounded-2xl bg-brand/10 p-3 text-brand">
                    {index === 0 ? <Sparkles size={20} /> : index === 1 ? <ShieldCheck size={20} /> : <Workflow size={20} />}
                  </div>
                  <h3 className="text-2xl font-semibold tracking-[-0.03em] text-navy">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-slate">{service.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {offerItems.map((item, index) => (
              <Reveal key={item} delay={index * 0.05}>
                <div className="rounded-2xl border border-navy/8 bg-ice px-5 py-4 text-sm font-medium text-navy">
                  {item}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Products"
              title="Solutions across custom, retail, and industrial packaging."
              description="Browse example packaging types that reflect the range of solutions Novel Ventures can support for growing businesses."
            />
            <Link to="/products" className="secondary-btn gap-2 self-start">
              View All Products
              <ArrowRight size={18} />
            </Link>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product, index) => (
              <Reveal key={product.title} delay={index * 0.07}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white/40">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Our Process"
            title="A straightforward workflow from first discussion to final delivery."
            description="We keep the process clear so you know what happens next, what is required, and when to expect progress."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-5">
            {processSteps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.07}>
                <div className="panel h-full px-6 py-7">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand">
                    0{index + 1}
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

      <section className="section-pad">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Why choose us"
            title="A responsive packaging partner for growing businesses."
            description="We focus on clear communication, workable recommendations, and dependable follow-through."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {reasons.map((reason, index) => {
              const Icon = whyIcons[index]

              return (
                <Reveal key={reason.title} delay={index * 0.08}>
                  <div className="panel flex h-full gap-5 px-6 py-7">
                    <div className="mt-1 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy text-white">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold tracking-[-0.03em] text-navy">
                        {reason.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-slate">{reason.description}</p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}

export default HomePage
