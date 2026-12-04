# PO — Requirement — cong-viec-nhat-ky

| Field | Value |
|-------|-------|
| feature | `cong-viec-nhat-ky` |
| title | [Mobile] Nhật ký công việc / Nhật ký xử lý |
| alias | VN · peer EN/legacy `mnt-log` · web `web-rmms-mnt-log` · BY-URL `/cong-viec/nhat-ky` |
| this role | `po` · `/agent-po-mobile` |
| changeScope | `new_page` (native greenfield · WO header · timeline derive · empty/retry · **cấm** typed CRUD / export / POST invent · **≠** overwrite peer `mnt-log` / `web-rmms-mnt-log`) |
| packKind | **`list`** (BY-URL + STATUS · surface timeline `WORK-G` · **không** bottom-sheet chrome · filter/export/toolbar = **none**) |
| formPattern | N/A (readonly list/timeline · no write mutate DoD) |
| stack | `native_dual` |
| thisAction | **Nhật ký xử lý** only · zone `WORK-G` · entry parent `cong-viec` act.log (status=`done`) · `?id=` · **cấm** gộp chat / progress write / GPS / estimate |
| status | `confirmed` (autoApprove=ON) |
| requestSource | run packet `task_4cfdb2c9` · `/agent-qldb-workflow-mobile` · roleOnly=`po` · `/agent-po-mobile` |
| autoApprove | **ON** — Design/SA tự confirm **khi tới lượt** · turn này **không** chain role khác |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** `yarn e2e-qa` / `yarn start:std` / `mfeStdUrl` ở role PO |
| prior | data-analy **confirmed** · control-hint `contentHash=sha256:cong-viec-nhat-ky-control-hint-20261120` · real-data `sha256:cong-viec-nhat-ky-real-data-20261120` · compact `handoff/data_analy-compact.md` · **hash skip** — **cấm** re-scan demo (`GAP-PO-DEMO-RESCAN-01`) · UNCLEAR **none** |
| priorWeb | `MntLogPage.tsx` zone `WORK-G` cite · **cấm** mfeStdUrl |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| updatedAt | `2026-11-20T00:10:00.000Z` |
| taskId | `task_4cfdb2c9` |

**Cấm:** invent `api/v1/cong-viec-nhat-ky` · `…/logs` · `…/progress-history` · LogController · ERP.* · `mfeStdUrl` · typed CRUD · Excel/export · ship mock timeline · gộp `cong-viec-trao-doi` / `cong-viec-tien-do` · overwrite peer `mnt-log` / `web-rmms-mnt-log` · raw alert · demo-json fallback · re-scan demo (`GAP-PO-DEMO-RESCAN-01`) · e2e / start:std / Step 4b ở role PO.

## 1. Goal

Màn **Nhật ký công việc** native dual (iOS SwiftUI + Android Compose): từ danh sách công việc (`cong-viec` · icon act.log trên card **Đã hoàn thành**) → push `/cong-viec/nhat-ky?id=` · header WO readonly · section «Nhật ký xử lý» · timeline dọc mốc (tạo · hạn · mô tả · tiến độ · ghi chú · hoàn thành) — **readonly**. Persona: Tuần đường · Hạt · hiện trường. App **chỉ** `{BffBase}/mobile-bff/api/v1/…`. **Cấm** ERP.* · `mfeStdUrl`.

**1 action = 1 feature.** Slug `cong-viec-nhat-ky` = zone `WORK-G`. Header / timeline / empty / retry / back / toast / roHint = **cùng slug** — **cấm** enqueue (`GAP-MOB-ACT-07`). **Không** Primary write CTA.

Entry: parent `cong-viec` act.log · **chỉ** status=`done` → push log · back → `cong-viec` (**GAP-MOB-CVNK-ENTRY-01**).

## 2. changeScope `new_page` · § Delta

