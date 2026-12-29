"use client";
import { useEffect, useRef, useState } from "react";
import { ALBUM, CEREMONY, COLORS, FONTS, OUTER_COLORS, PARTY, PRESETS, SLOTS, STYLES, TEMPLATES, shortName, youtubeId } from "@/lib/config";
import { background } from "@/lib/patterns";
import "./admin.css";

const text = (key, label, extra) => ({ type: "text", key, label, ...extra });
const area = (key, label, extra) => ({ type: "area", key, label, ...extra });
const toggle = (key, label, hint) => ({ type: "toggle", key, label, hint });
const choice = (key) => ({ type: "choice", key });
const photo = (slot) => ({ type: "upload", slot });
const card = (title, fields) => ({ type: "card", title, fields });

const person = (side, title) => card(title, [
  text(side, "Họ tên đầy đủ", { required: true }),
  text(side + "Short", "Tên ngắn (để trống sẽ tự lấy)", { auto: side }),
  text(side + "Title", "Danh xưng"),
]);
const family = (side, title) => card(title, [
  text(side + "Father", "Họ tên bố"), text(side + "Mother", "Họ tên mẹ"),
  text(side + "Home", "Địa chỉ gia đình"), text(side + "Rank", "Thứ bậc của con"),
]);

const CEREMONY_FIELDS = [area("intro", "Câu dẫn"), text("place", "Tên nơi tổ chức"), text("date", "Ngày", { input: "date" }),
  text("time", "Giờ", { input: "time" }), text("address", "Địa chỉ")];
const PARTY_FIELDS = [text("title", "Tiêu đề tiệc", { hint: "Ví dụ: Tiệc Nhà Trai. Có thể bỏ trống." }), text("date", "Ngày", { input: "date" }),
  text("welcome", "Giờ đón khách", { input: "time" }), text("start", "Giờ khai tiệc", { input: "time" }), text("place", "Tên địa điểm"),
  text("hall", "Sảnh / tầng"), text("address", "Địa chỉ"), text("mapQuery", "Vị trí Google Maps", { hint: "Để trống sẽ dùng tên địa điểm và địa chỉ. Có thể nhập toạ độ." })];

