# Team lead — Task — cuc-nghiem-thu

| Field | Value |
|-------|-------|
| feature | `cuc-nghiem-thu` |
| title | [Mobile] Cục — hub Nghiệm thu, thanh toán |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `done` |
| packKind | **`hub`** |
| formPattern | **N/A** (hub · no submit · Leave dirty N/A) |
| changeScope | `new_page` (native · URL-MAP `/cuc/nghiem-thu` · api —) |
| stack | `native_dual` |
| thisAction | **Hub `#sc-cuc-nghiem-thu`** only · tileAccept live → `cuc-nghiem-thu-danh-sach` · tilePay placeholder no `to` · **cấm** invent pay/PhPay · **cấm** gộp list/detail (`GAP-MOB-ACT-01/02`) |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · **none** trên slug |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| prior · data_analy | **confirmed** · `handoff/data_analy-compact.md` · `task_20123560` · analyHash `sha256:cf58eec69e5db1be01f0231659dc60d980bcda26552cb08edb374420aa767589` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_3dc8614c` · AC-HUB-01..08 · AC-OUT-01 |
| prior · design | **confirmed** · dual proto · `real_view_parity=v1` · `handoff/design-compact.md` · `design_confirm=approve` · contentHash `sha256:a7c3e91f2b84d6e05f1a9c8b7d4e6f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e` · `task_57698ec6` |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `handoff/sa-compact.md` · `solution_confirm=approve` · `task_45419e8c` |
| autoApprove | **ON** |
| e2eQa | ON — queued QA · **cấm** e2e / `start:std` ở TL |
| taskId | `task_70e293ec` |
| skillVersion | `2026.11.18.1` |
| updatedAt | `2026-11-19T05:09:00.000Z` |

**Cấm:** implement code ở TL · gộp iOS+Android 1 id · invent hub API / PhPay / `to` pay · `T-BE` khi Step 4b N/A · Lưu/submit · `mfeStdUrl` · ERP.* · `UIAlert` / `AlertDialog` · WebView HTML prototype · gộp `NghiemThu*` (patrol) · gộp `CucNghiemThuDanhSach*` vào hub · auto-start twin `hoat-dong-nghiem-thu` (`GAP-MOB-ACT-06`).

---

## Repo / route confirm (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | **confirm** — `Linm.RMMS.Mobile.iOS` exists |
| `android_repo_confirm` | **confirm** — `Linm.RMMS.Mobile.Android` exists |
| `be_repo_confirm` | **confirm** — WebService exists · **không** align BE ở TL |
| `route_confirm` | **approve** — slug `cuc-nghiem-thu` · deep link `/cuc/nghiem-thu` · screen `#sc-cuc-nghiem-thu` / `LAY-NT` / `PH-HUB` · `data-testid=cuc-nghiem-thu` · entry từ `cuc-dbvn` (useActivityBase) · shell-tabs = `shared_kit` · **cấm** invent tab |
| `scaffold_new` | **N/A** — repos sẵn · **không** `/mobile-app-architecture` |
| kit | **reuse** HubTile / BackButton / Text / LinmTopBar per `ui/html-to-native-map.md` · `T-KIT` **n/a** |
| Step 4b / `T-BE-*` | **n/a** — BFF none · API catalog none · **cấm** BE align / migration / `/new-endpoint` ở TL |

### route_confirm detail (route_a)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Auth · từ `#sc-cuc-dbvn` / activity base → push `#sc-cuc-nghiem-thu` / `DES-MOB-CUC-NGHIEM-THU` · deep link `/cuc/nghiem-thu` (+ optional `?focus=acceptPay\|pay`) · back `navBack` → pop `cuc-dbvn` (twin `/hoat-dong` khi ship) · tileAccept → push `cuc-nghiem-thu-danh-sach` (done) · tilePay placeholder **no nav** |
| route_b | — không dùng (`mfeStdUrl` / deep-link web) |
| route_c | — không dùng (không invent tab) |

IA: `cuc-dbvn → push cuc-nghiem-thu → tileAccept danh-sach | pop cuc-dbvn`. Sibling list/detail **đã ship** — Dev **wire hub route + CTA** · **cấm** reimplement list/detail · **cấm** remap `NghiemThu*` (khác slug).

