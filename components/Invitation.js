"use client";
import { useEffect, useRef, useState } from "react";
import { ALBUM, shortName, youtubeId } from "@/lib/config";
import { background } from "@/lib/patterns";

const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

const WEEKDAYS = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];

function dateInfo(date) {
  if (!date) return { dateText: "", longText: "" };
  const [y, m, d] = date.split("-");
  return { dateText: `${d} . ${m} . ${y}`, longText: `${WEEKDAYS[new Date(+y, m - 1, +d).getDay()]}, ngày ${d}/${m}/${y}` };
}

function Photo({ src }) {
  return (
    <div className="frame">
      <div className="photo">{src ? <img src={src} alt="Ảnh cưới" /> : "Chưa có ảnh"}</div>
    </div>
  );
}

function Carousel({ photos }) {
  const [index, setIndex] = useState(0);
  const startX = useRef(0);
  const n = photos.length;
  const go = (step) => setIndex((i) => (i + step + n) % n);
  return (
    <div>
      <div className="carousel"
        onTouchStart={(e) => { startX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - startX.current; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); }}>
        {photos.map((src, i) => {
          let o = (i - index + n) % n;
          if (o > n / 2) o -= n;
          const far = Math.abs(o);
          return (
            <div key={i} className="slide" style={{
              transform: `translateX(${o * 48}%) scale(${1 - far * 0.18}) rotateY(${o * -22}deg)`,
              zIndex: 5 - far, opacity: far > 2 ? 0 : 1 - far * 0.25,
            }}>
              <Photo src={src} />
            </div>
          );
        })}
      </div>
      <div className="arrows">
        <button type="button" aria-label="Ảnh trước" onClick={() => go(-1)}>‹</button>
        <span>{index + 1} / {n}</span>
        <button type="button" aria-label="Ảnh sau" onClick={() => go(1)}>›</button>
      </div>
    </div>
  );
}

function Album({ layout, media }) {
  const [all, setAll] = useState(false);
  const uploaded = ALBUM.map((slot) => media[slot]).filter(Boolean);
  const photos = uploaded.length ? uploaded : [undefined, undefined, undefined, undefined];
  if (layout === "carousel") return <Carousel photos={photos} />;
  const shown = layout === "grid4" && !all ? photos.slice(0, 4) : photos;
  return (
    <>
      <div className={`album ${layout}`}>{shown.map((src, i) => <Photo key={i} src={src} />)}</div>
      {shown.length < photos.length && (
        <button type="button" className="btn" style={{ marginTop: 14 }} onClick={() => setAll(true)}>Xem thêm {photos.length - shown.length} ảnh</button>
      )}
    </>
  );
}

function GiftCard({ role, name, info, qr }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(info);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }
  return (
    <div className="gift">
      <b>{role}: {name}</b>
      {qr && <><img src={qr} alt={`Mã QR của ${name}`} /><a href={qr} download={`qr-${role}`}>Lưu QR</a></>}
      <p className="pre">{info}</p>
      {info && <button type="button" className="copy" onClick={copy}>{copied ? "Đã sao chép ✓" : "Sao chép"}</button>}
    </div>
  );
}

function Gift({ cfg, media }) {
  const [open, setOpen] = useState(false);
  const people = [[cfg.groomTitle, cfg.groom, cfg.giftGroom, media["qr-chu-re"]], [cfg.brideTitle, cfg.bride, cfg.giftBride, media["qr-co-dau"]]]
    .filter(([, , info, qr]) => info || qr);
  if (!cfg.showGift || !people.length) return null;
  const cards = people.map(([role, name, info, qr], i) => <GiftCard key={i} role={role} name={name} info={info} qr={qr} />);
  return (
    <section>
      <h2>Hộp Quà Mừng</h2>
      {cfg.giftMode === "inline" ? cards : (
        <button type="button" className="giftbox" onClick={() => setOpen(true)}>
          <span aria-hidden="true">🎁</span>Nhấn để mở
        </button>
      )}
      {open && (
        <div className="modal" onClick={() => setOpen(false)}>
          <div role="dialog" aria-label="Hộp quà mừng" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="close" aria-label="Đóng" onClick={() => setOpen(false)}>×</button>
            {cards}
          </div>
        </div>
      )}
    </section>
  );
}

