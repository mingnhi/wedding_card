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
  if (name === "gam") {
    const motif = "<path d='M45 8C55 24 70 28 62 45C70 62 55 66 45 82C35 66 20 62 28 45C20 28 35 24 45 8Z'/><path d='M45 28C52 38 52 52 45 62C38 52 38 38 45 28Z'/><circle cx='0' cy='0' r='10'/><circle cx='90' cy='0' r='10'/><circle cx='0' cy='90' r='10'/><circle cx='90' cy='90' r='10'/>";
    return { ...base, backgroundImage: svg(`<g fill='none' stroke='${color}' stroke-opacity='.28' stroke-width='1.5'>${motif}</g>`) };
  }
  if (name === "giay") return { ...base, backgroundImage: `repeating-linear-gradient(45deg, ${color}14 0 1px, transparent 1px 5px), repeating-linear-gradient(-45deg, ${color}10 0 1px, transparent 1px 7px)` };
  // Phủ một lớp màu nền lên ảnh để chữ vẫn đọc được
  if (name === "anh" && photo) return { ...base, backgroundImage: `linear-gradient(${cream}cc, ${cream}cc), url("${photo}")`, backgroundSize: "100% auto" };
  return base;
}

// Khung ren bầu dục: viền vỏ sò và chuỗi ngọc trai, vẽ theo màu viền
export function lace(color, cream) {
  const ring = (n, rx, ry, r, attrs) => Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return `<circle cx='${(150 + rx * Math.cos(a)).toFixed(1)}' cy='${(200 + ry * Math.sin(a)).toFixed(1)}' r='${r}' ${attrs}/>`;
  }).join("");
  const body = ring(44, 134, 184, 13, `fill='${cream}' stroke='${color}' stroke-width='2'`)
    + `<ellipse cx='150' cy='200' rx='128' ry='178' fill='none' stroke='${cream}' stroke-width='22'/>`
    + ring(44, 137, 187, 3, `fill='${color}'`)
    + ring(70, 117, 167, 4, `fill='#fffdf8' stroke='${color}'`);
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 400' preserveAspectRatio='none'>${body}</svg>`)}")`;
}

const art = (w, h, body) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${w} ${h}' preserveAspectRatio='xMidYMid slice'>${body}</svg>`)}")`;

// Một cành lá, dùng để trang trí bìa
const sprig = (x, y, angle, color) => `<g transform='translate(${x} ${y}) rotate(${angle})' fill='${color}' stroke='${color}'>
<path d='M0 0Q14 -70 0 -150' fill='none' stroke-width='1.5'/>${[20, 45, 70, 95, 120].map((t, i) =>
  `<ellipse cx='${-13 + i}' cy='${-t}' rx='${14 - i}' ry='${6 - i / 2}' transform='rotate(35 ${-13 + i} ${-t})'/><ellipse cx='${21 - i}' cy='${-t - 10}' rx='${14 - i}' ry='${6 - i / 2}' transform='rotate(-35 ${21 - i} ${-t - 10})'/>`).join("")}<circle cx='0' cy='-153' r='4'/></g>`;

// Bìa mặc định vẽ bằng SVG. Khách có thể thay bằng ảnh riêng ở ô "Ảnh nền bìa mở đầu"
export function coverArt(type, { red, red2, cream, gold }) {
  if (type === "wine") {
    const flaps = `<rect width='400' height='800' fill='${red}'/><path d='M0 0L200 400L0 800Z' fill='${red2}' opacity='.55'/><path d='M400 0L200 400L400 800Z' fill='${red2}' opacity='.55'/><path d='M0 800L200 400L400 800Z' fill='${red2}' opacity='.3'/><path d='M0 0L200 400L400 0M0 800L200 400L400 800' fill='none' stroke='${gold}' stroke-opacity='.5'/>`;
    const leaves = [[0, 330, 8], [400, 340, -8], [0, 800, 25], [400, 800, -25]]
      .map(([x, y, a]) => sprig(x, y, a, gold)).join("");
    return art(400, 800, `${flaps}<g opacity='.45'>${leaves}</g>`);
  }
  if (type === "ribbon") {
    const flowers = [[30, 90], [370, 130], [40, 690], [360, 720], [330, 640]].map(([x, y]) =>
      [0, 72, 144, 216, 288].map((a) => `<ellipse cx='${x}' cy='${y - 16}' rx='11' ry='17' transform='rotate(${a} ${x} ${y})'/>`).join("")).join("");
    return art(400, 800, `<rect width='400' height='800' fill='${cream}'/><g fill='${gold}' opacity='.25'>${flowers}</g><g opacity='.3'>${sprig(0, 260, 40, gold)}${sprig(400, 800, -40, gold)}</g>`);
  }
  // Bản đồ cách điệu trên giấy cũ
  const land = ["M20 190L60 150L120 140L165 165L150 200L168 215L140 250L122 262L128 300L108 290L92 255L60 240L45 210Z",
    "M135 320L170 335L200 365L188 420L165 455L152 520L140 470L130 420L118 372Z", "M175 105L225 95L240 125L205 160L185 140Z",
    "M230 195L262 180L292 195L285 215L262 218L250 240L228 228Z", "M232 262L285 258L305 300L338 305L315 345L300 410L278 440L262 385L232 345L220 295Z",
    "M292 195L320 150L390 140L398 240L372 250L380 290L355 275L338 300L320 255L292 240Z", "M335 440L375 425L395 465L370 495L338 480Z"];
  const grid = [1, 2, 3, 4, 5, 6, 7].map((i) => `<path d='M${i * 50} 0V800M0 ${i * 100}H400'/>`).join("");
  return art(400, 800, `<rect width='400' height='800' fill='#e6d3a8'/><g stroke='#a98f5f' stroke-opacity='.3'>${grid}</g>
<g transform='translate(0 90)' fill='#c29c62' stroke='#7d5f34' stroke-width='1.5' stroke-linejoin='round'>${land.map((d) => `<path d='${d}'/>`).join("")}</g>
<path d='M80 290Q200 160 330 310T120 640' fill='none' stroke='${red}' stroke-width='2' stroke-dasharray='6 7'/>`);
}