# Data-analy — controlHint — org-route-scope (Phân khu lý trình · zone km)

| Field | Value |
|-------|-------|
| feature | `org-route-scope` |
| packKind | `master` |
| mode | `feature_context` (queue `roleOnly=data_analy` · **no Excel raw** · **DEM N/A** · CTX P0 + peer master live) |
| changeScope | `new_page` (lớp gán zone km mới — **không** reopen CRUD `org-unit` / `road-route` / `partner-unit` đã `done`) |
| status | `done` |
| skillId | `agent-data-analy` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.27.1` |
| versionGate | `regen` (autopilot `version_mismatch_action=regen` · backup `_bk/org-route-scope-20261127/`) |
| contentHash | `sha256:0f279ed28e7e71db93ed301ec561046b77597df430421716b74ad34aa9917cb2` |
| headerFingerprint | `sha256:cfa547e6ac238f2cd7bd9ce2021cce31681f62ac71ceb7d3c088e91355ab9b2c` |
| analyzedAt | `2026-11-27T16:58:38Z` |
| cluster | — (CTX + INVESTIGATE + seed DRVN + peer live Integration · import set `t6-org-scope` (Excel T6.2026 → CSV) — **không** re-cluster Excel) |
| taskId | `task_fe83a3c0` (prev `task_8a74dc46`) |
| autoApprove | `ON` |
| realData | `specs/_data-analy/features/org-route-scope-real-data.md` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · domain **Integration** (đề xuất SA) · **cấm ERP.*** |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Master` · `ui_repo_confirm` locked Master |
| mfeStdUrl | `http://localhost:9301/org-route-scope` (std harness) · app `:9318/mas/phan-khu` |
| mfeStdRoute | `/mas/phan-khu` (**live** `src/index.tsx` + `/tao-moi` · `/sua` · `/:id`) · std alias `/org-route-scope` |
| runMode | `full_pipeline` · Autopilot ON · E2E QA OFF (role data_analy) |

> Data-analy **đề xuất** controlHint. Design **chốt** control-map + prototype. SA **chốt** bảng gán + DOMAIN-MAP row + path API.  
> **Cấm** Dev đoán Text vs SearchInput khi đã có bảng này.  
> **DEM N/A** (`master-catalog-no-demo.md`) — **cấm** đòi DEM-* · **cấm** GOVOne chrome · **cấm** demo-json SSOT.  
> Typography: label **13** · input D14 / M16 (**GAP-TYP-01**).  
> **Cấm** `api/v1/rmms/*` · **cấm** ERP.* · **cấm** invent seed gán từ dump (**GOV-IMP-01/03**).

## Sources

| Source | Path | sha256 / note |
|--------|------|---------------|
| Context | `docs/context/features/org-route-scope.md` | `0f279ed2…` (contentHash · CTX 2026-09-05) |
| Org SSOT | `docs/context/20-ORG-STRUCTURE-DRVN.md` | `3306242c…` |
| LRS | `docs/context/24-TUAN-DUONG-DUONG-BO.md` §6 | peer |
| Seed org | `docs/context/seed/org-unit-seed.json` | 60 nodes · REG-I…IV |
| Investigate | `specs/_data-analy/shared-catalogs/INVESTIGATE-CUC2.md` | `72758524…` (headerFingerprint) · cluster_confirm **A** |
| Peer CTX | `org-unit.md` · `road-route.md` · `partner-unit.md` · `pavement-section.md` · `users.md` · `login.md` · `import-gov-ssot.md` | P0 peers |
| Hub hint | `specs/_data-analy/features/master-control-hint.md` | consumer 2li |
| MFE live peers | `Linm.Web.RMMS.Master` `/mas/co-cau-tc` · `/mas/tuyen-duong` · `/mas/doi-tac` · **`/mas/phan-khu`** | Kind B · zone page **live** |
| BE live peers | `…/Integration/Controllers/{OrgUnits,RoadRoutes,PartnerUnits}Controller.cs` | `api/v1/integration/*` |
| DOMAIN-MAP | `Linm.RMMS.WebService/docs/DOMAIN-MAP.md` L198 | `org-route-scope` → Integration · resource `org-route-scopes` (**GAP-ORS-DM-01 closed**) |
| Form org | `docs/context/features/org-route-scope-form-org.md` | `a6e4f4d9…` · `/rmms-form-input-org-tree` 2026-08-31 |
| Filter bar | `docs/context/features/org-route-scope-filter-bar.md` | `c339cad4…` · Đơn vị = SU + `/mas/doi-tac` |
| Import T6 | `data-import/t6-org-scope/` (`REPORT.md` · `set.manifest.json` `1d657f13…`) | 102 scopes · 560 segments (`import_segment=false`) · 91 partner |
| BE live zone | `…/Integration/Controllers/OrgRouteScopesController.cs` · BFF `OrgRouteScopesBffController.cs` | `api/v1/integration/org-route-scopes` |

