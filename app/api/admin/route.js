import { cardId, slotName } from "@/lib/config";
import { createCard, db, deleteCard, getGuests, getMedia, getSettings, listCards, saveGuests, saveSettings } from "@/lib/db";

const denied = (req) =>
  !process.env.ADMIN_PASSWORD || req.headers.get("x-password") !== encodeURIComponent(process.env.ADMIN_PASSWORD);
const fail = (error, status) => Response.json({ error }, { status });

async function run(req, job) {
  if (denied(req)) return fail("Sai mật khẩu", 401);
  try {
    const params = new URL(req.url).searchParams;
    return Response.json(await job(params, cardId(params.get("c"))));
  } catch (e) {
    console.error(e);
    return fail("Lỗi cơ sở dữ liệu, xem Terminal", 500);
  }
}

export const GET = (req) => run(req, async (params, card) => {
  const found = await getSettings(card);
  const id = found ? card : 1;
  const [rsvps] = await db().execute("SELECT * FROM rsvp WHERE card = ? ORDER BY created_at DESC, id DESC", [id]);
  return { card: id, cards: await listCards(), rsvps, settings: found ?? await getSettings(1), media: await getMedia(id), guests: await getGuests(id) };
});

// Tạo thiệp mới
export const POST = (req) => run(req, async () => ({ id: await createCard() }));

export const PUT = (req) => run(req, async (params, card) => {
  await saveSettings(card, await req.json());
  return { ok: true };
});

export const DELETE = (req) => run(req, async (params, card) => {
  if (params.has("card")) await deleteCard(cardId(params.get("card")));
  else if (params.has("slot")) await db().execute("DELETE FROM media WHERE slot = ?", [slotName(card, params.get("slot"))]);
  else await db().execute("DELETE FROM rsvp WHERE id = ?", [Number(params.get("id")) || 0]);
  return { ok: true };
});

export const PATCH = (req) => run(req, async (params, card) => {
  await saveGuests(card, (await req.json()).guests);
  return { ok: true };
});