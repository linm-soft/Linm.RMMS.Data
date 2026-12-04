# PO — Requirement — tai-san-thu-thap (mobile · Thêm tài sản thủ công)

| Field | Value |
|-------|-------|
| feature | `tai-san-thu-thap` |
| title | [Mobile] Thêm tài sản thủ công |
| this role | `po` · `/agent-po-mobile` |
| changeScope | `new_page` |
| packKind | **`sheet`** (PO confirm · data-analy đề xuất · BY-URL `/tai-san/thu-thap`) |
| formPattern | **create** (Pattern B · CTA luôn bật trừ `saving` · GPS deny báo lúc submit) |
| stack | `native_dual` |
| thisAction | **Sheet create form** `#sc-tai-san-thu-thap` · zones `AC-02`…`AC-10` · auth + catalogs + SearchInput route + GPS RO + photos local + POST create · Source=`manual` · leave dirty · **cấm** invent CollectController / Excel / media POST · **cấm** gộp AI/adjust/list |
| status | `confirmed` (autoApprove=ON) |
| requestSource | run packet `task_b3f27fac` · `/agent-qldb-workflow-mobile` · roleOnly=`po` · `/agent-po-mobile` |
| autoApprove | **ON** — Design/SA tự confirm **khi tới lượt** · turn này **không** chain |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/tai-san-thu-thap` · **cấm** `yarn e2e-qa` / `yarn start:std` / `mfeStdUrl` / test thủ công thay runtime |
| prior | data-analy **confirmed** · `specs/_data-analy/tai-san-thu-thap-control-hint.md` · `tai-san-thu-thap-bff-endpoints.md` · `tai-san-thu-thap-action-tree.md` · `tai-san-thu-thap-real-data.md` · handoff `data_analy-compact.md` · contentHash `sha256:tstt-ch-20261119a` + `sha256:tstt-rd-20261119a` · **hash skip** — **cấm** re-scan demo HTML / crawl CTX (`GAP-PO-DEMO-RESCAN-01`) · SSOT = `_data-analy/tai-san-thu-thap-*` (**không** `specs/tai-san-thu-thap/_data-analy/`) |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| updatedAt | `2026-11-20T03:05:00.000Z` |
| taskId | `task_b3f27fac` |

**Cấm:** invent API ngoài `asset/road-assets` + Integration catalogs · invent `CollectController` / media POST P1 · ERP.* · `mfeStdUrl` · ship form từ `demoItems` · watermark · gõ tay Lat/Lng · Excel/export · Kind B FilterBar · Grid/Report AC · gộp AI/adjust/list · `UIAlert` / `AlertDialog` / `window.alert` · fake toast 200 khi POST fail · start sibling `pending_confirm` (`GAP-MOB-ACT-06`) · enqueue submit/GPS/photos/Excel (`GAP-MOB-ACT-07`) · re-scan demo (`GAP-PO-DEMO-RESCAN-01`) · overwrite peer `asset-collect`.

## 1. Goal

Màn **Thêm tài sản thủ công** native dual (iOS SwiftUI + Android Compose): form sheet Pattern B — tên · loại · SearchInput tuyến · Km từ/đến · tình trạng · GPS RO · ảnh local · CTA **Lưu** → POST create · toast `Đã tạo {code}` · nav hub replace. Persona: tuần đường · hiện trường. App **chỉ** `{BffBase}/mobile-bff/api/v1/…`. **Cấm** ERP.* · invent controller · WebView HTML · `mfeStdUrl`.

**1 action = 1 feature.** Slug `tai-san-thu-thap` = `#sc-tai-san-thu-thap` sheet create only. Catalogs / route search / GPS / photos local / Pattern B / POST / leave = **cùng slug** — **không** enqueue (`GAP-MOB-ACT-07`). Success/cancel back = **reuse** hub `tai-san` — **không** start (`GAP-MOB-ACT-06`). Peer P1 `asset-collect` = cite chrome/behavior only · **không** overwrite.

Entry: hub `tai-san` tile **Thêm thủ công** / collect → push `#sc-tai-san-thu-thap`. Route web SSOT `/tai-san/thu-thap` · alias `/asset/collect`.

## 2. changeScope `new_page`

Pack **sheet mới** theo data-analy (`changeScope=new_page` · BY-URL `/tai-san/thu-thap` · web `AssetCollectPage`). Native chưa ship production khớp SSOT. Demo HTML pack = **N/A** (STATUS) — Design tạo dual prototype từ zones `AC-*` + LOOKUP `ASSET_COLLECT_LOOKUP_STATIC` · **không** re-scan demo crawl (`GAP-PO-DEMO-RESCAN-01`).

