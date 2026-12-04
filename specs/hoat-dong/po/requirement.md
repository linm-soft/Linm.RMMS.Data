# PO — Requirement — hoat-dong (mobile hub · Hoạt động quản lý, bảo trì đường bộ)

| Field | Value |
|-------|-------|
| feature | `hoat-dong` |
| title | [Mobile] Hoạt động quản lý, bảo trì đường bộ |
| this role | `po` · `/agent-po-mobile` |
| changeScope | `new_page` |
| packKind | **`hub`** (PO confirm · data-analy) |
| stack | `native_dual` |
| thisAction | **Hub `/hoat-dong` only** · `#sc-hoat-dong` · `LAY-HUB` · hero + 6 HubRow · **cấm** gộp sibling body · **cấm** row tài sản root (GAP-LAY-HUB-7) |
| status | `confirmed` (autoApprove=ON) |
| requestSource | run packet `task_40200d26` · `/agent-qldb-workflow-mobile` · roleOnly=`po` · `/agent-po-mobile` |
| autoApprove | **ON** — Design/SA tự confirm **khi tới lượt** · turn này **không** chain role khác (**GAP-PKT-ROLE-01**) |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/hoat-dong` · **cấm** `yarn e2e-qa` / `yarn start:std` / `mfeStdUrl` · **cấm** e2e ở role PO |
| prior | data-analy **confirmed** · `specs/_data-analy/hoat-dong-control-hint.md` · `hoat-dong-bff-endpoints.md` · `hoat-dong-real-data.md` · `hoat-dong-action-tree.md` · contentHash `sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d` · compact `specs/hoat-dong/handoff/data_analy-compact.md` · **hash skip** → **cấm** re-scan DemoRoot / crawl CTX (**GAP-PO-DEMO-RESCAN-01**) · **no Excel** |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| updatedAt | `2026-11-20T04:45:00.000Z` |
| taskId | `task_40200d26` |

**Cấm:** gộp sibling (`GAP-MOB-ACT-01/02`) · invent `api/v1/hoat-dong*` / hub-summary · Grid AC web / Report AC Lin* · ERP.* · WebView HTML · `mfeStdUrl` · `UIAlert` / `AlertDialog` / `window.alert` · watermark «Phiên bản Gói N» · submit Lưu trên hub (`GAP-MOB-ACT-07`) · row `tai-san` trên root (`GAP-LAY-HUB-7`) · start sibling `pending_confirm` (`GAP-MOB-ACT-06`) · re-scan demo HTML · deep list từ ô hub (`GAP-LAY-INNER-DEEP`).

## 1. Goal

Hub **Hoạt động quản lý, bảo trì đường bộ** native dual (iOS SwiftUI + Android Compose): title LOOKUP 2 dòng + hero ảnh + **6 hàng** nav — kế hoạch · tuần đường/tuần kiểm · nghiệm thu · PCTT · ATGT · báo cáo. Persona: cán bộ có token. **Auth bắt buộc** (guest → login `next=/cuc/dbvn`). **Không** GET list · **không** form · BFF **none** (URL-MAP `api: —`). App **không** invent hub API · **cấm** ERP.* · `mfeStdUrl`.

**1 action = 1 feature.** Slug `hoat-dong` = màn hub `#sc-hoat-dong` `LAY-HUB`. **Cấm** gộp `hoat-dong-ke-hoach` / `hoat-dong-tuan` / `hoat-dong-nghiem-thu` / `hoat-dong-thien-tai` / `hoat-dong-atgt` / `hoat-dong-bao-cao` body (`GAP-MOB-ACT-01`). `#sc-hoat-dong` **không** child form/sheet (`GAP-MOB-ACT-02` = none). **Không** enqueue submit trên hub (`GAP-MOB-ACT-07`). **Không** row tài sản trên root (`GAP-LAY-HUB-7` · owner `hoat-dong-tai-san`).

Entry: shell / `trang-chu` / deep-link `/hoat-dong` → `#sc-hoat-dong`. Shell stack header = chrome · **cấm** enqueue.

## 2. changeScope `new_page`

Native **chưa** ship màn `#sc-hoat-dong` (real-data §B `sameMobile=gap`). Web ActivityHome **đã live** — SSOT visual = `ActivityHomePage.tsx` + `HubCards.ActivityHome` + `ACTIVITY_LOOKUP_STATIC` (demo **N/A** · **cấm** crawl DemoRoot). Không bảng Current vs New (`edit_page`). Field + nav khớp CTX + data-analy.

## 3. DoD (đo được)

