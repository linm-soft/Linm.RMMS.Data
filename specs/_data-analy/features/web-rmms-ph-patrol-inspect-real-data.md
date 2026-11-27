# Data-analy — real-data bind — web-rmms-ph-patrol-inspect

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-patrol-inspect` |
| title | Tuần kiểm — Live patrol findings |
| packKind | `list` |
| changeScope | `edit_page` |
| status | `done` |
| taskId | `task_8efa931d` |
| prefix BFF mobile (HARD) | `mobile-bff/api/v1` · host `http://localhost:5202` |
| prefix BFF web (cite only) | `web-bff/api/v1/*` · **không** base client MFE này |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-patrol-inspect` |
| productRoute | `/cuc/tuan/tuan-kiem` |
| domain | Patrol `patrol/findings` · `patrol/sessions/{id}/reviewed-journal-lines` · cite sessions RO picker · cite Auth · **cấm** invent PhPatrolInspect* |
| contentHash | `sha256:0caee8fee6d06115e7b30f5b7a4d33128ee6b5a88a156f496dede6691d92733a` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `2` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.09.25.2` |
| analyzedAt | `2026-11-14T09:15:00.000Z` |
| demo | **N/A** · tờ JPG = visual ref only · **cấm** demo-json / in-app mock SSOT |

## § Scope

| In | Out |
|----|-----|
| Wire hub `/cuc/tuan` hàng `inspect` → list `/cuc/tuan/tuan-kiem` · twin `/hoat-dong/tuan` nếu có · Live GET findings (+ reviewed-journal-lines) RO | Nút `patrolRoad` / placeholder khác · ERP.* · Web BFF · native · POST/PUT/DELETE P1 |
| LOOKUP_STATIC `patrolInspect`/`patrolInspectSub` · bỏ pending trên hàng đã wire · auth `next=` · giữ `/cuc`+hotline | Mock list · hardcode VN · invent PhPatrolInspectController · bare `/tuan-kiem` từ hub |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `context` | `docs/context/features/web-rmms-ph-patrol-inspect.md` | — | — |
| `sheet` | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | — | visual only |
| `research` | `specs/_data-analy/features/web-rmms-ph-research.md` | — | patrol-inspect → findings + reviewed-journal-lines |
| `peer-ctx` | `docs/context/features/tuan-kiem-context.md` | — | chuỗi đợt/phiếu/sổ |
| `mfe` | `PatrolActivityPage` · `HubCards.ShotList` · activity lookup · `patrolFindingsEndpoint` | placeholder → wire | — |
| `api` | `GET patrol/findings` · `GET patrol/sessions/{id}/reviewed-journal-lines` · cite `GET patrol/sessions?patrolType=Tuần kiểm` picker | empty state | toast retry · **cấm** alert |
| `bff` | Mobile.Bff `:5202` · `MobileApiProxyController` → `api/v1/patrol/*` | 503 | retry |
| `domain-map` | Patrol `patrol` · peers mobile-c / cam-finding | — | **GAP** slug row · **cấm ERP.*** |
| `peer` | `patrolFindingsEndpoint` · `getReviewedJournalLines` · ph-patrol-road paths pattern | peer empty | peer toast |
| `catalog` | LOOKUP_STATIC `web-rmms-activity` | — | hardcode VN |
| `demo` | — | N/A | **cấm** mock SSOT |

## §B — Bind field (HARD)

