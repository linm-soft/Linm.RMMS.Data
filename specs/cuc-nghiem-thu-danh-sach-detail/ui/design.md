# Design — cuc-nghiem-thu-danh-sach-detail (mobile · Cục Nghiệm thu · Chi tiết)

| Field | Value |
|-------|-------|
| feature | `cuc-nghiem-thu-danh-sach-detail` |
| title | [Design] [Mobile] [Cục nghiệm thu] -> Chi tiết nghiệm thu |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_2b1589a3`) |
| packKind | **`sheet`** (PO + analy) |
| changeScope | `new_page` (native) · web AcceptDetailPage live RO |
| formPattern | **N/A** (sheet detail RO · no submit · hide-null) |
| real_view_parity | `v1` · native dual · peerStdUrl **—** · **cấm** mfeStdUrl |
| stack | `native_dual` |
| kit_missing_confirm | **N/A** — reuse `LinmTopBar` · `LinmDetailField` · `LinmSecondaryButton` · EmptyChrome · Toast |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/ui/prototype/ios/index.html#sc-cuc-nghiem-thu-danh-sach-detail` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/ui/prototype/android/index.html#sc-cuc-nghiem-thu-danh-sach-detail` |
| peerStdUrl | — (native · **cấm** mfeStdUrl) · peer visual = web `AcceptDetailPage` `PH-10` |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| demo-parity | `ui/review/demo-parity.md` · Must **closed** |
| html-map | `ui/html-to-native-map.md` |
| prior · po | `confirmed` · `po/requirement.md` · compact `handoff/po-compact.md` |
| prior · data_analy | `confirmed` · contentHash `sha256:313fdcda35f111bdc3f7b86f40828e40465cac31e4fa16e3da9ca4746a5fdcea` · **hash skip** · **cấm** re-scan |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / start:std ở role này |
| updatedAt | `2026-11-19T04:40:00.000Z` |
| taskId | `task_2b1589a3` |

## 0. Context & Demo (hash skip — **cấm** re-scan)

| ID | Path | Notes |
|----|------|-------|
| DA | `_data-analy/cuc-nghiem-thu-danh-sach-detail-control-hint.md` · `…-real-data.md` · `…-action-tree.md` · `…-bff-endpoints.md` | inventory + bind §A+§B · **GAP-DES-DEMO-RESCAN-01** |
| PO | `po/requirement.md` · `handoff/po-compact.md` | Sheet RO · AC-CNTDD-01..10 · no write |
| CTX | `docs/context/features/cuc-nghiem-thu-danh-sach-detail.md` | SSOT |
| DEM | `ui/prototype/{ios,android}/index.html` `#sc-cuc-nghiem-thu-danh-sach-detail` | UI ref · runtime = GET |
| PARENT | `cuc-nghiem-thu-danh-sach` list row → push + id | **cấm** reimplement list |
| WEB | `AcceptDetailPage.tsx` `data-testid=cuc-nghiem-thu-danh-sach-detail` `PH-10` | visual peer |
| TWIN | `hoat-dong-nghiem-thu-danh-sach-detail` | share page · pending_confirm · **cấm** auto start |

**Cấm** `mfeStdUrl` / `yarn start:std` / WebView HTML-as-app / ERP.* / re-crawl demo / invent Edit/export/scores/media/FAB.

## 1. Pattern

