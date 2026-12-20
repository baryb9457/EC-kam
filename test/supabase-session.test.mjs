import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import handler from "../netlify/functions/supabase-session.mjs";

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

test("returns the suspension reason only to the authenticated account", async () => {
  globalThis.fetch = async () => Response.json({
    id: "223e4567-e89b-12d3-a456-426614174000",
    email: "student@example.com",
    email_confirmed_at: "2026-12-19T12:00:00.000Z",
    banned_until: "2027-01-01T00:00:00.000Z",
    app_metadata: { suspension_reason: "Compte suspendu pour vérification." }
  });

  const response = await handler(new Request("https://unit-test.invalid/.netlify/functions/supabase-session", {
    method: "POST",
    headers: { Authorization: "Bearer user-access-token" }
  }));
  const result = await response.json();

  assert.equal(response.status, 403);
  assert.deepEqual(result, {
    error: "Ce compte a été suspendu par un administrateur. Motif : Compte suspendu pour vérification.",
    code: "account_suspended"
  });
  assert.equal(response.headers.get("set-cookie"), null);
});
