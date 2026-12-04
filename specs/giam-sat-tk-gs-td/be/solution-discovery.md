# Solution discovery — giam-sat-tk-gs-td (mobile list · journal)

| | |
|---|---|
| feature | `giam-sat-tk-gs-td` |
| packKind | `list` |
| changeScope | `new_page` |
| BY-URL | `/giam-sat/tk-gs-td` |
| lane | native iOS + Android · Mobile.Bff · **cấm** mfeStdUrl / WebView |
| solution_confirm | **approve** (autoApprove) |
| migration | **yes** — `rmms_patrol_check_ins` Receiver* columns (Dev/BE · **không** SA chạy) |
| Step 4b | **REQUIRED** — add `receiver-sign` + `clear` on Patrol · Dev/BE queue · **cấm** SA chạy |
| taskId | `task_bca9a5e4` |

## 1. Goal

Native **Giám sát tuần đường** journal (SuperviseRoadJournalPage SSOT · BY-URL `/giam-sat/tk-gs-td`) — RO bulk check-ins locked `patrolType=Tuần đường` · pageSize **500** · ≤3 pages · sort=asc · filterScope `supervise-road` · chat↔card · group person · summary · receiver-sign sheet. **Không** map · **không** POST check-in mới · **≠** `giam-sat-tuan-duong` list+map · **≠** inspect · **≠** `nhat-ky` / journal-lines.

## 2. Architecture

```
[Home/Field/Cục entry ?from&to&group]
        │ guest? → login
        ▼
[iOS / Android · /giam-sat/tk-gs-td · SUP-JRN-01…09]
  ApiClient.base = {BffBase}/mobile-bff/api/v1
        │ GET  patrol/check-ins?patrolType=Tuần đường&pageSize=500&…
        │ POST patrol/check-ins/receiver-sign
        │ POST patrol/check-ins/receiver-sign/clear
        ▼
[Linm.RMMS.Mobile.Bff · proxy catch-all · không GiamSatTkGsTdController]
        │
        ▼
[Linm.RMMS.WebService · PatrolCheckInsController]
  Route: api/v1/patrol/check-ins · DOMAIN Patrol · **cấm ERP.***
  Search (exists) + ReceiverSign / Clear (ADD · GAP-MOB-GSTJ-SIGN-01)
```

