# SA — Solution — cong-viec-nhat-ky (mobile list · Nhật ký công việc)

| Field | Value |
|-------|-------|
| feature | `cong-viec-nhat-ky` |
| title | [Mobile] [Công việc] -> Nhật ký công việc |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_4b82f57d`) |
| changeScope | `new_page` |
| packKind | **`list`** (PO + Design confirm · BY-URL `/cong-viec/nhat-ky` · **≠** overwrite peer `mnt-log` sheet) |
| stack | `native_dual` |
| Feature Kind | **screen** · `DES-MOB-CVNK` · zone `WORK-G` · **cấm** Kind A–G web / Grid / Report / invent tab / `mfeStdUrl` |
| thisAction | **Nhật ký xử lý** `#sc-cv-nhat-ky` only · entry `cong-viec` act.log (status=`done`) · back → `cong-viec` · **cấm** typed CRUD / export / POST invent · **cấm** gộp `cong-viec-tien-do` / `cong-viec-trao-doi` |
| domain | **Maintenance** · `WorkOrdersController.GetById` · **client derive** timeline · **cấm** invent `api/v1/cong-viec-nhat-ky` / `…/logs` / `…/progress-history` |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| prior · design | **confirmed** · `handoff/design-compact.md` · dual `#sc-cv-nhat-ky` · contentHash `sha256:cong-viec-nhat-ky-design-list-20261120a` · `task_39c55563` |
| prior · po | **confirmed** · `handoff/po-compact.md` · `task_4cfdb2c9` |
| prior · data_analy | **confirmed** · compact + `_data-analy/cong-viec-nhat-ky-*` · bffContentHash `sha256:cong-viec-nhat-ky-bff-20261120` / `sha256:maintenance-work-orders-getbyid-proxy-passthrough` · `task_7e536c2e` |
| autoApprove | **ON** |
| e2eQa | ON — queued QA · **cấm** role SA chạy e2e / `yarn start:std` / `mfeStdUrl` |
| versionGate | `ok` |
| requestSource | run packet `task_4b82f57d` · roleOnly=`sa` · `/agent-sa-mobile` |
| taskId | `task_4b82f57d` |
| confirmedBy | agent autoApprove · `task_4b82f57d` |
| updatedAt | `2026-11-20T00:30:00.000Z` |

