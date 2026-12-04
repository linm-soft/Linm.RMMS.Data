# Design — cuc-tuan-tuan-duong-detail (mobile · Cục · Chi tiết tuần đường)

| Field | Value |
|-------|-------|
| feature | `cuc-tuan-tuan-duong-detail` |
| title | [Design] [Mobile] [Cục · Tuần đường] -> Chi tiết tuần đường |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_417dbc02`) |
| packKind | **`sheet`** (PO + analy) |
| changeScope | `new_page` (native) · web PatrolRoadDetailPage live RO |
| formPattern | **N/A** (sheet detail RO · no submit · hide-null) |
| real_view_parity | `v1` · native dual · peerStdUrl **—** · **cấm** mfeStdUrl |
| stack | `native_dual` |
| kit_missing_confirm | **N/A** — reuse `LinmTopBar` · `LinmDetailField` · `LinmSecondaryButton` · EmptyChrome · Toast |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/ui/prototype/ios/index.html#sc-cuc-tuan-tuan-duong-detail` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/ui/prototype/android/index.html#sc-cuc-tuan-tuan-duong-detail` |
| peerStdUrl | — (native · **cấm** mfeStdUrl) · peer visual = web `PatrolRoadDetailPage` `PH-10` |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| html-map | `ui/html-to-native-map.md` |
| prior · po | `confirmed` · `po/requirement.md` · compact `handoff/po-compact.md` |
| prior · data_analy | `confirmed` · contentHash `sha256:a3daad73d57df517bba7406fb815b82c5cb3746845fcc283a6eac8c2e5145149` · **hash skip** · **cấm** re-scan |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / start:std ở role này |
| updatedAt | `2026-11-19T01:10:00.000Z` |
| taskId | `task_417dbc02` |

## 0. Context & Demo (hash skip — **cấm** re-scan)

| ID | Path | Notes |
|----|------|-------|
| DA | `_data-analy/cuc-tuan-tuan-duong-detail-control-hint.md` · `…-real-data.md` · `…-action-tree.md` · `…-bff-endpoints.md` | inventory + bind §A+§B · **GAP-DES-DEMO-RESCAN-01** |
| PO | `po/requirement.md` · `handoff/po-compact.md` | Sheet RO · Leave N/A · hide-null |
| CTX | `docs/context/features/cuc-tuan-tuan-duong-detail.md` | SSOT |
| DEM | `ui/prototype/{ios,android}/index.html` `#sc-cuc-tuan-tuan-duong-detail` | UI ref · runtime = GET |
| PARENT | `cuc-tuan-tuan-duong` list row → push + id | **cấm** reimplement list |
| WEB | `PatrolRoadDetailPage.tsx` `data-testid=cuc-tuan-tuan-duong-detail` `PH-10` | visual peer |
| TWIN | `hoat-dong-tuan-tuan-duong-detail` | sibling pending_confirm · **cấm** auto start |

**Cấm** `mfeStdUrl` / `yarn start:std` / WebView HTML-as-app / ERP.* / re-crawl demo / invent Edit/export/check-in/map.

## 1. Pattern

| | |
|--|--|
| Surface | Push Full `#sc-cuc-tuan-tuan-duong-detail` · TopBar + detail fields · **không** Tab 5 · **không** bottom-sheet · **không** pinMap |
| FormMode | display GET (read-only · hide-null) |
| Action this slug | Appear GET by id · bind RO · empty/retry · toast err · back list · auth gate |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| Frame | iOS 390×844 · Android 412×915 · safe area |
| BFF | **chỉ** `GET patrol/sessions/{id}` · **cấm** invent write / check-in |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | Zones | CTA |
|------------|--------|-------|-----|
| `DES-MOB-CTTDD` `#sc-cuc-tuan-tuan-duong-detail` | Chi tiết tuần đường | Nav · Fields · Empty/Retry · Loading · Toast | retry / pop |
| `DES-MOB-CTTDD-NAV` | Nav | back · title **Chi tiết tuần đường** | pop → `cuc-tuan-tuan-duong` |
| `DES-MOB-CTTDD-FIELDS` | Fields RO | code · type · route · km · status · date · started · user · zone · checkIns · coverage · note | hide-null |
| `DES-MOB-CTTDD-EMPTY` | Empty | miss copy + Thử lại | re-GET |
| `DES-MOB-CTTDD-LOADING` | Loading | Đang tải… | — |

