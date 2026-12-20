import { getSupabaseConfig, jsonResponse } from "../lib/supabase.mjs";

const pageSize = 1000;

function adminHeaders(config) {
  return {
    apikey: config.serviceRoleKey,
    Authorization: `Bearer ${config.serviceRoleKey}`
  };
}

async function findSuspensionReason(email, config) {
  for (let page = 1; page <= 10000; page += 1) {
    const usersUrl = new URL(`${config.url}/auth/v1/admin/users`);
    usersUrl.searchParams.set("page", String(page));
    usersUrl.searchParams.set("per_page", String(pageSize));

    const response = await fetch(usersUrl, { headers: adminHeaders(config) });
    if (!response.ok) {
      throw new Error("Supabase could not retrieve the suspension notice.");
    }

    const result = await response.json();
    if (!Array.isArray(result.users)) {
      throw new Error("Supabase returned an invalid user list.");
    }

    const user = result.users.find((item) => item.email?.trim().toLowerCase() === email);
    if (user) {
      const bannedUntil = Date.parse(user.banned_until || "");
      const reason = user.app_metadata?.suspension_reason;
      return Number.isFinite(bannedUntil) && bannedUntil > Date.now() && typeof reason === "string"
        ? reason.trim()
        : "";
    }
    if (result.users.length < pageSize) {
      return "";
    }
  }

  throw new Error("Supabase returned too many user pages.");
}

export default async function handler(request) {
  if (request.method !== "POST") {
    return jsonResponse({ error: "Method not allowed." }, 405);
  }

  const config = getSupabaseConfig();
  if (!config || !config.serviceRoleKey) {
    return jsonResponse({ error: "Supabase is not configured." }, 503);
  }

  let body;
  try {
    body = await request.json();
  } catch (error) {
    return jsonResponse({ error: "Invalid JSON request." }, 400);
  }
  if (!body || typeof body !== "object" ||
      typeof body.email !== "string" || !body.email.trim() || body.email.length > 320 ||
      typeof body.password !== "string" || !body.password || body.password.length > 1024) {
    return jsonResponse({ error: "Email and password are required." }, 400);
  }

  const email = body.email.trim().toLowerCase();
  let authResponse;
  try {
    authResponse = await fetch(`${config.url}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: {
        apikey: config.anonKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password: body.password })
    });
  } catch (error) {
    return jsonResponse({ error: "Supabase could not validate the credentials." }, 502);
  }

  let authResult;
  try {
    authResult = await authResponse.json();
  } catch (error) {
    return jsonResponse({ error: "Supabase returned an invalid authentication response." }, 502);
  }
  const authErrorCode = authResult && typeof authResult === "object" ? authResult.code : "";
  const authErrorMessage = authResult && typeof authResult === "object"
    ? authResult.msg || authResult.message || ""
    : "";
  const isBanned = authResponse.status === 403 &&
    (authErrorCode === "user_banned" || /user is banned/i.test(authErrorMessage));
  if (!isBanned) {
    return jsonResponse({ error: "Credentials could not be verified." }, 401);
  }

  try {
    const reason = await findSuspensionReason(email, config);
    return jsonResponse({ reason });
  } catch (error) {
    return jsonResponse({ error: "The suspension notice could not be loaded." }, 502);
  }
}
