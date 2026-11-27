# Real-data bind — org-route-scope (Phân khu lý trình · zone km)

| | |
|---|---|
| feature | `org-route-scope` |
| packKind | `master` |
| changeScope | `new_page` (lớp gán mới · peers live giữ) |
| status | `done` |
| taskId | `task_fe83a3c0` (prev `task_8a74dc46`) |
| prefix | peers + zone **live** `web-bff/api/v1/integration` → API `api/v1/integration` · zone resource `org-route-scopes` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Master` |
| mfeStdUrl | `http://localhost:9301/org-route-scope` (std harness) · app `:9318/mas/phan-khu` |
| mfeStdRoute | `/mas/phan-khu` (**live**) · std alias `/org-route-scope` |
| map | `none` (catalog list/form · LRS SearchInput 3 bước — **cấm** invent map canvas) |
| demo | **N/A** (`master-catalog-no-demo.md`) |
| contentHash | `sha256:0f279ed28e7e71db93ed301ec561046b77597df430421716b74ad34aa9917cb2` |
| headerFingerprint | `sha256:cfa547e6ac238f2cd7bd9ce2021cce31681f62ac71ceb7d3c088e91355ab9b2c` |

## § Delta 2026-11-27 — CTX re-sync (`task_fe83a3c0`)

Hash gate: CTX `81b3c9a5…` → `0f279ed2…` · skill `2026.08.25.01→2026.09.05.03` · rules `2026.08.30.5→2026.11.27.1` → **regen delta** (backup `_bk/org-route-scope-20261127/`).

| ID | Prev (2026-08-30) | New | Flag |
|----|-------------------|-----|------|
| RD-API-01 | zone API **GAP** | `OrgRouteScopesController` + BFF **live** — §B2/§B3 bind thật | §A §B **PASS** |
| RD-SEED-01 | **0** nguồn gán | `t6-org-scope` `org_route_scopes.csv` **102** `imported` (handler) · `partner_units.csv` **91** `imported` | sourceKind=`import` |
| RD-SEG-01 | — | `route_segments.csv` **560** `import_segment=false` (GAP-ORS-VP-01) — **cấm** invent `vpOrgCode` | `gap-no-source` (VP) |
| RD-UNIT-01 | assignee VP/SU/PARTNER | Đơn vị = SU + `partner-unit` theo phân công · VP = cột `vpOrgCode` riêng | form-org |
| RD-ROUTE-01 | routeCode | = `RoadRoute.Code` slug (`QL.1`…) · không Guid/IdCode | import + form |

## § Delta Current vs New (`new_page` · `task_8a74dc46`)

