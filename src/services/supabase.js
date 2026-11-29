import { createClient } from "@supabase/supabase-js";
export const supabaseUrl = "https://vrnkfoaukvjfswqukqmf.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZybmtmb2F1a3ZqZnN3cXVrcW1mIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE0ODgxMzQsImV4cCI6MjA4NzA2NDEzNH0.h-RrBEoNsf483vft7GbayfYA65hckGjd95tzjrbsq34";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
