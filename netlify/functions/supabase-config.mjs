import { getSupabaseConfig, jsonResponse } from "../lib/supabase.mjs";

export default async function handler() {
  const config = getSupabaseConfig();
  if (!config) {
    return jsonResponse({ error: "Supabase is not configured." }, 503);
  }

  return jsonResponse({
    supabaseUrl: config.url,
    anonKey: config.anonKey,
    vapidPublicKey: process.env.VAPID_PUBLIC_KEY || "",
    googleEnabled: process.env.SUPABASE_GOOGLE_ENABLED === "true",
    turnstileSiteKey: config.turnstileSiteKey,
    signupEnabled: Boolean(
      config.serviceRoleKey &&
      config.adminEmail &&
      config.turnstileSiteKey &&
      config.turnstileSecretKey
    )
  });
}
