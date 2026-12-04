# PO — Requirement — tai-san-dieu-chinh (mobile list · Bớt hoặc sửa tài sản)

| Field | Value |
|-------|-------|
| feature | `tai-san-dieu-chinh` |
| title | [Mobile] Bớt hoặc sửa tài sản |
| this role | `po` · `/agent-po-mobile` |
| changeScope | `new_page` |
| packKind | **`list`** (PO confirm · data-analy đề xuất) |
| formPattern | **N/A** (list + soft-delete confirm modal · **cấm** typed CRUD / PUT) |
| stack | `native_dual` |
| thisAction | **List + soft DELETE + Sửa→peer** `#sc-tai-san-dieu-chinh` · zones `AA-03`…`AA-08` · search debounce · pager **50** · Sửa → `tai-san-danh-sach?id=` · Bớt modal AA-08 DELETE soft · **cấm** typed CRUD / Kind B FilterBar / export / PUT |
| status | `confirmed` (autoApprove=ON) |
| requestSource | run packet `task_78408d6a` · `/agent-qldb-workflow-mobile` · roleOnly=`po` · `/agent-po-mobile` |
| autoApprove | **ON** — Design/SA tự confirm **khi tới lượt** · turn này **không** chain |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/tai-san-dieu-chinh` · **cấm** `yarn e2e-qa` / `yarn start:std` / `mfeStdUrl` / test thủ công thay runtime |
| prior | data-analy **confirmed** · `specs/_data-analy/tai-san-dieu-chinh-control-hint.md` · `tai-san-dieu-chinh-bff-endpoints.md` · `tai-san-dieu-chinh-action-tree.md` · `tai-san-dieu-chinh-real-data.md` · handoff `data_analy-compact.md` · contentHash `sha256:tsdc-ch-20261119a` + `sha256:tsdc-rd-20261119a` · **hash skip** — **cấm** re-scan demo HTML / crawl CTX (`GAP-PO-DEMO-RESCAN-01`) · SSOT = `_data-analy/tai-san-dieu-chinh-*` (**không** `specs/tai-san-dieu-chinh/_data-analy/`) |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| updatedAt | `2026-11-19T15:45:00.000Z` |
| taskId | `task_78408d6a` |

**Cấm:** invent API ngoài `GET|DELETE asset/road-assets` · ERP.* · `mfeStdUrl` · ship list từ `demoItems` · watermark · typed CRUD new_page · PUT trên slug · invent Kind B FilterBar / export · hard delete · system `UIAlert` / `AlertDialog` / `window.alert` · enqueue DELETE submit feature / PUT form · start sibling `pending_confirm` (`GAP-MOB-ACT-06`) · re-scan demo (`GAP-PO-DEMO-RESCAN-01`) · overwrite peer `asset-adjust` / `tai-san-danh-sach`.

## 1. Goal

Màn **Bớt hoặc sửa tài sản** native dual (iOS SwiftUI + Android Compose): list từ BFF · search debounce server · pager `pageSize=50` · row **Sửa** → peer `tai-san-danh-sach?id=` (reuse) · row **Bớt** → modal AA-08 soft DELETE · empty/error/retry. Persona: hiện trường · tuần đường · quản lý tài sản đường. App **chỉ** `{BffBase}/mobile-bff/api/v1/…`. **Cấm** ERP.* · invent controller · WebView HTML · `mfeStdUrl`.

**1 action = 1 feature.** Slug `tai-san-dieu-chinh` = `#sc-tai-san-dieu-chinh` (list + soft-delete modal same-slug). Modal DELETE **không** enqueue feature riêng (`GAP-MOB-ACT-07`). Search / pager / empty / retry / auth gate = **cùng slug**. Sửa = **reuse** `tai-san-danh-sach` — **không** start.

Entry: hub `tai-san` tile **Bớt hoặc sửa** / adjust → push `#sc-tai-san-dieu-chinh` (`reuse` hub · **cấm** reimplement `#sc-tai-san`). Route web SSOT `/tai-san/dieu-chinh` · alias `/asset/adjust`.

## 2. changeScope `new_page`

