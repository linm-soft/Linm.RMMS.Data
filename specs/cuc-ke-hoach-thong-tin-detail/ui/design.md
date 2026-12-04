# Design — cuc-ke-hoach-thong-tin-detail (mobile · Chi tiết kế hoạch)

| Field | Value |
|-------|-------|
| feature | `cuc-ke-hoach-thong-tin-detail` |
| title | [Design] [Mobile] [Cục · Kế hoạch] -> Chi tiết kế hoạch |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_c49cb81c`) |
| packKind | **`sheet`** (PO + analy) |
| changeScope | `new_page` (native) · web PlanInfoDetailPage live RO |
| formPattern | **N/A** (sheet detail RO · no submit) |
| real_view_parity | `v1` · native dual · peerStdUrl **—** · **cấm** mfeStdUrl |
| stack | `native_dual` |
| kit_missing_confirm | **N/A** — reuse `LinmTopBar` · `LinmDetailField` · `LinmSecondaryButton` · EmptyChrome · Toast |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/ui/prototype/ios/index.html#sc-cuc-ke-hoach-thong-tin-detail` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/ui/prototype/android/index.html#sc-cuc-ke-hoach-thong-tin-detail` |
| peerStdUrl | — (native · **cấm** mfeStdUrl) · peer visual = web `PlanInfoDetailPage` `PH-10` |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| demo-parity | `ui/review/demo-parity.md` · Must **closed** |
| html-map | `ui/html-to-native-map.md` |
| prior · po | `confirmed` · `po/requirement.md` · compact `handoff/po-compact.md` |
| prior · data_analy | `confirmed` · contentHash `sha256:667ed182b82205c5d7aba912c95d1b0188079c5d747114ea6805bc38d51b5034` · **hash skip** · **cấm** re-scan |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / start:std ở role này |
| updatedAt | `2026-11-18T20:30:00.000Z` |
| taskId | `task_c49cb81c` |

## 0. Context & Demo (hash skip — **cấm** re-scan)

| ID | Path | Notes |
|----|------|-------|
| DA | `_data-analy/cuc-ke-hoach-thong-tin-detail-control-hint.md` · `…-real-data.md` · `…-action-tree.md` · `…-bff-endpoints.md` | inventory + bind §A+§B · **GAP-DES-DEMO-RESCAN-01** |
| PO | `po/requirement.md` · `handoff/po-compact.md` | Sheet detail RO · Leave N/A |
| CTX | `docs/context/features/cuc-ke-hoach-thong-tin-detail.md` | written analy |
| DEM | `ui/prototype/{ios,android}/index.html` `#sc-cuc-ke-hoach-thong-tin-detail` | UI ref · runtime = GET |
| PARENT | `cuc-ke-hoach-thong-tin` list row → push + id | **cấm** reimplement list |
| WEB | `PlanInfoDetailPage.tsx` `data-testid=cuc-ke-hoach-thong-tin-detail` `PH-10` | visual peer |
| TWIN | `hoat-dong-ke-hoach-thong-tin-detail` share body | pending_confirm · **cấm** start |

**Cấm** `mfeStdUrl` / `yarn start:std` / WebView HTML-as-app / ERP.* / re-crawl demo / invent write CTA / progress slider.

## 1. Pattern

| | |
|--|--|
| Surface | Push Full `#sc-cuc-ke-hoach-thong-tin-detail` · TopBar + detail fields · **không** Tab 5 shell · **không** bottom-sheet chrome |
| FormMode | display GET (read-only) |
| Action this slug | Appear GET by id · bind RO · empty/retry · toast err · back list · auth gate |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| Frame | iOS 390×844 · Android 412×915 · safe area |
| BFF | **chỉ** `GET maintenance/work-orders/{id}` · **cấm** invent write / PATCH progress |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | Zones | CTA |
|------------|--------|-------|-----|
| `DES-MOB-PLAN-INFO-DETAIL` `#sc-cuc-ke-hoach-thong-tin-detail` | Chi tiết kế hoạch | Nav · Fields · Empty/Retry · Loading · Toast | retry / pop |
| `DES-MOB-PLAN-INFO-DETAIL-NAV` | Nav | back · title **Chi tiết kế hoạch** | pop → `cuc-ke-hoach-thong-tin` |
| `DES-MOB-PLAN-INFO-DETAIL-FIELDS` | Fields RO | code · title · route · workType · status · dueAt · progress · team · assignee · note | — |
| `DES-MOB-PLAN-INFO-DETAIL-EMPTY` | Empty | miss copy + Thử lại | re-GET |
| `DES-MOB-PLAN-INFO-DETAIL-LOADING` | Loading | Đang tải… | — |

### IA lock

```
(auth) Login → … → #sc-cuc-ke-hoach-thong-tin (list)
  → row + id → push #sc-cuc-ke-hoach-thong-tin-detail   ← this pack
#sc-cuc-ke-hoach-thong-tin-detail  DES-MOB-PLAN-INFO-DETAIL  data-testid=cuc-ke-hoach-thong-tin-detail  zone=PH-10
  → nav back = pop cuc-ke-hoach-thong-tin (planInfoListBase)
  → no token = auth gate login PLAN_INFO_LOGIN
  → missing/empty id = empty «Không tìm thấy kế hoạch.» + Thử lại · không GET
  → appear = GET maintenance/work-orders/{id}
  → bind RO fields · empty string → — · progress = `{n}%` display-only · cấm PATCH
  → null/404 = empty + retry · 4xx/5xx/catch = toast + empty + retry
  → tabs: none · cấm invent FAB / edit / export / filter / progress control
  → twin share body · enqueue pending_confirm only
```