**Delta vs peer `asset-collect` (cite · không overwrite):** BY-URL sheet dùng Pattern B (CTA luôn bật trừ saving · GPS deny **lúc submit**) · SearchInput route + Km tách · photos **required UI ≥1** · CTA label **Lưu** · toast **Đã tạo {code}**.

## 3. DoD (đo được)

1. Dual native push `#sc-tai-san-thu-thap`: TopBar title **Thêm tài sản thủ công** · back → hub `tai-san` · zones `AC-02`…`AC-10` · guest/loading/errBanner/leave · Frame proto iOS 390×844 · Android 412×915 · copy VN LOOKUP parity · **cấm** lệch field bind (`GAP-MOB-ALIGN-01`).
2. Guest: EmptyChrome «Đăng nhập để thêm tài sản.» + CTA **Đăng nhập** → `/trang-chu` · **không** GET/POST.
3. Appear signed-in: parallel GET `asset/road-assets/init-data` + GET `integration/asset-types` · start GPS · optional GET `patrol/sessions` prefill · **cấm** `demoItems` SSOT.
4. **Pattern B** (`GAP-MOB-TSTT-VAL-01`): CTA **Lưu** luôn bật trừ `saving` · first submit set `validationAttempted` → BannerDanger `string[]` + inline · scroll first error · **không** khóa CTA trước vì thiếu field/GPS.
5. Name `AC-02` TextInput * → POST `Name`.
6. Type `AC-03` Select * ← GET asset-types → POST `Type` (code) · empty select OK · **cấm** hardcode loại demo SSOT.
7. Route `AC-04` **SearchInput** * ← GET `integration/road-routes/search` · **không** seed · 0 match → display `--` · invalid on submit (`GAP-MOB-TSTT-ROUTE-01`).
8. Km từ `AC-05` * → `KmFrom` · Km đến optional → `KmTo`.
9. Status `AC-06` Select * ← init-data · default `tot` · fallback `STATUS_FALLBACK` OK.
10. GPS `AC-07` Text RO * Lat/Lng · retry · deny → báo **lúc submit** (`error.gpsRequired` / gpsDeny) · **cấm** fake · **cấm** gõ tay (`GAP-MOB-TSTT-GPS-01`).
11. Photos `AC-08` PhotoRow * (UI ≥1) · local only P1 · media POST **MISSING** · **cấm** invent upload path (`GAP-MOB-ASSET-COLLECT-MEDIA-01` / `GAP-MOB-TSTT-MEDIA-01`).
12. Submit `AC-09` **Lưu** → POST `asset/road-assets` · `Source=manual` · busy disable CTA · 200 → toast `Đã tạo {code}` · navigate hub **replace** · fail → toast `Không tạo tài sản. Thử lại.` · giữ form · **cấm** fake ok (`GAP-MOB-TSTT-POST-01`).
13. Cancel `AC-10` / Back dirty → leave modal «Huỷ thay đổi?» · stay / go hub · clean back pop hub.
14. Catalogs fail: LOOKUP `error.loadLookups` + retry · status fallback ok · **cấm** fake success.
15. Kit reuse: `LinmTopBar` · `LinmTextField` · `LinmSelect` · SearchInput phone · PhotoRow/Camera · `LinmPrimaryButton` · Secondary · `LinmToast` · BannerDanger · leave Modal · EmptyChrome. Thiếu kit → `kit_missing_confirm` — **cấm** `kit_skip` (`GAP-MOB-ACT-05`).
16. Typography: label **13** · field/value **≥16**.
17. App chỉ `{BffPrefix}` · Bearer Keychain / Encrypted · **cấm** biết RMMS `:5101`.
18. Dev (role sau): iOS `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** PASS · Android `assembleDebug` PASS · Mobile.Bff `dotnet build` PASS — **cấm** `yarn start:std`.
19. QA (role sau): Maestro slug `tai-san-thu-thap` only · login → hub → tile collect → fill → Pattern B → POST · store PNG `qa/store/tai-san-thu-thap` · **cấm** `yarn e2e-qa` web.
20. BE align: **không** endpoint mới — reuse POST + catalogs qua `RoadAssetsMobileController` + Integration. Step 4b **N/A** create · media = GAP SA later — **cấm** PO migration. **Cấm** invent CollectController · Excel (`GAP-MOB-TSTT-TOOL-01`).

## 4. CTX / DEM / DI inventory

| ID | Path | Loại |
|----|------|------|
| CTX-01 | `docs/context/features/tai-san-thu-thap.md` | sheet create · peer cite `asset-collect.md` · `web-rmms-asset-collect.md` (**không** overwrite) |
| CTX-02 | `docs/context/features/tai-san.md` | parent hub entry tile collect |
| DEM | **N/A** (STATUS) · web zones `AC-02`…`AC-10` SSOT `AssetCollectPage.tsx` | Design tạo dual pack proto |
| DEM-pack | `specs/tai-san-thu-thap/ui/prototype/{ios,android}/index.html` | Design next · `#sc-tai-san-thu-thap` |
| DI-01 | — | **no Excel** |
| DA-01 | `specs/_data-analy/tai-san-thu-thap-control-hint.md` | controlHint · hash skip |
| DA-02 | `specs/_data-analy/tai-san-thu-thap-bff-endpoints.md` | BFF POST + catalogs |
| DA-03 | `specs/_data-analy/tai-san-thu-thap-action-tree.md` | 1 sheet · none enqueue |
| DA-04 | `specs/_data-analy/tai-san-thu-thap-real-data.md` | §A+§B bind · map none · create-once |
| HC-01 | `specs/tai-san-thu-thap/handoff/data_analy-compact.md` | prior compact |
| WEB | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsAssetCollect/AssetCollectPage.tsx` | web SSOT zones |
| BY-URL | `specs/_web-mobile-to-native/BY-URL.md` · `/tai-san/thu-thap` | SSOT URL |
| IOS | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` | native |
| AND | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` | native |
| BFF | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` | `RoadAssetsMobileController` |
| BE | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` | DOMAIN-MAP Asset · **cấm ERP.*** |
| KIT | `Linm.Mobile.Kit.iOS` + `Linm.Mobile.Kit.Android` | TopBar / TextField / Select / Primary / Toast / PhotoRow |

**Cấm** cite `mfeStdUrl`. **Cấm** re-scan demo — inventory từ DA-* + compact (hash skip).

## 5. controlHint (PO chốt — Design map kit · SA map API)

Nguồn DA-01 + real-data §A+§B (**cấm** re-scan HTML). UNCLEAR = **none**.

| Field / zone | VN | controlHint | Required | Kit | Notes |
|--------------|----|-------------|----------|-----|-------|
| pageTitle | Thêm tài sản thủ công | Text | * | `LinmTopBar` | LOOKUP `title` |
| navBack | Quay lại | BackButton | * | `LinmTopBar` | → hub `tai-san` · dirty→leave |
| guestGate | Đăng nhập để thêm tài sản. | EmptyChrome | * | empty | `acGuestGate` · no GET |
| guestLogin | Đăng nhập | PrimaryButton | * | CTA | → `/trang-chu` |
| loading | Đang tải… | Progress | | chrome | LOOKUP `loading` |
| errBanner | lỗi bắt buộc | BannerDanger `string[]` | | alert | sau `validationAttempted` · Pattern B |
| name `AC-02` | Tên tài sản | TextInput | * | `LinmTextField` | → `Name` · label 13 / field ≥16 |
| type `AC-03` | Loại tài sản | Select | * | `LinmSelect` | GET asset-types → `Type` |
| route `AC-04` | Tuyến đường | **SearchInput** | * | phone search | road-routes/search · **không** seed |
| kmFrom `AC-05` | Km từ | TextInput | * | `LinmTextField` | → `KmFrom` |
| kmTo `AC-05` | Km đến | TextInput | | `LinmTextField` | optional `KmTo` |
| status `AC-06` | Tình trạng | Select | * | `LinmSelect` | init-data · default `tot` |
| gps `AC-07` | Vị trí định vị | Text RO | * | readonly field | Lat/Lng · retry · **cấm** gõ tay |
| photos `AC-08` | Ảnh (thiết bị) | PhotoRow | * (UI ≥1) | camera | local · media GAP |
| btnSubmit `AC-09` | Lưu | PrimaryButton | * | `LinmPrimaryButton` | always on · only `saving` disable · POST |
| btnCancel `AC-10` | Hủy | SecondaryButton | | secondary | → hub · dirty leave |
| leave | Huỷ thay đổi? | Modal | * | DES-LEAVE | stay / go hub |
| toastOk | Đã tạo {code} | Toast | * | `LinmToast` | after POST 200 |
| toastFail | Không tạo tài sản. Thử lại. | Toast | * | `LinmToast` | after POST fail · **cấm** fake ok |

**tabs:** none (`GAP-TAB-01`) — 1 surface sheet form.

## 6. BFF (PO chốt path — **cấm** invent)

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix. Khớp DA-02 + real-data §B.

| Action / zone | Method | Path | In slug? |
|---------------|--------|------|----------|
| Init statuses | GET | `asset/road-assets/init-data` | **yes** — `AC-06` |
| Catalog loại | GET | `integration/asset-types` | **yes** — `AC-03` |
| Search tuyến | GET | `integration/road-routes/search` | **yes** — `AC-04` |
| Prefill ca (opt) | GET | `patrol/sessions` | optional · ignore fail |
| Create | POST | `asset/road-assets` | **yes** — `AC-09` · `Source=manual` |
| GPS / camera | — | — | device · **không** API |
| Media upload | — | — | **OUT P1** · GAP MEDIA · **cấm invent** |
| Back / leave / toast | — | — | local UI |

**Cấm** invent `CollectController` · `GET/POST asset-collect` · Finance `api/v1/assets` · Excel export · app `:5101`.

### Create body map (P1) — `CreateRoadAssetRequest`

| UI | → Wire | Required |
|----|--------|----------|
| name `AC-02` | `Name` | yes |
| type `AC-03` | `Type` (code) | yes |
| route `AC-04` | `Route` | yes |
| kmFrom `AC-05` | `KmFrom` | yes |
| kmTo `AC-05` | `KmTo` | no |
| status `AC-06` | `Status` | yes |
| gps `AC-07` | `Lat` · `Lng` | yes UI (deny on submit) |
| (const) | `Source` = `manual` | yes |
| photos `AC-08` | — | UI ≥1 · **OUT** body P1 |

Response toast: code từ response → `Đã tạo {code}` · nav hub replace.

## 7. Open questions — PO chốt (autoApprove=ON)

| ID | Question | Decision (PO) |
|----|----------|----------------|
| packKind | sheet vs peer screen | **Chốt packKind=`sheet`** (BY-URL + STATUS + data-analy). Peer `asset-collect` = cite only · **không** overwrite. |
| Pattern B | CTA disable early? | **CTA luôn bật** trừ `saving` · validate + GPS deny **lúc submit** · banner `string[]` + inline. |
| GAP-MOB-TSTT-GPS-01 | GPS deny | Báo lúc submit · **cấm** fake / gõ tay · **không** khóa CTA trước. |
| GAP-MOB-TSTT-ROUTE-01 | Route UI | SearchInput + live search · no seed · 0 match → `--`. |
| GAP-MOB-ASSET-COLLECT-MEDIA-01 | Media upload? | **P1 local PhotoRow only** · UI require ≥1 · **không** invent path · SA later. |
| GAP-MOB-TSTT-TOOL-01 | Excel? | **N/A** · **cấm** invent export. |
| Sibling enqueue | POST / GPS / photos / Excel / patrol | **none** — cùng slug / reuse hub (`GAP-MOB-ACT-06/07`). |
| Step 4b | Create / media | Create **N/A** (reuse DONE) · media **Pending SA** — **cấm** PO migration. |
| UNCLEAR fields | — | **none** — hash skip · **cấm** re-crawl CTX/demo (`GAP-PO-DEMO-RESCAN-01`). |

## 8. Screens (REQUIRED)

| Surface | Demo | Pattern | FormMode | Actions **this** `{feature}` | `devSlash` |
|---------|------|---------|----------|------------------------------|------------|
| Thêm tài sản thủ công | `#sc-tai-san-thu-thap` · zones `AC-02`…`AC-10` · iOS + Android · DEM **N/A** | **Sheet** (packKind sheet · **không** Modal pack · **không** list) | create (Pattern B) | GET init + types · SearchInput routes · GPS · photos local · Pattern B validate · POST create · toast · leave · back hub | `/agent-dev-ios` + `/agent-dev-android` |