| ID | Current | New / PO decision | Surface |
|----|---------|-------------------|---------|
| GAP-MOB-CVNK-NAV-01 | peer `mnt-log` / toast entry | Native `/cong-viec/nhat-ky?id=` từ act.log | screen |
| GAP-MOB-CVNK-DATA-01 | demo / peer ship | GET `{id}` only · derive · empty/error · **cấm** fake | bind |
| GAP-MOB-CVNK-TL-01 | peer timeline | same derive table · newest-first | timeline |
| GAP-MOB-CVNK-HIST-01 | no history API | **CLOSED P1** · derive GetById · DEFER history SA | GAP |
| GAP-MOB-CVNK-URLMAP-01 | URL-MAP list path drift | **PO chốt** live = GetById · SA align map | meta |
| GAP-MOB-CVNK-PACK-01 | peer packKind sheet | **PO chốt list** per BY-URL/STATUS · surface timeline | pack |
| GAP-MOB-CVNK-EXPORT-01 | — | **export: none** · **cấm invent** | pack |
| GAP-MOB-CVNK-ENTRY-01 | — | Entry chỉ `done` · khớp parent cong-viec | entry |
| GAP-MOB-CVNK-CMT-01 | — | Comments = `cong-viec-trao-doi` · **cấm** gộp | scope |

**OUT:** invent LogController · ERP.* · mfeStdUrl · overwrite `mnt-log` / `web-rmms-mnt-log` · composer chat · progress POST · filter/export toolbar · GPS/map.

SSOT visual = Design dual next · frame iOS 390×844 · Android 412×915 · parity copy VN · kit dual.

## 3. DoD (đo được)

1. Dual native zone `WORK-G`: LargeTitle/TopBar «Nhật ký công việc» · back → `cong-viec` · `woHeader` · section «Nhật ký xử lý» · `timeline` · empty/retry · roHint · toast. Shell tab Work **giữ** · in-page `tabs: none` · `filter: none` · `toolbar: none` · `export: none`. **Cấm** Primary write.
2. Prefill: query `?id=` **required** · `GET maintenance/work-orders/{id}` (+ init-data opt) · thiếu id → empty/missingId · **không** GET · **cấm** fake rows.
3. Timeline **client derive** từ `WorkOrderDto` (created · due · description · progress · note · done) · **newest-first** · ICT `formatTimelineAt`.
4. Empty **Chưa có nhật ký** khi missing id / 0 derive · GET fail → toast loadError + retry · offline toast · **cấm** fake.
5. **Không** history API P1 — **cấm** invent `…/logs` (**HIST-01 CLOSED P1** · DEFER SA).
6. **Không** composer — comments = `cong-viec-trao-doi` (**CMT-01**).
7. Status VN map = parent cong-viec SSOT (`new`/`in_progress`/`done`/`cancelled`).
8. Entry reuse parent act.log **done only** → push this screen.
9. Kit dual: LargeTitle/TopBar · card/group · TimelineList · Empty · ghost Button · Toast · **cấm** invent kit · **cấm** raw alert.
10. Typography: label **13** · field **≥16** · title **17**.
11. App chỉ `{BffPrefix}` · token Keychain / Encrypted.
12. Dev (sau): iOS `xcodebuild` dest sim 6.9" · Android `assembleDebug` · BFF `dotnet build` PASS — **cấm** yarn web.
13. QA (sau): Maestro `cong-viec-nhat-ky` · e2e-qa-mobile · store PNG — **cấm** yarn e2e web / start:std.
14. BE: reuse live `WorkOrdersController.GetById` · Step 4b **N/A** · **cấm** ERP.* · **cấm** LogController BFF.
15. Must open bugs **0** · peer cite parity `mnt-log` — **không** overwrite peer artifacts.

## 4. Screens / zones (1 surface)

| Screen id | Zone | Route | Chrome | Notes |
|-----------|------|-------|--------|-------|
| `WORK-G` | `data-zone=WORK-G` · `woHeader` · `timeline` · empty | `/cong-viec/nhat-ky?id=` | LargeTitle + scroll · back only | log owner |

