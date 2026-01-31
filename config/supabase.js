require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = "https://citmcyknyogtvdizqbck.supabase.co" //process.env.SUPABASE_URL;
const supabaseServiceKey = " eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNpdG1jeWtueW9ndHZkaXpxYmNrIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2OTczOTIwNSwiZXhwIjoyMDg1MzE1MjA1fQ.atgyCbKS8_9cZLE2Np0h0QUDrnqn-aTJV" //process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  throw new Error('SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY doivent être définis dans .env');
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

module.exports = { supabase };
