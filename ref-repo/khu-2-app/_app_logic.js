/* BĐDT tuần đường / bảo dưỡng — full Excel data + schematic + Bản đồ số */
const EMBEDDED_SEGMENTS = __SEGMENTS__;
const EMBEDDED_BRIDGES = __BRIDGES__;
const EMBEDDED_TUNNELS = __TUNNELS__;
const EMBEDDED_ROUTES = __ROUTES__;
const EMBEDDED_MANIFEST = __MANIFEST__;

let SEGMENTS_DATA = EMBEDDED_SEGMENTS.slice();
let BRIDGES_DATA = EMBEDDED_BRIDGES.slice();
let TUNNELS_DATA = EMBEDDED_TUNNELS.slice();
let ROUTES_DATA = EMBEDDED_ROUTES.slice();

const SKIP_SPEC_KEYS = new Set([
  "type",
  "km",
  "km_from",
  "km_to",
  "lat",
  "lng",
  "lat_to",
  "lng_to",
  "prov_from",
  "town_from",
  "prov_to",
  "town_to",
  "road_class",
  "road_type",
  "structure",
  "embankment",
  "direction",
  "carriageway_w",
  "moto_lanes",
  "moto_lane_w",
  "moto_pavement",
  "max_speed",
  "min_speed",
  "treated_shoulder_w",
  "non_treated_shoulder_w",
  "right_treated_shoulder_w",
  "right_non_treated_shoulder_w",
  "left_sidewalk_w",
  "right_sidewalk_w",
  "left_sidewalk_mat",
  "right_sidewalk_mat",
  "treated_shoulder_mat",
  "right_treated_shoulder_mat",
  "non_moto",
  "non_moto_lanes",
  "non_moto_w",
  "non_moto_pavement",
  "emergency",
  "emergency_lanes",
  "emergency_w",
  "terrain",
  "unit",
  "province",
  "commune",
  "name",
  "length",
  "width",
  "height",
  "_km_from",
  "_km_to",
  "_lat",
  "_lng",
  "_lat_to",
  "_lng_to",
]);

const state = {
  view: "diagram", // diagram | map
  roadFilter: "ALL",
  segmentIndex: 0,
  zoom: 1,
  viewKm: null,
  selected: null,
  layers: {
    lanes: true,
    nonmoto: true,
    sidewalk: true,
    signs: false, // demo ATGT — Excel chưa có inventory biển/vạch
    studs: true,
    structures: true,
    bands: true,
  },
  pxPerKm: 900,
  pxPerMeter: 4.2, // mặt cắt ngang theo mét thật
  toadoLoaded: false,
  toadoBN: null,
  toadoNB: null,
};

let leafletMap = null;
let leafletLayer = null;
let leafletAlignLayer = null;

const $ = (id) => document.getElementById(id);

function parseKm(v) {
  if (v == null || v === "") return null;
  if (typeof v === "number") return v;
  const s = String(v).trim().replace(",", ".");
  const plus = s.match(/(\d+)\+(\d+)/);
  if (plus) return parseInt(plus[1], 10) + parseInt(plus[2], 10) / 1000;
  const m = s.match(/[-+]?\d*\.?\d+/);
  return m ? parseFloat(m[0]) : null;
}

function fmtChainage(km) {
  if (km == null || Number.isNaN(Number(km))) return "—";
  const n = Number(km);
  const whole = Math.floor(n + 1e-9);
  const meters = Math.round((n - whole) * 1000);
  return `Km${whole}+${String(meters).padStart(3, "0")}`;
}

function fmtKm(v) {
  if (v == null || Number.isNaN(v)) return "—";
  const n = Number(v);
  return Number.isInteger(n)
    ? `Km${n}`
    : `Km${n.toFixed(3).replace(/\.?0+$/, "")}`;
}

function num(v, d = 0) {
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
}

function escapeHtml(s) {
  return String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[c]
  );
}
function escapeAttr(s) {
  return escapeHtml(s);
}

function filteredSegments() {
  if (state.roadFilter === "ALL") return SEGMENTS_DATA;
  return SEGMENTS_DATA.filter((s) => s.road_name === state.roadFilter);
}

function currentSegment() {
  const list = filteredSegments();
  if (!list.length) return null;
  if (state.segmentIndex >= list.length) state.segmentIndex = 0;
  return list[state.segmentIndex];
}

function googleMapsUrl(lat, lng) {
  return `https://www.google.com/maps?q=${lat},${lng}`;
}

function openGoogleMaps(lat, lng) {
  if (lat == null || lng == null) return;
  window.open(googleMapsUrl(lat, lng), "_blank", "noopener,noreferrer");
}

function assetsForSegment(seg) {
  if (!seg) return { bridges: [], tunnels: [] };
  const a = Math.min(num(seg.km_from), num(seg.km_to));
  const b = Math.max(num(seg.km_from), num(seg.km_to));
  const bridges = BRIDGES_DATA.filter((x) => {
    if (seg.road_name && x.road_name && x.road_name !== seg.road_name)
      return false;
    const km = num(x.km, NaN);
    return Number.isFinite(km) && km >= a - 0.01 && km <= b + 0.01;
  });
  const tunnels = TUNNELS_DATA.filter((x) => {
    if (seg.road_name && x.road_name && x.road_name !== seg.road_name)
      return false;
    const f = num(x.km_from, NaN);
    const t = num(x.km_to, f);
    if (!Number.isFinite(f)) return false;
    return !(t < a || f > b);
  });
  return { bridges, tunnels };
}

