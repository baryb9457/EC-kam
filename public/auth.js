const authConfigUrl = "/.netlify/functions/supabase-config";
const sessionUrl = "/.netlify/functions/supabase-session";
const logoutUrl = "/.netlify/functions/supabase-logout";
const adminUsersUrl = "/.netlify/functions/admin-users";
const suspensionNoticeUrl = "/.netlify/functions/suspension-notice";
const registerUserUrl = "/.netlify/functions/register-user";
const reminderSubscriptionsUrl = "/.netlify/functions/reminder-subscriptions";

const loginGate = document.querySelector("#loginGate");
const siteShell = document.querySelector("#siteShell");
const authForms = document.querySelector("#authForms");
const signInForm = document.querySelector("#signInForm");
const passwordRecoveryForm = document.querySelector("#passwordRecoveryForm");
const passwordUpdateForm = document.querySelector("#passwordUpdateForm");
const signUpForm = document.querySelector("#signUpForm");
const profileCompletionForm = document.querySelector("#profileCompletionForm");
const signupSubmitButton = signUpForm.querySelector('button[type="submit"]');
const signupCaptcha = document.querySelector("#signupCaptcha");
const authTitle = document.querySelector("#loginTitle");
const authCopy = document.querySelector(".auth-copy");
const authFootnote = document.querySelector("#authFootnote");
const authStatus = document.querySelector("#authStatus");
const adminPanel = document.querySelector("#adminPanel");
const adminStatus = document.querySelector("#adminStatus");
const adminTotalCount = document.querySelector("#adminTotalCount");
const adminUsers = document.querySelector("#adminUsers");
const reminderStatus = document.querySelector("#reminderStatus");
const reminderTime = document.querySelector("#reminderTime");
const saveReminderButton = document.querySelector("#saveReminder");
const disableReminderButton = document.querySelector("#disableReminder");
const installButton = document.querySelector("#installAppInApp");
const installStatus = document.querySelector("#installStatusInApp");

let supabaseClient;
let currentSession = null;
let vapidPublicKey = "";
let deferredInstallPrompt = null;
let serviceWorkerRegistrationPromise = Promise.resolve(null);
let adminPage = 1;
let adminHasNext = false;
let appLoaded = false;
let appLoading;
let sessionCheckTimer;
let isAdmin = false;
let isPasswordRecovery = false;
let signupEnabled = false;
let turnstileSiteKey = "";
let turnstileWidgetId = null;
let turnstileToken = "";
let turnstileScriptPromise;

function setAuthStatus(message, isError = false) {
  authStatus.textContent = message;
  authStatus.classList.toggle("is-error", isError);
}

function setAdminStatus(message, isError = false) {
  adminStatus.textContent = message;
  adminStatus.classList.toggle("is-error", isError);
}

function setSessionStatus(message) {
  const status = document.querySelector("#sessionStatus");
  status.textContent = message;
  status.hidden = !message;
}

function setReminderStatus(message, isError = false) {
  reminderStatus.textContent = message;
  reminderStatus.classList.toggle("is-error", isError);
}

function isInstalledApp() {
  return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
}

function isAppleMobileDevice() {
  return /iphone|ipad|ipod/i.test(window.navigator.userAgent) ||
    (window.navigator.platform === "MacIntel" && window.navigator.maxTouchPoints > 1);
}

function updateInstallButtonVisibility() {
  const visible = !siteShell.hidden && !isInstalledApp();
  installButton.hidden = !visible;
  installButton.disabled = !visible;
}

function setupInstallPrompt() {
  updateInstallButtonVisibility();
  if (isInstalledApp()) {
    return;
  }

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    updateInstallButtonVisibility();
  });

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    updateInstallButtonVisibility();
    installStatus.textContent = "L’application est installée.";
  });

  installButton.addEventListener("click", async () => {
    if (deferredInstallPrompt) {
      const prompt = deferredInstallPrompt;
      deferredInstallPrompt = null;
      await prompt.prompt();
      const result = await prompt.userChoice;
      installStatus.textContent = result.outcome === "accepted"
        ? "Installation confirmée."
        : "Vous pourrez installer l’application plus tard depuis le menu du navigateur.";
      return;
    }

    installStatus.textContent = isAppleMobileDevice()
      ? "Dans Safari, touchez Partager, puis « Sur l’écran d’accueil »."
      : "Ouvrez le menu du navigateur et choisissez « Installer l’application » ou « Ajouter à l’écran d’accueil ».";
  });
}

