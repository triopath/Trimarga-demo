import submitEnquiry from "@/server/enquiry";
export async function POST(request) {
  const headers = Object.fromEntries(request.headers);
  if (Number(headers["content-length"]) > 60000)
    return Response.json({ ok: false }, { status: 413 });
  const body = await request.json().catch(() => null);
  const status = await submitEnquiry({ method: "POST", headers, body });
  return Response.json({ ok: status === 200 }, { status });
}
