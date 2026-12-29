import { createClient } from '@supabase/supabase-js'

// These values come from the .env file (or from Vercel / Netlify settings).
const url = (import.meta.env.VITE_SUPABASE_URL ?? '').trim()
const key = (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? '').trim()

export const isConfigured =
  /^https?:\/\/\S+$/.test(url) &&
  key !== '' &&
  !url.includes('your-project-id') &&
  !key.includes('your_key_here')

export const supabase = isConfigured
  ? createClient(new URL(url).origin, key, { auth: { persistSession: false } })
  : null
