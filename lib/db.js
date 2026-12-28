import mysql from "mysql2/promise";
import { clean } from "./config";

// Tạo pool mới mỗi khi DATABASE_URL thay đổi
export const db = () => {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("Chưa có DATABASE_URL trong .env");
  if (globalThis.dbUrl !== url) {
    globalThis.dbPool = mysql.createPool({
      uri: url,
      connectionLimit: 5,
      // Chỉ bật khi MySQL chạy trên chính máy này
      allowPublicKeyRetrieval: ["localhost", "127.0.0.1"].includes(new URL(url).hostname),
    });
    globalThis.dbUrl = url;
  }
  return globalThis.dbPool;
};

// Trả về { "anh-bia": url, ... } cho những file đã tải lên
export async function getMedia() {
  const [rows] = await db().query("SELECT slot, UNIX_TIMESTAMP(updated_at) AS v FROM media");
  return Object.fromEntries(rows.map((r) => [r.slot, `/api/media/${r.slot}?v=${r.v}`]));
}

// Bảng settings tự được tạo ở lần dùng đầu tiên
const ensureSettings = () =>
  db().query("CREATE TABLE IF NOT EXISTS settings (id TINYINT PRIMARY KEY, data TEXT NOT NULL) CHARACTER SET utf8mb4");

export async function getSettings() {
  await ensureSettings();
  const [[row]] = await db().query("SELECT data FROM settings WHERE id = 1");
  return clean(row ? JSON.parse(row.data) : {});
}

export async function saveSettings(input) {
  await ensureSettings();
  const data = JSON.stringify(clean(input));
  await db().execute("INSERT INTO settings (id, data) VALUES (1, ?) ON DUPLICATE KEY UPDATE data = ?", [data, data]);
}