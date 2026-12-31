'use client'

import { track } from '@/lib/analytics'

export function studioUrl(placement: string): string {
  return `https://play.mellovibes.io/links?utm_source=tgs&utm_medium=referral&utm_campaign=studio&utm_content=${placement}`
}

/**
 * The step after a signup: the editor's own games. Always says who makes them, because the site
 * also reviews games.
 */
export default function StudioPromo({ placement }: { placement: string }) {
  return (
    <p className="studio-promo">
      While you wait: our editor, Romello Morris, also makes games.{' '}
      <a
        href={studioUrl(placement)}
        onClick={() => track('studio_promo_clicked', { placement })}
      >
        Play them free
      </a>
    </p>
  )
}