**Không** trên pack này: AI detect · adjust list · asset list/detail · Excel · invent media upload · watermark · typed CRUD list.

Reuse only: hub `tai-san` (entry + success/cancel) · peer cite `asset-collect` · kit map · DES-LEAVE.

Frame: iOS 390×844 · Android 412×915 · safe area · content không đè notch / home indicator / `LinmTabBar`.

## 9. Device AC (REQUIRED)

| ID | Behavior | AC |
|----|----------|-----|
| AC-D-01 | Offline | Màn mở · POST fail → toast lỗi · **cấm** fake 200 / fake code |
| AC-D-02 | GPS deny | Báo **lúc submit** · Pattern B · **cấm** fake lat/lng · **cấm** gõ tay · CTA vẫn bật trước submit |
| AC-D-03 | Leave dirty | Back/Hủy với field đã nhập → leave modal in-app · **cấm** native alert |
| AC-D-04 | Native alert | **Cấm** `UIAlert` / `AlertDialog` / `window.alert`. Toast / Banner / Modal kit |
| AC-D-05 | Keyboard | name/km fields · keyboard không đè CTA **Lưu** |
| AC-D-06 | Safe area | TopBar + scroll form + CTA không đè notch / home indicator |
| AC-D-07 | Biometric | **N/A** |
| AC-D-08 | Signal | **N/A** chrome · **cấm** «Có mạng» · **cấm** tap-cycle |
| AC-D-09 | Token | Bearer Keychain / Encrypted · app chỉ `{BffPrefix}` |
| AC-D-10 | Tab / swipe | `tabs: none` · shell tab giữ · **cấm** invent segment |
| AC-D-11 | Camera | Permission deny → toast/in-app · **không** crash · local only · **cấm** invent upload |
| AC-D-12 | Push | **N/A** |
| AC-F-01 | Appear | Guest gate **hoặc** GET catalogs + start GPS · optional session prefill |
| AC-F-02 | Empty catalog / route 0 | Empty select / `--` · Pattern B on submit · **cấm** seed demo SSOT |
| AC-F-03 | Pattern B | First submit → banner + inline · CTA only disable when `saving` |
| AC-F-04 | Submit ok | POST · toast `Đã tạo {code}` · hub replace · Source=`manual` |
| AC-F-05 | Submit fail | Toast fail · giữ form · **cấm** invent code |
| AC-F-06 | Dual parity | iOS + Android **cùng** AC-* fields · chrome HIG/Material OK · **cấm** lệch bind (`GAP-MOB-ALIGN-01`) |
| AC-F-07 | Entry | Hub tile collect → push owner · **cấm** toast-only sau ship |
| AC-F-08 | Photos | Local ≥1 UI · **không** POST media P1 |
| AC-F-09 | Excel / FilterBar | **N/A** · **cấm** invent |

