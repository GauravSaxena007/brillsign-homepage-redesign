const columns = [
  { title: 'Platform', links: [['eSignature', '#hero'], ['Encryption & Security', '#security'], ['Legal Guide', '#security'], ['Pricing & Plans', '#final-cta']] },
  { title: 'Industries', links: [['Financial Services', 'https://www.brillsign.com/'], ['Healthcare & Life Sciences', 'https://www.brillsign.com/'], ['Real Estate & Legal', 'https://www.brillsign.com/'], ['Education & Public Sector', 'https://www.brillsign.com/'], ['Enterprise Solutions', 'https://www.brillsign.com/']] },
  { title: 'Company', links: [['About Us', 'https://www.brillsign.com/'], ['Contact Us', 'https://www.brillsign.com/']] },
  { title: 'Legal', links: [['Privacy Policy', 'https://www.brillsign.com/'], ['Terms of Service', 'https://www.brillsign.com/'], ['Cookie Policy', 'https://www.brillsign.com/']] },
]

const socials = [
  ['X', 'https://x.com/'], ['LinkedIn', 'https://www.linkedin.com/'], ['YouTube', 'https://www.youtube.com/'],
  ['Facebook', 'https://www.facebook.com/'], ['Instagram', 'https://www.instagram.com/'],
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main section-shell">
        <div className="footer-brand-block">
          <a className="brand" href="#hero"><span className="brand-mark" aria-hidden="true"><span /></span><span>Brill<span className="brand-light">Sign</span></span></a>
          <div className="footer-tagline">Sign with confidence.</div>
          <p>Encrypted e-signatures backed by decentralized security.</p>
        </div>
        <div className="footer-columns">
          {columns.map((column) => (
            <div className="footer-column" key={column.title}>
              <h3>{column.title}</h3>
              {column.links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
            </div>
          ))}
        </div>
      </div>
      <div className="footer-bottom section-shell">
        <span>© 2026 BrillSign Inc. All rights reserved.</span>
        <div className="social-links" aria-label="Social links">
          {socials.map(([label, href]) => <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>{label}</a>)}
        </div>
      </div>
    </footer>
  )
}
