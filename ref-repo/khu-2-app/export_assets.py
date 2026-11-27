# -*- coding: utf-8 -*-
"""Export FULL Excel rows for Khu 2 app (all columns + normalized helpers)."""
import json
import re
from pathlib import Path

import openpyxl
from pyproj import CRS, Transformer

VN2000_105 = CRS.from_proj4(
    "+proj=tmerc +lat_0=0 +lon_0=105 +k=0.9999 +x_0=500000 +y_0=0 "
    "+ellps=WGS84 +towgs84=-191.90441429,-39.30318279,-111.45032835,"
    "-0.00928836,0.01975479,-0.00427372,0.252906278 +units=m +no_defs"
)
TO_WGS84 = Transformer.from_crs(VN2000_105, "EPSG:4326", always_xy=True)

META_SKIP = {
    "parentid",
    "Tên tài sản",
    "Đơn vị cung cấp dữ liệu",
    "Thời gian cung cấp dữ liệu",
}


def parse_km(v):
    if v is None or v == "":
        return None
    if isinstance(v, (int, float)):
        return float(v)
    s = str(v).strip().replace(",", ".")
    plus = re.match(r"^\s*(\d+)\+(\d+)\s*$", s)
    if plus:
        return int(plus.group(1)) + int(plus.group(2)) / 1000.0
    m = re.search(r"[-+]?\d*\.?\d+", s)
    return float(m.group()) if m else None


def to_float(v):
    if v is None or v == "":
        return None
    try:
        return float(v)
    except (TypeError, ValueError):
        return None


def normalize_wgs84(x, y):
    a, b = to_float(x), to_float(y)
    if a is None or b is None:
        return None, None

    def in_vn(lat, lng):
        return 8.0 <= lat <= 24.5 and 102.0 <= lng <= 110.5

    if in_vn(a, b):
        return round(a, 6), round(b, 6)
    if in_vn(b, a):
        return round(b, 6), round(a, 6)
    if 400_000 < a < 800_000 and 1_500_000 < b < 2_600_000:
        lng, lat = TO_WGS84.transform(a, b)
        if in_vn(lat, lng):
            return round(lat, 6), round(lng, 6)
    if 400_000 < b < 800_000 and 1_500_000 < a < 2_600_000:
        lng, lat = TO_WGS84.transform(b, a)
        if in_vn(lat, lng):
            return round(lat, 6), round(lng, 6)
    return None, None


def dump(path, obj):
    Path(path).write_text(
        json.dumps(obj, ensure_ascii=False, default=str), encoding="utf-8"
    )
    size = Path(path).stat().st_size
    print(f"  wrote {path} ({size:,} bytes)")


def sheet_headers(ws):
    return [ws.cell(1, c).value for c in range(1, ws.max_column + 1)]


def row_dict(ws, r, headers):
    out = {}
    for c, h in enumerate(headers, 1):
        if not h:
            continue
        out[str(h)] = ws.cell(r, c).value
    return out


def is_junk_road_name(v):
    if v is None:
        return True
    s = str(v).strip()
    if not s or s in ("road_name", "(4)", "4"):
        return True
    if "Tên" in s and ("cao tốc" in s or "quốc lộ" in s or "tài sản" in s):
        return True
    return False


