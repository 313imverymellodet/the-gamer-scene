'use client'

import { useEffect } from 'react'
import { readUtm } from '@/lib/attribution'

/** Remembers the UTM tags of the page a visit starts on, whichever page that is. */
export default function CaptureUtm() {
  useEffect(() => {
    readUtm()
  }, [])
  return null
}
