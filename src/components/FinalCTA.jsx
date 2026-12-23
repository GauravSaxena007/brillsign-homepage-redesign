import { ArrowRight, ArrowUpRight } from 'lucide-react'

export default function FinalCTA() {
  return (
    <section className="final-cta section-shell" id="final-cta">
      <div className="cta-ambient" aria-hidden="true" />
      <div className="cta-content">
        <div className="eyebrow"><span className="eyebrow-dot" /> YOUR NEXT SIGNATURE, SECURED</div>
        <h2>Your documents deserve<br /><span>complete privacy.</span></h2>
        <p>Sign, send and manage agreements with confidence.</p>
        <a className="button button-primary" href="https://www.brillsign.com/">Start Free Trial <ArrowRight size={16} /></a>
      </div>
      <div className="cta-mark" aria-hidden="true"><div><span /><span /><span /></div><span className="cta-mark-caption">SIGN WITH CONFIDENCE <ArrowUpRight size={12} /></span></div>
    </section>
  )
}
