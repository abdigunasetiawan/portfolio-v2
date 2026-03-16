import https from "https";

export const runtime = "nodejs";

function sendViaResend(payload, apiKey) {
  return new Promise((resolve, reject) => {
    const body = Buffer.from(JSON.stringify(payload), "utf8");

    const req = https.request(
      {
        hostname: "api.resend.com",
        port: 443,
        path: "/emails",
        method: "POST",
        family: 4,
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "Content-Length": body.length,
          "User-Agent": "portfolio-contact/1.0",
        },
        timeout: 15000,
      },
      (res) => {
        res.setEncoding("utf8");
        let data = "";
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => {
          try {
            resolve({ status: res.statusCode, body: JSON.parse(data) });
          } catch {
            resolve({ status: res.statusCode, body: data });
          }
        });
      }
    );

    req.on("timeout", () => {
      req.destroy();
      reject(new Error("Request timeout"));
    });

    req.on("error", reject);
    req.write(body);
    req.end();
  });
}

export async function POST(request) {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || "abdi01dev@gmail.com";

  try {
    const { name, email, subject, message } = await request.json();

    if (!name || !email || !subject || !message) {
      return Response.json({ error: "Missing required fields" }, { status: 400 });
    }

    const result = await sendViaResend(
      {
        from: "onboarding@resend.dev",
        to: toEmail,
        reply_to: email,
        subject: `[Portfolio Contact] ${subject}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 24px; border: 1px solid #eee; border-radius: 8px;">
            <h2 style="margin-top: 0; border-bottom: 1px solid #eee; padding-bottom: 12px;">New Contact Form Submission</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; font-weight: bold; width: 100px;">Name</td>
                <td style="padding: 8px 0;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold;">Email</td>
                <td style="padding: 8px 0;"><a href="mailto:${email}">${email}</a></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold;">Subject</td>
                <td style="padding: 8px 0;">${subject}</td>
              </tr>
            </table>
            <hr style="border: none; border-top: 1px solid #eee; margin: 16px 0;" />
            <p style="font-weight: bold; margin-bottom: 8px;">Message:</p>
            <p style="white-space: pre-wrap; background: #f9f9f9; padding: 12px; border-radius: 6px; margin: 0;">${message}</p>
            <p style="margin-top: 20px; font-size: 12px; color: #999;">Sent via Portfolio Contact Form</p>
          </div>
        `,
      },
      apiKey
    );

    if (result.status !== 200) {
      return Response.json({ error: result.body?.message || "Failed to send" }, { status: 500 });
    }

    return Response.json({ success: true, id: result.body.id }, { status: 200 });
  } catch (err) {
    console.error("[Unexpected Error]", err.message || err);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
