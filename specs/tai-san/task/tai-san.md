# Task pack — tai-san (Team Lead)

| Field | Value |
|-------|-------|
| feature | `tai-san` |
| title | [Mobile] Tài sản — hub (`/tai-san`) |
| packKind | `hub` |
| changeScope | `new_page` |
| lane | `mobile` |
| formPattern | N/A (hub · wallet Live + tiles · no submit · Leave dirty N/A) |
| skillVersion | `2026.11.18.1` |
| rulesVersion | `2026.11.15.2` |
| taskId | `task_eff643d8` |
| writtenAt | `2026-11-19T20:20:00.000+07:00` |
| autoApprove | ON |
| e2eQa | ON (queued → `/agent-qa*` only) |
| route_confirm | `task/route_confirm.md` · **approve** (new URL `/tai-san` · alias `/asset`) |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| stack | `native_dual` |
| prior · data_analy | **confirmed** · compact `handoff/data_analy-compact.md` · `task_75549978` |
| prior · po | **confirmed** · compact `handoff/po-compact.md` · `task_9fa7e897` |
| prior · design | **confirmed** · compact `handoff/design-compact.md` · `task_dbab16ca` · design_confirm=approve |
| prior · sa | **confirmed** · compact `handoff/sa-compact.md` · `task_8c6e3da3` · solution_confirm=approve · Step 4b **N/A** |

**Cấm:** implement code ở TL · gộp iOS+Android 1 task id · gộp sibling screens · invent `api/v1/asset-hub` / `AssetHubController` · typed CRUD/FilterBar/export/FAB trên hub · `T-BE` khi Step 4b N/A · `mfeStdUrl` · overwrite peer pack `asset-hub` · gộp `cuc-tai-san` · ERP.* · e2e / `yarn start:std` / build ở TL · GAP-MOB-ACT-06 start sibling packs.

---

## Decisions (locked)

- **changeScope=new_page** · native hub RO · cite web AssetHubPage / peer `asset-hub` · **≠** `cuc-tai-san` Activity
- Native dual · deep link `/tai-san` (alias `/asset`) · BFF 3 GET proxy 1:1 · BE `Linm.RMMS.WebService` · Step 4b **N/A**
- GAP-F-TS-01: `walletTitle` = first `road-routes/search` row · empty/fail `—`
- GAP-F-TS-02: `walletSub` = Live `asset-types` `totalCount` · **cấm** hardcode «32»
- Sibling tiles (ket-cau / danh-sach / thu-thap / ai / dieu-chinh): toast VN label đến khi sibling **pending_confirm** ship · **cấm** auto start
- `rowGis` → **nav** `ban-do` (**done**) · AH-07 CTA → `ai-hitl` toast/pending_confirm
- Offline: no write queue · hub **vẫn mở** · GPS N/A · camera N/A
- Guest: `guestGate` + Login CTA → `trang-chu` · **no GET** khi guest
- Dev: `/agent-dev-ios` + `/agent-dev-android` · QA queued riêng
- **cấm ERP.*** · **cấm mfeStdUrl** · **cấm** invent asset-hub ctrl

---

## Repo / route confirm (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | **confirm** — `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `android_repo_confirm` | **confirm** — `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `be_repo_confirm` | **confirm** — `Linm.RMMS.WebService` · **không** align BE ở TL |
| `route_confirm` | **approve** — route_a · slug `tai-san` · deep link `/tai-san` · alias `/asset` · `#sc-tai-san` · detail `task/route_confirm.md` |
| `scaffold_new` | **N/A** — repos sẵn · **không** `/mobile-app-architecture` |
| kit | **reuse** LinmTopBar / BackButton / Wallet / HubTile / ListRow / EmptyChrome / Toast per `ui/html-to-native-map.md` · `T-KIT` **n/a** |
| Step 4b / `T-BE-*` | **n/a** · TZ=`tz_na` · XCO=`xco_na` · SHARE=`n/a` · **cấm** BE align / migration / `/new-endpoint` ở TL |

### route_confirm IA (route_a)

```
(auth) Login → Tab 5
  Trang Chủ → push #sc-tai-san DES-MOB-TS   ← this pack (VN /tai-san)
    guestGate → CTA Login → trang-chu (no GET)
    btnReload → re-GET API-01..03
    tileKcht..Adjust → toast sibling (pending_confirm)
    rowGis → push ban-do (done)
    pendingCta → toast / ai-hitl pending_confirm
      ← navBack pop trang-chu
  Tab 5 shell giữ (home selected)
```

