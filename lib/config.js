export const CEREMONY = { intro: "Lễ Thành Hôn được tổ chức tại", place: "Tư Gia", date: "2027-01-30", time: "09:00", address: "" };
export const PARTY = { title: "", date: "2027-01-30", welcome: "10:30", start: "11:00", place: "Trung tâm tiệc cưới ABC", hall: "", address: "Ea Kar, Đắk Lắk", mapQuery: "" };
export const LISTS = { ceremonies: CEREMONY, parties: PARTY };

// Giá trị mặc định. Sau khi lưu ở trang /admin, dữ liệu trong MySQL sẽ được dùng.
export const DEFAULTS = {
  groom: "Nguyễn Quốc Huy", groomShort: "", groomTitle: "Chú rể",
  bride: "Lê Minh Anh", brideShort: "", brideTitle: "Cô dâu",
  heroText: "Save the date",
  groomFather: "Nguyễn Văn A", groomMother: "Trần Thị B", groomHome: "", groomRank: "Trưởng nam",
  brideFather: "Lê Văn C", brideMother: "Phạm Thị D", brideHome: "", brideRank: "Út nữ",
  announce: "Trân trọng báo tin\nLễ thành hôn của con chúng tôi",
  ceremonies: [CEREMONY],
  lunarText: "",
  parties: [PARTY],
  closing: "Rất hân hạnh được đón tiếp", showMap: true,
  showAlbum: true, album: "mosaic",
  showGift: true, giftMode: "button", giftGroom: "", giftBride: "",
  showCountdown: true, countDate: "", countTime: "", countStyle: "dash",
  thanks: "Sự hiện diện của quý khách là niềm vinh hạnh của gia đình chúng tôi!",
  showTimeline: true,
  timeline: "09:00 Lễ gia tiên\n10:30 Đón khách\n11:00 Khai tiệc\n13:00 Chụp ảnh lưu niệm",
  showRsvp: true,
  youtube: "",
  cover: "classic", bg: "plain", frame: "arch",
  red: "#7a1220", red2: "#5a0b16", cream: "#fbf6ef", gold: "#c9a46a",
};

export const COLORS = { red: "Màu chính", red2: "Màu đậm", cream: "Màu nền", gold: "Màu viền" };

export const STYLES = {
  cover: { label: "Kiểu bìa", options: { classic: "Cổ điển", songhy: "Song hỷ", envelope: "Phong bì dấu sáp" } },
  bg: { label: "Phông nền", options: { plain: "Trơn", songhy: "Song hỷ", hoa: "Hoa nhí", cham: "Chấm bi", giay: "Vân giấy", anh: "Ảnh tự tải lên" } },
  frame: { label: "Khung ảnh", options: { arch: "Vòm", round: "Bo góc", oval: "Bầu dục", gold: "Viền đôi", polaroid: "Polaroid", square: "Vuông" } },
  album: { label: "Kiểu hiển thị", options: { mosaic: "Mosaic tạp chí", grid4: "Lưới 4 + xem thêm", masonry: "Masonry", carousel: "Carousel" } },
  giftMode: { label: "Cách hiện mã QR", options: { button: "Bấm nút mới hiện", inline: "Hiện sẵn trên thiệp" } },
  countStyle: { label: "Kiểu số ngày", options: { dash: "D-24", plain: "D24" } },
};

export const PRESETS = {
  "Đỏ đô": { red: "#7a1220", red2: "#5a0b16", cream: "#fbf6ef", gold: "#c9a46a" },
  "Xanh rêu": { red: "#213d27", red2: "#16291b", cream: "#fdf6ec", gold: "#b9a36a" },
  "Be nâu": { red: "#7d6a60", red2: "#5e4d45", cream: "#f7ede4", gold: "#c3a983" },
  "Hồng phấn": { red: "#a84e65", red2: "#85394e", cream: "#fff5f6", gold: "#d9a7a0" },
};

export const ALBUM = Array.from({ length: 10 }, (_, i) => `album-${i + 1}`);

export const SLOTS = {
  "anh-bia": "Ảnh mở đầu thiệp",
  "chu-re": "Ảnh chú rể",
  "co-dau": "Ảnh cô dâu",
  ...Object.fromEntries(ALBUM.map((slot, i) => [slot, `Album ${i + 1}`])),
  nen: "Phông nền",
  "qr-chu-re": "QR mừng cưới chú rể",
  "qr-co-dau": "QR mừng cưới cô dâu",
  nhac: "Nhạc nền (MP3)",
};

// "Nguyễn Minh Quân" -> "Minh Quân"
export const shortName = (full, custom) => custom.trim() || full.trim().split(/\s+/).slice(-2).join(" ");

const PATTERNS = { date: /^\d{4}-\d{2}-\d{2}$/, countDate: /^\d{4}-\d{2}-\d{2}$/, time: /^\d{2}:\d{2}$/, welcome: /^\d{2}:\d{2}$/, start: /^\d{2}:\d{2}$/, countTime: /^\d{2}:\d{2}$/ };

function value(key, v, fallback) {
  if (typeof fallback === "boolean") return typeof v === "boolean" ? v : fallback;
  if (typeof v !== "string" || v.length > 500) return fallback;
  if (key in COLORS && !/^#[0-9a-f]{6}$/i.test(v)) return fallback;
  if (key in STYLES && !Object.hasOwn(STYLES[key].options, v)) return fallback;
  if (key in PATTERNS && v !== "" && !PATTERNS[key].test(v)) return fallback;
  return v;
}

const pick = (input, template) => Object.fromEntries(Object.entries(template).map(([k, f]) => [k, value(k, input?.[k], f)]));

// Chuyển dữ liệu đã lưu từ bản cũ (một ngày, một địa điểm) sang dạng mới
function migrate(input) {
  const old = { ...input };
  if (typeof old.date === "string" && !old.parties) {
    const [date, start] = old.date.split("T");
    const place = { date, place: old.venue ?? PARTY.place, address: old.address ?? "" };
    old.parties = [{ ...PARTY, ...place, start, mapQuery: old.mapQuery ?? "" }];
    old.ceremonies = [{ ...CEREMONY, date, time: start }];
  }
  for (const side of ["groom", "bride"]) {
    const text = old[side + "Parents"];
    if (typeof text !== "string" || old[side + "Father"] !== undefined) continue;
    old[side + "Father"] = /ông (.+)/.exec(text)?.[1] ?? "";
    old[side + "Mother"] = /bà (.+)/.exec(text)?.[1] ?? "";
  }
  return old;
}

// Chỉ nhận các trường đã biết và đúng định dạng, còn lại dùng mặc định
export function clean(input) {
  const data = migrate(input);
  return Object.fromEntries(Object.entries(DEFAULTS).map(([key, fallback]) => {
    if (!(key in LISTS)) return [key, value(key, data[key], fallback)];
    const list = Array.isArray(data[key]) ? data[key].slice(0, 5).map((item) => pick(item, LISTS[key])) : fallback;
    return [key, list];
  }));
}

// Mỗi thiệp có một số. Thiệp 1 giữ tên ô ảnh cũ, thiệp khác thêm tiền tố "2_"
export const cardId = (v) => (/^[1-9]\d?$/.test(String(v)) ? Number(v) : 1);
export const slotName = (card, slot) => (card === 1 ? slot : `${card}_${slot}`);

export const youtubeId = (url) => /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/.exec(url ?? "")?.[1] ?? "";