- tabs: **none** · filter: **none** · export: **none** · toolbar: **none**
- reviewUrl: (Design next) · peerStdUrl: — · mfeStdUrl: **cấm**
- Entry: `cong-viec` act.log (done) → this · back → `cong-viec`
- demo: **N/A** · cite web `MntLogPage` zones only

## 5. Action tree (1 action = 1 feature)

```
cong-viec                          ← parent list · act.log (done)
└── cong-viec-nhat-ky              ← THIS · /cong-viec/nhat-ky?id= · WORK-G
    ├── back → cong-viec           ← chrome nav · không enqueue
    ├── woHeader                   ← display bind · cùng slug
    ├── timeline rows              ← derive · cùng slug
    ├── empty / retry / toast      ← feedback · cùng slug
    └── roHint                     ← caption · cùng slug
```

| feature | action | kind | enqueue |
|---------|--------|------|---------|
| `cong-viec-nhat-ky` | Nhật ký xử lý · header + timeline RO | list | **this** `task_4cfdb2c9` |
| `cong-viec` | back / entry act.log | list | **không** (parent) |
| `cong-viec-tien-do` | Cập nhật tiến độ | sheet | **cấm** start / gộp |
| `cong-viec-trao-doi` | Trao đổi | sheet | **cấm** start / gộp |
| `cong-viec-detail` | Chi tiết | sheet | **cấm** start |
| `uoc-luong` | Ước lượng | sheet | **cấm** start |
| `mnt-log` | peer native | sheet/screen | cite only · **cấm** overwrite |
| `web-rmms-mnt-log` | peer MFE | — | cite only · **cấm** overwrite |

## 6. Inventory (controlHint · copy analy)

Nguồn DA control-hint + real-data §A+§B. UNCLEAR = **none**. Hash skip — **cấm** re-scan demo.

| Field | VN | controlHint | Required | Kit | Bind |
|-------|----|-------------|----------|-----|------|
| pageTitle | Nhật ký công việc | LargeTitle / TopBar | * | LinmLargeTitle / LinmTopBar | LOOKUP |
| back | (nav) | Nav back | * | system | → `cong-viec` |
| woCode | (code) | Text | * | card | GET `{id}` |
| woTitle | (title) | Text title | * | card | title\|\|code |
| woStatus | (badge) | Status | * | badge | GET + init · VN map |
| woRouteName | (tuyến) | Text | | caption | GET optional |
| woWorkType | (loại) | Text | | caption | init-data optional |
| sectionLog | Nhật ký xử lý | SectionLabel | * | label | LOOKUP |
| timeline.* | (mốc) | TimelineList | | list | derive P1 · newest-first |
| tlTitle / tlBody / tlAt | (row) | Text | | title/body/caption | derived |
| listLoading | Đang tải… | Loading | * | indicator | GET in-flight |
| listError / offline | (lỗi) | Banner + toast | * | LinmToast | loadError · **cấm** fake |
| empty / emptyTimeline | Chưa có nhật ký | Empty | * | Empty | missing id / 0 row |
| emptyRetry | Thử lại | Button ghost | * | button | reload GET |
| emptyBack | Về danh sách | Button ghost | * | button | → `cong-viec` |
| roHint | Nhật ký chỉ xem… | Caption | * | caption | local |
| missingId | Thiếu mã công việc… | Empty/banner | * | | no GET |
| export / CRUD / POST / logs | — | **OUT** | | — | **cấm invent** |

### Status VN map

| API `status` | VN | chrome |
|--------------|----|--------|
| `new` | Chờ xử lý | warn |
| `in_progress` | Đang xử lý | info |
| `done` | Đã hoàn thành | ok |
| `cancelled` | Đã hủy | gray |

### Timeline derive (P1 · signed fields)