| ID | Current | New |
|----|---------|-----|
| Artifacts | draft stubs | §A–§G filled · status **done** |
| Zone page | **0** MFE route `/mas/phan-khu` | Kind B list + form gán · nested đoạn **GAP** |
| Zone API / entity | **0** | SA `Schema_*` · DOMAIN-MAP row · **cấm** invent path live |
| Peer catalogs | org-unit / road-route / partner-unit **live** Integration | **giữ** — cite lookup only |
| Seed gán | dump **gap-no-source** | **0** invented-seed (**GOV-IMP-01/03**) |
| SearchInput org | live **mix** Sở (GAP-ORS-UI-01) | tree DRVN-only · partner SearchInput tách |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `context` | `docs/context/features/org-route-scope.md` | — | version mismatch → gate |
| `context` | `docs/context/20-ORG-STRUCTURE-DRVN.md` | — | org SSOT |
| `context` | `docs/context/24-TUAN-DUONG-DUONG-BO.md` §6 | — | LRS |
| `context` | `docs/context/features/{org-unit,road-route,partner-unit,pavement-section,users,login,import-gov-ssot}.md` | — | peers |
| `import` | `docs/context/seed/org-unit-seed.json` | tree trống | seed job · 60 nodes |
| `import` | `docs/context/features/import-gov-ssot.md` · set `gov-vn` `road_routes` | — | **không** có bảng gán zone |
| `catalog` | `specs/_data-analy/shared-catalogs/INVESTIGATE-CUC2.md` | — | APPROVED A · archive CUC 2 **cấm** production SSOT gán |
| `api` · org-unit **live** | `OrgUnitsController` `api/v1/integration/org-units` (+ `/tree` · `/search` · `/init-data`) | empty tree | toast · **cấm** alert |
| `api` · road-route **live** | `RoadRoutesController` `api/v1/integration/road-routes` | empty list | toast |
| `api` · partner-unit **live** | `PartnerUnitsController` `api/v1/integration/partner-units` | empty list | toast |
| `api` · BFF peers | `…/Integration.Bff/Controllers/*BffController.cs` | — | proxy-only |
| `api` · zone assignment **live** | `OrgRouteScopesController` `api/v1/integration/org-route-scopes` (+ `/search` · `/init-data`) · BFF `OrgRouteScopesBffController` | grid trống | toast · **cấm** mock rows |
| `api` · đoạn child **live** | `…/org-route-scopes/{id}/segments` (GET/POST/PUT/DELETE) | tab đoạn trống | toast |
| `import` · T6 | `data-import/t6-org-scope/` · `org_route_scopes.csv` 102 · `partner_units.csv` 91 · `route_segments.csv` 560 (`import_segment=false`) | — | `REPORT.md` · overlap 0 · unresolved 0 |
| `context` · form/filter | `docs/context/features/org-route-scope-form-org.md` · `org-route-scope-filter-bar.md` | — | thứ tự Khu→VP→ĐV→Tuyến |
| `api` · users assign cite | SPEC login `PUT …/admin/user/{id}/assign-routes` | — | peer · **không** đủ zone CRUD |
| `mfe` · peers | `src/pages/{OrgUnit,RoadRoute,PartnerUnit}ListPage/*` · `services/{orgUnit,roadRoute,partnerUnit}/endpoint.ts` | — | live Kind B |
| `mfe` · zone page **live** | `src/index.tsx` `mas/phan-khu` (+ `/tao-moi` · `/sua` · `/:id`) · `src/services/orgRouteScope/{endpoint,responseModel}.ts` | — | Kind B |
| `domain` | `docs/DOMAIN-MAP.md` L198 `org-route-scope` → Integration | — | DM-01 **closed** |

`sourceCite` = file **có trong repo** (verify 2026-11-27: controller + FE `endpoint.ts` + DTO `responseModel.ts`).

## §B — Bind field (HARD)

### B1 — Lookups peer (live · sameMfe=yes trên peer pages)

| uiField | Label | controlHint | catalogKind | GET | write field | sameMfe |
|---------|-------|-------------|-------------|-----|-------------|---------|
| zoneOrgCode | Khu | SearchInput tree | org-unit | `GET …/org-units/search?kind=REG` · `/tree` | `zoneOrgCode` | cite peer · zone page **gap** |
| routeCode | Tuyến chính | SearchInput | road-route | `GET …/road-routes/search` | `routeCode` | cite peer · filter QUOC_LO/HCM/CAO_TOC |
| assigneeCode (VP/SU) | Đơn vị | SearchInput tree | org-unit | `GET …/org-units/search` | `assigneeCode` | cite · kind VP/SU |
| assigneeCode (PARTNER) | Nhà thầu / Sở | SearchInput | partner-unit | `GET …/partner-units/search` | `assigneeCode` | cite · **tách** tree |

**Prefix map peers (live):**

| Catalog | Operation | Path |
|---------|-----------|------|
| org-unit | Tree / Search / List | `GET /web-bff/api/v1/integration/org-units{/tree,/search,}` |
| road-route | Search / List | `GET /web-bff/api/v1/integration/road-routes{/search,}` |
| partner-unit | Search / List | `GET /web-bff/api/v1/integration/partner-units{/search,}` |

FE cite: `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Master/src/services/{orgUnit,roadRoute,partnerUnit}/endpoint.ts`.

### B2 — Zone assignment grid / form (HARD · **live**)

Thứ tự form (`org-route-scope-form-org.md`): **Khu → VP → Đơn vị → Tuyến** · km `KmFrom/KmTo` giữ.

