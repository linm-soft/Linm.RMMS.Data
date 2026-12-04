# PO — Requirement — tai-san (mobile hub)

| Field | Value |
|-------|-------|
| feature | `tai-san` |
| title | [Mobile] Tài sản (BY-URL `/tai-san`) |
| this role | `po` · `/agent-po-mobile` |
| changeScope | `new_page` |
| packKind | **`hub`** (PO confirm · data-analy đề xuất) |
| stack | `native_dual` |
| thisAction | **Hub Tài sản** only · `#sc-tai-san` · zones `AH-02`…`AH-07` · wallet Live + 5 tiles + rowGis + AH-07 Draft · **cấm** typed CRUD · **cấm** gộp Activity `/cuc/tai-san` · peer cite `asset-hub` **không** overwrite |
| status | `confirmed` (autoApprove=ON) |
| requestSource | run packet `task_9fa7e897` · `/agent-qldb-workflow-mobile` · roleOnly=`po` · `/agent-po-mobile` |
| autoApprove | **ON** — Design/SA tự confirm **khi tới lượt** · turn này **không** chain |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/tai-san` · **cấm** `yarn e2e-qa` / `yarn start:std` / `mfeStdUrl` |
| prior | data-analy **confirmed** · `specs/_data-analy/tai-san-control-hint.md` · `tai-san-bff-endpoints.md` · `tai-san-real-data.md` · `tai-san-action-tree.md` · compact `handoff/data_analy-compact.md` · **hash skip** — **cấm** re-scan demo (**GAP-PO-DEMO-RESCAN-01**) · no Excel |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| updatedAt | `2026-11-19T13:07:30.000Z` |
| taskId | `task_9fa7e897` |

**Cấm:** invent `api/v1/asset-hub` · ERP.* · `mfeStdUrl` · typed CRUD / FilterBar / export trên hub · ship list từ demoItems · gộp `cuc-tai-san` Activity · overwrite peer `asset-hub` · Grid/Report AC · `UIAlert` / `AlertDialog` / `window.alert` · watermark · start sibling `pending_confirm` (`GAP-MOB-ACT-06`) · re-scan demo (`GAP-PO-DEMO-RESCAN-01`).

## 1. Goal

Màn hub native dual theo web SSOT `AssetHubPage` · BY-URL `/tai-san` (alias `/asset`): **guest** gate + CTA Đăng nhập → `trang-chu` · **không** GET; **signed-in** wallet Live (route label + loại count) + 5 hub tiles + rowGis → `ban-do` + optional AH-07 Draft candidates. App **chỉ** `{BffBase}/mobile-bff/api/v1/…`. **Cấm** ERP.* · invent AssetHubController · `mfeStdUrl`.

**1 action = 1 feature.** Slug `tai-san` = hub only. Sibling `tai-san-*` = enqueue `pending_confirm` — **không** implement trong pack này. `ban-do` = **done** (cite · nav thật). Peer P1 `asset-hub` = cite chrome only · **không** overwrite.

## 2. changeScope `new_page`

Native greenfield theo web `AssetHubPage.tsx` (+ LOOKUP `web-rmms-asset-hub` · `paths.ts` · `endpoint.ts`). Không bảng Current vs New (`edit_page`). SSOT visual = Design dual prototype zones `AH-*` (demo HTML **N/A** · hash skip). Field + API khớp CTX + data-analy — **cấm** clone Lin* grid / invent hub summary API.

## 3. DoD (đo được)

1. Dual native: **cùng** zones `AH-02`…`AH-07` · `#sc-tai-san` · copy VN parity web LOOKUP · **cấm** lệch chrome (`GAP-MOB-ALIGN-01`).
2. Guest: `ahGuestGate` «Đăng nhập để mở Tài sản.» + CTA `ahGuestLogin` → `/trang-chu` · **không** gọi 3 GET.
3. Signed-in appear: parallel GET wallet (routes + asset-types) + candidates Draft · **tiles luôn hiện** kể khi wallet/candidates fail.
4. Wallet Live (**GAP-F-TS-01/02** chốt):
   - `walletTitle` = label **first row** `GET integration/road-routes/search?page=1&pageSize=1` · empty/fail → `—` · **cấm** invent org API.
   - `walletSub` = fmt LOOKUP từ Live `totalCount` `GET integration/asset-types?page=1&pageSize=1` · **không** hardcode demo «32».
