import {
  getBearerToken,
  getSupabaseConfig,
  getSupabaseUser,
  hasVerifiedContacts,
  isConfiguredAdmin,
  isSupabaseUserBanned,
  jsonResponse
} from "../lib/supabase.mjs";

function getTokenExpiry(accessToken) {
  try {
    const payload = JSON.parse(Buffer.from(accessToken.split(".")[1], "base64url").toString("utf8"));
    return Number(payload.exp) || 0;
  } catch (error) {
    return 0;
  }
}

export default async function handler(request) {
  if (request.method !== "POST") {
    return jsonResponse({ error: "Method not allowed." }, 405);
  }

  const config = getSupabaseConfig();
  if (!config) {
    return jsonResponse({ error: "Supabase is not configured." }, 503);
  }

  const accessToken = getBearerToken(request);
  if (!accessToken || accessToken.length > 10000) {
    return jsonResponse({ error: "A valid Supabase access token is required." }, 401);
  }

  const user = await getSupabaseUser(accessToken, config);
  if (!user) {
    return jsonResponse({ error: "The Supabase session is invalid or expired." }, 401);
  }
  if (!hasVerifiedContacts(user)) {
    return jsonResponse({ error: "Both the email and phone number must be verified." }, 403);
  }
  if (isSupabaseUserBanned(user)) {
    return jsonResponse({ error: "Ce compte a été suspendu par un administrateur.", code: "account_suspended" }, 403);
  }

  const expiry = getTokenExpiry(accessToken);
  const remaining = expiry ? expiry - Math.floor(Date.now() / 1000) : 3600;
  const maxAge = Math.max(1, Math.min(3600, remaining));
  const sessionCookie = `revision_supabase_session=${accessToken}; Max-Age=${maxAge}; Path=/; HttpOnly; Secure; SameSite=Lax`;
  return jsonResponse({
    authenticated: true,
    isAdmin: isConfiguredAdmin(user, config.adminEmail)
  }, 200, { "Set-Cookie": sessionCookie });
}