| | |
|--|--|
| Surface | Push Full `#sc-cuc-nghiem-thu-danh-sach-detail` · TopBar + detail fields · **không** Tab 5 · **không** bottom-sheet · **không** map |
| FormMode | display GET (read-only · hide-null) |
| Action this slug | Appear GET by id · bind RO · empty/retry · toast err · back list · auth gate |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| Frame | iOS 390×844 · Android 412×915 · safe area |
| BFF | **chỉ** `GET patrol/nghiem-thu/{id}` · **cấm** invent write |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | Zones | CTA |
|------------|--------|-------|-----|
| `DES-MOB-ACCEPT-DETAIL` `#sc-cuc-nghiem-thu-danh-sach-detail` | Chi tiết nghiệm thu | Nav · Fields · Empty/Retry · Loading · Toast | retry / pop |
| `DES-MOB-ACCEPT-DETAIL-NAV` | Nav | back · title **Chi tiết nghiệm thu** | pop → `cuc-nghiem-thu-danh-sach` |
| `DES-MOB-ACCEPT-DETAIL-FIELDS` | Fields RO | code · template · route · km · status · result · resultNote · inspectedAt · workStarted · workEnded · assignee · zone · fieldInfo · note | hide-null |
| `DES-MOB-ACCEPT-DETAIL-EMPTY` | Empty | miss copy + Thử lại | re-GET |
| `DES-MOB-ACCEPT-DETAIL-LOADING` | Loading | Đang tải… | — |

### IA lock

```
(auth) Login → … → #sc-cuc-nghiem-thu-danh-sach (list)
  → row + id → push #sc-cuc-nghiem-thu-danh-sach-detail   ← this pack
#sc-cuc-nghiem-thu-danh-sach-detail  DES-MOB-ACCEPT-DETAIL  data-testid=cuc-nghiem-thu-danh-sach-detail  zone=PH-10
  → nav back = pop cuc-nghiem-thu-danh-sach
  → no token = auth gate login ACCEPT_LOGIN
  → missing/empty id = empty «Không tìm thấy hồ sơ nghiệm thu.» + Thử lại · không GET
  → appear = GET patrol/nghiem-thu/{id}
  → bind RO · hide-null (14 fields)
  → km = chainageKmOnly(chainageSpanText(kmFrom,kmTo), route)
  → dates = ICT DateText · template = templateLabel || templateType
  → assignee = assigneeName || assigneeCode · zone = zoneOrgCode || vpOrgCode
  → null/404 = empty + retry · 4xx/5xx/catch = toast + empty + retry
  → tabs: none · map: none · cấm invent FAB / edit / export / filter / scores / media
```

## 3. Field inventory (kit dual · khớp DA + real-data §B)

| Field | VN | controlHint | Required | Kit dual | SF ↔ Material | Notes |
|-------|----|-------------|----------|----------|---------------|-------|
| navBack | Nghiệm thu | BackButton | * | `LinmTopBar` leading `#i-chevron-left` | `chevron.left` ↔ `ArrowBack` | iOS text+chevron · Android icon-only · pop list |
| title | Chi tiết nghiệm thu | Text | * | `LinmTopBar` title | — | LOOKUP `accept.detailTitle` |
| loading | Đang tải… | Progress | | chrome | — | LOOKUP `accept.loading` |
| emptyMiss | Không tìm thấy hồ sơ nghiệm thu. | EmptyChrome | | EmptyChrome | — | `detailMiss` · `data-field=emptyState` |
| btnRetry | Thử lại | Button | | `LinmSecondaryButton` | — | `errorRetry` · re-GET |
| errorToast | Không tải được… | Toast | | Toast | — | `loadError` · **cấm** alert |
| field.code | Mã | DetailField RO | | `LinmDetailField` | — | DTO `code` · hide-null · label **13** / value **≥16** |
| field.template | Mẫu | DetailField RO | | `LinmDetailField` | — | `templateLabel \|\| templateType` |
| field.route | Tuyến | DetailField RO | | `LinmDetailField` | — | `route` |
| field.km | KM | DetailField RO | | `LinmDetailField` | — | derived kmFrom/kmTo + route |
| field.status | Trạng thái | DetailField RO | | `LinmDetailField` | — | `status` |
| field.result | Kết quả | DetailField RO | | `LinmDetailField` | — | `resultCode` |
| field.resultNote | Ghi chú kết quả | DetailField RO | | `LinmDetailField` | — | `resultNote` |
| field.inspectedAt | Ngày nghiệm thu | DateText RO | | `LinmDetailField` | — | ICT |
| field.workStarted | Bắt đầu | DateText RO | | `LinmDetailField` | — | `workStartedAt` ICT |
| field.workEnded | Kết thúc | DateText RO | | `LinmDetailField` | — | `workEndedAt` ICT |
| field.assignee | Người nghiệm thu | DetailField RO | | `LinmDetailField` | — | name \|\| code |
| field.zone | Khu | DetailField RO | | `LinmDetailField` | — | zoneOrgCode \|\| vpOrgCode |
| field.fieldInfo | Thông tin hiện trường | DetailField RO | | `LinmDetailField` | — | `fieldInfo` |
| field.note | Ghi chú | DetailField RO | | `LinmDetailField` | — | `note` |

