const BASE = (import.meta.env.VITE_DATA_BASE || "/data").replace(/\/$/, "");

async function getJson(path) {
  const separator = path.includes("?") ? "&" : "?";
  const response = await fetch(
    `${BASE}/${path}${separator}v=${Math.floor(Date.now() / 30000)}`,
    { cache: "no-store" },
  );
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("Dữ liệu giải đấu chưa được đồng bộ lên website.");
    }
    throw new Error(`Không thể tải dữ liệu giải đấu (${response.status}).`);
  }
  return response.json();
}

export const fetchIndex = () => getJson("index.json");
export const fetchTournament = (id) => getJson(`${encodeURIComponent(id)}.json`);

export const STATUS_LABEL = {
  sap_dien_ra: "Sắp diễn ra",
  dang_dien_ra: "Đang diễn ra",
  da_ket_thuc: "Đã kết thúc",
};

export const MATCH_STATUS_LABEL = {
  chua_xep_lich: "Chưa xếp lịch",
  da_xep_lich: "Sắp đấu",
  dang_dau: "Trực tiếp",
  da_dau: "Đã kết thúc",
};

export function sideName(side, src) {
  if (side) return side.name;
  if (!src) return "BYE";
  if (src.type === "winner") return `Thắng ${shortMatchId(src.match)}`;
  if (src.type === "loser") return `Thua ${shortMatchId(src.match)}`;
  if (src.type === "group") {
    const rank = { 1: "Nhất", 2: "Nhì", 3: "Ba", 4: "Tư" }[src.rank]
      || `Hạng ${src.rank}`;
    return `${rank} bảng ${src.group}`;
  }
  return "Chưa xác định";
}

export function shortMatchId(id = "") {
  return id.split("-").slice(1).join("-");
}

export function scoreText(match) {
  if (match.walkover === "BYE") return "BYE";
  if (match.walkover) return "W.O.";
  if (!match.sets?.length) return "";
  return match.sets.map((set) => `${set[0]}–${set[1]}`).join("  ");
}

export function formatDate(value, options = {}) {
  if (!value) return "Chưa cập nhật";
  const parsed = new Date(`${value}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return value;
  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    ...options,
  }).format(parsed);
}

export function formatUpdated(value) {
  if (!value) return "Chưa cập nhật";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value.replace("T", " ");
  return new Intl.DateTimeFormat("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(parsed);
}

export function eventName(data, code) {
  return data.events.find((event) => event.code === code)?.name || code;
}
