# PO — Requirement — cuc-dbvn (mobile hub · Staff hoạt động Cục)

| Field | Value |
|-------|-------|
| feature | `cuc-dbvn` |
| title | [Mobile] Hoạt động quản lý, bảo trì đường bộ |
| this role | `po` · `/agent-po-mobile` |
| changeScope | `new_page` |
| packKind | **`hub`** (PO confirm · data-analy) |
| stack | `native_dual` |
| thisAction | **Hub `/cuc/dbvn` only** · `#sc-cuc-dbvn` · `LAY-HUB` · hero + 6 rows · **cấm** gộp child hub body |
| status | `confirmed` (autoApprove=ON) |
| requestSource | run packet `task_3d3b887e` · `/agent-qldb-workflow-mobile` · roleOnly=`po` · `/agent-po-mobile` |
| autoApprove | **ON** — Design/SA tự confirm **khi tới lượt** · turn này **không** chain role khác (**GAP-PKT-ROLE-01**) |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/cuc-dbvn` · **cấm** `yarn e2e-qa` / `yarn start:std` / `mfeStdUrl` / test thủ công thay runtime · **cấm** e2e ở role PO |
| prior | data-analy **confirmed** · `specs/_data-analy/cuc-dbvn-control-hint.md` · `cuc-dbvn-bff-endpoints.md` · `cuc-dbvn-real-data.md` · `cuc-dbvn-action-tree.md` · contentHash `sha256:57fc5e9e23d10082c2020911a481e3422d31262e1c000d1428fb1449824c0b54` · compact `specs/cuc-dbvn/handoff/data_analy-compact.md` · **hash skip** → **cấm** re-scan DemoRoot / crawl CTX (**GAP-PO-DEMO-RESCAN-01**) · **no Excel** |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| updatedAt | `2026-11-18T20:55:00.000Z` |
| taskId | `task_3d3b887e` |

**Cấm:** gộp sibling (`GAP-MOB-ACT-01/02`) · invent `api/v1/cuc/dbvn` / dbvn-home · Grid AC web / Report AC Lin* · ERP.* · WebView HTML · `mfeStdUrl` · `UIAlert` / `AlertDialog` / `window.alert` · watermark «Phiên bản Gói N» / «gen realapp» · submit Lưu trên hub (`GAP-MOB-ACT-07`) · invent row `rootAsset` · start sibling `pending_confirm` (`GAP-MOB-ACT-06`) · re-scan demo HTML.

## 1. Goal

Hub **Staff hoạt động Cục** native dual (iOS SwiftUI + Android Compose): title LOOKUP 2 dòng + hero ảnh + **6 hàng** nav — kế hoạch · tuần đường/tuần kiểm · nghiệm thu · PCTT · ATGT · báo cáo. Persona: cán bộ có token. **Auth bắt buộc** (guest → login `next=/cuc/dbvn`). **Không** GET list · **không** form · BFF **none** (URL-MAP `api: —`). App **không** invent hub API · **cấm** ERP.* · `mfeStdUrl`.

**1 action = 1 feature.** Slug `cuc-dbvn` = màn hub `#sc-cuc-dbvn` `LAY-HUB` `data-testid=cuc-home`. **Cấm** gộp `cuc-ke-hoach` / `cuc-tuan` / `cuc-nghiem-thu` / `cuc-thien-tai` / `cuc-atgt` / `cuc-bao-cao` body (`GAP-MOB-ACT-01`). `#sc-cuc-dbvn` **không** child form/sheet (`GAP-MOB-ACT-02` = none). **Không** enqueue submit trên hub (`GAP-MOB-ACT-07`).

Entry: parent `cuc` doorWork (auth) / deep-link `/cuc/dbvn` → `#sc-cuc-dbvn`. Shell stack header = chrome · **cấm** enqueue.

## 2. changeScope `new_page`