### IA lock

```
(auth) Login → … → #sc-cuc-tuan-tuan-duong (list)
  → row + id → push #sc-cuc-tuan-tuan-duong-detail   ← this pack
#sc-cuc-tuan-tuan-duong-detail  DES-MOB-CTTDD  data-testid=cuc-tuan-tuan-duong-detail  zone=PH-10
  → nav back = pop cuc-tuan-tuan-duong (patrolRoadListBase)
  → no token = auth gate login PATROL_ROAD_LOGIN
  → missing/empty id = empty «Không tìm thấy phiên tuần đường.» + Thử lại · không GET
  → appear = GET patrol/sessions/{id}
  → bind RO · hide-null (empty string → không render field · cấm «—» filler)
  → coverage = `{n}%` display only · checkIns = count text · cấm nested / map
  → null/404 = empty + retry · 4xx/5xx/catch = toast loadError + empty + retry
  → tabs: none · cấm invent FAB / edit / export / filter / check-in CTA / list search
```

## 3. Field inventory (kit dual · khớp DA + real-data §B)

| Field | VN | controlHint | Required | Kit dual | SF ↔ Material | Notes |
|-------|----|-------------|----------|----------|---------------|-------|
| navBack | Tuần đường | BackButton | * | `LinmTopBar` leading `#i-chevron-left` | `chevron.left` ↔ `ArrowBack` | iOS text+chevron · Android icon-only · pop list |
| title | Chi tiết tuần đường | Text | * | `LinmTopBar` title | — | LOOKUP `detailTitle` |
| loading | Đang tải… | Progress | | chrome | — | LOOKUP `loading` |
| emptyMiss | Không tìm thấy phiên tuần đường. | EmptyChrome | | EmptyChrome | — | `detailMiss` · `data-field=emptyState` |
| btnRetry | Thử lại | Button | | `LinmSecondaryButton` | — | `errorRetry` · re-GET |
| errorToast | Không tải được danh sách tuần đường. | Toast | | Toast | — | `loadError` · **cấm** alert |
| field.code | Mã | DetailField RO | | `LinmDetailField` | — | hide-null · label **13** / value **≥16** |
| field.type | Loại tuần | DetailField RO | | `LinmDetailField` | — | `patrolType` |
| field.route | Tuyến | DetailField RO | | `LinmDetailField` | — | `shownRouteName` |
| field.km | KM | DetailField RO | | `LinmDetailField` | — | `chainageKmOnly` |
| field.status | Trạng thái | DetailField RO | | `LinmDetailField` | — | raw status |
| field.date | Ngày tuần | DateText RO | | `LinmDetailField` | — | `plannedDate` ICT |
| field.started | Bắt đầu | DateText RO | | `LinmDetailField` | — | `startedAt` ICT |
| field.user | Người tuần | DetailField RO | | `LinmDetailField` | — | displayName/userName/assigneeCode |
| field.zone | Khu | DetailField RO | | `LinmDetailField` | — | khuName/zoneOrgName/assigneeOrgName |
| field.checkIns | Điểm tuần | DetailField RO | | `LinmDetailField` | — | count only · **cấm** nested |
| field.coverage | Phủ sóng | DetailField RO | | `LinmDetailField` | — | `{round}%` · **cấm** PATCH |
| field.note | Ghi chú | DetailField RO | | `LinmDetailField` | — | hide-null |

### Demo / fallback SSOT (UI ref only · runtime ≠ demo)

