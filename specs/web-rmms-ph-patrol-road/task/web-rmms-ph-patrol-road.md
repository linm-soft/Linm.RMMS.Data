# Team lead — Task pack — web-rmms-ph-patrol-road

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-patrol-road` |
| title | Tuần đường (PH Patrol Road) |
| packKind | `list` |
| changeScope | `edit_page` |
| formPattern | Mobile List(+Detail RO) · phone ≤430 · **N/A** ERP Kind B / Modal / Slideout |
| lane | `web` · MFE `Linm.Web.RMMS.Mobile` |
| role | `team_lead` · slash `/agent-team-lead` |
| skillVersion | `2026.09.05.03` |
| contentHash | `sha256:a52052e5d673e36782ee6fc90916e7f6e73068d4adfe81c8afbe30d70a833fcb` |
| autoApprove | ON |
| e2eQa | ON (queued → `/agent-qa*` only) |
| taskId | `task_f7160651` |
| writtenAt | `2026-11-14T09:00:00.000Z` |
| nextRole | `dev` |
| prior | data_analy · po · design · sa = **confirmed** |
| design_confirm | `approve` |
| solution_confirm | `approve` |

## Goal (DoD)

1. Hub `/cuc/tuan` (và twin `/hoat-dong/tuan` nếu hàng có): **1 nút** `patrolRoad` + `patrolRoadSub` (LOOKUP / `useFormOptions` `web-rmms-activity`) — **giữ** nhãn+Sub · **bỏ** «Chưa có màn hình.» / placeholder · Nav → `/cuc/tuan/tuan-duong`.
2. Product list `/cuc/tuan/tuan-duong` (+ detail `/:id` RO): Live **GET** `mobile-bff/api/v1/patrol/sessions?patrolType=Tuần đường&search&page&pageSize` (+ GET `{id}`) · toast retry · **cấm** alert/mock.
3. Auth: chưa token → replace `/dang-nhap?next=<path>` · giữ public `/cuc` + `/cuc/duong-day-nong`.
4. Alias std `/web-rmms-ph-patrol-road` → product (GAP-PH-ROUTE-ALIAS · Dev mount).
5. **Cấm** invent `PhPatrolRoad*` · **cấm** POST/PUT/DELETE P1 · **cấm** ERP.* / Web BFF · **cấm** nút anh em patrolInspect · **cấm** bare old `/tuan-duong` từ hub.

## Constraints / Leave

| Leave | Rule |
|-------|------|
| write P1 | no Create/Edit/Delete API |
| invent entity | no PhPatrolRoad* FE/BE |
| ERP / Web BFF | Mobile.Bff `:5202` only |
| Kind B / DES-GRID / filterBar | N/A |
| GPS / map | Out |
| peer inspect | NOTE-PEER-INSPECT Leave |
| bare old routes | NOTE-OLD-ROUTE Leave |
| hardcode VN labels | LOOKUP `patrolRoad`+`patrolRoadSub` |
| alert() | toast only |

## Routes

| id | path | notes |
|----|------|-------|
| product.list | `/cuc/tuan/tuan-duong` | Live list |
| product.detail | `/cuc/tuan/tuan-duong/:id` | RO detail |
| hub | `/cuc/tuan` | wire 1 nút |
| twin | `/hoat-dong/tuan` (+ list twin nếu hàng) | same 1 nút rule |
| alias.std | `/web-rmms-ph-patrol-road` | → product list (mount) |
| auth | `/dang-nhap?next=` | gate |
| public.keep | `/cuc` · `/cuc/duong-day-nong` | no regress |

**route_confirm:** product paths Design-chốt · alias std **Dev mount required** (GAP-PH-ROUTE-ALIAS RESOLVED Design; implement ở T-06).

## Zones (ids)

`PH-00` · `PH-HUB` · `PH-TWIN` · `PH-01` · `PH-02` · `PH-03` · `PH-04` · `PH-05` · `PH-10` · `PH-STD` · `PH-AUTH` · `PH-PUBLIC`

- reviewUrl: `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/ui/prototype/index.html`
- mfeStdUrl: `http://localhost:9301/web-rmms-ph-patrol-road`
- sheet: `docs/img/layout/home-support.jpg` · `layout-10-11.jpg`

## API (FormMode↔API — SA)

| id | FormMode | Method | Path | notes |
|----|----------|--------|------|-------|
| API-01 | List | GET | `mobile-bff/api/v1/patrol/sessions?patrolType=Tuần đường&search&page&pageSize` | Live · AllowedPatrolTypes |
| API-02 | Detail RO | GET | `mobile-bff/api/v1/patrol/sessions/{id}` | PatrolSessionDto RO |
| API-auth | Gate | — | session / `/dang-nhap?next=` | |
| — | Create/Edit | — | **none** | no write |

DOMAIN-MAP: Patrol / sessions · GAP-PH-DOMAIN-MAP **resolved** · entity/migration **none/skip**.

## Inventory → Dev map

