# PO requirement — ban-do-tuan (Bản đồ tuần · mobile · packKind=map)

| | |
|---|---|
| feature | `ban-do-tuan` |
| title | [Mobile] Bản đồ tuần |
| role | `po` · `/agent-po-mobile` |
| packKind | **`map`** |
| changeScope | `new_page` · map-only · **cấm** typed CRUD |
| lane | mobile (iOS + Android) · **cấm** mfeStdUrl · **cấm** WebView |
| prior | data_analy **confirmed** · hash skip · control-hint + real-data + action-tree |
| taskId | `task_c8c79eaa` |
| autoApprove | ON |
| e2eQa | ON (queued `/agent-qa*` — **cấm** e2e ở role PO) |
| generatedAt | `2026-11-18T19:45:00.000Z` |

## 1. Goal / DoD

User mở `/ban-do-tuan` từ hub Tuần đường → thấy **ca đang chạy** trên MapLibre clip (MVT live), basemap Tiêu chuẩn/Vệ tinh, legend isolate, locate me-dot, next-card từ plan-points, CTA **Ghim vị trí hiện tại** (GPS + opt chainage GET), trailing **Ghi điểm tuần** → sibling sheet. Overlay thật từ Patrol+Gis · **cấm** fake pins khi BFF OK.

**DoD (PASS):** map mở + ca/pin/overlay thật · dual chrome iOS/Android · empty/fail → toast + map vẫn mở · không invent API / ERP / Fit chip / draw tools.

## 2. changeScope & OUT

| In | Out |
|----|-----|
| Native screen `/ban-do-tuan` · MapLibre clip | invent `api/v1/ban-do-tuan` |
| GET sessions · check-ins · plan-points · gis/tiles · opt gis/chainage | typed CRUD / POST check-in trên slug map |
| Basemap · legend · locate · next-card · Ghim · toast | Fit / Toàn tuyến chip · OSM.org / Esri / Google |
| Peer reuse `patrol-map` APIs/chrome | fork DTO · overwrite peer owner · WebView · ERP.* · drawings* · asset geojson overlay · TS layer |

## 3. Decisions (autoApprove · đóng open Q analy)

| Q | Decision | Owner |
|---|----------|--------|
| Chainage on Ghim vs sibling | **Ghim** = GPS pin + **opt** `GET gis/chainage` label km (fail → toast · giữ GPS). **Editable chainage + POST check-in** chỉ sibling `tuan-duong-diem-tuan` / check-in sheet. | PO → Design |
| Slug alias vs `patrol-map` | **`ban-do-tuan` owns** product route `/ban-do-tuan` this pack. Peer `patrol-map` = **shared_action reuse** same overlay BFF/chrome · **cấm** fork · **cấm** re-enqueue peer. | PO |

## 4. Screens / zones (BDT-*)

| Zone | id | VN | controlHint | Device notes |
|------|----|----|-------------|--------------|
| TopBar leading | BDT-01 | Tuần đường | BackButton | iOS chevron · Android back icon · pop hub |
| TopBar title | BDT-02 | Ca đang chạy | NavTitle | fixed · empty → copy empty ca |
| TopBar trailing | BDT-03 | Ghi điểm tuần | TextButton | → sibling sheet · **cấm** embed |
| Map host | BDT-04 | Bản đồ | Map | MapLibre full fill R1–R4 · live MVT |
| Next card | BDT-05 | Điểm tiếp theo + title | Text overlay | plan-points / Route · hide nếu empty |
| Primary | BDT-06 | Ghim vị trí hiện tại | PrimaryButton | GPS required · opt chainage GET |
| Basemap chips | BDT-07 | Tiêu chuẩn · Vệ tinh | Chip | clip only · **cấm** OSM.org EN |
| Locate | BDT-08 | Vị trí của tôi | Chip/FAB | me-dot · deny toast · **cấm** Fit |
| Legend | BDT-09 | Tất cả · Hành trình · Đã ghi · Kế tiếp | Chip | local isolate |
| Me popup | BDT-10 | Vị trí của bạn | MapPopup | GPS decimals |
| Toast | BDT-11 | (lỗi mạng / no-ca / GPS deny) | Toast | map **vẫn mở** |

Entry (parent, không control riêng): hub `Tiếp tục bản đồ` / `Bản đồ ca` → `ban-do-tuan`.

## 5. Action tree (1 action = 1 feature · GAP-MOB-ACT)