def export_segments():
    print("=== Thông tin đoạn tuyến (FULL) ===")
    wb = openpyxl.load_workbook("Tuyến Khu 2.xlsx", data_only=True)
    ws = wb["Thông tin đoạn tuyến"]
    headers = sheet_headers(ws)
    segs = []
    for r in range(10, ws.max_row + 1):
        raw = row_dict(ws, r, headers)
        if is_junk_road_name(raw.get("road_name")):
            continue
        lat, lng = normalize_wgs84(
            raw.get("from_coordinatex"), raw.get("from_coordinatey")
        )
        lat_to, lng_to = normalize_wgs84(
            raw.get("to_coordinatex"), raw.get("to_coordinatey")
        )
        # helpers for app (keep legacy short names + full raw)
        raw["_km_from"] = parse_km(raw.get("vitridiemdau-kmlytrinh"))
        raw["_km_to"] = parse_km(raw.get("vitridiemcuoi-kmlytrinh"))
        raw["_lat"] = lat
        raw["_lng"] = lng
        raw["_lat_to"] = lat_to
        raw["_lng_to"] = lng_to
        # aliases used by current UI
        raw["km_from"] = raw["_km_from"]
        raw["km_to"] = raw["_km_to"]
        raw["lat"] = lat
        raw["lng"] = lng
        raw["lat_to"] = lat_to
        raw["lng_to"] = lng_to
        raw["prov_from"] = raw.get("province_from_id")
        raw["town_from"] = raw.get("town_from_id")
        raw["prov_to"] = raw.get("province_to_id")
        raw["town_to"] = raw.get("town_to_id")
        raw["road_class"] = raw.get("road_class_id")
        raw["road_type"] = raw.get("roadtype")
        raw["structure"] = raw.get("road_structure_type_id")
        raw["embankment"] = raw.get("embankment_type_id")
        raw["direction"] = raw.get("traffic_flow_direction_id")
        raw["carriageway_w"] = raw.get("total_width_carriageway")
        raw["moto_lanes"] = raw.get("number_moto_lane")
        raw["moto_lane_w"] = raw.get("width_moto_lane")
        raw["moto_pavement"] = raw.get("pavement_type_moto_lane_id")
        raw["max_speed"] = raw.get("max_service_speed")
        raw["min_speed"] = raw.get("min_service_speed")
        raw["treated_shoulder_w"] = raw.get("treated_shoulder_width")
        raw["non_treated_shoulder_w"] = raw.get("non_treated_shoulder_width")
        raw["right_treated_shoulder_w"] = raw.get("right_treated_shoulder_width")
        raw["right_non_treated_shoulder_w"] = raw.get(
            "right_non_treated_shoulder_width"
        )
        raw["left_sidewalk_w"] = raw.get("width_left_sidewalk")
        raw["right_sidewalk_w"] = raw.get("width_right_sidewalk")
        raw["left_sidewalk_mat"] = raw.get("material_type_left_sidewalk")
        raw["right_sidewalk_mat"] = raw.get("material_type_right_sidewalk")
        raw["treated_shoulder_mat"] = raw.get("treated_shoulder_material_type_id")
        raw["right_treated_shoulder_mat"] = raw.get(
            "right_treated_shoulder_material_type_id"
        )
        raw["non_moto"] = raw.get("non_moto_lane")
        raw["non_moto_lanes"] = raw.get("number_non_moto_lane")
        raw["non_moto_w"] = raw.get("width_non_moto_lane")
        raw["non_moto_pavement"] = raw.get("pavement_type_non_moto_lane_id")
        raw["emergency"] = raw.get("emergency_lane")
        raw["emergency_lanes"] = raw.get("number_emergency_lane")
        raw["emergency_w"] = raw.get("width_emergency_lane")
        raw["terrain"] = raw.get("terrain_classification_id")
        raw["unit"] = raw.get("donvinhaplieu")
        segs.append(raw)
    dump("segments_data.json", segs)
    print(f"  rows {len(segs)} cols~{len(headers)} with_coords {sum(1 for s in segs if s.get('lat'))}")


def export_routes():
    print("=== Thông tin tuyến (FULL) ===")
    wb = openpyxl.load_workbook("Tuyến Khu 2.xlsx", data_only=True)
    ws = wb["Thông tin tuyến"]
    headers = sheet_headers(ws)
    rows = []
    for r in range(10, ws.max_row + 1):
        raw = row_dict(ws, r, headers)
        if is_junk_road_name(raw.get("road_name")):
            continue
        raw["km_from"] = parse_km(raw.get("km_from-kmlytrinh"))
        raw["km_to"] = parse_km(raw.get("km_to-kmlytrinh"))
        rows.append(raw)
    dump("routes_data.json", rows)
    print(f"  rows {len(rows)}")


def export_bridges():
    print("=== Cầu (FULL) ===")
    wb = openpyxl.load_workbook("Cầu Khu 2.xlsx", data_only=True)
    ws = wb["Cầu"]
    headers = sheet_headers(ws)
    out = []
    for r in range(1, ws.max_row + 1):
        raw = row_dict(ws, r, headers)
        rn, name = raw.get("road_name"), raw.get("name")
        if not isinstance(rn, str) or not isinstance(name, str):
            continue
        if is_junk_road_name(rn) or name in ("name", "(7)") or "Tên" in name:
            continue
        lat, lng = normalize_wgs84(
            raw.get("from_coordinatex") or raw.get("from_coordinatex1"),
            raw.get("from_coordinatey") or raw.get("from_coordinatey1"),
        )
        raw["type"] = "bridge"
        raw["km"] = parse_km(
            raw.get("lytrinh-kmlytrinh") or raw.get("vitridiemdau-kmlytrinh")
        )
        raw["km_to"] = parse_km(raw.get("vitridiemcuoi-kmlytrinh"))
        raw["lat"] = lat
        raw["lng"] = lng
        raw["province"] = raw.get("tinhthanhpho") or raw.get("province_from_id")
        raw["commune"] = raw.get("xaphuong") or raw.get("town_from_id")
        raw["road_type"] = raw.get("roadtype")
        out.append(raw)
    dump("bridges_data.json", out)
    print(f"  rows {len(out)} with_coords {sum(1 for b in out if b.get('lat'))}")


