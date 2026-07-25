import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
    'https://cxtgijqlgvbyjiutrgxg.supabase.co',
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN4dGdpanFsZ3ZieWppdXRyZ3hnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjYxOTMyNzMsImV4cCI6MjA4MTc2OTI3M30.Cc4weO-3C-O22yF_aQdHpmkjvw8B2LFco5bptwL3z1Q'
);
