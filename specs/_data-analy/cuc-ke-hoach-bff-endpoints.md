# BFF endpoints — cuc-ke-hoach (mobile · Hub kế hoạch bảo trì)

| | |
|---|---|
| feature | `cuc-ke-hoach` |
| bff | `Linm.RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | n/a — **không** gọi BFF trên màn này |
| downstream | n/a |
| evidence | BY-URL `/cuc/ke-hoach` hub · `PlanHubPage.tsx` (static) · CTX `docs/context/features/cuc-ke-hoach.md` |
| **cấm** | invent `api/v1/cuc/ke-hoach/*` · ERP.* · app biết `:5101` |

## Table — `#sc-cuc-ke-hoach`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Appear / auth gate | — | — | — | — | token · login `next=/cuc/ke-hoach` | — |
| Title + planInfo + 4 zones | — | — | — | — | LOOKUP_STATIC + PlanHub structure | — |
| Accordion / focus | — | — | — | — | local state · `?focus=` | — |
| Kid placeholder | — | — | — | — | pending copy · no route | — |
| rowPlanInfo nav | — | — | — | nav `cuc-ke-hoach-thong-tin` | `planInfoListBase` | API trên sibling |

## Sibling API (cite only · không row owner)

| Feature | Method | Path (URL-MAP) | Note |
|---------|--------|----------------|------|
| `cuc-ke-hoach-thong-tin` | GET | `/maintenance/work-orders` | list · **không** bind trên hub |
| `cuc-ke-hoach-thong-tin-detail` | GET | `/maintenance/work-orders/{id}` | detail · sibling |
| `hoat-dong-ke-hoach` | — | `/hoat-dong/ke-hoach` twin hub · api — | share page · pending_confirm |
| `dang-nhap` | — | login chrome | reuse · **không** owner |

## Verify live

| Check | Result |
|-------|--------|
| BY-URL `/cuc/ke-hoach` | kind **hub** |
| PlanHubPage fetch/API | **không** (static + nav) |
| Mobile.Bff cuc-ke-hoach controller | **không** — đúng |
| Step 4b | **N/A** — không endpoint mới · **cấm** chạy ở role data_analy |

## Cấm

- Invent hub summary / zone-count / kid-list API trên slug này
- App gọi service URL trực tiếp
- Gộp GET work-orders vào BFF table owner
- ERP.WebService / Domains/Master

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T23:05:00.000Z |
| contentHash | sha256:a62b41cdae3d7c811291017721778c2717abcb2a69eb05e804addd789fd89ca0 |
| status | done |
| taskId | `task_1753d479` |
