import assert from "node:assert/strict";
import { test } from "node:test";
import { getUserProfileError, normalizeUserProfile } from "../netlify/lib/user-profile.mjs";

test("normalizes a valid profile without rejecting accented names", () => {
  const result = normalizeUserProfile({
    email: "  Eleve@Example.com ",
    firstName: "Élodie",
    lastName: "O’Connor",
    phone: "+33612345678"
  });

  assert.equal(result.error, "");
  assert.deepEqual(result.profile, {
    email: "eleve@example.com",
    firstName: "Élodie",
    lastName: "O’Connor",
    phone: "+33612345678"
  });
});

test("rejects malformed or incomplete profile fields", () => {
  const result = normalizeUserProfile({
    email: "not-an-email",
    firstName: "",
    lastName: "123",
    phone: "0612345678"
  });

  assert.equal(result.error, "Saisissez une adresse e-mail valide.");
});

test("checks stored metadata before granting access", () => {
  assert.match(getUserProfileError({
    email: "student@example.com",
    user_metadata: {
      first_name: "Student",
      last_name: "Example",
      phone: "0612345678"
    }
  }), /numéro au format international/);
});
