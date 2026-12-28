"use client";
import { useState } from "react";
import { COLORS, SLOTS } from "@/lib/config";
import "./admin.css";

const TABS = { dashboard: "Tổng quan", info: "Thông tin", color: "Màu sắc", media: "Ảnh và nhạc" };
const FIELDS = [
  ["groom", "Tên chú rể"], ["bride", "Tên cô dâu"],
  ["groomParents", "Bố mẹ chú rể", "area"], ["brideParents", "Bố mẹ cô dâu", "area"],
  ["date", "Ngày giờ cưới", "datetime-local"], ["lunarText", "Ngày âm lịch"],
  ["venue", "Tên nhà hàng"], ["address", "Địa chỉ"],
  ["mapQuery", "Vị trí trên Google Maps (địa chỉ hoặc toạ độ)"],
  ["timeline", "Lịch trình (mỗi dòng: giờ, dấu cách, nội dung)", "area"],
];

// Chặn nội dung bị Excel hiểu thành công thức
const cell = (v) => {
  let s = String(v ?? "");
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return `"${s.replace(/"/g, '""')}"`;
};

export default function Admin() {
  const [password, setPassword] = useState("");
  const [data, setData] = useState(null);
  const [form, setForm] = useState(null);
  const [tab, setTab] = useState("dashboard");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState({});

  async function api(url, options = {}) {
    const res = await fetch(url, { ...options, headers: { ...options.headers, "x-password": encodeURIComponent(password) } });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(body.error || "Lỗi máy chủ");
    return body;
  }

  // keepForm: tải lại số liệu mà không làm mất phần đang sửa
  async function load(keepForm) {
    try {
      const next = await api("/api/admin", { cache: "no-store" });
      setData(next);
      if (!keepForm) setForm(next.settings);
      setMessage("");
    } catch (e) {
      setMessage(e.message);
    }
  }

  async function save(e) {
    e.preventDefault();
    setMessage("Đang lưu...");
    try {
      await api("/api/admin", { method: "PUT", body: JSON.stringify(form) });
      setMessage("Đã lưu ✓ Tải lại trang thiệp để xem.");
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function remove(row) {
    if (!confirm(`Xoá xác nhận của ${row.name}?`)) return;
    try {
      await api(`/api/admin?id=${row.id}`, { method: "DELETE" });
      await load(true);
    } catch (e) {
      setMessage(e.message);
    }
  }

  async function upload(slot, file) {
    if (!file) return;
    const say = (text) => setStatus((s) => ({ ...s, [slot]: text }));
    say("Đang tải lên...");
    try {
      await api(`/api/upload?slot=${slot}`, { method: "POST", headers: { "content-type": file.type }, body: file });
      say("Đã lưu ✓");
      await load(true);
    } catch (e) {
      say(e.message);
    }
  }

  if (!data) {
    return (
      <div className="admin">
        <form className="card login" onSubmit={(e) => { e.preventDefault(); load(); }}>
          <h2>Đăng nhập quản trị</h2>
          <label htmlFor="pw">Mật khẩu</label>
          <input id="pw" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <button className="primary">Đăng nhập</button>
          <p role="status">{message}</p>
        </form>
      </div>
    );
  }

  const rows = data.rsvps;
  const going = rows.filter((r) => r.attending);
  const people = (list) => list.reduce((sum, r) => sum + r.qty, 0);
  const stats = [
    ["Phản hồi", rows.length],
    ["Tổng khách đi", people(going)],
    ["Khách nhà trai", people(going.filter((r) => r.side === "Nhà trai"))],
    ["Khách nhà gái", people(going.filter((r) => r.side === "Nhà gái"))],
    ["Không tham dự", rows.length - going.length],
  ];

  function exportCsv() {
    const lines = [["Họ tên", "Khách của", "Tham dự", "Số người", "Lời chúc"],
      ...rows.map((r) => [r.name, r.side, r.attending ? "Có" : "Không", r.qty, r.message])];
    const csv = "\ufeff" + lines.map((l) => l.map(cell).join(",")).join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "khach-moi.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  return (
    <div className="admin">
      <header>
        <h2>Quản trị thiệp cưới</h2>
        <a href="/" target="_blank">Xem thiệp ↗</a>
      </header>
      <nav>
        {Object.entries(TABS).map(([key, label]) => (
          <button key={key} type="button" className={tab === key ? "on" : ""} onClick={() => { setTab(key); setMessage(""); }}>{label}</button>
        ))}
      </nav>
      {message && <p role="status" className="notice">{message}</p>}

      {tab === "dashboard" && (
        <>
          <div className="stats">
            {stats.map(([label, value]) => <div className="card" key={label}><b>{value}</b>{label}</div>)}
          </div>
          <div className="card">
            <div className="actions">
              <button type="button" onClick={() => load(true)}>Làm mới</button>
              <button type="button" onClick={exportCsv} disabled={!rows.length}>Tải file Excel (CSV)</button>
            </div>
            <div className="scroll">
              <table>
                <thead><tr><th>Họ tên</th><th>Khách của</th><th>Số người</th><th>Lời chúc</th><th>Thời gian</th><th /></tr></thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.id}>
                      <td>{r.name}</td>
                      <td>{r.side}</td>
                      <td>{r.attending ? r.qty : "Vắng"}</td>
                      <td>{r.message}</td>
                      <td>{new Date(r.created_at).toLocaleString("vi-VN")}</td>
                      <td><button type="button" onClick={() => remove(r)}>Xoá</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {!rows.length && <p>Chưa có khách xác nhận.</p>}
          </div>
        </>
      )}

      {(tab === "info" || tab === "color") && (
        <form className="card" onSubmit={save}>
          {tab === "info" && FIELDS.map(([key, label, type]) => (
            <div key={key}>
              <label htmlFor={key}>{label}</label>
              {type === "area"
                ? <textarea id={key} rows={key === "timeline" ? 6 : 3} value={form[key]} onChange={set(key)} />
                : <input id={key} type={type || "text"} value={form[key]} onChange={set(key)} required={type === "datetime-local"} />}
            </div>
          ))}
          {tab === "color" && (
            <>
              <div className="colors">
                {Object.entries(COLORS).map(([key, label]) => (
                  <div key={key}>
                    <label htmlFor={key}>{label}</label>
                    <input id={key} type="color" value={form[key]} onChange={set(key)} />
                  </div>
                ))}
              </div>
              <div className="preview" style={{ background: form.cream, borderColor: form.gold }}>
                <div style={{ background: form.red, color: form.cream }}>{form.groom} &amp; {form.bride}</div>
                <p style={{ color: form.red2 }}>Xem trước màu thiệp</p>
              </div>
            </>
          )}
          <button className="primary">Lưu thay đổi</button>
        </form>
      )}

      {tab === "media" && (
        <div className="media">
          {Object.entries(SLOTS).map(([slot, label]) => (
            <div className="card" key={slot}>
              <label htmlFor={slot}>{label}</label>
              {data.media[slot] && (slot === "nhac"
                ? <audio controls src={data.media[slot]} />
                : <img src={data.media[slot]} alt={label} />)}
              <input id={slot} type="file" accept={slot === "nhac" ? "audio/mpeg" : "image/jpeg,image/png,image/webp"}
                onChange={(e) => upload(slot, e.target.files[0])} />
              <small role="status">{status[slot]}</small>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}