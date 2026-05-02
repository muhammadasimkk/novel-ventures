import { Link } from 'react-router-dom'
import { contactDetails, navLinks } from '../data/siteData'

function Footer() {
  return (
    <footer className="border-t border-navy/8 bg-navy text-white">
      <div className="container-shell grid gap-12 py-14 lg:grid-cols-[1.25fr_0.75fr_1fr]">
        <div className="max-w-md">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-sm font-extrabold tracking-[0.24em] text-navy">
              NV
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/96">
                Novel Ventures
              </p>
              <p className="text-sm text-white/64">Premium industrial packaging</p>
            </div>
          </div>
          <p className="text-sm leading-7 text-white/68">
            Novel Ventures helps growth-stage and enterprise brands deliver durable, branded,
            and scalable packaging systems across demanding supply chains.
          </p>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-white/96">
            Explore
          </p>
          <div className="grid gap-3 text-sm text-white/68">
            {navLinks.map((item) => (
              <Link key={item.path} to={item.path} className="transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-white/96">
            Contact
          </p>
          <div className="grid gap-4 text-sm text-white/68">
            {contactDetails.map((detail) => (
              <div key={detail.label}>
                <p className="mb-1 text-xs uppercase tracking-[0.22em] text-white/45">
                  {detail.label}
                </p>
                <p>{detail.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