1. Dual native: iOS SwiftUI + Android Compose — **cùng** zone `#sc-hoat-dong` / `LAY-HUB`: title + hero + 6 rows. Frame proto iOS 390×844 · Android 412×915 · **parity copy VN** từ LOOKUP.
2. Appear (signed-in) = hero + 6 rows **không** GET list / summary API.
3. Guest open `/hoat-dong` → Navigate login `next=/cuc/dbvn` (reuse `dang-nhap` · **không** enqueue login).
4. Tap 6 rows → push đúng sibling slug (`hoat-dong-ke-hoach` · `hoat-dong-tuan` · `hoat-dong-nghiem-thu` · `hoat-dong-thien-tai` · `hoat-dong-atgt` · `hoat-dong-bao-cao`).
5. **Không** row `tai-san` / asset trên root hub.
6. Offline: hub **vẫn mở** sau auth (static LOOKUP + assets) · **cấm** full-screen block.
7. Sibling **chưa** Approve → CTA vẫn route đúng slug · **cấm** start `pending_confirm` trong pack này (`GAP-MOB-ACT-06`) · **cấm** toast giả thay route khi route đã map.
8. Kit reuse: `LinmTopBar` · `LinmHubRow` / hub row · icons reuse web `cal` / `tools` / `tasks` / `cloud` / `shield` / `chart` · **cấm** invent glyph (`GAP-MOB-ACT-05`).
9. Typography: pageTitle / row labels ≥16 · rowSub = 13 (`typography-analy-qa`).
10. Tab content = **none** · shell header chrome only (`GAP-TAB-01`) · filter/toolbar/export = **none**.
11. BFF: **none** · Step 4b **N/A** · **cấm** invent hub controller / path.
12. Dev (role sau): iOS `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** PASS · Android `assembleDebug` PASS · **cấm** `yarn start:std`.
13. QA (role sau): Maestro slug `hoat-dong` only · live sim 6.9" + emulator · store PNG `qa/store/hoat-dong` · **cấm** `yarn e2e-qa` web.
14. Grid AC / Report AC = **N/A** (hub · không list/report).

## 4. CTX / DEM / DI inventory

| ID | Path | Loại |
|----|------|------|
| CTX-01 | `docs/context/features/hoat-dong.md` | hub · Activity home · 6 rows |
| DEM-01 | **N/A** (STATUS · hash skip) | web SSOT `ActivityHomePage.tsx` · `LAY-HUB` — **cấm** re-scan DemoRoot |
| DEM-02 | Design pack stub (role sau) | `specs/hoat-dong/ui/prototype/ios|android/` |
| WEB-01 | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsActivity/ActivityHomePage.tsx` | visual + HUB rows |
| WEB-02 | `HubCards.tsx` · `lookupStatic.ts` · `paths.ts` · `ActivityIcons.tsx` | LOOKUP + routes + icons |
| DI-01 | — | **no Excel** |
| DA-01 | `specs/_data-analy/hoat-dong-control-hint.md` | controlHint |
| DA-02 | `specs/_data-analy/hoat-dong-bff-endpoints.md` | BFF **none** |
| DA-03 | `specs/_data-analy/hoat-dong-action-tree.md` | hub + 6 row enqueue |
| DA-04 | `specs/_data-analy/hoat-dong-real-data.md` | §A+§B PASS · static LOOKUP |
| HC-01 | `specs/hoat-dong/handoff/data_analy-compact.md` | prior compact |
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
| heroPhoto | (ảnh) | ImageHero | * | Image | `media/bg-home-hq.jpg` · decorative · `#hero-photo` · `map:none` |
| rowPlan | Kế hoạch bảo trì | HubRow | * | `LinmHubRow` | → `hoat-dong-ke-hoach` · `#row-plan` · ≥16 |
| rowPlanSub | (LOOKUP rootPlanSub) | Text | * | caption | 13 |
| rowPlanIcon | cal | Icon | * | reuse ActivityIcon `cal` | |
| rowPatrol | Hoạt động Tuần đường và Tuần kiểm đường bộ | HubRow | * | `LinmHubRow` | → `hoat-dong-tuan` · `#row-patrol` · ≥16 |
| rowPatrolSub | (LOOKUP rootPatrolSub) | Text | * | caption | 13 |
| rowPatrolIcon | tools | Icon | * | reuse ActivityIcon `tools` | |
| rowAccept | Nghiệm thu, thanh toán | HubRow | * | `LinmHubRow` | → `hoat-dong-nghiem-thu` · `#row-accept` |
| rowAcceptSub | (LOOKUP rootAcceptSub) | Text | * | caption | 13 |
| rowAcceptIcon | tasks | Icon | * | reuse ActivityIcon `tasks` | |
| rowStorm | Phòng chống thiên tai | HubRow | * | `LinmHubRow` | → `hoat-dong-thien-tai` · `#row-storm` |
| rowStormSub | (LOOKUP rootStormSub) | Text | * | caption | 13 |
| rowStormIcon | cloud | Icon | * | reuse ActivityIcon `cloud` | |
| rowSafety | An toàn giao thông | HubRow | * | `LinmHubRow` | → `hoat-dong-atgt` · `#row-safety` |
| rowSafetySub | (LOOKUP rootSafetySub) | Text | * | caption | 13 |
| rowSafetyIcon | shield | Icon | * | reuse ActivityIcon `shield` | |
| rowReport | Báo cáo, thống kê | HubRow | * | `LinmHubRow` | → `hoat-dong-bao-cao` · `#row-report` |
| rowReportSub | (LOOKUP rootReportSub) | Text | * | caption | 13 |
| rowReportIcon | chart | Icon | * | reuse ActivityIcon `chart` | |
| rowChevron | › | Chrome | | chevron | không route riêng |
| navBack | Quay lại | BackButton | * | `LinmTopBar` | → `trang-chu` / shell |
| guestGate | (auth) | Navigate | * | `dang-nhap` | guest · next=`/cuc/dbvn` · **không** render hub |
| row.tai-san | — | — | — | **OUT** | GAP-LAY-HUB-7 · không trên root |

