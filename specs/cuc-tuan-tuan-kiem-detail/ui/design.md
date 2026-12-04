# Design — cuc-tuan-tuan-kiem-detail (mobile · Cục Tuần kiểm · Chi tiết phát hiện)

| Field | Value |
|-------|-------|
| feature | `cuc-tuan-tuan-kiem-detail` |
| title | [Design] [Mobile] [Cục tuần] -> Chi tiết phát hiện |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_8b7188a3`) |
| packKind | **`sheet`** (PO + analy) |
| changeScope | `new_page` (native) · web PatrolInspectDetailPage live RO |
| formPattern | **N/A** (sheet detail RO · no submit · hide-null) |
| real_view_parity | `v1` · native dual · peerStdUrl **—** · **cấm** mfeStdUrl |
| stack | `native_dual` |
| kit_missing_confirm | **N/A** — reuse `LinmTopBar` · `LinmDetailField` · `LinmSecondaryButton` · EmptyChrome · Toast |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/ui/prototype/ios/index.html#sc-cuc-tuan-tuan-kiem-detail` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/ui/prototype/android/index.html#sc-cuc-tuan-tuan-kiem-detail` |
| peerStdUrl | — (native · **cấm** mfeStdUrl) · peer visual = web `PatrolInspectDetailPage` `PH-10` |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| demo-parity | `ui/review/demo-parity.md` · Must **closed** |
| html-map | `ui/html-to-native-map.md` |
| prior · po | `confirmed` · `po/requirement.md` · compact `handoff/po-compact.md` |
| prior · data_analy | `confirmed` · contentHash `sha256:cttkd-detail-analy-20261119-024147` · **hash skip** · **cấm** re-scan |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / start:std ở role này |
| updatedAt | `2026-11-19T02:55:00.000Z` |
| taskId | `task_8b7188a3` |

## 0. Context & Demo (hash skip — **cấm** re-scan)

| ID | Path | Notes |
|----|------|-------|
| DA | `_data-analy/cuc-tuan-tuan-kiem-detail-control-hint.md` · `…-real-data.md` · `…-action-tree.md` · `…-bff-endpoints.md` | inventory + bind §A+§B · **GAP-DES-DEMO-RESCAN-01** |
| PO | `po/requirement.md` · `handoff/po-compact.md` | Sheet RO · AC-CTTKD-01..10 · no write |
| CTX | `docs/context/features/cuc-tuan-tuan-kiem-detail.md` | SSOT |
| DEM | `ui/prototype/{ios,android}/index.html` `#sc-cuc-tuan-tuan-kiem-detail` | UI ref · runtime = GET |
| PARENT | `cuc-tuan-tuan-kiem` list row → push + id | **cấm** reimplement list |
| WEB | `PatrolInspectDetailPage.tsx` `data-testid=cuc-tuan-tuan-kiem-detail` `PH-10` | visual peer |
| TWIN | `hoat-dong-tuan-tuan-kiem-detail` | share page · pending_confirm · **cấm** auto start |

**Cấm** `mfeStdUrl` / `yarn start:std` / WebView HTML-as-app / ERP.* / re-crawl demo / invent Edit/export/embed map/FAB.

## 1. Pattern

| | |
|--|--|
| Surface | Push Full `#sc-cuc-tuan-tuan-kiem-detail` · TopBar + detail fields · **không** Tab 5 · **không** bottom-sheet · **không** pinMap |
| FormMode | display GET (read-only · hide-null) |
| Action this slug | Appear GET by id · bind RO · empty/retry · toast err · back list · auth gate |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| Frame | iOS 390×844 · Android 412×915 · safe area |
| BFF | **chỉ** `GET patrol/findings/{id}` · **cấm** invent write |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | Zones | CTA |
|------------|--------|-------|-----|
| `DES-MOB-PATROL-INSPECT-DETAIL` `#sc-cuc-tuan-tuan-kiem-detail` | Chi tiết phát hiện | Nav · Fields · Empty/Retry · Loading · Toast | retry / pop |
| `DES-MOB-PATROL-INSPECT-DETAIL-NAV` | Nav | back · title **Chi tiết phát hiện** | pop → `cuc-tuan-tuan-kiem` |
| `DES-MOB-PATROL-INSPECT-DETAIL-FIELDS` | Fields RO | code · findingKind · status · hangMuc · km · side · scope · source · sessionRoute · dueAt · description | hide-null |
| `DES-MOB-PATROL-INSPECT-DETAIL-EMPTY` | Empty | miss copy + Thử lại | re-GET |
| `DES-MOB-PATROL-INSPECT-DETAIL-LOADING` | Loading | Đang tải… | — |

### IA lock

```
(auth) Login → … → #sc-cuc-tuan-tuan-kiem (list)
  → row + id → push #sc-cuc-tuan-tuan-kiem-detail   ← this pack
#sc-cuc-tuan-tuan-kiem-detail  DES-MOB-PATROL-INSPECT-DETAIL  data-testid=cuc-tuan-tuan-kiem-detail  zone=PH-10
  → nav back = pop cuc-tuan-tuan-kiem
  → no token = auth gate login PATROL_INSPECT_LOGIN
  → missing/empty id = empty «Không tìm thấy phát hiện.» + Thử lại · không GET
  → appear = GET patrol/findings/{id}
  → bind RO · hide-null (11 fields)
  → km = chainageKmOnly(chainageSpanText(kmFrom,kmTo), sessionRoute)
  → dueAt = ICT DateText · status = raw Text
  → null/404 = empty + retry · 4xx/5xx/catch = toast + empty + retry
  → tabs: none · map: none · cấm invent FAB / edit / export / filter / pinMap / recheck
```

