// Giá trị mặc định. Sau khi lưu ở trang /admin, dữ liệu trong MySQL sẽ được dùng.
export const DEFAULTS = {
  groom: "Quốc Huy",
  bride: "Minh Anh",
  groomParents: "Con ông Nguyễn Văn A\nvà bà Trần Thị B",
  brideParents: "Con ông Lê Văn C\nvà bà Phạm Thị D",
  date: "2027-01-30T11:00",
  lunarText: "(Ngày âm lịch: điền vào đây)",
  venue: "Trung tâm tiệc cưới ABC",
  address: "Ea Kar, Đắk Lắk",
  mapQuery: "Ea Kar, Đắk Lắk",
  timeline: "09:00 Lễ gia tiên\n10:30 Đón khách\n11:00 Làm lễ thành hôn\n11:30 Khai tiệc\n13:00 Chụp ảnh lưu niệm",
  red: "#7a1220",
  red2: "#5a0b16",
  cream: "#fbf6ef",
  gold: "#c9a46a",
};

export const COLORS = { red: "Màu chính", red2: "Màu đậm", cream: "Màu nền", gold: "Màu viền" };

export const SLOTS = {
  "anh-bia": "Ảnh bìa",
  "chu-re": "Ảnh chú rể",
  "co-dau": "Ảnh cô dâu",
  "album-1": "Album 1",
  "album-2": "Album 2",
  "album-3": "Album 3",
  "album-4": "Album 4",
  "album-5": "Album 5",
  nhac: "Nhạc nền (MP3)",
};

// Chỉ nhận các trường đã biết và đúng định dạng, còn lại dùng mặc định
export function clean(input) {
  return Object.fromEntries(Object.entries(DEFAULTS).map(([key, fallback]) => {
    const v = input?.[key];
    let ok = typeof v === "string" && v.length <= 1000;
    if (ok && key in COLORS) ok = /^#[0-9a-f]{6}$/i.test(v);
    if (ok && key === "date") ok = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(v) && !Number.isNaN(Date.parse(v));
    return [key, ok ? v : fallback];
  }));
}