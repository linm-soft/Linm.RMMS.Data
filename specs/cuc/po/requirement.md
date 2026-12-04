# PO — Requirement — cuc (mobile hub · Public Cục)

| Field | Value |
|-------|-------|
| feature | `cuc` |
| title | [Mobile] Trang chủ công khai Cục (AI-RMMS) |
| this role | `po` · `/agent-po-mobile` |
| changeScope | `new_page` |
| packKind | **`hub`** (PO confirm · data-analy) |
| stack | `native_dual` |
| thisAction | **Hub `/cuc` only** · `#sc-cuc` · `LAY-M1` · brand + 3 doors · **cấm** gộp InfoHub / hotline / dbvn body |
| status | `confirmed` (autoApprove=ON) |
| requestSource | run packet `task_13795c83` · `/agent-qldb-workflow-mobile` · roleOnly=`po` · `/agent-po-mobile` |
| autoApprove | **ON** — Design/SA tự confirm **khi tới lượt** · turn này **không** chain role khác (**GAP-PKT-ROLE-01**) |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/cuc` · **cấm** `yarn e2e-qa` / `yarn start:std` / `mfeStdUrl` / test thủ công thay runtime · **cấm** e2e ở role PO |
| prior | data-analy **confirmed** · `specs/_data-analy/cuc-control-hint.md` · `cuc-bff-endpoints.md` · `cuc-real-data.md` · `cuc-action-tree.md` · contentHash `sha256:de99c5b606524fff7722a615572ccf49d5791aae93a20a994a8c17535bfac6bc` · compact `specs/cuc/handoff/data_analy-compact.md` · **hash skip** → **cấm** re-scan DemoRoot / crawl CTX (**GAP-PO-DEMO-RESCAN-01**) · **no Excel** |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| updatedAt | `2026-11-18T14:54:13.000Z` |
| taskId | `task_13795c83` |

**Cấm:** gộp sibling (`GAP-MOB-ACT-01/02`) · invent `api/v1/cuc/home` · Grid AC web / Report AC Lin* · ERP.* · WebView HTML · `mfeStdUrl` · `UIAlert` / `AlertDialog` / `window.alert` · watermark «Phiên bản Gói N» / «gen realapp» · submit Lưu trên hub (`GAP-MOB-ACT-07`) · start sibling `pending_confirm` (`GAP-MOB-ACT-06`) · re-scan demo HTML.

## 1. Goal

Hub **công khai Cục** native dual (iOS SwiftUI + Android Compose): brand (logo · org · orgEn · map stage · mark AI-RMMS) + **3 cửa** nav — Thông tin hệ thống đường bộ · Hoạt động QL/BT · Đường dây nóng. Persona: công dân / khách + cán bộ (auth gate cửa 1–2). **Không** GET list · **không** form · BFF **none** (URL-MAP `api: —`). App **không** invent home API · **cấm** ERP.* · `mfeStdUrl`.

**1 action = 1 feature.** Slug `cuc` = màn hub `#sc-cuc` `LAY-M1` `data-testid=cuc-public-home`. **Cấm** gộp `cuc-thong-tin` / `cuc-dbvn` / `cuc-duong-day-nong` / InfoHub children (`cuc-mang-luoi` · `cuc-tai-san` · `cuc-ban-do-so`) (`GAP-MOB-ACT-01`). `#sc-cuc` **không** child form/sheet (`GAP-MOB-ACT-02` = none). **Không** enqueue submit trên hub (`GAP-MOB-ACT-07`).

Entry: shell / deep-link `/cuc` → `#sc-cuc`. Shell tabs = `shared_kit` chrome · **cấm** enqueue.

## 2. changeScope `new_page`

Native **chưa** ship màn `#sc-cuc` (real-data §B `sameMobile=gap`). Web PublicHome **đã live** — SSOT visual = `PublicHomePage.tsx` + `SkyLayout.tsx` + `PUBLIC_LOOKUP_STATIC` (demo **N/A** · **cấm** crawl DemoRoot). Không bảng Current vs New (`edit_page`). Field + nav khớp CTX + data-analy.

## 3. DoD (đo được)

