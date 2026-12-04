# BFF endpoints — phan-anh (Mobile · Phản ánh hiện trường)

| | |
|---|---|
| feature | `phan-anh` |
| bff | `Linm.RMMS.Mobile.Bff` · `MobileApiProxyController` catch-all |
| prefix | `mobile-bff/api/v1` |
| downstream | Incident · Patrol · Integration · Gis · File / AiVision (capture) |
| backend | `Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| changeScope | `new_page` · task `task_f567cb26` |
| source | CTX `phan-anh.md` · URL-MAP IncidentCreatePage · web FieldReflect + IncidentCreate · peers field-reflect |
| **cấm** | invent `api/v1/phan-anh*` · ERP.* · Domains/Master · app `:5101` · DbContext trên BFF |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI / sheet | iOS + Android · BY-URL `phan-anh` | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host `:5202` |
| Domain API | Incident · Patrol · Integration · Gis · File | **Không** — proxy |
| Dedicated PhanAnhController | **không** | **cấm invent** |

## Table — `#FR-REFLECT` · `DES-MOB-FIELD-REFLECT`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Catalog loại TS | GET | `integration/asset-types` | proxy | AssetTypes | pick | **CLOSED** |
| Checklist by asset | GET | `incident/checklist?assetTypeCode=` | proxy | checklist | form known | GAP-MOB-PA-CHK-01 · **cấm** invent CRUD trên slug |
| Prefill ca Đang tuần | GET | `patrol/sessions` | proxy | PatrolSessions | sessionStamp | GAP-MOB-PA-SESS-01 live-only |
| Street near GPS | GET | `gis/streets/search` | proxy | Gis | route stamp | GAP-MOB-PA-GIS-01 |
| Tạo vấn đề | POST | `incident/incidents` | proxy | Incidents.Create | btnCreate | **CLOSED** wire |
| Pin marks sau create | POST | `incident/image-marks` | proxy | image marks | pins | optional |
| Capture upload | POST/PUT | `files/*` · `ai-vision/uploads*` | proxy/File | File / AiVision | PhotoRow | peer anh-vi-tri |
| Detect optional | POST | `ai-vision/detect` | proxy | Detect | capture peer | optional · **không** gộp VIS |
| GPS / camera / kind / draft queue | — | — | — | Device / local | | **không** API |

## Query (sessions)

`search` · `status` · `route` · `page` · `pageSize`  
P1: active «Đang tuần» · `page=1` · `pageSize=50` · **live-only**.

### Client outcome (HARD)

| Outcome | UI |
|---------|-----|
| GET OK + active | bind sessionStamp Route·Km·PatrolType |
| GET OK + empty / no active | empty · toast «Không có ca đang tuần» |
| GET fail | empty · toast «Không tải được ca tuần» · **cấm** itemsOrDemo |

## Create body (P1 · web bind)

| Field | P1 |
|-------|-----|
| `Title` | `{assetName} · {kindLabel}` |
| `RouteName` / `RouteCode` | chainage + street/GPS route |
| `IncidentType` / `Kind` | pill value |
| `HasGps` | `true` khi có fix |
| `Lat` / `Lng` | object pin ưu tiên · else photographer GPS |
| `Severity` | select |
| `Description` | tunnel lines + mô tả |
| `MediaIds` | photo mediaId[] ≤10 |
| `Pins` | objectLat/Lng + tapNx/Ny sidecar |
| `Checks` | `{ kind: Damage, label }` |
| `Status` | `new` · `completed` nếu resolvedOnSite |
| `AssigneeCode` / `AssigneeName` | actor |
| `AssetLabel` | asset name |
| `KmStart` / `KmEnd` | chainage |
| `RequestedAt` | ISO UTC |
| `ResolvedOnSite` / `OnSiteResult` | optional |

## Có trên domain — **không** thuộc invent

| Method | Path | Ghi |
|--------|------|-----|
| * | `api/v1/phan-anh*` | **cấm invent** |
| * | ERP.* / Domains/Master | **cấm** |
| * | checklist tabs/lines CRUD | OUT slug · admin `van-de-checklist` |

## Verify (Dev/QA — **cấm** data_analy chạy)

```bash
# 401/422 OK · 404 = route missing
curl -s -o /dev/null -w "%{http_code}\n" \
  http://localhost:5202/mobile-bff/api/v1/patrol/sessions
```

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T06:01:00.000Z |
| versionGate | first-write |
| contentHash | sha256:phan-anh-bff-20261120 |
| ctxHash | sha256:phan-anh-ctx-20261120 |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
