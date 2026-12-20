import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import handler from "../netlify/functions/register-user.mjs";

const environmentKeys = [
  "SUPABASE_URL",
  "SUPABASE_ANON_KEY",
  "SUPABASE_SERVICE_ROLE_KEY",
  "ADMIN_EMAIL",
  "TURNSTILE_SITE_KEY",
  "TURNSTILE_SECRET_KEY"
];
const originalEnvironment = Object.fromEntries(environmentKeys.map((key) => [key, process.env[key]]));
let originalFetch;

beforeEach(() => {
  process.env.SUPABASE_URL = "https://example.supabase.co";
  process.env.SUPABASE_ANON_KEY = "test-anon-key";
  process.env.SUPABASE_SERVICE_ROLE_KEY = "test-service-role-key";
  process.env.ADMIN_EMAIL = "admin@example.com";
  process.env.TURNSTILE_SITE_KEY = "test-site-key";
  process.env.TURNSTILE_SECRET_KEY = "test-secret-key";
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

function request(body, method = "POST") {
  return new Request("https://unit-test.invalid/.netlify/functions/register-user", {
    method,
    headers: { "Content-Type": "application/json" },
    body: method === "POST" ? JSON.stringify(body) : undefined
  });
}

function signupBody(overrides = {}) {
  return {
    email: " Student@Example.com ",
    firstName: " Student ",
    lastName: "Example",
    phone: "+33123456789",
    password: "correct-password",
    turnstileToken: "test-captcha-token",
    ...overrides
  };
}

test("requires a configured server-side registration setup", async () => {
  delete process.env.TURNSTILE_SECRET_KEY;
  globalThis.fetch = async () => {
    throw new Error("No service request should be made.");
  };

  const response = await handler(request(signupBody()), { ip: "203.0.113.8" });
  assert.equal(response.status, 503);
});

test("rejects malformed profile data before making privileged requests", async () => {
  globalThis.fetch = async () => {
    throw new Error("Invalid profile data must be rejected before fetch.");
  };

  const response = await handler(request(signupBody({ phone: "0612345678" })), { ip: "203.0.113.8" });
  assert.equal(response.status, 400);
  assert.match((await response.json()).error, /format international/);
});

test("does not allow public registration of the administrator account", async () => {
  globalThis.fetch = async () => {
    throw new Error("The administrator address must not be registered publicly.");
  };

  const response = await handler(request(signupBody({ email: "ADMIN@example.com" })), { ip: "203.0.113.8" });
  assert.equal(response.status, 403);
});

test("blocks registration when the persistent IP limit is reached", async () => {
  let captchaChecked = false;
  globalThis.fetch = async (input) => {
    const url = new URL(input);
    if (url.pathname === "/rest/v1/rpc/consume_signup_attempt") {
      return Response.json(false);
    }
    captchaChecked = true;
    throw new Error("Captcha verification must not run after a rate limit.");
  };

  const response = await handler(request(signupBody()), { ip: "203.0.113.8" });
  assert.equal(response.status, 429);
  assert.equal(captchaChecked, false);
});

test("does not create accounts when Turnstile rejects the token", async () => {
  let createdUser = false;
  globalThis.fetch = async (input) => {
    const url = new URL(input);
    if (url.pathname === "/rest/v1/rpc/consume_signup_attempt") {
      return Response.json(true);
    }
    if (url.hostname === "challenges.cloudflare.com") {
      return Response.json({ success: false, "error-codes": ["invalid-input-response"] });
    }
    createdUser = true;
    throw new Error("The user must not be created.");
  };

  const response = await handler(request(signupBody()), { ip: "203.0.113.8" });
  assert.equal(response.status, 400);
  assert.equal(createdUser, false);
});

test("sends a rate-limited signup through Supabase without bypassing email confirmation", async () => {
  let savedUser;
  let checkedCaptchaRequest;
  globalThis.fetch = async (input, options = {}) => {
    const url = new URL(input);
    if (url.pathname === "/rest/v1/rpc/consume_signup_attempt") {
      assert.match(JSON.parse(options.body).p_ip_hash, /^[a-f0-9]{64}$/);
      return Response.json(true);
    }
    if (url.hostname === "challenges.cloudflare.com") {
      checkedCaptchaRequest = new URLSearchParams(options.body);
      return Response.json({ success: true, action: "signup" });
    }
    if (url.pathname === "/auth/v1/signup" && options.method === "POST") {
      savedUser = JSON.parse(options.body);
      assert.equal(options.headers.apikey, "test-anon-key");
      assert.equal(options.headers.Authorization, undefined);
      return Response.json({
        id: "123e4567-e89b-12d3-a456-426614174000",
        email: "student@example.com",
        email_confirmed_at: null
      });
    }
    throw new Error(`Unexpected request: ${url.pathname}`);
  };

  const response = await handler(request(signupBody()), { ip: "203.0.113.8" });
  assert.equal(response.status, 201);
  assert.deepEqual(await response.json(), { created: true });
  assert.equal(checkedCaptchaRequest.get("secret"), "test-secret-key");
  assert.equal(checkedCaptchaRequest.get("response"), "test-captcha-token");
  assert.deepEqual(savedUser, {
    email: "student@example.com",
    password: "correct-password",
    data: {
      first_name: "Student",
      last_name: "Example",
      phone: "+33123456789"
    }
  });
});

test("fails closed when Supabase email confirmation is disabled", async () => {
  globalThis.fetch = async (input) => {
    const url = new URL(input);
    if (url.pathname === "/rest/v1/rpc/consume_signup_attempt") {
      return Response.json(true);
    }
    if (url.hostname === "challenges.cloudflare.com") {
      return Response.json({ success: true, action: "signup" });
    }
    if (url.pathname === "/auth/v1/signup") {
      return Response.json({
        access_token: "auto-confirmed-session",
        refresh_token: "refresh-token",
        user: {
          id: "123e4567-e89b-12d3-a456-426614174000",
          email_confirmed_at: "2026-12-20T00:00:00.000Z"
        }
      });
    }
    throw new Error(`Unexpected request: ${url.pathname}`);
  };

  const response = await handler(request(signupBody()), { ip: "203.0.113.8" });
  assert.equal(response.status, 503);
  assert.match((await response.json()).error, /confirmation d’adresse e-mail doit être activée/);
});
