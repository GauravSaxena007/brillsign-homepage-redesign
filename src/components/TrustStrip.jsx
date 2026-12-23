import { FileClock, KeyRound, LockKeyhole, ScanLine } from 'lucide-react'

const assurances = [
  { title: 'AES-256 Encryption', icon: LockKeyhole },
  { title: 'SHA-256 Seal', icon: ScanLine },
  { title: 'Keys Held by Signers', icon: KeyRound },
  { title: 'Complete Audit Trail', icon: FileClock },
]

export default function TrustStrip() {
  return (
    <section className="trust-section section-shell" id="security" aria-label="Security commitments">
      <span className="trust-label">SECURITY, BUILT IN</span>
      <div className="trust-items">
        {assurances.map(({ title, icon: Icon }) => (
          <div className="trust-item" key={title}><Icon size={17} strokeWidth={1.6} /><span>{title}</span></div>
        ))}
      </div>
    </section>
  )
}
