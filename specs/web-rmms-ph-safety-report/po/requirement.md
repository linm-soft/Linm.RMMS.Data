# PO — Requirement — web-rmms-ph-safety-report

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-safety-report` |
| title | Báo cáo An toàn giao thông |
| packKind | `list` (confirm) · P1 = hub placeholder · list surface **deferred** |
| changeScope | `edit_page` |
| role | `po` |
| status | `done` |
| skillId | `agent-po` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| contentHash | `sha256:985ab72d3925a35b52925a9db20377f45c41465ffc0bc3379512f03ac6a77829` |
| sourceFormReady | `no` |
| demo | **N/A** |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdRoute | `/web-rmms-ph-safety-report` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-safety-report` |
| productHub | `/cuc/atgt` · twin `/hoat-dong/atgt` |
| productList | `/cuc/atgt/bao-cao` (+ twin) · **deferred P1** |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bff | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` `:5202` · **cấm** Web BFF client |
| phoneFrame | `max-width: 430px` |
| formPattern | Mobile hub placeholder card · **không** ERP Kind B · **không** write |
| prior | data_analy **confirmed** · compact + control-hint + real-data |
| taskId | `task_82bcaa9f` |
| writtenAt | `2026-11-14T12:40:00.000Z` |

> Analy hash-skip PASS · **cấm** re-scan demo. Labels: `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — **cấm** hardcode VN mới.

## § Goal

Giữ đúng 1 nút hub «Báo cáo An toàn giao thông» (`id=report`) trên `SafetyHubPage` ở trạng thái placeholder tới khi có API báo cáo ATGT đủ tờ. Không mở list, không Live bind, không đụng sibling.

## § Scope In / Out

| In | Out |
|----|-----|
| Hub `/cuc/atgt` + twin `/hoat-dong/atgt` · row `report` | Nav / InAppLink → list |
| Giữ LOOKUP `safetyReport` + `safetyReportSub` | Mount `/cuc/atgt/bao-cao` (+ twin) P1 |
| Giữ `data-placeholder="1"` + «Chưa có màn hình.» (`placeholder`) | Bind `GET report/traffic-accidents` as ATGT tờ |
| Auth: chưa token → `/dang-nhap?next=<path>` | Invent SafetyReport*Controller / DTO |
| Public keep: `/cuc` · `/cuc/duong-day-nong` | POST/PUT/DELETE · ERP.* · Web BFF · native |
| Alias review `/web-rmms-ph-safety-report` = hub-focus | Đụng hàng `result` · mock list SSOT · GPS · filterBar Kind B |
| Cite nearest TNGT API as GAP evidence only | Legacy activity routes từ hub |

## § Screens / zones

| id | route | AC focus |
|----|-------|----------|
| PH-00 | phone ≤430 | frame |
| PH-HUB | `/cuc/atgt` | row `report` placeholder + labels |
| PH-HUB-TWIN | `/hoat-dong/atgt` | cùng 1 nút nếu hàng có |
| PH-LIST | `/cuc/atgt/bao-cao` | **deferred** — không AC P1 |
| PH-LIST-TWIN | `/hoat-dong/atgt/bao-cao` | **deferred** |
| PH-STD | `/web-rmms-ph-safety-report` | hub-focus / Design review |
| PH-AUTH | `/dang-nhap?next=` | guest gate khi surface cần token |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | giữ mở |

## § Inventory → AC (controlHint reuse)

| uiField | controlHint | AC |
|---------|-------------|-----|
| hub.report | Placeholder | Hiện nhãn LOOKUP `safetyReport`/`safetyReportSub` · `data-placeholder="1"` · **không** `to` / Nav |
| hub.placeholder | Text RO | Dòng phụ LOOKUP `placeholder` «Chưa có màn hình.» **giữ** |
| hub.result | — | **OUT** — không đụng sibling |
| list.* | — | **N/A P1** deferred |
| auth.gate | Navigate | replace login `next=` |
| public.keep | — | không đổi gate |

## § Grid AC (list pack · desktop)