| uiField | Label | controlHint | catalogKind | GET | write field | sameMfe |
|---------|-------|-------------|-------------|-----|-------------|---------|
| search | Tìm | SearchTextInput | — | `GET /web-bff/api/v1/integration/org-route-scopes?search=` | — | yes |
| zoneOrgCode · zoneOrgName | Khu | SearchInput tree | org-unit REG | list filter · detail (tên JOIN GET) | `zoneOrgCode` | yes |
| routeCode · routeName | Tuyến chính | SearchInput | road-route (`Code` slug) | list filter · detail (tên JOIN GET) | `routeCode` | yes |
| kmFrom | Km từ | Number | — | detail | `kmFrom` | yes |
| kmTo | Km đến | Number | — | detail | `kmTo` | yes |
| effectiveFrom | HL từ | Datetime UTC helpers | — | detail | `effectiveFrom` | yes |
| effectiveTo | HL đến | Datetime UTC helpers | — | detail | `effectiveTo` | yes |
| isActive | Hiệu lực | Switch | — | detail · `init-data.isActiveOptions` | `isActive` | yes |
| (lookup) | Khu tabs | — | — | `GET /web-bff/api/v1/integration/org-route-scopes/init-data` → `zoneCodes` | — | yes |

| Operation | Path (**live** · BFF) | DTO |
|-----------|-----------------------|-----|
| List | `GET /web-bff/api/v1/integration/org-route-scopes` | `OrgRouteScopePagedResult` |
| Search | `GET /web-bff/api/v1/integration/org-route-scopes/search` | `OrgRouteScopeSearchItem[]` (`label` · `isSelectable`) |
| Init | `GET /web-bff/api/v1/integration/org-route-scopes/init-data` | `assigneeKinds` · `zoneCodes` · `isActiveOptions` |
| Detail | `GET /web-bff/api/v1/integration/org-route-scopes/{id}` | `OrgRouteScopeDto` (+ `segments`) |
| Create | `POST /web-bff/api/v1/integration/org-route-scopes` | `CreateOrgRouteScopeRequest` |
| Update | `PUT /web-bff/api/v1/integration/org-route-scopes/{id}` | `UpdateOrgRouteScopeRequest` |
| Delete | `DELETE /web-bff/api/v1/integration/org-route-scopes/{id}` | soft / isActive |

### B3 — Đoạn child (HARD · **live**)

| uiField | Label | controlHint | catalogKind | GET | write field | sameMfe |
|---------|-------|-------------|-------------|-----|-------------|---------|
| parentAssignmentId | Cha | hidden | — | `GET /web-bff/api/v1/integration/org-route-scopes/{id}/segments` | path `{id}` | yes |
| kmFrom · kmTo | Km đoạn | Number | — | segments | `kmFrom` · `kmTo` | yes |
| vpOrgCode · vpOrgName | Văn phòng | SearchInput tree | org-unit VP ⊆ Khu | segments | `vpOrgCode` | yes |
| assigneeKind | Loại ĐV | Dropdown | `init-data.assigneeKinds` (VP·SU·PARTNER) | init-data | `assigneeKind` | yes |
| assigneeCode · assigneeName | Đơn vị | SearchInput | org-unit SU \| partner-unit | peer `/search` | `assigneeCode` | yes |
| isActive | Hiệu lực | Switch | — | segments | `isActive` | yes |

Write: `POST /web-bff/api/v1/integration/org-route-scopes/{id}/segments` · `PUT …/{id}/segments/{segmentId}` · `DELETE …/{id}/segments/{segmentId}`.

### B4 — Consumer cascade (read · cite peers + zone live)