| Layer | Path / note |
|-------|-------------|
| iOS | `Linm.RMMS.Mobile.iOS` · TopBar · Segment chat/card · ThreadBubble · RichCheckinCard · SummaryCell · filter/sign sheets · Empty/Error · CapHint · Toast |
| Android | `Linm.RMMS.Mobile.Android` · cùng kit dual |
| BFF | `Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · proxy only · **không** feature controller |
| BE | `Linm.RMMS.WebService` · Patrol · same API as web SuperviseRoadJournalPage + checkInSign.ts |

## 3. API contract (owner · keep + ADD sign · cấm invent slug)

| Action | Method | App path (no prefix repeat) | Downstream | Notes |
|--------|--------|-----------------------------|------------|-------|
| Load / filter / retry / multi-page | GET | `patrol/check-ins?patrolType=Tuần đường` | `PatrolCheckInsController.Search` | **required lock** · pageSize **500** · sort=asc · ≤3 pages |
| + from/to/group/page | GET | same + query | same | filterScope `supervise-road` |
| Summary | (same GET) | — | `Summary` on paged result | SUP-JRN-06 · group drill |
| Receiver sign | POST | `patrol/check-ins/receiver-sign` | **ADD** `ReceiverSign` | web `signCheckInReceiver` · body below |
| Clear sign | POST | `patrol/check-ins/receiver-sign/clear` | **ADD** `ClearReceiverSign` | body `{ ids }` · ADMIN only |
| Row tap | — | local nav | — | → `/giam-sat/tk-gs-td/:lineId` (detail pending_confirm) |
| Map / export | — | — | — | **OUT** |

### Query (live · GET)

| Param | Type | Note |
|-------|------|------|
| **patrolType** | string | **required lock** = `Tuần đường` (`PATROL_TYPE_ROAD`) · **cấm** empty / omit |
| from / to | yyyy-MM-dd? | range ICT · filter sheet |
| group | string? | `Summary.*.groups[].key` |
| sort | string? | journal = `asc` |
| page / pageSize | int | 1..≤3 · **500** · **≠** road list 20 |
| search / route | — | journal **không** bắt buộc P1 |

### Write body (live · web SSOT `checkInSign.ts` / types)

**POST `receiver-sign`** — `SignPatrolCheckInReceiverRequest`:

| Field | Type | Note |
|-------|------|------|
| note | string | nhận xét |
| signImage | string | data URL / base64 PNG |
| ids | string[] | check-in ids (batch) |
| from / to | string | day range ICT (parity web sheet) |
| grouped | boolean | sign-all scope when grouped |

**Response:** `ApiResponse<PatrolCheckInDto[]>` — updated rows incl. Receiver*.

**POST `receiver-sign/clear`** — `{ ids: string[] }` → same response shape · gate ADMIN package (`canClearReceiverSign`).

### OUT (cấm)

- Invent `api/v1/giam-sat-tk-gs-td*` / feature BFF controller  
- Alternate sign path (≠ `patrol/check-ins/receiver-sign`)  
- POST check-in mới / journal-lines primary trên list owner  
- Call list **without** `patrolType=Tuần đường` hoặc pageSize 20 như road list  
- App gọi `:5101` / WebService trực tiếp  
- ERP.* · web-bff prefix · export API · map tiles on slug  

### Sibling cite (không owner)

| Feature | API | Note |
|---------|-----|------|
| `giam-sat-tuan-duong` | GET check-ins + pageSize 20 + map | peer list+map · **≠** journal |
| `giam-sat` | GET check-ins (type empty) | root |
| `giam-sat-tuan-kiem` | GET check-ins + inspect | peer |
| `giam-sat-tk-gs-td-detail` | GET check-ins / sessions | detail · pending_confirm |
| `nhat-ky` | GET/POST journal-lines | **khác** pack · **không** bind owner |

Source: `specs/_data-analy/giam-sat-tk-gs-td-bff-endpoints.md` · design compact confirmed · web `checkInSign.ts`.

## 4. §B bind (native · sameMobile)

| uiField | Source |
|---------|--------|
| query.patrolType | locked `Tuần đường` every GET |
| query.from/to/group | filter sheet · scope `supervise-road` |
| items[].id / sessionId | `Items[].CheckIn.Id` · `SessionId` |
| cardTitle / personHead | UserDisplayName \|\| UserName |
| khu / vp / phong | KhuName · VanPhongName · PhongName |
| plannedRoute | SessionRouteName / SessionRoute |
| actualChainage | RouteName+chainage / Route |
| weather / issue / handling | derived Content/flags |
| content / checkInAt | Content · CreatedAt |
| photoLocalIds | PhotoLocalIds → FileService thumbs |
| receiverNote / SignImage / Signer* | CheckIn.Receiver* · POST note/signImage · server signer |
| summary.* | Summary.Khu\|VanPhong\|Phong · groups[].Key → `group` |
| totalCount / loaded | TotalCount vs items.length · CapHint |
| viewMode / grouped | local Segment + checkbox |
| signSheet | POST receiver-sign / clear |
| guest / offline | local auth · Error+Retry · **cấm** fake signed/cards |

Full table: `specs/_data-analy/giam-sat-tk-gs-td-real-data.md` §B · §A/B PASS.

## 5. Offline / GPS / auth

| Concern | Decision |
|---------|----------|
| Auth | `hasAccessToken` · guest Empty+CTA login |
| Offline | ErrorState + Retry · **cấm** mock journal / fake signed (GAP-MOB-REAL-02) |
| GPS / map | **none** on journal slug |
| Cache | optional last-success P2 · P1 = live GET |
| Write / sync | receiver-sign + clear only · refresh list after success · toast on fail |

## 6. UI zones → native (Design confirmed)

| Zone | Kit / behavior |
|------|----------------|
| SUP-JRN-01 TopBar | title Giám sát tuần đường · navFilter → sheet |
| SUP-JRN-02 Filter | from/to · scope supervise-road · live GET |
| SUP-JRN-03 Segment | Dòng thời gian / Danh sách · **≠** map |
| SUP-JRN-04 groupPerson | Checkbox · client sort |
| SUP-JRN-06 Summary | Khu/VP/Phòng · tap group |
| SUP-JRN-07/08 rows | ThreadBubble / RichCheckinCard · §B · tap → detail |
| SUP-JRN-05/09 | CapHint · Empty/Error/Retry · guest/offline queries |
| Sign sheet | note + signature pad · POST · clear ADMIN |
| Toast | dual iOS/Android |

- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/ui/prototype/ios/index.html#sc-giam-sat-tk-gs-td`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/ui/prototype/android/index.html#sc-giam-sat-tk-gs-td`

