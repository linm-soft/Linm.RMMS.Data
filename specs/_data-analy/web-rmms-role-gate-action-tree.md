# Action tree — web-rmms-role-gate (edit_page · packKind=shell)

Scan SSOT: `specs/_web-mobile-to-native/BY-URL.md` · CTX zones RG-* · PLAN-3-VAI peers  
**Không** bịa nút. Demo **N/A**. edit_page → **không** enqueue lại peers đã ship.

```
web-rmms-role-gate            ← kind=shell · /web-rmms-role-gate · **this turn**
├── (RG-01 profile RO)        ← GET auth/profile · **không** enqueue
├── (RG-02 seed Master)       ← job-titles PUT · peer Master · **không** enqueue implement shared
├── trang-chu / home tiles    ← visibility only · reuse peer · **không** enqueue
├── shell-tabs                ← shared_kit · gated · **không** enqueue
├── web-rmms-cam-* / incident ← CTA visibility · reuse · **không** enqueue (đã có slug)
├── web-rmms-giao-viec-ql-hat ← form giao · cite PLAN peer · **không** re-enqueue (đã list)
└── (finding Pass/Fail)       ← gated · peer finding · **không** enqueue submit
```

| feature | parent | action | demo/web | kind | share | reuse | mapCite | enqueue |
|---------|--------|--------|----------|------|-------|-------|---------|---------|
| `web-rmms-role-gate` | — | Profile gate / package chip | `/web-rmms-role-gate` · RG-01 | shell | unique | — | Chip / Flag RO | **this turn** `task_103f5856` |
| `trang-chu` | `web-rmms-role-gate` | Home tiles visibility | peer HomePage | hub | reuse | `trang-chu` | tiles | **no** (edit visibility only) |
| `shell-tabs` | `web-rmms-role-gate` | Tab highlight / hide | peer shell | shell | shared_kit | shell | tabs | **no** |
| `web-rmms-cam-incident` / `van-de` | `web-rmms-role-gate` | CTA Giao việc xử lý visible iff qlHat | Incident detail | list | reuse | peer | Button | **no** |
| `web-rmms-giao-viec-ql-hat` | `web-rmms-role-gate` | Form giao (assignee/due) | PLAN peer | form | reuse | peer | SearchInput/DateTime | **no** (đã trong PLAN wave) |
| finding confirm | `web-rmms-role-gate` | Pass/Fail iff tuanKiem | peer finding | — | reuse | peer | Button | **no** · **cấm** enqueue submit |

## Chrome (không enqueue)

| Control | Lý do |
|---------|--------|
| Profile RO fields | display · không route mới |
| Seed Dropdown Master | peer job-title · không child slug |
| Shell tabs | shared_kit |
| Assign submit / Finding POST | **GAP-MOB-ACT-07** — không enqueue submit |

**GAP-MOB-ACT-01:** no — 1 slug gate.  
**GAP-MOB-ACT-03:** no new hub CTA/route in this edit delta.  
**GAP-MOB-ACT-05:** no shared_kit enqueue.  
**GAP-MOB-ACT-06/07:** no start sibling · no submit enqueue.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.15.2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T12:48:00.000Z |
| versionGate | ok |
| contentHash | sha256:b91063493cef4341a85c8f87155a86b1630a387773ebc55aa3e298a3eb54a798 |
| status | done |
