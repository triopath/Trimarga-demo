import handler from "../src/server/enquiry.js";
import test from "node:test";
import assert from "node:assert/strict";
const data = {
  name: "Test",
  business: "Studio",
  email: "nobody@example.com",
  phone: "+91 1234567890",
  country: "India",
  services: ["seo"],
  requirements: "test",
  consent: "on",
  "cf-turnstile-response": "test",
};
const req = async (body) =>
  handler({
    method: "POST",
    headers: { "content-type": "application/json", host: "test" },
    body,
  });
test("Validation, verification, storage and email with simulated providers", async () => {
  for (const x of [
    { fax: "spam" },
    { email: "bad" },
    { services: ["missing"] },
    { consent: false },
    { phone: "bad" },
  ])
    assert.equal(await req({ ...data, ...x }), 400);
  Object.assign(process.env, {
    DB_URL: "https://example.com",
    DB_KEY: "key",
    RESEND_KEY: "key",
    TURNSTILE_SECRET: "secret",
    FROM_EMAIL: "test@example.com",
  });
  for (let i = 0; i <= 3; i++) {
    let calls = 0;
    global.fetch = async () => ({
      ok: calls++ !== i,
      json: async () => ({ success: true, hostname: "test" }),
    });
    assert.equal(await req(data), [403, 502, 502, 200][i]);
    assert.equal(calls, Math.min(3, i + 1));
  }
});