1. Dual native: iOS SwiftUI + Android Compose — **cùng** zone `#sc-cuc` / `LAY-M1`: brand + 3 doors. Frame proto iOS 390×844 · Android 412×915 · **parity copy VN** từ LOOKUP.
2. Appear = brand + 3 doors **không** GET list / summary API.
3. Door **Thông tin…** (`doorInfo`): signed-in → push `cuc-thong-tin` · guest → login với `next=/cuc/thong-tin` (reuse `dang-nhap` · **không** enqueue login).
4. Door **Hoạt động QL/BT** (`doorWork`): signed-in → push `cuc-dbvn` · guest → login `next=/cuc/dbvn` · hiện `doorWorkSub` + Lock caption.
5. Door **Đường dây nóng** (`doorHot`): push `cuc-duong-day-nong` (public · không auth gate trên hub).
6. Offline: hub **vẫn mở** (static LOOKUP + assets) · **cấm** full-screen block.
7. Sibling **chưa** Approve → CTA vẫn route đúng slug / login next · **cấm** start `pending_confirm` trong pack này (`GAP-MOB-ACT-06`) · **cấm** toast giả thay route khi route đã map.
8. Kit reuse: `LinmBrandMark` / brand chrome · `LinmHubTile` (hoặc door row map) · `ShellTabBar` `shared_kit` · icons reuse web `road` / `SafetyGear` / `PhoneWhite` / Lock · **cấm** invent glyph (`GAP-MOB-ACT-05`).
9. Typography: brandOrg / door labels ≥16 · brandOrgEn / doorWorkSub / shell tab = 13 (`typography-analy-qa`).
10. Tab content = **none** · shell tabs chrome only (`GAP-TAB-01`).
11. BFF: **none** · Step 4b **N/A** · **cấm** `CucHomeController` / invent path.
12. Dev (role sau): iOS `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** PASS · Android `assembleDebug` PASS · **cấm** `yarn start:std`.
13. QA (role sau): Maestro slug `cuc` only · live sim 6.9" + emulator · store PNG `qa/store/cuc` · **cấm** `yarn e2e-qa` web.
14. Grid AC / Report AC = **N/A** (hub · không list/report).

## 4. CTX / DEM / DI inventory

| ID | Path | Loại |
|----|------|------|
| CTX-01 | `docs/context/features/cuc.md` | hub · public home · 3 doors |
| DEM-01 | **N/A** (STATUS · hash skip) | web SSOT `PublicHomePage.tsx` · `data-testid=cuc-public-home` · `LAY-M1` — **cấm** re-scan DemoRoot |
| DEM-02 | Design pack stub (role sau) | `specs/cuc/ui/prototype/ios|android/` |
| WEB-01 | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsCucPublic/PublicHomePage.tsx` | visual + doors |
| WEB-02 | `SkyLayout.tsx` · `lookupStatic.ts` · `paths.ts` | brand + LOOKUP + routes |
| DI-01 | — | **no Excel** |
| DA-01 | `specs/_data-analy/cuc-control-hint.md` | controlHint |
| DA-02 | `specs/_data-analy/cuc-bff-endpoints.md` | BFF **none** |
| DA-03 | `specs/_data-analy/cuc-action-tree.md` | hub + 3 door enqueue |
| DA-04 | `specs/_data-analy/cuc-real-data.md` | §A+§B PASS · static LOOKUP |
| HC-01 | `specs/cuc/handoff/data_analy-compact.md` | prior compact |
| IOS | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` | native |
| AND | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` | native |
| BFF | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` | **none** trên slug |
| BE | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` | DOMAIN-MAP — **cấm ERP.*** |

**Cấm** cite `mfeStdUrl` / `http://localhost:9301/` trên artifact native.

## 5. controlHint (PO chốt — Design map kit · SA map API)

Nguồn DA-01 · real-data §B · hash skip.