/** Demo ATGT theo QCVN — phân bố theo lý trình đoạn (tuần đường / BDTX). */
function demoSignsForSegment(seg) {
  if (!seg) return [];
  const from = Math.min(num(seg.km_from), num(seg.km_to));
  const to = Math.max(num(seg.km_from), num(seg.km_to));
  const len = Math.max(0.2, to - from);
  const catalog = [
    { code: "W.207a", name: "Nguy hiểm khác", side: "left", kind: "warn" },
    { code: "W.208", name: "Đường người đi bộ cắt ngang", side: "left", kind: "warn" },
    { code: "W.225", name: "Trẻ em", side: "left", kind: "warn" },
    { code: "W.245", name: "Giao nhau với đường không ưu tiên", side: "right", kind: "warn" },
    { code: "W.224", name: "Đường hẹp", side: "right", kind: "warn" },
    { code: "P.123a", name: "Cấm đi ngược chiều", side: "left", kind: "prohibit" },
    { code: "P.102", name: "Cấm xe tải", side: "right", kind: "prohibit" },
    { code: "I.414a", name: "Chỉ dẫn làn đường", side: "right", kind: "info" },
    { code: "I.434", name: "Đường dành cho người đi bộ", side: "left", kind: "info" },
    { code: "R.301c", name: "Hướng phải đi tiếp", side: "right", kind: "mandate" },
  ];
  const n = Math.min(10, Math.max(4, Math.round(len * 2.2)));
  const signs = [];
  for (let i = 0; i < n; i++) {
    const t = (i + 0.35) / (n + 0.2);
    const km = from + t * len;
    const c = catalog[i % catalog.length];
    signs.push({
      type: "sign",
      ...c,
      combo: i % 5 === 1 ? `${c.code}+W.24` : c.code,
      km,
      road_name: seg.road_name,
      long_route_name: seg.long_route_name,
      note: "Tài sản ATGT trên bình đồ duỗi thẳng — phục vụ tuần đường / BDTX",
    });
  }
  // zebra + marking callouts near mid
  const mid = from + len * 0.55;
  signs.push({
    type: "marking",
    code: "Vạch 7.3",
    name: "Vạch bộ hành ngang đường",
    side: "center",
    kind: "zebra",
    km: mid,
    width_m: 6,
    road_name: seg.road_name,
    long_route_name: seg.long_route_name,
  });
  signs.push({
    type: "marking",
    code: "Vạch 2.1",
    name: "Vạch phân chia các làn xe cùng chiều (đứt nét)",
    side: "center",
    kind: "lane",
    km: from + len * 0.2,
    road_name: seg.road_name,
  });
  signs.push({
    type: "marking",
    code: "Vạch 3.1a",
    name: "Vạch mép đường (liền nét)",
    side: "edge",
    kind: "edge",
    km: from + len * 0.28,
    road_name: seg.road_name,
  });
  return signs;
}

function rebuildRoadFilter() {
  const roads = [
    ...new Set(SEGMENTS_DATA.map((s) => s.road_name).filter(Boolean)),
  ];
  const sel = $("roadFilter");
  const cur = state.roadFilter;
  sel.innerHTML =
    `<option value="ALL">Tất cả tuyến (${roads.length} tuyến)</option>` +
    roads
      .map((r) => `<option value="${escapeAttr(r)}">${escapeHtml(r)}</option>`)
      .join("");
  sel.value = roads.includes(cur) ? cur : "ALL";
  state.roadFilter = sel.value;
}

function rebuildSegmentSelect() {
  const list = filteredSegments();
  const sel = $("segmentSelect");
  sel.innerHTML =
    list
      .map((s, i) => {
        const label = `${s.long_route_name || s.road_name} (${fmtKm(s.km_from)} → ${fmtKm(s.km_to)})`;
        return `<option value="${i}">${escapeHtml(label)}</option>`;
      })
      .join("") || '<option value="0">Không có đoạn tuyến</option>';
  sel.value = String(
    Math.min(state.segmentIndex, Math.max(0, list.length - 1))
  );
  state.segmentIndex = Number(sel.value) || 0;
}

function updateBanner(seg) {
  const sub = $("bannerSub");
  if (!seg) {
    sub.textContent = "Chưa có dữ liệu — hãy nhập file Excel";
    return;
  }
  const len = Math.abs(num(seg.km_to) - num(seg.km_from));
  sub.textContent = `${seg.road_name} • ${seg.long_route_name || ""} • ${fmtChainage(seg.km_from)} → ${fmtChainage(seg.km_to)} (${len.toFixed(2)} km)`;
}

function setLocationRow(lat, lng) {
  const row = $("locationRow");
  if (lat == null || lng == null) {
    row.style.display = "none";
    return;
  }
  row.style.display = "flex";
  const label = `${Number(lat).toFixed(5)}, ${Number(lng).toFixed(5)}`;
  $("coordChip").textContent = label;
  $("coordChip").onclick = () => openGoogleMaps(lat, lng);
  $("viewMapsBtn").onclick = () => openGoogleMaps(lat, lng);
}

function updateDataStatus() {
  const el = $("dataStatus");
  if (!el) return;
  const withLatB = BRIDGES_DATA.filter((b) => b.lat != null).length;
  const withLatT = TUNNELS_DATA.filter((t) => t.lat != null).length;
  const withLatS = SEGMENTS_DATA.filter((s) => s.lat != null).length;
  el.textContent = `Full data: ${SEGMENTS_DATA.length} đoạn • ${ROUTES_DATA.length} tuyến • ${BRIDGES_DATA.length} cầu (${withLatB} có tọa độ) • ${TUNNELS_DATA.length} hầm (${withLatT} có tọa độ) • ${withLatS} đoạn có GPS`;
}

function isEmptyVal(v) {
  return v == null || v === "" || v === "None";
}