AskQuestion: `route_confirm=route_a` · `ios_repo_confirm` · `android_repo_confirm` · `kit_skip=yes` · `T-BE=n/a` · `2026-11-19T05:09:00.000Z`.

---

## Live gap (TL audit)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#sc-cuc-nghiem-thu` | **MISSING** — không `Presentation/Features/CucNghiemThu/*` (chỉ `CucNghiemThuDanhSach*` · `NghiemThu*` ≠ slug) | **T-IOS-CUC-NGHIEM-THU** |
| Android `#sc-cuc-nghiem-thu` | **MISSING** — không `presentation/feature/cucnghiemthu/*` (chỉ `cucnghiemthudanhsach*`) | **T-AND-CUC-NGHIEM-THU** |
| Deep link `/cuc/nghiem-thu` (hub exact) | **MISSING** — register hub · **cấm** collide `/cuc/nghiem-thu/danh-sach*` | dual router |
| Parent → hub | **DELTA** — entry từ cuc-dbvn / activity `id=accept` chưa wire destination hub | wire push T-IOS + T-AND |
| CTA → danh-sach | **EXISTS** list/detail dual | wire `tileAccept` only · **cấm** rewrite list |
| `NghiemThu*` (patrol) | **EXISTS** khác feature | **cấm** remap / gộp |
| New BE endpoint / Schema_* | **không** | **T-BE-API** / **T-BE-MIG** = **n/a** |
| Kit hub | dual kit + map Design | Dev **cấm** raw grid · **cấm** `T-KIT-*` |
| Twin `hoat-dong-nghiem-thu` | `pending_confirm` | **cấm** auto start |

---

## Tasks

| id | layer | deps | status | title |
|----|-------|------|--------|-------|
| T-IOS-CUC-NGHIEM-THU | ios | SA · route_a | pending | Hub title + tileAccept live + tilePay placeholder + navBack · auth · focus scroll |
| T-AND-CUC-NGHIEM-THU | android | SA · route_a | pending | Same field/zone dual |
| T-BE-* | be | — | **n/a** | Step 4b N/A · no new endpoint |
| T-KIT-* | kit | — | **n/a** | kit reuse |
| T-QA-CUC-NGHIEM-THU | qa | T-IOS · T-AND | pending | `/agent-qa-mobile` · e2e-qa-mobile · **cấm** TL/Dev chạy |

**Serial Dev:** `/agent-dev-ios` (`T-IOS-CUC-NGHIEM-THU`) → `/agent-dev-android` (`T-AND-CUC-NGHIEM-THU`) · **cấm** gộp dual 1 task · **cấm** TL build/e2e/Step 4b.

### T-IOS-CUC-NGHIEM-THU

| Field | Value |
|-------|-------|
| layer | `ios` |
| source.repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| feature path | `Presentation/Features/CucNghiemThu/*` (hub pack · **cấm** gộp `CucNghiemThuDanhSach*` / `NghiemThu*`) |
| devSlash | **`/agent-dev-ios`** |
| skills | `/dev-ios-swiftui` · `/ios-new-screen` · kit cite Design `ui/html-to-native-map.md` · `LinmTokens` |
| ssot.zones | DES-MOB-CUC-NGHIEM-THU · DES-MOB-CUC-NGHIEM-THU-HUB · `#sc-cuc-nghiem-thu` · `LAY-NT` · `PH-HUB` · `data-testid=cuc-nghiem-thu` |
| inventory | pageTitle · navBack · tileAccept · tileAcceptSub · tilePay · tilePaySub · tilePayPending · focus |
| APIs | **none** (static LOOKUP + auth + nav) |
| kit reuse | HubTile / BackButton / Text / LinmTopBar · shell-tabs `shared_kit` · **cấm** task control mới |
| nav | entry auth `/cuc/nghiem-thu` · back → `cuc-dbvn` · tileAccept → `cuc-nghiem-thu-danh-sach` · tilePay **no to** · `?focus=acceptPay\|pay` scroll · **cấm** invent pay route |
| offline | hub **vẫn mở** sau auth · static LOOKUP · **cấm** fake API / demoItems · **cấm** native alert |
| DoD | `xcodegen` + `xcodebuild` dest **iPhone 17 Pro Max** (+ iPad nếu family) PASS · zone parity v1 · 1 live + 1 placeholder · auth gate · dual copy LOOKUP ≥16 · ghi `implement/ios.md` · **cấm** WebView HTML · **cấm** e2e ở Dev |

