import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ipxbrygzgqxqambwethcs.supabase.co'
const supabaseAnonKey = 'sb_publishable_skOiV9i-l61FW71u2oWUPw_EOvMv92z'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)