## 7. Gaps / risks

| Id | Severity | Note | Owner next |
|----|----------|------|------------|
| **GAP-MOB-GSTJ-SIGN-01** | **HARD** | BE `PatrolCheckInsController` **GET-only** · web already POSTs `receiver-sign` (+clear) · DTO/entity **thiếu** ReceiverNote / ReceiverSignImage / ReceiverSignerId|Name / ReceiverSignedAt · **ADD** endpoints + columns + map GET · **cấm** invent alternate path | **Dev/BE Step 4b** |
| GSTJ-TYPE | HARD | luôn lock `patrolType=Tuần đường` · pageSize 500 | Dev |
| GSTJ-BULK | P1 | multi-page ≤3 · sort=asc · CapHint | Dev |
| GSTJ-FLT | P1 | scope supervise-road · ≠ road list+map session | Dev |
| GSTJ-DTL | pending_confirm | detail sibling | TL cite |
| GSTJ-PEER | cite | ≠ tuan-duong map · ≠ inspect · ≠ nhat-ky | Dev |
| OFFLINE | P1 AC | Error+Retry · no fake signed | Dev+QA |

**Verify (SA 2026-11-20):** Controller = Search GET only · `PatrolCheckInEntity` / `PatrolCheckInDto` no Receiver* · BFF no dedicated route (proxy) · web `checkInSign.ts` + types SSOT body — GAP **confirmed**.

## 8. Migration / DB

| Item | Value |
|------|-------|
| migration | **yes** — add Receiver* on `rmms_patrol_check_ins` (nullable text/timestamptz · sign image may be text/long) |
| new tables | none |
| DTO/service | extend `PatrolCheckInDto` + Search projection + Sign/Clear service methods |
| seed | optional journal road check-ins · Dev/QA if AC needs ≥1 row |
| Step 4b | **REQUIRED** for sign · Dev/BE · **cấm** SA chạy migration / Step 4b |

## 9. Tasks hint (TL expands)

| Id | Scope |
|----|-------|
| T-GSTJ-BE-SIGN | Step 4b · POST receiver-sign + clear · Receiver* columns · DTO map · ADMIN clear |
| T-GSTJ-IOS-LIST | iOS journal + GET lock type + pageSize 500 + chat/card + group + §B |
| T-GSTJ-AND-LIST | Android dual parity |
| T-GSTJ-FILTER | sheet from/to · summary group · CapHint |
| T-GSTJ-SIGN-UI | sign sheet + clear · toast · refresh |
| T-GSTJ-NAV | row → detail route |
| T-GSTJ-QA | scenarios + e2e-qa-mobile (queued) |

## 10. Confirm

| Gate | Value |
|------|-------|
| design_confirm | approve (prior) |
| solution_confirm | **approve** (autoApprove ON · 2026-11-20T08:50:29.000Z) |
| next | `/agent-team-lead-mobile` · then `/agent-dev-ios` + `/agent-dev-android` (+ BE Step 4b sign) |
| e2eQa | ON — queued `/agent-qa*` only |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T08:50:29.000Z |
| versionGate | ok |
| contentHash | sha256:giam-sat-tk-gs-td-solution-20261120 |
| contentHashPrior | sha256:giam-sat-tk-gs-td-design-20261120 |
| realDataHash | sha256:giam-sat-tk-gs-td-real-data-20261120 |
| taskId | `task_bca9a5e4` |
| status | confirmed |

## Cấm

- ERP.* · invent API · Step 4b / migration **ở SA** · re-scan demo · Write MFE/native · e2e/start:std · start role khác (GAP-PKT-ROLE-01) · map · mfeStdUrl · omit patrolType · pageSize 20

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
