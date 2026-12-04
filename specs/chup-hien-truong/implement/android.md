# Dev — Implement Android — chup-hien-truong

| Field | Value |
|-------|-------|
| feature | `chup-hien-truong` |
| platform | Android |
| this role | `dev` · `/agent-dev-android` · `/dev-android-compose` · `/dev-ui-review` |
| status | **confirmed** |
| changeScope | `new_page` (BY-URL owner · reuse `#sc-vis-capture`) |
| packKind | **`sheet`** → screen ship |
| taskId | `task_f3cb703b` |
| updatedAt | `2026-11-20T02:50:00.000Z` |
| autoApprove | ON |
| contentHash | sha256:chup-hien-truong-control-hint-20261120 |
| Step 4b | **SKIP** (DTO live · SA/TL) |

## Shipped (T-AND-CHT · T-CHT-01…06)

| Area | Path / note |
|------|-------------|
| Surface | Reuse `presentation/feature/viscapture/*` · `#sc-vis-capture` · **≠** delete peer |
| BY-URL | Nav route `chup-hien-truong` (owner) · peer `vis-capture` alias · `AppDeepLinkTarget.ChupHienTruong` |
| Entry | `incident-list` banner → `navigate("chup-hien-truong")` · deep link / loginNext → Incident tab + push |
| Dual | Section «Ảnh hiện trường» + CTA **Bỏ qua** · GAP-MOB-CHT-DUAL-01 |
| Zones | `sectionPhoto` · `photos` · `validationBanner` · `gpsDeny` · rows · btn-attach/skip |
| validationBanner | Pattern B `LinmBanner` · Acc>30 / detect fail / offline / attach fail |
| API | App→Bff only · detect / sessions / create incident · offline queue · **cấm** invent path |

## Build gate

| Check | Result |
|-------|--------|
| `./gradlew :app:assembleDebug` | **PASS** |
| Invent `chup-hien-truong*` API | **none** |
| Step 4b / ERP.* / mfeStdUrl | **none** |
| BFF | catch-all · `dotnet build` PASS |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-dev-android |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| generatedAt | `2026-11-20T02:50:00.000Z` |

---
<!-- Version meta: skillId=agent-dev-android skillVersion=2026.11.18.1 schemaVersion=1 -->