def export_tunnels():
    print("=== Hầm (FULL) ===")
    wb = openpyxl.load_workbook("Hầm Khu 2.xlsx", data_only=True)
    ws = wb["Hầm"]
    headers = sheet_headers(ws)
    out = []
    for r in range(1, ws.max_row + 1):
        raw = row_dict(ws, r, headers)
        rn, name = raw.get("road_name"), raw.get("name_tunnel")
        if not isinstance(rn, str) or not isinstance(name, str):
            continue
        if is_junk_road_name(rn) or "Tên" in name:
            continue
        lat, lng = normalize_wgs84(
            raw.get("from_coordinatex"), raw.get("from_coordinatey")
        )
        raw["type"] = "tunnel"
        raw["name"] = name
        raw["km_from"] = parse_km(raw.get("km_from-kmlytrinh"))
        raw["km_to"] = parse_km(raw.get("km_to-kmlytrinh"))
        raw["km"] = raw["km_from"]
        raw["length"] = raw.get("length_tunnel")
        raw["width"] = raw.get("chieurong") or raw.get("width_tunnel")
        raw["height"] = raw.get("chieucaoham") or raw.get("height_tunnel")
        raw["lat"] = lat
        raw["lng"] = lng
        raw["province"] = raw.get("province_from_id")
        raw["commune"] = raw.get("town_from_id")
        out.append(raw)
    dump("tunnels_data.json", out)
    print(f"  rows {len(out)} with_coords {sum(1 for t in out if t.get('lat'))}")


def export_sheet_as_objects(path, sheet_name, out_file, start_row=1, name_key=None):
    wb = openpyxl.load_workbook(path, data_only=True)
    ws = wb[sheet_name]
    headers = sheet_headers(ws)
    # detect header row if first row empty-ish
    rows = []
    for r in range(start_row, ws.max_row + 1):
        raw = row_dict(ws, r, headers)
        vals = [v for k, v in raw.items() if v not in (None, "")]
        if len(vals) < 2:
            continue
        rows.append(raw)
    dump(out_file, rows)
    print(f"  {sheet_name}: {len(rows)} rows")
    return rows


def export_toado():
    print("=== Tọa độ tim tuyến ===")
    path = "Toa_do_tim_tuyen_cao_toc_BN_Khu2_Km387-Km740885.xlsx"
    wb = openpyxl.load_workbook(path, data_only=True)

    def export_named(sheet, out, header_row=1):
        ws = wb[sheet]
        # rebuild headers from header_row
        headers = [ws.cell(header_row, c).value for c in range(1, ws.max_column + 1)]
        rows = []
        for r in range(header_row + 1, ws.max_row + 1):
            raw = {}
            empty = True
            for c, h in enumerate(headers, 1):
                if not h:
                    continue
                v = ws.cell(r, c).value
                raw[str(h)] = v
                if v not in (None, ""):
                    empty = False
            if empty:
                continue
            rows.append(raw)
        dump(out, rows)
        print(f"  {sheet}: {len(rows)}")
        return rows

    # Preview first sheet headers
    for sheet in wb.sheetnames[:3]:
        ws = wb[sheet]
        print(
            "  hdr",
            sheet,
            [ws.cell(1, c).value for c in range(1, min(12, ws.max_column + 1))],
        )

    export_named("Neo lý trình", "toado_neo_lytrinh.json")
    export_named("Nút giao", "toado_nut_giao.json")
    export_named("Tách-Nhập làn", "toado_tach_nhap_lan.json")
    export_named("Cầu-Hầm", "toado_cau_ham.json")
    export_named("Dự án thành phần", "toado_du_an.json")
    # large alignment polylines — keep full
    export_named("Chiều Bắc-Nam", "toado_bac_nam.json")
    export_named("Chiều Nam-Bắc", "toado_nam_bac.json")
    # branches can be large
    export_named("Nhánh nút giao", "toado_nhanh_nut_giao.json")


def write_manifest():
    files = sorted(Path(".").glob("*_data.json")) + sorted(Path(".").glob("toado_*.json"))
    # also routes
    files = sorted({p.name for p in Path(".").glob("*.json") if p.name.endswith("_data.json") or p.name.startswith("toado_")})
    manifest = []
    for name in files:
        p = Path(name)
        if not p.exists():
            continue
        try:
            data = json.loads(p.read_text(encoding="utf-8"))
            n = len(data) if isinstance(data, list) else 1
        except Exception:
            n = -1
        manifest.append({"file": name, "bytes": p.stat().st_size, "records": n})
    dump("data_manifest.json", manifest)
    print("=== MANIFEST ===")
    for m in manifest:
        print(f"  {m['file']}: {m['records']} rec, {m['bytes']:,} B")


if __name__ == "__main__":
    export_segments()
    export_routes()
    export_bridges()
    export_tunnels()
    export_toado()
    write_manifest()