## 3. Field inventory (kit dual · khớp DA + real-data §B)

| Field | VN | controlHint | Required | Kit dual | SF ↔ Material | Notes |
|-------|----|-------------|----------|----------|---------------|-------|
| navBack | Tuần kiểm | BackButton | * | `LinmTopBar` leading `#i-chevron-left` | `chevron.left` ↔ `ArrowBack` | iOS text+chevron · Android icon-only · pop list |
| title | Chi tiết phát hiện | Text | * | `LinmTopBar` title | — | LOOKUP `patrolInspect.detailTitle` |
| loading | Đang tải… | Progress | | chrome | — | LOOKUP `patrolInspect.loading` |
| emptyMiss | Không tìm thấy phát hiện. | EmptyChrome | | EmptyChrome | — | `detailMiss` · `data-field=emptyState` |
| btnRetry | Thử lại | Button | | `LinmSecondaryButton` | — | `errorRetry` · re-GET |
| errorToast | Không tải được dữ liệu tuần kiểm. | Toast | | Toast | — | `loadError` · **cấm** alert |
| field.code | Mã | DetailField RO | | `LinmDetailField` | — | DTO `code` · hide-null · label **13** / value **≥16** |
| field.kind | Loại | DetailField RO | | `LinmDetailField` | — | `findingKind` |
| field.status | Trạng thái | DetailField RO | | `LinmDetailField` | — | `status` raw |
| field.hangMuc | Hạng mục | DetailField RO | | `LinmDetailField` | — | `hangMuc` |
| field.km | KM | DetailField RO | | `LinmDetailField` | — | derived kmFrom/kmTo + sessionRoute |
| field.side | Phía | DetailField RO | | `LinmDetailField` | — | `side` |
| field.scope | Phạm vi | DetailField RO | | `LinmDetailField` | — | `scope` |
| field.source | Nguồn | DetailField RO | | `LinmDetailField` | — | `source` |
| field.route | Tuyến | DetailField RO | | `LinmDetailField` | — | `sessionRoute` |
| field.dueAt | Hạn xử lý | DateText RO | | `LinmDetailField` | — | `dueAt` ICT |
| field.description | Mô tả | DetailField RO | | `LinmDetailField` | — | `description` |

### Demo / fallback SSOT (UI ref only · runtime ≠ demo)

| Field | Value |
|-------|-------|
| Title | Chi tiết phát hiện |
| Back | Tuần kiểm (iOS text) |
| Mã | TK-QL1A-0042 |
| Loại | Hư hỏng mặt đường |
| Trạng thái | open |
| Hạng mục | Mặt đường |
| KM | 12+100 — 12+250 |
| Phía | Trái |
| Phạm vi | Km 12 |
| Nguồn | Tuần kiểm |
| Tuyến | QL.1A |
| Hạn xử lý | 25/11/2026 17:00 |
| Mô tả | Nứt ngang bề mặt đường khoảng 3m |
| Empty | Không tìm thấy phát hiện. |
| Retry | Thử lại |
| Loading | Đang tải… |
| Toast err | Không tải được dữ liệu tuần kiểm. |

**Cấm** ship `demoItems` khi live GET OK · **cấm** raw `NavigationBar` / M3 bar / `UIAlert` / `AlertDialog` / `window.alert`.

## 4. Brand

| Token | Hex | Dùng |
|-------|-----|------|
| Primary | `#0C84C0` | tint · secondary outline |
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
| Form zones | Sheet detail RO · TopBar + fields · empty/retry · **không** A–D list · **không** pinMap |
| SSOT | control-hint · real-data §B · PO · web PatrolInspectDetailPage `PH-10` |
| **reviewUrl** | iOS + Android `file://…#sc-cuc-tuan-tuan-kiem-detail` (meta trên) |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |

### Wire (sheet detail RO)

```
[Nav] back · title «Chi tiết phát hiện»
[Body] card: Mã / Loại / Trạng thái / Hạng mục / KM / Phía / Phạm vi / Nguồn / Tuyến / Hạn xử lý / Mô tả
[Empty] «Không tìm thấy phát hiện.» + [Thử lại]
[Loading] «Đang tải…»
[Toast] loadError
```

## 6. Cấm

- WebView HTML · `mfeStdUrl` · `yarn start:std` / e2e ở role này
- Invent FAB / Edit / Save / Recheck / filter / export / embed map / segment / Tab 5 / pinMap trên slug
- Invent POST/PUT/DELETE · path ≠ `patrol/findings/{id}` · ERP.*
- Fake 200 / hardcode DTO khi live · ship watermark / device label / «Có mạng»
- Re-scan demo (`GAP-DES-DEMO-RESCAN-01`) · Step 4b / migration / e2e
- Confirm 1 platform only · thiếu `ux-analy` / `demo-parity` Must

## 7. Handoff → SA

| Field | Value |
|-------|-------|
| Next slash | `/agent-sa-mobile` |
| BFF | `GET patrol/findings/{id}` · Step 4b **N/A** · **cấm** migration mới |
| Real-data | `_data-analy/cuc-tuan-tuan-kiem-detail-real-data.md` §A+§B · map:none |
| Open Q | **none** |
| Chain | roleOnly=design · **không** chain SA turn này (`GAP-PKT-ROLE-01`) |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** role này |
| reviewUrl | dual file:// paths § meta |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.08.25.01 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.15.2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T02:55:00.000Z |
| versionGate | ok |
| contentHash | sha256:cttkd-detail-design-20261119-025500 |
| priorContentHash | sha256:cttkd-detail-analy-20261119-024147 |
| taskId | `task_8b7188a3` |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.08.25.01 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=ok -->
