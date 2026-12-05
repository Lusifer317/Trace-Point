const MAX_MESSAGE_LENGTH = 5_000;
const validInvestigationTypes = new Set([
  "",
  "corporate",
  "cyber",
  "private",
  "asset",
  "other",
]);

function asText(value, maxLength) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(data));
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return sendJson(res, 405, { error: "Method not allowed" });
  }

  const contentType = String(req.headers?.["content-type"] ?? "").split(";")[0].trim().toLowerCase();
  if (contentType !== "application/json") return sendJson(res, 415, { error: "Use application/json." });
  const contentLength = Number(req.headers?.["content-length"] ?? 0);
  if (contentLength > 32768) return sendJson(res, 413, { error: "Request is too large." });
  const origin = req.headers?.origin;
  if (origin) {
    try {
      if (new URL(origin).host !== req.headers.host) return sendJson(res, 403, { error: "Cross-origin submission is not allowed." });
    } catch { return sendJson(res, 403, { error: "Invalid request origin." }); }
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceRoleKey) {
    console.error("Supabase environment variables are not configured");
    return sendJson(res, 500, { error: "Service unavailable" });
  }

  try {
    // Vercel parses application/json and exposes it through req.body. Reading
    // the raw stream here would consume an already-parsed request body.
    const body = req.body;
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return sendJson(res, 400, { error: "Invalid request." });
    }
    if (Buffer.byteLength(JSON.stringify(body), "utf8") > 32768) return sendJson(res, 413, { error: "Request is too large." });
    const fullName = asText(body.fullName, 120);
    const company = asText(body.company, 160);
    const email = asText(body.email, 254).toLowerCase();
    const phone = asText(body.phone, 40);
    const investigationType = asText(body.investigationType, 40);
    const message = asText(body.message, MAX_MESSAGE_LENGTH);

    if (asText(body.website, 200)) return sendJson(res, 201, { ok: true });
    if (!fullName || !email || !phone || !/^\S+@\S+\.\S+$/.test(email)) {
      return sendJson(res, 400, { error: "Please provide a name, valid email, and phone number." });
    }
    if (!validInvestigationTypes.has(investigationType)) {
      return sendJson(res, 400, { error: "Invalid investigation type." });
    }

    const response = await fetch(`${supabaseUrl.replace(/\/$/, "")}/rest/v1/contact_submissions`, {
      method: "POST",
      signal: AbortSignal.timeout(12000),
      headers: {
        apikey: serviceRoleKey,
        Authorization: `Bearer ${serviceRoleKey}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        full_name: fullName,
        company: company || null,
        email,
        phone,
        investigation_type: investigationType || null,
        message: message || null,
      }),
    });

    if (!response.ok) {
      // Avoid writing database response details to function logs, which could
      // contain schema or implementation information.
      console.error("Supabase contact submission failed", response.status);
      return sendJson(res, 502, { error: "Unable to store your request." });
    }

    return sendJson(res, 201, { ok: true });
  } catch {
    console.error("Contact submission failed");
    return sendJson(res, 503, { error: "Unable to confirm your request. Please try again." });
  }
}
