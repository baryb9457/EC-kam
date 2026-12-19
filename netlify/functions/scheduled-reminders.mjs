import webpush from "web-push";
import { getSupabaseConfig, jsonResponse } from "../lib/supabase.mjs";

export const config = {
  schedule: "*/15 * * * *"
};

function databaseHeaders(config) {
  return {
    apikey: config.serviceRoleKey,
    Authorization: `Bearer ${config.serviceRoleKey}`,
    "Content-Type": "application/json"
  };
}

async function removeExpiredSubscription(config, endpoint) {
  const url = new URL(`${config.url}/rest/v1/revision_reminder_subscriptions`);
  url.searchParams.set("endpoint", `eq.${endpoint}`);
  const response = await fetch(url, {
    method: "DELETE",
    headers: {
      ...databaseHeaders(config),
      Prefer: "return=minimal"
    }
  });
  if (!response.ok) {
    throw new Error("Supabase could not remove an expired push subscription.");
  }
}

export default async function handler() {
  const config = getSupabaseConfig();
  const vapidPublicKey = process.env.VAPID_PUBLIC_KEY;
  const vapidPrivateKey = process.env.VAPID_PRIVATE_KEY;
  const vapidSubject = process.env.VAPID_SUBJECT;

  if (!config?.serviceRoleKey || !vapidPublicKey || !vapidPrivateKey || !vapidSubject) {
    return jsonResponse({ error: "Push notifications are not fully configured." }, 503);
  }

  webpush.setVapidDetails(vapidSubject, vapidPublicKey, vapidPrivateKey);
  const response = await fetch(`${config.url}/rest/v1/rpc/claim_due_revision_reminders`, {
    method: "POST",
    headers: databaseHeaders(config),
    body: JSON.stringify({ p_now: new Date().toISOString() })
  });
  if (!response.ok) {
    console.error("Supabase could not claim due revision reminders.");
    return jsonResponse({ error: "Supabase could not load due reminders." }, 502);
  }

  let subscriptions;
  try {
    subscriptions = await response.json();
  } catch (error) {
    console.error("Supabase returned invalid scheduled reminder data.");
    return jsonResponse({ error: "Supabase returned invalid reminder data." }, 502);
  }
  if (!Array.isArray(subscriptions)) {
    console.error("Supabase returned an invalid scheduled reminder list.");
    return jsonResponse({ error: "Supabase returned invalid reminder data." }, 502);
  }

  const results = await Promise.allSettled(subscriptions.map((subscription) =>
    webpush.sendNotification(
      {
        endpoint: subscription.push_endpoint,
        keys: {
          p256dh: subscription.p256dh_key,
          auth: subscription.auth_secret
        }
      },
      JSON.stringify({
        title: "C’est l’heure de réviser",
        body: "Quelques minutes de révision vous rapprochent de votre objectif."
      }),
      { TTL: 3600, urgency: "normal" }
    )
  ));

  let sent = 0;
  let expired = 0;
  const failures = [];
  const sentEndpoints = [];
  for (let index = 0; index < results.length; index += 1) {
    const result = results[index];
    if (result.status === "fulfilled") {
      sent += 1;
      sentEndpoints.push(subscriptions[index].push_endpoint);
      continue;
    }

    const statusCode = result.reason?.statusCode;
    if (statusCode === 404 || statusCode === 410) {
      await removeExpiredSubscription(config, subscriptions[index].push_endpoint);
      expired += 1;
      continue;
    }

    const host = new URL(subscriptions[index].push_endpoint).hostname;
    console.error("A revision reminder push failed.", { host, statusCode });
    failures.push({ host, statusCode: statusCode || null });
  }

  if (sentEndpoints.length) {
    const markResponse = await fetch(`${config.url}/rest/v1/rpc/mark_revision_reminders_sent`, {
      method: "POST",
      headers: databaseHeaders(config),
      body: JSON.stringify({
        p_endpoints: sentEndpoints,
        p_now: new Date().toISOString()
      })
    });
    if (!markResponse.ok) {
      console.error("Supabase could not mark sent revision reminders.");
      return jsonResponse({ error: "Supabase could not mark sent reminders.", sent, expired }, 502);
    }
  }

  if (failures.length) {
    return jsonResponse({ error: "One or more revision reminders could not be sent.", sent, expired, failures }, 502);
  }
  return jsonResponse({ sent, expired });
}
