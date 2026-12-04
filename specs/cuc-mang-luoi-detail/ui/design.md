# Design — cuc-mang-luoi-detail (mobile · Chi tiết tuyến)

| Field | Value |
|-------|-------|
| feature | `cuc-mang-luoi-detail` |
| title | [Design] [Mobile] [Cục · Mạng lưới] -> Chi tiết tuyến |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_e3e789c1`) |
| packKind | **`sheet`** (PO + analy) |
| changeScope | `new_page` (native) · web NetDetailPage live RO |
| formPattern | **N/A** (sheet detail RO · no submit) |
| real_view_parity | `v1` · native dual · peerStdUrl **—** · **cấm** mfeStdUrl |
| stack | `native_dual` |
| kit_missing_confirm | **N/A** — reuse `LinmTopBar` · `LinmDetailField` · `LinmSecondaryButton` · EmptyChrome · Toast |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/ui/prototype/ios/index.html#sc-cuc-mang-luoi-detail` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/ui/prototype/android/index.html#sc-cuc-mang-luoi-detail` |
| peerStdUrl | — (native · **cấm** mfeStdUrl) · peer visual = web `NetDetailPage` `PH-10` |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| demo-parity | `ui/review/demo-parity.md` · Must **closed** |
| html-map | `ui/html-to-native-map.md` |
| prior · po | `confirmed` · `po/requirement.md` · compact `handoff/po-compact.md` |
| prior · data_analy | `confirmed` · contentHash `sha256:545cac1ebc9dfd51263b86d6627aec52cce30ea2dee28856c53dd5520b8114c9` · **hash skip** · **cấm** re-scan |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / start:std ở role này |
| updatedAt | `2026-11-19T00:30:00.000Z` |
| taskId | `task_e3e789c1` |

## 0. Context & Demo (hash skip — **cấm** re-scan)

| ID | Path | Notes |
|----|------|-------|
| DA | `_data-analy/cuc-mang-luoi-detail-control-hint.md` · `…-real-data.md` · `…-action-tree.md` · `…-bff-endpoints.md` | inventory + bind §A+§B · **GAP-DES-DEMO-RESCAN-01** |
| PO | `po/requirement.md` · `handoff/po-compact.md` | Sheet detail RO · Leave N/A |
| CTX | `docs/context/features/cuc-mang-luoi-detail.md` | PO created |
| DEM | `ui/prototype/{ios,android}/index.html` `#sc-cuc-mang-luoi-detail` | UI ref · runtime = GET |
| PARENT | `cuc-mang-luoi` list row → push + id | **cấm** reimplement list |
| WEB | `NetDetailPage.tsx` `data-testid=cuc-mang-luoi-detail` `PH-10` | visual peer |

**Cấm** `mfeStdUrl` / `yarn start:std` / WebView HTML-as-app / ERP.* / re-crawl demo / invent write CTA.

## 1. Pattern

| | |
|--|--|
| Surface | Push Full `#sc-cuc-mang-luoi-detail` · TopBar + detail fields · **không** Tab 5 shell · **không** bottom-sheet chrome |
| FormMode | display GET (read-only) |
| Action this slug | Appear GET by id · bind RO · empty/retry · toast err · back list · auth gate |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| Frame | iOS 390×844 · Android 412×915 · safe area |
| BFF | **chỉ** `GET integration/road-routes/{id}` · **cấm** invent write |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | Zones | CTA |
|------------|--------|-------|-----|
| `DES-MOB-CUC-NET-DETAIL` `#sc-cuc-mang-luoi-detail` | Chi tiết tuyến | Nav · Fields · Empty/Retry · Loading · Toast | retry / pop |
| `DES-MOB-CUC-NET-DETAIL-NAV` | Nav | back · title **Chi tiết tuyến** | pop → `cuc-mang-luoi` |
| `DES-MOB-CUC-NET-DETAIL-FIELDS` | Fields RO | code · name · routeKind · roadClass · parent? · notes? | — |
| `DES-MOB-CUC-NET-DETAIL-EMPTY` | Empty | miss copy + Thử lại | re-GET |
| `DES-MOB-CUC-NET-DETAIL-LOADING` | Loading | Đang tải… | — |

### IA lock

```
(auth) Login → … → #sc-cuc-mang-luoi (list)
  → row + id → push #sc-cuc-mang-luoi-detail   ← this pack
#sc-cuc-mang-luoi-detail  DES-MOB-CUC-NET-DETAIL  data-testid=cuc-mang-luoi-detail  zone=PH-10
  → nav back = pop cuc-mang-luoi
  → no token = auth gate login next list
  → missing/empty id = empty «Không tìm thấy tuyến.» + Thử lại · không GET
  → appear = GET integration/road-routes/{id}
  → bind RO fields · empty string → — · ẩn parent nếu thiếu · ẩn notes nếu empty
  → null/404 = empty + retry · 4xx/5xx/catch = toast + empty + retry
  → tabs: none · cấm invent FAB / edit / export / filter
```

