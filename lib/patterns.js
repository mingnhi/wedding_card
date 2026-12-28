const svg = (body) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='90' height='90'>${body}</svg>`)}")`;

// Hoạ tiết nền vẽ theo màu viền đang chọn
export function background(name, color, cream, photo) {
  const base = { backgroundColor: cream };
  if (name === "songhy") return { ...base, backgroundImage: svg(`<text x='45' y='58' font-size='36' text-anchor='middle' fill='${color}' fill-opacity='.18'>囍</text>`) };
  if (name === "hoa") {
    const petals = [0, 72, 144, 216, 288].map((a) => `<ellipse cx='45' cy='36' rx='5' ry='9' transform='rotate(${a} 45 45)'/>`).join("");
    return { ...base, backgroundImage: svg(`<g fill='${color}' fill-opacity='.2'>${petals}<circle cx='5' cy='5' r='3'/></g>`) };
  }
  if (name === "cham") return { ...base, backgroundImage: `radial-gradient(${color}66 1.5px, transparent 2px)`, backgroundSize: "20px 20px" };
  if (name === "giay") return { ...base, backgroundImage: `repeating-linear-gradient(45deg, ${color}14 0 1px, transparent 1px 5px), repeating-linear-gradient(-45deg, ${color}10 0 1px, transparent 1px 7px)` };
  // Phủ một lớp màu nền lên ảnh để chữ vẫn đọc được
  if (name === "anh" && photo) return { ...base, backgroundImage: `linear-gradient(${cream}cc, ${cream}cc), url("${photo}")`, backgroundSize: "100% auto" };
  return base;
}