Typography: label **13** · field value **≥16**.

## 10. Leave / alert (REQUIRED)

| Case | UI |
|------|-----|
| Back / Hủy dirty | Modal «Huỷ thay đổi?» · stay / go hub |
| Back clean | pop → `tai-san` |
| Guest | Empty + Đăng nhập → `/trang-chu` |
| Validate fail | BannerDanger `string[]` + inline · **cấm** system alert |
| GPS deny on submit | error string trong Pattern B · **cấm** system alert |
| POST fail | `LinmToast` fail · **cấm** fake ok |
| POST ok | `LinmToast` `Đã tạo {code}` · hub replace |

## 11. Action tree (REQUIRED · 1 action = 1 feature)

```
tai-san
└── tai-san-thu-thap                 ← hub tile collect · owner · this turn
    ├── (auth gate / login home)     ← cùng slug · **cấm** enqueue
    ├── (catalogs / route search)    ← cùng slug · **cấm** enqueue
    ├── (GPS / photos local)         ← cùng slug · media GAP · **cấm** enqueue
    ├── (Pattern B + POST create)    ← cùng slug · **cấm** enqueue
    ├── (leave modal)                ← chrome · **cấm** enqueue
    └── tai-san                      ← success/cancel · reuse · **không** start
```

| feature | share | enqueue |
|---------|-------|---------|
| `tai-san-thu-thap` | unique owner sheet | **this turn** |
| `tai-san` | reuse hub | **không** start |
| peer `asset-collect` | cite only | **không** overwrite |
| media / Excel / AI / adjust / list | — | **không** enqueue |

