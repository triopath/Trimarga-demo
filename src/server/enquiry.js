import services from "../services.json" with { type: "json" };

export default async function submitEnquiry(req) {
  const fail = (status) => status;
  if (req.method !== "POST") return fail(405);
  if (req.headers["content-type"]?.split(";")[0] !== "application/json")
    return fail(415);
  const b = req.body;
  if (
    !b ||
    typeof b !== "object" ||
    JSON.stringify(b).length > 13000 ||
    b.fax ||
    b.consent !== "on"
  )
    return fail(400);
  const data = {};
  for (const key of [
    "industry",
    "turnover",
    "mode",
    "zone",
    "meeting",
    "start",
  ]) {
    const v = b[key] ?? "";
    if (typeof v !== "string" || v.length > 150) return fail(400);
    if (v) data[key] = v;
  }
  if (data.meeting) {
    const at = Date.parse(data.meeting);
    if (
      !Number.isFinite(at) ||
      at <= Date.now() ||
      at > Date.now() + 6 * 86400000
    )
      return fail(400);
  }
  for (const key of [
    "name",
    "business",
    "phone",
    "email",
    "country",
    "profile",
    "budget",
    "requirements",
  ]) {
    const val = b[key] ?? "";
    if (
      typeof val !== "string" ||
      val.length > (key === "requirements" ? 3500 : 200) ||
      (!val.trim() && !["budget", "profile", "requirements"].includes(key))
    )
      return fail(400);
    data[key] = val.trim();
  }
  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) ||
    !/^\+?[\d\s().-]+$/.test(data.phone) ||
    !/^\d{7,15}$/.test(data.phone.replace(/\D/g, ""))
  )
    return fail(400);
  if (
    !Array.isArray(b.services) ||
    !b.services.length ||
    b.services.length > services.length ||
    !b.services.every((k) => services.some((s) => s.active && s.slug === k))
  )
    return fail(400);
  data.services = [...new Set(b.services)];
  data.consent = true;
  const {
    DB_URL,
    DB_KEY,
    TURNSTILE_SECRET,
    RESEND_KEY,
    FROM_EMAIL,
    ENQUIRY_INBOX = "trimarga.business@gmail.com",
  } = process.env;
  if (
    !DB_URL?.startsWith("https://") ||
    !DB_KEY ||
    !TURNSTILE_SECRET ||
    !RESEND_KEY ||
    !FROM_EMAIL
  )
    return fail(503);
  const token = b["cf-turnstile-response"];
  if (!token || typeof token !== "string" || token.length > 2048)
    return fail(400);
  const post = (url, body, headers = {}) =>
    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...headers },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(8000),
    });
  try {
    const check = await post(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      { secret: TURNSTILE_SECRET, response: token },
    );
    const result = await check.json();
    if (
      !check.ok ||
      !result.success ||
      result.hostname !== req.headers.host?.split(":")[0]
    )
      return fail(403);
    const saved = await post(
      DB_URL + "/rest/v1/enquiries",
      { payload: data },
      {
        apikey: DB_KEY,
        Authorization: "Bearer " + DB_KEY,
        Prefer: "return=minimal",
      },
    );
    if (!saved.ok) return fail(502);
    const notification = await post(
      "https://api.resend.com/emails",
      {
        from: FROM_EMAIL,
        to: [ENQUIRY_INBOX],
        subject: "New Trimarga consultation request",
        text: Object.entries(data)
          .map(([k, v]) => k + ": " + v)
          .join("\n"),
      },
      { Authorization: "Bearer " + RESEND_KEY },
    );
    if (!notification.ok) return fail(502);
    return 200;
  } catch {
    return fail(502);
  }
}
