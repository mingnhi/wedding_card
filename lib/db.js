import mysql from "mysql2/promise";
import { clean, slotName } from "./config";

// Tạo pool mới mỗi khi DATABASE_URL thay đổi


export const db = () => {
  const url = process.env.DATABASE_URL;

  if (!url) {
    throw new Error("Chưa có DATABASE_URL trong .env");
  }

  if (globalThis.dbUrl !== url) {
    const parsedUrl = new URL(url);

    globalThis.dbPool = mysql.createPool({
      host: parsedUrl.hostname,
      port: Number(parsedUrl.port || 4000),
      user: decodeURIComponent(parsedUrl.username),
      password: decodeURIComponent(parsedUrl.password),
      database: decodeURIComponent(
        parsedUrl.pathname.replace(/^\/+/, "")
      ),

      // Bắt buộc TLS 1.2 cho TiDB Cloud
      ssl: {
        minVersion: "TLSv1.2",
      },

      waitForConnections: true,
      connectionLimit: 5,
      queueLimit: 0,
    });

    globalThis.dbUrl = url;
  }

  return globalThis.dbPool;
};



// Tự tạo bảng settings và thêm cột card cho bảng rsvp ở lần dùng đầu tiên

let ready = false;

export async function ensure() {
  if (ready) return;

  await db().query(`
    CREATE TABLE IF NOT EXISTS settings (
      id TINYINT PRIMARY KEY,
      data TEXT NOT NULL
    ) CHARACTER SET utf8mb4
  `);

  await db().query(`
    CREATE TABLE IF NOT EXISTS rsvp (
      id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
      card TINYINT UNSIGNED NOT NULL DEFAULT 1,
      name VARCHAR(80) NOT NULL,
      side VARCHAR(20) NOT NULL,
      attending BOOLEAN NOT NULL DEFAULT TRUE,
      qty TINYINT UNSIGNED NOT NULL DEFAULT 1,
      message VARCHAR(500),
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (id),
      INDEX idx_rsvp_card (card)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
  `);

  await db().query(`
    CREATE TABLE IF NOT EXISTS guests (
      card TINYINT PRIMARY KEY,
      names TEXT NOT NULL
    ) CHARACTER SET utf8mb4
  `);

  ready = true;
}


// Trả về { "anh-bia": url, ... } cho các file của một thiệp
export async function getMedia(card) {
  const [rows] = await db().query("SELECT slot, UNIX_TIMESTAMP(updated_at) AS v FROM media");
  return Object.fromEntries(rows.flatMap((r) => {
    const [, owner, name] = /^(?:(\d+)_)?(.+)$/.exec(r.slot);
    return Number(owner ?? 1) === card ? [[name, `/api/media/${r.slot}?v=${r.v}`]] : [];
  }));
}

// null nếu thiệp không tồn tại
export async function getSettings(card) {
  await ensure();
  const [[row]] = await db().execute("SELECT data FROM settings WHERE id = ?", [card]);
  if (!row && card !== 1) return null;
  return clean(row ? JSON.parse(row.data) : {});
}

export async function saveSettings(card, input) {
  await ensure();
  const data = JSON.stringify(clean(input));
  await db().execute("INSERT INTO settings (id, data) VALUES (?, ?) ON DUPLICATE KEY UPDATE data = ?", [card, data, data]);
}

export async function listCards() {
  await ensure();
  const [rows] = await db().query("SELECT id, data FROM settings ORDER BY id");
  if (!rows.some((r) => r.id === 1)) rows.unshift({ id: 1, data: "{}" });
  return rows.map((r) => {
    const s = clean(JSON.parse(r.data));
    return { id: r.id, name: `${s.groom} & ${s.bride}` };
  });
}

export async function createCard() {
  const cards = await listCards();
  const id = Math.max(...cards.map((c) => c.id)) + 1;
  if (id > 99) throw new Error("Đã đạt tối đa số thiệp");
  await db().execute("INSERT INTO settings (id, data) VALUES (?, ?)", [id, JSON.stringify(clean({}))]);
  return id;
}

// Xoá thiệp cùng ảnh, nhạc và danh sách khách của nó. Thiệp 1 không xoá được
export async function deleteCard(card) {
  if (card === 1) return;
  await ensure();
  await db().execute("DELETE FROM rsvp WHERE card = ?", [card]);
  await db().execute("DELETE FROM media WHERE slot LIKE ?", [slotName(card, "").replace("_", "\\_") + "%"]);
  await db().execute("DELETE FROM settings WHERE id = ?", [card]);
  await db().execute("DELETE FROM guests WHERE card = ?", [card]);
}

// Danh sách khách mời để tạo link, chỉ trang quản trị đọc được
export async function getGuests(card) {
  await ensure();
  const [[row]] = await db().execute("SELECT names FROM guests WHERE card = ?", [card]);
  return row?.names ?? "";
}

export async function saveGuests(card, names) {
  await ensure();
  const text = String(names ?? "").slice(0, 15000);
  await db().execute("INSERT INTO guests (card, names) VALUES (?, ?) ON DUPLICATE KEY UPDATE names = ?", [card, text, text]);
}