Normalized header (zone assignment + đoạn child + consumer cascade):

`zoneOrgCode|routeCode|kmFrom|kmTo|effectiveFrom|effectiveTo|isActive|parentAssignmentId|vpOrgCode|assigneeKind|assigneeCode|cucFilter|zoneFilter|vpFilter|unitFilter|routeFilter|search` (lowercase → `headerFingerprint`)

## § Delta 2026-11-27 — CTX re-sync (`task_fe83a3c0`)

Hash gate: CTX `81b3c9a5…` → `0f279ed2…` + skill/rules lệch → **regen delta** (không skip). Lớp gán đã ship (pipeline review PASS) — delta = cập nhật nguồn data + controlHint VP / Đơn vị / Tuyến.

| ID | Prev artifact (2026-08-30) | New (CTX 2026-08-31 / 09-05 · live) | Surface |
|----|---------------------------|-------------------------------------|---------|
| GAP-ORS-01 | Dump **0** gán · config tay | **partial** — Excel T6 → `t6-org-scope` `org_route_scopes.csv` **102** (REG-I 27 · II 21 · III 28 · IV 26) · overlap **0** · route unresolved **0** · `imported` (handler) | data |
| GAP-ORS-VP-01 (data) | Schema closed | `route_segments.csv` **560** `import_segment=false` — Excel **không** có VP · **cấm** invent `vpOrgCode` · gán tay `/mas/phan-khu` trước import đoạn | data |
| ORS-UNIT-01 | Đơn vị = org-unit VP/SU **hoặc** partner | Đơn vị = SU + **`partner-unit` `/mas/doi-tac`** (91 · seed 13 + Excel 78) theo phân công Khu/VP/Tuyến · **cấm** nhét node VP vào Đơn vị | form · filter |
| ORS-ROUTE-SLUG-01 | routeCode SearchInput | `routeCode` = **`RoadRoute.Code` slug** (`QL.1`, `QL.HCM`…) — **không** Guid · **không** IdCode | form · import |
| ORS-FORM-ORG-01 | form fields rời | `RmmsOrgFormFields` thứ tự **Khu → VP → Đơn vị → Tuyến** · Cục ẩn · đổi Khu clear VP+ĐV+Tuyến · đổi VP clear ĐV · km giữ `KmFrom/KmTo` (`km_skip`) | form |
| GAP-ORS-API-01 · DM-01 | **GAP** SA | **closed** — `org-route-scopes` live (CRUD + `/search` · `/init-data` · `/{id}/segments` CRUD) | BE |
| GAP-ORS-PAGE-01 | **0** route | **closed** — `/mas/phan-khu` list + form page live | MFE |
| GAP-T6-NAMED-LRS | — | P1 — tuyến tránh / nhánh Tây / QL.N2 cũ **không** gán km 0 lên tuyến chính | data |

## § Delta Current vs New (`new_page` · `task_8a74dc46`)

Peers catalog **đã ship**. Feature này = **lớp gán mới** — không sửa CRUD 5 field `org-unit` / `road-route`.

| ID | Current (live 2026-08-30) | New (this pack) | Surface |
|----|---------------------------|-----------------|---------|
| GAP-ORS-HINT-01 | stub `org-route-scope-control-hint.md` | Full controlHint Kind B zone + child đoạn + cascade consumer | data-analy |
| GAP-ORS-REAL-01 | stub `org-route-scope-real-data.md` | §A+§B bind · cite live peers · zone API = **GAP** SA | data-analy |
| GAP-ORS-UI-01 | SearchInput «Đơn vị QL» live **mix** Sở vào cây Cục | Tree `org-unit` **chỉ** DRVN · Sở = `partner-unit` SearchInput riêng | MFE filter peer |
| GAP-ORS-01 | Dump **0** gán Khu↔tuyến km | Config tay / file quản trị · **cấm** invent-seed từ CSV | data |
| GAP-ORS-03 | `OrgUnit` **0** km · **0** FK tuyến | Bảng gán zone (REG-I…IV × route × km) — **không** nhét km vào OrgUnit | SA |
| GAP-ORS-PAGE-01 | MFE **0** route `/mas/phan-khu` | List Kind B + form/grid gán · nested đoạn | Design/Dev |
| GAP-ORS-DM-01 | DOMAIN-MAP thiếu slug `org-route-scope` | SA thêm row → Integration (đề xuất) | SA |
| GAP-ROUTE-01/02 | Dropdown BC chọn `KM0+000-*` như «Tuyến» | Tuyến chính = QUOC_LO/HCM/CAO_TOC · **cấm** mã KM* làm tuyến chính | peer + consumer |

