import { createFileRoute } from "@tanstack/react-router";
import { creditLeadSchema } from "@/lib/credito";

// Configure CREDITO_WEBHOOK_URL with the dedicated Make webhook when it is ready.
const CREDITO_WEBHOOK_URL = process.env["CREDITO_WEBHOOK_URL"] || "";

export const Route = createFileRoute("/api/public/credito-events")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const headers = { "Cache-Control": "no-store" };
        const origin = request.headers.get("origin");
        if (origin) {
          try {
            const originHost = new URL(origin).host.toLowerCase();
            const hosts = [new URL(request.url).host, request.headers.get("x-forwarded-host"), request.headers.get("host")];
            if (!hosts.some(host => host?.toLowerCase() === originHost)) return Response.json({ success: false }, { status: 403, headers });
          } catch { return Response.json({ success: false }, { status: 403, headers }); }
        }
        if (Number(request.headers.get("content-length") ?? 0) > 8192) return Response.json({ success: false }, { status: 413, headers });
        try {
          const body = await request.text();
          if (body.length > 8192) return Response.json({ success: false }, { status: 413, headers });
          const parsed = creditLeadSchema.safeParse(JSON.parse(body));
          if (!parsed.success) return Response.json({ success: false }, { status: 400, headers });
          if (!CREDITO_WEBHOOK_URL) return Response.json({ success: true, configured: false }, { headers });
          const destination = new URL(CREDITO_WEBHOOK_URL);
          if (destination.protocol !== "https:" || !/^hook\.[a-z0-9-]+\.make\.com$/i.test(destination.hostname)) return Response.json({ success: false }, { status: 500, headers });
          const response = await fetch(destination, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...parsed.data, zona_horaria: "America/Mexico_City", timestamp: new Date().toISOString() }), signal: AbortSignal.timeout(10000), redirect: "manual" });
          await response.body?.cancel();
          return Response.json({ success: response.ok }, { status: response.ok ? 200 : 502, headers });
        } catch { return Response.json({ success: false }, { status: 502, headers }); }
      },
    },
  },
});
