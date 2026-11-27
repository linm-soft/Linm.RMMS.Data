# Data-analy — controlHint — web-rmms-ph-patrol-inspect

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-patrol-inspect` |
| title | Tuần kiểm |
| packKind | `list` |
| changeScope | `edit_page` |
| mode | `feature_context` |
| status | `done` |
| skillId | `agent-data-analy` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.09.25.2` |
| versionGate | `ok` |
| contentHash | `sha256:0caee8fee6d06115e7b30f5b7a4d33128ee6b5a88a156f496dede6691d92733a` |
| analyzedAt | `2026-11-14T09:15:00.000Z` |
| demo | **N/A** |
| realData | `specs/_data-analy/features/web-rmms-ph-patrol-inspect-real-data.md` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · domain **Patrol** (`patrol/findings` · `patrol/sessions/{id}/reviewed-journal-lines`) · cite Auth · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` · catch-all `MobileApiProxyController` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-patrol-inspect` |
| mfeStdRoute | `/web-rmms-ph-patrol-inspect` |
| productRoute | `/cuc/tuan/tuan-kiem` |
| taskId | `task_8efa931d` |
| phoneFrame | `max-width: 430px` |
| formPattern | Mobile List(+Detail RO) · **không** ERP Modal/Slideout Kind B · **không** master form write · master = no demo |