## 3. Field inventory (kit dual · khớp DA-01 + real-data §B)

| Field | VN | controlHint | Required | Kit dual | SF ↔ Material | Notes |
|-------|----|-------------|----------|----------|---------------|-------|
| navBack | Thông tin chung | BackButton | * | `LinmTopBar` leading `#i-chevron-left` | `chevron.left` ↔ `ArrowBack` | iOS text+chevron · Android icon-only · pop list |
| title | Chi tiết kế hoạch | Text | * | `LinmTopBar` title | — | LOOKUP `planInfo.detailTitle` · dual same |
| loading | Đang tải… | Progress | | chrome | — | `planInfo.loading` |
| emptyMiss | Không tìm thấy kế hoạch. | EmptyChrome | | EmptyChrome | — | `planInfo.detailMiss` · `data-field=emptyState` |
| btnRetry | Thử lại | Button | | `LinmSecondaryButton` | — | `errorRetry` · re-GET |
| errorToast | Không tải được kế hoạch. | Toast | | Toast | — | `planInfo.loadError` · **cấm** alert |
| fieldCode | Mã | Text (RO) | * | `LinmDetailField` | — | `code` · empty → `—` · label **13** / value **≥16** |
| fieldTitle | Tiêu đề | Text (RO) | | `LinmDetailField` | — | `title` trim · empty → `—` |
| fieldRoute | Tuyến | Text (RO) | | `LinmDetailField` | — | `routeName` |
| fieldWorkType | Loại việc | Text (RO) | | `LinmDetailField` | — | LOOKUP `planInfo.workType.*` |
| fieldStatus | Trạng thái | Text (RO) | | `LinmDetailField` | — | LOOKUP `planInfo.status.*` · `canceled`→cancelled |
| fieldDueAt | Hạn | DateText (RO) | | `LinmDetailField` | — | ICT ymd · empty → `—` |
| fieldProgress | Tiến độ | Text (RO) | | `LinmDetailField` | — | `{n}%` · **cấm** PATCH |
| fieldTeam | Đơn vị | Text (RO) | | `LinmDetailField` | — | `teamName` |
| fieldAssignee | Người nhận | Text (RO) | | `LinmDetailField` | — | `assigneeName` |
| fieldNote | Ghi chú | Text (RO) | | `LinmDetailField` | — | `note \|\| description` · empty → `—` |

### Demo / fallback SSOT (UI ref only · runtime ≠ demo)

| Field | Value |
|-------|-------|
| Title | Chi tiết kế hoạch |
| Back | Thông tin chung (iOS text) |
| Mã | KH-2026-0012 |
| Tiêu đề | Vá ổ gà QL.1A Km 12+200 |
| Tuyến | QL.1A |
| Loại việc | Sửa chữa |
| Trạng thái | Đang thực hiện |
| Hạn | 2026-11-30 |
| Tiến độ | 45% |
| Đơn vị | Đội QLĐB 1 |
| Người nhận | Nguyễn Văn A |
| Ghi chú | Ưu tiên đoạn Phan Rang |
| Empty | Không tìm thấy kế hoạch. |
| Retry | Thử lại |
| Loading | Đang tải… |
| Toast err | Không tải được kế hoạch. |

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
| SSOT | control-hint · real-data §B · PO §5 · web PlanInfoDetailPage `PH-10` |
| **reviewUrl** | iOS + Android `file://…#sc-cuc-ke-hoach-thong-tin-detail` (meta trên) |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |

### Wire (sheet detail RO)

```
[Nav] back · title «Chi tiết kế hoạch»
[Body] card: Mã / Tiêu đề / Tuyến / Loại việc / Trạng thái / Hạn / Tiến độ / Đơn vị / Người nhận / Ghi chú
[Empty] «Không tìm thấy kế hoạch.» + [Thử lại]
[Loading] «Đang tải…»
[Toast] planInfo.loadError
```

## 6. Cấm

- WebView HTML · `mfeStdUrl` · `yarn start:std` / e2e ở role này
- Invent FAB / Edit / Save / filter / export / map / segment / Tab 5 / progress slider trên slug
- Invent POST/PUT/DELETE / PATCH progress · path ≠ `maintenance/work-orders/{id}` · ERP.*
- Fake 200 / hardcode 1 WO khi live · ship watermark / device label / «Có mạng»
- Re-scan demo (`GAP-DES-DEMO-RESCAN-01`) · Step 4b / migration / e2e
- Confirm 1 platform only · thiếu `ux-analy` / `demo-parity` Must
- Start twin `hoat-dong-ke-hoach-thong-tin-detail` (`GAP-MOB-ACT-06`)

## 7. Handoff → SA

| Field | Value |
|-------|-------|
| Next slash | `/agent-sa-mobile` |
| BFF | `GET maintenance/work-orders/{id}` · Step 4b **N/A** · **cấm** migration mới |
| Real-data | `_data-analy/cuc-ke-hoach-thong-tin-detail-real-data.md` §A+§B |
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
| generatedAt | 2026-11-18T20:30:00.000Z |
| versionGate | ok |
| contentHash | sha256:667ed182b82205c5d7aba912c95d1b0188079c5d747114ea6805bc38d51b5034 |
| priorContentHash | sha256:667ed182b82205c5d7aba912c95d1b0188079c5d747114ea6805bc38d51b5034 |
| taskId | `task_c49cb81c` |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.08.25.01 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=ok -->
