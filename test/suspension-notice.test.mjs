import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import handler from "../netlify/functions/suspension-notice.mjs";

const environmentKeys = ["SUPABASE_URL", "SUPABASE_ANON_KEY", "SUPABASE_SERVICE_ROLE_KEY"];
const originalEnvironment = Object.fromEntries(environmentKeys.map((key) => [key, process.env[key]]));
let originalFetch;

beforeEach(() => {
  process.env.SUPABASE_URL = "https://example.supabase.co";
  process.env.SUPABASE_ANON_KEY = "test-anon-key";
  process.env.SUPABASE_SERVICE_ROLE_KEY = "test-service-role-key";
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
  return new Request("https://unit-test.invalid/.netlify/functions/suspension-notice", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
}

test("returns a notice only after Supabase confirms valid credentials for a banned user", async () => {
  let privilegedLookup = false;
  globalThis.fetch = async (input) => {
    const url = new URL(input);
    if (url.pathname === "/auth/v1/token") {
      return Response.json({ code: "user_banned", msg: "User is banned" }, { status: 400 });
    }
    if (url.pathname === "/auth/v1/admin/users") {
      privilegedLookup = true;
      return Response.json({
        users: [{
          email: "student@example.com",
          banned_until: "2027-01-01T00:00:00.000Z",
          app_metadata: { suspension_reason: "Compte suspendu pour vérification." }
        }]
      });
    }
    throw new Error(`Unexpected request: ${url.pathname}`);
  };

  const response = await handler(request({ email: " Student@Example.com ", password: "correct-password" }));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { reason: "Compte suspendu pour vérification." });
  assert.equal(privilegedLookup, true);
});

test("does not look up or disclose reasons when credentials are invalid", async () => {
  let privilegedLookup = false;
  globalThis.fetch = async (input) => {
    const url = new URL(input);
    if (url.pathname === "/auth/v1/token") {
      return Response.json({ code: "invalid_credentials" }, { status: 400 });
    }
    privilegedLookup = true;
    throw new Error("The admin user list must not be accessed.");
  };

  const response = await handler(request({ email: "student@example.com", password: "wrong-password" }));
  assert.equal(response.status, 401);
  assert.equal(privilegedLookup, false);
});
