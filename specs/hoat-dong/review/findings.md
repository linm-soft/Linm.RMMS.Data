# Review — Findings — hoat-dong

> Status: **fix_gaps** · writtenAt `2026-11-20T12:10:00.000Z` · task `task_7549bfee`  
> slash `/agent-review-mobile` · autoApprove=ON · e2eQa=ON (queued — **cấm** e2e ở Review)

| | |
|--|--|
| Feature | `hoat-dong` |
| Title | [Mobile] Hoạt động quản lý / bảo trì đường bộ (hub) |
| Role | `review` |
| packKind | `hub` |
| changeScope | `new_page` |
| review_confirm | **fix_gaps** |
| contentHash | `sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d` |
| analyHash | `sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d` |

## Verdict

**fix_gaps** — Spec chain + Dev compile **aligned**; QA e2e **FAIL** (env) → **không** approve ship. Visual blocked (no CORE PNG).

## Cross-role consistency

| Role | Compact status | Hash | Notes |
|------|----------------|------|-------|
| data_analy | done | a4970ae4… | hub · BFF none · GAP-LAY-HUB-7 |
| po | done | a4970ae4… | AC hub · no submit · guest→/cuc/dbvn |
| design | done · design_confirm=approve | a4970ae4… | dual proto `#sc-hoat-dong` |
| sa | confirmed · solution_confirm=approve | a4970ae4… | BFF none · T-BE n/a · cấm ERP.* |
| team_lead | confirmed · route_a | a4970ae4… | T-HD-IOS/AND-HUB/NAV/AUTH · T-BE n/a |
| dev | done | a4970ae4… | xcodegen+assembleDebug+BFF PASS · static hub |
| qa | **fail** | a4970ae4… | GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01 · store_capture=skip |

Hash SSOT: **aligned** · versionGate OK · **không** version_mismatch.

## Findings

| ID | Sev | Area | Finding | Action |
|----|-----|------|---------|--------|
| F-HD-01 | **P0** | QA / e2e | `yarn e2e-qa-mobile` 1× FAIL · A10 PASS · A11/A9/A3/P6/P6-2 FAIL · adb empty (Pixel_2 detach) · GAP-QA-E2E-MOB-02 | Re-QA: keep Pixel_2 `adb devices` trước CLI · **cấm** re-Dev trừ code gap |
| F-HD-02 | **P0** | QA / visual | No CORE PNG under `qa/screens/` · GAP-MOB-E2E-VIS-01 · align **blocked** · store_capture=skip | Capture A3/P6 sau e2e PASS · **cấm** GenerateImage |
| F-HD-03 | P2 | Design debt | Hero asset missing · gradient OK (Dev debt cite) | Non-blocking ship gate · follow-up asset |
| F-HD-04 | info | Scope | HubRow×6 → siblings `pending_confirm` · GAP-LAY-HUB-7 no asset row · toast OK | **cấm** auto-start siblings |
| F-HD-05 | info | Spec/Dev | Inventory L1/L2 · ImageHero · HubRow×6 · Back · guest Navigate consistent across compact | No fix code |

## Spec / Dev gate (non-e2e)

- Route: `/hoat-dong` → `#sc-hoat-dong` · DES-MOB-HD · LAY-HUB · data-testid=activity-home — **OK**
- BFF/API: **none** · Step 4b N/A · **cấm ERP.*** / invent API / mfeStdUrl — **OK**
- Form/submit: N/A hub — **OK**
- Dual native paths cited Dev: iOS `Presentation/Features/HoatDong/*` · Android `presentation/feature/hoatdong/*` — compile PASS prior
- reviewUrlIos / reviewUrlAndroid: proto `#sc-hoat-dong` — OK (ids only)

## QA evidence (cite only)

- CAPTURE: `qa/store/hoat-dong/CAPTURE.md` · verdict FAIL · store_capture=skip
- PNG: **none**
- Runtime note: API:5101 · BFF:5202 healthy · iPhone 17 Pro Max Booted · adb empty at gate

## review_confirm

```
review_confirm: fix_gaps
reason: QA e2e FAIL (GAP-QA-E2E-MOB-02) + visual blocked (GAP-MOB-E2E-VIS-01); spec/dev OK
next: /agent-qa-mobile (re-run after emulator attached) · cấm re-implement trừ F-HD-* code gap mới
autoApprove: ON (gate closed without board wait)
```

## Open / blockers

- GAP-QA-E2E-MOB-02 — Pending capture · Pixel_2 attached
- GAP-MOB-E2E-VIS-01 — need CORE PNG
- sibling hubs pending_confirm · **cấm** auto start

## Cấm (this role)

- implement · e2e / start:std / yarn build · Step 4b / migration · ERP.* · mfeStdUrl · start role khác trong cùng task

---
<!-- Version meta: skillId=agent-review-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 contentHash=sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d versionGate=rechecked -->
