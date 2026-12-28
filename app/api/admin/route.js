import { db, getMedia, getSettings, saveSettings } from "@/lib/db";

const denied = (req) =>
  !process.env.ADMIN_PASSWORD || req.headers.get("x-password") !== encodeURIComponent(process.env.ADMIN_PASSWORD);
const fail = (error, status) => Response.json({ error }, { status });

async function run(req, job) {
  if (denied(req)) return fail("Sai mật khẩu", 401);
  try {
    return Response.json(await job());
  } catch (e) {
    console.error(e);
    return fail("Lỗi cơ sở dữ liệu, xem Terminal", 500);
  }
}

export const GET = (req) => run(req, async () => {
  const [rsvps] = await db().query("SELECT * FROM rsvp ORDER BY created_at DESC, id DESC");
  return { rsvps, settings: await getSettings(), media: await getMedia() };
});

export const PUT = (req) => run(req, async () => {
  await saveSettings(await req.json());
  return { ok: true };
});

export const DELETE = (req) => run(req, async () => {
  const id = Number(new URL(req.url).searchParams.get("id"));
  await db().execute("DELETE FROM rsvp WHERE id = ?", [Number.isInteger(id) ? id : 0]);
  return { ok: true };
});