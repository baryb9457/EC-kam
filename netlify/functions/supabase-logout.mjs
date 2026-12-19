import { jsonResponse } from "../lib/supabase.mjs";

export default async function handler(request) {
  if (request.method !== "POST") {
    return jsonResponse({ error: "Method not allowed." }, 405);
  }

  return new Response(null, {
    status: 204,
    headers: {
      "Cache-Control": "no-store",
      "Set-Cookie": "revision_supabase_session=; Max-Age=0; Path=/; HttpOnly; Secure; SameSite=Lax"
    }
  });
}