/** Render ALL non-empty Excel fields (+ priority summary first). */
function renderFullSpecs(obj, priorityPairs) {
  const seen = new Set();
  const parts = [];
  (priorityPairs || []).forEach(([k, v]) => {
    if (isEmptyVal(v)) return;
    seen.add(k);
    parts.push(
      `<div class="spec-item"><span>${escapeHtml(k)}</span><strong>${escapeHtml(v)}</strong></div>`
    );
  });
  Object.keys(obj || {})
    .sort()
    .forEach((key) => {
      if (key.startsWith("_")) return;
      if (SKIP_SPEC_KEYS.has(key) && !(priorityPairs || []).some(([k]) => k === key)) {
        // still show raw excel keys that aren't aliases — skip only pure aliases if raw exists
      }
      if (SKIP_SPEC_KEYS.has(key)) return;
      const v = obj[key];
      if (isEmptyVal(v)) return;
      if (seen.has(key)) return;
      seen.add(key);
      parts.push(
        `<div class="spec-item"><span>${escapeHtml(key)}</span><strong>${escapeHtml(
          typeof v === "object" ? JSON.stringify(v) : v
        )}</strong></div>`
      );
    });
  $("specGrid").innerHTML = parts.join("") || "<div class='spec-item'><span>Không có trường dữ liệu</span></div>";
}

function showSegmentSpecs(seg) {
  const { bridges, tunnels } = assetsForSegment(seg);
  $("drawerTitle").textContent = seg.long_route_name || seg.road_name;
  $("drawerBadge").textContent = `${bridges.length} cầu • ${tunnels.length} hầm • full fields`;
  renderFullSpecs(seg, [
    ["Tuyến", seg.road_name],
    ["Đoạn", seg.long_route_name],
    ["Lý trình", `${fmtChainage(seg.km_from)} → ${fmtChainage(seg.km_to)}`],
    ["Điểm đầu", [seg.town_from, seg.prov_from].filter(Boolean).join(", ")],
    ["Điểm cuối", [seg.town_to, seg.prov_to].filter(Boolean).join(", ")],
    ["Loại đường", seg.road_type || seg.roadtype],
    ["Cấp đường", seg.road_class || seg.road_class_id],
    ["Chiều xe chạy", seg.direction || seg.traffic_flow_direction_id],
    ["Chiều dài (km)", seg.actual_length],
    ["Bề rộng mặt đường (m)", seg.carriageway_w || seg.total_width_carriageway],
    ["Vận tốc thiết kế", seg.design_speed],
    ["Số làn cơ giới", seg.moto_lanes || seg.number_moto_lane],
    ["Kết cấu mặt đường", seg.moto_pavement || seg.pavement_type_moto_lane_id],
    ["Đơn vị nhập liệu", seg.unit || seg.donvinhaplieu],
  ]);
  setLocationRow(seg.lat, seg.lng);
}

function showAssetDetail(asset) {
  state.selected = asset;
  if (!asset) {
    const seg = currentSegment();
    if (seg) showSegmentSpecs(seg);
    return;
  }
  const kindLabel =
    asset.type === "bridge"
      ? "Cầu"
      : asset.type === "tunnel"
        ? "Hầm"
        : asset.type === "sign"
          ? "Biển báo (demo)"
          : asset.type === "marking"
            ? "Vạch kẻ (demo)"
            : "Tài sản";
  $("drawerTitle").textContent = `${kindLabel}: ${asset.name || asset.name_tunnel || asset.code || asset.combo || ""}`;
  $("drawerBadge").textContent = fmtChainage(asset.km ?? asset.km_from);
  renderFullSpecs(asset, [
    ["Loại", kindLabel],
    ["Mã / ký hiệu", asset.combo || asset.code],
    ["Tên", asset.name || asset.name_tunnel],
    ["Lý trình", fmtChainage(asset.km ?? asset.km_from)],
    ["Đến", asset.km_to != null ? fmtChainage(asset.km_to) : null],
    ["Tuyến", asset.road_name],
    ["Đoạn", asset.long_route_name],
    ["Địa danh", [asset.commune, asset.province].filter(Boolean).join(", ")],
    ["Chiều dài (m)", asset.length || asset.length_tunnel],
    ["Bề rộng (m)", asset.width || asset.width_m || asset.chieurong],
    ["Chiều cao (m)", asset.height || asset.chieucaoham || asset.height_tunnel],
    ["Loại cầu", asset.road_type || asset.roadtype],
    ["Vị trí (trái/phải)", asset.side],
    ["Ghi chú", asset.note || asset.ghichu],
  ]);
  setLocationRow(asset.lat, asset.lng);
}

function layerVisible(name) {
  return !!state.layers[name];
}

function updateLayerBtn() {
  const on = Object.values(state.layers).filter(Boolean).length;
  const total = Object.keys(state.layers).length;
  $("layerBtn").textContent = `Lớp (${on}/${total}) ▾`;
}

function kmToX(km, seg) {
  const from = num(seg.km_from);
  const to = num(seg.km_to);
  const dir = to >= from ? 1 : -1;
  return 60 + (km - from) * dir * state.pxPerKm * state.zoom;
}

function signGlyph(kind, code) {
  if (kind === "warn") {
    return `<g>
      <polygon points="0,-14 12,10 -12,10" fill="#facc15" stroke="#dc2626" stroke-width="2"/>
      <text y="4" text-anchor="middle" font-size="9" font-weight="800" fill="#0f172a">!</text>
    </g>`;
  }
  if (kind === "prohibit") {
    return `<g>
      <circle r="12" fill="#fff" stroke="#dc2626" stroke-width="3"/>
      <line x1="-8" y1="8" x2="8" y2="-8" stroke="#dc2626" stroke-width="3"/>
    </g>`;
  }
  if (kind === "info") {
    return `<g>
      <rect x="-11" y="-11" width="22" height="22" rx="3" fill="#1d4ed8"/>
      <text y="5" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">i</text>
    </g>`;
  }
  return `<g>
    <circle r="12" fill="#2563eb" stroke="#1e3a8a" stroke-width="2"/>
    <text y="4" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">→</text>
  </g>`;
}