Pack **list mới** theo data-analy (`changeScope=new_page` · BY-URL `/tai-san/dieu-chinh` · web `AssetAdjustPage`). Native chưa ship production adjust list khớp SSOT. Demo HTML pack = **N/A** (STATUS) — Design tạo dual prototype từ zones `AA-*` + LOOKUP `ASSET_ADJUST_LOOKUP_STATIC` · **không** re-scan demo crawl (`GAP-PO-DEMO-RESCAN-01`).

**OUT scope CRUD typed:** **cấm** create/edit form / PUT trên slug · **chỉ** soft DELETE confirm.

## 3. DoD (đo được)

1. Dual native push `#sc-tai-san-dieu-chinh`: TopBar title **Bớt hoặc sửa tài sản** · back → hub `tai-san` · SearchText `AA-03` · List `AA-04` rows (code/type/route) · empty/error/retry `AA-05` · btn **Sửa** `AA-07` · btn **Bớt** `AA-06` · modal `AA-08` · pager prev/next · pageSize **50**. Frame proto iOS 390×844 · Android 412×915.
2. Guest: EmptyChrome + CTA **Đăng nhập** → `/trang-chu` · **không** GET.
3. Appear signed-in: GET `asset/road-assets` page=1 `pageSize=50` · bind §6 · **cấm** `demoItems` fallback.
4. Search debounce **320ms**: trim · reset page=1 · GET `search` · emptyFilter khi 0.
5. **Sửa** `AA-07`: nav `/tai-san/danh-sach?id={id}` · reuse peer · **cấm** PUT / detail form trên slug này · thiếu id → stay.
6. **Bớt** `AA-06`: open modal AA-08 (title/body `{code}` / Hủy / Bớt) · **cấm** system alert.
7. Modal confirm: DELETE `asset/road-assets/{id}` soft · toast ok · refresh list · fail → toast fail · giữ row · block double-tap while deleting.
8. Modal Hủy: close · giữ list · không gọi API.
9. Error / 4xx / offline GET: LOOKUP error + **Thử lại** · **cấm** fake 200 / hardcode list.
10. Pager: prev/next · re-GET · pageSize cố định **50**.
11. Kit reuse: `LinmTopBar` · `LinmSearchField` · `LinmList` / Lazy list · list row · `LinmEmptyChrome` · pagination · `LinmButton` · `LinmToast` · confirm dialog kit. **Cấm** raw alert · **cấm** invent FilterBar Kind B (`GAP-MOB-ACT-05`).
12. Typography: label/meta **13** · title/field/row ≥**16** (`GAP-TYP-01`) · dual copy parity LOOKUP.
13. App chỉ `{BffPrefix}` · Bearer Keychain / Encrypted · **cấm** biết RMMS `:5101`.
14. Dev (role sau): iOS `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** PASS · Android `assembleDebug` PASS · Mobile.Bff `dotnet build` PASS — **cấm** `yarn start:std`.
15. QA (role sau): Maestro slug only · login → hub Tài sản → tile adjust → list → Sửa peer → Bớt modal soft DELETE · store PNG `qa/store/tai-san-dieu-chinh` · **cấm** `yarn e2e-qa` web.
16. BE align: **không** endpoint mới — reuse `GET` + `DELETE asset/road-assets` qua `RoadAssetsMobileController`. Step 4b **N/A**.

## 4. CTX / DEM / DI inventory

| ID | Path | Loại |
|----|------|------|
| CTX-01 | `docs/context/features/tai-san-dieu-chinh.md` | list · peer cite `asset-adjust.md` · `tai-san-danh-sach.md` (**không** overwrite) |
| CTX-02 | `docs/context/features/tai-san.md` | parent hub entry tile adjust |
| DEM | **N/A** (STATUS) · web zones `AA-03`…`AA-08` SSOT `AssetAdjustPage.tsx` | Design tạo dual pack proto |
| DEM-pack | `specs/tai-san-dieu-chinh/ui/prototype/{ios,android}/index.html` | Design next · `#sc-tai-san-dieu-chinh` |
| DI-01 | — | **no Excel** |
| DA-01 | `specs/_data-analy/tai-san-dieu-chinh-control-hint.md` | controlHint · **hash skip read** |
| DA-02 | `specs/_data-analy/tai-san-dieu-chinh-bff-endpoints.md` | BFF GET+DELETE road-assets |
| DA-03 | `specs/_data-analy/tai-san-dieu-chinh-action-tree.md` | 1 list + modal same-slug · Sửa reuse |
| DA-04 | `specs/_data-analy/tai-san-dieu-chinh-real-data.md` | §A+§B bind · map none · progress list refresh + soft-delete |
| HC-01 | `specs/tai-san-dieu-chinh/handoff/data_analy-compact.md` | prior compact |
| IOS | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` | native |
| AND | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` | native |
| BFF | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` | `RoadAssetsMobileController` |
| BE | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` | DOMAIN-MAP Asset · `RoadAssetsController` · **cấm ERP.*** |
| KIT | `Linm.Mobile.Kit.iOS` + `Linm.Mobile.Kit.Android` | TopBar / Search / List / Empty / Button / Toast / Dialog |

