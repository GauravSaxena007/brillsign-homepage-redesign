import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const items = [
  { label: 'Why BrillSign', href: '#pillars' },
  { label: 'eSignature', href: '#hero' },
  { label: 'Pricing', href: '#final-cta' },
  { label: 'Resources', href: '#security' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="brand" href="#hero" aria-label="BrillSign home">
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <span>Brill<span className="brand-light">Sign</span></span>
        </a>
        <button
          className="mobile-toggle"
          type="button"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="primary-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
        <div id="primary-menu" className={`nav-links ${open ? 'is-open' : ''}`}>
          {items.map((item) => (
            <a key={item.label} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <a className="nav-cta" href="https://www.brillsign.com/">
            Book a Demo <ArrowUpRight size={14} />
          </a>
        </div>
      </nav>
    </header>
  )
}
