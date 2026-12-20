import { createHmac } from "node:crypto";
import { getSupabaseConfig, jsonResponse } from "../lib/supabase.mjs";
import { normalizeUserProfile } from "../lib/user-profile.mjs";

const turnstileUrl = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

function serviceRoleHeaders(config) {
  return {
    apikey: config.serviceRoleKey,
    Authorization: `Bearer ${config.serviceRoleKey}`,
    "Content-Type": "application/json"
  };
}

async function consumeSignupAttempt(config, ip) {
  const ipHash = createHmac("sha256", config.serviceRoleKey).update(ip).digest("hex");
  const response = await fetch(`${config.url}/rest/v1/rpc/consume_signup_attempt`, {
    method: "POST",
    headers: serviceRoleHeaders(config),
    body: JSON.stringify({ p_ip_hash: ipHash })
  });
  if (!response.ok) {
    throw new Error("Supabase could not enforce signup rate limits.");
  }

  const allowed = await response.json();
  if (typeof allowed !== "boolean") {
    throw new Error("Supabase returned an invalid signup rate-limit response.");
  }
  return allowed;
}

async function verifyTurnstile(config, token, ip) {
  const body = new URLSearchParams({
    secret: config.turnstileSecretKey,
    response: token,
    remoteip: ip
  });
  const response = await fetch(turnstileUrl, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body
  });
  if (!response.ok) {
    throw new Error("Turnstile verification is unavailable.");
  }

  const result = await response.json();
  return result.success === true && result.action === "signup";
}

export default async function handler(request, context) {
  if (request.method !== "POST") {
    return jsonResponse({ error: "Method not allowed." }, 405);
  }

  const config = getSupabaseConfig();
  if (!config || !config.serviceRoleKey || !config.adminEmail ||
      !config.turnstileSiteKey || !config.turnstileSecretKey) {
    return jsonResponse({ error: "L’inscription sécurisée n’est pas configurée." }, 503);
  }

  let body;
  try {
    body = await request.json();
  } catch (error) {
    return jsonResponse({ error: "Invalid JSON request." }, 400);
  }
  if (!body || typeof body !== "object" || Array.isArray(body) ||
      typeof body.password !== "string" || body.password.length < 8 || body.password.length > 1024 ||
      typeof body.turnstileToken !== "string" || !body.turnstileToken || body.turnstileToken.length > 2048) {
    return jsonResponse({ error: "Vérifiez les données du compte et la protection anti-robot." }, 400);
  }

  const { profile, error } = normalizeUserProfile(body);
  if (error) {
    return jsonResponse({ error }, 400);
  }
  if (profile.email === config.adminEmail) {
    return jsonResponse({ error: "Cette adresse est réservée au compte administrateur." }, 403);
  }

  const ip = typeof context?.ip === "string" ? context.ip : "";
  if (!ip) {
    return jsonResponse({ error: "L’adresse réseau de la demande n’est pas disponible." }, 503);
  }

  let allowed;
  try {
    allowed = await consumeSignupAttempt(config, ip);
  } catch (error) {
    console.error(error);
    return jsonResponse({ error: "La protection des inscriptions est indisponible." }, 503);
  }
  if (!allowed) {
    return jsonResponse({ error: "Trop de tentatives. Réessayez dans une heure." }, 429);
  }

  let captchaValid;
  try {
    captchaValid = await verifyTurnstile(config, body.turnstileToken, ip);
  } catch (error) {
    console.error(error);
    return jsonResponse({ error: "La vérification anti-robot est indisponible." }, 502);
  }
  if (!captchaValid) {
    return jsonResponse({ error: "La vérification anti-robot a échoué. Réessayez." }, 400);
  }

  let response;
  try {
    response = await fetch(`${config.url}/auth/v1/signup`, {
      method: "POST",
      headers: {
        apikey: config.anonKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: profile.email,
        password: body.password,
        data: {
          first_name: profile.firstName,
          last_name: profile.lastName,
          phone: profile.phone
        },
      })
    });
  } catch (error) {
    console.error(error);
    return jsonResponse({ error: "La création du compte a échoué. Réessayez." }, 502);
  }

  if (!response.ok) {
    return jsonResponse({
      error: "La création du compte a échoué. Vérifiez les données ou connectez-vous si un compte existe déjà."
    }, response.status >= 500 ? 502 : 400);
  }

  let result;
  try {
    result = await response.json();
  } catch (error) {
    console.error(error);
    return jsonResponse({ error: "Supabase a renvoyé une réponse d’inscription invalide." }, 502);
  }
  const user = result.user && typeof result.user === "object" ? result.user : result;
  const sessionIssued = Boolean(
    result.session ||
    result.access_token ||
    result.refresh_token
  );
  if (!user || typeof user.id !== "string" || sessionIssued || user.email_confirmed_at) {
    console.error("Email confirmation must be enabled for Supabase registrations.");
    return jsonResponse({ error: "La confirmation d’adresse e-mail doit être activée dans Supabase." }, 503);
  }

  return jsonResponse({ created: true }, 201);
}
