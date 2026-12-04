# Team lead — Task — thong-bao (mobile list · Thông báo)

| Field | Value |
|-------|-------|
| feature | `thong-bao` |
| title | [Mobile] Thông báo |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` |
| packKind | **`list`** (PO + Design + SA confirm) |
| stack | `native_dual` |
| Feature Kind | **list** inbox OP-02 · **cấm** typed CRUD / filter / export / detail / mark-all |
| route_confirm | **route_a** (autoApprove=ON) — push `/thong-bao` / `DES-MOB-INBOX` từ shell Home bell · back pop · guest !token → OP-06 CTA → `trang-chu` · unread tap → POST mark-read · **cấm** invent tab / deep-link web / `mfeStdUrl` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/thong-bao` · **cấm** `yarn start:std` / `mfeStdUrl` · **cấm** e2e ở TL/Dev |
| prior · data_analy | **confirmed** · `_data-analy/thong-bao-*.md` · contentHash `sha256:thong-bao-analy-20261119` · handoff `handoff/data_analy-compact.md` |
| prior · po | **confirmed** · `po/requirement.md` · AC-TB-01..15 · `task_e7c1831a` · `handoff/po-compact.md` |
| prior · design | **confirmed** · `ui/design.md` · dual kit · `design_confirm=approve` · `task_f3249e7d` · `handoff/design-compact.md` |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `solution_confirm=approve` · Step 4b **SKIP** · `task_1a3fe78b` · `handoff/sa-compact.md` |
| peer | `ops` (done · `#sc-ops` · **same** Notification API · **cấm** overwrite Ops feature) |
| taskId | `task_583b85f7` |
| skillVersion | `2026.11.18.1` |
| schemaVersion | `2` |
| updatedAt | `2026-11-19T10:20:00.000Z` |
| thisAction | **List Thông báo** `/thong-bao` only · toolbar reload · unread mark-read · guest → `trang-chu` |

**Cấm:** typed CRUD · filter UI (GAP-F-TB-01) · mark-all (GAP-F-TB-02) · detail P1 · invent `api/v1/ops` · `ERP.*` · overwrite peer `ops` · WebView HTML · `mfeStdUrl` · raw `Alert`/`AlertDialog` · raw `List`/`LazyColumn` row · offline enqueue mark-read · `scaffold_new` · Step 4b `/new-endpoint` / `/database-migration`.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · `NotificationInboxMobileController` **DONE** |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP Notification · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| Auth | Bearer + `X-Company-Id` + `X-Timezone` interceptor chung |
| kit | Design `kit_missing_confirm=implement_kit` · reuse LargeTitle/TopBar · reload · `LinmListRow` · unread badge · chips · EmptyChrome · `LinmToast` dual · map `ui/html-to-native-map.md` · **không** invent T-KIT-* mới |
| scaffold | repos **đã có** — **không** `scaffold_new` |
| Step 4b | **SKIP / N/A** — Notification inbox + mark-read **live** · **không** `/new-endpoint` / `/database-migration` / `/create-bff-api-feature` |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Có token · shell / Home bell → **push** `/thong-bao` / `DES-MOB-INBOX` (OP-02). Toolbar **Làm mới** → GET refetch. Tap unread row (OP-04) → POST mark-read · badge clear · toast dual. Tap read → no-op (no detail). Back → pop shell/Home. !token → OP-06 Empty+CTA **Đăng nhập…** → `trang-chu`. |
| route_b | — không dùng (không deep-link web / `mfeStdUrl`) |
| route_c | — không dùng (không invent tab Thông báo riêng) |

IA lock: `home/shell → push thong-bao → pop` · guest → `trang-chu`. **Cấm** Modal/Sheet child · **cấm** gộp peer `#sc-ops` screen · **cấm** filter/export/detail invent.

---