> Data-analy **đề xuất** controlHint. Design **chốt** control-map + reviewUrl. SA **chốt** DOMAIN-MAP row.  
> Nhãn UI: `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — **cấm** hardcode VN mới trên JSX.  
> **Cấm** nhét phone vào MFE desktop · **cấm** iOS/Android · **cấm** làm nút placeholder khác (chỉ `patrolInspect`) · packet `new_page` / MFE Asset = **sai** → **`edit_page`** · Mobile.

## Sources

| Source | Path | note |
|--------|------|------|
| CTX | `docs/context/features/web-rmms-ph-patrol-inspect.md` | this run · `0caee8fe…` |
| Sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | PH-patrol-inspect · Tuần kiểm |
| Parent | `docs/context/features/web-rmms-layout.md` | hub `…/tuan` placeholder |
| Research | `specs/_data-analy/features/web-rmms-ph-research.md` | findings · reviewed-journal-lines |
| Peer CTX | `docs/context/features/tuan-kiem-context.md` | chuỗi đợt / phiếu / sổ |
| MFE | `WebRmmsActivity/PatrolActivityPage.tsx` · `HubCards.ShotList` · `lookupStatic.ts` · `services/patrol/endpoint.ts` | hub `/cuc/tuan` · item `inspect` **chưa** `to` |
| DOMAIN-MAP | Patrol `patrol` · findings + sessions live | **GAP** slug `web-rmms-ph-patrol-inspect` |
| BFF | Mobile.Bff `mobile-bff/api/v1/patrol/**` | **cấm** Web BFF client |
| Peers | `patrolFindingsEndpoint` · mobile-c / cam-finding · `getReviewedJournalLines` · ph-patrol-road | Live list shape |
| Catalog | LOOKUP_STATIC `web-rmms-activity` · `patrolInspect`/`patrolInspectSub` | giữ nhãn + dòng phụ tờ |

## Screens / zones (ids)

| id | route | surface |
|----|-------|---------|
| PH-00 | phone | frame ≤430 |
| PH-HUB | `/cuc/tuan` | `PatrolActivityPage` · hàng `inspect` · copy `patrolInspect`+`patrolInspectSub` · Nav → list · **bỏ** `placeholder` / `Chưa có màn hình.` |
| PH-TWIN | `/hoat-dong/tuan` · list `/hoat-dong/tuan/tuan-kiem` | cùng nút nếu hàng có (cùng page) |
| PH-01 | `/cuc/tuan/tuan-kiem` top | back → `/cuc/tuan` · title = copy `patrolInspect` |
| PH-02 | search / session picker | Text/Search · đợt `patrolType=Tuần kiểm` (cite sessions RO) → `sessionId` cho findings |
| PH-03 | list | rows findings RO · query `sessionId` (+ status/route/findingKind/page) |
| PH-04 | empty/error | empty copy · toast retry · **cấm** `window.alert` |
| PH-05 | row tap | → detail RO optional |
| PH-06 | sổ lines | `GET …/sessions/{id}/reviewed-journal-lines` RO (cùng đợt) |
| PH-10 | `/cuc/tuan/tuan-kiem/:id` | RO detail finding · back → list |
| PH-AUTH | login gate | `/dang-nhap?next=/cuc/tuan/tuan-kiem` |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

**Out:** nút `patrolRoad` / placeholder anh em · invent PhPatrolInspect* · write APIs P1 · ERP filter bar · native · bare `/tuan-kiem` `/tuan-duong` `/nghiem-thu` `/nhat-ky` `/ban-do` `/phan-anh` `/tai-san/danh-sach` từ hub.

## ControlHint inventory

| uiField | screen | controlHint | catalogKind / notes |
|---------|--------|-------------|---------------------|
| phoneFrame | PH-00 | Layout | `max-width: 430px` |
| hub.patrolInspect | PH-HUB | Button/Nav | LOOKUP `patrolInspect`/`patrolInspectSub` · → `/cuc/tuan/tuan-kiem` · **cấm** giữ pending |
| hub.twin | PH-TWIN | Button/Nav | cùng wire nếu `/hoat-dong/tuan` có hàng |
| navBack | PH-01 | Button/Nav | → `/cuc/tuan` |
| pageTitle | PH-01 | Text RO | copy `patrolInspect` |
| sessionPicker | PH-02 | Select/List | cite `GET patrol/sessions?patrolType=Tuần kiểm` · cung cấp `sessionId` |
| search | PH-02 | Text/Search | optional filter client / status·route cite |
| listRow | PH-03 | ListRow | code/kind/status/km/hangMuc/dueAt (+ route) · `GET findings?sessionId=` |
| list.pager | PH-03 | Pager | `page`/`pageSize` |
| journalLines | PH-06 | ListRow RO | reviewed-journal-lines · khop/lech cite peer |
| emptyState | PH-04 | Empty | LOOKUP / feature catalog |
| errorRetry | PH-04 | Button | reload GET · toast |
| rowTap | PH-05 | Button/Nav | → `/:id` |
| detail.* | PH-10 | Text RO | PatrolFindingDto RO fields |
| auth.gate | PH-AUTH | Navigate | replace login `next=` |
| public.keep | PH-PUBLIC | — | không đổi gate |

## Filter / grid (desktop HARD)

| | |
|--|--|
| LinErpListFilterBar / DES-GRID-* | **N/A** — phone list · **không** Kind B |
| Search | single box / session picker · **cấm** multi-field ERP filter bar |
| Hub filterBar | **N/A** trên PH-HUB |

## GPS

| Màn | Rule |
|-----|------|
| PH-* | **không** bắt GPS |
| Map / finding write peers | cite only · **không** implement trong task |

## UNCLEAR / GAP

| id | Issue | Action |
|----|-------|--------|
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP chưa row `web-rmms-ph-patrol-inspect` | SA thêm · Patrol findings + reviewed-journal-lines · Mobile MFE · **cấm** invent controller |
| GAP-PH-ROUTE-ALIAS | product `/cuc/tuan/tuan-kiem` vs alias `/web-rmms-ph-patrol-inspect` | Design/Dev: alias std → product · hoặc mount song song |
| GAP-PH-SESSION-ID | `GET findings` **require** `sessionId` | P1: picker đợt `patrolType=Tuần kiểm` (cite sessions RO) rồi list findings · **không** invent findings-without-session |
| NOTE-SCOPE | packet queue ghi `new_page` + MFE Asset cwd | **bác** · Delta+STATUS+CTX = `edit_page` · Mobile |
| NOTE-PEER-ROAD | hàng `patrolRoad` cùng hub | **out** · task khác · **cấm** rewire trong slug này |
| NOTE-OLD-ROUTE | bare `/tuan-kiem` = peer field InspectHub | **cấm** mở từ hub placeholder · product path = `/cuc/tuan/tuan-kiem` |
| NOTE-WRITE | POST/PUT/DELETE findings · recheck · sổ ký | **out** P1 · peer cam-finding / tuan-kiem-context |

## Handoff

| Role | Dùng |
|------|------|
| PO | edit_page · 1 nút Tuần kiểm · DoD list RO Live · giữ patrolInspect/Sub · public `/cuc`+hotline |
| Design | Phone 430 · zones PH-* · prototype+reviewUrl · hub→list |
| SA | DOMAIN-MAP row Patrol · Mobile.Bff findings + reviewed-journal-lines · **cấm** invent PhPatrolInspect* · P1 RO only |
| TL/Dev | wire PatrolActivityPage `to` · new list(+detail) · auth next · **cấm** nút placeholder khác |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:0caee8fee6d06115e7b30f5b7a4d33128ee6b5a88a156f496dede6691d92733a` · `rulesVersion=2026.09.25.2` · `analyzedAt=2026-11-14T09:15:00.000Z` · `changeScope=edit_page`
