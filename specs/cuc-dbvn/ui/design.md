# Design — cuc-dbvn (mobile hub · Staff hoạt động Cục)

| Field | Value |
|-------|-------|
| feature | `cuc-dbvn` |
| title | [Design] [Mobile] Hoạt động quản lý, bảo trì đường bộ |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_71edd013`) |
| packKind | **`hub`** (PO confirm · data-analy) |
| changeScope | `new_page` |
| formPattern | **N/A** (hub · no form) |
| kit_missing_confirm | **N/A** — reuse `LinmTopBar` · `LinmListRow` / hub row · ActivityIcon (cal/tools/tasks/cloud/shield/chart) · optional chip · `LinmToast` |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/ui/prototype/ios/index.html#sc-cuc-dbvn` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/ui/prototype/android/index.html#sc-cuc-dbvn` |
| peerStdUrl | — (native · **cấm** mfeStdUrl) |
| real_view_parity | `v1` |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| html-to-native | `ui/html-to-native-map.md` |
| updatedAt | `2026-11-19T03:58:00.000Z` |
| taskId | `task_71edd013` |
| contentHash | sha256:57fc5e9e23d10082c2020911a481e3422d31262e1c000d1428fb1449824c0b54 |
| hashSkip | **yes** — analy done · **cấm** re-scan DemoRoot (**GAP-DES-DEMO-RESCAN-01**) |

## 0. Context & sources

| ID | Path |
|----|------|
| CTX | `docs/context/features/cuc-dbvn.md` |
| DA | `_data-analy/cuc-dbvn-control-hint.md` · `cuc-dbvn-real-data.md` · `cuc-dbvn-action-tree.md` · `cuc-dbvn-bff-endpoints.md` |
| PO | `po/requirement.md` · `handoff/po-compact.md` |
| WEB SSOT | `CucHomePage.tsx` · `HubCards.tsx` · `lookupStatic.ts` · `data-testid=cuc-home` · `LAY-HUB` (cite only · **không** crawl DemoRoot) |
| DEM | `specs/cuc-dbvn/ui/prototype/{ios,android}/index.html` |

**Cấm** `mfeStdUrl` / `yarn start:std` / invent dbvn-home API / ERP.* / invent `rootAsset` / gộp sibling body.

## 1. Pattern

| Surface | Full-screen hub · **không** Modal/Sheet · **không** tab content |
| Action this slug | Auth gate · hero + 6 HubRow nav · optional viewChip |
| Frame | iOS 390×844 · Android 412×915 |
| BFF | **none** · URL-MAP `api: —` · Step 4b **N/A** |
| Offline | Hub **mở** sau auth (static LOOKUP + assets) |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | CTA / hành vi |
|------------|--------|---------------|
| `DES-MOB-CUC-DBVN` `#sc-cuc-dbvn` `LAY-HUB` | Hoạt động quản lý, bảo trì đường bộ | hero + 6 rows · `data-testid=cuc-home` |
| `DES-MOB-CUC-DBVN-HERO` | Hero | pageTitleL1/L2 · heroPhoto decorative |
| `DES-MOB-CUC-DBVN-ROWS` | 6 cửa | rowPlan…rowReport · chevron |
| `DES-MOB-CUC-DBVN-CHIP` | View chip | optional · `canPickRole` → role-gate |

### IA lock

```
(entry /cuc/dbvn · signed-in required)
  → guest → login next=/cuc/dbvn
  → #sc-cuc-dbvn DES-MOB-CUC-DBVN LAY-HUB   ← this pack
  → rowPlan → push cuc-ke-hoach
  → rowPatrol → push cuc-tuan
  → rowAccept → push cuc-nghiem-thu
  → rowStorm → push cuc-thien-tai
  → rowSafety → push cuc-atgt
  → rowReport → push cuc-bao-cao
  → viewChip (canPickRole) → push web-rmms-role-gate · cấm enqueue
  → navBack → pop cuc
  → tabs: none (content)
  → không form / sheet / Lưu (GAP-MOB-ACT-02 = none)
  → sibling pending_confirm = route đúng slug · cấm start (GAP-MOB-ACT-06)
```

## 3. Field inventory (kit dual)

