import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.SUPABASE_URL || 'https://ysceseecnxjdqpsxxcpe.supabase.co';
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlzY2VzZWVjbnhqZHFwc3h4Y3BlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQyMTA1NDUsImV4cCI6MjA5OTc4NjU0NX0.ZysnREvugN02nZdNQnFknNArKERn4J-jgFw4JraM3b0';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
