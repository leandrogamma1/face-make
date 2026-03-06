// js/supabase.js

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

// =====================================
// CONFIGURAÇÃO DO SUPABASE
// =====================================

const SUPABASE_URL = "COLE_SUA_PROJECT_URL_AQUI";
const SUPABASE_ANON_KEY = "COLE_SUA_ANON_KEY_AQUI";

// =====================================
// CLIENTE SUPABASE
// =====================================

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  {
    auth: {

      // mantém login salvo
      persistSession: true,

      // renova token automaticamente
      autoRefreshToken: true,

      // detecta login em outras abas
      detectSessionInUrl: true

    }
  }
);