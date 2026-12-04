# Real-data bind — van-de-checklist

| | |
|---|---|
| feature | `van-de-checklist` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · Incident checklist + Integration asset-types |
| changeScope | `new_page` |
| taskId | `task_39107987` |
| status | **confirmed** |
| packKind | `sheet` |
| generatedAt | `2026-11-20T09:18:52.000Z` |

Skill: `example/real-data-bind.md` · **GAP-MOB-REAL-01** · **GAP-MOB-VDC-***

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` asset-types | `GET integration/asset-types` | empty pick + hint «Chọn loại tài sản.» | empty · **cấm** fake types |
| `api` checklist GET | `GET incident/checklist?assetTypeCode=` | emptyTabs copy | banner failText · catalog null |
| `api` checklist write | POST/PATCH/DELETE tabs·lines | — | banner · **cấm** fake 200 |
| `auth` role | profile packageCode / platform id | hide delete | DELETE 403 banner |
| `derived` tab/line sort | sortOrder + name | — | — |

## §B — Bind field (HARD · khớp BFF)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| assetSearch | Tìm loại tài sản | Text search | `asset-type` | GET `integration/asset-types` | pick code | yes | yes |
| assetPickRow | {name} | ListRow | `asset-type` | local filter | setAsset | yes | yes |
| tabs | tab.name | Segment | checklist-tab | GET checklist | tabId local | yes | yes |
| tabShow | Hiện | Checkbox | — | PATCH `…/tabs/{id}` | `showOnTemplate` | yes | yes |
| tabName / rename | tab.name | Text / draft | — | PATCH tabs | `name` | yes | yes |
| btnDeleteTab | Xóa | RowAction | — | DELETE tabs/{id} | — | yes | yes · Admin |
| lineShow | Hiện | Checkbox | — | PATCH `…/lines/{id}` | `showOnTemplate` | yes | yes |
| lineName / rename | line.name | Text / draft | — | PATCH lines | `name` | yes | yes |
| btnUp/Down | Lên/Xuống | RowAction | — | PATCH lines sortOrder | `sortOrder` swap | yes | yes |
| btnDeleteLine | Xóa | RowAction | — | DELETE lines/{id} | — | yes | yes · Admin |
| btnAddTab | Thêm tab | SecondaryButton | — | POST `…/tabs` | `{ assetTypeCode, name }` | yes | yes |
| btnAddLine | Thêm hạng mục | PrimaryButton | — | POST `…/lines` | `{ tabId, name }` | yes | yes |
| confirmName | Nhập tên | TextField | — | local → write | name | yes | yes |

§B path **khớp** `van-de-checklist-bff-endpoints.md` — **không** invent `van-de`.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| `asset-type` | GET `integration/asset-types` | AK32 / Integration | demo-only dropdown |
| checklist tabs/lines | GET `incident/checklist` | BE by assetTypeCode | invent API ngoài path · mock ship |

## §D — Map / vẽ

`map: none` · config sheet · **cấm** invent map endpoint.

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| asset pick | Integration | user | GET asset-types | search → pick |
| catalog | IncidentChecklist | user + reload | GET + writes | tabs/lines |
| draft confirm | local | user | — | checklist-confirm |
| showOnTemplate | BE | toggle | PATCH | checkbox |
| sortOrder | BE | up/down | PATCH swap | reorder |
| delete gate | JWT role | Admin | DELETE | hide / 403 |

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD sheet `/van-de/checklist` · pick+CRUD · Admin delete · dual Design · reviewUrl |
| Design | zones INC-CFG · checklist · checklist-confirm · DES-MOB-INC-CFG · dual proto |
| SA | reuse IncidentChecklistController · asset-types · **không** Step 4b analy |
| Dev iOS+Android | BY-URL owner · same BFF · replace iOS toast stub · peer van-de-moi GET keep |

## Demo rows (Design SSOT only — **cấm** ship fallback)

| Field | Value |
|-------|-------|
| Title chrome | Mẫu kiểm tra theo loại tài sản |
| Asset | (pick live) |
| Tab | (live) · ví dụ Hư/Hỏng |
| Line | (live hạng mục) |
| Toast/banner fail | Không lưu được. |
| Empty tabs | Chưa có tab. Thêm tab để bắt đầu. |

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
| contentHash | sha256:van-de-checklist-rd-20261120 |
| ctxHash | sha256:van-de-checklist-ctx-20261120 |
| taskId | `task_39107987` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
