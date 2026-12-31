'use client'

export const UTM_FIELDS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const

const STORAGE_KEY = 'tgs-utm'
const MAX_LENGTH = 200

/**
 * UTM values for this visit.
 *
 * Readers rarely subscribe on the page they land on, so values found in the URL are kept in
 * sessionStorage until the tab closes. A newer tagged link replaces the stored set as a whole.
 */
export function readUtm(): Record<string, string> {
  const params = new URLSearchParams(window.location.search)
  const found: Record<string, string> = {}
  for (const field of UTM_FIELDS) {
    const value = params.get(field)?.trim()
    if (value) found[field] = value.slice(0, MAX_LENGTH)
  }
  try {
    if (Object.keys(found).length > 0) {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(found))
      return found
    }
    const stored: unknown = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? '{}')
    return stored && typeof stored === 'object' ? (stored as Record<string, string>) : {}
  } catch {
    return found
  }
}