Native **chưa** ship màn `#sc-cuc-dbvn` (real-data §B `sameMobile=gap`). Web CucHome **đã live** — SSOT visual = `CucHomePage.tsx` + `HubCards.tsx` + `ACTIVITY_LOOKUP_STATIC` (demo **N/A** · **cấm** crawl DemoRoot). Không bảng Current vs New (`edit_page`). Field + nav khớp CTX + data-analy.

## 3. DoD (đo được)

1. Dual native: iOS SwiftUI + Android Compose — **cùng** zone `#sc-cuc-dbvn` / `LAY-HUB`: title + hero + 6 rows. Frame proto iOS 390×844 · Android 412×915 · **parity copy VN** từ LOOKUP.
2. Appear (signed-in) = hero + 6 rows **không** GET list / summary API.
3. Guest open `/cuc/dbvn` → Navigate login `next=/cuc/dbvn` (reuse `dang-nhap` · **không** enqueue login).
4. Tap 6 rows → push đúng sibling slug (`cuc-ke-hoach` · `cuc-tuan` · `cuc-nghiem-thu` · `cuc-thien-tai` · `cuc-atgt` · `cuc-bao-cao`).
5. `viewChip` chỉ khi `canPickRole` → push `web-rmms-role-gate` · ẩn nếu !canPickRole · **không** enqueue.
6. Offline: hub **vẫn mở** sau auth (static LOOKUP + assets) · **cấm** full-screen block.
7. Sibling **chưa** Approve → CTA vẫn route đúng slug · **cấm** start `pending_confirm` trong pack này (`GAP-MOB-ACT-06`) · **cấm** toast giả thay route khi route đã map.
8. Kit reuse: `LinmTopBar` · `LinmListRow` / hub row · icons reuse web `cal` / `tools` / `tasks` / `cloud` / `shield` / `chart` · **cấm** invent glyph (`GAP-MOB-ACT-05`) · **cấm** invent row `rootAsset`.
9. Typography: pageTitle / row labels ≥16 · rowSub / viewChip = 13 (`typography-analy-qa`).
10. Tab content = **none** · shell header chrome only (`GAP-TAB-01`).
11. BFF: **none** · Step 4b **N/A** · **cấm** invent `CucDbvnController` / hub path.
12. Dev (role sau): iOS `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** PASS · Android `assembleDebug` PASS · **cấm** `yarn start:std`.
13. QA (role sau): Maestro slug `cuc-dbvn` only · live sim 6.9" + emulator · store PNG `qa/store/cuc-dbvn` · **cấm** `yarn e2e-qa` web.
14. Grid AC / Report AC = **N/A** (hub · không list/report).

## 4. CTX / DEM / DI inventory

| ID | Path | Loại |
|----|------|------|
| CTX-01 | `docs/context/features/cuc-dbvn.md` | hub · Staff activity · 6 rows |
| DEM-01 | **N/A** (STATUS · hash skip) | web SSOT `CucHomePage.tsx` · `data-testid=cuc-home` · `LAY-HUB` — **cấm** re-scan DemoRoot |
| DEM-02 | Design pack stub (role sau) | `specs/cuc-dbvn/ui/prototype/ios|android/` |
| WEB-01 | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsCuc/CucHomePage.tsx` | visual + HOME[] |
| WEB-02 | `HubCards.tsx` · `lookupStatic.ts` · `dashboardLinks.ts` · `publicCucPaths` | ActivityHome + LOOKUP + routes |
| DI-01 | — | **no Excel** |
| DA-01 | `specs/_data-analy/cuc-dbvn-control-hint.md` | controlHint |
| DA-02 | `specs/_data-analy/cuc-dbvn-bff-endpoints.md` | BFF **none** |
| DA-03 | `specs/_data-analy/cuc-dbvn-action-tree.md` | hub + 6 row enqueue |
| DA-04 | `specs/_data-analy/cuc-dbvn-real-data.md` | §A+§B PASS · static LOOKUP |
| HC-01 | `specs/cuc-dbvn/handoff/data_analy-compact.md` | prior compact |
| IOS | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` | native |
| AND | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` | native |
| BFF | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` | **none** trên slug |
| BE | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` | DOMAIN-MAP — **cấm ERP.*** |

