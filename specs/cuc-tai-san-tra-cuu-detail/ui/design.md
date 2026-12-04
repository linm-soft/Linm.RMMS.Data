# Design — cuc-tai-san-tra-cuu-detail (mobile · Cục · Chi tiết tra cứu tài sản)

| Field | Value |
|-------|-------|
| feature | `cuc-tai-san-tra-cuu-detail` |
| title | [Design] [Mobile] [Cục · Tra cứu tài sản] -> Chi tiết tài sản |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_5bcc5388`) |
| packKind | **`sheet`** (PO + analy) |
| changeScope | `new_page` (native) · web AssetSearchDetailPage live RO |
| formPattern | **N/A** (sheet detail RO · no submit · hide-null) |
| real_view_parity | `v1` · native dual · peerStdUrl **—** · **cấm** mfeStdUrl |
| stack | `native_dual` |
| kit_missing_confirm | **N/A** — reuse `LinmTopBar` · `LinmDetailField` · `LinmPrimaryButton` · `LinmSecondaryButton` · EmptyChrome · Toast |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu-detail/ui/prototype/ios/index.html#sc-cuc-tai-san-tra-cuu-detail` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu-detail/ui/prototype/android/index.html#sc-cuc-tai-san-tra-cuu-detail` |
| peerStdUrl | — (native · **cấm** mfeStdUrl) · peer visual = web `AssetSearchDetailPage` `PH-10` |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| demo-parity | `ui/review/demo-parity.md` · Must **closed** |
| html-map | `ui/html-to-native-map.md` |
| prior · po | `confirmed` · `po/requirement.md` · compact `handoff/po-compact.md` |
| prior · data_analy | `confirmed` · contentHash `sha256:9bbb10c0+529c0371+road-assets-id-detail` · **hash skip** · **cấm** re-scan |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / start:std ở role này |
| updatedAt | `2026-11-19T05:45:00.000Z` |
| taskId | `task_5bcc5388` |

## 0. Context & Demo (hash skip — **cấm** re-scan)

| ID | Path | Notes |
|----|------|-------|
| DA | `_data-analy/cuc-tai-san-tra-cuu-detail-control-hint.md` · `…-real-data.md` · `…-action-tree.md` · `…-bff-endpoints.md` | inventory + bind §A+§B · **GAP-DES-DEMO-RESCAN-01** |
| PO | `po/requirement.md` · `handoff/po-compact.md` | Sheet RO · Leave N/A · pinMap nav |
| CTX | `docs/context/features/cuc-tai-san-tra-cuu-detail.md` | SSOT |
| DEM | `ui/prototype/{ios,android}/index.html` `#sc-cuc-tai-san-tra-cuu-detail` | UI ref · runtime = GET |
| PARENT | `cuc-tai-san-tra-cuu` list row → push + id | **cấm** reimplement list |
| WEB | `AssetSearchDetailPage.tsx` `data-testid=cuc-tai-san-tra-cuu-detail` `PH-10` | visual peer |
| TWIN | `hoat-dong-tai-san-tra-cuu-detail` · gis pin | sibling pending_confirm · **cấm** auto start |

**Cấm** `mfeStdUrl` / `yarn start:std` / WebView HTML-as-app / ERP.* / re-crawl demo / invent Edit/export/embed map.

## 1. Pattern