| id | controlHint | Dev |
|----|-------------|-----|
| hub.patrolRoad | Button/Nav | T-01 |
| hub.twin | Button/Nav | T-02 |
| list.search | Text/Search | T-03 |
| list.patrolType | Query fixed | T-03 |
| list.row | ListRow RO | T-03 |
| list.pager | page/pageSize | T-03 |
| empty/error | Empty+retry toast | T-03 |
| detail.* | Text RO | T-04 |
| auth.gate | Navigate | T-05 |
| alias.std | Route mount | T-06 |
| public.keep | — | T-05 / regression |

## Tasks (T-*)

### T-01 — Hub wire `/cuc/tuan` (PH-HUB)

- **Owner:** FE Dev · **deps:** —
- Wire nút LOOKUP `patrolRoad` + `patrolRoadSub` (`useFormOptions` / `web-rmms-activity`).
- **Bỏ** placeholder «Chưa có màn hình.» · **giữ** Sub.
- `onClick` / Nav → `/cuc/tuan/tuan-duong`.
- **Cấm** thêm nút anh em (patrolInspect) · **cấm** bare old route từ hub.
- AC: AC-G01 · AC-G02 · zones PH-HUB.

### T-02 — Twin hub `/hoat-dong/tuan` (PH-TWIN) — nếu hàng có

- **Owner:** FE Dev · **deps:** T-01
- Cùng rule 1 nút + Sub · Nav → twin list path nếu hàng có (parity Design).
- Skip có note nếu twin row absent (document in implement).
- AC: AC-G01 twin · PH-TWIN.

### T-03 — List Live `/cuc/tuan/tuan-duong` (PH-01..05)

- **Owner:** FE Dev · **deps:** T-01
- Screen Mobile List ≤430 · search + pager · query `patrolType=Tuần đường`.
- Call **API-01** Live · row RO: code / route / status / date / user.
- Empty + error + **toast retry** · **cấm** alert / mock / invent DTO.
- Labels LOOKUP — no hardcode VN ngoài LOOKUP_STATIC.
- AC: AC-G03..G08 · PH-01..05.

### T-04 — Detail RO `/:id` (PH-10)

- **Owner:** FE Dev · **deps:** T-03
- GET **API-02** · bind `PatrolSessionDto` RO fields per design/control-hint.
- Back → list · no edit controls.
- AC: AC-G09 · PH-10.

### T-05 — Auth gate + public keep (PH-AUTH · PH-PUBLIC)

- **Owner:** FE Dev · **deps:** T-03
- Chưa token trên list/detail/hub protected → replace `/dang-nhap?next=<encoded path>` (default next list).
- **Không** regress `/cuc` + `/cuc/duong-day-nong`.
- AC: AC-G10 · AC-G11.

### T-06 — Mount alias std → product (PH-STD)

- **Owner:** FE Dev · **deps:** T-03
- Route `/web-rmms-ph-patrol-road` → same list component as product (redirect hoặc element share).
- mfeStdUrl `http://localhost:9301/web-rmms-ph-patrol-road` usable for QA later.
- AC: AC-G12 · GAP-PH-ROUTE-ALIAS closed in code.

### T-07 — Quality / Leave gate (checklist)

- **Owner:** FE Dev · **deps:** T-01..T-06
- Verify Leave table · no ERP.* import · Mobile.Bff client only · no write handlers · no Kind B filter bar · no GPS.
- Align implement notes + STATUS when Dev done.
- AC: Leave § · DoD full.

## Acceptance (from PO AC-G01..G12 — cite)

| AC | Summary |
|----|---------|
| AC-G01 | Hub 1 nút patrolRoad+Sub · bỏ pending |
| AC-G02 | Nav → `/cuc/tuan/tuan-duong` |
| AC-G03 | List Live GET patrolType=Tuần đường |
| AC-G04 | search query Live |
| AC-G05 | pager page/pageSize |
| AC-G06 | row RO fields |
| AC-G07 | empty state |
| AC-G08 | error + toast retry · cấm alert |
| AC-G09 | detail RO GET {id} |
| AC-G10 | auth next= |
| AC-G11 | public /cuc + hotline keep |
| AC-G12 | alias std → product |

## Out of scope (Dev **không** làm)

- BE new API / migration / invent PhPatrolRoad*
- Write forms · peer patrolInspect · GPS/map · Kind B grid
- E2E / `yarn start:std` / `yarn build` (QA role)
- Demo HTML ship

## Handoff → Dev

| Field | Value |
|-------|-------|
| implement write | `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/implement/web-rmms-ph-patrol-road.md` |
| MFE cwd | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| BE | `D:/AI-QLBD/Linm.RMMS.WebService` · Mobile.Bff · **cấm ERP.*** |
| design | `specs/web-rmms-ph-patrol-road/ui/design.md` · prototype reviewUrl |
| solution | `specs/web-rmms-ph-patrol-road/be/solution-discovery.md` |
| compact | `handoff/team_lead-compact.md` |
| STATUS | update step 3 **confirmed** → step 4 **in_progress** when Dev starts |

## Full paths

- requirement: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/po/requirement.md`
- design: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/ui/design.md`
- sa: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/be/solution-discovery.md`
- control-hint: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-patrol-road-control-hint.md`
- real-data: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-patrol-road-real-data.md`
- DOMAIN-MAP: `D:/AI-QLBD/Linm.RMMS.WebService/docs/DOMAIN-MAP.md`
- STATUS: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/STATUS.md`
