# Handoff compact — data_analy

schemaVersion: 1
feature: org-route-scope
packKind: master
role: data_analy
status: done
skillVersion: 2026.09.05.03
workflowVersion: 2026.09.19.02
rulesVersion: 2026.11.27.1
contentHash: sha256:0f279ed28e7e71db93ed301ec561046b77597df430421716b74ad34aa9917cb2
headerFingerprint: sha256:cfa547e6ac238f2cd7bd9ce2021cce31681f62ac71ceb7d3c088e91355ab9b2c
taskId: task_fe83a3c0
writtenAt: 2026-11-27T16:58:38Z

## Decisions
- mode: feature_context · DEM **N/A** (master-catalog-no-demo) · CTX P0
- hashGate: CTX `81b3c9a5…`→`0f279ed2…` + skill/rules lệch → `version_mismatch_action=regen` (autopilot) · backup `specs/_data-analy/features/_bk/org-route-scope-20261127/`
- changeScope: new_page (lớp gán đã ship · delta = data T6 + VP/Đơn vị/Tuyến)
- formPattern: Slideout 2 cột (STATUS T-UI-UX-01) · form-org thứ tự **Khu → VP → Đơn vị → Tuyến** · Cục ẩn
- mfe: `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Master` route `/mas/phan-khu` (live) · std `http://localhost:9301/org-route-scope`
- be: `D:/AI-QLBD/Linm.RMMS.WebService` Integration · resource `org-route-scopes` · **cấm** ERP.* / `api/v1/rmms/*`
- open questions: none (autopilot) — xem UNCLEAR

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| zoneOrgCode | Khu QLĐB | SearchInput tree | REG-I…IV leaf · đổi → clear VP+ĐV+Tuyến |
| vpOrgCode | Văn phòng | SearchInput tree | VP ⊆ Khu · segment `VpOrgCode` · đổi → clear ĐV |
| assigneeCode | Đơn vị | SearchInput | SU \| partner-unit `/mas/doi-tac` theo phân công · **cấm** node VP |
| assigneeKind | Loại ĐV | Dropdown | `init-data.assigneeKinds` (VP·SU·PARTNER) |
| routeCode | Tuyến chính | SearchInput | `RoadRoute.Code` slug · **cấm** `KM0+000-*` / Guid / IdCode |
| kmFrom · kmTo | Km | Number LRS | ≥0 · kmTo>kmFrom · đoạn ⊆ cha |
| effectiveFrom/To | Hiệu lực | Datetime UTC helpers | bắt buộc |
| isActive | Hiệu lực | Switch | |
| search | Tìm | SearchTextInput | list |

## Real-data flags
- §A **PASS** — context + import T6 + api live (controller/BFF/FE endpoint + DTO verified 2026-11-27)
- §B **PASS** — B2 zone + B3 segments bind live · B4 consumer cascade: zone/segment API live, consumer wire OOS
- seed: `data-import/t6-org-scope` 102 scopes `imported` · 91 partner `imported` · 560 segments `import_segment=false`

## API (ids only)
- `GET|POST /web-bff/api/v1/integration/org-route-scopes` · `/search` · `/init-data` · `GET|PUT|DELETE /{id}` · `GET|POST /{id}/segments` · `PUT|DELETE /{id}/segments/{segmentId}`
- peers: `org-units{/tree,/search}` · `road-routes/search` · `partner-units/search`

## UNCLEAR
- GAP-ORS-VP-01 (data): 560 đoạn T6 thiếu VP — **cấm** invent · gán tay rồi import
- GAP-ORS-CASCADE-01: filter/list đoạn + lookup tuyến ⊆ cấp trên còn mở
- GAP-T6-NAMED-LRS (P1) · GAP-ORS-04 (P1) · GAP-ORS-07 OOS · GAP-QA-BFF-DOCKER-01 (Ops)

## Full paths (Read only if needed)
- control-hint: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/org-route-scope-control-hint.md`
- real-data: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/org-route-scope-real-data.md`
- context: `docs/context/features/org-route-scope.md` · `org-route-scope-form-org.md` · `org-route-scope-filter-bar.md`
- import: `data-import/t6-org-scope/REPORT.md`
- po/design/sa/task/implement/qa/review: `specs/org-route-scope/{po,ui,be,task,implement,qa,review}/`