5. Wallet fail: title `—` · sub loadError · `LinmToast` loadError · **tiles vẫn nav**.
6. Candidates empty → **ẩn** AH-07. Candidates fail → list `[]` + toast (nếu wallet OK) · hub vẫn mở.
7. Tap sibling `pending_confirm` (5 tiles + pendingItem/CTA): `LinmToast` **đúng nhãn VN** đến khi sibling ship · **không** start queue (`GAP-MOB-ACT-06`):

   | Control | Toast / nav |
   |---------|-------------|
   | tileKcht | **Kết cấu hạ tầng** |
   | tileList | **Danh sách** |
   | tileCollect | **Thêm thủ công** |
   | tileAi / pendingCta | **Nhận diện ảnh** |
   | tileAdjust | **Cập nhật / bớt** |
   | pendingItem | **Chờ xác nhận nhận diện** |
   | rowGis | **nav** → `ban-do` (**done**) |
   | navBack / guestLogin | → `trang-chu` |

8. Reload (`btnReload`): re-GET 3 calls · disable !auth / loading.
9. **Cấm** typed CRUD · FilterBar · export · FAB · bind `road-assets` list trên hub.
10. Kit map (Design verify dual · Dev **cấm** raw): `LinmTopBar` · `LinmWalletCard` · `LinmSectionLabel` · `LinmHubTile` · `LinmListRow` · `LinmPrimaryButton` · `LinmToast` · empty chrome. Thiếu kit → `kit_missing_confirm` — **cấm** `kit_skip`.
11. App chỉ `{BffPrefix}` · token Keychain / Encrypted · **cấm** biết Auth `:5001` / RMMS `:5101`.
12. Dev (role sau): iOS `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** PASS · Android `assembleDebug` PASS · Mobile.Bff `dotnet build` PASS — **cấm** `yarn start:std`.
13. QA (role sau): Maestro slug `tai-san` only · live sim 6.9" + emulator · store PNG `qa/store/tai-san` · **cấm** test sibling in-scope · **cấm** `yarn e2e-qa` web.
14. BE align: **không** endpoint mới — reuse 3 GET URL-MAP proxy. Step 4b **N/A**. **Cấm** `AssetHubController` / invent hub summary.

## 4. CTX / DEM / DI inventory

| ID | Path | Loại |
|----|------|------|
| CTX-01 | `docs/context/features/tai-san.md` | hub · BY-URL |
| DEM-01 | **N/A** (packKind hub · web zones `AH-*` · hash skip) | — |
| DEM-02 | Design sau: `specs/tai-san/ui/prototype/{ios,android}/index.html` | dual prototype |
| MAP | `docs/html-to-native-map.md` | kit map |
| BY-URL | `specs/_web-mobile-to-native/BY-URL.md` · `/tai-san` | SSOT URL |
| URL-MAP | `specs/_web-mobile-to-native/URL-MAP.md` · AssetHub · 3 GET | API map |
| WEB | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsAssetHub/AssetHubPage.tsx` | web SSOT |
| DI-01 | — | **no Excel** |
| DA-01 | `specs/_data-analy/tai-san-control-hint.md` | controlHint + § Tab |
| DA-02 | `specs/_data-analy/tai-san-bff-endpoints.md` | BFF |
| DA-03 | `specs/_data-analy/tai-san-real-data.md` | §A+§B PASS |
| DA-04 | `specs/_data-analy/tai-san-action-tree.md` | 1 hub + siblings enqueue |
| IOS | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` | native |
| AND | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` | native |
| BFF | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` | `mobile-bff/api/v1` |
| BE | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` | DOMAIN-MAP — **cấm ERP.*** |
| PEER | pack `asset-hub` · Activity `cuc-tai-san` | cite only · **không** overwrite / gộp |

