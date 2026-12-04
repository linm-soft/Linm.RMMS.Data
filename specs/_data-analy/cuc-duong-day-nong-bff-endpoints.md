# BFF endpoints — cuc-duong-day-nong (mobile · Đường dây nóng)

| | |
|---|---|
| feature | `cuc-duong-day-nong` |
| bff | `Linm.RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | n/a — **không** gọi BFF trên màn này |
| downstream | n/a |
| source | URL-MAP `api: —` · `HotlinePage.tsx` (static) · **CTX missing** |
| **cấm** | invent `api/v1/hotline/*` · ERP.* · app biết `:5101` |

## Table — `#sc-cuc-hotline`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Appear / static copy | — | — | — | — | HotlinePage + LOOKUP_STATIC | CTX file missing (PO) |
| Dial hotline | — | — | — | OS `tel:1900545570` | page `href` | — |
| CTA mail | — | — | — | nav feature `phan-anh` | `publicCucPaths.mail` → `/phan-anh` | API nằm ở `phan-anh` (URL-MAP POST `/incident/incidents`) — **không** bind đây |

## Sibling API (cite only · không row owner)

| Feature | Method | Path (URL-MAP) | Note |
|---------|--------|----------------|------|
| `phan-anh` | POST | `/incident/incidents` (+ GIS / sessions) | CTA mở màn đó · BFF table của `phan-anh` |

## Verify live

| Check | Result |
|-------|--------|
| URL-MAP `/cuc/duong-day-nong` | **api: —** |
| HotlinePage fetch/API | **không** |
| Mobile.Bff hotline controller | **không** — đúng |
| Step 4b | **N/A** — không endpoint mới |

## Cấm

- Invent hotline CRUD / duty-logs bind trên slug này (`duty-logs?type=hotline` = sổ CSDL khác · **≠** public sheet)
- App gọi service URL trực tiếp
- Gộp POST incident vào BFF table owner

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T14:20:19.000Z |
| contentHash | sha256:5631bb014b82e60630a00edd38ed3c69db98aa78e45b1821d94046d3f9fa8002 |
