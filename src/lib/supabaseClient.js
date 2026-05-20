import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://wzjngcpiabkaiyuzymad.supabase.co'
const supabaseAnonKey =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind6am5nY3BpYWJrYWl5dXp5bWFkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkyMjI1MDYsImV4cCI6MjA5NDc5ODUwNn0.S_OmeckXvvq9ffrTfP7EYqn_zD2Z_-Dc1pAiYboDRsw'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
