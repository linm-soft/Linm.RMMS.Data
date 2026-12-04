# Team lead — Task — hoat-dong (mobile hub · Hoạt động)

| Field | Value |
|-------|-------|
| feature | `hoat-dong` |
| title | [Mobile] Hoạt động quản lý, bảo trì đường bộ (hub) |
| this role | `team_lead` · `/agent-tl-mobile` |
| requestSource | run packet `task_a4ef9962` · `/agent-qldb-workflow-mobile` · roleOnly=`team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` |
| packKind | **`hub`** |
| stack | `native_dual` |
| Feature Kind | **hub** `#sc-hoat-dong` / LAY-HUB · ActivityHome SSOT · **cấm** Kind A–G web · **cấm** typed CRUD · **cấm** form/submit |
| formPattern | N/A (hub · static LOOKUP + ImageHero + 6 HubRow · **không** POST) |
| route_confirm | **route_a** (autoApprove=ON) — entry `/hoat-dong` → push `#sc-hoat-dong` / `DES-MOB-HD` · guest→`/cuc/dbvn` · back→`trang-chu` · 6 rows → sibling pending_confirm · **cấm** mfeStdUrl / invent API / asset row root |
| autoApprove | **ON** · `route_confirm=route_a` · `ios_repo_confirm` · `android_repo_confirm` · `2026-11-20T11:50:00.000Z` |
| e2eQa | ON · queued `/agent-qa*` · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/hoat-dong` · **cấm** `yarn start:std` / `mfeStdUrl` · **cấm** TL chạy e2e |
| prior · data_analy | **confirmed** · `handoff/data_analy-compact.md` · `_data-analy/hoat-dong-*.md` · `task_b7ee0c01` · contentHash `sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_40200d26` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual `#sc-hoat-dong` · `handoff/design-compact.md` · `design_confirm=approve` · `task_e8b6f419` |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `handoff/sa-compact.md` · `solution_confirm=approve` · migration=none · Step4b=N/A · BFF **none** · `task_873ab65f` |
| taskId | `task_a4ef9962` |
| updatedAt | `2026-11-20T11:50:00.000Z` |
| thisAction | Hub only · dual native static · 6 HubRow cite siblings · **cấm** ERP.* / invent API / asset row |

**Cấm:** invent `hoat-dong*` controller · BFF call trên slug · ERP.* · Lưu/submit · viewChip · row tài sản root (GAP-LAY-HUB-7) · WebView HTML · `mfeStdUrl` · raw `UIAlert`/`AlertDialog` · auto start 6 siblings · Step 4b / migration / e2e ở TL · implement code (trừ task MD).

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · **api none** trên slug · **không** call |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` · **cấm** invent · **cấm ERP.*** |
| app base | N/A (static hub · no BFF) |
| kit | `implement_kit` — BackButton · Text L1/L2 · ImageHero · HubRow×6 · guest Navigate dual · Toast dual · map `ui/html-to-native-map.md` |
| scaffold | repos **đã có** · **không** `scaffold_new` |
| Step 4b | **N/A** — BFF none · **không** `/new-endpoint` / `/database-migration` / `/create-bff-api-feature` |
| peer ctx | `docs/context/features/hoat-dong.md` · ActivityHome SSOT |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/ui/prototype/ios/index.html#sc-hoat-dong` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/ui/prototype/android/index.html#sc-hoat-dong` |
| query | `?guest=1` · `?offline=1` |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Owner slug `/hoat-dong` → push `#sc-hoat-dong` / `DES-MOB-HD` (LAY-HUB). Entry trang-chu. Guest → Navigate `next=/cuc/dbvn`. Static LOOKUP title L1/L2 ≥16 · ImageHero decorative · HubRow×6 → sibling pending_confirm (toast/stub OK). navBack → trang-chu. **Cấm** asset row root · **cấm** invent API · **cấm** mfeStdUrl · **cấm** Lưu/submit. |
| route_b | — không dùng (không deep-link web / mfeStdUrl) |
| route_c | — không dùng (không invent tab) |

IA lock: `(auth) Login → entry `/hoat-dong` → `#sc-hoat-dong` · 6 rows cite siblings · guest→/cuc/dbvn · back→trang-chu`. Detail: `task/route_confirm.md`.