**Cấm** cite `mfeStdUrl`. **Cấm** re-scan demo — inventory từ DA-* + compact (hash skip).

## 5. controlHint (PO chốt — Design map kit · SA map API)

Nguồn DA-01 + real-data §A+§B (**cấm** re-scan HTML). UNCLEAR = **none**.

| Field / zone | VN | controlHint | Required | Kit | Notes |
|--------------|----|-------------|----------|-----|-------|
| pageTitle | Bớt hoặc sửa tài sản | Text | * | `LinmTopBar` | LOOKUP `title` |
| navBack | Quay lại | BackButton | * | `LinmTopBar` | → hub `tai-san` |
| guestGate | Đăng nhập để bớt hoặc sửa tài sản. | EmptyChrome | * | empty | guest · no GET |
| guestLogin | Đăng nhập | PrimaryButton | * | CTA | → `/trang-chu` |
| search `AA-03` | Tìm mã / loại / tuyến… | **SearchText** debounce 320ms | | `LinmSearchField` | LOOKUP `search` · **không** FilterBar |
| list `AA-04` | danh sách tài sản | List | * | `LinmList` / LazyColumn | GET · PAGE_SIZE **50** |
| row.code | Mã | Text | * | primary ≥16 | `code` |
| row.type | Loại | Text | | meta 13 | `type` |
| row.route | Tuyến | Text | | meta 13 | `routeName` \|\| `route` |
| btnEdit `AA-07` | Sửa | SecondaryButton / TextButton | | | nav `tai-san-danh-sach?id=` · **cấm** PUT |
| btnRemove `AA-06` | Bớt | DangerButton / TextButton | | | open AA-08 · **cấm** system alert |
| empty `AA-05` | Không có tài sản… / Không tìm thấy… | EmptyChrome | | empty | `empty` / `emptyFilter` |
| error `AA-05` | Không tải được danh sách | Text + retry | | error | `error` / `loadError` |
| btnRetry | Thử lại | Button | | secondary | re-GET |
| loading | Đang tải… | Progress | | chrome | LOOKUP `loading` |
| pager | Trước / Sau | Pagination | * | prev/next | pageSize **50** |
| mdTitle `AA-08` | Xác nhận bớt tài sản | ModalTitle | * | dialog | LOOKUP `confirm.title` |
| mdBody | Bớt (soft-delete) tài sản {code}?… | ModalBody | * | | `{code}` bind |
| mdCancel | Hủy | SecondaryButton | * | | close · block while deleting |
| mdConfirm | Bớt | PrimaryButton (danger) | * | | DELETE `{id}` · refresh |
| toastOk | Đã bớt tài sản | Toast | | | after DELETE 200 |
| toastFail | Không bớt được tài sản. Thử lại. | Toast | | | after DELETE fail · **cấm** fake ok |

**tabs:** none (`GAP-TAB-01`) — 1 surface list(+modal).

## 6. BFF (PO chốt path — **cấm** invent)

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix. Khớp DA-02 + real-data §B.

| Action / zone | Method | Path | In slug? |
|---------------|--------|------|----------|
| List | GET | `asset/road-assets` | **yes** — `search` · `page` · `pageSize=50` |
| Soft delete | DELETE | `asset/road-assets/{id}` | **yes** — modal AA-08 confirm |
| Sửa peer | — | — | **local** · `tai-san-danh-sach?id=` reuse |
| Back hub | — | — | **local** · `tai-san` reuse |
| Auth guest | — | — | **local** · home |

### Bind (real-data §B)

