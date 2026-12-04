# Review — Findings — giam-sat-ban-do-camera

> Status: **confirmed** · `review_confirm=fix_gaps` · autoApprove=ON · 2026-11-19T00:50:00.000Z · task `task_ef1da5a8`

| | |
|--|--|
| Feature | `giam-sat-ban-do-camera` |
| Title | [Mobile] Giám sát — Bản đồ camera |
| Role | `review` · `/agent-review-mobile` |
| packKind | `map` |
| changeScope | `new_page` |
| contentHash | `sha256:giam-sat-ban-do-camera-control-hint-20261119` |
| bffContentHash | `sha256:cameras-gis-tiles-live-20261119` |
| realDataHash | `sha256:giam-sat-ban-do-camera-real-data-20261119` |

## Verdict

| Gate | Result | Notes |
|------|--------|-------|
| Artifact chain (analy→PO→Design→SA→TL→Dev) | **PASS** | Inventory GSCAM-00..09 · API cameras+gis+live · OUT wall/patrol/ERP/mfeStdUrl consistent across compacts |
| Hash / version SSOT | **PASS** | control-hint / real-data / bff hashes align · skillVersion 2026.11.18.1 |
| Dev build verify (prior) | **PASS** | iOS xcodegen+sim · Android assembleW1Debug · BFF dotnet · Step4b N/A |
| LIVE-01 / COORD-01 (Dev claim) | **PASS (artifact)** | Dual HLS · geojson join · no hardcode pins — runtime chưa chứng minh |
| QA e2e / capture | **FAIL** | `GAP-QA-E2E-MOB-01` · A11-LAUNCH simctl `org.linmsoft.rmms` ≠ store `com.drvn.rmms.store` · PNG none |
| Visual align (proto ↔ live PNG) | **SKIP** | no CORE shots · **cấm** PASS static |
| **review_confirm** | **fix_gaps** | Residual QA launch/capture · **cấm** phase=done |

## Gaps (blocking)

| Id | Severity | Source | Action |
|----|----------|--------|--------|
| GAP-QA-E2E-MOB-01 | **P0** | QA A11-LAUNCH | Board `qa_fail_rollback` → re-QA `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` → Pending capture → re-review visual |
| GAP-QA-CAPTURE-01 | **P0** | CAPTURE incomplete | Need A3/P6 PNG `#sc-giam-sat-ban-do-camera` iOS 6.9" + Android 1080×1920 before visual PASS |

## Non-blocking / OK

- Design dual chrome · basemap std/sat · locate hide-on-slide · EMPTY map mở · Fit VN
- SA FormMode none · Step4b N/A · BFF proxy+tiles live
- TL route_a · T-IOS/AND · T-BE n/a
- Dev inventory bind matches Design/SA · OUT ERP.* / invent / WebView / mfeStdUrl
- A10-BFF PASS (Docker :5101/:5202)

## Map AC / OMS (desk review)

| AC / R | Desk | Runtime |
|--------|------|---------|
| AC-NAV/AUTH/MAP/BASE/LOC/PIN/SHEET/LIVE/EMPTY/OFF/OUT | Spec+Dev bind **aligned** | **blocked** by launch |
| OMS R1–R11 | Dev claimed MapLibre+clip · cấm OSM | **blocked** by launch |

## Screens / zones

- `#sc-giam-sat-ban-do-camera` · GSCAM-00..09
- reviewUrlIos=`…/ui/prototype/ios/index.html#sc-giam-sat-ban-do-camera`
- reviewUrlAndroid=`…/ui/prototype/android/index.html#sc-giam-sat-ban-do-camera`
- PNG: — · peerStdUrl= — · demo=N/A

## Decisions (autoApprove)

- `review_confirm=fix_gaps` — không chờ board (autoApprove ON)
- **Không** approve feature done · **không** rerun e2e trong task review
- Next slash: board `qa_fail_rollback` / Pending capture → `/agent-qa*` only

## Cấm

- ERP.* · invent API · mfeStdUrl · start:std · e2e ở review · phase=done · start role khác (GAP-PKT-ROLE-01)

## Full paths

- findings: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do-camera/review/findings.md`
- compact: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do-camera/handoff/review-compact.md`
- prior QA: `…/handoff/qa-compact.md` · CAPTURE.md
- prior Dev: `…/handoff/dev-compact.md`