AskQuestion (autoApprove=ON): `route_confirm=route_a` · `ios_repo_confirm` · `android_repo_confirm` · `2026-11-20T11:50:00.000Z`.

---

## Live gap (TL audit)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#sc-hoat-dong` | **DELTA** — Design dual prototype · native hub **chưa** ship owner slug | **T-HD-IOS-HUB** |
| Android `#sc-hoat-dong` | **DELTA** — same | **T-HD-AND-HUB** |
| 6 HubRow nav | Design AC · siblings pending_confirm | **T-HD-NAV** |
| Guest gate | Design AC · next=/cuc/dbvn | **T-HD-AUTH** |
| BFF / New BE / Schema_* | **không** | **T-BE-API** / **T-BE-MIG** = **n/a** |

Gaps (carry → Dev): NAV · SCR · AUTH · HERO · ROWS · OFFLINE · DUAL · PEER.

---

## Tasks

| id | layer | deps | status | skills | DoD |
|----|-------|------|--------|--------|-----|
| T-KIT-HD | kit | design | **n/a** | — | kit map dual · `kit_missing_confirm=implement_kit` · BackButton · Text · ImageHero · HubRow |
| **T-HD-IOS-HUB** | ios | SA · route_a | pending | `/agent-dev-ios` · `/ios-new-screen` · `/dev-ios-swiftui` | New `#sc-hoat-dong` · DES-MOB-HD / HERO / ROWS · static LOOKUP L1/L2 · ImageHero · HubRow×6 · guestGate · **cấm** BFF/fake API · `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** PASS · ghi `implement/ios.md` |
| **T-HD-AND-HUB** | android | SA · route_a | pending | `/agent-dev-android` · `/dev-android-compose` | Same zones dual · Compose UiState · `./gradlew :app:assembleDebug` PASS · ghi `implement/android.md` |
| **T-HD-NAV** | dual | T-HD-*-HUB | pending | same Dev | 6 HubRow → sibling pending_confirm (toast/stub) · navBack→trang-chu · **cấm** auto start siblings · **cấm** asset row |
| **T-HD-AUTH** | dual | T-HD-*-HUB | pending | same Dev | guestGate · Navigate next=/cuc/dbvn · query `?guest=1` · hub offline vẫn mở |
| **T-BE-API** | be | — | **n/a** | — | **không** `/new-endpoint` — BFF **none** · Step 4b **N/A** |
| **T-BE-MIG** | be | — | **n/a** | — | **không** `/database-migration` · migration=none |
| **T-HD-QA** | qa | T-HD-IOS-HUB · T-HD-AND-HUB · T-HD-NAV · T-HD-AUTH | pending | `/agent-qa-mobile` | AC slug `hoat-dong` · `yarn e2e-qa-mobile` **ok:true** · store PNG `qa/store/hoat-dong` · **cấm** `yarn e2e-qa` web · **cấm** mfeStdUrl |

**1 action = 1 feature.** **Cấm** gộp 6 siblings / `hoat-dong-tai-san` vào task file này như in-scope implement.

---

## T-HD-IOS-HUB — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `ssot.zones` | `DES-MOB-HD` · `DES-MOB-HD-HERO` · `DES-MOB-HD-ROWS` · `#sc-hoat-dong` · `LAY-HUB` · `data-testid=activity-home` |
| Pattern | Hub · frame proto 390×844 |
| Feature path | `Presentation/Features/HoatDong/*` (or ActivityHome) |
| Inventory | pageTitleL1/L2 · heroPhoto · rowPlan/Patrol/Accept/Storm/Safety/Report · navBack · guestGate |

### UI (kit cite — `ui/html-to-native-map.md`)

