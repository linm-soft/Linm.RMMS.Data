# BFF endpoints — van-de-checklist (Mobile · Mẫu kiểm tra)

| | |
|---|---|
| feature | `van-de-checklist` |
| bff | `Linm.RMMS.Mobile.Bff` · `MobileApiProxyController` catch-all |
| prefix | `mobile-bff/api/v1` |
| downstream | Incident checklist · Integration asset-types |
| backend | `Linm.RMMS.WebService` · DOMAIN-MAP Incident — **cấm ERP.*** |
| changeScope | `new_page` · task `task_39107987` |
| source | CTX `van-de-checklist.md` · URL-MAP `/van-de/checklist` · `IncidentChecklistConfigPage` · `IncidentChecklistController` |
| **cấm** | invent `api/v1/van-de*` · ERP.* · Domains/Master · app `:5101` · DbContext trên BFF |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI / sheet | iOS + Android · BY-URL `van-de-checklist` | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host `:5202` |
| Domain API | IncidentChecklist · AssetTypes | **Không** — proxy |
| Dedicated VanDeChecklistController | **không** | **cấm invent** |

## Table — `INC-CFG` · `DES-MOB-INC-CFG`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Catalog loại TS | GET | `integration/asset-types` | proxy | AssetTypes | assetSearch | **CLOSED** |
| Load mẫu | GET | `incident/checklist?assetTypeCode=` | proxy | IncidentChecklist.Get | after pick | **CLOSED** |
| Thêm tab | POST | `incident/checklist/tabs` | proxy | CreateTab | btnAddTab | **CLOSED** · body `{ assetTypeCode, name }` |
| Sửa / hiện tab | PATCH | `incident/checklist/tabs/{id}` | proxy | PatchTab | rename · show | **CLOSED** · `{ name?, showOnTemplate?, sortOrder? }` |
| Xóa tab | DELETE | `incident/checklist/tabs/{id}` | proxy | DeleteTab | Admin | **CLOSED** · 403 non-admin |
| Thêm hạng mục | POST | `incident/checklist/lines` | proxy | CreateLine | btnAddLine | **CLOSED** · `{ tabId, name }` |
| Sửa / hiện / reorder line | PATCH | `incident/checklist/lines/{id}` | proxy | PatchLine | rename · show · up/down | **CLOSED** |
| Xóa hạng mục | DELETE | `incident/checklist/lines/{id}` | proxy | DeleteLine | Admin | **CLOSED** · 403 |
| Auth / role gate | — | — | — | JWT + packageCode | canDelete | local + 403 |

## Query

`assetTypeCode` (required for GET after pick) · **không** invent filter status/route.

### Client outcome (HARD)

| Outcome | UI |
|---------|-----|
| GET asset-types OK | match list ≤8 · empty → hint pick |
| GET asset-types fail | empty list · **cấm** fake types |
| GET checklist OK | bind tabs/lines · default tab[0] |
| GET checklist fail | banner failText · catalog null |
| Write OK | clear draft · reload GET |
| Write 422 / fail | banner message / «Không lưu được.» |
| DELETE 403 | banner forbidden · hide delete nếu non-admin |

## Có trên domain — **không** thuộc invent / slug UI

| Method | Path | Ghi |
|--------|------|-----|
| * | `api/v1/van-de*` | **cấm invent** |
| * | ERP.* / Domains/Master | **cấm** |
| GET | `incident/incidents` | parent list `van-de` · **OUT** |
| POST | `incident/incidents` | create `van-de-moi` · **OUT** · chỉ GET checklist ticks |

## Verify (Dev/QA — **cấm** data_analy chạy)

```bash
# 401/422 OK · 404 = route missing
curl -s -o /dev/null -w "%{http_code}\n" \
  "http://localhost:5202/mobile-bff/api/v1/incident/checklist?assetTypeCode=TEST"
```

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
| contentHash | sha256:van-de-checklist-bff-20261120 |
| ctxHash | sha256:van-de-checklist-ctx-20261120 |
| taskId | `task_39107987` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
