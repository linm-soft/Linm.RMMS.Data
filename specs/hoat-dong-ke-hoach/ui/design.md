# Design — hoat-dong-ke-hoach (mobile hub · Kế hoạch bảo trì)

| Field | Value |
|-------|-------|
| feature | `hoat-dong-ke-hoach` |
| title | [Design] [Mobile] Kế hoạch bảo trì |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_65f8e5f1`) |
| packKind | **`hub`** (PO confirm · data-analy) |
| changeScope | `new_page` |
| formPattern | **N/A** (hub · no form) |
| kit_missing_confirm | **N/A** — reuse `LinmTopBar` · `LinmListRow` / HubRow · Accordion · PlaceholderRow · ActivityIcon (cal/info/road) · `LinmToast` |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/ui/prototype/ios/index.html#sc-hoat-dong-ke-hoach` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/ui/prototype/android/index.html#sc-hoat-dong-ke-hoach` |
| peerStdUrl | — (native · **cấm** mfeStdUrl) |
| real_view_parity | `v1` |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| html-to-native | `ui/html-to-native-map.md` |
| updatedAt | `2026-11-20T06:45:00.000Z` |
| taskId | `task_65f8e5f1` |
| contentHash | sha256:6cc24e1639b12e970b5a0e7f52d36cd5d492864f2f6f30bf5aae609b933700f9 |
| priorHash | sha256:6cc24e1639b12e970b5a0e7f52d36cd5d492864f2f6f30bf5aae609b933700f9 |
| hashSkip | **yes** — analy done · **cấm** re-scan DemoRoot (**GAP-DES-DEMO-RESCAN-01**) |

## 0. Context & sources

| ID | Path |
|----|------|
| CTX | `docs/context/features/hoat-dong-ke-hoach.md` |
| DA | `_data-analy/hoat-dong-ke-hoach-control-hint.md` · `hoat-dong-ke-hoach-real-data.md` · `hoat-dong-ke-hoach-action-tree.md` · `hoat-dong-ke-hoach-bff-endpoints.md` |
| PO | `po/requirement.md` · `handoff/po-compact.md` |
| WEB SSOT | `PlanHubPage.tsx` · `HubCards.tsx` · `lookupStatic.ts` · `LAY-PLAN` / `PH-HUB` (cite only · **không** crawl DemoRoot) |
| TWIN | `cuc-ke-hoach` (done · share PlanHubPage · **cấm** overwrite) |
| DEM | `specs/hoat-dong-ke-hoach/ui/prototype/{ios,android}/index.html` |

**Cấm** `mfeStdUrl` / `yarn start:std` / invent `api/v1/hoat-dong/ke-hoach/*` / ERP.* / invent kid BY-URL / bind work-orders trên hub / toolbar-export / re-scan demo / overwrite twin.

## 1. Pattern

| Surface | Full-screen hub · **không** Modal/Sheet · **không** tab content |
| Action this slug | Auth gate · planInfo HubRow nav · 4 zone accordion · 12 placeholder kids · focus query |
| Frame | iOS 390×844 · Android 412×915 |
| BFF | **none** · URL-MAP `api: —` · Step 4b **N/A** |
| Offline | Hub **mở** sau auth (static LOOKUP) |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | CTA / hành vi |
|------------|--------|---------------|
| `DES-MOB-HDKH` `#sc-hoat-dong-ke-hoach` `LAY-PLAN` `PH-HUB` | Kế hoạch bảo trì | title + planInfo + 4 zones · `data-testid=hoat-dong-ke-hoach` |
| `DES-MOB-HDKH-PLAN-INFO` | Thông tin chung | HubRow → `hoat-dong-ke-hoach-thong-tin` |
| `DES-MOB-HDKH-ZONES` | Khu QLĐB 1..4 | Accordion local · default zone1 open |
| `DES-MOB-HDKH-KIDS` | BD TX / SC ĐK / SC ĐX ×4 | PlaceholderRow · no-op · pending copy |

### IA lock

```
(entry /hoat-dong/ke-hoach · from hoat-dong rowPlan · signed-in required)
  → guest → login next=/hoat-dong/ke-hoach
  → #sc-hoat-dong-ke-hoach DES-MOB-HDKH LAY-PLAN PH-HUB   ← this pack
  → rowPlanInfo → push hoat-dong-ke-hoach-thong-tin
  → zone1..4 header → toggle accordion (local)
  → kidRoutine/Periodic/Emergency → no-op · pendingCopy «Chưa có màn hình.»
  → ?focus=planPeriodic|planEmergency|planZone{2..4}{Routine|Periodic|Sudden}
       → open đúng zone · scroll kid data-focus=1
  → navBack → pop hoat-dong
  → tabs: none · toolbar: none · không form / sheet / Lưu
  → twin cuc-ke-hoach = done · cite share · cấm overwrite
  → sibling hoat-dong-ke-hoach-thong-tin = pending_confirm (cấm auto start)
  → cấm invent 12 kid BY-URL / NavLink
```

## 3. Field inventory (kit dual)

