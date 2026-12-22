import { createHmac } from "node:crypto";
import { getSupabaseConfig, jsonResponse } from "../lib/supabase.mjs";
import { normalizeUserProfile } from "../lib/user-profile.mjs";

const turnstileUrl = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const usersPageSize = 1000;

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

async function getAccountCreationFailure(response) {
  let details = {};
  try {
    const result = await response.json();
    if (result && typeof result === "object" && !Array.isArray(result)) {
      details = result;
    }
  } catch (error) {
    // Supabase may return an empty or non-JSON error body.
  }

  const code = typeof details.code === "string" ? details.code : "";
  const message = [details.message, details.msg, details.error_description, details.error]
    .find((value) => typeof value === "string") || "";
  const reason = `${code} ${message}`.toLowerCase();

  if (response.status === 409 || /user_already_exists|email_exists|already registered|already exists/.test(reason)) {
    return {
      status: 409,
      alreadyExists: true,
      error: "Cette adresse e-mail est déjà associée à un compte. Connectez-vous, ou choisissez Google si vous aviez créé ce compte avec Google."
    };
  }
  if (/weak_password|password.*(weak|short|length|compromised)/.test(reason)) {
    return {
      status: 400,
      alreadyExists: false,
      error: "Ce mot de passe ne respecte pas les exigences de sécurité. Choisissez-en un autre d’au moins 8 caractères."
    };
  }
  if (response.status === 429) {
    return {
      status: 429,
      alreadyExists: false,
      error: "Supabase limite temporairement les créations de compte. Réessayez plus tard."
    };
  }
  if (response.status === 401 || response.status === 403) {
    return {
      status: 503,
      alreadyExists: false,
      error: "Le service d’inscription est mal configuré. Contactez l’administrateur."
    };
  }

  console.error("Supabase rejected account creation.", {
    status: response.status,
    code: code || "unknown"
  });
  return {
    status: response.status >= 500 ? 502 : 400,
    alreadyExists: false,
    error: response.status >= 500
      ? "Supabase est temporairement indisponible. Réessayez plus tard."
      : "Supabase a refusé la création du compte. Vérifiez l’adresse e-mail et le mot de passe, puis réessayez."
  };
}

function profileMatches(user, requestedProfile) {
  const metadata = user.user_metadata && typeof user.user_metadata === "object"
    ? user.user_metadata
    : {};
  const { profile, error } = normalizeUserProfile({
    email: user.email,
    firstName: metadata.first_name,
    lastName: metadata.last_name,
    phone: metadata.phone || user.phone
  });
  const normalizeName = (name) => name.normalize("NFC").toLocaleLowerCase("fr");

  return !error &&
    profile.email === requestedProfile.email &&
    normalizeName(profile.firstName) === normalizeName(requestedProfile.firstName) &&
    normalizeName(profile.lastName) === normalizeName(requestedProfile.lastName) &&
    profile.phone === requestedProfile.phone;
}

