import { ArrowRight, Check, LockKeyhole, ShieldCheck } from 'lucide-react'

function SecureDocument() {
  return (
    <div className="visual-wrap" aria-label="Illustration of an encrypted, signed and verified document" role="img">
      <div className="visual-orbit orbit-one" />
      <div className="visual-orbit orbit-two" />
      <span className="node node-a" /><span className="node node-b" />
      <span className="node node-c" /><span className="node node-d" />
      <div className="doc-card">
        <div className="doc-topline">
          <span className="doc-file"><span className="file-icon">B</span> mutual-agreement.pdf</span>
          <span className="doc-menu">•••</span>
        </div>
        <div className="doc-content">
          <span className="doc-kicker">DIGITAL AGREEMENT</span>
          <span className="doc-heading-line long" />
          <span className="doc-heading-line short" />
          <div className="doc-copy">
            <span /><span /><span className="copy-short" />
          </div>
          <div className="doc-copy second">
            <span /><span /><span className="copy-mid" />
          </div>
          <div className="signature-row">
            <div>
              <span className="signature-script">Morgan Ellis</span>
              <span className="signature-rule" />
              <span className="signature-caption">SIGNATURE VERIFIED</span>
            </div>
            <div className="stamp"><ShieldCheck size={18} /><span>VERIFIED</span></div>
          </div>
        </div>
        <div className="doc-encryption"><span className="encryption-dot"><LockKeyhole size={12} /></span><span>End-to-end encrypted</span><span className="live-dot" /></div>
      </div>
      <div className="float-chip chip-encrypt"><span className="chip-icon"><LockKeyhole size={14} /></span><span><b>Encrypted locally</b><small>AES-256 protection</small></span><Check size={15} className="chip-check" /></div>
      <div className="float-chip chip-seal"><span className="seal-icon"><ShieldCheck size={16} /></span><span><b>Document sealed</b><small>SHA-256 verified</small></span></div>
      <div className="visual-label"><span /> PRIVATE BY DESIGN</div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="hero section-shell" id="hero">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-dot" /> PRIVATE BY DESIGN <span className="eyebrow-divider">/</span> BUILT FOR BUSINESS</div>
        <h1>Sign anything.<br /><span>Reveal nothing.</span></h1>
        <p className="hero-description">BrillSign is an encrypted e-signature platform that helps businesses sign, send and manage documents with confidence and compliance.</p>
        <div className="launch-badge"><span className="badge-spark">✳</span> Be first in line for unlimited e-signature <ArrowRight size={14} /></div>
        <div className="hero-actions">
          <a className="button button-primary" href="https://www.brillsign.com/">Start Free Trial <ArrowRight size={16} /></a>
          <a className="button button-secondary" href="https://www.brillsign.com/">Book a Demo</a>
        </div>
        <div className="trial-note"><span className="trial-check"><Check size={12} /></span> 30-day free trial <span className="note-divider">·</span> No credit card required</div>
      </div>
      <SecureDocument />
      <div className="hero-foot">
        <span className="hero-foot-label">BUILT ON TRUST</span>
        <div><b>AES-256</b><span>Encrypted on your device</span></div>
        <div><b>SHA-256</b><span>Tamper-evident seal</span></div>
        <div><b>ESIGN · eIDAS</b><span>Legally binding</span></div>
      </div>
    </section>
  )
}
