import {
  getBearerToken,
  getSupabaseConfig,
  getSupabaseUser,
  hasVerifiedEmail,
  isConfiguredAdmin,
  isSupabaseUserBanned,
  jsonResponse
} from "../lib/supabase.mjs";
import { getUserProfileError } from "../lib/user-profile.mjs";

const pageSize = 50;
const countPageSize = 1000;

async function getAdminUser(request, config) {
  if (!config.serviceRoleKey || !config.adminEmail) {
    return { response: jsonResponse({ error: "Admin access is not configured." }, 503) };
  }

  const accessToken = getBearerToken(request);
  if (!accessToken) {
    return { response: jsonResponse({ error: "Authentication is required." }, 401) };
  }

  const user = await getSupabaseUser(accessToken, config);
  if (!user) {
    return { response: jsonResponse({ error: "The Supabase session is invalid or expired." }, 401) };
  }
  if (getUserProfileError(user) || !hasVerifiedEmail(user) ||
      isSupabaseUserBanned(user) || !isConfiguredAdmin(user, config.adminEmail)) {
    return { response: jsonResponse({ error: "Admin access is not permitted." }, 403) };
  }

  return { user };
}

function adminHeaders(config) {
  return {
    apikey: config.serviceRoleKey,
    Authorization: `Bearer ${config.serviceRoleKey}`,
    "Content-Type": "application/json"
  };
}

async function countUsers(config) {
  let totalUsers = 0;
  for (let page = 1; page <= 10000; page += 1) {
    const usersUrl = new URL(`${config.url}/auth/v1/admin/users`);
    usersUrl.searchParams.set("page", String(page));
    usersUrl.searchParams.set("per_page", String(countPageSize));
    const response = await fetch(usersUrl, { headers: adminHeaders(config) });
    if (!response.ok) {
      return { error: "Supabase could not count users." };
    }

    let result;
    try {
      result = await response.json();
    } catch (error) {
      return { error: "Supabase returned an invalid user count response." };
    }
    if (!Array.isArray(result.users)) {
      return { error: "Supabase returned an invalid user count response." };
    }

    totalUsers += result.users.length;
    if (result.users.length < countPageSize) {
      return { totalUsers };
    }
  }

  return { error: "Supabase returned too many user pages to count." };
}

function userSummary(user) {
  const metadata = user.user_metadata || {};
  const appMetadata = user.app_metadata || {};
  return {
    id: user.id,
    email: user.email || "",
    firstName: typeof metadata.first_name === "string" ? metadata.first_name : "",
    lastName: typeof metadata.last_name === "string" ? metadata.last_name : "",
    phone: user.phone || (typeof metadata.phone === "string" ? metadata.phone : ""),
    emailConfirmed: hasVerifiedEmail(user),
    createdAt: user.created_at || null,
    lastSignInAt: user.last_sign_in_at || null,
    bannedUntil: user.banned_until || null,
    suspensionReason: typeof appMetadata.suspension_reason === "string" ? appMetadata.suspension_reason : ""
  };
}

async function getAdminTargetUser(userId, config) {
  const response = await fetch(`${config.url}/auth/v1/admin/users/${encodeURIComponent(userId)}`, {
    headers: adminHeaders(config)
  });
  if (response.status === 404) {
    return { errorResponse: jsonResponse({ error: "User not found." }, 404) };
  }
  if (!response.ok) {
    return { errorResponse: jsonResponse({ error: "Supabase could not retrieve this user." }, 502) };
  }

  const result = await response.json();
  const user = result.user || result;
  if (!user || typeof user !== "object" || user.id !== userId) {
    return { errorResponse: jsonResponse({ error: "Supabase returned an invalid user." }, 502) };
  }
  return { user };
}

export default async function handler(request) {
  if (!["GET", "POST"].includes(request.method)) {
    return jsonResponse({ error: "Method not allowed." }, 405);
  }

  const config = getSupabaseConfig();
  if (!config) {
    return jsonResponse({ error: "Supabase is not configured." }, 503);
  }

  const { user: adminUser, response: authResponse } = await getAdminUser(request, config);
  if (authResponse) {
    return authResponse;
  }

  if (request.method === "GET") {
    const requestedPage = Number(new URL(request.url).searchParams.get("page") || 1);
    if (!Number.isInteger(requestedPage) || requestedPage < 1 || requestedPage > 10000) {
      return jsonResponse({ error: "Invalid page number." }, 400);
    }

    const usersUrl = new URL(`${config.url}/auth/v1/admin/users`);
    usersUrl.searchParams.set("page", String(requestedPage));
    usersUrl.searchParams.set("per_page", String(pageSize));
    const response = await fetch(usersUrl, { headers: adminHeaders(config) });
    if (!response.ok) {
      return jsonResponse({ error: "Supabase could not list users." }, 502);
    }

    const result = await response.json();
    if (!Array.isArray(result.users)) {
      return jsonResponse({ error: "Supabase returned an invalid user list." }, 502);
    }

    const countResult = await countUsers(config);
    if (countResult.error) {
      return jsonResponse({ error: countResult.error }, 502);
    }

    return jsonResponse({
      users: result.users.map(userSummary),
      totalUsers: countResult.totalUsers,
      page: requestedPage,
      hasNext: result.users.length === pageSize
    });
  }

  let body;
  try {
    body = await request.json();
  } catch (error) {
    return jsonResponse({ error: "Invalid JSON request." }, 400);
  }

  if (!body || typeof body !== "object" ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(body.userId || "") ||
      !["suspend", "restore", "updateReason"].includes(body.action)) {
    return jsonResponse({ error: "Invalid user action." }, 400);
  }
  if (body.userId === adminUser.id) {
    return jsonResponse({ error: "The administrator cannot change their own access." }, 400);
  }

  if ((body.action === "suspend" || body.action === "updateReason") &&
      (typeof body.reason !== "string" || !body.reason.trim() || body.reason.trim().length > 1000)) {
    return jsonResponse({ error: "Enter a suspension reason of at most 1,000 characters." }, 400);
  }

  const targetResult = await getAdminTargetUser(body.userId, config);
  if (targetResult.errorResponse) {
    return targetResult.errorResponse;
  }

  const updates = { app_metadata: { ...(targetResult.user.app_metadata || {}) } };
  if (body.action === "updateReason") {
    const bannedUntil = Date.parse(targetResult.user.banned_until || "");
    if (!Number.isFinite(bannedUntil) || bannedUntil <= Date.now()) {
      return jsonResponse({ error: "A suspension reason can only be changed for a suspended account." }, 400);
    }
  }

  if (body.action === "suspend" || body.action === "updateReason") {
    updates.app_metadata.suspension_reason = body.reason.trim();
  } else if (body.action === "restore") {
    delete updates.app_metadata.suspension_reason;
  }

  if (body.action === "suspend") {
    updates.ban_duration = "876000h";
  } else if (body.action === "restore") {
    updates.ban_duration = "none";
  }

  const response = await fetch(`${config.url}/auth/v1/admin/users/${encodeURIComponent(body.userId)}`, {
    method: "PUT",
    headers: adminHeaders(config),
    body: JSON.stringify(updates)
  });
  if (response.status === 404) {
    return jsonResponse({ error: "User not found." }, 404);
  }
  if (!response.ok) {
    return jsonResponse({ error: "Supabase could not update this user." }, 502);
  }

  const result = await response.json();
  return jsonResponse({ user: userSummary(result.user || result) });
}
