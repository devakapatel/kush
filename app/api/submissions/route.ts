import { env } from "cloudflare:workers";

const PHONE_PATTERN = /^(?:\+91[\s-]?)?[6-9]\d{9}$/;

function normalizePhone(value: string) {
  return value.replace(/[\s-]/g, "");
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const phone = normalizePhone(typeof body?.phone === "string" ? body.phone.trim() : "");
  const message = typeof body?.message === "string" ? body.message.trim() : "";

  if (!name || !phone || !message) {
    return Response.json({ error: "All fields are required." }, { status: 400 });
  }

  if (!PHONE_PATTERN.test(phone)) {
    return Response.json({ error: "Please enter a valid Indian phone number." }, { status: 400 });
  }

  const result = await env.kush_db
    .prepare("INSERT INTO submissions (name, phone, message) VALUES (?, ?, ?)")
    .bind(name, phone, message)
    .run();

  return Response.json({ id: result.meta.last_row_id, name, phone, message }, { status: 201 });
}

export async function GET() {
  const { results } = await env.kush_db
    .prepare("SELECT id, name, phone, message, created_at FROM submissions ORDER BY id DESC LIMIT 50")
    .all();

  return Response.json({ submissions: results });
}