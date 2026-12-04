# Team lead — Task — luu-tru (mobile list · Dữ liệu lưu trữ)

| Field | Value |
|-------|-------|
| feature | `luu-tru` |
| title | [Mobile] Dữ liệu lưu trữ (offline queue) |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` |
| packKind | **`list`** (PO + Design + SA confirm) |
| stack | `native_dual` |
| Feature Kind | **list** `#sc-luu-tru` · local queue · segment filter · sync replay · **cấm** Kind B FilterBar/Export · **cấm** Kind A–G web / Lin* grid |
| route_confirm | **route_a** (autoApprove=ON) — push `/luu-tru` · alias `/offline` → same surface · entry homeTile / meOffline / patrolQuick · back pop · **cấm** invent tab / `mfeStdUrl` |
| kit_missing_confirm | Design map · reuse `LinmTopBar` text · `LinmSegment` · `LinmBanner` · card+badge · EmptyChrome · `LinmToast` · **không** invent T-KIT-* mới |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/luu-tru` · **cấm** `yarn start:std` / `mfeStdUrl` · **cấm** e2e ở TL/Dev |
| prior · data_analy | **confirmed** · `_data-analy/luu-tru-*.md` · handoff `handoff/data_analy-compact.md` · contentHash `sha256:e65ac6fedc6acadd87f23da6fb1ee28196b6ad5883a7e9c123ed6fae29dfc507` |
| prior · po | **confirmed** · `po/requirement.md` · AC-D-01..11 · AC-T-01 · AC-F-01..09 · `task_2cc6cbc7` · `handoff/po-compact.md` |
| prior · design | **confirmed** · `ui/design.md` · dual proto · `design_confirm=approve` · `task_5d78d0e0` · `handoff/design-compact.md` |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `solution_confirm=approve` · Step 4b **N/A** · `task_6d6efd0d` · `handoff/sa-compact.md` |
| peer | `patrol-offline` / `web-rmms-offline` (chrome + API + store key `linm.offline.queue.v1`) · **cấm** fork DTO · **cấm** overwrite peer analy/screens trừ shared store layer |
| taskId | `task_80db1362` |
| skillVersion | `2026.11.18.1` |
| rulesVersion | `2026.11.15.2` |
| schemaVersion | `2` |
| updatedAt | `2026-11-19T19:05:00.000+07:00` |
| thisAction | **List Dữ liệu lưu trữ** `/luu-tru` only · sync = replay checkIn → POST check-ins · incident+body → POST incidents · 2xx-only clear · optional offline-batch receipt |

**Cấm:** invent `GET` queue / queue controller · clear-all / clear incident on sync · treat offline-batch as apply DB · `ERP.*` · WebView HTML · `mfeStdUrl` · `UIAlert` / `AlertDialog` · Kind B FilterBar/Export · gộp check-in/incident form writers · re-seed demo sau sync · Step 4b / migration / e2e ở TL · implement code ở TL.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · proxy check-ins + incidents + offline-batch |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP Patrol + Integration (+ Incident P2) · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| Auth | Bearer + `X-Company-Id` + `X-Timezone` interceptor chung |
| kit | `LinmTopBar` text · `LinmSegment` · `LinmBanner` · rich card+badge · EmptyChrome · `LinmToast` dual · map `ui/html-to-native-map.md` |
| scaffold | repos **đã có** — **không** `scaffold_new` |
| store | peer key `linm.offline.queue.v1` · enqueue persist **sessionId** + wire dual · **cấm** invent GET |
| Step 4b | **N/A** — reuse live `POST patrol/sessions/{id}/check-ins` · `POST incident/incidents` · optional `POST integration/sync/offline-batch` |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Có token · homeTile **Lưu trữ** / Me **Hàng đợi mất sóng** / patrolQuick **Đồng bộ** → **push** `/luu-tru` (`#sc-luu-tru` · `DES-MOB-PAT-OFFLINE`). Alias `/offline` → **same surface**. Segment 0/1 local filter. Tap **Đồng bộ** = replay apply khi online. Back «Trang Chủ» → pop. !token → guestGate Empty+CTA **Đăng nhập…**. |
| route_b | — không dùng (không deep-link web / `mfeStdUrl`) |
| route_c | — không dùng (không invent tab riêng / Modal child) |

IA lock: `home|me|patrol → push luu-tru → pop parent` · alias `/offline` same. **Cấm** Modal/Sheet child · **cấm** GET queue API · **cấm** gộp sibling form writers.