| Field | Value |
|-------|-------|
| Title | Chi tiết tuần đường |
| Back | Tuần đường (iOS text) |
| Mã | TD-2026-0042 |
| Loại tuần | Tuần đường |
| Tuyến | QL.1A |
| KM | 12+000 — 15+500 |
| Trạng thái | Đang tuần |
| Ngày tuần | 19/11/2026 |
| Bắt đầu | 19/11/2026 07:30 |
| Người tuần | Nguyễn Văn B |
| Khu | Khu QLĐB 1 |
| Điểm tuần | 8 |
| Phủ sóng | 72% |
| Ghi chú | Đoạn Phan Rang ưu tiên |
| Empty | Không tìm thấy phiên tuần đường. |
| Retry | Thử lại |
| Loading | Đang tải… |
| Toast err | Không tải được danh sách tuần đường. |

**Cấm** ship `demoItems` khi live GET OK · **cấm** raw `NavigationBar` / M3 bar / `UIAlert` / `AlertDialog` / `window.alert`.

## 4. Brand

| Token | Hex | Dùng |
|-------|-----|------|
| Primary | `#0C84C0` | tint · retry outline |
| Deep | `#086A9A` | header deep |
| Surface iOS | `#F2F2F7` | nền |
| Surface Android | `#FFFBFE` | nền Material |
| Card | `#FFFFFF` | field group |
| Muted | `#8E8E93` / `#79747E` | label 13 |

**Cấm** skin đỏ CCCD / Ministry · **cấm** M3 tím.

## 5. Typography

| Role | Size | Note |
|------|------|------|
| field label | **13** | `GAP-TYP-01` |
| field value / empty / retry | **≥16** | |
| nav title | 17 (iOS) / 22 (Android) | chrome OK |

## Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| Form zones | Sheet detail RO · TopBar + fields · empty/retry · **không** A–D list |
| SSOT | control-hint · real-data §B · PO · web PatrolRoadDetailPage `PH-10` |
| **reviewUrl** | iOS + Android `file://…#sc-cuc-tuan-tuan-duong-detail` (meta trên) |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |

### Wire (sheet detail RO)

```
[Nav] back · title «Chi tiết tuần đường»
[Body] card: Mã / Loại tuần / Tuyến / KM / Trạng thái / Ngày tuần / Bắt đầu /
         Người tuần / Khu / Điểm tuần / Phủ sóng / (Ghi chú?)
[Empty] «Không tìm thấy phiên tuần đường.» + [Thử lại]
[Loading] «Đang tải…»
[Toast] loadError
```

## 6. Cấm

- WebView HTML · `mfeStdUrl` · `yarn start:std` / e2e ở role này
- Invent FAB / Edit / Save / filter / export / check-in / embed map / segment / Tab 5 trên slug
- Invent POST/PUT/DELETE · path ≠ `patrol/sessions/{id}` · ERP.*
- Fake 200 / hardcode DTO khi live · ship watermark / device label / «Có mạng»
- Invent «—» filler · re-scan demo (`GAP-DES-DEMO-RESCAN-01`) · Step 4b / migration / e2e
- Confirm 1 platform only · thiếu `ux-analy`

## 7. Handoff → SA

| Field | Value |
|-------|-------|
| Next slash | `/agent-sa-mobile` |
| BFF | `GET patrol/sessions/{id}` · Step 4b **N/A** · **cấm** migration mới |
| Real-data | `_data-analy/cuc-tuan-tuan-duong-detail-real-data.md` §A+§B · map:none |
| Open Q | **none** |
| Chain | roleOnly=design · **không** chain SA turn này (`GAP-PKT-ROLE-01`) |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** role này |
| reviewUrl | dual file:// paths § meta |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T01:10:00.000Z |
| versionGate | ok |
| contentHash | sha256:a3daad73+cttd-detail-design-20261119 |
| priorContentHash | sha256:a3daad73d57df517bba7406fb815b82c5cb3746845fcc283a6eac8c2e5145149 |
| taskId | `task_417dbc02` |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
