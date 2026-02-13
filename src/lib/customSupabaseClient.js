import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ktujkgpkdygcjpjnhumt.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt0dWprZ3BrZHlnY2pwam5odW10Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ5ODUzMDAsImV4cCI6MjA4MDU2MTMwMH0.kIllTzelEqfkbgqR7MaDqgat-I3YcG0kxj9qmA1Ivr8';

const customSupabaseClient = createClient(supabaseUrl, supabaseAnonKey);

export default customSupabaseClient;

export { 
    customSupabaseClient,
    customSupabaseClient as supabase,
};
