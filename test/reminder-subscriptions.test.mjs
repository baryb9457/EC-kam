import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import handler from "../netlify/functions/reminder-subscriptions.mjs";

const environmentKeys = [
  "SUPABASE_URL",
  "SUPABASE_ANON_KEY",
  "SUPABASE_SERVICE_ROLE_KEY",
  "VAPID_PUBLIC_KEY",
  "VAPID_PRIVATE_KEY",
  "VAPID_SUBJECT"
];
const originalEnvironment = Object.fromEntries(environmentKeys.map((key) => [key, process.env[key]]));
let originalFetch;

beforeEach(() => {
  process.env.SUPABASE_URL = "https://example.supabase.co";
  process.env.SUPABASE_ANON_KEY = "test-anon-key";
  process.env.SUPABASE_SERVICE_ROLE_KEY = "test-service-role-key";
  process.env.VAPID_PUBLIC_KEY = "test-public-key";
  process.env.VAPID_PRIVATE_KEY = "test-private-key";
  process.env.VAPID_SUBJECT = "mailto:admin@example.com";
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

function verifiedUserResponse() {
  return Response.json({
    id: "123e4567-e89b-12d3-a456-426614174000",
    email: "student@example.com",
    email_confirmed_at: "2026-12-19T12:00:00.000Z",
    user_metadata: {
      first_name: "Student",
      last_name: "Example",
      phone: "+33123456789"
    },
    banned_until: null
  });
}

function request(body, method = "POST") {
  return new Request("https://unit-test.invalid/.netlify/functions/reminder-subscriptions", {
    method,
    headers: {
      Authorization: "Bearer test-access-token",
      "Content-Type": "application/json"
    },
    body: JSON.stringify(body)
  });
}

test("refuses requests without an authenticated Supabase session", async () => {
  globalThis.fetch = async () => {
    throw new Error("Fetch must not be called without a bearer token.");
  };
  const response = await handler(new Request("https://unit-test.invalid/.netlify/functions/reminder-subscriptions"));
  assert.equal(response.status, 401);
});

test("rejects push endpoints outside supported push services", async () => {
  globalThis.fetch = async () => verifiedUserResponse();
  const response = await handler(request({
    subscription: {
      endpoint: "https://attacker.example/push",
      keys: { p256dh: Buffer.alloc(65, 1).toString("base64url"), auth: Buffer.alloc(16, 2).toString("base64url") }
    },
    reminderMinute: 540,
    timezone: "Europe/Paris"
  }));
  assert.equal(response.status, 400);
});

test("requires a confirmed email before saving reminders", async () => {
  globalThis.fetch = async () => Response.json({
    id: "123e4567-e89b-12d3-a456-426614174000",
    email: "student@example.com",
    email_confirmed_at: null,
    user_metadata: {
      first_name: "Student",
      last_name: "Example",
      phone: "+33123456789"
    },
    banned_until: null
  });
  const response = await handler(request({}));
  assert.equal(response.status, 403);
});

test("stores a verified user's daily time and timezone", async () => {
  let savedRow;
  globalThis.fetch = async (input, options = {}) => {
    const url = new URL(input);
    if (url.pathname === "/auth/v1/user") {
      return verifiedUserResponse();
    }
    if (options.method === "POST") {
      savedRow = JSON.parse(options.body);
      return new Response(null, { status: 201 });
    }
    return Response.json([]);
  };

  const response = await handler(request({
    subscription: {
      endpoint: "https://fcm.googleapis.com/push/test-token",
      keys: { p256dh: Buffer.alloc(65, 1).toString("base64url"), auth: Buffer.alloc(16, 2).toString("base64url") }
    },
    reminderMinute: 585,
    timezone: "Europe/Paris"
  }));

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { enabled: true });
  assert.equal(savedRow.user_id, "123e4567-e89b-12d3-a456-426614174000");
  assert.equal(savedRow.reminder_minute, 585);
  assert.equal(savedRow.timezone, "Europe/Paris");
});

test("accepts Microsoft Edge push endpoints", async () => {
  globalThis.fetch = async (input, options = {}) => {
    const url = new URL(input);
    if (url.pathname === "/auth/v1/user") {
      return verifiedUserResponse();
    }
    if (options.method === "POST") {
      return new Response(null, { status: 201 });
    }
    return Response.json([]);
  };

  const response = await handler(request({
    subscription: {
      endpoint: "https://wns2-1.notify.windows.com/w/?token=test-token",
      keys: { p256dh: Buffer.alloc(65, 1).toString("base64url"), auth: Buffer.alloc(16, 2).toString("base64url") }
    },
    reminderMinute: 600,
    timezone: "Europe/Paris"
  }));
  assert.equal(response.status, 200);
});
