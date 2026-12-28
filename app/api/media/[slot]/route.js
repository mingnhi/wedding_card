import { db } from "@/lib/db";

export async function GET(req, { params }) {
  const { slot } = await params;
  const [[file]] = await db().execute("SELECT mime, data FROM media WHERE slot = ?", [slot]);
  if (!file) return new Response("Không tìm thấy", { status: 404 });

  const size = file.data.length;
  const headers = {
    "Content-Type": file.mime,
    "Accept-Ranges": "bytes",
    "Cache-Control": "public, max-age=31536000, immutable",
    "X-Content-Type-Options": "nosniff",
  };

  // Safari trên iPhone cần Range để phát và tua nhạc
  const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get("range") ?? "");
  if (m && (m[1] || m[2])) {
    const start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
    const end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
    if (start > end) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
    return new Response(file.data.subarray(start, end + 1), {
      status: 206,
      headers: { ...headers, "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": String(end - start + 1) },
    });
  }
  return new Response(file.data, { headers: { ...headers, "Content-Length": String(size) } });
}
