import { Fingerprint, KeyRound, Network, ScanEye, ShieldCheck } from 'lucide-react'

const pillars = [
  {
    number: '01',
    eyebrow: 'ZERO-KNOWLEDGE MODE',
    title: 'Only you hold the keys.',
    description: 'Your documents are encrypted on your device. Even BrillSign cannot read them.',
    icon: KeyRound,
    art: 'keys-art',
    visual: <><div className="key-ring"><KeyRound size={34} strokeWidth={1.25} /></div><span className="key-orbit orbit-a" /><span className="key-orbit orbit-b" /><span className="art-caption">YOUR DEVICE <i /> ONLY YOU</span></>,
  },
  {
    number: '02',
    eyebrow: 'DECENTRALISED STORAGE',
    title: 'No single point of failure.',
    description: 'Encrypted files are split across multiple storage nodes. No single location holds the complete document.',
    icon: Network,
    art: 'network-art',
    visual: <><div className="network-lines"><i /><i /><i /><i /><i /><i /></div><span className="network-node central"><ShieldCheck size={18} /></span><span className="network-node n1" /><span className="network-node n2" /><span className="network-node n3" /><span className="network-node n4" /><span className="network-node n5" /><span className="art-caption">DISTRIBUTED <i /> ENCRYPTED</span></>,
  },
  {
    number: '03',
    eyebrow: 'DOCUMENT PRIVACY',
    title: 'Your documents. Your control.',
    description: 'You control who can view, sign and access your confidential documents.',
    icon: ScanEye,
    art: 'privacy-art',
    visual: <><div className="permission-card"><div className="permission-top"><span>ACCESS CONTROL</span><Fingerprint size={17} /></div><div className="permission-person"><span className="person-avatar">ME</span><span><b>Morgan Ellis</b><small>Document owner</small></span><span className="owner-pill">OWNER</span></div><div className="permission-line" /><div className="permission-setting"><span>View document</span><span className="permission-on"><i /></span></div><div className="permission-setting"><span>Sign document</span><span className="permission-on"><i /></span></div></div><span className="art-caption">YOU DECIDE <i /> WHO SEES</span></>,
  },
  {
    number: '04',
    eyebrow: 'SECURITY',
    title: 'Integrity you can verify.',
    description: 'Cryptographic seals make unauthorised changes detectable and help protect document integrity.',
    icon: ShieldCheck,
    art: 'integrity-art',
    visual: <><div className="seal-rings"><div className="seal-inner"><ShieldCheck size={35} strokeWidth={1.35} /></div></div><span className="hash-line">SHA-256 <i /> SIGNATURE MATCHED</span><span className="art-caption">SEALED <i /> UNALTERED</span></>,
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
        {pillars.map(({ number, eyebrow, title, description, icon: Icon, art, visual }) => (
          <article className={`pillar-card ${art}`} key={number}>
            <div className="pillar-art" aria-hidden="true">{visual}</div>
            <div className="pillar-text">
              <div className="pillar-meta"><span>{number} / 04</span><span className="pillar-icon"><Icon size={15} /></span></div>
              <div className="pillar-eyebrow">{eyebrow}</div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
