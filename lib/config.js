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
  musicStyle: "icon", ytStart: "icon",
  hero: "classic", timelineStyle: "left", divider: "none", calStyle: "month", petals: false,
  showDress: false, dressNote: "Rất vui nếu bạn chọn trang phục theo tông màu của tiệc",
  dress1: "#f3eadf", dress2: "#d9c3a9", dress3: "#b39477", dress4: "#80604a", dress5: "#4a3428",
  youtube: "",
  cover: "classic", bg: "plain", frame: "arch",
  red: "#7a1220", red2: "#5a0b16", cream: "#fbf6ef", gold: "#c9a46a",
  ink: "#3a2a2a", name: "#7a1220", outer: "#f1e7e1",
  fontName: "dancing", fontTitle: "cormorant", fontBody: "vietnam",
};

export const COLORS = { red: "Màu chính", red2: "Màu đậm", cream: "Màu nền", gold: "Màu viền", ink: "Màu chữ", name: "Màu tên cô dâu chú rể" };

// Các phông đều được nạp trong app/layout.js
export const FONTS = {
  fontName: { dancing: "Dancing Script", vibes: "Great Vibes", charm: "Charm", pacifico: "Pacifico", lobster: "Lobster", alex: "Alex Brush", playfair: "Playfair Display" },
  fontTitle: { cormorant: "Cormorant Garamond", playfair: "Playfair Display", garamond: "EB Garamond", lora: "Lora", montserrat: "Montserrat" },
  fontBody: { vietnam: "Be Vietnam Pro", nunito: "Nunito", lora: "Lora", montserrat: "Montserrat", garamond: "EB Garamond" },
};

export const STYLES = {
  fontName: { label: "Chữ tên cô dâu chú rể", options: FONTS.fontName },
  fontTitle: { label: "Chữ tiêu đề", options: FONTS.fontTitle },
  fontBody: { label: "Chữ nội dung", options: FONTS.fontBody },
  cover: { label: "Kiểu bìa", options: { classic: "Cổ điển", songhy: "Song hỷ", envelope: "Phong bì dấu sáp", ticket: "Vé máy bay", passport: "Hộ chiếu", door: "Cửa hỷ", lace: "Ren cổ điển", magazine: "Tạp chí", wine: "Phong bì đỏ rượu", ribbon: "Nơ lụa dấu sáp", map: "Bản đồ du lịch" } },
  musicStyle: { label: "Nút nhạc MP3", options: { icon: "Icon tròn nhỏ", bar: "Thanh có tiến trình" } },
  ytStart: { label: "Nhạc YouTube", options: { icon: "Icon nhỏ, khách bấm mới phát", open: "Tự phát, hiện khung video" } },
  hero: { label: "Phần mở đầu trong thiệp", options: { classic: "Ảnh khung", ticket: "Vé máy bay", lace: "Khung ren", magazine: "Ảnh tràn viền" } },
  timelineStyle: { label: "Kiểu lịch trình", options: { left: "Đường bên trái", center: "Giữa, có biểu tượng" } },
  divider: { label: "Đường chia các phần", options: { none: "Thẳng", torn: "Giấy xé", lace: "Viền ren" } },
  calStyle: { label: "Kiểu lịch", options: { month: "Cả tháng", strip: "Dải 4 ngày" } },
  bg: { label: "Phông nền", options: { plain: "Trơn", songhy: "Song hỷ", hoa: "Hoa nhí", cham: "Chấm bi", giay: "Vân giấy", gam: "Gấm cổ điển", anh: "Ảnh tự tải lên" } },
  frame: { label: "Khung ảnh", options: { arch: "Vòm", round: "Bo góc", oval: "Bầu dục", gold: "Viền đôi", polaroid: "Polaroid", square: "Vuông", lace: "Ren ngọc trai" } },
  album: { label: "Kiểu hiển thị", options: { mosaic: "Mosaic tạp chí", grid4: "Lưới 4 + xem thêm", masonry: "Masonry", carousel: "Carousel" } },
  giftMode: { label: "Cách hiện mã QR", options: { button: "Bấm nút mới hiện", inline: "Hiện sẵn trên thiệp" } },
  countStyle: { label: "Kiểu số ngày", options: { dash: "D-24", plain: "D24" } },
};

export const PRESETS = {
  "Đỏ đô": { red: "#7a1220", red2: "#5a0b16", cream: "#fbf6ef", gold: "#c9a46a", ink: "#3a2a2a", name: "#7a1220" },
  "Xanh rêu": { red: "#213d27", red2: "#16291b", cream: "#fdf6ec", gold: "#b9a36a", ink: "#24332a", name: "#213d27" },
  "Be nâu": { red: "#7d6a60", red2: "#5e4d45", cream: "#f7ede4", gold: "#c3a983", ink: "#4a3d36", name: "#7d6a60" },
  "Hồng phấn": { red: "#a84e65", red2: "#85394e", cream: "#fff5f6", gold: "#d9a7a0", ink: "#4a2c34", name: "#a84e65" },
  "Xanh dương": { red: "#1f3a68", red2: "#132748", cream: "#f6f8fc", gold: "#b8a26b", ink: "#22304a", name: "#1f3a68" },
  "Tím lavender": { red: "#6d5393", red2: "#503a73", cream: "#faf7ff", gold: "#c2ab7a", ink: "#382e4a", name: "#6d5393" },
  "Cam đất": { red: "#a4502f", red2: "#7c3820", cream: "#fdf5ee", gold: "#d0a368", ink: "#472d22", name: "#a4502f" },
  "Xanh ngọc": { red: "#17666a", red2: "#0f494c", cream: "#f3faf9", gold: "#c6a96d", ink: "#203c3d", name: "#17666a" },
  "Đen vàng": { red: "#24211d", red2: "#121110", cream: "#faf7f0", gold: "#bd9b52", ink: "#2b2721", name: "#24211d" },
  "Đỏ tươi": { red: "#b3121f", red2: "#8a0b16", cream: "#fff8ee", gold: "#e0b354", ink: "#43201c", name: "#b3121f" },
};

