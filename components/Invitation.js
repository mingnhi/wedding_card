"use client";
import { useEffect, useRef, useState } from "react";

const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

// "2027-01-30T11:00" -> các dòng chữ ngày giờ
function dateInfo(date) {
  const [day, hm] = date.split("T");
  const [y, m, d] = day.split("-");
  const [h, min] = hm.split(":");
  const weekday = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"][new Date(+y, m - 1, +d).getDay()];
  return { dateText: `${d} . ${m} . ${y}`, timeText: `${h} giờ ${min}, ${weekday}, ngày ${d}/${m}/${y}` };
}

function Photo({ src, style }) {
  return (
    <div className="photo" style={style}>
      {src ? <img src={src} alt="Ảnh cưới" /> : "Chưa có ảnh"}
    </div>
  );
}

function Calendar({ date }) {
  const [y, m, d] = date.slice(0, 10).split("-").map(Number);
  const offset = (new Date(y, m - 1, 1).getDay() + 6) % 7;
  const days = new Date(y, m, 0).getDate();
  return (
    <>
      <p className="small" style={{ marginTop: 22 }}>Tháng {m} / {y}</p>
      <div className="cal">
        {["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((t) => <span key={t}><b>{t}</b></span>)}
        {Array.from({ length: offset }, (_, i) => <span key={"e" + i} />)}
        {Array.from({ length: days }, (_, i) => (
          <span key={i} className={i + 1 === d ? "on" : ""}>{i + 1}</span>
        ))}
      </div>
    </>
  );
}

function Countdown({ date }) {
  const [now, setNow] = useState(null); // null khi render ở máy chủ, tránh lệch hydration
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const s = now ? Math.max(0, Math.floor((new Date(date + "+07:00") - now) / 1000)) : 0;
  const parts = [["Ngày", Math.floor(s / 86400)], ["Giờ", Math.floor(s / 3600) % 24], ["Phút", Math.floor(s / 60) % 60], ["Giây", s % 60]];
  return (
    <div className="count">
      {parts.map(([label, v]) => <div key={label}><b>{v}</b>{label}</div>)}
    </div>
  );
}

function Rsvp({ guest }) {
  const [attending, setAttending] = useState(true);
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    setStatus("Đang gửi...");
    try {
      const body = Object.fromEntries(new FormData(form));
      const res = await fetch("/api/rsvp", { method: "POST", body: JSON.stringify({ ...body, attending }) });
      if (!res.ok) throw new Error();
      form.reset();
      setAttending(true);
      setStatus("Cảm ơn bạn! Đã ghi nhận xác nhận.");
    } catch {
      setStatus("Gửi chưa thành công, bạn vui lòng thử lại.");
    }
    setSending(false);
  }

  return (
    <form onSubmit={submit}>
      <label htmlFor="name">Họ và tên</label>
      <input id="name" name="name" required maxLength={80} defaultValue={guest} />
      <label htmlFor="side">Bạn là khách của</label>
      <select id="side" name="side"><option>Nhà trai</option><option>Nhà gái</option></select>
      <label htmlFor="attend">Bạn sẽ tham dự chứ?</label>
      <select id="attend" value={attending ? "1" : "0"} onChange={(e) => setAttending(e.target.value === "1")}>
        <option value="1">Sẽ tham dự</option>
        <option value="0">Rất tiếc, không thể đến</option>
      </select>
      <label htmlFor="qty">Số người đi (tính cả bạn)</label>
      <input id="qty" name="qty" type="number" min={1} max={10} defaultValue={1} disabled={!attending} required />
      <label htmlFor="message">Lời chúc</label>
      <textarea id="message" name="message" rows={3} maxLength={500} />
      <button className="btn" style={{ marginTop: 18 }} disabled={sending}>Gửi xác nhận</button>
      <p role="status" style={{ textAlign: "center", marginTop: 12 }}>{status}</p>
    </form>
  );
}

export default function Invitation({ cfg, media, guest }) {
  const couple = `${cfg.groom}\n& ${cfg.bride}`;
  const { dateText, timeText } = dateInfo(cfg.date);
  const timeline = cfg.timeline.split("\n").map((line) => line.trim()).filter(Boolean)
    .map((line) => [line.split(" ")[0], line.split(" ").slice(1).join(" ")]);
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audio = useRef(null);
  const play = () => audio.current?.play().catch(() => {});
  const q = encodeURIComponent(cfg.mapQuery);

  useEffect(() => {
    document.body.classList.toggle("locked", !opened);
  }, [opened]);

  return (
    <>
      <div id="cover" className={opened ? "open" : ""}>
        <p className="small">Thiệp mời cưới</p>
        <div className="script pre">{couple}</div>
        <p>{dateText}</p>
        <p style={{ marginTop: 28 }}>Trân trọng kính mời</p>
        <p className="serif" style={{ fontSize: 26 }}>{guest || "Quý khách"}</p>
        <button className="btn" onClick={() => { setOpened(true); play(); }}>Mở thiệp</button>
      </div>

      <main>
        <section>
          <p className="small">Save the date</p>
          <div className="script pre">{couple}</div>
          <div className="arch" style={{ margin: "22px 0" }}><Photo src={media["anh-bia"]} /></div>
          <p className="serif" style={{ fontSize: 24 }}>{dateText}</p>
        </section>

        <section className="dark">
          <h2>Lễ Thành Hôn</h2>
          <p>{timeText}</p>
          <p>{cfg.lunarText}</p>
          <Calendar date={cfg.date} />
          <Countdown date={cfg.date} />
        </section>

        <section>
          <h2>Cô Dâu &amp; Chú Rể</h2>
          <div className="pair">
            {[["Chú rể", "chu-re", cfg.groom, cfg.groomParents], ["Cô dâu", "co-dau", cfg.bride, cfg.brideParents]].map(([role, slot, name, parents]) => (
              <div key={slot}>
                <Photo src={media[slot]} />
                <p className="small">{role}</p>
                <p className="serif" style={{ fontSize: 22 }}>{name}</p>
                <p className="pre" style={{ fontSize: 13 }}>{parents}</p>
              </div>
            ))}
          </div>
        </section>

        <section style={{ paddingTop: 0 }}>
          <h2>Lịch Trình Ngày Cưới</h2>
          <ul className="timeline">
            {timeline.map(([t, label], i) => <li key={i}><time>{t}</time>{label}</li>)}
          </ul>
        </section>

        <section>
          <h2>Khoảnh Khắc</h2>
          <div className="grid">
            {[1, 2, 3, 4, 5].map((i) => <Photo key={i} src={media["album-" + i]} />)}
          </div>
        </section>

        <section>
          <h2>Địa Điểm</h2>
          <p className="serif" style={{ fontSize: 22 }}>{cfg.venue}</p>
          <p>{cfg.address}</p>
          <iframe title="Bản đồ địa điểm tổ chức" loading="lazy" src={`https://www.google.com/maps?q=${q}&output=embed`} />
          <a className="btn" target="_blank" rel="noopener" href={`https://www.google.com/maps/dir/?api=1&destination=${q}`}>Chỉ đường bằng Google Maps</a>
        </section>

        <section>
          <h2>Xác Nhận Tham Dự</h2>
          <Rsvp guest={guest} />
        </section>

        <footer>
          <p>Rất hân hạnh được đón tiếp</p>
          <div className="script pre" style={{ color: "var(--cream)" }}>{couple}</div>
        </footer>
      </main>

      {media.nhac && (
        <div id="player">
          <button aria-label="Phát hoặc dừng nhạc" onClick={() => (playing ? audio.current.pause() : play())}>{playing ? "❚❚" : "▶"}</button>
          <span>{fmt(time)}</span>
          <input id="seek" type="range" aria-label="Tiến trình bài hát" min={0} max={duration || 0} value={time}
            onChange={(e) => { audio.current.currentTime = Number(e.target.value); }} />
          <span>{fmt(duration)}</span>
          <audio ref={audio} src={media.nhac} loop preload="auto"
            onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
            onDurationChange={(e) => setDuration(e.currentTarget.duration)}
            onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)} />
        </div>
      )}
    </>
  );
}