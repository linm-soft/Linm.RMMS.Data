# Control hint — van-de-checklist (sheet · `/van-de/checklist`)

| | |
|---|---|
| feature | `van-de-checklist` |
| title | [Mobile] Mẫu kiểm tra theo loại tài sản |
| kind | `sheet` |
| packKind đề xuất | `sheet` (BY-URL · STATUS · IncidentChecklistConfig · **cấm** typed Kind A–G / Excel) |
| changeScope | `new_page` (native greenfield · web `IncidentChecklistConfigPage` SSOT · BY-URL sheet · **≠** overwrite create ticks trên `van-de-moi`) |
| status | **confirmed** |
| taskId | `task_39107987` |
| autoApprove | `ON` |
| demo | **N/A** · zone web `INC-CFG` · `data-field=checklist` · `checklist-confirm` · Design dual pending |
| ctx | `docs/context/features/van-de-checklist.md` · peers `van-de.md` · `van-de-moi.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsIncident/IncidentChecklistConfigPage.tsx` |
| webRoute | `/van-de/checklist` |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `van-de-checklist` sheet |
| urlMap | `URL-MAP.md` · `IncidentChecklistConfigPage` · `GET /integration/asset-types` · `/incident/checklist` |
| agent | `agent-data-analy-mobile` · mode `feature_context` |
| at | `2026-11-20T09:18:52.000Z` |
| thisAction | **Admin mẫu checklist theo loại TS** only · pick asset → tabs/lines CRUD · show/reorder · **không** list vấn đề · **không** tick create |
| parent | `van-de` toolbar `btnChecklist` · back → `van-de` |
| peer | `van-de-moi` (GET checklist consumer) · `web-rmms-incident` — **không** overwrite |

**Cấm:** invent `api/v1/van-de*` · ERP.* · Domains/Master · mfeStdUrl · Excel/export toolbar · gộp `van-de` list / `van-de-moi` form ticks · ship mock tabs/lines · Step 4b / MIG ở role này.

## Skill packet (`/agent-data-analy-mobile`) — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech factors |
| [`van-de-checklist-bff-endpoints.md`](van-de-checklist-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`van-de-checklist-real-data.md`](van-de-checklist-real-data.md) | 6b bind §A–§F |
| [`van-de-checklist-action-tree.md`](van-de-checklist-action-tree.md) | 7 tree + share/reuse |

## § Tab / filter / toolbar

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | Sheet→screen | `INC-CFG` · `DES-MOB-INC-CFG` | packKind=`sheet` · phone ≤430 · owns title |
| 2 | Asset pick | `assetSearch` | search + match list · **≠** filter bar |
| 3 | Catalog | `checklist` · tabs | tunnel tabs khi >1 · edit rows |
| 4 | Confirm | `checklist-confirm` | inline draft · Lưu/Hủy |
| — | In-page tabs | `tabs: catalog tabs` | checklist **template** tabs · không shell tab |
| — | Filter bar | `filter: none` | asset search ≠ filter chips |
| — | Toolbar | `toolbar: none` | title + back |
| — | Toolbar export | `export: none` | pack sheet · **cấm invent** |

## § Delta Current vs New (`new_page` · BY-URL sheet)

| ID | Current | New (BY-URL + IncidentChecklistConfigPage) | Surface |
|----|---------|--------------------------------------------|---------|
| GAP-MOB-VDC-NAV-01 | Web `/van-de/checklist` · iOS toast «sắp có» | Native owner slug `van-de-checklist` · dual Design + reviewUrl | sheet→screen |
| GAP-MOB-VDC-PICK-01 | Web asset search + pick | Dual search · fold VN · top 8 · GET asset-types | assetSearch |
| GAP-MOB-VDC-CAT-01 | Web tabs/lines edit | Same inventory · show · rename · reorder · add | checklist |
| GAP-MOB-VDC-DEL-01 | Admin / ADMIN-RMMS / platform id | Same gate · DELETE 403 non-admin | delete |
| GAP-MOB-VDC-API-01 | URL-MAP `/incident/checklist` | Same BFF paths · **cấm** invent | BFF |
| GAP-MOB-VDC-DUAL-01 | Design pending | Dual iOS/Android proto + reviewUrl | dual |
| GAP-MOB-VDC-WIRE-01 | Web endpoint.ts live | Native ApiClient same prefix | wire |