| kind | when | body VN | at |
|------|------|---------|-----|
| `created` | always | Tạo công việc | `CreatedAt` |
| `due` | DueAt set | Hạn: {fmt} | `DueAt` |
| `description` | Description≠"" | Mô tả: {Description} | `CreatedAt` |
| `progress` | %>0 hoặc in_progress/done | Tiến độ hiện tại {n}% | `UpdatedAt` |
| `note` | Note≠"" | {Note} | `UpdatedAt` |
| `done` | status=done | Hoàn thành | `UpdatedAt` |

## 7. Device AC (iOS + Android · dual)

| AC | Device | Pass |
|----|--------|------|
| AC-NAV | both | act.log done → push log · back → cong-viec |
| AC-HDR | both | woHeader shows code/title/status (VN) · optional route/type |
| AC-TL | both | derive rows newest-first · ICT timestamps |
| AC-EMPTY | both | missing id / 0 derive → «Chưa có nhật ký» · retry/back |
| AC-ERR | both | 404/5xx/offline → toast · empty · **không** fake timeline |
| AC-RO | both | **không** composer · **không** progress POST · **không** export |
| AC-KIT | both | kit dual · **cấm** raw UIAlert / Toast improvise |
| AC-AUTH | both | JWT Bearer · unauthorized → session handling parent SSOT |

## 8. API / BFF (cite analy · cấm invent)

| Method | Path | Use |
|--------|------|-----|
| GET | `maintenance/work-orders/{id}` | primary bind header + derive |
| GET | `maintenance/work-orders/init-data` | opt status/workType labels |
| OUT | `…/logs` · progress POST · comments · invent slug API · export | **cấm** |

Prefix: `mobile-bff/api/v1`. DOMAIN: Maintenance. Step 4b: **N/A**.

## 9. CTX / DA inventory

| ID | Path |
|----|------|
| CTX-01 | `docs/context/features/cong-viec-nhat-ky.md` |
| CTX-02 | `docs/context/features/cong-viec.md` (parent entry) |
| CTX-03 | `docs/context/features/mnt-log.md` (peer cite) |
| DA-01..04 | `specs/_data-analy/cong-viec-nhat-ky-{control-hint,bff-endpoints,action-tree,real-data}.md` |
| DEM | **N/A** · Design next dual prototype |
| MAP | `docs/html-to-native-map.md` |
| IOS / AND / BFF / BE | Mobile.iOS · Mobile.Android · Mobile.Bff · WebService |

## 10. Open questions / GAP (không chặn DoR)

| Id | Note | Owner next |
|----|------|------------|
| GAP-MOB-CVNK-HIST-01 | History API DEFER · P1 derive | SA |
| GAP-MOB-CVNK-URLMAP-01 | URL-MAP drift → GetById | SA |
| GAP-MOB-CVNK-PACK-01 | list vs peer sheet — **PO chốt list** | closed PO |
| GAP-MOB-CVNK-ENTRY-01 | done-only entry | Design/Dev verify |
| GAP-MOB-CVNK-CMT-01 | chat sibling | closed scope |

## 11. Handoff → Design

| Field | Value |
|-------|-------|
| phase_from / phase_to | `po` **confirmed** → `design` |
| write | `ui/design.md` · `ui/ux-analy.md` · `prototype/ios/index.html` · `prototype/android/index.html` |
| zones | `WORK-G` · `woHeader` · `timeline` · `emptyState` · `emptyTimeline` |
| hard | `filter: none` · `export: none` · `toolbar: none` · dual kit · **cấm** invent chrome |
| next slash | `/agent-design-mobile` · **cấm** start trong task PO này |
| compact | `handoff/po-compact.md` |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | `2026-11-20T00:10:00.000Z` |
| versionGate | ok |
| contentHash | sha256:cong-viec-nhat-ky-po-requirement-20261120 |
| status | confirmed |
| priorAnalyHash | sha256:cong-viec-nhat-ky-control-hint-20261120 |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
