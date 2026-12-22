import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import handler from "../netlify/functions/admin-users.mjs";

const adminId = "123e4567-e89b-12d3-a456-426614174000";
const targetId = "223e4567-e89b-12d3-a456-426614174000";
const environmentKeys = ["SUPABASE_URL", "SUPABASE_ANON_KEY", "SUPABASE_SERVICE_ROLE_KEY", "ADMIN_EMAIL"];
const originalEnvironment = Object.fromEntries(environmentKeys.map((key) => [key, process.env[key]]));
let originalFetch;

beforeEach(() => {
  process.env.SUPABASE_URL = "https://example.supabase.co";
  process.env.SUPABASE_ANON_KEY = "test-anon-key";
  process.env.SUPABASE_SERVICE_ROLE_KEY = "test-service-role-key";
  process.env.ADMIN_EMAIL = "admin@example.com";
  originalFetch = globalThis.fetch;
});

afterEach(() => {
  globalThis.fetch = originalFetch;
  for (const key of environmentKeys) {
    if (originalEnvironment[key] === undefined) {
      delete process.env[key];
    } else {
      process.env[key] = originalEnvironment[key];
    }
  }
});

function request(body) {
  return new Request("https://unit-test.invalid/.netlify/functions/admin-users", {
    method: "POST",
    headers: {
      Authorization: "Bearer admin-access-token",
      "Content-Type": "application/json"
    },
    body: JSON.stringify(body)
  });
}

function adminAuthUser() {
  return Response.json({
    id: adminId,
    email: "admin@example.com",
    email_confirmed_at: "2026-12-19T12:00:00.000Z",
    user_metadata: {
      first_name: "Admin",
      last_name: "User",
      phone: "+33123456789"
    },
    banned_until: null
  });
}

function targetUser(overrides = {}) {
  return {
    id: targetId,
    email: "student@example.com",
    app_metadata: { provider: "email", providers: ["email"] },
    banned_until: null,
    ...overrides
  };
}

test("requires a reason before suspending an account", async () => {
  globalThis.fetch = async (input) => {
    const url = new URL(input);
    if (url.pathname === "/auth/v1/user") {
      return adminAuthUser();
    }
    throw new Error("The target user should not be loaded.");
  };

  const response = await handler(request({ userId: targetId, action: "suspend" }));
  assert.equal(response.status, 400);
});

test("does not expose the user list to a non-administrator", async () => {
  let requestedAdminData = false;
  globalThis.fetch = async (input) => {
    const url = new URL(input);
    if (url.pathname === "/auth/v1/user") {
      return Response.json({
        id: targetId,
        email: "student@example.com",
        email_confirmed_at: "2026-12-19T12:00:00.000Z",
        user_metadata: {
          first_name: "Student",
          last_name: "User",
          phone: "+33123456789"
        }
      });
    }
    requestedAdminData = true;
    throw new Error("A non-administrator must not receive admin data.");
  };

  const response = await handler(new Request("https://unit-test.invalid/.netlify/functions/admin-users", {
    method: "GET",
    headers: { Authorization: "Bearer user-access-token" }
  }));

  assert.equal(response.status, 403);
  assert.equal(requestedAdminData, false);
});

test("saves a suspension reason in protected app metadata", async () => {
  let savedUpdates;
  globalThis.fetch = async (input, options = {}) => {
    const url = new URL(input);
    if (url.pathname === "/auth/v1/user") {
      return adminAuthUser();
    }
    if (url.pathname === `/auth/v1/admin/users/${targetId}` && !options.method) {
      return Response.json({ user: targetUser() });
    }
    if (url.pathname === `/auth/v1/admin/users/${targetId}` && options.method === "PUT") {
      savedUpdates = JSON.parse(options.body);
      return Response.json({ user: targetUser({ app_metadata: savedUpdates.app_metadata }) });
    }
    throw new Error(`Unexpected request: ${url.pathname}`);
  };

  const response = await handler(request({
    userId: targetId,
    action: "suspend",
    reason: "Comportement contraire aux règles."
  }));
  const result = await response.json();

  assert.equal(response.status, 200);
  assert.equal(savedUpdates.ban_duration, "876000h");
  assert.deepEqual(savedUpdates.app_metadata, {
    provider: "email",
    providers: ["email"],
    suspension_reason: "Comportement contraire aux règles."
  });
  assert.equal(result.user.suspensionReason, "Comportement contraire aux règles.");
});

test("restores the account and removes only its suspension reason", async () => {
  let savedUpdates;
  globalThis.fetch = async (input, options = {}) => {
    const url = new URL(input);
    if (url.pathname === "/auth/v1/user") {
      return adminAuthUser();
    }
    if (url.pathname === `/auth/v1/admin/users/${targetId}` && !options.method) {
      return Response.json({
        user: targetUser({
          banned_until: "2027-01-01T00:00:00.000Z",
          app_metadata: {
            provider: "email",
            providers: ["email"],
            suspension_reason: "Ancien motif"
          }
        })
      });
    }
    if (url.pathname === `/auth/v1/admin/users/${targetId}` && options.method === "PUT") {
      savedUpdates = JSON.parse(options.body);
      return Response.json({ user: targetUser({ app_metadata: savedUpdates.app_metadata }) });
    }
    throw new Error(`Unexpected request: ${url.pathname}`);
  };

  const response = await handler(request({ userId: targetId, action: "restore" }));

  assert.equal(response.status, 200);
  assert.equal(savedUpdates.ban_duration, "none");
  assert.deepEqual(savedUpdates.app_metadata, { provider: "email", providers: ["email"] });
});

test("allows changing the reason only while the account is suspended", async () => {
  let savedUpdates;
  globalThis.fetch = async (input, options = {}) => {
    const url = new URL(input);
    if (url.pathname === "/auth/v1/user") {
      return adminAuthUser();
    }
    if (url.pathname === `/auth/v1/admin/users/${targetId}` && !options.method) {
      return Response.json({
        user: targetUser({
          banned_until: "2027-01-01T00:00:00.000Z",
          app_metadata: { provider: "email", suspension_reason: "Ancien motif" }
        })
      });
    }
    if (url.pathname === `/auth/v1/admin/users/${targetId}` && options.method === "PUT") {
      savedUpdates = JSON.parse(options.body);
      return Response.json({ user: targetUser({ app_metadata: savedUpdates.app_metadata }) });
    }
    throw new Error(`Unexpected request: ${url.pathname}`);
  };

  const response = await handler(request({
    userId: targetId,
    action: "updateReason",
    reason: "Motif corrigé."
  }));
  const result = await response.json();

  assert.equal(response.status, 200);
  assert.equal(savedUpdates.ban_duration, undefined);
  assert.equal(result.user.suspensionReason, "Motif corrigé.");
});