| Field | VN | controlHint | Required | Kit (iOS+Android cùng turn) | Notes |
|-------|----|-------------|----------|------------------------------|-------|
| logoRing | RMMS / AI-RMMS | Image | * | logo asset | web `/icons/logo.svg` · **cấm** invent glyph |
| brandOrg | Cục Đường bộ Việt Nam | Text | * | `LinmSectionTitle` / brand | LOOKUP `org` · ≥16 |
| brandOrgEn | Vietnam Road Administration | Text | * | caption | LOOKUP `orgEn` · 13 |
| brandBar / flagLine | (decorative) | Divider | | chrome | web brandBar |
| homeMap | (map stage) | Image | * | Image | decorative · `map:none` · ≠ GIS pack |
| brandMark | AI-RMMS | Text / Display | * | `LinmBrandMark` / H1 | LOOKUP `mark` |
| doorInfo | Thông tin về hệ thống đường bộ | HubDoor | * | `LinmHubTile` / door row | → `cuc-thong-tin` · auth · label ≥16 |
| doorInfoIcon | road | Icon | * | reuse ActivityIcon `road` | |
| doorWork | Hoạt động quản lý, bảo trì đường bộ | HubDoor | * | `LinmHubTile` / door row | → `cuc-dbvn` · auth · ≥16 |
| doorWorkSub | Dành cho cán bộ được cấp quyền | Text | * | caption + Lock | LOOKUP `workSub` · 13 |
| doorWorkIcon | SafetyGear | Icon | * | reuse web `SafetyGear` | |
| doorHot | Đường dây nóng | HubDoor | * | `LinmHubTile` / door row | → `cuc-duong-day-nong` · public |
| doorHotIcon | PhoneWhite | Icon | * | reuse web `PhoneWhite` | |
| doorChevron | › | Chrome | | chevron | không route riêng |
| shellTabs | (tab bar) | ShellTabs | | `ShellTabBar` `shared_kit` | khi `showSkyMenu` · **cấm** enqueue |

Toast / banner → `LinmToast`. **Cấm** AC implement raw khi kit đã map.

## 6. BFF (PO chốt — **cấm** invent)

| Action / zone | Method | Path | In slug `cuc`? |
|---------------|--------|------|----------------|
| Appear / brand + doors | — | — | **yes** — static LOOKUP + assets · **no BFF** |
| doorInfo / doorWork / doorHot nav | — | — | local nav / login next · **no BFF** |
| Sibling APIs | — | URL-MAP sibling | **no** — owner khác |

App không gọi `{BffPrefix}` trên màn này. Step 4b **N/A**. **Cấm** invent `GET …/cuc/home`.

## 7. Open questions — PO chốt

| ID | Question | Decision (PO) |
|----|----------|----------------|
| packKind | data-analy `hub` | **Confirm `hub`.** Grid/Report AC = **N/A**. |
| BFF home | invent summary API? | **Không.** URL-MAP `api: —` · BFF none. |
| Auth gate | info/work guest | Reuse `dang-nhap` với `next=` đúng path · **không** enqueue login (`GAP-MOB-ACT-07`). |
| Sibling 3 × `pending_confirm` | GAP-MOB-ACT-06 | **Không** start. Board Approve riêng. |
| Demo HTML | STATUS demo N/A | **Hash skip** · SSOT = web PublicHome · Design dual prototype role sau. |
| Kit doors | LinmHubTile vs custom row | Design map dual · ưu tiên kit · **cấm** invent icon ngoài road / SafetyGear / PhoneWhite / Lock. |
| GAP-PO-STORE-01 | signup / xóa TK | **N/A** — hub không signup. |
| Offline | static hub | Hub mở không mạng · **cấm** block. |

UNCLEAR field = **none** — không AskQuestion field.

## 8. Screens (REQUIRED)

| Surface | Demo / SSOT | Pattern | FormMode | Actions **this** `{feature}` | `devSlash` |
|---------|-------------|---------|----------|------------------------------|------------|
| Hub Cục public | `#sc-cuc` `LAY-M1` · web PublicHome · Design dual (role sau) | **Hub** (entry shell / deep-link · không Modal/Sheet) | none | Display brand · 3 door nav + auth gate info/work | `/agent-dev-ios` + `/agent-dev-android` |

**Không** trên pack này: `#sc-cuc-thong-tin` / `#sc-cuc-dbvn` / `#sc-cuc-duong-day-nong` / InfoHub children · login form submit · phone dialer · GIS map engine.