| | |
|--|--|
| Surface | Push Full `#sc-cuc-tai-san-tra-cuu-detail` · TopBar + detail fields + pinMap · **không** Tab 5 · **không** bottom-sheet |
| FormMode | display GET (read-only · hide-null) |
| Action this slug | Appear GET by id · bind RO · pin → gis focus · empty/retry · toast err · back list · auth gate |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| Frame | iOS 390×844 · Android 412×915 · safe area |
| BFF | **chỉ** `GET asset/road-assets/{id}` · **cấm** invent write |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | Zones | CTA |
|------------|--------|-------|-----|
| `DES-MOB-ASSET-SEARCH-DETAIL` `#sc-cuc-tai-san-tra-cuu-detail` | Chi tiết tài sản | Nav · Fields · Pin · Empty/Retry · Loading · Toast | pinMap / retry / pop |
| `DES-MOB-ASSET-SEARCH-DETAIL-NAV` | Nav | back · title **Chi tiết tài sản** | pop → `cuc-tai-san-tra-cuu` |
| `DES-MOB-ASSET-SEARCH-DETAIL-FIELDS` | Fields RO | code · name? · type · route · km · status · gps? · updated | hide-null |
| `DES-MOB-ASSET-SEARCH-DETAIL-PIN` | Pin map | PrimaryButton **Xem trên bản đồ** | → `/gis?focus={id}` khi coords · disabled !coords |
| `DES-MOB-ASSET-SEARCH-DETAIL-EMPTY` | Empty | miss copy + Thử lại | re-GET |
| `DES-MOB-ASSET-SEARCH-DETAIL-LOADING` | Loading | Đang tải… | — |

### IA lock

```
(auth) Login → … → #sc-cuc-tai-san-tra-cuu (list)
  → row + id → push #sc-cuc-tai-san-tra-cuu-detail   ← this pack
#sc-cuc-tai-san-tra-cuu-detail  DES-MOB-ASSET-SEARCH-DETAIL  data-testid=cuc-tai-san-tra-cuu-detail  zone=PH-10
  → nav back = pop cuc-tai-san-tra-cuu
  → no token = auth gate login next=/cuc/tai-san/tra-cuu
  → missing/empty id = empty «Không tìm thấy tài sản.» + Thử lại · không GET
  → appear = GET asset/road-assets/{id}
  → bind RO · hide-null (name hide nếu = code · gps hide nếu thiếu lat+lng)
  → pinMap enabled khi coords → /gis?focus={id} · disabled !coords · cấm embed map
  → null/404 = empty + retry · 4xx/5xx/catch = toast + empty + retry
  → tabs: none · cấm invent FAB / edit / export / filter / list search
```

## 3. Field inventory (kit dual · khớp DA + real-data §B)

| Field | VN | controlHint | Required | Kit dual | SF ↔ Material | Notes |
|-------|----|-------------|----------|----------|---------------|-------|
| navBack | Tra cứu tài sản | BackButton | * | `LinmTopBar` leading `#i-chevron-left` | `chevron.left` ↔ `ArrowBack` | iOS text+chevron · Android icon-only · pop list |
| title | Chi tiết tài sản | Text | * | `LinmTopBar` title | — | LOOKUP `detailTitle` |
| loading | Đang tải… | Progress | | chrome | — | LOOKUP `loading` |
| emptyMiss | Không tìm thấy tài sản. | EmptyChrome | | EmptyChrome | — | `detailMiss` · `data-field=emptyState` |
| btnRetry | Thử lại | Button | | `LinmSecondaryButton` | — | `errorRetry` · re-GET |
| errorToast | Không tải được tài sản. | Toast | | Toast | — | `loadError` · **cấm** alert |
| field.code | Mã | DetailField RO | | `LinmDetailField` | — | hide nếu empty · label **13** / value **≥16** |
| field.name | Tên | DetailField RO | | `LinmDetailField` | — | hide nếu empty hoặc = code |
| field.type | Loại | DetailField RO | | `LinmDetailField` | — | `assetTypeLabel(type)` |
| field.route | Tuyến | DetailField RO | | `LinmDetailField` | — | `shownRouteName` |
| field.km | KM | DetailField RO | | `LinmDetailField` | — | `chainageKmOnly` · hide nếu empty |
| field.status | Trạng thái | DetailField RO | | `LinmDetailField` | — | active→Đang dùng · inactive→Ngừng · else unknown |
| field.gps | Định vị | DetailField RO | | `LinmDetailField` | — | `formatPinnedLatLong` · chỉ khi lat+lng |
| field.updated | Cập nhật | DetailField RO | | `LinmDetailField` | — | `formatIctDisplay(updatedAt)` · hide nếu empty |
| btnPinMap | Xem trên bản đồ | PrimaryButton | | `LinmPrimaryButton` | — | `data-field=detail.pinMap` · disabled !coords |

