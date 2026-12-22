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

test("creates a confirmed account without a confirmation email and returns a session", async () => {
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
    if (url.pathname === "/auth/v1/admin/users" && options.method === "POST") {
      savedUser = JSON.parse(options.body);
      assert.equal(options.headers.apikey, "test-service-role-key");
      assert.equal(options.headers.Authorization, "Bearer test-service-role-key");
      return Response.json({
        user: {
          id: "123e4567-e89b-12d3-a456-426614174000",
          email: "student@example.com",
          email_confirmed_at: "2026-12-20T00:00:00.000Z"
        }
      });
    }
    if (url.pathname === "/auth/v1/token" && url.searchParams.get("grant_type") === "password") {
      assert.equal(options.headers.apikey, "test-anon-key");
      assert.deepEqual(JSON.parse(options.body), {
        email: "student@example.com",
        password: "correct-password"
      });
      return Response.json({
        access_token: "new-user-access-token",
        refresh_token: "new-user-refresh-token",
        user: { id: "123e4567-e89b-12d3-a456-426614174000" }
      });
    }
    throw new Error(`Unexpected request: ${url.pathname}`);
  };

  const response = await handler(request(signupBody()), { ip: "203.0.113.8" });
  const result = await response.json();

  assert.equal(response.status, 201);
  assert.deepEqual(result, {
    created: true,
    existingAccountActivated: false,
    session: {
      access_token: "new-user-access-token",
      refresh_token: "new-user-refresh-token"
    }
  });
  assert.equal(checkedCaptchaRequest.get("secret"), "test-secret-key");
  assert.equal(checkedCaptchaRequest.get("response"), "test-captcha-token");
  assert.deepEqual(savedUser, {
    email: "student@example.com",
    password: "correct-password",
    email_confirm: true,
    user_metadata: {
      first_name: "Student",
      last_name: "Example",
      phone: "+33123456789"
    }
  });
});

test("explains when the address already belongs to an account", async () => {
  globalThis.fetch = async (input, options = {}) => {
    const url = new URL(input);
    if (url.pathname === "/rest/v1/rpc/consume_signup_attempt") {
      return Response.json(true);
    }
    if (url.hostname === "challenges.cloudflare.com") {
      return Response.json({ success: true, action: "signup" });
    }
    if (url.pathname === "/auth/v1/admin/users" && options.method === "POST") {
      return Response.json({
        code: "email_exists",
        message: "A user with this email address has already been registered"
      }, { status: 422 });
    }
    if (url.pathname === "/auth/v1/admin/users") {
      return Response.json({ users: [] });
    }
    throw new Error(`Unexpected request: ${url.pathname}`);
  };

  const response = await handler(request(signupBody()), { ip: "203.0.113.8" });

  assert.equal(response.status, 409);
  assert.match((await response.json()).error, /déjà associée à un compte/);
});

test("activates a matching unconfirmed account left by an earlier signup", async () => {
  const userId = "323e4567-e89b-12d3-a456-426614174000";
  let activationUpdate;
  globalThis.fetch = async (input, options = {}) => {
    const url = new URL(input);
    if (url.pathname === "/rest/v1/rpc/consume_signup_attempt") {
      return Response.json(true);
    }
    if (url.hostname === "challenges.cloudflare.com") {
      return Response.json({ success: true, action: "signup" });
    }
    if (url.pathname === "/auth/v1/admin/users" && options.method === "POST") {
      return Response.json({ code: "email_exists", message: "User already registered" }, { status: 422 });
    }
    if (url.pathname === "/auth/v1/admin/users" && options.method === undefined) {
      assert.equal(url.searchParams.get("page"), "1");
      assert.equal(url.searchParams.get("per_page"), "1000");
      return Response.json({
        users: [{
          id: userId,
          email: "student@example.com",
          email_confirmed_at: null,
          user_metadata: {
            first_name: "Student",
            last_name: "Example",
            phone: "+33123456789"
          }
        }]
      });
    }
    if (url.pathname === `/auth/v1/admin/users/${userId}` && options.method === "PUT") {
      activationUpdate = JSON.parse(options.body);
      return Response.json({
        user: {
          id: userId,
          email: "student@example.com",
          email_confirmed_at: "2026-12-23T00:00:00.000Z",
          user_metadata: activationUpdate.user_metadata
        }
      });
    }
    if (url.pathname === "/auth/v1/token") {
      return Response.json({
        access_token: "activated-user-access-token",
        refresh_token: "activated-user-refresh-token",
        user: { id: userId }
      });
    }
    throw new Error(`Unexpected request: ${url.pathname}`);
  };

  const response = await handler(request(signupBody()), { ip: "203.0.113.8" });
  const result = await response.json();

  assert.equal(response.status, 201);
  assert.equal(activationUpdate.password, "correct-password");
  assert.equal(activationUpdate.email_confirm, true);
  assert.deepEqual(result, {
    created: true,
    existingAccountActivated: true,
    session: {
      access_token: "activated-user-access-token",
      refresh_token: "activated-user-refresh-token"
    }
  });
});

test("does not activate an existing account when the profile does not match", async () => {
  let changedAccount = false;
  globalThis.fetch = async (input, options = {}) => {
    const url = new URL(input);
    if (url.pathname === "/rest/v1/rpc/consume_signup_attempt") {
      return Response.json(true);
    }
    if (url.hostname === "challenges.cloudflare.com") {
      return Response.json({ success: true, action: "signup" });
    }
    if (url.pathname === "/auth/v1/admin/users" && options.method === "POST") {
      return Response.json({ code: "email_exists", message: "User already registered" }, { status: 422 });
    }
    if (url.pathname === "/auth/v1/admin/users") {
      return Response.json({
        users: [{
          id: "423e4567-e89b-12d3-a456-426614174000",
          email: "student@example.com",
          email_confirmed_at: null,
          user_metadata: {
            first_name: "Different",
            last_name: "Example",
            phone: "+33123456789"
          }
        }]
      });
    }
    changedAccount = true;
    throw new Error("A mismatched profile must not activate an account.");
  };

  const response = await handler(request(signupBody()), { ip: "203.0.113.8" });

  assert.equal(response.status, 409);
  assert.equal(changedAccount, false);
});

test("does not issue a session if Supabase did not confirm the new account", async () => {
  let attemptedLogin = false;
  globalThis.fetch = async (input) => {
    const url = new URL(input);
    if (url.pathname === "/rest/v1/rpc/consume_signup_attempt") {
      return Response.json(true);
    }
    if (url.hostname === "challenges.cloudflare.com") {
      return Response.json({ success: true, action: "signup" });
    }
    if (url.pathname === "/auth/v1/admin/users") {
      return Response.json({
        user: {
          id: "123e4567-e89b-12d3-a456-426614174000",
          email: "student@example.com",
          email_confirmed_at: null
        }
      });
    }
    if (url.pathname === "/auth/v1/token") {
      attemptedLogin = true;
      throw new Error("Unconfirmed accounts must not receive a session.");
    }
    throw new Error(`Unexpected request: ${url.pathname}`);
  };

  const response = await handler(request(signupBody()), { ip: "203.0.113.8" });
  assert.equal(response.status, 502);
  assert.match((await response.json()).error, /n’a pas confirmé le compte créé/);
  assert.equal(attemptedLogin, false);
});
