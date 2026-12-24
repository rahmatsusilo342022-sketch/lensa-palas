
const SUPABASE_URL = "https://pjbgaodvweusybpqpycc.supabase.co";

const SUPABASE_KEY = "sb_publishable_440gpAiOxr-wGv-ONXXqOg_uu51kY5W";

window.clientSupabase = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