const STEPS = [
  { group: "Cốt lõi", id: "basic", title: "Thông tin cơ bản", missing: (f) => !f.groom || !f.bride,
    fields: [person("groom", "Chú rể"), person("bride", "Cô dâu")] },
  { group: "Cốt lõi", id: "hero", title: "Ảnh mở đầu thiệp", fields: [text("heroText", "Dòng chữ trên ảnh"), photo("anh-bia")] },
  { group: "Cốt lõi", id: "family", title: "Thông tin gia đình",
    fields: [family("groom", "Nhà trai"), family("bride", "Nhà gái"), area("announce", "Lời báo tin")] },
  { group: "Cốt lõi", id: "ceremony", title: "Lễ Thành Hôn", missing: (f) => f.ceremonies.some((c) => !c.date),
    fields: [{ type: "list", key: "ceremonies", name: "Lễ", blank: CEREMONY, fields: CEREMONY_FIELDS }, text("lunarText", "Ngày âm lịch")] },
  { group: "Cốt lõi", id: "party", title: "Tiệc Cưới", missing: (f) => f.parties.some((p) => !p.date),
    fields: [text("closing", "Câu chốt cuối thẻ tiệc"), toggle("showMap", "Hiện khung bản đồ Google Maps", "Tắt thì vẫn còn nút Chỉ đường."),
      { type: "list", key: "parties", name: "Tiệc", blank: PARTY, fields: PARTY_FIELDS }] },
  { group: "Cốt lõi", id: "couple", title: "Ảnh cô dâu chú rể", fields: [photo("chu-re"), photo("co-dau")] },
  { group: "Cốt lõi", id: "album",title: "Album ảnh",
    fields: [toggle("showAlbum", "Hiện album trên thiệp"), choice("album"), { type: "album" }] },
  { group: "Cốt lõi", id: "gift",  title: "Mừng cưới",
    fields: [toggle("showGift", "Mừng cưới (QR chuyển khoản)"), choice("giftMode"),
      card("Chú rể", [photo("qr-chu-re"), area("giftGroom", "Ngân hàng, số tài khoản, tên chủ tài khoản")]),
      card("Cô dâu", [photo("qr-co-dau"), area("giftBride", "Ngân hàng, số tài khoản, tên chủ tài khoản")])]
  },
      
  { group: "Cốt lõi", id: "countdown", title: "Đếm ngược",
    fields: [toggle("showCountdown", "Đếm ngược ngày cưới"), text("countDate", "Ngày đích", { input: "date", hint: "Để trống sẽ lấy theo lễ cưới." }),
      text("countTime", "Giờ đích", { input: "time" }), choice("countStyle")] },
  { group: "Cốt lõi", id: "thanks", title: "Lời cảm ơn", fields: [area("thanks", "Lời cảm ơn cuối thiệp")] },
  { group: "Cốt lõi", id: "music", title: "Nhạc nền", fields: [choice("musicStyle"), choice("ytStart"), text("youtube", "Link YouTube", { hint: "Dán link video rồi bấm Lưu. Thiệp sẽ hiện trình phát YouTube nhỏ. Để trống thì dùng file MP3 bên dưới.", check: (v) => v && !youtubeId(v) && "Link YouTube chưa đúng" }), photo("nhac")] },
  { group: "Mở rộng", id: "timeline", title: "Lịch trình",
    fields: [toggle("showTimeline", "Hiện lịch trình"), area("timeline", "Mỗi dòng: giờ, dấu cách, nội dung", { rows: 6 }), choice("timelineStyle")] },
  { group: "Mở rộng", id: "rsvp", title: "Xác nhận tham dự", fields: [toggle("showRsvp", "Hiện form xác nhận")] },
  { group: "Cài đặt", id: "look", title: "Giao diện", fields: [choice("cover"), photo("bia-mo"), choice("hero"), choice("bg"), choice("frame"), choice("divider"), choice("calStyle"), toggle("petals", "Hiệu ứng cánh hoa rơi"), photo("dia-diem")] },
  { group: "Cài đặt", id: "dress", title: "Trang phục", fields: [toggle("showDress", "Hiện phần trang phục"), area("dressNote", "Lời nhắn"), { type: "dress" }] },
  { group: "Cài đặt", id: "outer", title: "Nền bên ngoài", fields: [{ type: "outer" }] },
  { group: "Cài đặt", id: "font", title: "Kiểu chữ", fields: [choice("fontName"), choice("fontTitle"), choice("fontBody")] },
  { group: "Cài đặt", id: "color", title: "Màu sắc", fields: [{ type: "colors" }] },
];

const MENU = [{ id: "dashboard", title: "Tổng quan", group: "" },
  { id: "templates", title: "Mẫu thiệp", group: "", fields: [{ type: "templates" }] },
  ...STEPS.slice(0, 13), { id: "guests", title: "Link mời khách", group: "Mở rộng" }, ...STEPS.slice(13)];

// Chặn nội dung bị Excel hiểu thành công thức
const cell = (v) => {
  let s = String(v ?? "");
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return `"${s.replace(/"/g, '""')}"`;
};

function Dashboard({ rows, onRefresh, onRemove }) {
  const going = rows.filter((r) => r.attending);
  const people = (list) => list.reduce((sum, r) => sum + r.qty, 0);
  const stats = [["Phản hồi", rows.length], ["Tổng khách đi", people(going)],
    ["Khách nhà trai", people(going.filter((r) => r.side === "Nhà trai"))],
    ["Khách nhà gái", people(going.filter((r) => r.side === "Nhà gái"))], ["Không tham dự", rows.length - going.length]];

  function exportCsv() {
    const lines = [["Họ tên", "Khách của", "Tham dự", "Số người", "Lời chúc"],
      ...rows.map((r) => [r.name, r.side, r.attending ? "Có" : "Không", r.qty, r.message])];
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\ufeff" + lines.map((l) => l.map(cell).join(",")).join("\r\n")], { type: "text/csv" }));
    a.download = "khach-moi.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  return (
    <>
      <div className="stats">{stats.map(([label, v]) => <div className="card" key={label}><b>{v}</b>{label}</div>)}</div>
      <div className="card">
        <div className="actions">
          <button type="button" onClick={onRefresh}>Làm mới</button>
          <button type="button" onClick={exportCsv} disabled={!rows.length}>Tải file CSV</button>
        </div>
        <div className="scroll">
          <table>
            <thead><tr><th>Họ tên</th><th>Khách của</th><th>Số người</th><th>Lời chúc</th><th>Thời gian</th><th /></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td>{r.name}</td><td>{r.side}</td><td>{r.attending ? r.qty : "Vắng"}</td><td>{r.message}</td>
                  <td>{new Date(r.created_at).toLocaleString("vi-VN")}</td>
                  <td><button type="button" onClick={() => onRemove(r)}>Xoá</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!rows.length && <p>Chưa có khách xác nhận.</p>}
      </div>
    </>
  );
}

