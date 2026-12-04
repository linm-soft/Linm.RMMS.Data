# Review — Findings — hoat-dong-tuan

> Status: **fix_gaps** · writtenAt `2026-11-20T17:35:00.000Z` · task `task_fa6236d0`  
> slash `/agent-review-mobile` · autoApprove=ON · e2eQa=ON (queued — **cấm** e2e ở Review)

| | |
|--|--|
| Feature | `hoat-dong-tuan` |
| Title | [Mobile] Hoạt động Tuần đường và Tuần kiểm đường bộ (hub) |
| Role | `review` |
| packKind | `hub` |
| changeScope | `new_page` |
| review_confirm | **fix_gaps** |
| contentHash | `sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4` |
| analyHash | `sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4` |

## Verdict

**fix_gaps** — Spec chain + Dev compile **aligned**; QA e2e **FAIL** (login→`sc-home`) → **không** approve ship. Visual blocked (no CORE PNG).

## Cross-role consistency

| Role | Compact status | Hash | Notes |
|------|----------------|------|-------|
| data_analy | done | cb1dd7e0… | hub · api — · BFF none · twin cuc-tuan |
| po | done | cb1dd7e0… | SC-01 · AC-HUB-01…07 · dual |
| design | done · design_confirm=approve | cb1dd7e0… | dual proto `#sc-hoat-dong-tuan` · hashSkip |
| sa | done · solution_confirm=approve | cb1dd7e0… | BFF none · Step 4b N/A · tz/xco/share_na · cấm ERP.* |
| team_lead | confirmed · route_a | cb1dd7e0… | T-IOS/T-AND-HDTUHUB · T-BE n/a · twin share PatrolActivityPage |
| dev | done | cb1dd7e0… | dual hub · LOOKUP · 2 tiles · VERIFY PASS |
| qa | **fail** / blocked | cb1dd7e0… | GAP-QA-STORE-01/03 · GAP-MOB-E2E-VIS-01 · store_capture=skip |

Hash SSOT: **aligned** · versionGate OK · **không** version_mismatch.

## Findings

| ID | Sev | Area | Finding | Action |
|----|-----|------|---------|--------|
| F-HDTU-01 | **P0** | QA / e2e | `yarn e2e-qa-mobile` 1× FAIL · A10 PASS · A11/A9 harvest OK · Maestro login→`sc-home` FAIL · A3/P6/P6-2 FAIL · GAP-QA-STORE-01/03 | board `qa_fail_rollback` · re-QA sau fix login→home · **cấm** re-Dev trừ code gap |
| F-HDTU-02 | **P0** | QA / visual | No A3/P6 CORE PNG · GAP-MOB-E2E-VIS-01 · align **blocked** · store_capture=skip | Capture A3/P6 sau e2e PASS · **cấm** GenerateImage |
| F-HDTU-03 | info | Scope | Hub 2 tiles · twin share cuc-tuan PatrolActivityPage · sibling tuan-duong/tuan-kiem pending_confirm | **cấm** invent API/tile 3+ · **cấm** auto-start sibling · **cấm** overwrite twin |
| F-HDTU-04 | info | Spec/Dev | Inventory pageTitle · navBack · tileRoad/Sub · tileInspect/Sub consistent across compact | No fix code |

## Spec / Dev gate (non-e2e)

- Route: `/hoat-dong/tuan` → `#sc-hoat-dong-tuan` · DES-MOB-HDTU · LAY-PAT · PH-HUB · TILE-ROAD · TILE-INSPECT — **OK**
- BFF/API: **none** · Step 4b N/A · **cấm ERP.*** / invent hub API / mfeStdUrl / bind GET patrol/* — **OK**
- Form/submit: N/A hub — **OK**
- Dual native: twin share PatrolActivityPage · LOOKUP patrolTitle/RoadSub/InspectSub · VERIFY prior PASS — **OK**
- Security hub: no `{id}` IDOR surface · no plaintext token invent · store family 1 / HTTPS N/A signup — **OK** (SA)
- reviewUrlIos / reviewUrlAndroid: proto `#sc-hoat-dong-tuan` — OK (ids only)
- Crawl 5d: **skip** (VERIFY GATE · roleOnly=review · **cấm** e2e) · siblings already pending_confirm

## QA evidence (cite only)

- CAPTURE: `qa/store/hoat-dong-tuan/CAPTURE.md` · verdict FAIL · store_capture=skip
- PNG: `A11-LAUNCH` · `A9-LOGIN` · **missing** A3-CORE · P6-CORE · P6-CORE-2
- Runtime: BFF `:5202` healthy · iPhone 17 Pro Max Booted · Pixel_2 emulator · login→home FAIL

## review_confirm

```
review_confirm: fix_gaps
reason: QA e2e FAIL (login→sc-home · GAP-QA-STORE-01/03) + visual blocked (GAP-MOB-E2E-VIS-01); spec/dev OK
next: /agent-qa-mobile (re-run after login→home fixed) · cấm re-implement trừ F-HDTU-* code gap mới
autoApprove: ON (gate closed without board wait)
```

## Open / blockers

- GAP-QA-STORE-01 · GAP-QA-STORE-03 — Pending capture khi login→`sc-home` PASS
- GAP-MOB-E2E-VIS-01 — need CORE PNG
- sibling `hoat-dong-tuan-tuan-duong` · `hoat-dong-tuan-tuan-kiem` = pending_confirm · **cấm** auto start

## Cấm (this role)

- implement · e2e / start:std / yarn build · Step 4b / migration · ERP.* · mfeStdUrl · start role khác trong cùng task

---
<!-- Version meta: skillId=agent-review-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 contentHash=sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4 versionGate=rechecked -->
