import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

// Null until both settings exist, so the app can still run without a database.
export const supabase = url && key ? createClient(url, key) : null
