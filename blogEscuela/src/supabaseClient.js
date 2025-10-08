import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ucjkvaltdstizyycvvpm.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVjamt2YWx0ZHN0aXp5eWN2dnBtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk4OTk3NzgsImV4cCI6MjA3NTQ3NTc3OH0.jzEKtAXxIKEXt_r4HUJkWLjpIOcmO-vCGSRyb1CboWE'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