**Cấm:** invent logs/history path · fork DTO · LogController trên BFF · app `:5101` · parent JSON · ERP.* · `mfeStdUrl` · `localhost`/LAN store (`GAP-SA-STORE-01`) · fake timeline khi GET fail · system alert · Primary write · gộp sibling · Step 4b / migration / e2e ở role SA · Write MFE/native · overwrite peer `mnt-log`.

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` |
| Domain | Maintenance · `WorkOrdersController` · `rmms_work_orders` · `WorkOrderDto` |
| API downstream | **`GET api/v1/maintenance/work-orders/{id}`** (primary) · opt `GET …/init-data` |
| BFF mobile | `MobileApiProxyController` catch-all → `ApiBase` · `maintenance/*` |
| App | iOS `ApiClient` · Android Retrofit · base `{BffBase}/mobile-bff/api/v1` |
| Prefill | nav args (`?id=` · title·code·status) và/hoặc GetById · thiếu `id` → `#banner-missing` · **chặn** fake rows |
| Timeline | **Client derive** từ Signed `WorkOrderDto` · newest-first · **không** history API |
| GPS / Camera / Write | **n/a** · readonly · write = sibling `cong-viec-tien-do` · comments = `cong-viec-trao-doi` |
| Offline | GET fail → toast + empty · **cấm** fake timeline / fake GET 200 |
| Persist BE mới | **không** · Step 4b **N/A** |
| Sibling | entry/back `cong-viec` · peer reuse pattern `mnt-log` · **cấm** re-own list / progress / chat |

### Route decision

| | Choice |
|--|--------|
| Slug | `cong-viec-nhat-ky` → packKind **`list`** · surface **screen** `#sc-cv-nhat-ky` · BY-URL `/cong-viec/nhat-ky` |
| App path P1 read | **`GET maintenance/work-orders/{id}`** · opt init-data |
| App path P1 write | **none** |
| Timeline | client derive · **GAP-MOB-CVNK-HIST-01** CLOSED P1 (DEFER history API) |
| URL-MAP | **GAP-MOB-CVNK-URLMAP-01** CLOSED · truth = GetById (list path drift ignored) |
| Step 4b | **N/A** · **cấm** `/new-endpoint` / `/database-migration` turn SA |

---

## SSOT / anti-duplicate

| Concern | Note |
|---------|------|
| BFF HTTP | catch-all proxy · **cấm** `LogController` / `CongViecNhatKyController` local |
| BE HTTP | `WorkOrdersController` live GetById · **không** `logs` / `progress-history` |
| Response | `ApiResponse<WorkOrderDto>` · header + derive |
| Offline | toast + empty · **no write queue** · **cấm** full-screen block |
| Tabs | Shell Tab 5 **giữ** · pack `tabs: none` · tab **`work`** active |
| Peer | `mnt-log` / `web-rmms-mnt-log` — **reuse pattern** · **không** overwrite artifacts peer |
| Status VN | parent `cong-viec` map · init-data opt labels only |

---

## FormMode ↔ API (REQUIRED)

| FormMode / surface | Method | Path | Persist | Notes |
|--------------------|--------|------|---------|-------|
| Screen `#sc-cv-nhat-ky` · view | GET | `maintenance/work-orders/{id}` | none (readonly) | primary · derive timeline |
| Screen · status labels opt | GET | `maintenance/work-orders/init-data` | none | optional display |
| Timeline UI | — | — | client derive | **cấm** invent logs API |
| Missing id / empty / toast | — | local UI | — | **cấm** fake rows |
| Write progress / comments | — | OUT | — | siblings `cong-viec-tien-do` / `cong-viec-trao-doi` |

---

## API-01: GET /api/v1/maintenance/work-orders/{id}

| | |
|--|--|
| Purpose | Load WO detail → bind `#wo-header` + **client derive** `#timeline` `#sc-cv-nhat-ky` |
| Permission | `maintenance.work-orders.read` (reuse) |
| Tenant | X-Company-Id · companyCode |
| Request | path `id:guid` (`?id=` từ parent) |
| Response | `ApiResponse<WorkOrderDto>` · fields Signed bind dưới |
| Errors | 404 → toast «Không tải được nhật ký» + empty · network → toast + empty · **cấm** fake |
| Form surfaces | Screen `#sc-cv-nhat-ky` FormMode=view |
| Field map | `woHeader.code`→`Code` · `title`→`Title` · `status`→`Status` · `route`→`RouteName` · `type`→`WorkType` · timeline derive từ `CreatedAt`/`DueAt`/`Description`/`ProgressPercent`/`Note`/`UpdatedAt` |
| Context | `docs/context/features/cong-viec-nhat-ky.md` |
| Demo | `specs/cong-viec-nhat-ky/ui/prototype/{ios,android}/index.html` `#sc-cv-nhat-ky` |
| data-import | **N/A** (readonly · no Excel) |
| Sample | live GetById · **cấm** invent rows |
| Migration | **none** · Step 4b **N/A** |
| BFF | `mobile-bff/api/v1/maintenance/work-orders/{id}` proxy passthrough |
| Downstream | `WorkOrdersController.GetById` |

### API-02 (opt): GET /api/v1/maintenance/work-orders/init-data

| | |
|--|--|
| Purpose | Status / workType label options (display only) |
| Form surfaces | optional · **không** thay chrome VN map parent |
| Migration | none |

### WorkOrderDto bind + derive (P1 · newest-first)

| Field | Bind |
|-------|------|
| `Id`/`Code`/`Title` | `#wo-header` |
| `Status`/`RouteName`/`WorkType` | badge / subtitle |
| `CreatedAt`/`DueAt`/`Description`/`ProgressPercent`/`Note`/`UpdatedAt` | `#timeline` derive |
| `TeamName`/`AssigneeName` | opt subtitle |

| row.kind | when | body VN | at |
|----------|------|---------|-----|
| `done` | status=`done` | Hoàn thành | `UpdatedAt` |
| `note` | `Note` non-empty | {Note} | `UpdatedAt` |
| `progress` | `%`>0 hoặc in_progress/done | Tiến độ hiện tại {n}% | `UpdatedAt` |
| `description` | `Description` non-empty | Mô tả: {Description} | `CreatedAt` |
| `due` | `DueAt` present | Hạn: {fmt} | `DueAt` |
| `created` | always | Tạo công việc | `CreatedAt` |

Empty timeline sau derive → `#emptyTimeline` «Chưa có nhật ký» (không fake).

---

## Implement gates (confirm)

| Gate | Decision | Note |
|------|----------|------|
| TZ | **tz_na** | caption time local display từ DTO · không form date edit |
| XCO | **xco_na** | WO scoped current company |
| SHARE | **share_na** | reuse `rmms_work_orders` · **cấm** invent `cong_viec_nhat_ky_*` / parent JSON |
| Offline | screen mở + toast err | **cấm** fake rows · **cấm** full-screen block |
| GPS / Camera / Push | **n/a** | readonly |
| Store | **no new** camera/location claim | **cấm** localhost/LAN · no iPad family `1` claim |
| Step 4b | **N/A** | history API **DEFER** nếu Signed sau |

AskQuestion (autoApprove=ON): `be_repo_confirm`=WebService · `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · `kit_missing_confirm=n/a` · `solution_confirm=approve` · `2026-11-20T00:30:00.000Z`.

---

## Persist gate (no-parent-json-field)

| | |
|--|--|
| Parent JSON | **none** |
| Child tables | **reuse** `rmms_work_orders` — **không** invent history table |
| Client store | screen state · derived timeline · missingId · loadError |
| Migration / T-BE-API / T-BE-MIG | **n/a** P1 · history **DEFER** |

---

## Live vs delta

| Surface | Live | SA P1 |
|---------|------|-------|
| GET `…/work-orders/{id}` | BE + BFF proxy | **Giữ** primary + derive |
| GET init-data | live | optional |
| GET `…/logs` / history | **không** | **Cấm invent** · HIST-01 CLOSED P1 |
| URL-MAP list path | drift | **Ignore** · truth GetById (URLMAP-01 CLOSED) |
| POST progress/complete | live | **OUT** → `cong-viec-tien-do` |
| Screen `#sc-cv-nhat-ky` | Design dual confirmed | **Ship** dual native |
| Entry act.log | done only | push `#sc-cv-nhat-ky` · ENTRY-01 |

---

## Form data analysis

| Screen / FormMode | Fields | Source | Entity |
|-------------------|--------|--------|--------|
| `#sc-cv-nhat-ky` view | `#wo-header` + `#timeline` + `#ro-hint` | nav / GET + derive | WorkOrder |
| Missing / empty / fail | `#banner-missing` / `#empty` / `#toast` | local | — |

| uiField | dtoField | Wire |
|---------|----------|------|
| woHeader.code/title/status/route/type | Code/Title/Status/RouteName/WorkType | nav / GET |
| timeline[].at / body | CreatedAt/DueAt/UpdatedAt + templates | derived |
| empty / bannerMissing / toastErr / roHint | — | local |
| act.log | — | `cong-viec` done → `go('cong-viec-nhat-ky')` |

---

## Navigation / GAP

| Control | P1 |
|---------|-----|
| `cong-viec` act.log (done) | push `#sc-cv-nhat-ky` · `?id=` |
| Back | `go('cong-viec')` |
| Write / composer / siblings | **cấm** |

| GAP | Decision |
|-----|----------|
| GAP-MOB-CVNK-HIST-01 | CLOSED P1 · client derive · DEFER history API |
| GAP-MOB-CVNK-URLMAP-01 | CLOSED · live = GetById (list path drift) |
| GAP-MOB-CVNK-ENTRY-01 | done-only entry từ parent |
| GAP-MOB-CVNK-CMT-01 | OUT → `cong-viec-trao-doi` |
| GAP-MOB-CVNK-PACK-01 | CLOSED (PO) · packKind=list |
| BFF | proxy đủ · **không** dedicated controller |
| STORE | no new camera/location |

---

## Client architecture (TL/Dev)

| Layer | Dual |
|-------|------|
| UI | iOS `Presentation/Features/CongViecNhatKy/*` · Android `presentation/feature/congviecnhatky/*` |
| Use case | `GetWorkOrderUseCase` · `DeriveWorkOrderTimelineUseCase` (peer mnt-log pattern) |
| Repo | peer `cong-viec` / Maintenance GetById |
| Tasks đề xuất | `T-IOS-CVNK` · `T-AND-CVNK` · `T-BE-CVNK-HIST` (DEFER) · T-BFF/MIG **n/a** |

**Cấm** implement ở role SA.

---

## Handoff → TL

| Field | Value |
|-------|-------|
| feature / packKind | `cong-viec-nhat-ky` / **`list`** |
| solution_confirm | **approve** |
| FormMode↔API | view → GET `{id}` · opt init-data · derive · write **none** |
| TZ/XCO/SHARE | tz_na · xco_na · share_na |
| entity/migration | reuse WO · **none** |
| BFF vs API | proxy passthrough · downstream GetById |
| Tasks | `T-IOS-CVNK` · `T-AND-CVNK` · HIST DEFER |
| Next slash | `/agent-tl-mobile` |
| Chain this turn | **không** (roleOnly=`sa` · GAP-PKT-ROLE-01) |
| e2eQa | ON khi QA · **cấm** e2e ở SA |

---

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | `2026-11-20T00:30:00.000Z` |
| versionGate | ok |
| contentHash | sha256:cong-viec-nhat-ky-sa-list-20261120a |
| designContentHash | sha256:cong-viec-nhat-ky-design-list-20261120a |
| bffContentHash | sha256:cong-viec-nhat-ky-bff-20261120 |
| realDataHash | sha256:cong-viec-nhat-ky-real-data-20261120 |
| taskId | `task_4b82f57d` |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
