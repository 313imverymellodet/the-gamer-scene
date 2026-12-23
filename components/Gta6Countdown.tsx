import Link from 'next/link'

// GTA VI launched on November 19, 2026. The strip used to count down to launch; it now points
// readers to the hub as a static, server-rendered link (no clock, no pre-hydration "T-MINUS").
export default function Gta6Countdown() {
  return (
    <Link
      href="/gta-6"
      className="gta6-strip"
      aria-label="Grand Theft Auto VI is out now: patches, guides and news"
    >
      <span className="gta6-strip-brand" aria-hidden="true">
        <b>VI</b> WATCH
      </span>

      <span className="gta6-strip-clock">
        <em>GTA VI IS OUT NOW</em>
      </span>

      <span className="gta6-strip-date">
        PATCHES · GUIDES · NEWS · PS5 &amp; XBOX SERIES X|S
      </span>

      <span className="gta6-strip-cta" aria-hidden="true">
        TRACK EVERYTHING →
      </span>
    </Link>
  )
}
