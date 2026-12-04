# BFF endpoints — hoat-dong-ke-hoach (mobile · Hub kế hoạch bảo trì)

| | |
|---|---|
| feature | `hoat-dong-ke-hoach` |
| bff | `Linm.RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | n/a — **không** gọi BFF trên màn này |
| downstream | n/a |
| backend | `Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| evidence | BY-URL `/hoat-dong/ke-hoach` hub · `PlanHubPage.tsx` (static) · CTX `docs/context/features/hoat-dong-ke-hoach.md` · twin `cuc-ke-hoach` |
| **cấm** | invent `api/v1/hoat-dong/ke-hoach/*` · ERP.* · Domains/Master · app biết `:5101` |

## Table — `#sc-hoat-dong-ke-hoach`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Appear / auth gate | — | — | — | — | token · login `next=/hoat-dong/ke-hoach` | — |
| Title + planInfo + 4 zones | — | — | — | — | LOOKUP_STATIC + PlanHub structure | — |
| Accordion / focus | — | — | — | — | local state · `?focus=` | — |
| Kid placeholder | — | — | — | — | pending copy · no route | — |
| rowPlanInfo nav | — | — | — | nav `hoat-dong-ke-hoach-thong-tin` | `planInfoListBase` twin | API trên sibling |

## Sibling API (cite only · không row owner)

| Feature | Method | Path (URL-MAP) | Note |
|---------|--------|----------------|------|
| `hoat-dong-ke-hoach-thong-tin` | GET | `/maintenance/work-orders` | list · **không** bind trên hub |
| `hoat-dong-ke-hoach-thong-tin-detail` | GET | `/maintenance/work-orders/{id}` | detail · sibling |
| `cuc-ke-hoach` | — | `/cuc/ke-hoach` twin hub · api — | share page · **done** · cite |
| `dang-nhap` | — | login chrome | reuse · **không** owner |

## Verify live

| Check | Result |
|-------|--------|
| BY-URL `/hoat-dong/ke-hoach` | kind **hub** · api **—** |
| PlanHubPage fetch/API | **không** (static + nav) |
| Mobile.Bff hoat-dong-ke-hoach controller | **không** — đúng |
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
| generatedAt | 2026-11-20T06:33:40.000Z |
| contentHash | sha256:6cc24e1639b12e970b5a0e7f52d36cd5d492864f2f6f30bf5aae609b933700f9 |
| status | confirmed |
| taskId | `task_95e21434` |
