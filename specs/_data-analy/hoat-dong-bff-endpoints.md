# BFF endpoints — hoat-dong (mobile · Hub hoạt động)

| | |
|---|---|
| feature | `hoat-dong` |
| bff | `Linm.RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | n/a — **không** gọi BFF trên màn này |
| downstream | n/a |
| backend | `Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| changeScope | `new_page` · task `task_b7ee0c01` |
| source | URL-MAP `api: —` · `ActivityHomePage.tsx` (static) · CTX `docs/context/features/hoat-dong.md` |
| **cấm** | invent `api/v1/hoat-dong*` / hub-summary · ERP.* · app biết `:5101` · DbContext trên BFF |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1` — **không** dùng trên slug này.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI / hub | iOS + Android · BY-URL `hoat-dong` | Có — LOOKUP + nav |
| BFF host | `Linm.RMMS.Mobile.Bff` | **Không gọi** trên slug |
| Dedicated HoatDongController | **không** | **cấm invent** |

## Table — `#sc-hoat-dong`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Appear / hero + 6 rows | — | — | — | — | ActivityHome + LOOKUP_STATIC + hero asset | **CLOSED** |
| Auth guest | — | — | — | nav `dang-nhap` | `guestLoginTo` · next=`/cuc/dbvn` | reuse auth |
| rowPlan nav | — | — | — | nav `hoat-dong-ke-hoach` | `activityPaths.plan` | API trên sibling |
| rowPatrol nav | — | — | — | nav `hoat-dong-tuan` | `activityPaths.patrol` | sibling |
| rowAccept nav | — | — | — | nav `hoat-dong-nghiem-thu` | `activityPaths.accept` | sibling |
| rowStorm nav | — | — | — | nav `hoat-dong-thien-tai` | `activityPaths.storm` | sibling |
| rowSafety nav | — | — | — | nav `hoat-dong-atgt` | `activityPaths.safety` | sibling |
| rowReport nav | — | — | — | nav `hoat-dong-bao-cao` | `activityPaths.report` | sibling |

## Sibling API (cite only · không row owner)

| Feature | Method | Path (URL-MAP) | Note |
|---------|--------|----------------|------|
| `hoat-dong-ke-hoach` | — | `/hoat-dong/ke-hoach` · api — | Plan hub |
| `hoat-dong-tuan` | — | `/hoat-dong/tuan` · api — | Patrol hub |
| `hoat-dong-nghiem-thu` | — | `/hoat-dong/nghiem-thu` · api — | Accept hub |
| `hoat-dong-thien-tai` | — | `/hoat-dong/thien-tai` · api — | Storm hub |
| `hoat-dong-atgt` | — | `/hoat-dong/atgt` · api — | Safety hub |
| `hoat-dong-bao-cao` | — | `/hoat-dong/bao-cao` · api — | Report hub |
| `hoat-dong-tai-san` | — | `/hoat-dong/tai-san` · api — | **OUT root** GAP-LAY-HUB-7 |
| List/sheet sâu | GET | work-orders / sessions / findings / … | **không** bind trên hub root |

## Có trên domain — **không** thuộc invent

| Method | Path | Ghi |
|--------|------|-----|
| * | `api/v1/hoat-dong*` / hub-summary / door-count | **cấm invent** |
| * | ERP.* / Domains/Master | **cấm** |

## Verify live (Dev/QA — **cấm** data_analy chạy)

| Check | Result |
|-------|--------|
| URL-MAP `/hoat-dong` | **api: —** |
| ActivityHomePage fetch/API | **không** |
| Mobile.Bff hoat-dong controller | **không** — đúng |
| Step 4b | **N/A** — không endpoint mới |

## Cấm

- Invent hub summary / badge-count API trên slug này
- App gọi service URL trực tiếp
- Gộp GET work-orders / sessions / findings vào BFF table owner
- Bind `hoat-dong-tai-san` API lên root hub

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T04:38:00.000Z |
| taskId | `task_b7ee0c01` |
| contentHash | sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d |
