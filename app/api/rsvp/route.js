import { cardId } from "@/lib/config";
import { db, getSettings } from "@/lib/db";

export async function POST(req) {
  const b = await req.json().catch(() => null);
  const name = String(b?.name ?? "").trim().slice(0, 80);
  const attending = b?.attending === true;
  const qty = attending ? Number(b?.qty) : 0;
  if (!name || !["Nhà trai", "Nhà gái"].includes(b?.side) || !Number.isInteger(qty) || qty < (attending ? 1 : 0) || qty > 10) {
    return Response.json({ error: "Dữ liệu không hợp lệ" }, { status: 400 });
  }
  try {
    const card = cardId(b.card);
    if (!(await getSettings(card))) return Response.json({ error: "Thiệp không tồn tại" }, { status: 404 });
    await db().execute("INSERT INTO rsvp (card, name, side, attending, qty, message) VALUES (?, ?, ?, ?, ?, ?)",
      [card, name, b.side, attending, qty, String(b.message ?? "").slice(0, 500)]);
  } catch (e) {
    console.error(e);
    return Response.json({ error: "Không lưu được" }, { status: 500 });
  }
  return Response.json({ ok: true });
}
