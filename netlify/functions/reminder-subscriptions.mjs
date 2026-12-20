import {
  getBearerToken,
  getSupabaseConfig,
  getSupabaseUser,
  hasVerifiedEmail,
  isSupabaseUserBanned,
  jsonResponse
} from "../lib/supabase.mjs";
import { getUserProfileError } from "../lib/user-profile.mjs";

const tableUrl = "revision_reminder_subscriptions";
const allowedPushHosts = [
  "fcm.googleapis.com",
  "push.services.mozilla.com",
  "push.apple.com",
  "notify.windows.com"
];

function databaseHeaders(config, prefer) {
  return {
    apikey: config.serviceRoleKey,
    Authorization: `Bearer ${config.serviceRoleKey}`,
    "Content-Type": "application/json",
    ...(prefer ? { Prefer: prefer } : {})
  };
}

function parseEndpoint(value) {
  if (typeof value !== "string" || value.length > 4096) {
    return null;
  }

  try {
    const endpoint = new URL(value);
    const allowedHost = allowedPushHosts.some((host) =>
      endpoint.hostname === host || endpoint.hostname.endsWith(`.${host}`)
    );
    if (endpoint.protocol !== "https:" || !allowedHost ||
        endpoint.username || endpoint.password || (endpoint.port && endpoint.port !== "443")) {
      return null;
    }
    return endpoint.href;
  } catch (error) {
    return null;
  }
}

function parseKey(value, expectedLength) {
  if (typeof value !== "string" || !/^[A-Za-z0-9_-]+$/.test(value)) {
    return null;
  }
  const decoded = Buffer.from(value, "base64url");
  return decoded.length === expectedLength ? value : null;
}

function parseReminder(body) {
  const subscription = body?.subscription;
  const endpoint = parseEndpoint(subscription?.endpoint);
  const p256dh = parseKey(subscription?.keys?.p256dh, 65);
  const auth = parseKey(subscription?.keys?.auth, 16);
  const reminderMinute = body?.reminderMinute;
  const timezone = body?.timezone;

  if (!endpoint || !p256dh || !auth ||
      !Number.isInteger(reminderMinute) || reminderMinute < 0 ||
      reminderMinute >= 1440 || reminderMinute % 15 !== 0 ||
      typeof timezone !== "string" || timezone.length > 100) {
    return null;
  }

  try {
    new Intl.DateTimeFormat("en-US", { timeZone: timezone });
  } catch (error) {
    return null;
  }

  return { endpoint, p256dh, auth, reminderMinute, timezone };
}

async function getAuthenticatedUser(request, config) {
  const accessToken = getBearerToken(request);
  if (!accessToken) {
    return { response: jsonResponse({ error: "Authentication is required." }, 401) };
  }

  const user = await getSupabaseUser(accessToken, config);
  if (!user) {
    return { response: jsonResponse({ error: "The Supabase session is invalid or expired." }, 401) };
  }
  if (getUserProfileError(user)) {
    return { response: jsonResponse({ error: "A complete, valid user profile is required." }, 403) };
  }
  if (!hasVerifiedEmail(user) || isSupabaseUserBanned(user)) {
    return { response: jsonResponse({ error: "A verified, active account is required." }, 403) };
  }

  return { user };
}

function getPushEndpointUrl(config, endpoint, select) {
  const url = new URL(`${config.url}/rest/v1/${tableUrl}`);
  url.searchParams.set("select", select);
  url.searchParams.set("endpoint", `eq.${endpoint}`);
  return url;
}

async function readJson(response) {
  try {
    return await response.json();
  } catch (error) {
    return null;
  }
}

export default async function handler(request) {
  if (!["GET", "POST", "DELETE"].includes(request.method)) {
    return jsonResponse({ error: "Method not allowed." }, 405);
  }

  const config = getSupabaseConfig();
  if (!config || !config.serviceRoleKey) {
    return jsonResponse({ error: "Reminder storage is not configured." }, 503);
  }

  const { user, response: authResponse } = await getAuthenticatedUser(request, config);
  if (authResponse) {
    return authResponse;
  }

  if (request.method === "GET") {
    const endpoint = parseEndpoint(new URL(request.url).searchParams.get("endpoint"));
    if (!endpoint) {
      return jsonResponse({ error: "A valid push endpoint is required." }, 400);
    }

    const response = await fetch(getPushEndpointUrl(config, endpoint, "user_id,reminder_minute,timezone"), {
      headers: databaseHeaders(config)
    });
    const rows = await readJson(response);
    if (!response.ok || !Array.isArray(rows)) {
      return jsonResponse({ error: "Supabase could not load reminder settings." }, 502);
    }

    const row = rows.find((item) => item.user_id === user.id);
    return jsonResponse({
      enabled: Boolean(row),
      reminderMinute: row?.reminder_minute ?? null,
      timezone: row?.timezone ?? null
    });
  }

  if (request.method === "POST") {
    if (!process.env.VAPID_PUBLIC_KEY || !process.env.VAPID_PRIVATE_KEY || !process.env.VAPID_SUBJECT) {
      return jsonResponse({ error: "Push notifications are not configured on Netlify." }, 503);
    }

    let body;
    try {
      body = await request.json();
    } catch (error) {
      return jsonResponse({ error: "Invalid JSON request." }, 400);
    }
    const reminder = parseReminder(body);
    if (!reminder) {
      return jsonResponse({ error: "Invalid push subscription or reminder time." }, 400);
    }

    const existingResponse = await fetch(getPushEndpointUrl(config, reminder.endpoint, "user_id"), {
      headers: databaseHeaders(config)
    });
    const existingRows = await readJson(existingResponse);
    if (!existingResponse.ok || !Array.isArray(existingRows)) {
      return jsonResponse({ error: "Supabase could not validate the push subscription." }, 502);
    }
    if (existingRows.some((row) => row.user_id !== user.id)) {
      return jsonResponse({ error: "This push subscription belongs to another account." }, 409);
    }

    const url = new URL(`${config.url}/rest/v1/${tableUrl}`);
    url.searchParams.set("on_conflict", "endpoint");
    const response = await fetch(url, {
      method: "POST",
      headers: databaseHeaders(config, "resolution=merge-duplicates,return=minimal"),
      body: JSON.stringify({
        endpoint: reminder.endpoint,
        user_id: user.id,
        p256dh: reminder.p256dh,
        auth: reminder.auth,
        reminder_minute: reminder.reminderMinute,
        timezone: reminder.timezone
      })
    });
    if (!response.ok) {
      return jsonResponse({ error: "Supabase could not save reminder settings." }, 502);
    }

    return jsonResponse({ enabled: true });
  }

  let body;
  try {
    body = await request.json();
  } catch (error) {
    return jsonResponse({ error: "Invalid JSON request." }, 400);
  }
  const endpoint = parseEndpoint(body?.endpoint);
  if (!endpoint) {
    return jsonResponse({ error: "A valid push endpoint is required." }, 400);
  }

  const url = getPushEndpointUrl(config, endpoint, "endpoint");
  url.searchParams.set("user_id", `eq.${user.id}`);
  const response = await fetch(url, {
    method: "DELETE",
    headers: databaseHeaders(config, "return=minimal")
  });
  if (!response.ok) {
    return jsonResponse({ error: "Supabase could not disable reminder settings." }, 502);
  }

  return jsonResponse({ enabled: false });
}