| uiField | Label (key) | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------------|-------------|-------------|-----|-------------|---------|------------|
| hub.patrolInspect | patrolInspect / patrolInspectSub | Button/Nav | LOOKUP_STATIC | — | route `/cuc/tuan/tuan-kiem` | yes | n/a |
| hub.wait | placeholder | — | LOOKUP_STATIC | — | **remove** on wired row | yes | n/a |
| hub.twin | same keys | Button/Nav | LOOKUP_STATIC | — | `/hoat-dong/tuan/tuan-kiem` nếu twin | yes | n/a |
| session.picker | Tuần kiểm đợt | Select/List | service cite | `…/patrol/sessions?patrolType=Tuần kiểm` | `sessionId` | yes | n/a |
| list.search | search/status/route | Text/Search | copy | query cite FindingListQuery | — | yes | n/a |
| list.sessionId | sessionId | Query **required** | — | `…/patrol/findings?sessionId=` | — | yes | n/a |
| list.code | code | Text RO | — | list item | — | yes | n/a |
| list.findingKind | findingKind | Text RO | — | list item | — | yes | n/a |
| list.status | status | Text RO | — | list item | — | yes | n/a |
| list.km | kmFrom / kmTo | Text RO | — | list item | — | yes | n/a |
| list.hangMuc | hangMuc | Text RO | — | list item | — | yes | n/a |
| list.dueAt | dueAt | Text RO | — | list item | — | yes | n/a |
| list.pager | page/pageSize | Pager | — | query | — | yes | n/a |
| journal.lines | reviewed lines | ListRow RO | — | `GET …/patrol/sessions/{id}/reviewed-journal-lines` | — | yes | n/a |
| detail.* | PatrolFindingDto RO | Text RO | — | `GET …/patrol/findings/{id}` | — | yes | n/a |
| auth.gate | login | Navigate | — | session | `/dang-nhap?next=/cuc/tuan/tuan-kiem` | yes | n/a |

**Live path (HARD):**  
`GET http://localhost:5202/mobile-bff/api/v1/patrol/findings?sessionId={id}&page&pageSize` (+ optional `status` · `route` · `findingKind`)  
`GET http://localhost:5202/mobile-bff/api/v1/patrol/sessions/{id}/reviewed-journal-lines`  
Picker cite: `GET …/patrol/sessions?patrolType=Tuần kiểm&search&page&pageSize` (`PATROL_TYPE_INSPECT` / AllowedPatrolTypes).  
Detail RO: `GET …/patrol/findings/{id}`.  
**Cấm** invent PhPatrolInspect domain · **cấm** ERP.* · **cấm** fake GPS · **cấm** hardcode VN · **cấm** mock list khi BFF GET đã có · **cấm** POST/PUT/DELETE trên slug này (create/update/recheck/feedback/sign = peer out).

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| LOOKUP_STATIC | FE `useFormOptions('web-rmms-activity')` | CTX + tờ · keys `patrolInspect`/`patrolInspectSub` | hardcode VN mới |
| patrol findings | `GET mobile-bff/api/v1/patrol/findings` | patrolFindingsEndpoint · PatrolFindingsController | Dropdown cứng demo |
| findings detail | `GET …/patrol/findings/{id}` | same | invent detail path |
| reviewed journal | `GET …/patrol/sessions/{id}/reviewed-journal-lines` | getReviewedJournalLines | invent sổ controller |
| session picker | `GET …/patrol/sessions?patrolType=Tuần kiểm` | PatrolSessionService.AllowedPatrolTypes | invent type code |
| profile | `GET auth/profile` opt | Auth | invent user API |

## §D — Map / vẽ

| Mục | Ghi |
|-----|-----|
| Engine | **không** trên slug này · peer map/finding write cite only |
| HARD | **cấm** browser MapService · **cấm** Web BFF tile · **cấm** GPS bắt buộc |

## §E — Progress / chrome

| Item | Status |
|------|--------|
| Phone 430 · edit_page · 1 nút Tuần kiểm | PASS (doc) |
| Live GET findings + reviewed-journal-lines (+ sessions picker) | PASS cite API+BFF+endpoint |
| Auth gate + public `/cuc`+hotline | PASS cite |
| Mock / demo SSOT | **FAIL if present** — cấm |
| filterBar Kind B | N/A |
| Write CRUD / recheck / sổ ký | **Out** P1 |

## Handoff

| Role | Dùng |
|------|------|
| PO | Live list RO · no demo · 1 nút |
| Design | zones PH-* · reviewUrl |
| SA | DOMAIN-MAP Patrol row |
| Dev | wire + Live GET · no invent controller |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=2` · `contentHash=sha256:0caee8fee6d06115e7b30f5b7a4d33128ee6b5a88a156f496dede6691d92733a` · `rulesVersion=2026.09.25.2` · `analyzedAt=2026-11-14T09:15:00.000Z` · `changeScope=edit_page`