Frame: iOS 390×844 · Android 412×915 · safe area · content không đè notch / home indicator.

## 9. Device AC (REQUIRED)

| ID | Behavior | AC |
|----|----------|-----|
| AC-D-01 | Offline | Hub **mở** · brand + 3 doors từ static · **cấm** full-screen block |
| AC-D-02 | GPS deny | **N/A** — hub không GPS (`map:none` decorative) |
| AC-D-03 | Leave dirty | **N/A** — không form |
| AC-D-04 | Native alert | **Cấm** `UIAlert` / `AlertDialog` / `window.alert`. Phản hồi = `LinmToast` / in-app |
| AC-D-05 | Keyboard | **N/A** — không input |
| AC-D-06 | Safe area | Brand + doors + shell tabs không đè notch / home indicator |
| AC-D-07 | Biometric | **N/A** |
| AC-D-08 | Signal | **N/A** trên hub |
| AC-D-09 | Token | Optional · door info/work đọc token local → login nếu thiếu · **không** BFF call trên hub |
| AC-D-10 | Back / entry | Deep-link `/cuc` · shell entry · **cấm** invent tab content |
| AC-D-11 | Camera / push / dialer | **N/A** trên hub (hotline dial = sibling) |
| AC-F-01 | Appear | Brand LOOKUP + 3 doors · **không** GET |
| AC-F-02 | doorInfo guest | Navigate login `next=/cuc/thong-tin` |
| AC-F-03 | doorInfo signed-in | Push `cuc-thong-tin` |
| AC-F-04 | doorWork guest | Navigate login `next=/cuc/dbvn` |
| AC-F-05 | doorWork signed-in | Push `cuc-dbvn` |
| AC-F-06 | doorHot | Push `cuc-duong-day-nong` (public) |
| AC-F-07 | Dual parity | iOS + Android **cùng** LOOKUP copy + 3 door labels + auth gate |
| AC-F-08 | Typography | Door/org ≥16 · caption/tab 13 |
| AC-F-09 | Shell tabs | `shared_kit` · không AC reimplement tab body |

## 10. Leave / alert (REQUIRED)

| Case | UI |
|------|-----|
| Dirty leave | **Không áp dụng** |
| Offline | Hub vẫn mở · không native alert |
| Auth fail / guest door | Navigate `dang-nhap` · không invent alert |
| Back | Shell / system back · không confirm |

## 11. Out of scope (this pack)

- Mọi màn sibling (`cuc-thong-tin` · `cuc-dbvn` · `cuc-duong-day-nong` · `cuc-mang-luoi` · `cuc-tai-san` · `cuc-ban-do-so`)
- Login form / submit / signup / xóa tài khoản
- Hotline dialer · GIS overlay · list/count API
- Step 4b migration · invent BFF controller
- Grid/Report AC · ERP.* · `mfeStdUrl` · watermark process
- E2E / `yarn start:std` (queued QA)

## 12. Enqueue sibling (pending_confirm · cấm auto start)

| feature | note |
|---------|------|
| `cuc-thong-tin` | door info · GAP-MOB-ACT-06 |
| `cuc-dbvn` | door work · GAP-MOB-ACT-06 |
| `cuc-duong-day-nong` | door hot · analy sibling done · pipeline riêng |

## 13. Handoff → Design

| Field | Value |
|-------|-------|
| phase_from / phase_to | `po` **confirmed** → `design` |
| Next slash | `/agent-design-mobile` (task riêng · **không** start trong `task_13795c83`) |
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
| generatedAt | 2026-11-18T14:54:13.000Z |
| contentHash | sha256:de99c5b606524fff7722a615572ccf49d5791aae93a20a994a8c17535bfac6bc |
| sources | data_analy-compact · cuc-control-hint · cuc-real-data · cuc-action-tree · cuc-bff-endpoints · docs/context/features/cuc.md |
| priorAnalyHash | sha256:de99c5b606524fff7722a615572ccf49d5791aae93a20a994a8c17535bfac6bc |
| hashSkip | **yes** · GAP-PO-DEMO-RESCAN-01 |
