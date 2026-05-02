import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NavLink, Link } from 'react-router-dom'
import { navLinks } from '../data/siteData'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-white/78 backdrop-blur-xl">
      <div className="container-shell flex h-20 items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-navy text-sm font-extrabold tracking-[0.24em] text-white shadow-[0_12px_30px_rgba(11,31,58,0.18)]">
            NV
          </div>
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] text-navy uppercase">
              Novel Ventures
            </p>
            <p className="text-xs text-slate">Packaging systems and industrial supply</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link to="/contact" className="primary-btn">
            Get in Touch
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy/12 bg-white text-navy lg:hidden"
          onClick={() => setIsOpen((open) => !open)}
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-navy/8 bg-white/95 lg:hidden">
          <div className="container-shell flex flex-col gap-2 py-4">
            {navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `rounded-2xl px-4 py-3 text-sm font-medium transition ${
                    isActive ? 'bg-brand text-white' : 'text-navy hover:bg-ice'
                  }`
                }
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
            <Link to="/contact" className="primary-btn mt-2" onClick={() => setIsOpen(false)}>
              Get in Touch
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
