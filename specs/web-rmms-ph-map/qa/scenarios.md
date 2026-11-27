# QA — Scenarios — web-rmms-ph-map

> Status: **pass** · role `qa` · `/agent-qa` · task `task_6fdf15a5`  
> skillVersion: `2026.09.05.03` · writtenAt: `2026-11-14T05:40:00.000Z`  
> contentHash: `sha256:53fa109a4eb246b47d118cf19335943e956e8da757ebb6b88d73ed6de4dcf85e`  
> method: `e2e runtime · start:std + docker + yarn e2e-qa` (+ phone-map steps: chip Vệ tinh · locate/marker)  
> e2eQa=ON · autoApprove=ON · **cấm** `phase=done` · next=`/agent-review*`

| | |
|--|--|
| Feature | `web-rmms-ph-map` |
| Title | Bản đồ số & tra cứu thông tin |
| Role | `qa` |
| packKind | `map` |
| changeScope | `edit_page` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-map` |
| productRoute | `/cuc/ban-do-so` |
| peerStdUrl | `http://localhost:9301/web-rmms-gis` |
| testid | `cuc-ban-do-so` |
| BE | `D:/AI-QLBD/Linm.RMMS.WebService` · Gis wire-only |

## Scope

- Mobile Map RO Full ≤430 · Leave dirty search → LeaveConfirmModal · Live Gis clip
- Hub map → `/cuc/ban-do-so` · std `/web-rmms-ph-map`
- Zones PH-00 · PH-HUB · PH-01…06 · PH-AUTH · Leave

## T-QA checklist

| id | Result | Notes |
|----|--------|-------|
| T-QA-MAP-01 | **PASS** | mfeStdUrl → product map · Live Leaflet VN (S1/QA-20) |
| T-QA-MAP-02 | **PASS** | Chip Tiêu chuẩn/Vệ tinh · S1 Vệ tinh active · sat style |
| T-QA-MAP-03 | **PASS** (static+code) | LeaveConfirmModal wired dirty search · 0 native alert |
| T-QA-MAP-04 | **PASS** (RO) | phonePublic · no write CTA P1 |
| T-QA-VI-ENC-01 | **PASS** | Title/search/chips UTF-8 · no mojibake |
| T-QA-RESP-01 | **PASS** | Phone chrome · map fill · bottom nav |
| T-QA-DEMO-01 | **PASS** | No CREATE/stub/demo note |
| T-QA-HIST-01 | **PASS** | LeaveConfirmModal only |
| T-QA-MAP-OMS | **PASS** | R1 live · R2 clip chips · R11 fit clip · no OSM.org |

## E2E cases

| Case | Scenario | Expect | Actual | Evidence |
|------|----------|--------|--------|----------|
| S0 | Mở Bản đồ số | testid `cuc-ban-do-so` · chrome VN · no crash | **PASS** · chrome+search+chips (tiles may still paint) | ![S0](screens/S0.png) |
| S1 | Đổi basemap Vệ tinh | Distinct · sat active · Live map | **PASS** · Vệ tinh selected · map VN Live | ![S1](screens/S1.png) |
| QA-20 | Locate / marker RO | Distinct bytes · no /new · no crash | **PASS** · hash ≠ S1 · Live sat · no overlay | ![QA-20](screens/QA-20.png) |

## Scenario / Expect / Actual

| Scenario | Expect | Actual |
|----------|--------|--------|
| Cán bộ mở bản đồ số phone | Map Live + title tiếng Việt + chips | **Aligned** — S1/QA-20 Live VN; S0 early paint |
| Đổi Vệ tinh | Chip active · clip sat | **Aligned** |
| Không crash / blank / demo note | No red overlay · no black · no CREATE | **Aligned** |

## Runtime

| Step | Status | Notes |
|------|--------|-------|
| docker compose up -d | **PASS** | postgres · api · bff Running |
| yarn start:std :9301 | **PASS** | webpack serve standalone |
| e2e-qa S0,S1,QA-20 | **PASS** | Default mapLike GIS-side selectors **N/A** phonePublic → phone steps (Vệ tinh · locate/marker) |
| Read PNG visual | **PASS** | Distinct hashes · no CRASH/BLANK/DUP |

## Gaps

- (none P1) · Note: CLI default `mapLike` S1 expects `gis-side-tab-*` (desk GIS) — phonePublic dùng chip/locate steps.
- Note: S0 capture có thể trước khi tiles paint; S1/QA-20 xác nhận Live.

## Verdict

- **PASS** · handoff Review · STATUS `phase=review` · **cấm** `phase=done`
