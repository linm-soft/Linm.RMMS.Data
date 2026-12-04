# Team lead — Task — hoat-dong-tai-san

| Field | Value |
|-------|-------|
| feature | `hoat-dong-tai-san` |
| title | [Mobile] Hoạt động — hub Quản lý tài sản KCHT |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `done` |
| packKind | **`hub`** |
| formPattern | **N/A** (hub · no submit · Leave dirty N/A) |
| changeScope | `new_page` (native · URL-MAP `/hoat-dong/tai-san` · api —) |
| stack | `native_dual` |
| thisAction | **Hub `#sc-hoat-dong-tai-san`** only · 6 HubTile placeholder · CTA `assetSearch` → `hoat-dong-tai-san-tra-cuu` (pending_confirm · **cấm** auto start) · **cấm** invent tile routes · **cấm** gộp list/detail / AssetHub / `TaiSan*` / overwrite `cuc-tai-san` |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · **none** trên slug |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| prior · data_analy | **confirmed** · `handoff/data_analy-compact.md` · contentHash `sha256:1ae47497f0bec42c3dc5e4eb2720e473515e3e3bbf023683ab1e0bc553fcfdec` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` |
| prior · design | **confirmed** · dual proto · `real_view_parity=v1` · `handoff/design-compact.md` · `design_confirm=approve` · contentHash `sha256:1ae47497f0bec42c3dc5e4eb2720e473515e3e3bbf023683ab1e0bc553fcfdec` |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `handoff/sa-compact.md` · `solution_confirm=approve` · `task_6dc831d5` · TZ/XCO/SHARE=`tz_na`/`xco_na`/`share_na` |
| autoApprove | **ON** |
| e2eQa | ON — queued QA · **cấm** e2e / `start:std` ở TL |
| taskId | `task_be7e6f55` |
| skillVersion | `2026.11.18.1` |
| updatedAt | `2026-11-20T08:35:00.000Z` |

**Cấm:** implement code ở TL · gộp iOS+Android 1 id · invent hub API / `api/v1/hoat-dong/tai-san/*` · invent tile product routes · `T-BE` khi Step 4b N/A · Lưu/submit · `mfeStdUrl` · ERP.* · `UIAlert` / `AlertDialog` · WebView HTML prototype · gộp `#sc-asset-hub` / `AssetHub*` / `TaiSan*` · gộp `hoat-dong-tai-san-tra-cuu` vào hub · auto-start sibling · overwrite peer `cuc-tai-san` · row Tài sản trên `#sc-hoat-dong` (`GAP-LAY-HUB-7`).

---

## Repo / route confirm (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | **confirm** — `Linm.RMMS.Mobile.iOS` exists |
| `android_repo_confirm` | **confirm** — `Linm.RMMS.Mobile.Android` exists |
| `be_repo_confirm` | **confirm** — WebService exists · **không** align BE ở TL |
| `route_confirm` | **approve** — slug `hoat-dong-tai-san` · deep link `/hoat-dong/tai-san` · screen `#sc-hoat-dong-tai-san` / `LAY-ASSET` / `PH-HUB` · `data-testid=hoat-dong-tai-san` · entry từ activity base / deep link (GAP-LAY-HUB-7: **không** row trên `hoat-dong` root) · shell-tabs = `shared_kit` · **cấm** invent tab |
| `scaffold_new` | **N/A** — repos sẵn · **không** `/mobile-app-architecture` |
| kit | **reuse** HubTile / HubCTA / BackButton / Text / LinmTopBar / LinmToast per `ui/html-to-native-map.md` · `T-KIT` **n/a** |
| Step 4b / `T-BE-*` | **n/a** — BFF none · API catalog none · **cấm** BE align / migration / `/new-endpoint` ở TL |

### route_confirm detail (route_a)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Auth · deep link `/hoat-dong/tai-san` (+ optional `?focus=`) → push `#sc-hoat-dong-tai-san` / `DES-MOB-HOAT-DONG-TAI-SAN` · back `navBack` → pop `#sc-hoat-dong` · 6 HubTile → toast LOOKUP `placeholder` · **không** push tile screen · `btnSearch` → push `hoat-dong-tai-san-tra-cuu` (**pending_confirm** · register destination stub/route only · **cấm** implement list/detail trong task hub · **cấm** auto start twin) |
| route_b | — không dùng (`mfeStdUrl` / deep-link web) |
| route_c | — không dùng (không invent tab Tài sản trên shell) |

IA: `hoat-dong (pop target) ← hub hoat-dong-tai-san → CTA tra-cuu (pending)`. Peer `cuc-tai-san` **done** — Dev **cite pattern only** · **cấm** overwrite / remount CucTaiSan. **cấm** reuse `AssetHub*` / gộp `/tai-san`.

---

## Live gap (TL audit)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#sc-hoat-dong-tai-san` | **MISSING** — không `Presentation/Features/HoatDongTaiSan/*` (có `HoatDong` · `CucTaiSan` · `TaiSan*` khác slug) | **T-IOS-HOAT-DONG-TAI-SAN** |
| Android `#sc-hoat-dong-tai-san` | **MISSING** — không `presentation/feature/hoatdongtaisan/*` (có `hoatdong` · `cuctaisan` · `taisan*`) | **T-AND-HOAT-DONG-TAI-SAN** |
| Deep link `/hoat-dong/tai-san` (hub exact) | **MISSING** — iOS router chỉ match twin `hoat-dong/tai-san/tra-cuu*` (list/detail share page) · **không** hub exact | register hub route dual · **cấm** collide tra-cuu |
| Parent `#sc-hoat-dong` | **EXISTS** · **cấm** add asset row (`GAP-LAY-HUB-7`) · entry = deep link / activity base | wire push destination trong T-IOS + T-AND **không** thêm tile trên root |
| CTA → tra-cuu | **MISSING** sibling feature (`pending_confirm`) | wire `assetSearch` nav target only · **cấm** implement list/detail · **cấm** auto start |
| `CucTaiSan*` / `AssetHub*` / `TaiSan*` | **EXISTS** khác feature/slug | **cấm** remap / gộp / overwrite |
| New BE endpoint / Schema_* | **không** | **T-BE-API** / **T-BE-MIG** = **n/a** |
| Kit hub | dual kit + map Design | Dev **cấm** raw grid · **cấm** `T-KIT-*` |

---

## Tasks

| id | layer | deps | status | title |
|----|-------|------|--------|-------|
| T-IOS-HOAT-DONG-TAI-SAN | ios | SA · route_a | pending | Hub title + 6 HubTile placeholder + CTA search + navBack · auth · focus scroll |
| T-AND-HOAT-DONG-TAI-SAN | android | SA · route_a | pending | Same field/zone dual |
| T-BE-* | be | — | **n/a** | Step 4b N/A · no new endpoint |
| T-KIT-* | kit | — | **n/a** | kit reuse |
| T-QA-HOAT-DONG-TAI-SAN | qa | T-IOS · T-AND | pending | `/agent-qa-mobile` · e2e-qa-mobile · **cấm** TL/Dev chạy |

### T-IOS-HOAT-DONG-TAI-SAN

| Field | Value |
|-------|-------|
| layer | `ios` |
| source.repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| feature path | `Presentation/Features/HoatDongTaiSan/*` (hub pack · **cấm** gộp `HoatDong` / `CucTaiSan*` / `TaiSan*` / `AssetHub*`) |
| devSlash | **`/agent-dev-ios`** |
| skills | `/dev-ios-swiftui` · `/ios-new-screen` · kit cite Design `ui/html-to-native-map.md` · `LinmTokens` |
| ssot.zones | DES-MOB-HOAT-DONG-TAI-SAN · DES-MOB-HOAT-DONG-TAI-SAN-HUB · DES-MOB-HOAT-DONG-TAI-SAN-CTA · `#sc-hoat-dong-tai-san` · `LAY-ASSET` · `PH-HUB` · `data-testid=hoat-dong-tai-san` |
| inventory | pageTitle · navBack · tileRoad · tileBridge · tileTunnel · tileCulvert · tileAtgt · tileOther · tilePending · btnSearch · focus |
| APIs | **none** (static LOOKUP + auth + nav) |
| kit reuse | HubTile / HubCTA / BackButton / Text / LinmTopBar / LinmToast · shell-tabs `shared_kit` · **cấm** task control mới |
| nav | entry auth `/hoat-dong/tai-san` · back → `hoat-dong` · tiles → toast LOOKUP `placeholder` · btnSearch → `hoat-dong-tai-san-tra-cuu` (pending) · `?focus=` scrollIntoView · **cấm** invent tile routes |
| offline | hub **vẫn mở** · static LOOKUP · **cấm** queue · **cấm** native alert |
| DoD | `xcodegen` + `xcodebuild` dest **iPhone 17 Pro Max** (+ iPad nếu family) PASS · zone parity v1 · 6 tiles placeholder · CTA tra-cuu wire · auth gate · dual copy LOOKUP ≥16 · ghi `implement/ios.md` · **cấm** WebView HTML · **cấm** e2e ở Dev |

### T-AND-HOAT-DONG-TAI-SAN

| Field | Value |
|-------|-------|
| layer | `android` |
| source.repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| feature path | `presentation/feature/hoatdongtaisan/*` |
| devSlash | **`/agent-dev-android`** |
| skills | `/dev-android-compose` · `/android-new-screen` · kit cite Design `ui/html-to-native-map.md` · `LinmTokens` |
| ssot.zones | same DES-MOB-HOAT-DONG-TAI-SAN · HUB · CTA · `#sc-hoat-dong-tai-san` · `LAY-ASSET` · `PH-HUB` |
| inventory | same pageTitle · navBack · tile* · tilePending · btnSearch · focus |
| APIs | **none** |
| kit reuse | same dual kit / shell-tabs |
| nav / offline | same deep link + auth · hub open offline · **cấm** `AlertDialog` block |
| DoD | `./gradlew :app:assembleDebug` PASS · zone parity v1 · ghi `implement/android.md` · **cấm** e2e ở Dev |

---

## API / BFF (cite SA — no delta)

| id | Method path | Owner |
|----|-------------|-------|
| — | — | **none** · BFF none · FormMode↔API hub **N/A** |

Gates: TZ=`tz_na` · XCO=`xco_na` · SHARE=`share_na`. Offline: no queue. Store: N/A signup · family 1 cấm iPad claim.

---

## AC / DoD (cite PO · Device)

1. Auth gate: guest → login `next=/hoat-dong/tai-san` · staff mở hub.
2. LOOKUP `assetTitle` ≥16 · 6 HubTile LOOKUP labels · mỗi tile tap → toast `placeholder` · **không** navigate.
3. CTA `assetSearch` → `#sc-hoat-dong-tai-san-tra-cuu` (sibling pending_confirm · wire only).
4. `navBack` → `hoat-dong` · optional `?focus=` scroll.
5. Dual proto parity v1 · `data-testid=hoat-dong-tai-san`.
6. **OUT:** invent API · invent tile routes · ERP · mfeStdUrl · gộp AssetHub / TaiSan / list / detail · overwrite cuc-tai-san · Lưu · GAP-LAY-HUB-7 row trên root.

---

## Handoff next

| Role | Slash | Artifact |
|------|-------|----------|
| Dev iOS | `/agent-dev-ios` | `implement/ios.md` |
| Dev Android | `/agent-dev-android` | `implement/android.md` |
| QA | `/agent-qa-mobile` | `qa/scenarios.md` · CAPTURE · e2e-qa-mobile |
| Review | `/agent-review-mobile` | `review/findings.md` |

compact: `handoff/team_lead-compact.md`

## Full paths

- requirement: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/po/requirement.md`
- design: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/ui/design.md`
- html-to-native: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/ui/html-to-native-map.md`
- solution: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/be/solution-discovery.md`
- STATUS: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/STATUS.md`