Toast / banner → `LinmToast`. **Cấm** AC implement raw khi kit đã map.

## 6. BFF (PO chốt — **cấm** invent)

| Action / zone | Method | Path | In slug `hoat-dong`? |
|---------------|--------|------|---------------------|
| Appear / hero + 6 rows | — | — | **yes** — static LOOKUP + assets · **no BFF** |
| Auth gate | — | — | local token → login next · **no BFF** |
| 6 row nav | — | — | local nav · **no BFF** |
| Sibling APIs | — | URL-MAP sibling | **no** — owner khác |

App không gọi `{BffPrefix}` trên màn này. Step 4b **N/A**. **Cấm** invent `GET …/hoat-dong`.

## 7. Open questions — PO chốt

| ID | Question | Decision (PO) |
|----|----------|----------------|
| packKind | data-analy `hub` | **Confirm `hub`.** Grid/Report AC = **N/A**. |
| BFF home | invent hub-summary API? | **Không.** URL-MAP `api: —` · BFF none. |
| Auth gate | guest open hub | Reuse `dang-nhap` `next=/cuc/dbvn` · **không** enqueue login (`GAP-MOB-ACT-07`). |
| Sibling 6 × `pending_confirm` | GAP-MOB-ACT-06 | **Không** start. Board Approve riêng. |
| row tài sản root | invent? | **Không** — GAP-LAY-HUB-7 · owner `hoat-dong-tai-san`. |
| Demo HTML | STATUS demo N/A | **Hash skip** · SSOT = web ActivityHome · Design dual prototype role sau. |
| Kit rows | LinmHubRow vs custom | Design map dual · ưu tiên kit · **cấm** invent icon ngoài cal/tools/tasks/cloud/shield/chart. |
| GAP-PO-STORE-01 | signup / xóa TK | **N/A** — hub không signup. |
| Offline | static hub | Hub mở không mạng (sau auth) · **cấm** block. |

UNCLEAR field = **none** — không AskQuestion field.

## 8. Screens (REQUIRED)

| Surface | Demo / SSOT | Pattern | FormMode | Actions **this** `{feature}` | `devSlash` |
|---------|-------------|---------|----------|------------------------------|------------|
| Hub hoạt động | `#sc-hoat-dong` `LAY-HUB` · web ActivityHome · Design dual (role sau) | **Hub** (stack / deep-link · không Modal/Sheet) | none | Display hero+6 rows · auth gate · 6 nav | `/agent-dev-ios` + `/agent-dev-android` |

**Không** trên pack này: `#sc-hoat-dong-ke-hoach` / `#sc-hoat-dong-tuan` / `#sc-hoat-dong-nghiem-thu` / `#sc-hoat-dong-thien-tai` / `#sc-hoat-dong-atgt` / `#sc-hoat-dong-bao-cao` · `#sc-hoat-dong-tai-san` · login form submit · GIS map engine · FilterBar/export.

Frame: iOS 390×844 · Android 412×915 · safe area · content không đè notch / home indicator.

## 9. Device AC (REQUIRED)