function GuestLinks({ card, initial, onSave }) {
  const [names, setNames] = useState(initial);
  const [copied, setCopied] = useState("");
  const [state, setState] = useState("");
  const saved = useRef(initial);
  const latest = useRef(initial);
  const list = names.split("\n").map((n) => n.trim()).filter(Boolean);
  const link = (name) => `${window.location.origin}/?${card > 1 ? `c=${card}&` : ""}to=${encodeURIComponent(name)}`;

  async function persist() {
    const value = latest.current;
    if (value === saved.current) return;
    setState("Đang lưu...");
    try {
      await onSave(value);
      saved.current = value;
      setState("✓ Đã lưu danh sách");
    } catch (e) {
      setState(`Chưa lưu được: ${e.message}`);
    }
  }

  // Tự lưu sau khi ngừng gõ, và lưu nốt khi chuyển sang mục khác
  useEffect(() => {
    latest.current = names;
    const t = setTimeout(persist, 800);
    return () => clearTimeout(t);
  }, [names]);
  useEffect(() => () => { persist(); }, []);

  async function copy(name) {
    try {
      await navigator.clipboard.writeText(link(name));
      setCopied(name);
    } catch {
      window.prompt("Chép link này:", link(name));
    }
  }

  return (
    <div className="card">
      <label htmlFor="names">Tên khách mời (mỗi dòng một người)</label>
      <textarea id="names" rows={8} maxLength={15000} value={names} onChange={(e) => setNames(e.target.value)} onBlur={persist} placeholder={"Anh Nam\nGia đình cô Lan"} />
      <small role="status">{state || "Danh sách được tự động lưu."}</small>
      <small>Tên sẽ hiện ở bìa, đầu thiệp và form xác nhận. Link dùng địa chỉ bạn đang mở, nên hãy tạo link trên web đã đưa lên mạng.</small>
      {list.map((name, i) => (
        <div className="linkrow" key={i}>
          <span><b>{name}</b><br />{link(name)}</span>
          <button type="button" onClick={() => copy(name)}>{copied === name ? "Đã chép ✓" : "Chép link"}</button>
        </div>
      ))}
    </div>
  );
}

