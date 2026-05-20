import { supabase } from './lib/supabase.js'

const { data, error } = await supabase.from('tasks').select('*')
console.log(data, error)