## Live gap (TL audit 2026-11-19)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `/thong-bao` DES-MOB-INBOX | **NEW** — chưa ship feature slug | **T-IOS-LIST** + **T-IOS-MARK** |
| Android `/thong-bao` | **NEW** — chưa ship feature slug | **T-AND-LIST** + **T-AND-MARK** |
| Home/shell bell entry | parent wire | **verify** push slug · **cấm** reimplement Home hub |
| Guest OP-06 | NEW | local gate · CTA → `trang-chu` |
| `GET notification/inbox` | **SHIPPED** BFF/BE | bind page=1 · pageSize=50 · empty/error chrome |
| `POST …/mark-read` | **SHIPPED** BFF/BE | unread only · online-only · **cấm** enqueue |
| BFF `NotificationInboxMobileController` | **DONE** | **T-BFF** = **n/a** (verify only nếu Dev fail) |
| New BE / Schema_* | **không** | **T-BE-API** / **T-BE-MIG** = **n/a** |
| Peer `ops` `#sc-ops` | SHIPPED | **cấm** overwrite · reuse API only |
| Kit list | design implement_kit | Dev reuse dual · **cấm** raw row |

---

## Tasks

| id | layer | deps | status | skills | DoD |
|----|-------|------|--------|--------|-----|
| T-KIT-TB | kit | — | **n/a** | — | Kit reuse Design map · **không** giao T-KIT mới |
| **T-IOS-LIST** | ios | SA · route_a | pending | `/agent-dev-ios` · `/ios-new-screen` · `/dev-ios-swiftui` | NEW `Presentation/Features/ThongBao/*` (hoặc Inbox alias) · OP-02/03/06 · LargeTitle **Thông báo** · toolbar reload · EmptyChrome empty/error/guest · GET inbox bind §B · `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** PASS · `implement/ios.md` |
| **T-IOS-MARK** | ios | T-IOS-LIST | pending | `/agent-dev-ios` | OP-04 unread tap → POST mark-read · toast · badge clear · fail giữ unread · **cấm** enqueue · ghi cùng `implement/ios.md` |
| **T-AND-LIST** | android | SA · route_a | pending | `/agent-dev-android` · `/android-new-screen` · `/dev-android-compose` | Same zones/API dual · `presentation/feature/thongbao/*` · `./gradlew :app:assembleDebug` PASS · `implement/android.md` |
| **T-AND-MARK** | android | T-AND-LIST | pending | `/agent-dev-android` | Same mark-read DoD dual · ghi cùng `implement/android.md` |
| **T-BFF-TB** | bff | — | **n/a** | — | Controller **DONE** · Step 4b SKIP · **cấm** invent |
| **T-BE-API** | be | — | **n/a** | — | Notification live · **không** `/new-endpoint` |
| **T-BE-MIG** | be | — | **n/a** | — | **không** `/database-migration` |
| T-QA-TB | qa | T-IOS · T-AND | pending | `/agent-qa-mobile` | AC-TB-01..15 · `yarn e2e-qa-mobile` · store `qa/store/thong-bao` · **cấm** `yarn e2e-qa` web |

**1 action = 1 feature.** **Cấm** gộp filter / mark-all / detail / peer ops rewrite vào task này.

---

## T-IOS-LIST / T-IOS-MARK — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `ssot.zones` | `DES-MOB-INBOX` · OP-02 · OP-03 · OP-04 · OP-06 · `data-list-surface=inbox` |
| Pattern | List push · **không** Modal/Sheet · frame proto 390×844 |
| Proto | `specs/thong-bao/ui/prototype/ios/index.html` (path only) |

### UI (kit cite — `ui/html-to-native-map.md`)

| Field | Kit | Notes |
|-------|-----|-------|
| pageTitle | LargeTitle / TopBar | **Thông báo** · e2e `page-title` |
| btnReload | Toolbar | **Làm mới** · GET refetch · e2e `btn-reload` |
| guestGate | EmptyChrome + primary | !token · CTA → `trang-chu` |
| listEmpty | EmptyChrome | **Không có thông báo** · no mock |
| listError | EmptyChrome + retry | **Không tải được…** |
| row.title | `LinmListRow` title | DTO `title` |
| row.unreadBadge | Badge/dot | `isUnread` |
| row.priority / type | Chip meta | ẩn nếu empty |
| row.sentAt | Text datetime | `sentAt\|\|createdAt` ICT · — |
| markRead | Row tap unread | POST mark-read · toast dual · **cấm** `UIAlert` |

**Cấm** WebView · filter bar · mark-all · detail push · overwrite `Features/Ops/*`.

### API / store

| Step | Spec |
|------|------|
| Appear (authed) | `GET notification/inbox?page=1&pageSize=50` |
| Bind | title · isUnread · priority/type · sentAt\|\|createdAt ICT |
| Fail | error chrome + retry · **cấm** demo · list vẫn mở |
| Empty | EmptyChrome · no mock rows |
| Guest | skip GET · OP-06 CTA → `trang-chu` |
| Mark-read | POST `notification/inbox/{id}/mark-read` · live id · online-only |
| Offline mark | **no queue** (SA) · giữ unread + toast fail |

### Router / shell

1. Register destination `/thong-bao` · `DES-MOB-INBOX`.
2. Home/shell bell → push slug · **cấm** reimplement Home ngoài wire.
3. DI: reuse `NotificationRepository` / inbox use-cases nếu đã có từ peer ops — **cấm** fork DTO / overwrite Ops screens.
4. Peer `#sc-ops`: **không** sửa trừ shared repo layer cần thiết.

### Build DoD

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS && xcodegen generate
xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build
```

Fail → `build_fail_confirm` · **cấm** mark Dev done.

---

## T-AND-LIST / T-AND-MARK — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `ssot.zones` | cùng DES / OP-* · frame 412×915 |
| Pattern | List push · **không** Modal/Sheet · **không** `AlertDialog` system |
| Proto | `specs/thong-bao/ui/prototype/android/index.html` (path only) |

### UI / API

Cùng bảng field + API như T-IOS. Kit dual Compose.  
Parity: Android back = chevron · title **Thông báo** cùng iOS.

Nav host push `ThongBaoScreen` từ Home/shell · Hilt VM + Retrofit paths trên `ApiService` (reuse notification inbox paths). **Cấm** overwrite `feature/ops`.

### Build DoD

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android && ./gradlew :app:assembleDebug
```

---

## T-BFF / T-BE (Step 4b — SKIP)

| | |
|--|--|
| BFF | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · `NotificationInboxMobileController` **DONE** |
| BE | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · Notification domain **live** |
| Skill | **không** `/new-endpoint` · **không** `/database-migration` · **không** `/create-bff-api-feature` |
| Scope | Reuse GET inbox + POST mark-read · **cấm** invent `api/v1/ops` · **cấm ERP.*** |

**BE ALIGN:** SA chốt Step 4b **SKIP**. Dev FE only · không bắt buộc BE delta.

---

## Client contract (SSOT SA — bind Dev)

| Header | When |
|--------|------|
| `Authorization: Bearer {token}` | mọi GET/POST inbox (guest skip) |
| `X-Company-Id` | interceptor chung |
| `X-Timezone` | interceptor chung |
| `Accept` | `application/json` |

| Envelope | Rule |
|----------|------|
| inbox 200 | `data.items[]` → `title` · `isUnread` · `priority`/`type` · `sentAt`\|\|`createdAt` |
| mark-read 200 | updated item · unread → read |
| Fail / empty | chrome local · **cấm** demo mock P1 |
| demo | **N/A** (STATUS demo=N/A) |

---

## Navigation / action matrix (P1)

| Control | Behavior |
|---------|----------|
| Home/shell bell | **push** `/thong-bao` |
| Back | **pop** shell/Home |
| btnReload | GET refetch |
| unread row | POST mark-read |
| read row | no-op (no detail) |
| guest CTA | → `trang-chu` |
| filter / export / mark-all / detail | **OUT** |

---

## Gaps lock

| Gap | Disposition |
|-----|-------------|
| GAP-F-TB-01 filter query BE | **OUT** UI |
| GAP-F-TB-02 mark-all | **OUT** |
| MOB-TB-NAV/DATA/PEER | Dev verify · peer ops no-overwrite |
| Step 4b | **SKIP** |

---

## Handoff next

| Role | Slash | Need |
|------|-------|------|
| Dev iOS | `/agent-dev-ios` | T-IOS-LIST · T-IOS-MARK · `implement/ios.md` |
| Dev Android | `/agent-dev-android` | T-AND-LIST · T-AND-MARK · `implement/android.md` |
| QA | `/agent-qa-mobile` | queued e2e · AC-TB-01..15 · store PNG |
| Review | `/agent-review-mobile` | sau QA |

**Compact:** `handoff/team_lead-compact.md`  
**STATUS:** phase → `dev` · team_lead **confirmed** · lock release