## 5. controlHint (PO chốt — Design map kit · SA map API)

Nguồn DA-01 + real-data §B. UNCLEAR field sau PO chốt = **none** (GAP-F-TS-01/02 → §7).

| Field | VN | controlHint | Required | Kit (iOS+Android cùng turn) | Notes |
|-------|----|-------------|----------|------------------------------|-------|
| pageTitle | Tài sản | Text | * | `LinmTopBar` | LOOKUP `title` |
| navBack | Trang chủ | BackButton | * | `LinmTopBar` | → `trang-chu` |
| btnReload | Làm mới | IconButton | * | shell header | re-GET 3 · disable !auth/loading |
| guestGate | Đăng nhập để mở Tài sản. | EmptyChrome | guest | empty | `ahGuestGate` · **không** GET |
| guestLogin | Đăng nhập | PrimaryButton | guest | `LinmPrimaryButton` | → `/trang-chu` |
| loading | Đang tải… | Text | auth | status | `ahLoading` |
| walletEyebrow | Hồ sơ tài sản | Text | * | `LinmWalletCard` | AH-02 LOOKUP |
| walletTitle | (route) / — | Text | * | `LinmWalletCard` | AH-03 · first route row |
| walletSub | {count} loại tài sản | Text | * | `LinmWalletCard` | AH-04 · Live totalCount |
| secLookup | Tra cứu | SectionLabel | * | `LinmSectionLabel` | không route |
| tileKcht | Kết cấu hạ tầng | HubTile | * | `LinmHubTile` | → `tai-san-ket-cau` |
| tileList | Danh sách | HubTile | * | `LinmHubTile` | → `tai-san-danh-sach` |
| secCollect | Thu thập | SectionLabel | * | `LinmSectionLabel` | |
| tileCollect | Thêm thủ công | HubTile | * | `LinmHubTile` | → `tai-san-thu-thap` |
| tileAi | Nhận diện ảnh | HubTile | * | `LinmHubTile` | → `tai-san-ai` |
| secManage | Quản lý | SectionLabel | * | `LinmSectionLabel` | |
| tileAdjust | Cập nhật / bớt | HubTile | * | `LinmHubTile` | → `tai-san-dieu-chinh` |
| rowGis | Xem bản đồ | ListRow | * | `LinmListRow` | AH-06 → `ban-do` **done** |
| pendingTitle | Chờ xác nhận nhận diện | SectionLabel | Draft>0 | section | AH-07 ẩn khi 0 |
| pendingItem | {class} — Bản nháp | ListRow | Draft>0 | `LinmListRow` | → `tai-san-ai-hitl` |
| pendingCta | Xem danh sách chờ | PrimaryButton | Draft>0 | `LinmPrimaryButton` | → `tai-san-ai` |
| toastLoadErr | Không tải wallet… | Toast | | `LinmToast` | **cấm** alert |
| toastCandErr | Không tải danh sách chờ AI… | Toast | | `LinmToast` | |

### § Tab index

| Order | Surface | id | Note |
|-------|---------|-----|------|
| — | In-page tabs | `tabs: none` | 1 surface scroll hub |
| — | Shell Tab | shell | Entry từ `trang-chu` / deep-link `/tai-san` · **không** enqueue tab |

Toast / banner → `LinmToast`. **Cấm** AC implement raw khi kit đã map.

## 6. BFF (PO chốt path — **cấm** invent)

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix. SSOT: DA-02.

| Action | Method | Path | In slug `tai-san`? |
|--------|--------|------|----------------------|
| Wallet title | GET | `integration/road-routes/search` | **yes** — page=1&pageSize=1 |
| Wallet count | GET | `integration/asset-types` | **yes** — pageSize=1 · `totalCount` |
| AI pending | GET | `ai-vision/asset-candidates` | **yes** — `status=Draft` |
| Tiles / LOOKUP | — | static LOOKUP + paths | **yes** · **không** BFF |
| Guest | — | — | **no GET** |
| GIS | — | sibling `ban-do` | **no** API trên hub |
| road-assets CRUD | — | sibling list/collect/adjust | **no** — **cấm** trên hub |
| invent asset-hub | — | — | **OUT** |