| Field | VN | controlHint | Kit dual | SF ↔ Material | Type / pad |
|-------|----|-------------|----------|---------------|------------|
| pageTitleL1 | Hoạt động quản lý, | Text | `LinmTopBar` / title | — | ≥16 |
| pageTitleL2 | bảo trì đường bộ | Text | title line 2 | — | ≥16 |
| navBack | Quay lại | BackButton | `LinmTopBar` back | `chevron.left` ↔ `ArrowBack` | — |
| heroPhoto | (home hero) | Image | Image decorative | — | full · `map:none` |
| rowPlan | Kế hoạch bảo trì | HubRow | `LinmListRow` | cal | ≥16 |
| rowPlanSub | Lập, phê duyệt và theo dõi kế hoạch | Text | caption | — | 13 |
| rowPlanIcon | cal | Icon | ActivityIcon `cal` | `calendar` ↔ `CalendarMonth` | — |
| rowPatrol | Hoạt động Tuần đường và Tuần kiểm đường bộ | HubRow | `LinmListRow` | tools | ≥16 |
| rowPatrolSub | Kiểm tra, phát hiện, xử lý, theo dõi hiện trạng | Text | caption | — | 13 |
| rowPatrolIcon | tools | Icon | ActivityIcon `tools` | `wrench.and.screwdriver` ↔ `Handyman` | — |
| rowAccept | Nghiệm thu, thanh toán | HubRow | `LinmListRow` | tasks | ≥16 |
| rowAcceptSub | Nghiệm thu khối lượng, hồ sơ, thanh toán | Text | caption | — | 13 |
| rowAcceptIcon | tasks | Icon | ActivityIcon `tasks` | `checklist` ↔ `TaskAlt` | — |
| rowStorm | Phòng chống thiên tai | HubRow | `LinmListRow` | cloud | ≥16 |
| rowStormSub | Theo dõi, cảnh báo, chỉ đạo ứng phó | Text | caption | — | 13 |
| rowStormIcon | cloud | Icon | ActivityIcon `cloud` | `cloud.fill` ↔ `Cloud` | — |
| rowSafety | An toàn giao thông | HubRow | `LinmListRow` | shield | ≥16 |
| rowSafetySub | Quản lý ATGT, khắc phục điểm đen, điểm tiềm ẩn tai nạn | Text | caption | — | 13 |
| rowSafetyIcon | shield | Icon | ActivityIcon `shield` | `shield.fill` ↔ `Shield` | — |
| rowReport | Báo cáo, thống kê | HubRow | `LinmListRow` | chart | ≥16 |
| rowReportSub | Tổng hợp, phân tích, báo cáo định kỳ | Text | caption | — | 13 |
| rowReportIcon | chart | Icon | ActivityIcon `chart` | `chart.bar` ↔ `BarChart` | — |
| rowChevron | › | Chrome | chevron | `chevron.right` ↔ `ChevronRight` | — |
| viewChip | Cục đường bộ Việt Nam | Chip | chrome chip | — | 13 · optional |

Toast → `LinmToast`. **Cấm** invent glyph ngoài cal / tools / tasks / cloud / shield / chart · **cấm** invent `rootAsset`.

## 4. Brand

| Token | Hex | Dùng |
|-------|-----|------|
| Primary | `#0C84C0` | accent · icon chip |
| Sky deep | `#0B4F8A` | top bar / hero wash |
| Sky mid | `#2A9AD4` | hero wash |
| Surface iOS | `#F2F2F7` | list underlay |
| Surface Android | `#F2F2F7` / M3 `#FFFBFE` chrome OK | list underlay |
| Card | `#FFFFFF` | hub rows |
| Label | `#1C1C1E` | row titles ≥16 |
| Caption | `#8E8E93` / `#79747E` | subs · chip 13 |
| Chip | `#E8F4FB` / border `#0C84C0` | viewChip |

**Cấm** skin đỏ CCCD · **cấm** M3 tím invent · **cấm** watermark Gói / «gen realapp».

## 5. Parity note (iOS ↔ Android)

| Item | iOS | Android |
|------|-----|---------|
| LOOKUP copy VN | **cùng** | **cùng** |
| 6 rows + auth + optional chip | **cùng** | **cùng** |
| Frame | 390×844 | 412×915 |
| Row chrome | HIG grouped list / card | M3 list / elevated OK |
| Icons | SF / asset motif web | Material / vector same motif |

## Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| Zones | `LAY-HUB` · hero · 6 rows · viewChip · navBack |
| Form zones | N/A (hub) |
| SSOT | control-hint · real-data §A+§B · PO Screens |
| **reviewUrlIos** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/ui/prototype/ios/index.html#sc-cuc-dbvn` |
| **reviewUrlAndroid** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/ui/prototype/android/index.html#sc-cuc-dbvn` |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |

### Wire (hub)

```
[TopBar] navBack · pageTitleL1 ≥16 · pageTitleL2 ≥16 · viewChip?
[Hero] heroPhoto decorative (map:none)
[Rows] rowPlan · rowPatrol · rowAccept · rowStorm · rowSafety · rowReport (+sub +icon +chevron)
[Chrome] toast · tabs content = none
```

## 6. Cấm

- WebView HTML · `mfeStdUrl` · `yarn start:std` / e2e ở role design
- Invent tab content · invent `#i-*` · invent `GET …/cuc/dbvn`
- `UIAlert` / `AlertDialog` / `window.alert`
- Gộp sibling · start `pending_confirm` · submit Lưu trên hub
- Invent row `rootAsset`
- Device label «iPhone»/«Android» như product title · Signal tap cycle
- Board prototype không prefix `ios/` · `android/` (**GAP-MOB-DES-PFX-01**)

## 7. Handoff → SA

| Field | Value |
|-------|-------|
| Next slash | `/agent-sa-mobile` |
| BFF | **none** · Step 4b **N/A** |
| Open Q | none |
| Chain | roleOnly=design · **không** chain SA turn này (**GAP-PKT-ROLE-01**) |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** design chạy e2e |
| siblings | cuc-ke-hoach · cuc-tuan · cuc-nghiem-thu · cuc-thien-tai · cuc-atgt · cuc-bao-cao = **pending_confirm** |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T03:58:00.000Z` |
| contentHash | sha256:57fc5e9e23d10082c2020911a481e3422d31262e1c000d1428fb1449824c0b54 |
| sources | cuc-dbvn-control-hint · cuc-dbvn-real-data · po/requirement · ACTIVITY_LOOKUP_STATIC cite |
