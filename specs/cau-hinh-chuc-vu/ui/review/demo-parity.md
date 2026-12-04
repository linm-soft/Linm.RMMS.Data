# Demo parity — cau-hinh-chuc-vu

| | |
|--|--|
| feature | `cau-hinh-chuc-vu` |
| packKind | `sheet` |
| demo | **N/A** · hash skip · zone web `RG-02` |
| real_view_parity | `v1` |
| status | **PASS** |
| taskId | `task_084c2d54` |

## Gate

| Check | Result |
|-------|--------|
| GAP-DES-DEMO-RESCAN-01 | **PASS** · không crawl demo · dùng control-hint + real-data |
| analy contentHash | `sha256:chuc-vu-analy-20261119a` · skip |
| dual prototype | ios + android board present |
| zone ids | `DES-MOB-CHUC-VU` · `RG-02` · `data-testid=rmms-chuc-vu-page` |
| OUT | DELETE · export · Master `/mas/chuc-vu` · mfeStdUrl · ERP.* |

## Surfaces

| Surface | Web SSOT | Prototype | Native kit |
|---------|----------|-----------|------------|
| List + search | ChucVuConfigPage | `#listPane` | search + rows |
| In-page form | same toggle | `#formPane` | matrix + flags + fields |
| Gate | isLinmSoftSession | noted in design | role-gate replace |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T01:25:00.000Z |
| versionGate | ok |
| status | PASS |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 versionGate=ok -->