## 3. Field inventory (kit dual · khớp DA-01 + real-data §B)

| Field | VN | controlHint | Required | Kit dual | SF ↔ Material | Notes |
|-------|----|-------------|----------|----------|---------------|-------|
| navBack | Mạng lưới | BackButton | * | `LinmTopBar` leading `#i-chevron-left` | `chevron.left` ↔ `ArrowBack` | iOS text+chevron · Android icon-only · pop list |
| title | Chi tiết tuyến | Text | * | `LinmTopBar` title | — | LOOKUP `netDetailTitle` · dual same |
| loading | Đang tải… | Progress | | chrome | — | `netLoading` |
| emptyMiss | Không tìm thấy tuyến. | EmptyChrome | | EmptyChrome | — | `netDetailMiss` · `data-field=emptyState` |
| btnRetry | Thử lại | Button | | `LinmSecondaryButton` | — | `errorRetry` · re-GET |
| errorToast | Không tải được mạng lưới. | Toast | | Toast | — | `netLoadError` · **cấm** alert |
| fieldCode | Mã | Text (RO) | * | `LinmDetailField` | — | `code` · empty → `—` · label **13** / value **≥16** |
| fieldName | Tên | Text (RO) | * | `LinmDetailField` | — | `name` |
| fieldKind | Loại tuyến | Text (RO) | * | `LinmDetailField` | — | `routeKind` |
| fieldClass | Cấp đường | Text (RO) | | `LinmDetailField` | — | `roadClass` · empty → `—` |
| fieldParent | Tuyến cha | Text (RO) | | `LinmDetailField` | — | show khi `parentName`\|\|`parentCode` · `{code} — {name}` |
| fieldNotes | Ghi chú | Text (RO) | | `LinmDetailField` | — | show khi `notes.trim()` |

### Demo / fallback SSOT (UI ref only · runtime ≠ demo)

| Field | Value |
|-------|-------|
| Title | Chi tiết tuyến |
| Back | Mạng lưới (iOS text) |
| Mã | QL.1A |
| Tên | Quốc lộ 1A · đoạn Phan Rang |
| Loại tuyến | Quốc lộ |
| Cấp đường | Cấp I |
| Tuyến cha | NT.NET — Mạng lưới Ninh Thuận |
| Ghi chú | Đoạn giám sát Cục |
| Empty | Không tìm thấy tuyến. |
| Retry | Thử lại |
| Loading | Đang tải… |
| Toast err | Không tải được mạng lưới. |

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
| Form zones | Sheet detail RO · TopBar + `LinmDetailField` card · empty/retry · **không** A–D list |
| SSOT | control-hint · real-data §B · PO §5 · web NetDetailPage `PH-10` |
| **reviewUrl** | iOS + Android `file://…#sc-cuc-mang-luoi-detail` (meta trên) |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |

### Wire (sheet detail RO)

```
[Nav] back · title «Chi tiết tuyến»
[Body] card: Mã / Tên / Loại tuyến / Cấp đường / (Tuyến cha?) / (Ghi chú?)
[Empty] «Không tìm thấy tuyến.» + [Thử lại]
[Loading] «Đang tải…»
[Toast] netLoadError
```

## 6. Cấm

- WebView HTML · `mfeStdUrl` · `yarn start:std` / e2e ở role này
- Invent FAB / Edit / Save / filter / export / map / segment / Tab 5 trên slug
- Invent POST/PUT/DELETE `road-routes` · path ≠ `integration/road-routes/{id}` · ERP.*
- Fake 200 / hardcode 1 tuyến khi live · ship watermark / device label / «Có mạng»
- Re-scan demo (`GAP-DES-DEMO-RESCAN-01`) · Step 4b / migration / e2e
- Confirm 1 platform only · thiếu `ux-analy` / `demo-parity` Must

## 7. Handoff → SA

| Field | Value |
|-------|-------|
| Next slash | `/agent-sa-mobile` |
| BFF | `GET integration/road-routes/{id}` · Step 4b **N/A** · **cấm** migration mới |
| Real-data | `_data-analy/cuc-mang-luoi-detail-real-data.md` §A+§B |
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
| generatedAt | 2026-11-19T00:30:00.000Z |
| versionGate | ok |
| contentHash | sha256:545cac1ebc9dfd51263b86d6627aec52cce30ea2dee28856c53dd5520b8114c9 |
| priorContentHash | sha256:545cac1ebc9dfd51263b86d6627aec52cce30ea2dee28856c53dd5520b8114c9 |
| taskId | `task_e3e789c1` |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.08.25.01 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=ok -->