**Cấm** cite `mfeStdUrl` / `http://localhost:9301/` trên artifact native.

## 5. controlHint (PO chốt — Design map kit · SA map API)

Nguồn DA-01 · real-data §B · hash skip.

| Field | VN | controlHint | Required | Kit (iOS+Android cùng turn) | Notes |
|-------|----|-------------|----------|------------------------------|-------|
| pageTitleL1 | Hoạt động quản lý, | Text | * | `LinmTopBar` / shell title | LOOKUP `rootLine1` · ≥16 |
| pageTitleL2 | bảo trì đường bộ | Text | * | shell title line 2 | LOOKUP `rootLine2` · ≥16 |
| heroPhoto | (home hero) | Image | * | Image | `media/bg-home-hq.jpg` · decorative · `map:none` |
| rowPlan | Kế hoạch bảo trì | HubRow | * | `LinmListRow` / hub row | → `cuc-ke-hoach` · label ≥16 |
| rowPlanSub | Lập, phê duyệt và theo dõi kế hoạch | Text | * | caption | LOOKUP `rootPlanSub` · 13 |
| rowPlanIcon | cal | Icon | * | reuse ActivityIcon `cal` | |
| rowPatrol | Hoạt động Tuần đường và Tuần kiểm đường bộ | HubRow | * | `LinmListRow` / hub row | → `cuc-tuan` · ≥16 |
| rowPatrolSub | Kiểm tra, phát hiện, xử lý, theo dõi hiện trạng | Text | * | caption | LOOKUP `rootPatrolSub` · 13 |
| rowPatrolIcon | tools | Icon | * | reuse ActivityIcon `tools` | |
| rowAccept | Nghiệm thu, thanh toán | HubRow | * | `LinmListRow` / hub row | → `cuc-nghiem-thu` |
| rowAcceptSub | Nghiệm thu khối lượng, hồ sơ, thanh toán | Text | * | caption | LOOKUP `rootAcceptSub` · 13 |
| rowAcceptIcon | tasks | Icon | * | reuse ActivityIcon `tasks` | |
| rowStorm | Phòng chống thiên tai | HubRow | * | `LinmListRow` / hub row | → `cuc-thien-tai` |
| rowStormSub | Theo dõi, cảnh báo, chỉ đạo ứng phó | Text | * | caption | LOOKUP `rootStormSub` · 13 |
| rowStormIcon | cloud | Icon | * | reuse ActivityIcon `cloud` | |
| rowSafety | An toàn giao thông | HubRow | * | `LinmListRow` / hub row | → `cuc-atgt` |
| rowSafetySub | Quản lý ATGT, khắc phục điểm đen, điểm tiềm ẩn tai nạn | Text | * | caption | LOOKUP `rootSafetySub` · 13 |
| rowSafetyIcon | shield | Icon | * | reuse ActivityIcon `shield` | |
| rowReport | Báo cáo, thống kê | HubRow | * | `LinmListRow` / hub row | → `cuc-bao-cao` |
| rowReportSub | Tổng hợp, phân tích, báo cáo định kỳ | Text | * | caption | LOOKUP `rootReportSub` · 13 |
| rowReportIcon | chart | Icon | * | reuse ActivityIcon `chart` | |
| rowChevron | › | Chrome | | chevron | không route riêng |
| viewChip | Cục đường bộ Việt Nam | Chip | | chrome chip | optional · `canPickRole` → `web-rmms-role-gate` · **cấm** enqueue |
| navBack | Quay lại | BackButton | * | `LinmTopBar` | → parent `cuc` |

Toast / banner → `LinmToast`. **Cấm** AC implement raw khi kit đã map.

## 6. BFF (PO chốt — **cấm** invent)