Artifact: `task/route_confirm.md` · decision **approve**.

---

## Live gap (TL audit 2026-11-19)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `/luu-tru` `#sc-luu-tru` | **NEW** — slug owner feature | **T-IOS-LT** |
| Android `/luu-tru` | **NEW** — slug owner feature | **T-AND-LT** |
| Alias `/offline` | same surface | register alias → `#sc-luu-tru` |
| Entry home / me / patrolQuick | parent wire | **verify** push slug · **cấm** reimplement hubs |
| Peer `patrol-offline` chrome/API/store | reuse | shared store key + DTO · **cấm** fork · **cấm** overwrite peer analy |
| Sync `#btn-sync` | NEW on owner | replay checkIn + incident(P2 body) · 2xx-only remove |
| offline-batch | live optional | receipt after OK · `RecordCount=ok` · **không** apply DB |
| Guest gate | NEW | local · CTA login |
| New BE / Schema_* | **không** | **T-BE-*** = **n/a** |
| BFF queue GET | **không** | **T-BFF** = **n/a** (proxy live only) |
| T-KIT | Design reuse | **n/a** |

---

## Tasks

| id | layer | deps | status | skills | DoD |
|----|-------|------|--------|--------|-----|
| T-KIT-LT | kit | — | **n/a** | — | Kit reuse Design map · **không** giao T-KIT mới |
| **T-IOS-LT** | ios | SA · route_a | pending | `/agent-dev-ios` · `/ios-new-screen` · `/dev-ios-swiftui` | NEW `Presentation/Features/LuuTru/*` (hoặc Offline alias owner) · `#sc-luu-tru` · NAV/SEG/BANNER/CARD/empty/guest · local list · sync replay · toast · route `/luu-tru` + alias `/offline` · `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** PASS · `implement/ios.md` |
| **T-AND-LT** | android | SA · route_a · prefer after T-IOS | pending | `/agent-dev-android` · `/android-new-screen` · `/dev-android-compose` | Same zones/API/DoD dual · `presentation/feature/luutru/*` · `./gradlew :app:assembleDebug` PASS · `implement/android.md` |
| **T-BE-API** | be | — | **n/a** | — | **không** `/new-endpoint` — check-ins + incidents + offline-batch **live** · Step 4b **N/A** |
| **T-BE-MIG** | be | — | **n/a** | — | **không** `/database-migration` |
| **T-BFF** | bff | — | **n/a** | — | proxy **live** · **không** invent queue GET / controller |
| T-QA-LT | qa | T-IOS · T-AND | pending | `/agent-qa-mobile` | AC-D/T/F · `yarn e2e-qa-mobile` · store `qa/store/luu-tru` · **cấm** TL chạy |

**1 action = 1 feature.** Serial prefer iOS → Android. **Cấm** gộp sibling writers / peer overwrite.

---

## T-IOS-LT — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `ssot.zones` | `DES-MOB-PAT-OFFLINE` · `#sc-luu-tru` · NAV · SEG · BANNER · CARD · empty · guestGate · `#btn-sync` |
| Pattern | Push list · **không** Modal/Sheet · frame 390×844 |
| Proto | `specs/luu-tru/ui/prototype/ios/index.html` (path only) |

### UI (kit cite — `ui/html-to-native-map.md`)

| Field | Kit | Notes |
|-------|-----|-------|
| navBack | `LinmTopBar` text leading | «Trang Chủ» · pop · e2e `nav-back` |
| title | TopBar | `offline.title` **Dữ liệu lưu trữ** |
| syncBtn | TopBar text trailing | «Đồng bộ» · e2e `btn-sync` · **replay** |
| syncingLbl | Text busy | khi đang sync |
| segCheckIn / segIncident | `LinmSegment` 0/1 | local filter kind |
| offlineBanner | `LinmBanner` | Có mạng / Tín hiệu yếu · ẩn khi empty |
| card.* | Card+Badge | title · location · **Chờ gửi** |
| empty | EmptyChrome | **Không có dữ liệu chờ gửi** |
| guestGate | Empty+CTA | !token · Đăng nhập… |
| toast.* | `LinmToast` | ok/partial/fail/offline · **cấm** `UIAlert` |
| payload.* | Hidden | sessionId + wire dual · enqueue writers |

### Store / enqueue / sync

| Step | Spec |
|------|------|
| Store key | peer `linm.offline.queue.v1` · **cấm** fork key/DTO |
| Enqueue (writers) | Persist **sessionId** + wire checkIn body dual · type `checkIn` · incidentBody khi P2 |
| Appear | load local pending · filter segment · **cấm** invent GET queue |
| Sync online checkIn | For each pending `checkIn`: POST `patrol/sessions/{sessionId}/check-ins` |
| Sync online incident | Có `incidentBody` → POST `incident/incidents` · thiếu body = **keep** · **cấm** clear-all |
| 2xx | remove **that** item · count++ |
| Non-2xx / network | **giữ** item · toast lỗi/partial |
| After ≥1 OK | optional POST `integration/sync/offline-batch` · `RecordCount=ok` · **không** apply DB |
| Toast | ok N / partial / fail / offline · auto toast chỉ khi N>0 nếu peer parity |
| Seed | **cấm** re-seed sau sync |

### API

| Action | Path | When |
|--------|------|------|
| Apply (primary) | `POST patrol/sessions/{sessionId}/check-ins` | mỗi checkIn pending · live |
| Incident (P2) | `POST incident/incidents` | khi có incidentBody |
| Receipt (optional) | `POST integration/sync/offline-batch` | sau OK · RecordCount=ok |
| Queue read | local store only | **cấm** GET |

### Router / shell

1. Register destination `/luu-tru` · `#sc-luu-tru` · alias `/offline` → same.
2. homeTile / meOffline / patrolQuick → push slug · **cấm** reimplement hubs.
3. DI: reuse peer Offline store/repo/DTO nếu đã có từ `patrol-offline` — **cấm** fork · **cấm** overwrite peer screens trừ shared layer cần thiết.
4. Guest: skip sync · guestGate CTA.

### Build DoD

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS && xcodegen generate
xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build
```

Fail → `build_fail_confirm` · **cấm** mark Dev done. **TL không chạy build.**

---

## T-AND-LT — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `ssot.zones` | cùng DES / `#sc-luu-tru` · frame 412×915 |
| Pattern | Push list · **không** `AlertDialog` system |
| Proto | `specs/luu-tru/ui/prototype/android/index.html` (path only) |

Cùng store/enqueue/sync/API/DoD dual Compose. Route `luu-tru` · alias `offline` · Home/Me/patrol wire reuse.

### Build DoD

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android && ./gradlew :app:assembleDebug
```

---

## T-BE-* / T-BFF (Step 4b — N/A)

| | |
|--|--|
| `source.repo` | WebService + Mobile.Bff |
| Skill | **không** `/new-endpoint` · **không** `/database-migration` · **không** `/create-bff-api-feature` |
| Scope | Reuse live check-ins + incidents + offline-batch proxy · **cấm** invent queue API / ERP.* |
| BE ALIGN | **skip** this TL · N/A after FE |

---

## Navigation / toast matrix (P1)

| Control | Behavior |
|---------|----------|
| homeTile / meOffline / patrolQuick | push `#sc-luu-tru` |
| Alias `/offline` | same surface |
| Back «Trang Chủ» | pop |
| Segment 0/1 | local filter · không API |
| Đồng bộ OK | toast N · remove 2xx only |
| Đồng bộ partial | toast · **giữ** fail |
| Đồng bộ fail / offline | toast · **giữ** queue |
| Incident thiếu body | keep · **cấm** clear |
| Guest | Empty+CTA · no sync |

---

## Out of scope (this pack)

- Kind B FilterBar / Export
- Invent GET queue · clear-all
- Gộp check-in / incident-create form vào feature này
- Treat offline-batch as DB apply
- Step 4b / migration / e2e ở TL
- Overwrite peer `patrol-offline` / `web-rmms-offline` analy
- `mfeStdUrl` / WebView HTML / ERP.*

---

## Handoff → Dev

| Next | Slash | Notes |
|------|-------|-------|
| 1 | `/agent-dev-ios` | T-IOS-LT · `implement/ios.md` |
| 2 | `/agent-dev-android` | T-AND-LT · `implement/android.md` |
| 3 | `/agent-qa-mobile` | queued · e2eQa ON · **cấm** TL/Dev chạy e2e |

**GAP-PKT-ROLE-01:** roleOnly stop sau TL · **không** start Dev trong cùng task.

## VERIFY (TL)

- [x] `task/luu-tru.md` + `task/route_confirm.md` + `handoff/team_lead-compact.md`
- [x] T-IOS-LT / T-AND-LT ready · T-BE/T-BFF n/a
- [x] route_confirm approve · autoApprove ON
- [x] STATUS phase team_lead → confirmed · next Dev pending
- [x] **cấm** build / e2e / start:std / Step 4b @ TL