**Không** đổi: peer Kind B CRUD live · seed 60 DRVN · Integration prefixes · leave-confirm · toast not alert · DEM skip · **cấm** Slideout hồ sơ lớn trên catalog peer.

## Kind / zones (handoff Design)

Pack **master** = Kind **B** catalog trên MFE Master host `:9318`. **Không** demo HTML.

| Zone / surface | Pattern | DoD |
|----------------|---------|-----|
| A | Header | title «Phân khu lý trình» — **cấm** Thêm mới trên A |
| B | Toolbar + filter | zone tabs/tree REG-I…IV · search · Tạo dòng gán · Refresh · schema config |
| C | Grid gán | 1 dòng = Khu × tuyến × kmFrom–kmTo · row menu Xem/Sửa/Copy/Lịch sử |
| D | Pagination | flat list gán |
| Form / inline | Modal hoặc inline grid (&lt;10 fields) | SearchInput route · Number km · Datetime hiệu lực · Switch |
| Đoạn (child) | Nested list / tab | ⊆ km zone · assignee VP/SU **hoặc** partner |
| Filter consumer | `LinErpListFilterBar` | Cascade Cục→Khu→VP→Đơn vị→tuyến · **không** date trên catalog |
| SearchInput LRS | 3 bước | Tuyến → zone trên tuyến → đoạn ⊆ zone |

**Skip chrome:** GOVOne · Signed demo · hub nav skin demo.

## Control hint — list filters (Zone B)

| Field key | Label | controlHint | catalogKind | Notes |
|-----------|-------|-------------|-------------|-------|
| search | Tìm kiếm | `SearchTextInput` | text | mã tuyến · tên · zone code |
| zoneOrgCode | Khu (zone) | `SearchInput` tree **hoặc** tabs 4 Khu | **org-unit** | leaf `REG-I`…`REG-IV` — **cấm** gán trên node nhóm `REG` |
| routeCode | Tuyến | `SearchInput` | **road-route** | ưu tiên QUOC_LO / HCM / CAO_TOC — **cấm** `KM0+000-*` |
| isActive | Hiệu lực | `Dropdown` / Switch filter | — | optional |
| effectiveAt | Tại thời điểm | `Date` | — | filter cửa sổ hiệu lực (P1) |

## Control hint — form / dòng gán zone (P0)

| Field key | Label | controlHint | required | Notes |
|-----------|-------|-------------|----------|-------|
| zoneOrgCode | Khu QLĐB | `SearchInput` tree | * | catalogKind=org-unit · kind REG leaf I–IV · thứ tự 1 |
| vpOrgCode | Văn phòng | `SearchInput` tree | * (đoạn) | org-unit kind VP ⊆ Khu · thứ tự 2 · persist segment `VpOrgCode` · đổi Khu → clear |
| assigneeCode | Đơn vị | `SearchInput` | * (đoạn) | SU **hoặc** `partner-unit` theo phân công Khu/VP/Tuyến · thứ tự 3 · persist segment · đổi VP → clear |
| routeCode | Tuyến chính | `SearchInput` | * | catalogKind=road-route · value = `RoadRoute.Code` slug · exclude NHANH/TRANH/GOM mã KM* · thứ tự 4 |
| kmFrom | Km từ | `Number` LRS | * | ≥ 0 |
| kmTo | Km đến | `Number` LRS | * | kmTo > kmFrom · ⊆ extent tuyến khi có |
| effectiveFrom | Hiệu lực từ | `Date` / Datetime UTC | * | «sẽ thay đổi» — bắt buộc |
| effectiveTo | Hiệu lực đến | `Date` / Datetime UTC | * | |
| isActive | Hiệu lực | `Switch` | | |

## Control hint — đoạn child (P0)

| Field key | Label | controlHint | required | Notes |
|-----------|-------|-------------|----------|-------|
| parentAssignmentId | Gán zone cha | hidden | * | ⊆ zone km |
| kmFrom · kmTo | Km đoạn | `Number` | * | ⊆ parent km |
| vpOrgCode | Văn phòng | `SearchInput` tree | * | org-unit VP ⊆ Khu cha · **cấm** invent từ Excel (GAP-ORS-VP-01) |
| assigneeKind | Loại đơn vị | `Dropdown` | * | LOOKUP `init-data.assigneeKinds` (BE: `VP` · `SU` · `PARTNER`) |
| assigneeCode | Đơn vị | `SearchInput` | * | `org-unit` (VP/SU) **hoặc** `partner-unit` theo kind — **cấm** mix Sở vào org tree |