| Action / zone | Method | Path | In slug `cuc-dbvn`? |
|---------------|--------|------|---------------------|
| Appear / hero + 6 rows | — | — | **yes** — static LOOKUP + assets · **no BFF** |
| Auth gate | — | — | local token → login next · **no BFF** |
| 6 row nav / viewChip | — | — | local nav · **no BFF** |
| Sibling APIs | — | URL-MAP sibling | **no** — owner khác |

App không gọi `{BffPrefix}` trên màn này. Step 4b **N/A**. **Cấm** invent `GET …/cuc/dbvn`.

## 7. Open questions — PO chốt

| ID | Question | Decision (PO) |
|----|----------|----------------|
| packKind | data-analy `hub` | **Confirm `hub`.** Grid/Report AC = **N/A**. |
| BFF home | invent dbvn-home API? | **Không.** URL-MAP `api: —` · BFF none. |
| Auth gate | guest open hub | Reuse `dang-nhap` `next=/cuc/dbvn` · **không** enqueue login (`GAP-MOB-ACT-07`). |
| Sibling 6 × `pending_confirm` | GAP-MOB-ACT-06 | **Không** start. Board Approve riêng. |
| rootAsset row | invent? | **Không** — không trên HOME[] CucHomePage. |
| Demo HTML | STATUS demo N/A | **Hash skip** · SSOT = web CucHome · Design dual prototype role sau. |
| Kit rows | LinmListRow vs custom | Design map dual · ưu tiên kit · **cấm** invent icon ngoài cal/tools/tasks/cloud/shield/chart. |
| GAP-PO-STORE-01 | signup / xóa TK | **N/A** — hub không signup. |
| Offline | static hub | Hub mở không mạng (sau auth) · **cấm** block. |

UNCLEAR field = **none** — không AskQuestion field.

## 8. Screens (REQUIRED)

| Surface | Demo / SSOT | Pattern | FormMode | Actions **this** `{feature}` | `devSlash` |
|---------|-------------|---------|----------|------------------------------|------------|
| Hub Staff hoạt động | `#sc-cuc-dbvn` `LAY-HUB` · web CucHome · Design dual (role sau) | **Hub** (stack / deep-link · không Modal/Sheet) | none | Display hero+6 rows · auth gate · 6 nav + optional viewChip | `/agent-dev-ios` + `/agent-dev-android` |

**Không** trên pack này: `#sc-cuc-ke-hoach` / `#sc-cuc-tuan` / `#sc-cuc-nghiem-thu` / `#sc-cuc-thien-tai` / `#sc-cuc-atgt` / `#sc-cuc-bao-cao` · login form submit · role-gate form · GIS map engine · asset hub.

Frame: iOS 390×844 · Android 412×915 · safe area · content không đè notch / home indicator.

## 9. Device AC (REQUIRED)

| ID | Behavior | AC |
|----|----------|-----|
| AC-D-01 | Offline | Hub **mở** sau auth · hero + 6 rows từ static · **cấm** full-screen block |
| AC-D-02 | GPS deny | **N/A** — hub không GPS (`map:none` decorative) |
| AC-D-03 | Leave dirty | **N/A** — không form |
| AC-D-04 | Native alert | **Cấm** `UIAlert` / `AlertDialog` / `window.alert`. Phản hồi = `LinmToast` / in-app |
| AC-D-05 | Keyboard | **N/A** — không input |
| AC-D-06 | Safe area | Title + hero + rows + chip không đè notch / home indicator |
| AC-D-07 | Biometric | **N/A** |
| AC-D-08 | Signal | **N/A** trên hub |
| AC-D-09 | Token | **Required** · guest → login `next=/cuc/dbvn` · **không** BFF call trên hub |
| AC-D-10 | Back / entry | Deep-link `/cuc/dbvn` · back → parent `cuc` · **cấm** invent tab content |
| AC-D-11 | Camera / push | **N/A** trên hub |
| AC-F-01 | Appear signed-in | Hero LOOKUP + 6 rows · **không** GET |
| AC-F-02 | Guest open | Navigate login `next=/cuc/dbvn` |
| AC-F-03 | rowPlan | Push `cuc-ke-hoach` |
| AC-F-04 | rowPatrol | Push `cuc-tuan` |
| AC-F-05 | rowAccept | Push `cuc-nghiem-thu` |
| AC-F-06 | rowStorm | Push `cuc-thien-tai` |
| AC-F-07 | rowSafety | Push `cuc-atgt` |
| AC-F-08 | rowReport | Push `cuc-bao-cao` |
| AC-F-09 | viewChip | Chỉ khi `canPickRole` → `web-rmms-role-gate` · else ẩn |
| AC-F-10 | Dual parity | iOS + Android **cùng** LOOKUP copy + 6 row labels/subs + icons + auth gate |
| AC-F-11 | Typography | Title/row ≥16 · sub/chip 13 |
| AC-F-12 | Back | Pop → `cuc` |