## 7. Open questions — PO chốt

| ID | Question | Decision (PO) |
|----|----------|----------------|
| packKind | data-analy `hub` | **Confirm `hub`.** ≠ list/dashboard. **Cấm** Grid/Report AC · typed CRUD. |
| GAP-F-TS-01 | walletTitle source | **First row** `road-routes/search` pageSize=1 · empty/fail `—` · **cấm** invent org API. |
| GAP-F-TS-02 | walletSub count | **Live `totalCount`** asset-types · **không** hardcode demo «32» (LOOKUP peer only). |
| peer `asset-hub` | P1 chrome | **Cite only** — **không** overwrite / merge inventory. |
| `cuc-tai-san` | Activity khác URL-MAP | **Không gộp** · 1 action = 1 feature. |
| Tap sibling | pending_confirm | Toast nhãn VN §3.7 · `ban-do` **nav thật**. TL **không** giả màn sibling. |
| Kit | map dual đề xuất | Design verify · thiếu → `kit_missing_confirm` · **cấm** Dev raw. |
| Siblings enqueue | action-tree | 6× `pending_confirm` · `ban-do` cite done — **không** start (`GAP-MOB-ACT-06`). |
| Hash skip | analy done | **Không** re-scan demo / crawl CTX (**GAP-PO-DEMO-RESCAN-01**). |

UNCLEAR field = **none** — không AskQuestion field.

## 8. Screens (REQUIRED)

| Surface | Demo / zone | Pattern | FormMode | Actions **this** `{feature}` | `devSlash` |
|---------|-------------|---------|----------|------------------------------|------------|
| Hub Tài sản | `#sc-tai-san` · `AH-02`…`AH-07` | **Hub** (scroll · không Modal form) | none | Guest gate · wallet Live · reload · toast fail · tap tiles/toast · rowGis→ban-do · AH-07 optional | `/agent-dev-ios` + `/agent-dev-android` |

**Không** trên pack này: màn sibling `tai-san-*` · CRUD submit · FilterBar/export · Activity `cuc-tai-san` · peer overwrite `asset-hub`.

Frame: iOS 390×844 · Android 412×915 · safe area · content không đè notch / home indicator / shell chrome.

### Action tree (1 action = 1 feature)

```
trang-chu / shell
└── tai-san                         ← hub · this pack · AH-*
    ├── (wallet / reload / guest)   ← chrome · không enqueue
    ├── tai-san-ket-cau             ← pending_confirm
    ├── tai-san-danh-sach           ← pending_confirm
    ├── tai-san-thu-thap            ← pending_confirm
    ├── tai-san-ai                  ← pending_confirm
    ├── tai-san-dieu-chinh          ← pending_confirm
    ├── tai-san-ai-hitl             ← pending_confirm
    └── ban-do                      ← done · cite · nav
```

## 9. Device AC (REQUIRED)

| ID | Behavior | AC |
|----|----------|-----|
| AC-D-01 | Offline | Hub **mở** (sau auth) · toast loadError · wallet placeholder · **tiles vẫn nav** · **cấm** full-screen block |
| AC-D-02 | GPS deny | **N/A** — hub không GPS |
| AC-D-03 | Leave dirty | **N/A** — không form |
| AC-D-04 | Native alert | **Cấm** `UIAlert` / `AlertDialog` / `window.alert` · mọi phản hồi = `LinmToast` |
| AC-D-05 | Keyboard | **N/A** — không input trên hub |
| AC-D-06 | Safe area | TopBar + wallet + tiles + AH-07 không đè notch / home indicator |
| AC-D-07 | Biometric | **N/A** |
| AC-D-08 | Signal | **N/A** trên hub (không orgSignal chrome) |
| AC-D-09 | Token | Bearer Keychain / Encrypted · chỉ `{BffPrefix}` · guest → gate không GET |
| AC-D-10 | Camera / push / map | **N/A** trên hub · map = sibling `ban-do` |
| AC-F-01 | Guest | gate + CTA trang-chu · **không** GET |
| AC-F-02 | Auth OK | wallet Live + tiles + rowGis · AH-07 theo Draft |
| AC-F-03 | Wallet fail | toast + placeholder · **không** chặn tiles |
| AC-F-04 | Candidates empty/fail | ẩn AH-07 / [] + toast · hub mở |
| AC-F-05 | Sibling tap | Toast nhãn §3.7 · `ban-do` nav · **cấm** start pending_confirm |
| AC-F-06 | Dual parity | iOS + Android cùng copy + zones |
| AC-F-07 | Typography | label/section 13 · field/tile ≥16 |

