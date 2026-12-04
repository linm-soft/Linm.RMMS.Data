# PO requirement — cuc-tuan-tuan-duong (mobile · list RO)

| Field | Value |
|-------|-------|
| feature | `cuc-tuan-tuan-duong` |
| title | [Mobile] Tuần đường (Cục) |
| role | `po` · `/agent-po-mobile` |
| packKind | **`list`** |
| changeScope | `new_page` |
| lane | `mobile` · native iOS + Android |
| demo | **N/A** |
| status | **confirmed** |
| taskId | `task_8c7ea0ef` |
| prior | data_analy `task_dd1d8417` · **confirmed** · hash skip |
| autoApprove | ON |
| generatedAt | `2026-11-18T23:32:20.000Z` |

**Cấm:** invent `api/v1/cuc-tuan-tuan-duong` · typed CRUD · ERP.* · mfeStdUrl · WebView list · mock rows · export toolbar P1 · fork twin DTO · re-scan demo.

## 1. Goal / DoD P1

Màn native **list RO** `/cuc/tuan/tuan-duong` mở = phiên tuần đường **thật** từ BFF:

- Appear → `GET mobile-bff/api/v1/patrol/sessions?patrolType=Tuần đường&page=1&pageSize=20`
- Search (PH-02) + pager (PH-05) · empty/error + **Thử lại** (PH-04)
- Dual chrome iOS = Android (VN labels)
- Row tap → navigate sibling `cuc-tuan-tuan-duong-detail` (**không** embed · **không** implement detail trong pack này)

## 2. Persona / entry

| | |
|--|--|
| Persona | Cục / PH giám sát tuần đường |
| Entry | Hub `cuc-tuan` (`/cuc/tuan`) tile **Tuần đường** |
| Twin entry | Hub `hoat-dong-tuan` (`/hoat-dong/tuan`) · **same** list surface |
| Back | pop hub Cục tuần / hoạt động tuần |

## 3. Screens / zones (ids)

| Id | Zone | Controls (controlHint) | Notes |
|----|------|------------------------|-------|
| PH-01 | screen | BackButton · NavTitle **Tuần đường** | `data-testid=cuc-tuan-tuan-duong` |
| PH-02 | search | SearchField · TextButton **Tìm** | ph **Tìm mã / tuyến / người tuần** · submit → `search` · page=1 |
| PH-03 | list | List · ListRow | code · route · status Chip · Ngày tuần · Người tuần · KM |
| PH-04 | empty/error | EmptyState · SecondaryButton **Thử lại** | empty OK · fail → toast + retry · **cấm** fake 200 |
| PH-05 | pager | IconButton Trước/Sau · Text Trang {page}/{total} | pageSize **20** |

`tabs: none` trên surface list. Shell Tab giữ. Map / GPS / Camera / Biometric / Push = **n/a**. Offline = GET fail → empty + toast + retry.

### Filter bar (HARD)

- 1 search row only · **không** multi-chip filter P1
- Export CTA = **none**
- Enter / **Tìm** → query `search` · reset page=1

## 4. Action tree (1 action = 1 feature)

```
cuc-tuan (/cuc/tuan)                         ← hub
└── cuc-tuan-tuan-duong                      ← **owner P1** · list RO
    ├── search / pager / empty / retry      ← same-slug chrome · không enqueue
    ├── GET patrol/sessions                 ← bind · không enqueue
    ├── back → cuc-tuan                     ← chrome
    └── row → cuc-tuan-tuan-duong-detail      ← sibling nav only · không start trong task này
```

| feature | action | kind | enqueue |
|---------|--------|------|---------|
| `cuc-tuan-tuan-duong` | Tuần đường list | list | **this pack** |
| `hoat-dong-tuan-tuan-duong` | twin list | list · reuse | **không** (shared_action) |
| `cuc-tuan-tuan-duong-detail` | mở chi tiết | sheet/sibling | **không** từ list pack |
| `cuc-tuan-tuan-kiem` | sibling tuần kiểm | list | **không** từ CTA tuần đường |
| invent export / CRUD | — | — | **không** P1 |

## 5. PO decisions (autoApprove · đóng open Q)

