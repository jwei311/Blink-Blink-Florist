/*
 * Supabase client setup.
 * The publishable key is intended for browser use. Never use a service_role/secret key here.
 */
const SUPABASE_URL = 'https://zwgoniphppyqxrhypwye.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_WARCGGX1RI9WvXk0zJoGpg_M1tAC9wW';

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
