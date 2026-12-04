# Design — hoat-dong (mobile hub · Hoạt động `/hoat-dong`)

| Field | Value |
|-------|-------|
| feature | `hoat-dong` |
| title | [Design] [Mobile] Hoạt động quản lý, bảo trì đường bộ |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_e8b6f419`) |
| packKind | **`hub`** (PO confirm · data-analy) |
| changeScope | `new_page` |
| formPattern | **N/A** (hub · no form) |
| kit_missing_confirm | **N/A** — reuse `LinmTopBar` · `LinmListRow` / hub row · ActivityIcon (cal/tools/tasks/cloud/shield/chart) · `LinmToast` |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/ui/prototype/ios/index.html#sc-hoat-dong` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/ui/prototype/android/index.html#sc-hoat-dong` |
| peerStdUrl | — (native · **cấm** mfeStdUrl) |
| real_view_parity | `v1` |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| html-to-native | `ui/html-to-native-map.md` |
| updatedAt | `2026-11-20T04:50:00.000Z` |
| taskId | `task_e8b6f419` |
| contentHash | sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d |
| hashSkip | **yes** — analy done · **cấm** re-scan DemoRoot (**GAP-DES-DEMO-RESCAN-01**) |

## 0. Context & sources

| ID | Path |
|----|------|
| CTX | `docs/context/features/hoat-dong.md` |
| DA | `_data-analy/hoat-dong-control-hint.md` · `hoat-dong-real-data.md` · `hoat-dong-action-tree.md` · `hoat-dong-bff-endpoints.md` |
| PO | `po/requirement.md` · `handoff/po-compact.md` |
| WEB SSOT | `ActivityHomePage.tsx` · `HubCards.ActivityHome` · `lookupStatic.ts` · `LAY-HUB` (cite only · **không** crawl DemoRoot) |
| DEM | `specs/hoat-dong/ui/prototype/{ios,android}/index.html` |

**Cấm** `mfeStdUrl` / `yarn start:std` / invent hub API / ERP.* / row tài sản root (GAP-LAY-HUB-7) / gộp sibling body.

## 1. Pattern

| Surface | Full-screen hub · **không** Modal/Sheet · **không** tab content |
| Action this slug | Auth gate · hero + 6 HubRow nav · **không** viewChip |
| Frame | iOS 390×844 · Android 412×915 |
| BFF | **none** · URL-MAP `api: —` · Step 4b **N/A** |
| Offline | Hub **mở** sau auth (static LOOKUP + assets) |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | CTA / hành vi |
|------------|--------|---------------|
| `DES-MOB-HD` `#sc-hoat-dong` `LAY-HUB` | Hoạt động quản lý, bảo trì đường bộ | hero + 6 rows · `data-testid=activity-home` |
| `DES-MOB-HD-HERO` | Hero | pageTitleL1/L2 · heroPhoto decorative |
| `DES-MOB-HD-ROWS` | 6 cửa | rowPlan…rowReport · chevron |

### IA lock

```
(entry /hoat-dong · signed-in required)
  → guest → login next=/cuc/dbvn
  → #sc-hoat-dong DES-MOB-HD LAY-HUB   ← this pack
  → rowPlan → push hoat-dong-ke-hoach
  → rowPatrol → push hoat-dong-tuan
  → rowAccept → push hoat-dong-nghiem-thu
  → rowStorm → push hoat-dong-thien-tai
  → rowSafety → push hoat-dong-atgt
  → rowReport → push hoat-dong-bao-cao
  → navBack → pop trang-chu / shell
  → tabs: none (content)
  → không form / sheet / Lưu · không row tài sản (GAP-LAY-HUB-7)
  → sibling pending_confirm = route đúng slug · cấm start (GAP-MOB-ACT-06)
```

## 3. Field inventory (kit dual)

| Field | VN | controlHint | Kit dual | SF ↔ Material | Type / pad |
|-------|----|-------------|----------|---------------|------------|
| pageTitleL1 | Hoạt động quản lý, | Text | `LinmTopBar` / title | — | ≥16 |
| pageTitleL2 | bảo trì đường bộ | Text | title line 2 | — | ≥16 |
| navBack | Quay lại | BackButton | `LinmTopBar` back | `chevron.left` ↔ `ArrowBack` | → trang-chu |
| heroPhoto | (home hero) | ImageHero | Image decorative | — | full · `map:none` |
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

Toast → `LinmToast`. **Cấm** invent glyph ngoài cal / tools / tasks / cloud / shield / chart · **cấm** invent row tài sản.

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
| Caption | `#8E8E93` / `#79747E` | subs 13 |

**Cấm** skin đỏ CCCD · **cấm** M3 tím invent · **cấm** watermark Gói / «gen realapp».

## 5. Parity note (iOS ↔ Android)

| Item | iOS | Android |
|------|-----|---------|
| LOOKUP copy VN | **cùng** | **cùng** |
| 6 rows + auth · **không** viewChip | **cùng** | **cùng** |
| Frame | 390×844 | 412×915 |
| Row chrome | HIG grouped list / card | M3 list / elevated OK |
| Icons | SF / asset motif web | Material / vector same motif |

## Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| Zones | `LAY-HUB` · hero · 6 rows · navBack |
| Form zones | N/A (hub) |
| SSOT | control-hint · real-data §A+§B · PO Screens |
| **reviewUrlIos** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/ui/prototype/ios/index.html#sc-hoat-dong` |
| **reviewUrlAndroid** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/ui/prototype/android/index.html#sc-hoat-dong` |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |

### Wire (hub)

```
[TopBar] navBack · pageTitleL1 ≥16 · pageTitleL2 ≥16
[Hero] heroPhoto decorative (map:none)
[Rows] rowPlan · rowPatrol · rowAccept · rowStorm · rowSafety · rowReport (+sub +icon +chevron)
[Chrome] toast · tabs content = none · OUT row tài sản
```

## 6. Cấm

- WebView HTML · `mfeStdUrl` · `yarn start:std` / e2e ở role design
- Invent tab content · invent hub API · invent `#i-*`
- `UIAlert` / `AlertDialog` / `window.alert`
- Gộp sibling · start `pending_confirm` · submit Lưu trên hub
- Row tài sản trên root (GAP-LAY-HUB-7) · enqueue `hoat-dong-tai-san` từ root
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
| siblings | hoat-dong-ke-hoach · hoat-dong-tuan · hoat-dong-nghiem-thu · hoat-dong-thien-tai · hoat-dong-atgt · hoat-dong-bao-cao = **pending_confirm** |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-20T04:50:00.000Z` |
| contentHash | sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d |
| sources | hoat-dong-control-hint · hoat-dong-real-data · po/requirement · ACTIVITY_LOOKUP_STATIC cite |
