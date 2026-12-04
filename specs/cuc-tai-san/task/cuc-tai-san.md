# Team lead — Task — cuc-tai-san

| Field | Value |
|-------|-------|
| feature | `cuc-tai-san` |
| title | [Mobile] Cục — hub Quản lý tài sản KCHT |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `done` |
| packKind | **`hub`** |
| formPattern | **N/A** (hub · no submit · Leave dirty N/A) |
| changeScope | `new_page` (native · URL-MAP `/cuc/tai-san` · api —) |
| stack | `native_dual` |
| thisAction | **Hub `#sc-cuc-tai-san`** only · 6 HubTile placeholder · CTA `assetSearch` → `cuc-tai-san-tra-cuu` (done) · **cấm** invent tile routes · **cấm** gộp list/detail (`GAP-MOB-ACT-01/02`) |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · **none** trên slug |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| prior · data_analy | **confirmed** · `handoff/data_analy-compact.md` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` |
| prior · design | **confirmed** · dual proto · `real_view_parity=v1` · `handoff/design-compact.md` · `design_confirm=approve` · contentHash `sha256:e93c26e19ebb542308071a73262c85284bfaa2b5fb92bfc8cb4ba9b1a10e2522` |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `handoff/sa-compact.md` · `solution_confirm=approve` · `task_4ff8cb7c` |
| autoApprove | **ON** |
| e2eQa | ON — queued QA · **cấm** e2e / `start:std` ở TL |
| taskId | `task_8939e6ae` |
| skillVersion | `2026.11.18.1` |
| updatedAt | `2026-11-19T02:00:00.000Z` |

**Cấm:** implement code ở TL · gộp iOS+Android 1 id · invent hub API / `api/v1/cuc/tai-san/*` · invent tile product routes · `T-BE` khi Step 4b N/A · Lưu/submit · `mfeStdUrl` · ERP.* · `UIAlert` / `AlertDialog` · WebView HTML prototype · gộp `#sc-asset-hub` / `AssetHub*` · gộp `cuc-tai-san-tra-cuu` vào hub · auto-start twin `hoat-dong-tai-san` (`GAP-MOB-ACT-06`).

---

## Repo / route confirm (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | **confirm** — `Linm.RMMS.Mobile.iOS` exists |
| `android_repo_confirm` | **confirm** — `Linm.RMMS.Mobile.Android` exists |
| `be_repo_confirm` | **confirm** — WebService exists · **không** align BE ở TL |
| `route_confirm` | **approve** — slug `cuc-tai-san` · deep link `/cuc/tai-san` · screen `#sc-cuc-tai-san` / `LAY-ASSET` / `PH-HUB` · `data-testid=cuc-tai-san` · entry từ `cuc-dbvn` (useActivityBase) · shell-tabs = `shared_kit` · **cấm** invent tab |
| `scaffold_new` | **N/A** — repos sẵn · **không** `/mobile-app-architecture` |
| kit | **reuse** HubTile / HubCTA / BackButton / Text / LinmTopBar / LinmToast per `ui/html-to-native-map.md` · `T-KIT` **n/a** |
| Step 4b / `T-BE-*` | **n/a** — BFF none · API catalog none · **cấm** BE align / migration / `/new-endpoint` ở TL |

### route_confirm detail (route_a)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Auth · từ `#sc-cuc-dbvn` / activity base → push `#sc-cuc-tai-san` / `DES-MOB-CUC-TAI-SAN` · deep link `/cuc/tai-san` (+ optional `?focus=`) · back `navBack` → pop `cuc-dbvn` (twin `/hoat-dong` khi ship) · 6 HubTile → toast LOOKUP `placeholder` · **không** push tile screen · `btnSearch` → push `cuc-tai-san-tra-cuu` (done) |
| route_b | — không dùng (`mfeStdUrl` / deep-link web) |
| route_c | — không dùng (không invent tab Tài sản) |

IA: `cuc-dbvn → push cuc-tai-san → CTA tra-cuu | pop cuc-dbvn`. Sibling list `cuc-tai-san-tra-cuu` **đã ship** — Dev **wire CTA + register hub route** · **cấm** reimplement list/detail · **cấm** reuse `AssetHub*` (khác slug / khác UX).

---

## Live gap (TL audit)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#sc-cuc-tai-san` | **MISSING** — không `Presentation/Features/CucTaiSan/*` (chỉ `CucTaiSanTraCuu*`) | **T-IOS-CUC-TAI-SAN** |
| Android `#sc-cuc-tai-san` | **MISSING** — không `presentation/feature/cuctaisan/*` (chỉ `cuctaisantracuu*`) | **T-AND-CUC-TAI-SAN** |
| Deep link `/cuc/tai-san` (hub exact) | **MISSING** — router chỉ match `/cuc/tai-san/tra-cuu*` | register hub route dual · **cấm** collide tra-cuu |
| Parent → hub | **DELTA** — entry từ cuc-dbvn / activity base chưa wire destination hub | wire push trong T-IOS + T-AND |
| CTA → tra-cuu | **EXISTS** list/detail dual | wire `assetSearch` only · **cấm** rewrite list |
| `AssetHub*` | **EXISTS** khác feature | **cấm** remap / gộp |
| New BE endpoint / Schema_* | **không** | **T-BE-API** / **T-BE-MIG** = **n/a** |
| Kit hub | dual kit + map Design | Dev **cấm** raw grid · **cấm** `T-KIT-*` |
| Twin `hoat-dong-tai-san` | `pending_confirm` | **cấm** auto start |

---

## Tasks

| id | layer | deps | status | title |
|----|-------|------|--------|-------|
| T-IOS-CUC-TAI-SAN | ios | SA · route_a | pending | Hub title + 6 HubTile placeholder + CTA search + navBack · auth · focus scroll |
| T-AND-CUC-TAI-SAN | android | SA · route_a | pending | Same field/zone dual |
| T-BE-* | be | — | **n/a** | Step 4b N/A · no new endpoint |
| T-KIT-* | kit | — | **n/a** | kit reuse |
| T-QA-CUC-TAI-SAN | qa | T-IOS · T-AND | pending | `/agent-qa-mobile` · e2e-qa-mobile · **cấm** TL/Dev chạy |

### T-IOS-CUC-TAI-SAN

| Field | Value |
|-------|-------|
| layer | `ios` |
| source.repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| feature path | `Presentation/Features/CucTaiSan/*` (hub pack · **cấm** gộp `CucTaiSanTraCuu` / `AssetHub`) |
| devSlash | **`/agent-dev-ios`** |
| skills | `/dev-ios-swiftui` · `/ios-new-screen` · kit cite Design `ui/html-to-native-map.md` · `LinmTokens` |
| ssot.zones | DES-MOB-CUC-TAI-SAN · DES-MOB-CUC-TAI-SAN-HUB · DES-MOB-CUC-TAI-SAN-CTA · `#sc-cuc-tai-san` · `LAY-ASSET` · `PH-HUB` · `data-testid=cuc-tai-san` |
| inventory | pageTitle · navBack · tileRoad · tileBridge · tileTunnel · tileCulvert · tileAtgt · tileOther · tilePending · btnSearch · focus |
| APIs | **none** (static LOOKUP + auth + nav) |
| kit reuse | HubTile / HubCTA / BackButton / Text / LinmTopBar / LinmToast · shell-tabs `shared_kit` · **cấm** task control mới |
| nav | entry auth `/cuc/tai-san` · back → `cuc-dbvn` · tiles → toast LOOKUP `placeholder` · btnSearch → `cuc-tai-san-tra-cuu` · `?focus=` scrollIntoView · **cấm** invent tile routes |
| offline | hub **vẫn mở** · static LOOKUP · **cấm** queue · **cấm** native alert |
| DoD | `xcodegen` + `xcodebuild` dest **iPhone 17 Pro Max** (+ iPad nếu family) PASS · zone parity v1 · 6 tiles placeholder · CTA tra-cuu · auth gate · dual copy LOOKUP ≥16 · ghi `implement/ios.md` · **cấm** WebView HTML · **cấm** e2e ở Dev |

### T-AND-CUC-TAI-SAN

| Field | Value |
|-------|-------|
| layer | `android` |
| source.repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| feature path | `presentation/feature/cuctaisan/*` |
| devSlash | **`/agent-dev-android`** |
| skills | `/dev-android-compose` · `/android-new-screen` · kit cite Design `ui/html-to-native-map.md` · `LinmTokens` |
| ssot.zones | same DES-MOB-CUC-TAI-SAN · HUB · CTA · `#sc-cuc-tai-san` · `LAY-ASSET` · `PH-HUB` |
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

1. Auth gate: guest → login `next=/cuc/tai-san` · staff mở hub.
2. LOOKUP `assetTitle` ≥16 · 6 HubTile LOOKUP labels · mỗi tile tap → toast `placeholder` · **không** navigate.
3. CTA `assetSearch` → `#sc-cuc-tai-san-tra-cuu` (sibling done).
4. `navBack` → `cuc-dbvn` · optional `?focus=` scroll.
5. Dual proto parity v1 · `data-testid=cuc-tai-san`.
6. **OUT:** invent API · invent tile routes · ERP · mfeStdUrl · gộp AssetHub / list / detail · Lưu.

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

- requirement: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/po/requirement.md`
- design: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/ui/design.md`
- html-to-native: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/ui/html-to-native-map.md`
- solution: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/be/solution-discovery.md`
- STATUS: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/STATUS.md`
