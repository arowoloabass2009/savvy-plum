import { createClient } from '@supabase/supabase-js'

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || 'https://vniwufxstumcdngbkubh.supabase.co'

const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZuaXd1ZnhzdHVtY2RuZ2JrdWJoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI2MjI3MzUsImV4cCI6MjA4ODE5ODczNX0.KMkg4DS9YA0PrIM0DzB-Qaitt4TIB0oex1Vz4wrqZP0'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