function Place({ query, showMap }) {
  if (!query) return null;
  const q = encodeURIComponent(query);
  return (
    <>
      {showMap && <iframe title={`Bản đồ: ${query}`} loading="lazy" src={`https://www.google.com/maps?q=${q}&output=embed`} />}
      <a className="btn" style={{ marginTop: showMap ? 0 : 16 }} target="_blank" rel="noopener" href={`https://www.google.com/maps/dir/?api=1&destination=${q}`}>Chỉ đường</a>
    </>
  );
}

function Cover({ cfg, guest, couple, dateText, opened, onOpen }) {
  const envelope = cfg.cover === "envelope";
  return (
    <div id="cover" className={`cover-${cfg.cover}${opened ? " open" : ""}`}>
      <div className="card">
        {cfg.cover === "songhy" && <><span className="hy a" aria-hidden="true">囍</span><span className="hy b" aria-hidden="true">囍</span></>}
        <p className="small">Thiệp mời cưới</p>
        <div className="script pre">{couple}</div>
        <p>{dateText}</p>
        {envelope && (
          <div className="envelope">
            <button type="button" className="seal" aria-label="Chạm dấu sáp để mở" onClick={onOpen}>♡</button>
          </div>
        )}
        <p style={{ marginTop: envelope ? 12 : 28 }}>Trân trọng kính mời</p>
        <p className="serif" style={{ fontSize: 26 }}>{guest || "Quý khách"}</p>
        <button type="button" className="btn" onClick={onOpen}>Mở thiệp</button>
      </div>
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

function Countdown({ target, style }) {
  const [now, setNow] = useState(null); // null khi render ở máy chủ, tránh lệch hydration
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const s = now ? Math.max(0, Math.floor((new Date(target + "+07:00") - now) / 1000)) : 0;
  const parts = [["Ngày", Math.floor(s / 86400)], ["Giờ", Math.floor(s / 3600) % 24], ["Phút", Math.floor(s / 60) % 60], ["Giây", s % 60]];
  return (
    <>
      <p className="dday">{now ? `D${style === "dash" ? "-" : ""}${parts[0][1]}` : ""}</p>
      <div className="count">
        {parts.map(([label, v]) => <div key={label}><b>{v}</b>{label}</div>)}
      </div>
    </>
  );
}

function Rsvp({ guest, card }) {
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
      const res = await fetch("/api/rsvp", { method: "POST", body: JSON.stringify({ ...body, attending, card }) });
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

// Trình phát chính thức của YouTube: phải hiển thị, khách có thể tắt
function YouTube({ id }) {
  const [on, setOn] = useState(true);
  if (!on) return <button type="button" className="ytopen" onClick={() => setOn(true)}>♫ Bật nhạc</button>;
  return (
    <div className="ytplayer">
      <button type="button" onClick={() => setOn(false)}>Tắt nhạc ×</button>
      <iframe title="Nhạc nền" width="200" height="200" allow="autoplay; encrypted-media" referrerPolicy="strict-origin-when-cross-origin"
        src={`https://www.youtube.com/embed/${id}?autoplay=1&loop=1&playlist=${id}&playsinline=1`} />
    </div>
  );
}

export default function Invitation({ card, cfg, media, guest }) {
  const groom = shortName(cfg.groom, cfg.groomShort);
  const bride = shortName(cfg.bride, cfg.brideShort);
  const couple = `${groom}\n& ${bride}`;
  const main = cfg.ceremonies.find((c) => c.date) ?? cfg.parties.find((p) => p.date);
  const date = main?.date ?? "2027-01-30";
  const { dateText } = dateInfo(date);
  const target = `${cfg.countDate || date}T${cfg.countTime || main?.time || main?.start || "00:00"}`;
  const invitee = guest || "Quý khách";
  const timeline = cfg.timeline.split("\n").map((line) => line.trim()).filter(Boolean)
    .map((line) => [line.split(" ")[0], line.split(" ").slice(1).join(" ")]);
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audio = useRef(null);
  const yt = youtubeId(cfg.youtube);
  const play = () => audio.current?.play().catch(() => {});

  useEffect(() => {
    document.body.classList.toggle("locked", !opened);
  }, [opened]);

  return (
    <>
      <Cover cfg={cfg} guest={guest} couple={couple} dateText={dateText} opened={opened}
        onOpen={() => { setOpened(true); play(); }} />

      <main className={`frame-${cfg.frame}`} style={background(cfg.bg, cfg.gold, cfg.cream, media.nen)}>
        <section>
          <p className="small">{cfg.heroText}</p>
          <div className="script pre">{couple}</div>
          <div className="hero"><Photo src={media["anh-bia"]} /></div>
          <p className="serif" style={{ fontSize: 24 }}>{dateText}</p>
          <div className="invitee">
            <p className="small">Trân trọng kính mời</p>
            <p className="script">{invitee}</p>
          </div>
        </section>

        <section className="dark"><h2>Thông Tin Lễ Cưới</h2></section>
        <section>
          <div className="pair family">
            {[["Nhà trai", cfg.groomFather, cfg.groomMother, cfg.groomHome], ["Nhà gái", cfg.brideFather, cfg.brideMother, cfg.brideHome]].map(([side, father, mother, home]) => (
              <div key={side}>
                <p className="small">{side}</p>
                {father && <p>Ông <b>{father}</b></p>}
                {mother && <p>Bà <b>{mother}</b></p>}
                <p>{home}</p>
              </div>
            ))}
          </div>
          <p className="announce pre">{cfg.announce}</p>
          <p className="full">{cfg.groom}</p>
          <p className="small">{cfg.groomRank}</p>
          <p className="full">&amp;</p>
          <p className="full">{cfg.bride}</p>
          <p className="small">{cfg.brideRank}</p>
          <div className="pair" style={{ marginTop: 28 }}>
            {[[cfg.groomTitle, "chu-re", groom], [cfg.brideTitle, "co-dau", bride]].map(([role, slot, name]) => (
              <div key={slot}>
                <Photo src={media[slot]} />
                <p className="small">{role}</p>
                <p className="serif" style={{ fontSize: 22 }}>{name}</p>
              </div>
            ))}
          </div>
        </section>

        {cfg.ceremonies.length > 0 && (
          <section className="dark">
            {cfg.ceremonies.map((c, i) => (
              <div key={i} className="event">
                <p className="pre">{c.intro}</p>
                <h2>{c.place}</h2>
                {c.address && <p>{c.address}</p>}
                <p className="big">{c.time}</p>
                <p>{dateInfo(c.date).longText}</p>
              </div>
            ))}
            <p>{cfg.lunarText}</p>
            <Calendar date={date} />
          </section>
        )}

        {cfg.parties.map((p, i) => (
          <section key={i}>
            <h2>{p.title || "Tiệc Cưới"}</h2>
            <p>Được tổ chức vào</p>
            <p className="big">{p.start}</p>
            <p>{dateInfo(p.date).longText}</p>
            {p.welcome && <p>Đón khách: {p.welcome}{p.start && ` · Khai tiệc: ${p.start}`}</p>}
            <p className="serif" style={{ fontSize: 22, marginTop: 16 }}>{p.place}</p>
            {p.hall && <p>{p.hall}</p>}
            <p>{p.address}</p>
            <Place query={p.mapQuery || [p.place, p.address].filter(Boolean).join(", ")} showMap={cfg.showMap} />
            <p className="serif" style={{ marginTop: 18 }}>{cfg.closing}</p>
          </section>
        ))}

        {cfg.showCountdown && (
          <section className="dark">
            <h2>Đếm Ngược</h2>
            <Countdown target={target} style={cfg.countStyle} />
          </section>
        )}

        {cfg.showTimeline && timeline.length > 0 && (
          <section>
            <h2>Lịch Trình Ngày Cưới</h2>
            <ul className="timeline">
              {timeline.map(([t, label], i) => <li key={i}><time>{t}</time>{label}</li>)}
            </ul>
          </section>
        )}

        {cfg.showAlbum && (
          <section>
            <h2>Album Ảnh</h2>
            <Album layout={cfg.album} media={media} />
          </section>
        )}

        {cfg.showRsvp && (
          <section>
            <h2>Xác Nhận Tham Dự</h2>
            <p>Kính mời</p>
            <p className="script">{invitee}</p>
            <p>xác nhận để gia đình được đón tiếp chu đáo</p>
            <Rsvp guest={guest} card={card} />
          </section>
        )}

        <Gift cfg={cfg} media={media} />

        <footer>
          <p className="pre">{cfg.thanks}</p>
          <div className="script pre" style={{ color: "var(--cream)" }}>{couple}</div>
        </footer>
      </main>

      {yt && opened && <YouTube id={yt} />}

      {!yt && media.nhac && (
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