## Control hint — cascade filter consumer (Asset / Patrol / Report / Users)

| Field key | Label | controlHint | catalogKind | Notes |
|-----------|-------|-------------|-------------|-------|
| cucFilter | Cục | `SearchInput` tree | **org-unit** | root DRVN |
| zoneFilter | Khu | `SearchInput` tree | **org-unit** | REG-I…IV · cascade từ Cục |
| vpFilter | Văn phòng | `SearchInput` tree | **org-unit** | VP-*.* dưới Khu |
| unitFilter | Đơn vị | `SearchInput` | **org-unit** (SU) **hoặc** **partner-unit** | theo phân công Khu/VP/Tuyến đối tác · **cấm** trùng node VP · GAP-ORS-UI-01 |
| routeFilter | Tuyến | `SearchInput` | **road-route** | tuyến chính |
| zoneOnRoute | Zone trên tuyến | `SearchInput` | org-route-scope | `GET …/org-route-scopes/search` **live** · 3 bước LRS |
| segmentOnZone | Đoạn | `SearchInput` | org-route-scope-segment | `GET …/{id}/segments` **live** · ⊆ zone |

## Gaps / open Q (handoff PO)

| ID | Severity | Note |
|----|----------|------|
| GAP-ORS-01 | P0 | **partial** 2026-09-05 — Excel T6 → `t6-org-scope` 102 scopes imported · dump vẫn **cấm** · **cấm** suy từ `manage_unit` Sở |
| GAP-ORS-VP-01 | P0 | data — 560 đoạn T6 `import_segment=false` · thiếu VP · **cấm** invent · gán tay rồi import |
| GAP-T6-NAMED-LRS | P1 | Tuyến tránh / nhánh / QL cũ — không gán km 0 lên tuyến chính |
| GAP-ORS-02 | P0 | Tách SearchInput org vs partner (mapped-wrong live) |
| GAP-ORS-03 | P0 | Bảng gán riêng — không nhét km vào `OrgUnit` |
| GAP-ORS-04 | P1 | `RoadRoute` thiếu KmFrom/KmTo catalog — SA: cột catalog vs chỉ trên assignment |
| GAP-ORS-05 | P1 | CSV trộn QL.* với `KM0+000-*` — classify tuyến chính |
| GAP-ORS-06 | P1 | Đoạn quản lý ≠ `pavement-section` |
| GAP-ORS-07 | P1 | `UserRoute`/`ContractRoute` chưa entity — peer login SPEC |
| GAP-ORS-08 | P2 | Overlap km cùng tuyến + cửa sổ hiệu lực — rule SA |
| GAP-ORS-DM-01 | — | **closed** — DOMAIN-MAP L198 Integration |
| GAP-ORS-API-01 | — | **closed** — `api/v1/integration/org-route-scopes` live |

## Handoff

| To | Đủ khi |
|----|--------|
| **PO** | CTX §1–§9 · **no-demo** · controlHint + real-data **cả hai** · open Q GAP-ORS-* |
| Design | Kind B `/mas/phan-khu` · control-map · prototype + reviewUrl · cascade filter |
| SA | DOMAIN-MAP row · `Schema_*` pair bảng gán · unique `(ZoneOrgCode, RouteCode, KmFrom, KmTo, EffectiveFrom)` · overlap rule |
| TL/Dev | T-UI-LIST/FORM + T-BE · source=`Linm.Web.RMMS.Master` · **cấm** ERP.* |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy |
| skillVersion | 2026.09.05.03 |
| schemaVersion | 1 |
| workflowVersion | 2026.09.19.02 |
| rulesVersion | 2026.11.27.1 |
| contentHash | sha256:0f279ed28e7e71db93ed301ec561046b77597df430421716b74ad34aa9917cb2 |
| headerFingerprint | sha256:cfa547e6ac238f2cd7bd9ce2021cce31681f62ac71ceb7d3c088e91355ab9b2c |
| generatedAt | 2026-11-27T16:58:38Z |
| versionGate | regen |
| taskId | task_fe83a3c0 |

---
<!-- Version meta: skillId=agent-data-analy skillVersion=2026.09.05.03 schemaVersion=1 workflowVersion=2026.09.19.02 rulesVersion=2026.11.27.1 versionGate=regen contentHash=sha256:0f279ed28e7e71db93ed301ec561046b77597df430421716b74ad34aa9917cb2 -->