### Demo / fallback SSOT (UI ref only · runtime ≠ demo)

| Field | Value |
|-------|-------|
| Title | Chi tiết nghiệm thu |
| Back | Nghiệm thu (iOS text) |
| Mã | NT-QL1A-0012 |
| Mẫu | Nghiệm thu định kỳ |
| Tuyến | QL.1A |
| KM | 10+000 — 10+500 |
| Trạng thái | completed |
| Kết quả | Đạt |
| Ghi chú kết quả | Đạt yêu cầu kỹ thuật |
| Ngày nghiệm thu | 18/11/2026 09:30 |
| Bắt đầu | 18/11/2026 08:00 |
| Kết thúc | 18/11/2026 09:15 |
| Người nghiệm thu | Nguyễn Văn A |
| Khu | Khu 1 |
| Thông tin hiện trường | Mặt đường khô, tầm nhìn tốt |
| Ghi chú | Không phát sinh |
| Empty | Không tìm thấy hồ sơ nghiệm thu. |
| Retry | Thử lại |
| Loading | Đang tải… |
| Toast err | Không tải được dữ liệu nghiệm thu. |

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
| Form zones | Sheet detail RO · TopBar + fields · empty/retry · **không** A–D list · **không** scores/media |
| SSOT | control-hint · real-data §B · PO · web AcceptDetailPage `PH-10` |
| **reviewUrl** | iOS + Android `file://…#sc-cuc-nghiem-thu-danh-sach-detail` (meta trên) |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |

### Wire (sheet detail RO)

```
[Nav] back · title «Chi tiết nghiệm thu»
[Body] card: Mã / Mẫu / Tuyến / KM / Trạng thái / Kết quả / Ghi chú kết quả /
       Ngày nghiệm thu / Bắt đầu / Kết thúc / Người nghiệm thu / Khu /
       Thông tin hiện trường / Ghi chú
[Empty] «Không tìm thấy hồ sơ nghiệm thu.» + [Thử lại]
[Loading] «Đang tải…»
[Toast] loadError
```

## 6. Cấm

- WebView HTML · `mfeStdUrl` · `yarn start:std` / e2e ở role này
- Invent FAB / Edit / Save / filter / export / scores / media / segment / Tab 5 trên slug
- Invent POST/PUT/DELETE · path ≠ `patrol/nghiem-thu/{id}` · ERP.*
- Fake 200 / hardcode DTO khi live · ship watermark / device label / «Có mạng»
- Re-scan demo (`GAP-DES-DEMO-RESCAN-01`) · Step 4b / migration / e2e
- Confirm 1 platform only · thiếu `ux-analy` / `demo-parity` Must

## 7. Handoff → SA

| Field | Value |
|-------|-------|
| Next slash | `/agent-sa-mobile` |
| BFF | `GET patrol/nghiem-thu/{id}` · Step 4b **N/A** · **cấm** migration mới |
| Real-data | `_data-analy/cuc-nghiem-thu-danh-sach-detail-real-data.md` §A+§B · map:none |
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
| generatedAt | 2026-11-19T04:40:00.000Z |
| versionGate | ok |
| contentHash | sha256:cntdd-detail-design-20261119-044000 |
| priorContentHash | sha256:313fdcda35f111bdc3f7b86f40828e40465cac31e4fa16e3da9ca4746a5fdcea |
| taskId | `task_2b1589a3` |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.08.25.01 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=ok -->
