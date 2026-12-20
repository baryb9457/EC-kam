const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/u;
const phonePattern = /^\+[1-9][0-9]{7,14}$/;
const controlCharacters = /[\u0000-\u001f\u007f]/u;
const containsLetter = /\p{L}/u;

export function normalizeUserProfile(input) {
  const profile = {
    email: typeof input?.email === "string" ? input.email.trim().toLowerCase() : "",
    firstName: typeof input?.firstName === "string" ? input.firstName.trim() : "",
    lastName: typeof input?.lastName === "string" ? input.lastName.trim() : "",
    phone: typeof input?.phone === "string" ? input.phone.trim() : ""
  };

  if (profile.email.length > 320 || !emailPattern.test(profile.email)) {
    return { profile, error: "Saisissez une adresse e-mail valide." };
  }
  if (!isValidName(profile.firstName)) {
    return { profile, error: "Saisissez un prénom valide de 80 caractères maximum." };
  }
  if (!isValidName(profile.lastName)) {
    return { profile, error: "Saisissez un nom valide de 80 caractères maximum." };
  }
  if (!phonePattern.test(profile.phone)) {
    return { profile, error: "Saisissez un numéro au format international, par exemple +33612345678." };
  }

  return { profile, error: "" };
}

export function getUserProfileError(user) {
  const metadata = user?.user_metadata && typeof user.user_metadata === "object"
    ? user.user_metadata
    : {};
  return normalizeUserProfile({
    email: user?.email,
    firstName: metadata.first_name,
    lastName: metadata.last_name,
    phone: metadata.phone || user?.phone
  }).error;
}

function isValidName(value) {
  return value.length > 0 && value.length <= 80 &&
    !controlCharacters.test(value) && containsLetter.test(value);
}
