import { createClient } from '@supabase/supabase-js';
import { KEYS } from './api';

const supabaseUrl = KEYS.SUPABASE_URL;
const supabaseAnonKey = KEYS.SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        storage: window.localStorage
    }
});
