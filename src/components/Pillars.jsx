import { KeyRound, Network, ScanEye, ShieldCheck } from 'lucide-react'

const pillars = [
  {
    number: '01',
    eyebrow: 'ZERO-KNOWLEDGE MODE',
    title: 'Only you hold the keys.',
    description: 'Your documents are encrypted on your device. Even BrillSign cannot read them.',
    icon: KeyRound,
  },
  {
    number: '02',
    eyebrow: 'DECENTRALISED STORAGE',
    title: 'No single point of failure.',
    description: 'Encrypted files are split across multiple storage nodes. No single location holds the complete document.',
    icon: Network,
  },
  {
    number: '03',
    eyebrow: 'DOCUMENT PRIVACY',
    title: 'Your documents. Your control.',
    description: 'You control who can view, sign and access your confidential documents.',
    icon: ScanEye,
  },
  {
    number: '04',
    eyebrow: 'SECURITY',
    title: 'Integrity you can verify.',
    description: 'Cryptographic seals make unauthorised changes detectable and help protect document integrity.',
    icon: ShieldCheck,
  },
]

export default function Pillars() {
  return (
    <section className="pillars-section section-shell" id="pillars">
      <div className="section-heading">
        <div><div className="eyebrow"><span className="eyebrow-dot" /> THE BRILLSIGN DIFFERENCE</div><h2>Privacy isn't a feature.<br /><span>It's the foundation.</span></h2></div>
        <p>Every layer is designed to keep your most important documents yours alone.</p>
      </div>
      <div className="pillar-grid">
        {pillars.map(({ number, eyebrow, title, description, icon: Icon }) => (
          <article className="pillar-card" key={number}>
            <span className="pillar-number">{number}</span>
            <div className="pillar-text">
              <div className="pillar-eyebrow">{eyebrow}</div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
            <span className="pillar-icon" aria-hidden="true"><Icon size={20} strokeWidth={1.5} /></span>
          </article>
        ))}
      </div>
    </section>
  )
}
