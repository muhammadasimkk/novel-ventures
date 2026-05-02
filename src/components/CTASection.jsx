import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from './Reveal'

function CTASection() {
  return (
    <section className="section-pad">
      <div className="container-shell">
        <Reveal className="panel relative overflow-hidden bg-[radial-gradient(circle_at_top_right,rgba(30,144,255,0.25),transparent_36%),linear-gradient(135deg,#0b1f3a,#12325d)] px-6 py-10 text-white sm:px-10 sm:py-14 lg:px-14">
          <div className="absolute inset-y-0 right-0 hidden w-1/3 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.08))] lg:block" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="mb-4 inline-flex rounded-full border border-white/16 bg-white/8 px-4 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-white/80">
                Build with us
              </span>
              <h2 className="text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl">
                Need packaging engineered around your product, process, and market?
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-white/72">
                From prototype sampling to scaled production, Novel Ventures helps teams ship with
                confidence and present with authority.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-navy transition duration-300 hover:-translate-y-0.5 hover:bg-brand hover:text-white"
            >
              Start Your Project
              <ArrowRight size={18} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default CTASection
