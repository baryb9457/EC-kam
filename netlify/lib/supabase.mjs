export function getSupabaseConfig() {
  const url = process.env.SUPABASE_URL?.replace(/\/+$/, "");
  const anonKey = process.env.SUPABASE_ANON_KEY;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const turnstileSiteKey = process.env.TURNSTILE_SITE_KEY?.trim() || "";
  const turnstileSecretKey = process.env.TURNSTILE_SECRET_KEY || "";

  if (!url || !anonKey) {
    return null;
  }

  return { url, anonKey, serviceRoleKey, adminEmail, turnstileSiteKey, turnstileSecretKey };
}

export function getBearerToken(request) {
  const authorization = request.headers.get("authorization") || "";
  const match = authorization.match(/^Bearer ([^\s]+)$/i);
  return match ? match[1] : "";
}

export async function getSupabaseUser(accessToken, config) {
  const response = await fetch(`${config.url}/auth/v1/user`, {
    headers: {
      apikey: config.anonKey,
      Authorization: `Bearer ${accessToken}`
    }
  });

  if (response.status === 401) {
    return null;
  }
  if (!response.ok) {
    throw new Error("Supabase could not validate the user session.");
  }

  return response.json();
}

export function hasVerifiedEmail(user) {
  return Boolean(user.email_confirmed_at) &&
    user.app_metadata?.email_confirmation_skipped !== true;
}

export function isSupabaseUserBanned(user) {
  const bannedUntil = Date.parse(user.banned_until || "");
  return Number.isFinite(bannedUntil) && bannedUntil > Date.now();
}

export function isConfiguredAdmin(user, adminEmail) {
  return Boolean(adminEmail && user.email?.trim().toLowerCase() === adminEmail);
}

export function jsonResponse(body, status = 200, extraHeaders = {}) {
  const headers = new Headers({
    "Cache-Control": "no-store",
    "Content-Type": "application/json; charset=utf-8"
  });
  for (const [name, value] of Object.entries(extraHeaders)) {
    headers.set(name, value);
  }

  return new Response(JSON.stringify(body), { status, headers });
}