## 10. Leave / alert (REQUIRED)

| Case | UI |
|------|-----|
| Dirty leave | **Không áp dụng** |
| Offline | Hub vẫn mở (sau auth) · không native alert |
| Auth fail / guest | Navigate `dang-nhap` · không invent alert |
| Back | System / TopBar back → `cuc` · không confirm |

## 11. Out of scope (this pack)

- Mọi màn sibling (`cuc-ke-hoach` · `cuc-tuan` · `cuc-nghiem-thu` · `cuc-thien-tai` · `cuc-atgt` · `cuc-bao-cao`)
- Asset hub `cuc-tai-san` / LOOKUP `rootAsset` (không trên HOME)
- Login form / submit / signup / xóa tài khoản · role-gate form body
- GIS overlay · list/count API · invent hub BFF
- Step 4b migration · Grid/Report AC · ERP.* · `mfeStdUrl` · watermark process
- E2E / `yarn start:std` (queued QA)

## 12. Enqueue sibling (pending_confirm · cấm auto start)

| feature | note |
|---------|------|
| `cuc-ke-hoach` | rowPlan · GAP-MOB-ACT-06 |
| `cuc-tuan` | rowPatrol · GAP-MOB-ACT-06 |
| `cuc-nghiem-thu` | rowAccept · GAP-MOB-ACT-06 |
| `cuc-thien-tai` | rowStorm · GAP-MOB-ACT-06 |
| `cuc-atgt` | rowSafety · GAP-MOB-ACT-06 |
| `cuc-bao-cao` | rowReport · GAP-MOB-ACT-06 |

## 13. Handoff → Design

| Field | Value |
|-------|-------|
| phase_from / phase_to | `po` **confirmed** → `design` |
| Next slash | `/agent-design-mobile` (task riêng · **không** start trong `task_3d3b887e`) |
| Artifacts Design | `ui/design.md` · `ui/ux-analy.md` · `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| controlHint cite | DA-01 + §5 |
| real-data | DA-04 §A+§B |
| packKind | `hub` · formPattern **N/A** · Grid/Report AC **N/A** |
| reviewUrl | Design ghi sau proto dual |
| peerStdUrl / mfeStdUrl | — · **cấm** |
| dual | iOS 390×844 · Android 412×915 · parity LOOKUP |
| Open | none |
| autoApprove | ON — Design tự confirm khi tới lượt |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-18T20:55:00.000Z` |
| contentHash | sha256:57fc5e9e23d10082c2020911a481e3422d31262e1c000d1428fb1449824c0b54 |
| sources | data_analy-compact · cuc-dbvn-control-hint · cuc-dbvn-real-data · cuc-dbvn-action-tree · cuc-dbvn-bff-endpoints · docs/context/features/cuc-dbvn.md |
| priorAnalyHash | sha256:57fc5e9e23d10082c2020911a481e3422d31262e1c000d1428fb1449824c0b54 |
| hashSkip | **yes** · GAP-PO-DEMO-RESCAN-01 |
