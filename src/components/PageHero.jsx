import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from './Reveal'

function PageHero({ eyebrow, title, description, primaryLabel, primaryTo, secondaryLabel, secondaryTo, image }) {
  return (
    <section className="section-pad pt-8 sm:pt-10">
      <div className="container-shell">
        <div className="panel overflow-hidden">
          <div className="grid gap-10 px-6 py-8 sm:px-8 sm:py-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:py-10">
            <Reveal className="flex flex-col justify-center py-4" delay={0.05}>
              <span className="eyebrow">{eyebrow}</span>
              <h1 className="headline-xl">{title}</h1>
              <p className="mt-6 max-w-xl body-lg">{description}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link to={primaryTo} className="primary-btn gap-2">
                  {primaryLabel}
                  <ArrowRight size={18} />
                </Link>
                {secondaryLabel ? (
                  <Link to={secondaryTo} className="secondary-btn">
                    {secondaryLabel}
                  </Link>
                ) : null}
              </div>
            </Reveal>

            <Reveal className="relative" delay={0.15}>
              <div className="absolute left-5 top-5 h-24 w-24 rounded-full bg-brand/12 blur-3xl sm:h-32 sm:w-32" />
              <div className="absolute bottom-6 right-6 h-32 w-32 rounded-full bg-navy/10 blur-3xl sm:h-40 sm:w-40" />
              <div className="relative overflow-hidden rounded-[26px] border border-white/65 bg-[#dfe9f6]">
                <img src={image} alt={title} className="h-full min-h-[340px] w-full object-cover" />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PageHero
