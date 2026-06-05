const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

export async function saveNexusEvent(event, metadata = {}) {
  if (!supabaseUrl || !supabaseAnonKey) return { demo: true, event, metadata };
  return fetch(supabaseUrl + "/rest/v1/mobile_checklist_obras_activity", {
    method: "POST",
    headers: {
      apikey: supabaseAnonKey,
      authorization: "Bearer " + supabaseAnonKey,
      "content-type": "application/json",
      prefer: "return=representation",
    },
    body: JSON.stringify({ event, metadata }),
  });
}