**N/A** — phone hub · không LinErpListFilterBar · không DES-GRID-* · `{feature}-filter-bar.md` **skip**.

## § Report AC (báo cáo ATGT tờ)

| AC | P1 | Note |
|----|----|------|
| RPT-01 Filter/period bar | **N/A** | list deferred |
| RPT-02 Data table / rows | **N/A** | `sourceFormReady=no` |
| RPT-03 Export | **N/A** | cite only near `…/traffic-accidents/export` ≠ ATGT tờ |
| RPT-04 Live bind ATGT API | **FAIL/N/A** | GAP-PH-SAFETY-REPORT-API · **cấm** bind TNGT as ATGT |
| RPT-05 Hub placeholder keep | **PASS required** | labels + `data-placeholder=1` + no Nav |

P1 DoD = **RPT-05 + hub-only** · full Report AC khi API ATGT đủ tờ + list mount (role sau / task mới).

## § Leave / navigation

| From | Action | Expect |
|------|--------|--------|
| Guest → PH-HUB / PH-STD (auth surface) | enter | `/dang-nhap?next=<path>` |
| Authed hub | tap row `report` | **stay** · không Nav list |
| Public `/cuc` · hotline | enter | **giữ mở** · không đổi |
| Sibling `result` | — | **không đụng** |
| Back / chrome | leave hub | không orphan list route P1 |

## § Auth / public

- Session thiếu → replace `/dang-nhap?next=<encoded path>`.
- Public keep: `/cuc`, `/cuc/duong-day-nong`.
- **Cấm** đổi gate ngoài surface này.

## § API / data (PO cite)

| Item | Rule |
|------|------|
| Live bind P1 | **none** · `sourceFormReady=no` |
| Nearest cite | `GET api/v1/report/traffic-accidents` · Mobile proxy · export · peer DOMAIN `rpt-tngt` — **TNGT ≠ ATGT tờ** |
| Write | **Out** |
| DOMAIN-MAP slug | GAP — SA khi có API đúng |

## § DoD (P1)

1. `changeScope=edit_page` · packKind `list` confirm · 1 nút only.
2. Hub (+ twin nếu có) giữ placeholder + LOOKUP keys tờ.
3. Không mount list · không Nav · không Live bind · không invent BE · không ERP.* / Web BFF.
4. Auth `next=` + public keep.
5. GAP mở: `GAP-PH-SAFETY-REPORT-API` · `GAP-PH-DOMAIN-MAP` · `GAP-PH-ROUTE-ALIAS` · notes sibling/TNGT/scope/old-route.
6. Design nhận zones PH-* · prototype hub-focus + reviewUrl · **không** list UI P1.

## § Handoff Design

- Phone 430 · PH-00…PH-PUBLIC · hub placeholder card (không list).
- Sheet ref: `docs/img/layout/home-support.jpg` · `layout-10-11.jpg`.
- reviewUrl + mfeStdUrl hub-focus.
- **Cấm** prototype list/mock data như Live.

## § Open / GAP (keep)

| id | Action |
|----|--------|
| GAP-PH-SAFETY-REPORT-API | Giữ placeholder · SA/BE surface đúng · cấm invent/bind TNGT-as-ATGT |
| GAP-PH-DOMAIN-MAP | SA row khi có API · cite `rpt-tngt` ≠ safety-report ATGT |
| GAP-PH-ROUTE-ALIAS | Design hub-focus · Dev không mount list P1 |
| NOTE-SCOPE | packet `new_page`+Asset = sai → `edit_page` Mobile |
| NOTE-PEER-SIBLING | `result` out |
| NOTE-NEAR-TNGT | traffic-accidents cite only |
| NOTE-OLD-ROUTE | cấm legacy từ hub |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:985ab72d3925a35b52925a9db20377f45c41465ffc0bc3379512f03ac6a77829` · `rulesVersion=2026.11.14.4` · `changeScope=edit_page` · `sourceFormReady=no` · `packKind=list` · `writtenAt=2026-11-14T12:40:00.000Z`
