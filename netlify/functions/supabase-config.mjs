import { getSupabaseConfig, jsonResponse } from "../lib/supabase.mjs";

export default async function handler() {
  const config = getSupabaseConfig();
  if (!config) {
    return jsonResponse({ error: "Supabase is not configured." }, 503);
  }

  return jsonResponse({
    supabaseUrl: config.url,
    anonKey: config.anonKey,
    googleEnabled: process.env.SUPABASE_GOOGLE_ENABLED === "true"
  });
}