```
tuan-duong / patrol-home
├── ban-do-tuan                 ← THIS · map · enqueue this pack
│   ├── chrome same-slug        ← basemap/legend/locate/Ghim/GET · cấm enqueue
│   ├── tuan-duong (back)       ← reuse hub · cấm enqueue
│   └── tuan-duong-diem-tuan    ← Ghi điểm tuần · sibling · cấm embed/start từ PO
├── patrol-map                  ← peer reuse · cấm re-enqueue
└── ban-do                      ← sibling asset map · không CTA từ đây
```

| feature | action | kind | enqueue |
|---------|--------|------|---------|
| `ban-do-tuan` | Bản đồ ca | map | **this** |
| chrome/GET/Ghim | same-slug | — | **không** |
| `tuan-duong-diem-tuan` | Ghi điểm tuần | sibling | **không** (PO) |
| `patrol-map` | peer overlay | reuse | **không** |

## 6. Real-data bind (cite analy §A+§B · hash skip)

| uiField | Bind | empty/error |
|---------|------|-------------|
| mapHost | GET `patrol/sessions` + `gis/tiles` | empty overlay · toast · map mở |
| overlayTrack | plan-points / route bake | hide layer |
| overlayDone | GET `…/check-ins` | hide |
| overlayNext + nextTitle | GET `…/plan-points` | hide card |
| meDot / locateMe | device GPS | deny toast · **cấm** fake |
| pinHere | GPS + opt `gis/chainage` | toast · giữ pin |
| lg* | local isolate | default Tất cả |
| navCheckin | navigate sibling | — |

Prefix: `mobile-bff/api/v1` · BE `Linm.RMMS.WebService` Patrol+Gis · **cấm** invent path.

## 7. Device AC (iOS + Android · dual)

| ID | Given | When | Then |
|----|-------|------|------|
| AC-BDT-01 | Hub có ca | Tap Bản đồ ca | Mở `/ban-do-tuan` · title Ca đang chạy · map live |
| AC-BDT-02 | BFF OK · có check-ins/plan | Appear | Overlay track/done/next đúng GET · **không** hardcode |
| AC-BDT-03 | Basemap | Tap Vệ tinh / Tiêu chuẩn | Clip sat/std · **không** OSM.org |
| AC-BDT-04 | GPS allow | Tap Vị trí của tôi | me-dot + optional popup · **không** Fit chip |
| AC-BDT-05 | GPS deny | Locate / Ghim | Toast deny · map mở · **cấm** fake coord |
| AC-BDT-06 | GPS OK | Tap Ghim | Pin tại GPS · opt chainage label · **không** POST check-in |
| AC-BDT-07 | Legend | Isolate Hành trình/Đã ghi/Kế tiếp | Chỉ layer chọn · Tất cả = full |
| AC-BDT-08 | Plan next | Có điểm kế | Next card km/địa danh |
| AC-BDT-09 | No ca / GET fail | Appear | Empty overlay + toast · map vẫn mở |
| AC-BDT-10 | Trailing | Tap Ghi điểm tuần | Navigate sibling sheet · **không** embed |
| AC-BDT-11 | Back | Tap Tuần đường | Pop hub |
| AC-BDT-12 | Dual | Same AC | iOS 6.9" + Android emulator · chrome parity (Back icon khác platform OK) |
| AC-BDT-13 | Offline mid-session | Tile/GET fail | Toast · keep last/empty overlay · map mở |
| AC-BDT-OUT | — | — | **FAIL** nếu invent API · ERP · WebView · Fit chip · draw · fake pins khi BFF OK |

## 8. Non-functional / OMS map (R1–R11 cite)

- R1 live map · R2 clip BFF only · R3–R4e full fill · R5–R5b zoom/sat · R6–R7c pins/popup · R8–R9 track bake from GET · R10–R11 overlay z / fit load (**không** Fit chip UI) · R-LEAVE N/A dirty (map view-only P1).
- Offline: GET fail → empty + toast · map mở.
- Auth: Bearer Keychain/Encrypted · Patrol + Gis GET.

## 9. Handoff → Design

| Field | Value |
|-------|-------|
| write next | `ui/design.md` · `ui/ux-analy.md` · prototype ios/android |
| controlHint | BDT-01..11 · dual chrome table analy |
| open | **none** (chainage + slug closed §3) |
| OUT | Fit chip · embed check-in · invent path |
| cấm | start Dev/SA/QA trong task PO · e2e / start:std |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T19:45:00.000Z |
| versionGate | ok |
| contentHash | sha256:ban-do-tuan-po-requirement-20261118 |
| status | done |
| taskId | `task_c8c79eaa` |
| priorAnalyHash | sha256:ban-do-tuan-control-hint-20261118 · sha256:ban-do-tuan-real-data-20261118 |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