function renderDiagram() {
  const seg = currentSegment();
  const svg = $("straightLineSvg");
  updateBanner(seg);
  if (!state.selected) showSegmentSpecs(seg);
  if (!seg) {
    svg.setAttribute("width", 400);
    svg.setAttribute("height", 280);
    svg.innerHTML =
      '<text x="20" y="40" fill="#64748b">Chưa có dữ liệu đoạn tuyến</text>';
    $("kmIndicator").textContent = "Km 0 / 0";
    return;
  }

  const from = num(seg.km_from);
  const to = num(seg.km_to);
  const lengthKm = Math.abs(to - from) || 0.1;
  const width = Math.max(720, lengthKm * state.pxPerKm * state.zoom + 140);
  const height = 400;
  const midY = 185;
  const laneCount = Math.max(1, num(seg.moto_lanes || seg.number_moto_lane, 2));
  const ppm = state.pxPerMeter * state.zoom;
  // Cross-section from Excel meters (fallbacks when empty)
  const cwM = Math.max(6, num(seg.carriageway_w || seg.total_width_carriageway, laneCount * 3.5));
  const shL =
    num(seg.treated_shoulder_w || seg.treated_shoulder_width, 0) +
    num(seg.non_treated_shoulder_w || seg.non_treated_shoulder_width, 0);
  const shR =
    num(seg.right_treated_shoulder_w || seg.right_treated_shoulder_width, 0) +
    num(seg.right_non_treated_shoulder_w || seg.right_non_treated_shoulder_width, 0);
  const swL = num(seg.left_sidewalk_w || seg.width_left_sidewalk, 0);
  const swR = num(seg.right_sidewalk_w || seg.width_right_sidewalk, 0);
  const nonM = num(seg.non_moto_w || seg.width_non_moto_lane, 0);
  const roadH = Math.max(28, cwM * ppm);
  const half = roadH / 2;
  const medianH = laneCount >= 4 ? Math.min(16, roadH * 0.18) : 0;
  const shLpx = Math.max(0, (shL + nonM * 0.5) * ppm);
  const shRpx = Math.max(0, (shR + nonM * 0.5) * ppm);
  const swLpx = Math.max(0, swL * ppm);
  const swRpx = Math.max(0, swR * ppm);

  const { bridges, tunnels } = assetsForSegment(seg);
  const signs = demoSignsForSegment(seg);
  const parts = [];

  // soft bg
  parts.push(
    `<rect x="0" y="0" width="${width}" height="${height}" fill="#eef2f7"/>`
  );

  // sidewalk (Excel width)
  if (layerVisible("sidewalk") && (swLpx > 0 || swRpx > 0)) {
    if (swLpx > 0)
      parts.push(
        `<rect x="50" y="${midY - half - shLpx - swLpx}" width="${width - 100}" height="${Math.max(4, swLpx)}" fill="#cbd5e1"/>`
      );
    if (swRpx > 0)
      parts.push(
        `<rect x="50" y="${midY + half + shRpx}" width="${width - 100}" height="${Math.max(4, swRpx)}" fill="#cbd5e1"/>`
      );
  }

  // shoulder / non-moto (Excel width)
  if (layerVisible("nonmoto") && (shLpx > 0 || shRpx > 0)) {
    if (shLpx > 0)
      parts.push(
        `<rect x="50" y="${midY - half - shLpx}" width="${width - 100}" height="${Math.max(4, shLpx)}" fill="#94a3b8"/>`
      );
    if (shRpx > 0)
      parts.push(
        `<rect x="50" y="${midY + half}" width="${width - 100}" height="${Math.max(4, shRpx)}" fill="#94a3b8"/>`
      );
  }

  // asphalt — width from total_width_carriageway
  if (layerVisible("lanes")) {
    parts.push(
      `<rect x="50" y="${midY - half}" width="${width - 100}" height="${roadH}" fill="#6b7280"/>`
    );
    if (medianH > 0) {
      parts.push(
        `<rect x="50" y="${midY - medianH / 2}" width="${width - 100}" height="${medianH}" fill="#4d7c0f"/>`
      );
      for (let x = 70; x < width - 70; x += 28) {
        parts.push(
          `<ellipse cx="${x}" cy="${midY}" rx="5" ry="3" fill="#65a30d" opacity="0.85"/>`
        );
      }
    }
    const lanesEach = Math.max(1, Math.floor(laneCount / 2));
    const laneBand = (half - medianH / 2) / lanesEach;
    for (let i = 1; i < lanesEach; i++) {
      const oy = medianH / 2 + i * laneBand;
      const dash = 16 * state.zoom;
      parts.push(
        `<line x1="60" y1="${midY - oy}" x2="${width - 60}" y2="${midY - oy}" stroke="#f8fafc" stroke-width="2" stroke-dasharray="${dash},${dash * 0.7}"/>`
      );
      parts.push(
        `<line x1="60" y1="${midY + oy}" x2="${width - 60}" y2="${midY + oy}" stroke="#f8fafc" stroke-width="2" stroke-dasharray="${dash},${dash * 0.7}"/>`
      );
    }
    parts.push(
      `<line x1="50" y1="${midY - half}" x2="${width - 50}" y2="${midY - half}" stroke="#fff" stroke-width="3"/>`
    );
    parts.push(
      `<line x1="50" y1="${midY + half}" x2="${width - 50}" y2="${midY + half}" stroke="#fff" stroke-width="3"/>`
    );
  }

  // studs
  if (layerVisible("studs")) {
    for (let x = 70; x < width - 70; x += 36 * state.zoom) {
      parts.push(
        `<circle cx="${x}" cy="${midY - half}" r="2.2" fill="#fde68a"/>`
      );
      parts.push(
        `<circle cx="${x}" cy="${midY + half}" r="2.2" fill="#fde68a"/>`
      );
    }
  }

  // chainage ticks
  const step = lengthKm > 8 ? 1 : lengthKm > 3 ? 0.5 : 0.2;
  const startTick = Math.ceil(Math.min(from, to) / step) * step;
  for (let k = startTick; k <= Math.max(from, to) + 1e-9; k += step) {
    const x = kmToX(k, seg);
    if (x < 40 || x > width - 40) continue;
    parts.push(
      `<line x1="${x}" y1="${midY + half}" x2="${x}" y2="${midY + half + 10}" stroke="#334155" stroke-width="1.5"/>`
    );
    parts.push(
      `<text x="${x}" y="${midY + half + 24}" font-size="11" text-anchor="middle" fill="#0f172a" font-weight="700">${escapeHtml(fmtChainage(k))}</text>`
    );
  }

  // zebra / markings / signs
  if (layerVisible("signs")) {
    signs.forEach((s, idx) => {
      const x = kmToX(num(s.km), seg);
      if (s.kind === "zebra") {
        const w = Math.max(28, num(s.width_m, 6) * 4 * state.zoom);
        for (let i = 0; i < 8; i++) {
          parts.push(
            `<rect x="${x - w / 2 + i * (w / 8)}" y="${midY - half}" width="${w / 16}" height="${roadH}" fill="#facc15" opacity="0.95"/>`
          );
        }
        parts.push(
          `<g class="asset" data-kind="marking" data-idx="${idx}" style="cursor:pointer">
            <text x="${x}" y="${midY - half - 8}" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">${escapeHtml(s.code)}</text>
          </g>`
        );
        return;
      }
      if (s.kind === "lane" || s.kind === "edge") {
        const y = s.kind === "edge" ? midY - half - 28 : midY + 6;
        parts.push(
          `<g class="asset" data-kind="marking" data-idx="${idx}" style="cursor:pointer">
            <rect x="${x - 36}" y="${y - 12}" width="72" height="20" rx="4" fill="#fff" stroke="#64748b"/>
            <text x="${x}" y="${y + 2}" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">${escapeHtml(s.code)}</text>
          </g>`
        );
        return;
      }
      const above = s.side !== "right";
      const gy = above ? midY - half - 58 : midY + half + 48;
      const ly = above ? midY - half - 4 : midY + half + 4;
      parts.push(
        `<g class="asset" data-kind="sign" data-idx="${idx}" style="cursor:pointer">
          <line x1="${x}" y1="${ly}" x2="${x}" y2="${gy + (above ? 14 : -14)}" stroke="#475569" stroke-width="1.2"/>
          <g transform="translate(${x},${gy})">${signGlyph(s.kind, s.code)}</g>
          <text x="${x}" y="${gy + (above ? -20 : 28)}" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">${escapeHtml(s.combo || s.code)}</text>
        </g>`
      );
    });
  }

  // structures
  if (layerVisible("structures")) {
    tunnels.forEach((t, i) => {
      const x1 = kmToX(num(t.km_from, from), seg);
      const x2 = kmToX(num(t.km_to, t.km_from), seg);
      const left = Math.min(x1, x2);
      const w = Math.max(24, Math.abs(x2 - x1));
      parts.push(
        `<g class="asset" data-kind="tunnel" data-idx="${i}" style="cursor:pointer">
          <rect x="${left}" y="${midY - half - 10}" width="${w}" height="${roadH + 20}" fill="#0f172a" opacity="0.45" rx="4"/>
          <text x="${left + 6}" y="${midY - half - 16}" font-size="11" font-weight="700" fill="#0f172a">${escapeHtml(t.name || "Hầm")}</text>
        </g>`
      );
    });
    bridges.forEach((b, i) => {
      const x = kmToX(num(b.km, from), seg);
      parts.push(
        `<g class="asset" data-kind="bridge" data-idx="${i}" style="cursor:pointer">
          <rect x="${x - 9}" y="${midY - half - 6}" width="18" height="${roadH + 12}" fill="#1d4ed8" opacity="0.9" rx="2"/>
          <line x1="${x - 14}" y1="${midY + half + 12}" x2="${x + 14}" y2="${midY + half + 12}" stroke="#1e3a8a" stroke-width="3"/>
          <text x="${x}" y="${midY - half - 12}" font-size="10" fill="#1e3a8a" text-anchor="middle" font-weight="700">${escapeHtml((b.name || "").slice(0, 16))}</text>
        </g>`
      );
    });
  }

  // info band — thông số thật từ Excel
  if (layerVisible("bands")) {
    const y0 = height - 78;
    const pav = seg.moto_pavement || seg.pavement_type_moto_lane_id || "—";
    const bw = seg.carriageway_w || seg.total_width_carriageway || "—";
    const ds = seg.design_speed || "—";
    parts.push(
      `<rect x="50" y="${y0}" width="${width - 100}" height="62" fill="#fff" stroke="#cbd5e1" rx="4"/>`
    );
    parts.push(
      `<text x="62" y="${y0 + 18}" font-size="11" fill="#64748b">Tuần đường / BDTX — mặt cắt theo Excel (m)</text>`
    );
    parts.push(
      `<text x="62" y="${y0 + 38}" font-size="13" font-weight="700" fill="#0f172a">${escapeHtml(
        `${pav} • ${laneCount} làn • B=${bw} m • TK ${ds} km/h`
      )}</text>`
    );
    parts.push(
      `<text x="62" y="${y0 + 54}" font-size="11" fill="#475569">${escapeHtml(
        `Lề T/P ${shL || 0}/${shR || 0} m • Vỉa hè T/P ${swL || 0}/${swR || 0} m • Thô sơ ${nonM || 0} m`
      )}</text>`
    );
  }

  svg.setAttribute("width", width);
  svg.setAttribute("height", height);
  svg.innerHTML = parts.join("");

  svg.querySelectorAll(".asset").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      const kind = el.getAttribute("data-kind");
      const idx = Number(el.getAttribute("data-idx"));
      if (kind === "bridge") showAssetDetail(bridges[idx]);
      else if (kind === "tunnel") showAssetDetail(tunnels[idx]);
      else if (kind === "sign" || kind === "marking")
        showAssetDetail(signs[idx]);
    });
  });

  const view = state.viewKm != null ? state.viewKm : from;
  $("kmIndicator").textContent = `${fmtChainage(view)} / ${fmtChainage(to)}`;
  $("zoomLabel").textContent = `${Math.round(state.zoom * 100)}%`;

  if (state.viewKm != null) {
    const scroll = $("diagramScroll");
    const x = kmToX(state.viewKm, seg) - scroll.clientWidth / 2;
    scroll.scrollLeft = Math.max(0, x);
  }
}