## 10. Leave / alert (REQUIRED)

| Case | UI |
|------|-----|
| Dirty leave | **Không áp dụng** |
| Wallet / candidates fail | `LinmToast` · **cấm** native alert (`GAP-PO-LEAVE-01`) |
| Sibling tap (pending) | Toast in-app |
| Reload success | Cập nhật wallet/AH-07 · không toast bắt buộc |

## 11. Out of scope (this pack)

- Sibling BY-URL: `tai-san-ket-cau` · `tai-san-danh-sach` · `tai-san-thu-thap` · `tai-san-ai` · `tai-san-dieu-chinh` · `tai-san-ai-hitl`
- Re-implement `ban-do` (cite done)
- Activity `/cuc/tai-san` · peer pack `asset-hub` overwrite
- Invent `GET …/asset-hub` · org wallet API · bind road-assets CRUD trên hub
- FilterBar / export / FAB / typed CRUD / Grid/Report AC
- Watermark / device label
- GPS / camera / biometric request trên hub
- Start siblings `pending_confirm`
- ERP.* · `mfeStdUrl` · Step 4b migration

## 12. KPI

Tài sản = launcher hiện trường BY-URL: wallet Live + nav sibling. DoD = auth + wallet + 5 tiles + rowGis + optional AH-07 + reload · **không** omni-implement sibling trong 1 slug.

## 13. Handoff → Design

| Field | Value |
|-------|-------|
| feature / packKind | `tai-san` / **`hub`** (confirmed) |
| phase_from / phase_to | po **confirmed** → design pending |
| STATUS | `specs/tai-san/STATUS.md` |
| Context / Demo / DI | CTX-01 · DEM **N/A** (zones AH-*) · no Excel |
| controlHint / UNCLEAR | §5 · none (GAP-F-TS-01/02 đã chốt) |
| Screens / Pattern / `devSlash` | Hub AH-* · `/agent-dev-ios` + `/agent-dev-android` |
| Grid AC / Report AC | **N/A** — hub |
| Leave | N/A dirty · toast fail |
| peerStdUrl / reviewUrl | **cấm** `mfeStdUrl` · Design mở dual `file://…/prototype/{ios,android}/index.html` + reviewUrl **cả hai** |
| ux-analy | `/mobile-ui-ux-analy` → `ui/ux-analy.md` **REQUIRED** trước `design_confirm` |
| Kit | map §5 · verify dual · thiếu → `kit_missing_confirm` |
| BFF | DA-02 · 3 GET in-slug |
| real-data | DA-03 §A+§B PASS · map none · progress none |
| Open questions | §7 đã chốt — Design **không** vẽ org API · **không** hardcode «32» · **không** merge `asset-hub` / `cuc-tai-san` |
| Next AskQuestion | autoApprove=ON — `design_confirm` khi Design xong **cả hai** mock + ux-analy |
| Next slash | `/agent-design-mobile` |
| Chain this turn | **không** (roleOnly=po) |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** start:std / mfeStdUrl |

Design: HIG + Material · copy VN dual · zones AH-02…AH-07 · wallet/tile/row kit · **cấm** skin Ministry · **cấm** invent FilterBar/FAB.

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T13:07:30.000Z |
| versionGate | ok |
| status | confirmed |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