async function findUserByEmail(config, email) {
  for (let page = 1; page <= 10000; page += 1) {
    const usersUrl = new URL(`${config.url}/auth/v1/admin/users`);
    usersUrl.searchParams.set("page", String(page));
    usersUrl.searchParams.set("per_page", String(usersPageSize));
    const response = await fetch(usersUrl, { headers: serviceRoleHeaders(config) });
    if (!response.ok) {
      throw new Error("Supabase could not look up an existing account.");
    }

    let result;
    try {
      result = await response.json();
    } catch (error) {
      throw new Error("Supabase returned an invalid user list.");
    }
    if (!Array.isArray(result.users)) {
      throw new Error("Supabase returned an invalid user list.");
    }

    const user = result.users.find((candidate) =>
      typeof candidate.email === "string" && candidate.email.trim().toLowerCase() === email
    );
    if (user) {
      return user;
    }
    if (result.users.length < usersPageSize) {
      return null;
    }
  }

  throw new Error("Supabase returned too many user pages to search.");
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
  let user;
  let existingAccountActivated = false;
  try {
    response = await fetch(`${config.url}/auth/v1/admin/users`, {
      method: "POST",
      headers: serviceRoleHeaders(config),
      body: JSON.stringify({
        email: profile.email,
        password: body.password,
        email_confirm: true,
        user_metadata: {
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
    const failure = await getAccountCreationFailure(response);
    if (!failure.alreadyExists) {
      return jsonResponse({ error: failure.error }, failure.status);
    }

    let existingUser;
    try {
      existingUser = await findUserByEmail(config, profile.email);
    } catch (error) {
      console.error(error);
      return jsonResponse({ error: "Impossible de vérifier le compte existant. Réessayez plus tard." }, 502);
    }
    if (!existingUser || typeof existingUser.id !== "string" || existingUser.email_confirmed_at ||
        existingUser.app_metadata?.email_confirmation_skipped === true ||
        !profileMatches(existingUser, profile)) {
      return jsonResponse({ error: failure.error }, failure.status);
    }

    try {
      response = await fetch(
        `${config.url}/auth/v1/admin/users/${encodeURIComponent(existingUser.id)}`,
        {
          method: "PUT",
          headers: serviceRoleHeaders(config),
          body: JSON.stringify({
            password: body.password,
            email_confirm: true,
            user_metadata: {
              ...(existingUser.user_metadata || {}),
              first_name: profile.firstName,
              last_name: profile.lastName,
              phone: profile.phone
            }
          })
        }
      );
    } catch (error) {
      console.error(error);
      return jsonResponse({ error: "Impossible d’activer le compte existant. Réessayez plus tard." }, 502);
    }
    if (!response.ok) {
      console.error("Supabase could not activate a matching unconfirmed account.", {
        status: response.status
      });
      return jsonResponse({ error: "Impossible d’activer le compte existant. Réessayez plus tard." }, 502);
    }

    let activatedResult;
    try {
      activatedResult = await response.json();
    } catch (error) {
      console.error(error);
      return jsonResponse({ error: "Supabase a renvoyé une réponse d’activation invalide." }, 502);
    }
    user = activatedResult.user && typeof activatedResult.user === "object"
      ? activatedResult.user
      : activatedResult;
    existingAccountActivated = true;
  } else {
    let result;
    try {
      result = await response.json();
    } catch (error) {
      console.error(error);
      return jsonResponse({ error: "Supabase a renvoyé une réponse d’inscription invalide." }, 502);
    }
    user = result.user && typeof result.user === "object" ? result.user : result;
  }
  if (!user || typeof user.id !== "string" ||
      user.email?.trim().toLowerCase() !== profile.email || !user.email_confirmed_at) {
    console.error("Supabase did not return a confirmed user after registration.");
    return jsonResponse({ error: "Supabase n’a pas confirmé le compte créé. Contactez l’administrateur." }, 502);
  }

  let sessionResponse;
  try {
    sessionResponse = await fetch(`${config.url}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: {
        apikey: config.anonKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: profile.email,
        password: body.password
      })
    });
  } catch (error) {
    console.error(error);
    return jsonResponse({
      error: "Le compte a été créé, mais la connexion automatique a échoué. Connectez-vous avec vos identifiants."
    }, 502);
  }
  if (!sessionResponse.ok) {
    console.error("Supabase could not sign in the newly created user.");
    return jsonResponse({
      error: "Le compte a été créé, mais la connexion automatique a échoué. Connectez-vous avec vos identifiants."
    }, 502);
  }

  let session;
  try {
    session = await sessionResponse.json();
  } catch (error) {
    console.error(error);
    return jsonResponse({
      error: "Le compte a été créé, mais Supabase a renvoyé une session invalide. Connectez-vous avec vos identifiants."
    }, 502);
  }
  if (typeof session.access_token !== "string" || typeof session.refresh_token !== "string" ||
      session.user?.id !== user.id) {
    console.error("Supabase returned an invalid session for the newly created user.");
    return jsonResponse({
      error: "Le compte a été créé, mais Supabase a renvoyé une session invalide. Connectez-vous avec vos identifiants."
    }, 502);
  }

  return jsonResponse({
    created: true,
    existingAccountActivated,
    session: {
      access_token: session.access_token,
      refresh_token: session.refresh_token
    }
  }, 201);
}
