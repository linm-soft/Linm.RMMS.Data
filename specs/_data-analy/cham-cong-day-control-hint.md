# Control hint — cham-cong-day (list · `/cham-cong/day/:key`)

| | |
|---|---|
| feature | `cham-cong-day` |
| title | Chi tiết ngày công |
| kind | `list` (BY-URL `/cham-cong/day/:key`) · surface = full screen `#sc-attendance-day` |
| packKind đề xuất | `list` (STATUS · BY-URL) |
| changeScope | `new_page` (native greenfield VN alias · peer EN `attendance-day` · **cấm** typed CRUD) |
| status | **done** |
| taskId | `task_98e5a1d4` |
| autoApprove | `ON` |
| demo | **N/A** · cite peer `#sc-attendance-day` / `DES-MOB-ATT-DAY` · entry hub day row |
| ctx | **peer** `docs/context/features/attendance-day.md` · path `cham-cong-day.md` **MISSING** (alias VN) |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `cham-cong-day` → `/cham-cong/day/:key` · list |
| urlMap | native peer `/field/attendance` day · parent `/cham-cong` · sibling `/cham-cong/log/:id` |
| map | `docs/html-to-native-map.md` · DES-MOB-ATT-DAY |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-20T02:05:00.000Z` |
| thisAction | **Chi tiết ngày công** only · summary + log rows · **không** gộp hub POST · report · supervise GetById |
| parent | `cham-cong` hub · tap 7-day row |
| peer | EN `attendance-day` · siblings `cham-cong-report` · `cham-cong-log` |

**Cấm:** invent `api/v1/attendance-day` · ERP.* · mfeStdUrl · typed CRUD · Excel toolbar/export · demoDays fallback · gộp hub hero/segment/POST · gộp `#sc-supervise*` · Face/NFC · POST/PUT/DELETE trên slug này.

## Skill packet (`/agent-data-analy-mobile`) — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech factors |
| [`cham-cong-day-bff-endpoints.md`](cham-cong-day-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`cham-cong-day-real-data.md`](cham-cong-day-real-data.md) | 6b bind §A–§F |
| [`cham-cong-day-action-tree.md`](cham-cong-day-action-tree.md) | 7 tree + share/reuse |

## § Tab / filter index

| Order | Surface | id | Note |
|-------|---------|----|------|
| 1 | Day detail | `#sc-attendance-day` · `DES-MOB-ATT-DAY` | summary + logs |
| — | Tab | `tabs: none` | shell Tab Tuần đường giữ parent · **không** segment trên detail |
| — | Filter bar | `filter: none` | pack list · **không** filter bar P1 |
| — | Toolbar export | `export: none` | **cấm** Excel / toolbar export |

## § Delta Current vs New (`new_page`)

| ID | Current (native / web) | New (CTX peer + live API) | Surface |
|----|------------------------|---------------------------|---------|
| GAP-MOB-CCD-NAV-01 | EN `attendance-day` · VN slug queue | Dual route `/cham-cong/day/:key` · BY-URL list · same BFF | entry · day |
| GAP-MOB-CCD-SCR-01 | Peer `#sc-attendance-day` · DES-MOB-ATT-DAY | Design pack dual VN + reviewUrl | screen |
| GAP-MOB-CCD-API-01 | GET `patrol/attendance-logs` **DONE** | Reuse · client filter `dayKey` · Step 4b **N/A** · **cấm invent** | data |
| GAP-MOB-CCD-EMPTY-01 | Legacy demo SSOT fallback | Live-only · empty Nghỉ · fail empty+toast · **cấm** demoDays | empty |
| GAP-MOB-CCD-PACK-01 | Peer pack `sheet` · BY-URL **list** | STATUS `list` · PO/Design chốt label surface | meta |
| GAP-MOB-CCD-LOG-01 | Peer P1 toast on log tap | VN BY-URL → push `cham-cong-log` · **cấm** start sibling | nav |

**Không** đổi (OUT): hub hero Chấm vào POST · segment · báo cáo · supervise GetById primary.

## UI control — `#sc-attendance-day` / DES-MOB-ATT-DAY