export default function Admin() {
  const [password, setPassword] = useState("");
  const [data, setData] = useState(null);
  const [form, setForm] = useState(null);
  const [current, setCurrent] = useState("dashboard");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState({});
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e) => { e.preventDefault(); e.returnValue = ""; };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  async function api(url, options = {}) {
    const res = await fetch(url, { ...options, headers: { ...options.headers, "x-password": encodeURIComponent(password) } });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(body.error || "Lỗi máy chủ");
    return body;
  }

  // keepForm: tải lại số liệu mà không làm mất phần đang sửa
  async function load(keepForm, id = data?.card ?? 1) {
    try {
      const next = await api(`/api/admin?c=${id}`, { cache: "no-store" });
      setData(next);
      if (!keepForm) setForm(next.settings);
      setMessage("");
    } catch (e) {
      setMessage(e.message);
    }
  }

  const change = (patch) => { setForm((f) => ({ ...f, ...patch })); setDirty(true); };

  async function save() {
    setMessage("Đang lưu...");
    try {
      await api(`/api/admin?c=${data.card}`, { method: "PUT", body: JSON.stringify(form) });
      setDirty(false);
      await load(true);
      setMessage(`✓ Đã lưu ${new Date().toLocaleTimeString("vi-VN")}`);
    } catch (e) {
      setMessage(e.message);
    }
  }

  async function removeRow(row) {
    if (!confirm(`Xoá xác nhận của ${row.name}?`)) return;
    try {
      await api(`/api/admin?id=${row.id}`, { method: "DELETE" });
      await load(true);
    } catch (e) {
      setMessage(e.message);
    }
  }

  const say = (slot, t) => setStatus((s) => ({ ...s, [slot]: t }));

  async function upload(slot, file) {
    if (!file) return;
    say(slot, "Đang tải lên...");
    try {
      await api(`/api/upload?slot=${slot}&c=${data.card}`, { method: "POST", headers: { "content-type": file.type }, body: file });
      say(slot, "Đã lưu ✓");
      await load(true);
    } catch (e) {
      say(slot, e.message);
    }
  }

  async function removeMedia(slot) {
    if (!confirm(`Xoá ${SLOTS[slot]}?`)) return;
    try {
      await api(`/api/admin?slot=${slot}&c=${data.card}`, { method: "DELETE" });
      say(slot, "");
      await load(true);
    } catch (e) {
      say(slot, e.message);
    }
  }

  // Nhiều ảnh album: xếp vào các ô còn trống
  async function uploadMany(files) {
    const empty = ALBUM.filter((slot) => !data.media[slot]);
    for (const [i, file] of [...files].slice(0, empty.length).entries()) await upload(empty[i], file);
    say("album", files.length > empty.length ? `Album chỉ còn ${empty.length} chỗ trống` : "");
  }

  async function openCard(id) {
    setDirty(false);
    setStatus({});
    await load(false, id);
  }
  const canLeave = () => !dirty || confirm("Thay đổi chưa lưu sẽ mất. Tiếp tục?");

  async function addCard() {
    if (!canLeave()) return;
    try {
      const { id } = await api("/api/admin", { method: "POST" });
      await openCard(id);
      setCurrent("basic");
    } catch (e) {
      setMessage(e.message);
    }
  }

  async function removeCard() {
    if (!confirm("Xoá thiệp này cùng toàn bộ ảnh, nhạc và danh sách khách của nó? Không khôi phục được.")) return;
    try {
      await api(`/api/admin?card=${data.card}`, { method: "DELETE" });
      await openCard(1);
    } catch (e) {
      setMessage(e.message);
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

  const uploader = (slot) => (
    <div className="upload" key={slot}>
      <label htmlFor={slot}>{SLOTS[slot]}</label>
      {data.media[slot] && (slot === "nhac" ? <audio controls src={data.media[slot]} /> : <img src={data.media[slot]} alt={SLOTS[slot]} />)}
      <input id={slot} type="file" accept={slot === "nhac" ? "audio/mpeg" : "image/jpeg,image/png,image/webp"}
        onChange={(e) => { upload(slot, e.target.files[0]); e.target.value = ""; }} />
      {data.media[slot] && <button type="button" className="danger" onClick={() => removeMedia(slot)}>Xoá</button>}
      <small role="status">{status[slot]}</small>
    </div>
  );

  // values/update cho phép dùng chung cho form chính và từng mục trong danh sách
  function field(f, values, update, prefix = "") {
    const id = prefix + f.key;
    if (f.type === "card") {
      return <div className="card" key={f.title}><h3>{f.title}</h3>{f.fields.map((x) => field(x, values, update, prefix))}</div>;
    }
    if (f.type === "upload") return uploader(f.slot);
    if (f.type === "templates") {
      return (
        <div key="templates">
          <p>Chọn một mẫu rồi bấm <b>Lưu</b>, sau đó bấm Xem trước. Mẫu chỉ đổi giao diện, không đổi thông tin và ảnh của bạn.</p>
          <div className="templates">
            {Object.entries(TEMPLATES).map(([id, { label, ...look }]) => {
              const on = Object.entries(look).every(([k, v]) => values[k] === v);
              return (
                <button type="button" key={id} aria-pressed={on} onClick={() => update(look)}>
                  <span style={{ background: look.cream, borderColor: look.gold, color: look.red, fontFamily: `'${FONTS.fontName[look.fontName]}'` }}>
                    <i style={{ background: look.red }} />Minh &amp; Anh<i style={{ background: look.gold }} />
                  </span>
                  {on ? "✓ " : ""}{label}
                </button>
              );
            })}
          </div>
        </div>
      );
    }
    if (f.type === "dress") {
      return (
        <div key="dress" className="colors">
          {[1, 2, 3, 4, 5].map((n) => (
            <div key={n}><label htmlFor={"dress" + n}>Màu {n}</label><input id={"dress" + n} type="color" value={values["dress" + n]} onChange={(e) => update({ ["dress" + n]: e.target.value })} /></div>
          ))}
        </div>
      );
    }
    if (f.type === "outer") {
      const image = data.media["nen-ngoai"];
      return (
        <div key="outer">
          <p>Đây là vùng xung quanh khung thiệp, thấy rõ nhất trên máy tính. Khung thiệp không bị ảnh hưởng.</p>
          <div className="outerpreview" style={{ background: image ? `url("${image}") center/cover` : values.outer }}>
            <div style={{ background: values.cream, color: values.ink }}>Khung thiệp</div>
          </div>
          <div className="card">
            <h3>Cách 1: Chọn màu</h3>
            <div className="swatches">
              {OUTER_COLORS.map((color) => (
                <button type="button" key={color} aria-label={`Màu ${color}`} aria-pressed={values.outer === color}
                  style={{ background: color }} onClick={() => update({ outer: color })} />
              ))}
            </div>
            <label htmlFor="outer-color">Hoặc tự pha màu</label>
            <input id="outer-color" type="color" value={values.outer} onChange={(e) => update({ outer: e.target.value })} />
            <small>Chọn màu xong bấm Lưu.{image ? " Đang có ảnh nền nên màu chưa hiện, hãy xoá ảnh để dùng màu." : ""}</small>
          </div>
          <div className="card">
            <h3>Cách 2: Tải ảnh lên</h3>
            {uploader("nen-ngoai")}
            <small>Ảnh được lưu ngay khi chọn (JPG, PNG, WebP, tối đa 10 MB). Nên dùng ảnh ngang.</small>
          </div>
        </div>
      );
    }
    if (f.type === "toggle") {
      return (
        <label className="toggle" key={id}>
          <span><b>{f.label}</b><small>{f.hint}</small></span>
          <input type="checkbox" role="switch" checked={values[f.key]} onChange={(e) => update({ [f.key]: e.target.checked })} />
        </label>
      );
    }
    if (f.type === "choice") {
      const group = STYLES[f.key];
      return (
        <fieldset key={id}>
          <legend>{group.label}</legend>
          <div className="choices">
            {Object.entries(group.options).map(([v, name]) => (
              <button type="button" key={v} aria-pressed={values[f.key] === v} className={values[f.key] === v ? "on" : ""} onClick={() => update({ [f.key]: v })}>
                {f.key === "bg" && <i className="swatch" style={background(v, values.gold, values.cream, data.media.nen)} />}
                {f.key === "frame" && <i className={`shape ${v}`} />}
                {f.key in FONTS ? <span style={{ fontFamily: `'${name}'`, fontSize: 24 }}>Minh Anh</span> : null}
                {name}
              </button>
            ))}
          </div>
          {f.key === "bg" && values.bg === "anh" && uploader("nen")}
        </fieldset>
      );
    }
    if (f.type === "album") {
      return (
        <div key="album-photos">
          <label htmlFor="many">Thêm nhiều ảnh một lúc (tối đa 10 ảnh)</label>
          <input id="many" type="file" multiple accept="image/jpeg,image/png,image/webp" onChange={(e) => { uploadMany(e.target.files); e.target.value = ""; }} />
          <small role="status">{status.album}</small>
          <div className="media">{ALBUM.map(uploader)}</div>
        </div>
      );
    }
    if (f.type === "colors") {
      return (
        <div key="colors">
          <div className="choices">
            {Object.entries(PRESETS).map(([name, colors]) => (
              <button type="button" key={name} onClick={() => update(colors)}><i className="dot" style={{ background: colors.red }} />{name}</button>
            ))}
          </div>
          <div className="colors">
            {Object.entries(COLORS).map(([key, label]) => (
              <div key={key}><label htmlFor={key}>{label}</label><input id={key} type="color" value={values[key]} onChange={(e) => update({ [key]: e.target.value })} /></div>
            ))}
          </div>
          <div className="preview" style={{ background: values.cream, borderColor: values.gold }}>
            <div style={{ background: values.red, color: values.cream }}>Xem trước màu thiệp</div>
            <p style={{ color: values.name, fontSize: 28, fontFamily: `'${FONTS.fontName[values.fontName]}'` }}>Quốc Huy &amp; Minh Anh</p>
            <p style={{ color: values.ink }}>Trân trọng kính mời</p>
          </div>
        </div>
      );
    }
    if (f.type === "list") {
      const list = values[f.key];
      const set = (next) => update({ [f.key]: next });
      return (
        <div key={f.key}>
          {list.map((item, i) => (
            <div className="card" key={i}>
              <div className="cardhead">
                <h3>{f.name} {i + 1}</h3>
                <button type="button" className="danger" onClick={() => confirm(`Xoá ${f.name} ${i + 1}?`) && set(list.filter((_, j) => j !== i))}>Xoá</button>
              </div>
              {f.fields.map((x) => field(x, item, (patch) => set(list.map((it, j) => (j === i ? { ...it, ...patch } : it))), `${f.key}-${i}-`))}
            </div>
          ))}
          {list.length < 5 && <button type="button" className="add" onClick={() => set([...list, f.blank])}>+ Thêm {f.name.toLowerCase()}</button>}
        </div>
      );
    }
    return (
      <div key={id}>
        <label htmlFor={id}>{f.label}{f.required && " *"}</label>
        {f.type === "area"
          ? <textarea id={id} rows={f.rows || 3} value={values[f.key]} onChange={(e) => update({ [f.key]: e.target.value })} />
          : <input id={id} type={f.input || "text"} value={values[f.key]} placeholder={f.auto && shortName(values[f.auto], "")} onChange={(e) => update({ [f.key]: e.target.value })} />}
        {f.check?.(values[f.key]) && <small className="warn">{f.check(values[f.key])}</small>}
        {f.hint && <small>{f.hint}</small>}
      </div>
    );
  }

  const index = MENU.findIndex((m) => m.id === current);
  const step = MENU[index];
  const go = (id) => { setCurrent(id); window.scrollTo(0, 0); };

  return (
    <div className="admin shell">
      <header>
        <b>囍 Quản trị thiệp cưới</b>
        <select aria-label="Chọn thiệp" value={data.card} onChange={(e) => canLeave() && openCard(Number(e.target.value))}>
          {data.cards.map((c) => <option key={c.id} value={c.id}>Thiệp {c.id}: {c.name}</option>)}
        </select>
        <button type="button" onClick={addCard}>+ Thiệp mới</button>
        {data.card > 1 && <button type="button" className="danger" onClick={removeCard}>Xoá thiệp</button>}
        <span role="status">{message || (dirty ? "Có thay đổi chưa lưu" : "")}</span>
        <a href={`/?c=${data.card}&to=Quý khách`} target="_blank">Xem trước</a>
        <button type="button" className="primary" onClick={save}>Lưu</button>
      </header>
      <aside>
        {MENU.map((m, i) => (
          <div key={m.id}>
            {m.group && m.group !== MENU[i - 1]?.group && <p className="group">{m.group}</p>}
            <button type="button" className={current === m.id ? "on" : ""} onClick={() => go(m.id)}>
              <span>{m.icon}</span>{m.title}{m.missing?.(form) && <em>!</em>}
            </button>
          </div>
        ))}
      </aside>
      <section className="content">
        <p className="stepno">Bước {index + 1}/{MENU.length}</p>
        <h2>{step.icon} {step.title}</h2>
        {current === "dashboard" && <Dashboard rows={data.rsvps} onRefresh={() => load(true)} onRemove={removeRow} />}
        {current === "guests" && <GuestLinks key={data.card} card={data.card} initial={data.guests ?? ""} onSave={async (guests) => {
          await api(`/api/admin?c=${data.card}`, { method: "PATCH", body: JSON.stringify({ guests }) });
          setData((d) => (d.card === data.card ? { ...d, guests } : d));
        }} />}
        {step.fields?.map((f) => field(f, form, change))}
        <div className="pager">
          <button type="button" disabled={index === 0} onClick={() => go(MENU[index - 1].id)}>← Bước trước</button>
          <button type="button" className="primary" disabled={index === MENU.length - 1} onClick={() => go(MENU[index + 1].id)}>Bước tiếp →</button>
        </div>
      </section>
    </div>
  );
}