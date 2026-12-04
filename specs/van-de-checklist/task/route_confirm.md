# route_confirm — van-de-checklist

| Field | Value |
|-------|-------|
| feature | `van-de-checklist` |
| packKind | `sheet` |
| decision | **route_a** |
| autoApprove | ON |
| confirmedAt | `2026-11-20T09:40:00.000Z` |
| taskId | `task_ad587013` |

## route_a (selected)

| | |
|--|--|
| deep link | `/van-de/checklist` |
| page | IncidentChecklistConfig · `#incCfgPage` / `INC-CFG` / `DES-MOB-INC-CFG` |
| entry | van-de toolbar `btnChecklist` → present/navigate full screen sheet · **cấm** bottom-sheet |
| flow | search/pick asset-types → load checklist → tabs/lines CRUD → `#checklist-confirm` → reload GET |
| delete | Admin packageCode only · hide non-admin · DELETE 403 → `#errorBanner` |
| offline | Soft banner · block write · **cấm** fake 200 · **không** queue admin CRUD |
| back | → van-de |
| shell | Tab **giữ** · pack `tabs: none` · catalog Segment ≠ shell tab |
| OUT | invent tab · `mfeStdUrl` · overwrite van-de / van-de-moi ticks · invent `VanDeChecklistController` · ERP.* · Kind A–G |

## Rejected

| Option | Why |
|--------|-----|
| route_b | N/A — no alternate shell |
| route_c | N/A — no web MFE / mfeStdUrl |
