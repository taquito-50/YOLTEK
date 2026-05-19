import { supabase } from './src/lib/supabase.js'

const { data, error } = await supabase.from('tasks').select('*')
console.log(data, error)