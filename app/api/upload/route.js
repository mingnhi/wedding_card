import { SLOTS, cardId, slotName } from "@/lib/config";
import { db } from "@/lib/db";

const MAX = 10 * 1024 * 1024;

export async function POST(req) {
  const fail = (error, status) => Response.json({ error }, { status });
  if (!process.env.ADMIN_PASSWORD || req.headers.get("x-password") !== encodeURIComponent(process.env.ADMIN_PASSWORD)) {
    return fail("Sai mật khẩu", 401);
  }
  const slot = new URL(req.url).searchParams.get("slot");
  if (!Object.hasOwn(SLOTS, slot)) return fail("Vị trí không hợp lệ", 400);

  const mime = req.headers.get("content-type");
  const allowed = slot === "nhac" ? ["audio/mpeg"] : ["image/jpeg", "image/png", "image/webp"];
  if (!allowed.includes(mime)) return fail("Định dạng file không được hỗ trợ", 415);
  if (Number(req.headers.get("content-length")) > MAX) return fail("File quá 10 MB", 413);

  const data = Buffer.from(await req.arrayBuffer());
  if (!data.length || data.length > MAX) return fail("File rỗng hoặc quá 10 MB", 413);

  try {
    await db().query(
      "INSERT INTO media (slot, mime, data) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE mime = VALUES(mime), data = VALUES(data)",
      [slotName(cardId(new URL(req.url).searchParams.get("c")), slot), mime, data]
    );
  } catch (e) {
    console.error(e);
    return fail("Không lưu được", 500);
  }
  return Response.json({ ok: true });
}