**Không** đổi (OUT): `van-de` list · `van-de-moi` TunnelCheck ticks · detail/chat · invent Excel · typed CRUD Kind A–G.

**Reuse:** `IncidentChecklistConfigPage` wire · `IncidentChecklistController` · Integration asset-types · lookup `incident.cfg.*` · parent `van-de` entry.

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | n/a | config sheet · **không** geo |
| Camera | n/a | |
| Offline | soft | fail write → banner «Không lưu được.» · **cấm** fake 200 / mock catalog |
| Map | n/a | |
| Biometric | n/a | |
| Push | n/a | |
| JWT | **yes** | mọi BFF · delete Admin gate |
| Sessions | n/a | |

## § Demo dual

Cùng flow VN: tìm loại TS → chọn → tải tabs → (thêm tab/line · hiện · sửa · lên/xuống · xóa Admin) → confirm Lưu.  
Demo packet **N/A** → Design `specs/van-de-checklist/ui/prototype/{ios,android}/index.html` · reviewUrl trước Approve.  
Title chrome: «Mẫu kiểm tra theo loại tài sản» · **cấm** invent icon.

## controlHint — `INC-CFG` (`DES-MOB-INC-CFG`)

| Field | VN | controlHint | Size | Kit | Notes |
|-------|----|-------------|------|-----|-------|
| sheetTitle | Mẫu kiểm tra theo loại tài sản | SheetTitle / LargeTitle | 17 | layout | `incident.cfg.title` · owns chrome |
| btnBack | (back) | BackButton | — | | → `van-de` |
| assetLabel | Tìm loại tài sản | SectionLabel | 13 | | `incident.cfg.asset` |
| assetSearch | Tìm loại tài sản | Text search | 13 | | clear asset → query · fold VN |
| assetPickRow | {asset.name} | ListRow press | 16 | | tap → setAsset · load checklist |
| pickHint | Chọn loại tài sản. | Caption | 13 | | khi chưa chọn |
| loading | Đang tải mẫu… | Caption / indicator | 13 | | `incident.cfg.loading` |
| errorBanner | (server msg / Không lưu được.) | Banner | 13 | | Pattern B |
| tabs | {tab.name} | Segment / TabBar | 13–16 | | chỉ khi tabs.length > 1 |
| emptyTabs | Chưa có tab. Thêm tab để bắt đầu. | Empty | 13 | | |
| tabShow | Hiện | Checkbox | — | `#chk-tab-show` | PATCH tab showOnTemplate |
| tabName | {tab.name} | Text | 16 | | |
| btnRenameTab | Sửa | RowAction | 13 | | draft rename-tab |
| btnDeleteTab | Xóa | RowAction danger | 13 | | Admin only · draft delete-tab |
| lineShow | Hiện | Checkbox | — | | PATCH line showOnTemplate |
| lineName | {line.name} | Text | 16 | `data-field=checklist` | |
| btnUp / btnDown | Lên / Xuống | RowAction | 13 | | swap sortOrder · disabled edges |
| btnRenameLine | Sửa | RowAction | 13 | | draft rename-line |
| btnDeleteLine | Xóa | RowAction danger | 13 | | Admin only |
| btnAddTab | Thêm tab | SecondaryButton | 16 | | draft kind=tab |
| btnAddLine | Thêm hạng mục | PrimaryButton | 16 | | cần tab · draft kind=line |
| confirmTitle | Lưu hạng mục này? / Xóa hạng mục này? | SectionLabel | 13 | `checklist-confirm` | |
| confirmName | (input / RO name) | TextField / Text | 16 | | required khi add/rename |
| btnSave | Lưu | PrimaryButton | 16 | | commit · busy lock |
| btnCancel | Hủy | SecondaryButton | 16 | | clear draft |

### Entry (parent chrome — không control riêng slug)

| Field | VN | controlHint | Kit | Notes |
|-------|----|-------------|-----|-------|
| btnChecklist | Mẫu kiểm tra | Toolbar / TextButton | parent `van-de` | → `/van-de/checklist` · iOS copy `inc.list.checklist` |

## UNCLEAR

**none** — CTX created this run · web page + BE `IncidentChecklistController` + URL-MAP closed · demo N/A = Design dual · Step 4b **skip**.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T09:18:52.000Z |
| versionGate | first-write |
| contentHash | sha256:van-de-checklist-ch-20261120 |
| ctxHash | sha256:van-de-checklist-ctx-20261120 |
| demoHash | n/a |
| taskId | `task_39107987` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