| UI | DTO / source |
|----|--------------|
| row.code | `code` |
| row.type | `type` |
| row.route | `routeName` \|\| `route` |
| row.id | `id` (DELETE path + Sửa nav) |
| search | query `search` |
| page / pageSize | `page` / `pageSize=50` |
| mdBody `{code}` | cached row `code` |
| DELETE | path `{id}` · soft `IsActive=false` |

**write field** chỉ DELETE path id. **Cấm** PUT · invent resource · Finance `assets` · mobile-only `asset-adjust` path.

## 7. Action tree (1 action = 1 feature)

```
tai-san
└── tai-san-dieu-chinh              ← hub tile adjust · owner · this turn
    ├── (auth gate / login home)    ← cùng slug chrome · **cấm** enqueue
    ├── (search AA-03 / GET list)   ← cùng slug · **cấm** enqueue
    ├── (pager / empty / retry)     ← cùng slug · **cấm** enqueue
    ├── (Bớt modal AA-08 + DELETE)  ← cùng slug submit · **cấm** enqueue
    └── tai-san-danh-sach           ← Sửa AA-07 · reuse · **không** start
```

| feature | action | share | enqueue |
|---------|--------|-------|---------|
| `tai-san-dieu-chinh` | Hub → adjust list + soft DELETE | unique · this pack | **this turn** |
| `tai-san-danh-sach` | Sửa AA-07 | reuse | **không** |
| `tai-san` | Back hub | reuse | **không** |
| `asset-adjust` | peer cite only | peer | **không** overwrite |

**Sibling enqueue:** none.

## 8. Device AC (mobile HARD)

| AC | Expect |
|----|--------|
| Auth guest | Empty + Đăng nhập → `/trang-chu` · no GET |
| Offline / GET fail | error + retry · toast · **cấm** demoItems / fake 200 |
| DELETE fail | toastFail · giữ row · **cấm** fake ok |
| Soft delete only | DELETE → IsActive soft · **cấm** hard delete |
| Confirm modal | kit dialog AA-08 · **cấm** `UIAlert` / `AlertDialog` system |
| Leave dirty | **N/A** (không PUT form) |
| GPS / camera / map / biometric / push / offline-cache | **no** trên slug (Sửa peer có pin — không map engine đây) |
| Token | Bearer required · Keychain / EncryptedSharedPreferences |
| Typography | meta 13 · body/title ≥16 · dual LOOKUP parity |
| Dual frame | iOS 390×844 · Android 412×915 |
| E2E (QA sau) | Maestro only · **cấm** `yarn e2e` / `start:std` ở role PO |

## 9. Grid AC / Report AC

**N/A** — pack list native phone cards + pager · **không** DES-GRID CRUD · **không** report export.

## 10. Filter / toolbar (list pack)

| Area | P1 |
|------|-----|
| Zone C | SearchText debounce `AA-03` only · **cấm** invent Kind B `LinErpListFilterBar` |
| Export / Config | **cấm** invent |
| FAB / Create | **cấm** invent |

## 11. Handoff → Design

- packKind=`list` · formPattern=N/A · zones `AA-03`…`AA-08` · `#sc-tai-san-dieu-chinh`
- Dual prototype `ui/prototype/{ios,android}/index.html` · LOOKUP `ASSET_ADJUST_LOOKUP_STATIC`
- control-map khớp §5 · **cấm** FAB / PUT form / export / Kind B filter / hard delete
- reviewUrl = file:// dual (Design) · peerStdUrl = — (**cấm** mfeStdUrl)
- Next slash: `/agent-design-mobile` (khi tới lượt · autoApprove ON)

## 12. Handoff → SA / Dev / QA (ids)

| Role | Note |
|------|------|
| SA | **không** migration · giữ `asset/road-assets` GET+DELETE · Step 4b **N/A** |
| Dev iOS+Android | BFF live · pageSize 50 · soft DELETE · Sửa peer · **cấm** mock SSOT |
| QA | Maestro · store `qa/store/tai-san-dieu-chinh` · e2eQa queued |

## 13. Open questions

**none** — UNCLEAR none trên live `asset/road-assets` GET+DELETE · hash skip · autoApprove ON.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T15:45:00.000Z` |
| contentHash | sha256:tsdc-po-20261119a |
| sources | data_analy-compact · control-hint · real-data · action-tree · AssetAdjustPage zones AA-* |
| versionGate | ok |
| taskId | `task_78408d6a` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