### T-AND-CUC-NGHIEM-THU

| Field | Value |
|-------|-------|
| layer | `android` |
| source.repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| feature path | `presentation/feature/cucnghiemthu/*` |
| devSlash | **`/agent-dev-android`** |
| skills | `/dev-android-compose` · `/android-new-screen` · kit cite Design `ui/html-to-native-map.md` · `LinmTokens` |
| ssot.zones | same DES-MOB-CUC-NGHIEM-THU · HUB · `#sc-cuc-nghiem-thu` · `LAY-NT` · `PH-HUB` |
| inventory | same pageTitle · navBack · tileAccept* · tilePay* · focus |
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

## Zones / kit (cite Design · html-to-native-map)

| Zone / id | controlHint | notes |
|-----------|-------------|-------|
| pageTitle | Text | LOOKUP `acceptTitle` · «Nghiệm thu, thanh toán» |
| navBack | BackButton | → `cuc-dbvn` / twin base |
| tileAccept | HubTile / NavLink | LOOKUP acceptList + acceptListSub · → `cuc-nghiem-thu-danh-sach` |
| tilePay | HubTile placeholder | LOOKUP acceptPay + acceptPaySub · `data-placeholder=1` · **no to** |
| tilePayPending | Text | LOOKUP placeholder · «Chưa có màn hình.» |

Screen: `DES-MOB-CUC-NGHIEM-THU` · `DES-MOB-CUC-NGHIEM-THU-HUB` · `#sc-cuc-nghiem-thu` · `LAY-NT` · `PH-HUB` · `data-testid=cuc-nghiem-thu` · tabs: none.

reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu/ui/prototype/ios/index.html#sc-cuc-nghiem-thu`  
reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu/ui/prototype/android/index.html#sc-cuc-nghiem-thu`  
peerStdUrl=— · states: `#guest` · `?focus=acceptPay|pay`.

---

## AC / DoD (cite PO · Device)

1. AC-HUB-01 Auth gate: guest → login `next=/cuc/nghiem-thu` · staff mở hub.
2. AC-HUB-02 LOOKUP `acceptTitle` ≥16 · title đúng.
3. AC-HUB-03 tileAccept live → `#sc-cuc-nghiem-thu-danh-sach` (sibling done).
4. AC-HUB-04 tilePay placeholder · no nav · caption pending.
5. AC-HUB-05 `navBack` → `cuc-dbvn` · optional `?focus=` scroll.
6. AC-HUB-06 Offline sau auth: hub mở · static LOOKUP · **cấm** fake API.
7. AC-HUB-07 Dual proto parity v1 · `data-testid=cuc-nghiem-thu`.
8. AC-HUB-08 tabs: none · shell giữ.
9. AC-OUT-01 **OUT:** invent hub API · invent `to` pay / PhPay · ERP · mfeStdUrl · gộp list/detail / `NghiemThu*`.

---

## DoR checklist (TL)

- [x] prior data_analy / po / design / sa = confirmed · compact read
- [x] task MD T-IOS / T-AND / T-BE(n/a) assigned
- [x] route_confirm=route_a · ios/android repo reuse · kit_skip=yes
- [x] team_lead-compact.md ≤5KB
- [x] STATUS patch · phase team_lead → confirmed · Dev pending
- [x] **cấm** implement / e2e / Step 4b / yarn build ở TL

## Handoff next

| Role | Slash | Artifact |
|------|-------|----------|
| Dev iOS | `/agent-dev-ios` | `implement/ios.md` |
| Dev Android | `/agent-dev-android` | `implement/android.md` |
| QA | `/agent-qa-mobile` | `qa/scenarios.md` · CAPTURE · e2e-qa-mobile |
| Review | `/agent-review-mobile` | `review/findings.md` |

compact: `handoff/team_lead-compact.md`

## Full paths

- requirement: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu/po/requirement.md`
- design: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu/ui/design.md`
- html-to-native: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu/ui/html-to-native-map.md`
- solution: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu/be/solution-discovery.md`
- STATUS: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu/STATUS.md`