## 12. Handoff → Design

- Write dual prototype `ui/prototype/{ios,android}/index.html` · `#sc-tai-san-thu-thap` · zones `AC-*` · Pattern B · SearchInput route · GPS RO · PhotoRow · leave.
- Kit map §5 · **cấm** invent Excel/FilterBar/FAB.
- reviewUrl file:// sau Design · peerStdUrl= — (**cấm** mfeStdUrl).
- Next slash: `/agent-design-mobile` (pending đến lượt).

## 13. Handoff → SA / Dev / QA (ids only)

- SA: giữ path `asset/road-assets` + Integration · **không** migration create · media GAP optional later · **cấm** CollectController.
- Dev: dual implement · BFF live · Pattern B · GPS · local photos · POST · **cấm** mock SSOT.
- QA: Maestro slug only · e2e-qa-mobile · store `qa/store/tai-san-thu-thap`.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-20T03:05:00.000Z` |
| contentHash | sha256:tstt-po-20261120a |
| sources | data_analy-compact · control-hint · real-data · action-tree · AssetCollectPage zones AC-* |
| versionGate | ok |
| taskId | `task_b3f27fac` |
| status | confirmed |
| changeScope | new_page |
| packKind | sheet |
| formPattern | create (Pattern B) |
| autoApprove | ON |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