function ensureMap() {
  if (leafletMap) return;
  leafletMap = L.map("leafletMap", { zoomControl: true });
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap",
  }).addTo(leafletMap);
  leafletAlignLayer = L.layerGroup().addTo(leafletMap);
  leafletLayer = L.layerGroup().addTo(leafletMap);
}

function toadoLatLng(row) {
  const lat = to_float_safe(
    row["Vĩ độ (Lat) WGS84"] ?? row.lat ?? row.Lat ?? row.LAT
  );
  const lng = to_float_safe(
    row["Kinh độ (Lon) WGS84"] ?? row.lng ?? row.Lon ?? row.LON
  );
  if (lat == null || lng == null) return null;
  return [lat, lng];
}

function to_float_safe(v) {
  if (v == null || v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

async function loadToadoAlignments() {
  if (state.toadoLoaded) return;
  try {
    const [bn, nb] = await Promise.all([
      fetch("toado_bac_nam.json").then((r) => r.json()),
      fetch("toado_nam_bac.json").then((r) => r.json()),
    ]);
    state.toadoBN = bn;
    state.toadoNB = nb;
    state.toadoLoaded = true;
  } catch (err) {
    console.warn("Không tải được tim tuyến (cần HTTP server):", err);
  }
}

function drawAlignment(rows, color) {
  if (!rows || !rows.length || !leafletAlignLayer) return;
  const latlngs = [];
  rows.forEach((row) => {
    const ll = toadoLatLng(row);
    if (ll) latlngs.push(ll);
  });
  if (latlngs.length < 2) return;
  // downsample for performance
  const step = Math.max(1, Math.floor(latlngs.length / 1500));
  const slim = latlngs.filter((_, i) => i % step === 0);
  L.polyline(slim, { color, weight: 3, opacity: 0.75 }).addTo(leafletAlignLayer);
}

async function renderMap() {
  ensureMap();
  leafletLayer.clearLayers();
  leafletAlignLayer.clearLayers();
  const seg = currentSegment();
  const points = [];

  await loadToadoAlignments();
  drawAlignment(state.toadoBN, "#0ea5e9");
  drawAlignment(state.toadoNB, "#f97316");

  const addMarker = (lat, lng, title, asset) => {
    if (lat == null || lng == null) return;
    const m = L.circleMarker([lat, lng], {
      radius: 8,
      color: asset.type === "tunnel" ? "#0f172a" : "#1d4ed8",
      fillColor: asset.type === "tunnel" ? "#334155" : "#3b82f6",
      fillOpacity: 0.9,
      weight: 2,
    }).bindTooltip(title);
    m.on("click", () => showAssetDetail(asset));
    m.addTo(leafletLayer);
    points.push([lat, lng]);
  };

  if (seg) {
    const { bridges, tunnels } = assetsForSegment(seg);
    bridges.forEach((b) =>
      addMarker(b.lat, b.lng, b.name || "Cầu", { ...b, type: "bridge" })
    );
    tunnels.forEach((t) =>
      addMarker(t.lat, t.lng, t.name || t.name_tunnel || "Hầm", {
        ...t,
        type: "tunnel",
      })
    );
    if (seg.lat && seg.lng) {
      addMarker(seg.lat, seg.lng, seg.long_route_name || "Điểm đầu đoạn", {
        ...seg,
        type: "segment",
        name: seg.long_route_name,
        note: "Điểm đầu đoạn tuyến",
      });
    }
  } else {
    BRIDGES_DATA.filter((b) => b.lat)
      .slice(0, 400)
      .forEach((b) =>
        addMarker(b.lat, b.lng, b.name, { ...b, type: "bridge" })
      );
  }

  setTimeout(() => {
    leafletMap.invalidateSize();
    if (points.length) {
      leafletMap.fitBounds(points, { padding: [40, 40], maxZoom: 14 });
    } else if (state.toadoBN && state.toadoBN.length) {
      const sample = state.toadoBN
        .map(toadoLatLng)
        .filter(Boolean)
        .slice(0, 200);
      if (sample.length)
        leafletMap.fitBounds(sample, { padding: [30, 30], maxZoom: 10 });
      else leafletMap.setView([16.5, 107.0], 7);
    } else {
      leafletMap.setView([16.5, 107.0], 7);
    }
  }, 80);

  if (!state.selected && seg) showSegmentSpecs(seg);
}

function setView(view) {
  state.view = view;
  $("tabDiagram").classList.toggle("active", view === "diagram");
  $("tabMap").classList.toggle("active", view === "map");
  $("diagramPanel").classList.toggle("hidden", view !== "diagram");
  $("mapView").classList.toggle("active", view === "map");
  $("diagramToolbar").classList.toggle("hidden", view !== "diagram");
  if (view === "map") renderMap();
  else renderDiagram();
}

function refreshUI() {
  rebuildRoadFilter();
  rebuildSegmentSelect();
  updateLayerBtn();
  updateDataStatus();
  if (state.view === "map") renderMap();
  else renderDiagram();
}

function gotoKm(raw) {
  const seg = currentSegment();
  if (!seg) return;
  const km = parseKm(raw);
  if (km == null) return;
  const a = Math.min(num(seg.km_from), num(seg.km_to));
  const b = Math.max(num(seg.km_from), num(seg.km_to));
  if (km < a - 0.5 || km > b + 0.5) {
    const list = filteredSegments();
    const idx = list.findIndex((s) => {
      const lo = Math.min(num(s.km_from), num(s.km_to));
      const hi = Math.max(num(s.km_from), num(s.km_to));
      return km >= lo - 0.01 && km <= hi + 0.01;
    });
    if (idx >= 0) {
      state.segmentIndex = idx;
      $("segmentSelect").value = String(idx);
    }
  }
  state.viewKm = km;
  state.selected = null;
  if (state.view === "diagram") renderDiagram();
  else renderMap();
}

function shiftKm(delta) {
  const seg = currentSegment();
  if (!seg) return;
  const from = num(seg.km_from);
  const to = num(seg.km_to);
  const dir = to >= from ? 1 : -1;
  const cur = state.viewKm != null ? state.viewKm : from;
  let next = cur + delta * 0.1 * dir; // 100m steps like patrol
  const lo = Math.min(from, to);
  const hi = Math.max(from, to);
  if (next < lo || next > hi) {
    const list = filteredSegments();
    const ni = state.segmentIndex + (delta > 0 ? 1 : -1);
    if (ni >= 0 && ni < list.length) {
      state.segmentIndex = ni;
      $("segmentSelect").value = String(ni);
      const s = list[ni];
      next =
        delta > 0
          ? Math.min(num(s.km_from), num(s.km_to))
          : Math.max(num(s.km_from), num(s.km_to));
    } else {
      next = Math.min(hi, Math.max(lo, next));
    }
  }
  state.viewKm = next;
  state.selected = null;
  renderDiagram();
}

function showStats() {
  const seg = currentSegment();
  const list = filteredSegments();
  const { bridges, tunnels } = assetsForSegment(seg || {});
  const totalLen = list.reduce(
    (s, x) => s + Math.abs(num(x.km_to) - num(x.km_from)),
    0
  );
  const segFields = seg
    ? Object.keys(seg).filter((k) => !k.startsWith("_") && !isEmptyVal(seg[k]))
        .length
    : 0;
  let html = `<p><strong>Full Excel đã nạp:</strong> ${SEGMENTS_DATA.length} đoạn • ${ROUTES_DATA.length} tuyến • ${BRIDGES_DATA.length} cầu • ${TUNNELS_DATA.length} hầm</p>`;
  html += `<p>Đang lọc: <strong>${list.length}</strong> đoạn • ~<strong>${totalLen.toFixed(1)}</strong> km</p>`;
  if (EMBEDDED_MANIFEST && EMBEDDED_MANIFEST.length) {
    html += `<table class="stat-table"><thead><tr><th>File</th><th>Bản ghi</th><th>Bytes</th></tr></thead><tbody>`;
    EMBEDDED_MANIFEST.forEach((m) => {
      html += `<tr><td>${escapeHtml(m.file)}</td><td>${m.records}</td><td>${Number(
        m.bytes
      ).toLocaleString()}</td></tr>`;
    });
    html += `</tbody></table>`;
  }
  if (seg) {
    html += `<p>Đoạn: <strong>${escapeHtml(seg.long_route_name || "")}</strong> — ${bridges.length} cầu, ${tunnels.length} hầm, <strong>${segFields}</strong> trường non-null trên dòng đoạn.</p>`;
    html += `<p style="font-size:12px;color:#64748b">Tim tuyến Bắc–Nam / Nam–Bắc (~3835 điểm/chiều) tải khi mở tab Bản đồ số. Biển/vạch ATGT: Excel chưa có — bật lớp demo nếu cần.</p>`;
  }
  $("statContent").innerHTML = html;
  $("statModal").classList.add("open");
}

function mapExcelRow(row) {
  const g = (...keys) => {
    for (const k of keys) {
      if (row[k] != null && row[k] !== "") return row[k];
    }
    return null;
  };
  return {
    road_name: g("road_name"),
    long_route_name: g("long_route_name"),
    km_from: parseKm(g("vitridiemdau-kmlytrinh", "km_from")),
    km_to: parseKm(g("vitridiemcuoi-kmlytrinh", "km_to")),
    prov_from: g("province_from_id"),
    town_from: g("town_from_id"),
    prov_to: g("province_to_id"),
    town_to: g("town_to_id"),
    road_class: g("road_class_id"),
    road_type: g("roadtype"),
    structure: g("road_structure_type_id"),
    direction: g("traffic_flow_direction_id"),
    actual_length: g("actual_length"),
    carriageway_w: g("total_width_carriageway"),
    design_speed: g("design_speed"),
    max_speed: g("max_service_speed"),
    min_speed: g("min_service_speed"),
    moto_lanes: g("number_moto_lane"),
    moto_lane_w: g("width_moto_lane"),
    moto_pavement: g("pavement_type_moto_lane_id"),
    unit: g("donvinhaplieu"),
    lat: null,
    lng: null,
  };
}

function sheetToObjects(sheet) {
  const rows = XLSX.utils.sheet_to_json(sheet, { defval: null, raw: true });
  return rows.filter((r) => {
    const name = r.road_name;
    if (!name) return false;
    if (String(name).includes("Tên")) return false;
    if (String(name) === "(4)" || String(name) === "4") return false;
    return true;
  });
}

function loadExcelFile(file) {
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const wb = XLSX.read(new Uint8Array(e.target.result), { type: "array" });
      const name = file.name.toLowerCase();
      if (name.includes("cầu") || name.includes("cau") || wb.SheetNames.includes("Cầu")) {
        const sh = wb.Sheets["Cầu"] || wb.Sheets[wb.SheetNames[0]];
        BRIDGES_DATA = sheetToObjects(sh)
          .map((r) => ({
            type: "bridge",
            road_name: r.road_name,
            long_route_name: r.long_route_name,
            name: r.name || r.name_of_route_asset,
            km: parseKm(r["lytrinh-kmlytrinh"] || r["vitridiemdau-kmlytrinh"]),
            province: r.tinhthanhpho || r.province_from_id,
            commune: r.xaphuong || r.town_from_id,
            road_type: r.roadtype,
            lat: null,
            lng: null,
          }))
          .filter((b) => b.name && typeof b.road_name === "string");
        alert(`Đã nạp ${BRIDGES_DATA.length} cầu`);
      } else if (name.includes("hầm") || name.includes("ham") || wb.SheetNames.includes("Hầm")) {
        const sh = wb.Sheets["Hầm"] || wb.Sheets[wb.SheetNames[0]];
        TUNNELS_DATA = sheetToObjects(sh)
          .map((r) => ({
            type: "tunnel",
            road_name: r.road_name,
            long_route_name: r.long_route_name,
            name: r.name_tunnel || r.name,
            km_from: parseKm(r["km_from-kmlytrinh"]),
            km_to: parseKm(r["km_to-kmlytrinh"]),
            km: parseKm(r["km_from-kmlytrinh"]),
            length: r.length_tunnel,
            width: r.chieurong,
            province: r.province_from_id,
            commune: r.town_from_id,
            lat: null,
            lng: null,
          }))
          .filter((t) => t.name && typeof t.road_name === "string");
        alert(`Đã nạp ${TUNNELS_DATA.length} hầm`);
      } else {
        const shName =
          wb.SheetNames.find(
            (n) =>
              n.toLowerCase().includes("đoạn") ||
              n.toLowerCase().includes("doan")
          ) || wb.SheetNames[0];
        const mapped = sheetToObjects(wb.Sheets[shName])
          .map(mapExcelRow)
          .filter((s) => s.road_name && s.km_from != null);
        if (!mapped.length) {
          alert("Không tìm thấy đoạn tuyến hợp lệ.");
          return;
        }
        SEGMENTS_DATA = mapped;
        state.segmentIndex = 0;
        state.viewKm = null;
        alert(`Đã nạp ${SEGMENTS_DATA.length} đoạn từ "${shName}"`);
      }
      state.selected = null;
      refreshUI();
    } catch (err) {
      console.error(err);
      alert("Lỗi đọc Excel: " + err.message);
    }
  };
  reader.readAsArrayBuffer(file);
}