// outer (nền bên ngoài) chỉnh riêng, không nằm trong các bộ màu
export const OUTER_COLORS = ["#ffffff", "#f1e7e1", "#fdf1f3", "#eef3ea", "#e8eef7", "#f3eefa", "#213d27", "#1f3a68", "#7a1220", "#111111"];

const theme = (red, red2, cream, gold, ink, outer) => ({ red, red2, cream, gold, ink, name: red, outer });
const BASE = { bg: "plain", hero: "classic", timelineStyle: "left", divider: "none", calStyle: "month", petals: false, album: "mosaic" };

export const TEMPLATES = {
  "ve-may-bay": { label: "Vé máy bay", ...BASE, cover: "ticket", hero: "ticket", bg: "giay", frame: "round", timelineStyle: "center", fontName: "charm", fontTitle: "garamond", fontBody: "montserrat", ...theme("#5d6b47", "#46523a", "#f6f1e4", "#a9a37f", "#3d4231", "#e8e2d3") },
  "ren-co-dien": { label: "Ren cổ điển", ...BASE, cover: "lace", hero: "lace", bg: "gam", frame: "lace", timelineStyle: "center", divider: "lace", calStyle: "strip", showDress: true, fontName: "playfair", fontTitle: "playfair", fontBody: "montserrat", ...theme("#6f5646", "#59443a", "#f4ebe0", "#c2a47e", "#4a392f", "#d9cdc0") },
  "giay-xe-hoa": { label: "Giấy xé hoa hồng", ...BASE, cover: "envelope", frame: "arch", timelineStyle: "center", divider: "torn", petals: true, fontName: "vibes", fontTitle: "garamond", fontBody: "garamond", ...theme("#6e1f2c", "#561722", "#f8ece5", "#c29a72", "#4b302c", "#ead9d0") },
  "phong-bi-ruou": { label: "Phong bì đỏ rượu", ...BASE, cover: "wine", frame: "arch", timelineStyle: "center", fontName: "vibes", fontTitle: "cormorant", fontBody: "montserrat", ...theme("#6b1524", "#4d0e19", "#f7eee6", "#c9a27a", "#43262a", "#e9dbd3") },
  "no-lua": { label: "Nơ lụa dấu sáp", ...BASE, cover: "ribbon", bg: "hoa", frame: "oval", timelineStyle: "center", divider: "torn", petals: true, fontName: "alex", fontTitle: "garamond", fontBody: "garamond", ...theme("#4e2e22", "#3a2118", "#faf6f0", "#b9975f", "#43322a", "#ece3d9") },
  "ban-do": { label: "Bản đồ du lịch", ...BASE, cover: "map", hero: "ticket", bg: "giay", frame: "polaroid", timelineStyle: "center", divider: "torn", fontName: "charm", fontTitle: "garamond", fontBody: "montserrat", ...theme("#55714f", "#3f573b", "#f5eedc", "#b08d57", "#3f3a2a", "#dfe3d3") },
  "ho-chieu": { label: "Hộ chiếu tình yêu", ...BASE, cover: "passport", hero: "ticket", frame: "square", bg: "cham", fontName: "alex", fontTitle: "cormorant", fontBody: "nunito", ...theme("#1f3a68", "#132748", "#f6f4ee", "#c4a35a", "#22304a", "#dfe4ee") },
  "cua-hy": { label: "Cửa hỷ truyền thống", ...BASE, cover: "door", bg: "songhy", frame: "gold", fontName: "dancing", fontTitle: "cormorant", fontBody: "vietnam", ...theme("#a3121c", "#800c15", "#fff6e9", "#dcae52", "#47211d", "#f7e3d3") },
  "tap-chi": { label: "Tạp chí tối giản", ...BASE, cover: "magazine", hero: "magazine", frame: "square", album: "masonry", fontName: "playfair", fontTitle: "playfair", fontBody: "montserrat", ...theme("#24211d", "#121110", "#faf8f4", "#b4a07a", "#2b2721", "#e6e2da") },
};

export const ALBUM = Array.from({ length: 10 }, (_, i) => `album-${i + 1}`);

export const SLOTS = {
  "anh-bia": "Ảnh mở đầu thiệp",
  "chu-re": "Ảnh chú rể",
  "co-dau": "Ảnh cô dâu",
  ...Object.fromEntries(ALBUM.map((slot, i) => [slot, `Album ${i + 1}`])),
  nen: "Phông nền",
  "dia-diem": "Ảnh địa điểm",
  "bia-mo": "Ảnh nền bìa mở đầu",
  "nen-ngoai": "Ảnh nền bên ngoài",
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
  if ((key in COLORS || /^dress\d$/.test(key)) && !/^#[0-9a-f]{6}$/i.test(v)) return fallback;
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