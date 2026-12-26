import https from "node:https";

const LIMITS = { name: 100, email: 200, message: 5000 };

const escapeHtml = (text) =>
  text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// Plain https with family: 4, because IPv6 lookups to Resend can hang on some networks.
function sendViaResend(payload, apiKey) {
  return new Promise((resolve, reject) => {
    const body = Buffer.from(JSON.stringify(payload), "utf8");
    const req = https.request(
      {
        hostname: "api.resend.com",
        path: "/emails",
        method: "POST",
        family: 4,
        timeout: 15000,
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "Content-Length": body.length,
          "User-Agent": "portfolio-contact/1.0",
        },
      },
      (res) => {
        let data = "";
        res.setEncoding("utf8");
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => resolve({ ok: res.statusCode >= 200 && res.statusCode < 300, status: res.statusCode, data }));
      },
    );
    req.on("timeout", () => req.destroy(new Error("Resend request timed out")));
    req.on("error", reject);
    req.end(body);
  });
}

export async function POST(request) {
  let input;
  try {
    input = await request.json();
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  // Bots fill the hidden field. Answer as if it worked and send nothing.
  if (input?.website) return Response.json({ success: true });

  const fields = {};
  for (const [key, max] of Object.entries(LIMITS)) {
    const value = typeof input?.[key] === "string" ? input[key].trim() : "";
    if (!value || value.length > max) return Response.json({ error: "invalid", field: key }, { status: 400 });
    fields[key] = value;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    return Response.json({ error: "invalid", field: "email" }, { status: 400 });
  }

  const { RESEND_API_KEY, CONTACT_TO_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) {
    console.error("[contact] RESEND_API_KEY or CONTACT_TO_EMAIL is not set");
    return Response.json({ error: "unavailable" }, { status: 503 });
  }

  try {
    const result = await sendViaResend(
      {
        from: "Portfolio <onboarding@resend.dev>",
        to: CONTACT_TO_EMAIL,
        reply_to: fields.email,
        subject: `[Portfolio] Message from ${fields.name.replace(/\s+/g, " ")}`,
        text: `${fields.name} <${fields.email}>\n\n${fields.message}`,
        html: `<div style="font-family:sans-serif;max-width:600px"><p><strong>${escapeHtml(fields.name)}</strong><br>${escapeHtml(fields.email)}</p><p style="white-space:pre-wrap">${escapeHtml(fields.message)}</p></div>`,
      },
      RESEND_API_KEY,
    );
    if (!result.ok) {
      console.error("[contact] Resend answered", result.status, result.data);
      return Response.json({ error: "failed" }, { status: 502 });
    }
    return Response.json({ success: true });
  } catch (error) {
    console.error("[contact]", error.message);
    return Response.json({ error: "failed" }, { status: 502 });
  }
}