| Field | Zone | Kit | Notes |
|-------|------|-----|-------|
| pageTitleL1/L2 | DES-MOB-HD | Text | LOOKUP «Hoạt động quản lý,» / «bảo trì đường bộ» ≥16 |
| heroPhoto | DES-MOB-HD-HERO | ImageHero | decorative · map:none · bg-home-hq |
| rowPlan | DES-MOB-HD-ROWS | HubRow | → hoat-dong-ke-hoach · cal |
| rowPatrol | DES-MOB-HD-ROWS | HubRow | → hoat-dong-tuan · tools |
| rowAccept | DES-MOB-HD-ROWS | HubRow | → hoat-dong-nghiem-thu · tasks |
| rowStorm | DES-MOB-HD-ROWS | HubRow | → hoat-dong-thien-tai · cloud |
| rowSafety | DES-MOB-HD-ROWS | HubRow | → hoat-dong-atgt · shield |
| rowReport | DES-MOB-HD-ROWS | HubRow | → hoat-dong-bao-cao · chart |
| navBack | DES-MOB-HD | BackButton | → trang-chu |
| guestGate | DES-MOB-HD | Navigate | next=/cuc/dbvn |

### API / store

| Step | Spec |
|------|------|
| Appear | **static** LOOKUP + hero asset · **không** BFF GET |
| Auth | guest → Navigate /cuc/dbvn · auth → show hub |
| OUT | invent hoat-dong* · ERP.* · app→:5101 · asset row root · Lưu/submit · any POST |

### Build DoD (Dev only)

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS && xcodegen generate
xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build
```

---

## T-HD-AND-HUB — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `ssot.zones` | same dual |
| Feature path | `presentation/feature/hoatdong/*` (or ActivityHome) |
| UI notes | dual parity iOS · Compose · Toast dual · **cấm** raw AlertDialog |

### Build DoD (Dev only)

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android && ./gradlew :app:assembleDebug
```

---

## T-HD-NAV / T-HD-AUTH (embedded)

| id | Behavior |
|----|----------|
| T-HD-NAV | HubRow×6 → sibling pending_confirm (toast/stub OK) · navBack→trang-chu · **cấm** asset row · **cấm** GAP-MOB-ACT-06 auto start |
| T-HD-AUTH | guestGate · next=/cuc/dbvn · `?guest=1` · offline hub open · no write queue |

### Siblings (cite only · pending_confirm)

`hoat-dong-ke-hoach` · `hoat-dong-tuan` · `hoat-dong-nghiem-thu` · `hoat-dong-thien-tai` · `hoat-dong-atgt` · `hoat-dong-bao-cao` — **cấm** auto start · OUT `hoat-dong-tai-san` (GAP-LAY-HUB-7).

---

## T-BE-* (Step 4b — N/A)

BFF **none** · **cấm** invent hoat-dong controller · ERP.*. TZ=`tz_na` · XCO=`xco_na` · SHARE=`n/a`.

---

## Device AC map (PO → Dev)

| AC | Cover |
|----|-------|
| AUTH | guest→/cuc/dbvn · auth show hub |
| LOAD/HERO/ROWS | static LOOKUP · ImageHero · 6 HubRow |
| NAV | 6 rows sibling stub · back trang-chu · **cấm** asset row |
| OFFLINE | hub vẫn mở · no write |
| DUAL/PEER | iOS+Android parity · ≠ sibling packs |

---

## Out of scope

- 6 sibling hubs (pending_confirm · toast/stub only)
- `hoat-dong-tai-san` (GAP-LAY-HUB-7 · **không** enqueue từ root)
- Invent API · BFF · Lưu/submit · viewChip · ERP.* · `mfeStdUrl`
- Step 4b / migration / e2e ở TL

---

## Handoff → Dev / QA

| Field | Value |
|-------|-------|
| route_confirm | **route_a** · `task/route_confirm.md` |
| Tasks | `T-HD-IOS-HUB` · `T-HD-AND-HUB` · `T-HD-NAV` · `T-HD-AUTH` · `T-BE` **n/a** · `T-HD-QA` queued |
| reviewUrl | dual prototype ios/android · `#sc-hoat-dong` |
| Next | `/agent-dev-ios` + `/agent-dev-android` parallel · then `/agent-qa-mobile` |
| e2eQa | ON · **cấm** mfeStdUrl · **cấm** TL chạy e2e |
| implement paths | `specs/hoat-dong/implement/ios.md` · `android.md` |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-tl-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T11:50:00.000Z |
| versionGate | rechecked · align prior compact skillVersion |
| contentHash | sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d |
| priorDesignHash | sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d |
| priorSaHash | sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d |
| realDataHash | sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d |

---
<!-- Version meta: skillId=agent-tl-mobile skillVersion=2026.11.18.1 schemaVersion=1 versionGate=rechecked -->