function decodeVapidPublicKey(value) {
  const padding = "=".repeat((4 - value.length % 4) % 4);
  const base64 = (value + padding).replace(/-/g, "+").replace(/_/g, "/");
  const binary = window.atob(base64);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

function parseReminderTime() {
  const match = /^([0-2]\d):([0-5]\d)$/.exec(reminderTime.value);
  if (!match) {
    throw new Error("Choisissez une heure valide pour le rappel.");
  }
  const hour = Number(match[1]);
  const minute = Number(match[2]);
  const reminderMinute = hour * 60 + minute;
  if (hour > 23 || reminderMinute % 15 !== 0) {
    throw new Error("Choisissez une heure par tranche de 15 minutes.");
  }
  return reminderMinute;
}

function formatReminderTime(minutes) {
  const hour = String(Math.floor(minutes / 60)).padStart(2, "0");
  const minute = String(minutes % 60).padStart(2, "0");
  return `${hour}:${minute}`;
}

function setReminderButtons(enabled) {
  saveReminderButton.disabled = false;
  saveReminderButton.textContent = enabled ? "Enregistrer l’heure" : "Activer les rappels";
  disableReminderButton.hidden = !enabled;
}

async function loadReminderSettings(session) {
  reminderStatus.textContent = "Vérification des rappels…";
  saveReminderButton.disabled = true;
  disableReminderButton.hidden = true;

  if (!vapidPublicKey) {
    setReminderStatus("Les notifications ne sont pas encore configurées sur le serveur.");
    return;
  }
  if (!window.isSecureContext || !("Notification" in window) || !("PushManager" in window)) {
    setReminderStatus("Les notifications push ne sont pas prises en charge par ce navigateur.");
    return;
  }
  if (isAppleMobileDevice() && !isInstalledApp()) {
    setReminderStatus("Sur iPhone/iPad, ajoutez d’abord l’application à l’écran d’accueil depuis Safari.");
    return;
  }

  try {
    const registration = await serviceWorkerRegistrationPromise;
    if (!registration) {
      setReminderStatus("Le service de notifications n’a pas pu démarrer sur cet appareil.");
      return;
    }
    const subscription = await registration.pushManager.getSubscription();
    if (!subscription) {
      setReminderButtons(false);
      setReminderStatus("Aucun rappel n’est activé sur cet appareil.");
      return;
    }

    const url = new URL(reminderSubscriptionsUrl, window.location.origin);
    url.searchParams.set("endpoint", subscription.endpoint);
    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${session.access_token}` }
    });
    if (!response.ok) {
      throw new Error(await readResponseError(response, "Impossible de charger les réglages de rappel."));
    }

    const result = await response.json();
    if (result.enabled !== true || !Number.isInteger(result.reminderMinute)) {
      setReminderButtons(false);
      setReminderStatus("Aucun rappel n’est activé sur cet appareil.");
      return;
    }

    reminderTime.value = formatReminderTime(result.reminderMinute);
    setReminderButtons(true);
    const timezone = result.timezone ? ` (${result.timezone})` : "";
    setReminderStatus(`Rappel activé chaque jour à ${reminderTime.value}${timezone}.`);
  } catch (error) {
    setReminderButtons(false);
    setReminderStatus(error.message, true);
    console.error(error);
  }
}

async function saveReminderSettings() {
  if (!currentSession) {
    setReminderStatus("Reconnectez-vous pour activer les rappels.", true);
    return;
  }

  saveReminderButton.disabled = true;
  setReminderStatus("Activation du rappel quotidien…");
  try {
    const reminderMinute = parseReminderTime();
    if (Notification.permission !== "granted") {
      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        throw new Error("Autorisez les notifications dans votre navigateur pour recevoir les rappels.");
      }
    }

    const registration = await serviceWorkerRegistrationPromise;
    if (!registration) {
      throw new Error("Le service de notifications n’est pas disponible sur cet appareil.");
    }
    let subscription = await registration.pushManager.getSubscription();
    if (!subscription) {
      subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: decodeVapidPublicKey(vapidPublicKey)
      });
    }

    const response = await fetch(reminderSubscriptionsUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${currentSession.access_token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        subscription: subscription.toJSON(),
        reminderMinute,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
      })
    });
    if (!response.ok) {
      throw new Error(await readResponseError(response, "Impossible d’enregistrer le rappel."));
    }

    setReminderButtons(true);
    setReminderStatus(`Rappel activé chaque jour à ${reminderTime.value} (heure locale).`);
  } catch (error) {
    setReminderButtons(false);
    setReminderStatus(error.message || "L’activation du rappel a échoué.", true);
    console.error(error);
  }
}

async function disableReminderSettings() {
  if (!currentSession) {
    setReminderStatus("Reconnectez-vous pour modifier les rappels.", true);
    return;
  }

  disableReminderButton.disabled = true;
  setReminderStatus("Désactivation du rappel…");
  try {
    const registration = await serviceWorkerRegistrationPromise;
    const subscription = registration ? await registration.pushManager.getSubscription() : null;
    if (subscription) {
      const response = await fetch(reminderSubscriptionsUrl, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${currentSession.access_token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ endpoint: subscription.endpoint })
      });
      if (!response.ok) {
        throw new Error(await readResponseError(response, "Impossible de désactiver le rappel."));
      }
      await subscription.unsubscribe();
    }

    setReminderButtons(false);
    setReminderStatus("Les rappels sont désactivés sur cet appareil.");
  } catch (error) {
    setReminderStatus(error.message || "La désactivation du rappel a échoué.", true);
    console.error(error);
  } finally {
    disableReminderButton.disabled = false;
  }
}

function showAuthForms(mode = "signIn") {
  authForms.hidden = false;
  signInForm.hidden = mode !== "signIn";
  passwordRecoveryForm.hidden = mode !== "passwordRecovery";
  passwordUpdateForm.hidden = mode !== "passwordUpdate";
  signUpForm.hidden = mode !== "signUp";
  profileCompletionForm.hidden = mode !== "profileCompletion";
  authTitle.textContent = mode === "passwordRecovery"
    ? "Récupérez votre compte"
    : mode === "passwordUpdate"
      ? "Choisissez un nouveau mot de passe"
      : mode === "profileCompletion"
        ? "Complétez votre profil"
        : "Connectez-vous pour réviser";
  authCopy.textContent = mode === "passwordRecovery"
    ? "Saisissez l’adresse e-mail associée à votre compte pour recevoir un lien de réinitialisation."
    : mode === "passwordUpdate"
      ? "Choisissez un nouveau mot de passe pour votre compte."
      : mode === "signUp"
        ? "Les coordonnées saisies sont contrôlées avant la création du compte et l’accès au QCM."
        : mode === "profileCompletion"
          ? "Votre profil doit contenir un nom, un prénom et un téléphone valides."
          : "Connectez-vous ou créez un compte avec des coordonnées valides.";
  authFootnote.hidden = mode === "passwordRecovery" || mode === "passwordUpdate";
}

function showPasswordUpdateForm(session) {
  currentSession = session;
  if (!session) {
    isPasswordRecovery = false;
    showAuthForms("signIn");
    setAuthStatus("Le lien de réinitialisation est invalide ou expiré. Demandez-en un nouveau.", true);
    return;
  }

  loginGate.hidden = false;
  siteShell.hidden = true;
  updateInstallButtonVisibility();
  showAuthForms("passwordUpdate");
  setAuthStatus("Choisissez un nouveau mot de passe d’au moins 8 caractères.");
}

function showProfileCompletionForm(user) {
  const metadata = user.user_metadata || {};
  if (sessionCheckTimer) {
    clearInterval(sessionCheckTimer);
    sessionCheckTimer = null;
  }
  loginGate.hidden = false;
  siteShell.hidden = true;
  updateInstallButtonVisibility();
  const firstName = document.querySelector("#profileFirstName");
  const lastName = document.querySelector("#profileLastName");
  const phone = document.querySelector("#profilePhone");
  document.querySelector("#profileCompletionEmail").textContent = user.email || "E-mail absent";
  firstName.value = typeof metadata.first_name === "string" ? metadata.first_name : "";
  lastName.value = typeof metadata.last_name === "string" ? metadata.last_name : "";
  phone.value = typeof metadata.phone === "string" ? metadata.phone : (user.phone || "");
  showAuthForms("profileCompletion");
  setAuthStatus("Complétez votre profil pour accéder au QCM.");
}

function loadScript(src, integrity) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.integrity = integrity;
    script.crossOrigin = "anonymous";
    script.onload = resolve;
    script.onerror = () => reject(new Error("La bibliothèque de connexion Supabase n’a pas pu être chargée."));
    document.head.append(script);
  });
}

function loadTurnstileApi() {
  if (window.turnstile && typeof window.turnstile.render === "function") {
    return Promise.resolve();
  }
  if (!turnstileScriptPromise) {
    turnstileScriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      script.onload = resolve;
      script.onerror = () => reject(new Error("La protection anti-robot n’a pas pu être chargée."));
      document.head.append(script);
    });
  }
  return turnstileScriptPromise;
}

async function prepareSignupCaptcha() {
  signupSubmitButton.disabled = true;
  if (!signupEnabled || !turnstileSiteKey) {
    setAuthStatus("L’inscription sécurisée n’est pas configurée. Contactez l’administrateur.", true);
    return;
  }

  try {
    await loadTurnstileApi();
    if (turnstileWidgetId !== null) {
      window.turnstile.reset(turnstileWidgetId);
      return;
    }

    turnstileWidgetId = window.turnstile.render(signupCaptcha, {
      sitekey: turnstileSiteKey,
      action: "signup",
      callback: (token) => {
        turnstileToken = token;
        signupSubmitButton.disabled = false;
        setAuthStatus("");
      },
      "expired-callback": () => {
        turnstileToken = "";
        signupSubmitButton.disabled = true;
        setAuthStatus("La vérification anti-robot a expiré. Recommencez-la.", true);
      },
      "error-callback": () => {
        turnstileToken = "";
        signupSubmitButton.disabled = true;
        setAuthStatus("La vérification anti-robot a échoué. Réessayez.", true);
      }
    });
  } catch (error) {
    setAuthStatus(error.message, true);
    console.error(error);
  }
}

function resetSignupCaptcha() {
  turnstileToken = "";
  signupSubmitButton.disabled = true;
  if (window.turnstile && turnstileWidgetId !== null) {
    window.turnstile.reset(turnstileWidgetId);
  }
}

async function loadQuizApp() {
  if (appLoaded) {
    return;
  }
  if (!appLoading) {
    appLoading = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "/app.js";
      script.onload = resolve;
      script.onerror = () => reject(new Error("L’application de révision n’a pas pu être chargée."));
      document.head.append(script);
    });
  }
  try {
    await appLoading;
    appLoaded = true;
  } catch (error) {
    appLoading = null;
    throw error;
  }
}

async function establishServerSession(session) {
  let response;
  try {
    response = await fetch(sessionUrl, {
      method: "POST",
      headers: { Authorization: `Bearer ${session.access_token}` }
    });
  } catch (error) {
    throw new Error("Le service Netlify de vérification est inaccessible.");
  }

  if (response.status === 401) {
    throw new Error("Votre session a expiré. Reconnectez-vous.");
  }
  if (response.status === 403) {
    let result;
    try {
      result = await response.json();
    } catch (error) {
      result = {};
    }
    const accessError = new Error(
      typeof result.error === "string" ? result.error : "Votre compte ne peut pas accéder au site."
    );
    if (typeof result.code === "string") {
      accessError.code = result.code;
    }
    throw accessError;
  }
  if (!response.ok) {
    throw new Error("Netlify n’a pas pu valider votre session.");
  }

  try {
    return await response.json();
  } catch (error) {
    throw new Error("Le service Netlify a renvoyé une réponse invalide.");
  }
}

async function handleSession(session) {
  if (!session) {
    currentSession = null;
    isAdmin = false;
    if (sessionCheckTimer) {
      clearInterval(sessionCheckTimer);
      sessionCheckTimer = null;
    }
    loginGate.hidden = false;
    siteShell.hidden = true;
    updateInstallButtonVisibility();
    adminPanel.hidden = true;
    document.querySelector("#adminAccess").hidden = true;
    showAuthForms("signIn");
    setAuthStatus("Connectez-vous ou créez un compte pour continuer.");
    return;
  }

  currentSession = session;
  isAdmin = false;
  adminPanel.hidden = true;
  document.querySelector("#adminAccess").hidden = true;
  const user = session.user;
  loginGate.hidden = false;
  siteShell.hidden = true;
  updateInstallButtonVisibility();

  if (!user.email_confirmed_at) {
    showAuthForms("signIn");
    setAuthStatus("Confirmez votre adresse e-mail avec le lien reçu, puis connectez-vous.");
    return;
  }

  showAuthForms("signIn");
  setAuthStatus("Vérification de votre compte…");
  try {
    const access = await establishServerSession(session);
    isAdmin = access.isAdmin === true;
    window.revisionCiviqueUserId = user.id;
    const displayName = [user.user_metadata?.first_name, user.user_metadata?.last_name]
      .filter((name) => typeof name === "string")
      .map((name) => name.trim())
      .filter(Boolean)
      .join(" ");
    document.querySelector("#accountLabel").textContent = displayName || "Mon compte";
    document.querySelector("#adminAccess").hidden = !isAdmin;
    await loadQuizApp();
    loginGate.hidden = true;
    siteShell.hidden = false;
    updateInstallButtonVisibility();
    setSessionStatus("");
    setAuthStatus("");
    void loadReminderSettings(session);
    if (sessionCheckTimer) {
      clearInterval(sessionCheckTimer);
    }
    sessionCheckTimer = setInterval(() => { void checkCurrentSession(); }, 5 * 60 * 1000);
  } catch (error) {
    if (error.code === "invalid_profile") {
      showProfileCompletionForm(user);
      return;
    }
    if (error.code === "email_not_confirmed") {
      showAuthForms("signIn");
      setAuthStatus("La confirmation de votre adresse e-mail est requise. Pour un ancien compte, contactez l’administrateur afin de régulariser la vérification.", true);
      return;
    }
    setAuthStatus(error.message, true);
    console.error(error);
  }
}

async function checkCurrentSession() {
  if (!currentSession || siteShell.hidden) {
    return;
  }

  try {
    const access = await establishServerSession(currentSession);
    isAdmin = access.isAdmin === true;
    document.querySelector("#adminAccess").hidden = !isAdmin;
    if (!isAdmin) {
      adminPanel.hidden = true;
    }
  } catch (error) {
    if (error.code === "invalid_profile") {
      isAdmin = false;
      adminPanel.hidden = true;
      document.querySelector("#adminAccess").hidden = true;
      showProfileCompletionForm(currentSession.user);
      return;
    }
    const message = error.code === "email_not_confirmed"
      ? "La confirmation de votre adresse e-mail est requise. Contactez l’administrateur pour régulariser ce compte."
      : error.message;
    siteShell.hidden = true;
    loginGate.hidden = false;
    isAdmin = false;
    updateInstallButtonVisibility();
    adminPanel.hidden = true;
    document.querySelector("#adminAccess").hidden = true;
    try {
      await supabaseClient.auth.signOut({ scope: "local" });
    } catch (signOutError) {
      console.error(signOutError);
    }
    currentSession = null;
    setAuthStatus(message, true);
    console.error(error);
  }
}

async function readResponseError(response, fallback) {
  try {
    const result = await response.json();
    return typeof result.error === "string" ? result.error : fallback;
  } catch (error) {
    return fallback;
  }
}

function isValidPhone(phone) {
  return /^\+[1-9][0-9]{7,14}$/.test(phone);
}

function isValidName(name) {
  return name.length > 0 && name.length <= 80 &&
    !/[\u0000-\u001f\u007f]/u.test(name) && /\p{L}/u.test(name);
}

async function signOut() {
  const response = await fetch(logoutUrl, { method: "POST" });
  if (!response.ok) {
    throw new Error("Netlify n’a pas pu fermer la session sécurisée.");
  }

  const { error } = await supabaseClient.auth.signOut();
  if (error) {
    throw new Error(error.message);
  }
  window.location.reload();
}

async function submitSignIn(event) {
  event.preventDefault();
  const button = signInForm.querySelector('button[type="submit"]');
  button.disabled = true;
  setAuthStatus("Connexion en cours…");

  try {
    const form = new FormData(signInForm);
    const email = String(form.get("email")).trim();
    const password = String(form.get("password"));
    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email,
      password
    });
    if (error) {
      if (error.code === "email_not_confirmed" || /email not confirmed/i.test(error.message || "")) {
        setAuthStatus("Confirmez votre adresse e-mail avec le lien reçu avant de vous connecter.", true);
        return;
      }
      if (error.code === "user_banned" || /user is banned/i.test(error.message || "")) {
        try {
          const response = await fetch(suspensionNoticeUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
          });
          if (!response.ok) {
            throw new Error("Le motif de suspension n’a pas pu être chargé.");
          }
          const result = await response.json();
          const reason = typeof result.reason === "string" ? result.reason.trim() : "";
          setAuthStatus(
            reason
              ? `Votre compte est suspendu. Motif : ${reason}`
              : "Votre compte est suspendu. Contactez l’administrateur pour connaître le motif.",
            true
          );
        } catch (noticeError) {
          setAuthStatus("Votre compte est suspendu, mais le motif n’a pas pu être chargé. Contactez l’administrateur.", true);
          console.error(noticeError);
        }
        return;
      }
      setAuthStatus(error.message, true);
      return;
    }
    if (data.session) {
      await handleSession(data.session);
    }
  } catch (error) {
    setAuthStatus("La connexion a échoué. Vérifiez votre réseau et réessayez.", true);
    console.error(error);
  } finally {
    button.disabled = false;
  }
}

async function submitPasswordRecovery(event) {
  event.preventDefault();
  const button = passwordRecoveryForm.querySelector('button[type="submit"]');
  const email = String(new FormData(passwordRecoveryForm).get("email")).trim();
  button.disabled = true;
  setAuthStatus("Envoi du lien de réinitialisation…");
  try {
    const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin
    });
    if (error) {
      setAuthStatus(error.message, true);
      return;
    }
    setAuthStatus("Si un compte existe pour cette adresse, un lien de réinitialisation va être envoyé.");
  } catch (error) {
    setAuthStatus("L’envoi du lien a échoué. Vérifiez votre réseau et réessayez.", true);
    console.error(error);
  } finally {
    button.disabled = false;
  }
}

async function submitPasswordUpdate(event) {
  event.preventDefault();
  const button = passwordUpdateForm.querySelector('button[type="submit"]');
  const form = new FormData(passwordUpdateForm);
  const password = String(form.get("password"));
  const confirmation = String(form.get("passwordConfirmation"));
  if (password !== confirmation) {
    setAuthStatus("Les deux mots de passe ne correspondent pas.", true);
    return;
  }

  button.disabled = true;
  setAuthStatus("Mise à jour du mot de passe…");
  try {
    const { error } = await supabaseClient.auth.updateUser({ password });
    if (error) {
      setAuthStatus(error.message, true);
      return;
    }

    isPasswordRecovery = false;
    passwordUpdateForm.reset();
    if (currentSession) {
      await handleSession(currentSession);
      setSessionStatus("Votre mot de passe a été modifié.");
    }
  } catch (error) {
    setAuthStatus("La mise à jour du mot de passe a échoué. Réessayez.", true);
    console.error(error);
  } finally {
    button.disabled = false;
  }
}

async function submitSignUp(event) {
  event.preventDefault();
  const form = new FormData(signUpForm);
  const firstName = String(form.get("firstName")).trim();
  const lastName = String(form.get("lastName")).trim();
  const email = String(form.get("email")).trim();
  const phone = String(form.get("phone")).trim();
  const password = String(form.get("password"));
  if (!signupEnabled) {
    setAuthStatus("L’inscription sécurisée n’est pas configurée. Contactez l’administrateur.", true);
    return;
  }
  if (!firstName || !lastName) {
    setAuthStatus("Saisissez votre prénom et votre nom.", true);
    return;
  }
  if (!isValidPhone(phone)) {
    setAuthStatus("Saisissez un numéro au format international, par exemple +33612345678.", true);
    return;
  }
  if (!turnstileToken) {
    setAuthStatus("Validez la vérification anti-robot avant de créer votre compte.", true);
    return;
  }
  if (password.length < 8 || password.length > 1024) {
    setAuthStatus("Le mot de passe doit contenir entre 8 et 1 024 caractères.", true);
    return;
  }

  signupSubmitButton.disabled = true;
  setAuthStatus("Création du compte…");
  let accountCreated = false;
  try {
    const response = await fetch(registerUserUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName,
        lastName,
        email,
        phone,
        password,
        turnstileToken
      })
    });
    if (!response.ok) {
      setAuthStatus(await readResponseError(response, "La création du compte a échoué."), true);
      return;
    }

    let result;
    try {
      result = await response.json();
    } catch (error) {
      throw new Error("Le service d’inscription a renvoyé une réponse invalide.");
    }
    if (!result.created || typeof result.session?.access_token !== "string" ||
        typeof result.session?.refresh_token !== "string") {
      throw new Error("Le service d’inscription n’a pas renvoyé une session valide.");
    }

    accountCreated = true;
    const { error } = await supabaseClient.auth.setSession({
      access_token: result.session.access_token,
      refresh_token: result.session.refresh_token
    });
    if (error) {
      throw new Error(error.message);
    }

    signUpForm.reset();
    setAuthStatus("Compte créé et connexion en cours…");
  } catch (error) {
    setAuthStatus(
      accountCreated
        ? "Votre compte a été créé, mais la connexion automatique a échoué. Connectez-vous avec vos identifiants."
        : error.message || "La création du compte a échoué. Vérifiez votre réseau et réessayez.",
      true
    );
    console.error(error);
  } finally {
    resetSignupCaptcha();
  }
}

async function submitProfileCompletion(event) {
  event.preventDefault();
  const form = new FormData(profileCompletionForm);
  const firstName = String(form.get("firstName")).trim();
  const lastName = String(form.get("lastName")).trim();
  const phone = String(form.get("phone")).trim();
  if (!isValidName(firstName) || !isValidName(lastName)) {
    setAuthStatus("Saisissez un prénom et un nom valides de 80 caractères maximum.", true);
    return;
  }
  if (!isValidPhone(phone)) {
    setAuthStatus("Saisissez un numéro au format international, par exemple +33612345678.", true);
    return;
  }

  const button = profileCompletionForm.querySelector('button[type="submit"]');
  button.disabled = true;
  setAuthStatus("Enregistrement du profil…");
  try {
    const { error } = await supabaseClient.auth.updateUser({
      data: { first_name: firstName, last_name: lastName, phone }
    });
    if (error) {
      setAuthStatus(error.message, true);
      return;
    }
    const { data, error: sessionError } = await supabaseClient.auth.getSession();
    if (sessionError) {
      setAuthStatus(sessionError.message, true);
      return;
    }
    if (!data.session) {
      setAuthStatus("Votre session a expiré. Reconnectez-vous.", true);
      return;
    }
    await handleSession(data.session);
  } catch (error) {
    setAuthStatus("La mise à jour du profil a échoué. Réessayez.", true);
    console.error(error);
  } finally {
    button.disabled = false;
  }
}

async function loadSupabaseConfiguration() {
  let response;
  try {
    response = await fetch(authConfigUrl);
  } catch (error) {
    setAuthStatus("Déployez le site et ses fonctions sur Netlify pour activer les comptes.", true);
    console.error(error);
    return;
  }
  if (!response.ok) {
    const message = await readResponseError(response, "La configuration Supabase est indisponible.");
    setAuthStatus(message, true);
    return;
  }

  let config;
  try {
    config = await response.json();
  } catch (error) {
    setAuthStatus("La configuration Supabase renvoyée par Netlify est invalide.", true);
    console.error(error);
    return;
  }
  if (!config.supabaseUrl || !config.anonKey) {
    setAuthStatus("Configurez SUPABASE_URL et SUPABASE_ANON_KEY dans Netlify.", true);
    return;
  }
  vapidPublicKey = typeof config.vapidPublicKey === "string" ? config.vapidPublicKey : "";
  turnstileSiteKey = typeof config.turnstileSiteKey === "string" ? config.turnstileSiteKey : "";
  signupEnabled = config.signupEnabled === true;
  signupSubmitButton.disabled = true;

  try {
    await loadScript(
      "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.1/dist/umd/supabase.js",
      "sha384-FwcSWLQVADltHPNUvAcFYVAWQOxfo21+ooyn1d4/w2k41CctUzs4Fn9o3nO11RE7"
    );
  } catch (error) {
    setAuthStatus(error.message, true);
    console.error(error);
    return;
  }
  if (!window.supabase || typeof window.supabase.createClient !== "function") {
    setAuthStatus("La bibliothèque Supabase n’est pas disponible.", true);
    return;
  }

  supabaseClient = window.supabase.createClient(config.supabaseUrl, config.anonKey, {
    auth: {
      autoRefreshToken: true,
      detectSessionInUrl: true,
      persistSession: true,
      flowType: "pkce"
    }
  });

  authForms.hidden = false;
  const googleEnabled = config.googleEnabled === true;
  document.querySelector("#authDivider").hidden = !googleEnabled;
  document.querySelector("#googleSignIn").hidden = !googleEnabled;

  supabaseClient.auth.onAuthStateChange((event, session) => {
    if (event === "PASSWORD_RECOVERY") {
      isPasswordRecovery = true;
      queueMicrotask(() => showPasswordUpdateForm(session));
      return;
    }
    queueMicrotask(() => { void handleSession(session); });
  });

  const { data, error } = await supabaseClient.auth.getSession();
  if (error) {
    setAuthStatus(error.message, true);
    return;
  }
  if (data.session) {
    if (isPasswordRecovery) {
      showPasswordUpdateForm(data.session);
    } else {
      await handleSession(data.session);
    }
  } else {
    showAuthForms("signIn");
    setAuthStatus("Connectez-vous ou créez un compte pour commencer.");
  }
}

function formatDate(value) {
  if (!value) {
    return "Jamais";
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleString("fr-FR");
}

function addCell(row, content, className = "") {
  const cell = document.createElement("td");
  if (className) {
    cell.className = className;
  }
  cell.textContent = content;
  row.append(cell);
  return cell;
}

function addVerificationBadge(container, label, verified) {
  const badge = document.createElement("span");
  badge.className = `admin-badge ${verified ? "is-verified" : "is-unverified"}`;
  badge.textContent = `${label} ${verified ? "vérifié" : "à vérifier"}`;
  container.append(badge);
}

function renderAdminUsers(users) {
  adminUsers.replaceChildren();
  for (const user of users) {
    const row = document.createElement("tr");
    const account = document.createElement("td");
    const name = [user.firstName, user.lastName].filter(Boolean).join(" ");
    if (name) {
      const nameElement = document.createElement("strong");
      nameElement.className = "admin-user-name";
      nameElement.textContent = name;
      account.append(nameElement);
    }
    const email = document.createElement("span");
    email.className = "admin-user-email";
    email.textContent = user.email || "E-mail absent";
    const phone = document.createElement("span");
    phone.className = "admin-user-phone";
    phone.textContent = user.phone || "Téléphone absent";
    account.append(email, phone);
    row.append(account);

    const verification = document.createElement("td");
    const badgeList = document.createElement("div");
    badgeList.className = "admin-badges";
    addVerificationBadge(badgeList, "E-mail", user.emailConfirmed);
    verification.append(badgeList);
    row.append(verification);

    addCell(row, formatDate(user.createdAt));
    addCell(row, formatDate(user.lastSignInAt));

    const actionCell = document.createElement("td");
    const bannedUntil = user.bannedUntil ? new Date(user.bannedUntil) : null;
    const isBanned = bannedUntil && !Number.isNaN(bannedUntil.getTime()) && bannedUntil.getTime() > Date.now();
    const controls = document.createElement("div");
    controls.className = "admin-user-actions";
    const state = document.createElement("span");
    state.className = `admin-badge ${isBanned ? "is-suspended" : "is-active"}`;
    state.textContent = isBanned ? "Suspendu" : "Actif";
    const action = document.createElement("button");
    action.className = `button ${isBanned ? "button-primary" : "button-secondary"} admin-action`;
    action.type = "button";
    action.textContent = isBanned ? "Rétablir" : "Suspendre";
    action.disabled = user.id === currentSession?.user.id;
    action.addEventListener("click", () => changeUserStatus(user, isBanned ? "restore" : "suspend"));
    controls.append(state, action);
    actionCell.append(controls);
    if (isBanned) {
      const reasonEditor = document.createElement("div");
      reasonEditor.className = "admin-suspension-reason";
      const reasonLabel = document.createElement("label");
      reasonLabel.textContent = "Motif affiché à la connexion";
      const reasonInput = document.createElement("textarea");
      reasonInput.maxLength = 1000;
      reasonInput.rows = 3;
      reasonInput.value = user.suspensionReason || "";
      reasonInput.setAttribute("aria-label", `Motif de suspension pour ${user.email || "ce compte"}`);
      const saveReason = document.createElement("button");
      saveReason.className = "button button-secondary admin-action";
      saveReason.type = "button";
      saveReason.textContent = user.suspensionReason ? "Modifier le motif" : "Ajouter le motif";
      saveReason.disabled = user.id === currentSession?.user.id;
      saveReason.addEventListener("click", () => updateSuspensionReason(user, reasonInput.value));
      reasonLabel.append(reasonInput);
      reasonEditor.append(reasonLabel, saveReason);
      actionCell.append(reasonEditor);
    }
    row.append(actionCell);
    adminUsers.append(row);
  }
}

async function loadAdminUsers(page = 1) {
  if (!currentSession || adminPanel.hidden) {
    return;
  }
  setAdminStatus("Chargement de la liste des utilisateurs…");
  document.querySelector("#refreshUsers").disabled = true;

  try {
    const response = await fetch(`${adminUsersUrl}?page=${page}`, {
      headers: { Authorization: `Bearer ${currentSession.access_token}` }
    });
    if (!response.ok) {
      throw new Error(await readResponseError(response, "Impossible de charger les utilisateurs."));
    }
    const result = await response.json();
    if (!Array.isArray(result.users) || !Number.isSafeInteger(result.totalUsers) || result.totalUsers < 0) {
      throw new Error("La liste ou le nombre total de comptes renvoyé est invalide.");
    }
    renderAdminUsers(result.users);
    adminTotalCount.textContent = result.totalUsers.toLocaleString("fr-FR");
    adminPage = result.page;
    adminHasNext = result.hasNext;
    document.querySelector("#adminPageLabel").textContent = `Page ${adminPage}`;
    document.querySelector("#adminPreviousPage").disabled = adminPage <= 1;
    document.querySelector("#adminNextPage").disabled = !adminHasNext;
    setAdminStatus(`${result.users.length} compte${result.users.length === 1 ? "" : "s"} affiché${result.users.length === 1 ? "" : "s"}.`);
  } catch (error) {
    setAdminStatus(error.message, true);
    console.error(error);
  } finally {
    document.querySelector("#refreshUsers").disabled = false;
  }
}

async function changeUserStatus(user, action) {
  let reason = "";
  if (action === "suspend") {
    const enteredReason = window.prompt("Indiquez le motif de suspension à afficher lors de la prochaine connexion.");
    if (enteredReason === null) {
      return;
    }
    reason = enteredReason.trim();
    if (!reason) {
      setAdminStatus("Le motif de suspension est obligatoire.", true);
      return;
    }
    if (reason.length > 1000) {
      setAdminStatus("Le motif ne peut pas dépasser 1 000 caractères.", true);
      return;
    }
  }

  const actionLabel = action === "suspend" ? "suspendre" : "rétablir";
  if (!window.confirm(`Confirmer l’action « ${actionLabel} » pour ${user.email || "cet utilisateur"} ?`)) {
    return;
  }

  await sendAdminUserAction(user, action, reason);
}

async function updateSuspensionReason(user, reason) {
  if (!reason.trim()) {
    setAdminStatus("Le motif de suspension ne peut pas être vide.", true);
    return;
  }
  if (reason.trim().length > 1000) {
    setAdminStatus("Le motif ne peut pas dépasser 1 000 caractères.", true);
    return;
  }
  await sendAdminUserAction(user, "updateReason", reason.trim());
}

async function sendAdminUserAction(user, action, reason = "") {
  const actionMessage = action === "suspend"
    ? "Suspension du compte…"
    : action === "restore"
      ? "Rétablissement du compte…"
      : "Enregistrement du motif…";
  setAdminStatus(actionMessage);
  try {
    const response = await fetch(adminUsersUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${currentSession.access_token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ userId: user.id, action, ...(reason ? { reason } : {}) })
    });
    if (!response.ok) {
      throw new Error(await readResponseError(response, "L’action sur ce compte a échoué."));
    }
    await loadAdminUsers(adminPage);
    if (action === "updateReason") {
      setAdminStatus("Le motif a été enregistré.");
    }
  } catch (error) {
    setAdminStatus(error.message, true);
    console.error(error);
  }
}

function bindEvents() {
  signInForm.addEventListener("submit", submitSignIn);
  passwordRecoveryForm.addEventListener("submit", submitPasswordRecovery);
  passwordUpdateForm.addEventListener("submit", submitPasswordUpdate);
  signUpForm.addEventListener("submit", submitSignUp);
  profileCompletionForm.addEventListener("submit", submitProfileCompletion);
  document.querySelector("#profileCompletionSignOut").addEventListener("click", async () => {
    try {
      await signOut();
    } catch (error) {
      setAuthStatus(error.message, true);
      console.error(error);
    }
  });
  saveReminderButton.addEventListener("click", () => { void saveReminderSettings(); });
  disableReminderButton.addEventListener("click", () => { void disableReminderSettings(); });

  document.querySelector("#showSignUp").addEventListener("click", () => {
    showAuthForms("signUp");
    void prepareSignupCaptcha();
  });
  document.querySelector("#showSignIn").addEventListener("click", () => showAuthForms("signIn"));
  document.querySelector("#showPasswordRecovery").addEventListener("click", () => {
    document.querySelector("#recoveryEmail").value = document.querySelector("#signInEmail").value.trim();
    showAuthForms("passwordRecovery");
    setAuthStatus("Saisissez l’adresse e-mail de votre compte.");
  });
  document.querySelector("#backToSignInFromRecovery").addEventListener("click", () => showAuthForms("signIn"));
  document.querySelector("#googleSignIn").addEventListener("click", async () => {
    setAuthStatus("Redirection vers Google…");
    try {
      const { error } = await supabaseClient.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: window.location.origin }
      });
      if (error) {
        setAuthStatus(error.message, true);
      }
    } catch (error) {
      setAuthStatus("La connexion Google a échoué. Réessayez dans quelques instants.", true);
      console.error(error);
    }
  });
  document.querySelector("#signOut").addEventListener("click", async () => {
    try {
      await signOut();
    } catch (error) {
      setSessionStatus(error.message);
      console.error(error);
    }
  });

  document.querySelector("#adminAccess").addEventListener("click", () => {
    if (!isAdmin) {
      return;
    }
    adminPanel.hidden = !adminPanel.hidden;
    if (!adminPanel.hidden) {
      loadAdminUsers(1);
    }
  });
  document.querySelector("#refreshUsers").addEventListener("click", () => loadAdminUsers(adminPage));
  document.querySelector("#adminPreviousPage").addEventListener("click", () => loadAdminUsers(adminPage - 1));
  document.querySelector("#adminNextPage").addEventListener("click", () => {
    if (adminHasNext) {
      loadAdminUsers(adminPage + 1);
    }
  });
}

async function start() {
  try {
    setupInstallPrompt();
    serviceWorkerRegistrationPromise = "serviceWorker" in navigator
      ? navigator.serviceWorker.register("/service-worker.js").then((registration) => registration).catch((error) => {
        console.error(error);
        return null;
      })
      : Promise.resolve(null);
    await loadSupabaseConfiguration();
    if (!supabaseClient) {
      return;
    }
    bindEvents();
  } catch (error) {
    setAuthStatus(error.message, true);
    console.error(error);
  }
}

start();
