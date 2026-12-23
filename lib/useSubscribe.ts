'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { track } from '@/lib/analytics'

const UTM_FIELDS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const

export type SubscribeStatus = 'idle' | 'loading' | 'ok' | 'error'

/** beehiiv magic subscribe link for TheGamerScene. `{{email}}` is replaced with the address. */
const BEEHIIV_MAGIC_LINK =
  'https://magic.beehiiv.com/v1/44aa55eb-a5b6-41e5-a5da-529910266eb6?email={{email}}'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_EMAIL_LENGTH = 254

function buildMagicLink(email: string, utm: Record<string, string>): string {
  const url = new URL(BEEHIIV_MAGIC_LINK.replace('{{email}}', encodeURIComponent(email)))
  for (const [key, value] of Object.entries(utm)) url.searchParams.set(key, value)
  return url.toString()
}

/**
 * Shared signup logic for every subscribe surface on the site.
 *
 * Signups go through beehiiv's magic subscribe link, opened in a new tab. UTM values on the
 * landing URL are appended to it so beehiiv can attribute the signup, and a filled honeypot
 * never reaches beehiiv.
 *
 * `ok` means "sent to beehiiv", NOT "this person is subscribed" — with double opt-in they are not
 * a subscriber until they click the confirmation link. Callers must say so.
 */
export function useSubscribe() {
  const [utm, setUtm] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<SubscribeStatus>('idle')
  const [message, setMessage] = useState('')
  const startedRef = useRef(false)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const found: Record<string, string> = {}
    for (const field of UTM_FIELDS) {
      const value = params.get(field)
      if (value) found[field] = value
    }
    setUtm(found)
  }, [])

  const subscribe = useCallback(
    async (email: string, honeypot: string): Promise<boolean> => {
      setMessage('')

      // Honeypot: a human can't fill the hidden field. Look successful, but never reach beehiiv.
      if (honeypot.trim() !== '') {
        setStatus('ok')
        return true
      }

      const clean = email.trim().toLowerCase()
      if (clean.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(clean)) {
        setStatus('error')
        setMessage('Please enter a valid email address.')
        return false
      }

      // Opened synchronously inside the submit handler, before any await, so browsers treat it
      // as a user action and don't block the new tab.
      const url = buildMagicLink(clean, utm)
      // Don't pass the 'noopener' feature: window.open then always returns null, which made the
      // fallback below fire too and send the reader to beehiiv in both tabs. Cut the opener link
      // manually instead.
      const tab = window.open(url, '_blank')
      if (tab) tab.opener = null
      else window.location.assign(url)

      setStatus('ok')
      // "submitted", never "confirmed" — beehiiv owns the confirmation step.
      // utm_source only; the email address must never reach analytics.
      track('newsletter_signup_submitted', { utm_source: utm.utm_source ?? 'direct' })
      return true
    },
    [utm]
  )

  /** Call when the visitor first interacts with the field. Fires at most once per mount. */
  const notifyStarted = useCallback(() => {
    if (startedRef.current) return
    startedRef.current = true
    track('newsletter_signup_started', { utm_source: utm.utm_source ?? 'direct' })
  }, [utm])

  return { status, message, subscribe, notifyStarted, utm }
}