function bindUI() {
  $("tabDiagram").addEventListener("click", () => setView("diagram"));
  $("tabMap").addEventListener("click", () => setView("map"));

  $("roadFilter").addEventListener("change", (e) => {
    state.roadFilter = e.target.value;
    state.segmentIndex = 0;
    state.viewKm = null;
    state.selected = null;
    rebuildSegmentSelect();
    refreshUI();
  });
  $("segmentSelect").addEventListener("change", (e) => {
    state.segmentIndex = Number(e.target.value) || 0;
    state.viewKm = null;
    state.selected = null;
    refreshUI();
  });
  $("prevKmBtn").addEventListener("click", () => shiftKm(-1));
  $("nextKmBtn").addEventListener("click", () => shiftKm(1));
  $("gotoKmBtn").addEventListener("click", () =>
    gotoKm($("gotoKmInput").value)
  );
  $("gotoKmInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") gotoKm(e.target.value);
  });
  $("zoomInBtn").addEventListener("click", () => {
    state.zoom = Math.min(3, state.zoom + 0.15);
    renderDiagram();
  });
  $("zoomOutBtn").addEventListener("click", () => {
    state.zoom = Math.max(0.35, state.zoom - 0.15);
    renderDiagram();
  });
  $("layerBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    $("layerPanel").classList.toggle("open");
  });
  document.addEventListener("click", () =>
    $("layerPanel").classList.remove("open")
  );
  $("layerPanel").addEventListener("click", (e) => e.stopPropagation());
  document.querySelectorAll(".layer-chk").forEach((chk) => {
    chk.addEventListener("change", () => {
      state.layers[chk.value] = chk.checked;
      updateLayerBtn();
      renderDiagram();
    });
  });
  $("statBtn").addEventListener("click", showStats);
  $("excelInput").addEventListener("change", (e) => {
    const f = e.target.files && e.target.files[0];
    if (f) loadExcelFile(f);
    e.target.value = "";
  });

  const sc = $("diagramScroll");
  let dragging = false,
    sx = 0,
    sl = 0;
  sc.addEventListener("mousedown", (e) => {
    dragging = true;
    sx = e.pageX;
    sl = sc.scrollLeft;
  });
  window.addEventListener("mouseup", () => {
    dragging = false;
  });
  window.addEventListener("mousemove", (e) => {
    if (!dragging) return;
    sc.scrollLeft = sl - (e.pageX - sx);
  });
}

/** Prefer QL.1 đoạn quanh Km667–669 như ảnh mẫu tuần đường. */
function pickDemoSegment() {
  state.roadFilter = "QL.1";
  const list = SEGMENTS_DATA.filter((s) => s.road_name === "QL.1");
  const local = list.findIndex((s) => {
    if (String(s.long_route_name || "").includes("BOT")) return false;
    const lo = Math.min(num(s.km_from), num(s.km_to));
    const hi = Math.max(num(s.km_from), num(s.km_to));
    return lo <= 669 && hi >= 667;
  });
  state.segmentIndex = local >= 0 ? local : 0;
  state.viewKm = local >= 0 ? 669.114 : null;
}

bindUI();
pickDemoSegment();
refreshUI();