| Field / zone | controlHint | Kit (iOS + Android cùng turn) | Native |
|--------------|-------------|-------------------------------|--------|
| navBack | BackButton | `LinmTopBar` leading | «Chấm công» / icon-only Android · pop hub |
| title | TopBar title | `LinmTopBar` | «Chi tiết ngày công» |
| dayHero | Text display ≥24 | | nav `dayTitle` |
| dayBadge | Badge | `LinmBadge` | Đủ công / Nghỉ / Đã chấm / Lệch zone |
| rowRange | ListRow | `LinmListRow` | first–last `CheckInAt` |
| rowRoute | ListRow | `LinmListRow` | `Route` · ca nếu có |
| rowCount | ListRow | `LinmListRow` | `{n} lần chấm` |
| sectionLogs | SectionLabel | `LinmSectionLabel` | «Các lần chấm» · hide khi empty |
| logRows | ListRow + badge | `LinmListRow` | time · Route · Status · InZone · tap → log |
| emptyDay | EmptyChrome | `LinmEmptyChrome` | «Không có lần chấm trong ngày» |
| toastErr | Toast | `LinmToast` | GET fail · **cấm** fake ok |

## Fields (day)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| title | Chi tiết ngày công | TopBar | * | static | — |
| dayHero | T7 09/08 | Text | * | nav `dayTitle` / format dayKey | — |
| dayBadge | Đủ công / Nghỉ / … | Badge | * | derived count/InZone | — |
| rowRange | Khoảng giờ | ListRow | * | min/max CheckInAt | 0 → «—» |
| rowRoute | Tuyến · ca | ListRow | | first log Route | missing → «—» |
| rowCount | Số lần chấm | ListRow | * | count | — |
| logTime | HH:mm | ListRow title | * | CheckInAt local | sort asc |
| logSub | QL… · status · vùng | ListRow sub | * | Route · Status · InZone | — |
| logBadge | Trong/Ngoài vùng | Badge | | InZone | optional |

### Badge map (khớp hub aggregate)

| Condition | badge |
|-----------|-------|
| 0 logs day | Nghỉ · idle |
| 1 log | Đã chấm · ok |
| ≥2 logs | Đủ công · ok |
| any `InZone=false` | Lệch zone · warn (optional P1) |

## Tech factors

| Factor | cham-cong-day | Note |
|--------|---------------|------|
| GPS | display only | Readonly Lat/Lng trên log · **không** request location |
| camera | no | |
| offline | yes | GET fail → toast · empty · **cấm** demo SSOT ship |
| map | no | **không** embed map / CTA map P1 |
| biometric | no | |
| token | Keychain / Encrypted | Bearer Mobile.Bff |
| export | **none** | pack list · toolbar theo web = none |
| filter | **none** | client dayKey only |

## Hành vi

| Case | UI |
|------|-----|
| Appear | GET `patrol/attendance-logs` · filter `dayKey` · bind summary + logs |
| Missing dayKey | toast · pop hub |
| GET empty | badge Nghỉ · EmptyChrome · **cấm** demo T7/CN |
| GET fail | empty + toast · screen **mở** · **cấm** fake 200 |
| Missing Route/Status | «—» · **cấm** invent QL.1 / Đúng tuyến |
| Tap log row | push `cham-cong-log` / `/cham-cong/log/:id` · **cấm** start sibling task |
| Back | pop `cham-cong` / `#sc-attendance` |

## Không có trên slug `cham-cong-day` (cấm gộp)

| Surface | Lý do |
|---------|--------|
| Hub hero / segment / POST Chấm vào | owner `cham-cong` |
| `#sc-supervise*` / GetById primary | feature riêng · **≠** aggregate ngày |
| `cham-cong-report` | sibling unique |
| Excel / toolbar export | **cấm** |
| Dedicated `/attendance-day` API | MISSING · **cấm invent** |

## UNCLEAR

**none** trên path GET live + client filter. Open Q = packKind BY-URL `list` vs peer `sheet` label — PO/Design · **không** bịa path BE. CTX `cham-cong-day.md` MISSING → peer `attendance-day.md`.

## Handoff → PO

| Field | Value |
|-------|-------|
| DoD | Hub day row → push detail · GET list filter dayKey · summary + logs · live-only · tap log → cham-cong-log |
| Gaps | NAV-01 · SCR-01 · API-01 · EMPTY-01 · PACK-01 · LOG-01 |
| OUT | invent path · ERP.* · mfeStdUrl · POST check-in · GetById primary |
| Next | PO `po/requirement.md` · **cấm** start Design/Dev trong task data_analy |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | `2026-11-20T02:05:00.000Z` |
| versionGate | rechecked |
| contentHash | sha256:cham-cong-day-control-20261120 |
| taskId | `task_98e5a1d4` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 versionGate=rechecked -->