### Demo / fallback SSOT (UI ref only · runtime ≠ demo)

| Field | Value |
|-------|-------|
| Title | Chi tiết tài sản |
| Back | Tra cứu tài sản (iOS text) |
| Mã | TS-QL1A-012 |
| Tên | Cầu vượt Phan Rang Km 12 |
| Loại | Cầu |
| Tuyến | QL.1A |
| KM | 12+200 — 12+400 |
| Trạng thái | Đang dùng |
| Định vị | 11.567890, 108.987654 |
| Cập nhật | 18/11/2026 14:30 |
| Pin | Xem trên bản đồ (enabled khi có coords) |
| Empty | Không tìm thấy tài sản. |
| Retry | Thử lại |
| Loading | Đang tải… |
| Toast err | Không tải được tài sản. |

**Cấm** ship `demoItems` khi live GET OK · **cấm** raw `NavigationBar` / M3 bar / `UIAlert` / `AlertDialog` / `window.alert`.

## 4. Brand

| Token | Hex | Dùng |
|-------|-----|------|
| Primary | `#0C84C0` | tint · primary pin CTA |
| Deep | `#086A9A` | header deep |
| Surface iOS | `#F2F2F7` | nền |
| Surface Android | `#FFFBFE` | nền Material |
| Card | `#FFFFFF` | field group |
| Muted | `#8E8E93` / `#79747E` | label 13 |
| Disabled | `#C7C7CC` / outline muted | pinMap !coords |

**Cấm** skin đỏ CCCD / Ministry · **cấm** M3 tím.

## 5. Typography

| Role | Size | Note |
|------|------|------|
| field label | **13** | `GAP-TYP-01` |
| field value / empty / retry / primary | **≥16** | |
| nav title | 17 (iOS) / 22 (Android) | chrome OK |

## Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| Form zones | Sheet detail RO · TopBar + fields + pinMap · empty/retry · **không** A–D list |
| SSOT | control-hint · real-data §B · PO · web AssetSearchDetailPage `PH-10` |
| **reviewUrl** | iOS + Android `file://…#sc-cuc-tai-san-tra-cuu-detail` (meta trên) |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |

### Wire (sheet detail RO)

```
[Nav] back · title «Chi tiết tài sản»
[Body] card: Mã / (Tên?) / Loại / Tuyến / KM / Trạng thái / (Định vị?) / (Cập nhật?)
[Pin] [Xem trên bản đồ]  · disabled khi !coords
[Empty] «Không tìm thấy tài sản.» + [Thử lại]
[Loading] «Đang tải…»
[Toast] loadError
```

## 6. Cấm

- WebView HTML · `mfeStdUrl` · `yarn start:std` / e2e ở role này
- Invent FAB / Edit / Save / filter / export / embed map / segment / Tab 5 trên slug
- Invent POST/PUT/DELETE · path ≠ `asset/road-assets/{id}` · ERP.*
- Fake 200 / hardcode DTO khi live · ship watermark / device label / «Có mạng»
- Re-scan demo (`GAP-DES-DEMO-RESCAN-01`) · Step 4b / migration / e2e
- Confirm 1 platform only · thiếu `ux-analy` / `demo-parity` Must

## 7. Handoff → SA

| Field | Value |
|-------|-------|
| Next slash | `/agent-sa-mobile` |
| BFF | `GET asset/road-assets/{id}` · Step 4b **N/A** · **cấm** migration mới |
| Real-data | `_data-analy/cuc-tai-san-tra-cuu-detail-real-data.md` §A+§B · map:nav |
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
| generatedAt | 2026-11-19T05:45:00.000Z |
| versionGate | ok |
| contentHash | sha256:9bbb10c0+cts-detail-design-20261119 |
| priorContentHash | sha256:9bbb10c0+529c0371+road-assets-id-detail |
| taskId | `task_5bcc5388` |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.08.25.01 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=ok -->