AskQuestion (autoApprove=ON · không chờ board): `ios_repo_confirm=path` · `android_repo_confirm=path` · `route_confirm=route_a` · `version_mismatch_action=recheck_new` · `2026-11-19T20:20:00.000+07:00`.

---

## Screen / zones

| id | zone | notes |
|----|------|-------|
| DES-MOB-TS | `#sc-tai-san` | hub · data-testid align design |
| AH-02…AH-04 | wallet.* | Live title/sub |
| AH-05 | tileKcht..Adjust | 5 HubTiles |
| AH-06 | rowGis | → ban-do |
| AH-07 | pending* | ẩn khi Draft count = 0 |
| guestGate | Empty+CTA | guest · no GET |
| states | default · loading · empty · error · guest | Hub scroll · tabs: none |

**Proto (path only):**  
- iOS: `specs/tai-san/ui/prototype/ios/index.html#sc-tai-san`  
- Android: `specs/tai-san/ui/prototype/android/index.html#sc-tai-san`

---

## Inventory → Dev

| id | label | controlHint | Dev notes |
|----|-------|-------------|-----------|
| pageTitle | Tài sản | Text | LOOKUP · LinmTopBar |
| navBack | Trang chủ | BackButton | → trang-chu |
| btnReload | Làm mới | IconButton | re-GET API-01..03 |
| guestGate / Login | Đăng nhập… | Empty+CTA | → trang-chu · no GET |
| walletTitle | Tuyến (first route) | Wallet | API-01 · empty/fail `—` |
| walletSub | totalCount loại | Wallet | API-02 Live · **cấm** «32» |
| tileKcht | Kết cấu hạ tầng | HubTile | toast sibling pending_confirm |
| tileList | Danh sách tài sản | HubTile | toast sibling |
| tileCollect | Thu thập | HubTile | toast sibling |
| tileAi | AI tài sản | HubTile | toast sibling |
| tileAdjust | Điều chỉnh | HubTile | toast sibling |
| rowGis | Xem bản đồ | ListRow | **nav** ban-do done |
| pendingRow / pendingCta | Draft + CTA | ListRow/Button | API-03 · ẩn khi 0 |
| toast.* | load/cand/sibling | Toast | **cấm** alert |

controlHint cite: `specs/_data-analy/tai-san-control-hint.md`

---

## Tasks

| id | role | deps | status | assign | notes |
|----|------|------|--------|--------|-------|
| T-IOS-TAI-SAN | dev-ios | TL done · route_a | **ready** | `/agent-dev-ios` | New hub · auth/guest · GET API-01..03 · wallet Live · 5 tiles toast · rowGis→ban-do · AH-07 · empty/error/reload · parity proto iOS · **cấm** invent API / CRUD / sibling start |
| T-AND-TAI-SAN | dev-android | TL done · route_a | **ready** | `/agent-dev-android` | Mirror T-IOS · parity proto Android · same AC · **cấm** invent API / CRUD / sibling start |
| T-BE-API | — | — | **n/a** | — | 3 GET live · BFF MobileApiProxy 1:1 · Step 4b N/A · **cấm** invent asset-hub |
| T-BE-MIG | — | — | **n/a** | — | entity/migration none · TZ/XCO/SHARE n/a |
| T-KIT-TAI-SAN | kit | — | **n/a** | — | kit dual map sẵn · Design `kit_missing_confirm` N/A |
| T-QA-TAI-SAN | qa | T-IOS + T-AND | pending | `/agent-qa-mobile` | e2eQa ON · sim 6.9" + emulator · Maestro · store `qa/store/tai-san` · **chỉ** QA role |

**1 action = 1 feature `tai-san`.** **Cấm** gộp sibling · **cấm** GAP-MOB-ACT-06 start packs.

### T-IOS-TAI-SAN — acceptance map

