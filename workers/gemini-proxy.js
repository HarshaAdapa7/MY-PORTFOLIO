/**
 * Optional Serverless Proxy Worker (Cloudflare Worker / Edge Function)
 * Keeps your GEMINI_API_KEY secret on the server so public visitors on GitHub Pages
 * can chat with Harsha's Gemini Agent without exposing your API key in the browser bundle.
 *
 * Deployment steps (Cloudflare Workers free tier):
 *   1. Create a Worker and paste this file.
 *   2. Add secret: GEMINI_API_KEY in Worker Settings -> Variables & Secrets.
 *   3. Set VITE_GEMINI_PROXY_URL=https://your-worker.your-subdomain.workers.dev in your portfolio build.
 */

export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    if (request.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method not allowed" }), {
        status: 405,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    try {
      const { model = "gemini-2.5-flash", contents, systemInstruction, tools } = await request.json();

      if (!env.GEMINI_API_KEY) {
        return new Response(JSON.stringify({ error: "Server GEMINI_API_KEY secret not configured." }), {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model
      )}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`;

      const payload = {
        contents,
        ...(systemInstruction
          ? { systemInstruction: { parts: [{ text: systemInstruction }] } }
          : {}),
        ...(tools ? { tools } : {}),
      };

      const upstream = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await upstream.json();
      return new Response(JSON.stringify(data), {
        status: upstream.status,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    } catch (err) {
      return new Response(JSON.stringify({ error: err.message || "Proxy failure" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
  },
};
