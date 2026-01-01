import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://trvfkcijljckpfjwzqmw.supabase.co' 
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRydmZrY2lqbGpja3Bmand6cW13Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjcyMjc1MzYsImV4cCI6MjA4MjgwMzUzNn0.Anf4BDRbDxTm1Ujf4jZYQM5VMoxCQqDr2C6zgXBuKe0' 

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