- AC-TS-01 auth: guest → guestGate + Login → trang-chu · **no GET**
- AC-TS-02 pageTitle «Tài sản» · navBack → trang-chu
- AC-TS-03 open hub (authed) → parallel GET API-01..03
- AC-TS-04 walletTitle = first road-routes row · empty/fail `—` (GAP-F-TS-01)
- AC-TS-05 walletSub = Live asset-types totalCount · **cấm** hardcode «32» (GAP-F-TS-02)
- AC-TS-06 btnReload → re-GET 3
- AC-TS-07 5 HubTiles tap → toast VN sibling (pending_confirm) · **cấm** navigate sibling chưa ship
- AC-TS-08 rowGis → push `ban-do` (`#sc-ban-do`)
- AC-TS-09 AH-07: Draft count > 0 show row+CTA · =0 ẩn · CTA → toast/ai-hitl pending
- AC-TS-10 load/cand fail → LinmToast · hub **vẫn mở** · **cấm** UIAlert
- AC-TS-11 offline: hub vẫn mở · no write queue
- AC-OUT-01 no invent asset-hub API · typed CRUD · FilterBar/export/FAB · ERP · mfeStdUrl · gộp cuc-tai-san · overwrite peer asset-hub
- App base: `{BffBase}/mobile-bff/api/v1` · path **không** lặp prefix
- DoD build: `xcodebuild` dest **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** PASS · ghi `implement/ios.md`
- `devSlash`: `/agent-dev-ios` · `/ios-new-screen` · `/dev-ios-swiftui` · `/mobile-ui-ux-analy`

### T-AND-TAI-SAN — acceptance map

- Same AC-TS-01..11 · AC-OUT-01 as iOS
- `testTag("sc-tai-san")` / contentDescription align design
- DoD: `./gradlew :app:assembleDebug` PASS · ghi `implement/android.md`
- `devSlash`: `/agent-dev-android` · `/android-new-screen` · `/dev-android-compose` · `/android-new-api-call`

---

## API / BFF

| item | value |
|------|-------|
| FormMode↔API | hub N/A · read-only GET on appear + reload |
| API-01 | `GET integration/road-routes/search?page=1&pageSize=1` → walletTitle |
| API-02 | `GET integration/asset-types?page=1&pageSize=1` → walletSub totalCount |
| API-03 | `GET ai-vision/asset-candidates?status=Draft&page=1&pageSize=20` → AH-07 |
| BFF | `mobile-bff/api/v1` · MobileApiProxy 1:1 · **cấm** invent `api/v1/asset-hub` |
| BackendRoot | `Linm.RMMS.WebService` · **cấm ERP.*** |
| Step 4b | **N/A** (endpoints live) |
| T-BE | skip |

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| peer | cite `asset-hub` · **cấm** overwrite · **≠** `cuc-tai-san` |
| Auth | Bearer + `X-Company-Id` + `X-Timezone` interceptor chung |

---

## Dev assign (agent-dev-assign)

| lane | slash | repo | artifact out | blocked by |
|------|-------|------|--------------|------------|
| iOS | `/agent-dev-ios` | `Linm.RMMS.Mobile.iOS` | `implement/ios.md` | — (TL PASS) |
| Android | `/agent-dev-android` | `Linm.RMMS.Mobile.Android` | `implement/android.md` | — (TL PASS) |
| BE | — | — | — | N/A · 3 GET live |

**DoD Dev:** hub mounts · GET Live wallet · tiles toast · rowGis→ban-do · AH-07 · guest/offline · dual empty/error/reload · no invent endpoint · siblings not started.

---

## OUT of scope (HARD)

- invent AssetHubController / `api/v1/asset-hub` · typed CRUD road-assets trên hub · FilterBar/export/FAB
- ERP.* · mfeStdUrl · overwrite peer `asset-hub` · gộp `cuc-tai-san`
- Step 4b / migration / e2e / start:std / yarn build ở TL
- auto-start siblings: ket-cau / danh-sach / thu-thap / ai / dieu-chinh / ai-hitl
- hardcode walletSub «32» · UIAlert / AlertDialog · WebView HTML prototype as ship UI
- gộp iOS+Android 1 task id

---

## Prior artifacts (compact first)

- `handoff/data_analy-compact.md` · `po-compact.md` · `design-compact.md` · `sa-compact.md`
- full (chỉ khi cần): `_data-analy/tai-san-*` · `po/requirement.md` · `ui/design.md` · `ui/html-to-native-map.md` · `be/solution-discovery.md`

## Next

1. STATUS team_lead → **confirmed** · phase → `dev` · T-IOS/T-AND **ready**
2. Queue next: `/agent-dev-ios` (then android) — **GAP-PKT-ROLE-01** không start trong task này
3. QA e2e chỉ sau Dev · `/agent-qa-mobile`

compact: `specs/tai-san/handoff/team_lead-compact.md`
