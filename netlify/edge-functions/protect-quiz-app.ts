import { getUserProfileError } from "../lib/user-profile.mjs";

function deny(status, message) {
  return new Response(message, {
    status,
    headers: { "Cache-Control": "no-store" }
  });
}

function getSessionToken(request) {
  const cookies = request.headers.get("cookie") || "";
  const prefix = "revision_supabase_session=";
  const cookie = cookies.split(";").map((part) => part.trim()).find((part) => part.startsWith(prefix));
  return cookie ? cookie.slice(prefix.length) : "";
}

export default async function handler(request, context) {
  const supabaseUrl = Netlify.env.get("SUPABASE_URL")?.replace(/\/+$/, "");
  const anonKey = Netlify.env.get("SUPABASE_ANON_KEY");
  if (!supabaseUrl || !anonKey) {
    return deny(503, "Supabase authentication is not configured.");
  }

  const accessToken = getSessionToken(request);
  if (!accessToken) {
    return deny(401, "A verified account is required.");
  }

  const response = await fetch(`${supabaseUrl}/auth/v1/user`, {
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${accessToken}`
    }
  });
  if (response.status === 401) {
    return deny(401, "The session is invalid or expired.");
  }
  if (!response.ok) {
    return deny(502, "Supabase session verification is unavailable.");
  }

  const user = await response.json();
  const profileError = getUserProfileError(user);
  if (profileError) {
    return deny(403, profileError);
  }
  if (!user.email_confirmed_at || user.app_metadata?.email_confirmation_skipped === true) {
    return deny(403, "Email confirmation is required.");
  }
  const bannedUntil = Date.parse(user.banned_until || "");
  if (Number.isFinite(bannedUntil) && bannedUntil > Date.now()) {
    return deny(403, "This account has been suspended.");
  }

  return context.next();
}