| uiField | controlHint | catalogKind | GET | write | sameMfe |
|---------|-------------|-------------|-----|-------|---------|
| org cascade | SearchInput tree | org-unit | `…/org-units/tree` **live** | filter | peer pages partial |
| routeFilter | SearchInput | road-route | `…/road-routes/search` **live** | filter | peer |
| unitFilter | SearchInput | org-unit SU \| partner-unit | peer `/search` theo phân công | filter | peer |
| zoneOnRoute | SearchInput | org-route-scope | `/web-bff/api/v1/integration/org-route-scopes/search` **live** | filter | consumer chưa wire (OOS) |
| segmentOnZone | SearchInput | segment | `/web-bff/api/v1/integration/org-route-scopes/{id}/segments` **live** | filter | consumer chưa wire · filter/list đoạn **GAP-ORS-CASCADE-01** |

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| org-unit | `…/org-units/search` · `/tree` **live** | `org-unit-seed.json` 60 · DRVN | Dropdown cứng · mix partner vào tree |
| road-route | `…/road-routes/search` **live** | `gov-vn` `road_routes` · INVESTIGATE §3 | free-text · chọn `KM0+000-*` làm tuyến chính |
| partner-unit | `…/partner-units/search` **live** | partner seed · INVESTIGATE §2 | nhét Sở dưới Cục |
| org-route-scope | `/web-bff/api/v1/integration/org-route-scopes{,/search,/init-data}` **live** | `t6-org-scope` `org_route_scopes.csv` **102** (Excel T6) · dump **0** | invented-seed từ dump / `manage_unit` Sở · invent `vpOrgCode` |
| pavement-section | Asset peer | `tbl_rmd` | dùng làm đoạn quản lý zone |

## §D — Map / vẽ

`map: none` — pack master catalog. LRS = Number km + SearchInput 3 bước — **cấm** invent `api/v1/lrs-*` tại role này.

## §E — Progress / vòng đời

`progress: none` — catalog gán Type A · `isActive` + effectiveFrom/To soft window (không workflow trạng thái phức tạp).  
Overlap rule = SA validation (**GAP-ORS-08**) — không state machine.

## §F — Handoff / empty / fail

| Case | Behavior |
|------|----------|
| zone list empty | empty copy VN · **cấm** mock seed che API · **cấm** invent-seed |
| list fail | empty grid · toast |
| lookup peer fail | SearchInput empty · toast |
| zone API lỗi / BFF docker 404 | toast · empty grid (GAP-QA-BFF-DOCKER-01 · local Release BFF OK) |
| đoạn T6 thiếu VP | **không** import đoạn · gán VP tay trên `/mas/phan-khu` (GAP-ORS-VP-01) |
| soft delete | DELETE → inactive / hide |

| Role | Dùng packet |
|------|-------------|
| PO | DoD «màn mở = data thật» · no-demo · open Q GAP-ORS-* · **0** row bịa |
| Design | control-map khớp §B · Kind B `/mas/phan-khu` |
| SA | entity + migration · DOMAIN-MAP · **giữ** peer Integration paths đã cite |
| Dev | wire §B · **cấm** ERP.* · **cấm** `api/v1/rmms/*` · **cấm** invent path |

## §G — Cấm

| ❌ | ✅ |
|----|-----|
| Seed gán từ dump / `manage_unit` Sở | Excel T6 → `t6-org-scope` import · config tay · GAP-ORS-01 partial |
| Invent `vpOrgCode` cho 560 đoạn T6 | `import_segment=false` · gán tay rồi import |
| routeCode = Guid / IdCode | `RoadRoute.Code` slug |
| Nhét km vào `OrgUnit` | Bảng gán zone riêng |
| Mix Sở vào org tree SearchInput | partner-unit SearchInput tách |
| Dùng `pavement-section` làm đoạn quản lý | Đoạn child ⊆ zone |
| Invent API ngoài controller | Cite `OrgRouteScopesController` live |
| DEM / demo-json SSOT | `master-catalog-no-demo.md` |
| ERP.* / `api/v1/rmms/*` | Integration domain |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy |
| skillVersion | 2026.09.05.03 |
| schemaVersion | 2 |
| workflowVersion | 2026.09.19.02 |
| rulesVersion | 2026.11.27.1 |
| contentHash | sha256:0f279ed28e7e71db93ed301ec561046b77597df430421716b74ad34aa9917cb2 |
| headerFingerprint | sha256:cfa547e6ac238f2cd7bd9ce2021cce31681f62ac71ceb7d3c088e91355ab9b2c |
| generatedAt | 2026-11-27T16:58:38Z |
| versionGate | regen |
| taskId | task_fe83a3c0 |

---
<!-- Version meta: skillId=agent-data-analy skillVersion=2026.09.05.03 schemaVersion=2 workflowVersion=2026.09.19.02 rulesVersion=2026.11.27.1 versionGate=regen contentHash=sha256:0f279ed28e7e71db93ed301ec561046b77597df430421716b74ad34aa9917cb2 -->
