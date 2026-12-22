export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin") || "*";

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    if (url.pathname === "/media") {
      if (request.method === "GET") {
        const raw = await env.MEDIA_KV.get("media_map");
        const map = raw ? JSON.parse(raw) : {};
        return jsonResponse(map, 200, origin);
      }

      if (request.method === "POST" || request.method === "DELETE") {
        const auth = request.headers.get("Authorization") || "";
        const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";

        if (!env.ADMIN_SECRET || token !== env.ADMIN_SECRET) {
          return jsonResponse({ error: "غير مصرح لك بالتعديل" }, 401, origin);
        }

        const raw = await env.MEDIA_KV.get("media_map");
        const map = raw ? JSON.parse(raw) : {};

        if (request.method === "POST") {
          const body = await request.json().catch(() => null);
          if (!body?.key || !body?.url || !body?.kind) {
            return jsonResponse({ error: "بيانات غير مكتملة" }, 400, origin);
          }

          map[body.key] = {
            kind: body.kind,
            videoTitle: String(body.videoTitle || "").trim(),
            title: String(body.title || body.videoTitle || "").trim(),
            url: String(body.url || "").trim(),
            updatedAt: new Date().toISOString(),
          };

          await env.MEDIA_KV.put("media_map", JSON.stringify(map));
          return jsonResponse({ ok: true, map }, 200, origin);
        }

        if (request.method === "DELETE") {
          const key = url.searchParams.get("key");
          if (!key) {
            return jsonResponse({ error: "المفتاح مطلوب" }, 400, origin);
          }
          delete map[key];
          await env.MEDIA_KV.put("media_map", JSON.stringify(map));
          return jsonResponse({ ok: true, map }, 200, origin);
        }
      }
    }

    return jsonResponse({ error: "المسار غير موجود" }, 404, origin);
  },
};

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "86400",
  };
}

function jsonResponse(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...corsHeaders(origin),
    },
  });
}