| ID | Behavior | AC |
|----|----------|-----|
| AC-D-01 | Offline | Hub **mở** sau auth · hero + 6 rows từ static · **cấm** full-screen block |
| AC-D-02 | GPS deny | **N/A** — hub không GPS (`map:none` decorative) |
| AC-D-03 | Leave dirty | **N/A** — không form |
| AC-D-04 | Native alert | **Cấm** `UIAlert` / `AlertDialog` / `window.alert`. Phản hồi = `LinmToast` / in-app |
| AC-D-05 | Keyboard | **N/A** — không input |
| AC-D-06 | Safe area | Title + hero + rows không đè notch / home indicator |
| AC-D-07 | Biometric | **N/A** |
| AC-D-08 | Signal | **N/A** trên hub |
| AC-D-09 | Token | **Required** · guest → login `next=/cuc/dbvn` · **không** BFF call trên hub |
| AC-D-10 | Back / entry | Deep-link `/hoat-dong` · back → `trang-chu` / shell · **cấm** invent tab content |
| AC-D-11 | Camera / push | **N/A** trên hub |
| AC-F-01 | Appear signed-in | Hero LOOKUP + 6 rows · **không** GET |
| AC-F-02 | Guest open | Navigate login `next=/cuc/dbvn` · **không** partial hub |
| AC-F-03 | rowPlan | Push `hoat-dong-ke-hoach` |
| AC-F-04 | rowPatrol | Push `hoat-dong-tuan` |
| AC-F-05 | rowAccept | Push `hoat-dong-nghiem-thu` |
| AC-F-06 | rowStorm | Push `hoat-dong-thien-tai` |
| AC-F-07 | rowSafety | Push `hoat-dong-atgt` |
| AC-F-08 | rowReport | Push `hoat-dong-bao-cao` |
| AC-F-09 | No asset row | **Không** row `tai-san` trên root (GAP-LAY-HUB-7) |
| AC-F-10 | Dual parity | iOS + Android **cùng** LOOKUP copy + 6 row labels/subs + icons + auth gate |
| AC-F-11 | Typography | Title/row ≥16 · sub 13 |
| AC-F-12 | Back | Pop → `trang-chu` / shell |

## 10. Leave / alert (REQUIRED)

| Case | UI |
|------|-----|
| Dirty leave | **Không áp dụng** |
| Offline | Hub vẫn mở (sau auth) · không native alert |
| Auth fail / guest | Navigate `dang-nhap` · không invent alert |
| Back | System / TopBar back → `trang-chu` / shell · không confirm |

## 11. Out of scope (this pack)

- Mọi màn sibling (`hoat-dong-ke-hoach` · `hoat-dong-tuan` · `hoat-dong-nghiem-thu` · `hoat-dong-thien-tai` · `hoat-dong-atgt` · `hoat-dong-bao-cao`)
- Asset hub `hoat-dong-tai-san` trên root (GAP-LAY-HUB-7)
- Login form / submit / signup / xóa tài khoản
- GIS overlay · list/count API · invent hub BFF · FilterBar / export
- Step 4b migration · Grid/Report AC · ERP.* · `mfeStdUrl` · watermark process
- E2E / `yarn start:std` (queued QA)

## 12. Enqueue sibling (pending_confirm · cấm auto start)

| feature | note |
|---------|------|
| `hoat-dong-ke-hoach` | rowPlan · GAP-MOB-ACT-06 |
| `hoat-dong-tuan` | rowPatrol · GAP-MOB-ACT-06 |
| `hoat-dong-nghiem-thu` | rowAccept · GAP-MOB-ACT-06 |
| `hoat-dong-thien-tai` | rowStorm · GAP-MOB-ACT-06 |
| `hoat-dong-atgt` | rowSafety · GAP-MOB-ACT-06 |
| `hoat-dong-bao-cao` | rowReport · GAP-MOB-ACT-06 |

**OUT enqueue từ root HUB:** `hoat-dong-tai-san` (GAP-LAY-HUB-7).

## 13. Handoff → Design

| Field | Value |
|-------|-------|
| phase_from / phase_to | `po` **confirmed** → `design` |
| Next slash | `/agent-design-mobile` (task riêng · **không** start trong `task_40200d26`) |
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
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| rulesVersion | 2026.11.15.2 |
| workflowVersion | 2026.11.18.1 |
| generatedAt | `2026-11-20T04:45:00.000Z` |
| contentHash | sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d |
| sources | data_analy-compact · hoat-dong-control-hint · hoat-dong-real-data · hoat-dong-action-tree · hoat-dong-bff-endpoints · docs/context/features/hoat-dong.md |
| priorAnalyHash | sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d |
| hashSkip | **yes** · GAP-PO-DEMO-RESCAN-01 |
| taskId | `task_40200d26` |
| versionGate | ok |