| Q | Decision |
|---|----------|
| Twin ownership | **Owner** = `cuc-tuan-tuan-duong`. Twin `hoat-dong-tuan-tuan-duong` = **reuse same component / BFF** · **cấm** fork · **cấm** re-enqueue twin task. |
| Detail sibling timing | Row tap **nav-only** tới slug `cuc-tuan-tuan-duong-detail` (đã có). **Không** start / implement detail trong pipeline list này. Design wire destination id; Dev stub/nav nếu detail chưa sẵn — **cấm** embed sheet trên list. |
| changeScope | `new_page` · packKind `list` · RO only |
| API | Giữ `GET patrol/sessions` · **cấm invent** resource path |

## 6. Device AC (iOS · Android · dual)

| ID | Given | When | Then |
|----|-------|------|------|
| AC-01 | User trên hub Cục tuần | Tap tile Tuần đường | Mở `/cuc/tuan/tuan-duong` · title **Tuần đường** · PH-01..05 |
| AC-02 | Màn list appear | Load | GET `patrol/sessions?patrolType=Tuần đường&page=1&pageSize=20` · rows thật hoặc empty |
| AC-03 | Có search draft | Tap **Tìm** / Enter | `search` gửi · page=1 · list refresh |
| AC-04 | totalPages > 1 | Tap **Sau** / **Trước** | page đổi · GET lại · label Trang {page}/{total} |
| AC-05 | API 0 rows | Appear / search | Empty **Không có phiên tuần đường phù hợp.** · **không** mock row |
| AC-06 | API fail / offline | Appear / refresh | Error **Không tải được danh sách tuần đường.** + toast · **Thử lại** reload |
| AC-07 | Có ≥1 row | Tap row | Navigate `cuc-tuan-tuan-duong-detail` · **không** CRUD trên list |
| AC-08 | Dual | So iOS vs Android | Cùng VN labels / zones / BFF bind (§B real-data) |
| AC-09 | Twin hub | Mở `/hoat-dong/tuan/tuan-duong` | Same list surface · same GET · **không** fork UI/DTO |
| AC-10 | Back | Tap back | Pop hub Cục tuần / hoạt động tuần |

**OUT AC:** create/edit/delete session · export · filter sheet · ERP · mfeStdUrl · invent list API.

## 7. Real-data bind (cite analy · hash skip)

| uiField | Bind |
|---------|------|
| listHost | GET `patrol/sessions` |
| searchInput / searchBtn | query `search` · submit reload |
| rowCode | `code` |
| rowRoute | `routeName` / `route` |
| rowStatus | `status` Chip |
| rowDate | `plannedDate` / `startedAt` ICT |
| rowUser | userDisplayName / userName / assigneeCode |
| rowKm | `fromKm`–`toKm` |
| pager* | `page` / `totalPages` |
| empty/error/retry | local + reload |

Prefix: `mobile-bff/api/v1`. Write trên list = **OUT**.

## 8. Non-goals / OUT

- POST/PUT/DELETE session · invent `cuc-tuan-tuan-duong` API
- ERP.* · mfeStdUrl · WebView · demo HTML SSOT
- Export toolbar · multi-chip filter P1
- Fork twin · enqueue twin / detail / tuần-kiểm từ pack này
- Re-scan demo / crawl CTX (`GAP-PO-DEMO-RESCAN-01`)

## 9. Handoff → Design

| Field | Value |
|-------|-------|
| Next | `/agent-design-mobile` · `ui/design.md` · `ui/ux-analy.md` · prototype ios/android |
| Zones | PH-01..05 · controlHint CTTD-* từ control-hint |
| reviewUrl | (Design) · peerStdUrl= — · **cấm** mfeStdUrl |
| Must | dual chrome · FilterBar 1-row · **không** export CTA · empty/error states |
| Cite | control-hint · real-data §A+§B · action-tree · requirement này |
| Do **not** | start SA/Dev/QA trong task PO · e2e / start:std |

## 10. Gaps tracked

| ID | Status | Note |
|----|--------|------|
| PEER-TWIN-01 | **closed** (PO) | twin reuse · no enqueue |
| DETAIL-01 | **closed** (PO timing) | nav-only · detail ngoài pack |
| EMPTY-01 | open → Design/Dev | empty + retry · no fake |
| GAP-MOB-CTTD-* | cite analy | NAV/DATA/TWIN/CRUD |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-18T23:32:20.000Z` |
| versionGate | ok |
| analyContentHash | sha256:cuc-tuan-tuan-duong-control-hint-20261118 |
| status | confirmed |
| taskId | `task_8c7ea0ef` |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