| Field | VN | controlHint | Kit dual | SF ↔ Material | Type / pad |
|-------|----|-------------|----------|---------------|------------|
| pageTitle | Kế hoạch bảo trì | Text | `LinmTopBar` title | cal motif | ≥16 |
| navBack | Quay lại | BackButton | `LinmTopBar` back | `chevron.left` ↔ `ArrowBack` | — |
| rowPlanInfo | Thông tin chung | HubRow | `LinmListRow` | info · tone blue | ≥16 |
| rowPlanInfoChevron | › | Chrome | chevron | `chevron.right` ↔ `ChevronRight` | — |
| zone1 | Khu Quản lý đường bộ 1 | AccordionHeader | expand/collapse | road | ≥16 · default open |
| zone2 | Khu Quản lý đường bộ 2 | AccordionHeader | expand/collapse | road | ≥16 |
| zone3 | Khu Quản lý đường bộ 3 | AccordionHeader | expand/collapse | road | ≥16 |
| zone4 | Khu Quản lý đường bộ 4 | AccordionHeader | expand/collapse | road | ≥16 |
| chevronZone | › / ▾ | Chrome | accordion | expanded = ▾ | — |
| kidRoutine ×4 | Bảo dưỡng thường xuyên | PlaceholderRow | kid + pending | — | ≥16 · **không** NavLink |
| kidPeriodic ×4 | Sửa chữa định kỳ | PlaceholderRow | kid + pending | — | ≥16 |
| kidEmergency ×4 | Sửa chữa đột xuất | PlaceholderRow | kid + pending | — | ≥16 |
| pendingCopy | Chưa có màn hình. | Text | caption | — | 13 |

Toast → `LinmToast` (nav toast only nếu cần). **Cấm** invent glyph ngoài cal / info / road · **cấm** invent kid routes.

## 4. Brand

| Token | Hex | Dùng |
|-------|-----|------|
| Primary | `#0C84C0` | accent · info/road chip |
| Sky deep | `#0B4F8A` | top wash optional |
| Sky mid | `#2A9AD4` | wash |
| Surface iOS | `#F2F2F7` | list underlay |
| Surface Android | `#F2F2F7` / M3 `#FFFBFE` chrome OK | list underlay |
| Card | `#FFFFFF` | hub rows · accordion |
| Label | `#1C1C1E` | titles ≥16 |
| Caption | `#8E8E93` / `#79747E` | pending 13 |
| Info tone | `#0C84C0` | planInfo icon chip |

**Cấm** skin đỏ CCCD · **cấm** M3 tím invent · **cấm** watermark Gói / «gen realapp».

## 5. Parity note (iOS ↔ Android)

| Item | iOS | Android |
|------|-----|---------|
| LOOKUP copy VN | **cùng** | **cùng** |
| planInfo + 4 zones × 3 kids + auth + focus | **cùng** | **cùng** |
| Frame | 390×844 | 412×915 |
| Accordion chrome | HIG disclosure | M3 expand OK |
| Icons | SF / asset motif web | Material / vector same motif |

## Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| Zones | `LAY-PLAN` · `PH-HUB` · planInfo · zone1..4 · kids · pendingCopy · navBack |
| Form zones | N/A (hub) |
| SSOT | control-hint · real-data §A+§B · PO Screens |
| **reviewUrlIos** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/ui/prototype/ios/index.html#sc-hoat-dong-ke-hoach` |
| **reviewUrlAndroid** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/ui/prototype/android/index.html#sc-hoat-dong-ke-hoach` |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |

### Wire (hub)

```
[TopBar] navBack · pageTitle ≥16 (cal)
[Row] rowPlanInfo (info blue) · chevron → thong-tin
[Accordion] zone1 (default open) · zone2 · zone3 · zone4
  └ kidRoutine · kidPeriodic · kidEmergency + pendingCopy × mỗi zone
[Chrome] toast · tabs content = none · toolbar = none
[Focus] ?focus=… → open zone + scroll kid
```

## 6. Cấm

- WebView HTML · `mfeStdUrl` · `yarn start:std` / e2e ở role design
- Invent tab content · invent kid BY-URL / NavLink · invent `GET …/hoat-dong/ke-hoach`
- Bind work-orders GET trên hub · toolbar / Excel export
- `UIAlert` / `AlertDialog` / `window.alert`
- Gộp sibling list/detail · overwrite twin `cuc-ke-hoach`
- Device label «iPhone»/«Android» như product title · Signal tap cycle
- Board prototype không prefix `ios/` · `android/` (**GAP-MOB-DES-PFX-01**)
- Re-scan DemoRoot (**GAP-DES-DEMO-RESCAN-01**)

## 7. Handoff → SA

| Field | Value |
|-------|-------|
| Next slash | `/agent-sa-mobile` |
| BFF | **none** · Step 4b **N/A** |
| Open Q | none |
| Chain | roleOnly=design · **không** chain SA turn này (**GAP-PKT-ROLE-01**) |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** design chạy e2e |
| twin | `cuc-ke-hoach` = **done** · cite share · **cấm** overwrite |
| sibling | `hoat-dong-ke-hoach-thong-tin` = **pending_confirm** |
| kids | 12 placeholder · **cấm** invent slug / enqueue |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| rulesVersion | 2026.11.15.2 |
| workflowVersion | 2026.11.18.1 |
| generatedAt | `2026-11-20T06:45:00.000Z` |
| contentHash | sha256:6cc24e1639b12e970b5a0e7f52d36cd5d492864f2f6f30bf5aae609b933700f9 |
| sources | hoat-dong-ke-hoach-control-hint · hoat-dong-ke-hoach-real-data · po-compact · twin cuc-ke-hoach cite · ACTIVITY_LOOKUP_STATIC cite |
