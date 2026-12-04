# QA — Scenarios — giam-sat-ban-do-camera

| | |
|--|--|
| Feature | `giam-sat-ban-do-camera` |
| Title | [Mobile] Giám sát bản đồ camera |
| Role | `qa` |
| packKind | `map` |
| method | `e2e runtime · yarn e2e-qa-mobile` (1 lần) |
| ios-phase | `phase1_iphone` (autoApprove) |
| verdict | **FAIL** |
| GAP | `GAP-QA-E2E-MOB-01` · simctl launch `org.linmsoft.rmms` |
| writtenAt | `2026-11-19T00:42:00.000Z` |
| taskId | `task_40e42114` |

## Device AC (map + live)

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Home tile camera → `#sc-giam-sat-ban-do-camera` | Map host + sheet · GSCAM-00..09 | Không launch được app trên sim | **FAIL** |
| 2 | Basemap std/sat · locate | Chip đổi layer · locate GPS | Chưa chạy Maestro | **FAIL** |
| 3 | Pin thật + sheet search/list | overlayPins từ BFF · pageSize 200 | Chưa capture | **FAIL** |
| 4 | Select cam → live slide HLS | live start/heartbeat · locate hide | Chưa capture | **FAIL** |
| 5 | Empty / no coord | sheet empty+toast · map mở · Fit VN | Chưa capture | **FAIL** |
| 6 | Guest gate | guestMsg + btnLogin → dang-nhap | Chưa capture | **FAIL** |

## E2E screenshots

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | BFF/API reachable | :5202/:5101 listen | Probe **PASS** · store A10/P11 | **PASS** | — (no PNG) |
| A11-LAUNCH | Launch iOS app trên sim 6.9" | App foreground home/map | `simctl launch FAIL` FBSOpenApplicationServiceErrorDomain code=4 · `org.linmsoft.rmms` | **FAIL** | — |
| A9-LOGIN | Login demo | Form fill + submit | Không chạy (stop sau launch) | **FAIL** | — |
| A3-CORE | Core UX map iPhone | PNG `#sc-giam-sat-ban-do-camera` | Không harvest | **FAIL** | — |
| P6-CORE | Play phone shot 1 | 1080×1920 live | Không harvest | **FAIL** | — |
| P6-CORE-2 | Play phone shot 2 | 1080×1920 live | Không harvest | **FAIL** | — |

## Align-ux (Step 2a · /review-align-ux-ios-android)

| Check | Result | Notes |
|-------|--------|-------|
| Read A3-CORE / P6-CORE vs demo `#sc-giam-sat-ban-do-camera` | **SKIP** | Không có PNG · **cấm** PASS visual |
| Title / tính năng / end-user | **FAIL** | Chưa chứng được việc cán bộ mở map+live |
| GAP-MOB-E2E-VIS-01 | N/A | Không bỏ vision cố ý — thiếu PNG do launch |

## Store pack

| Slot | Result | Notes |
|------|--------|-------|
| A11 / A3 / A9 / A10 | A10 **PASS** · rest **FAIL** | Capture skip (1-run HARD) |
| P6-CORE / P6-CORE-2 | **FAIL** | Không PNG store-px |
| store_skip | **cấm** (e2eQa=ON) | Worker skip capture → Pending capture sau queue |

## T-QA-* checklist

| Task | Status |
|------|--------|
| T-QA-GIAM-SAT-BAN-DO-CAMERA | **FAIL** · A10 PASS · A11+CORE missing · GAP-QA-E2E-MOB-01 |

## Gate

| Gate | Status |
|------|--------|
| e2eQa runtime (not static-only) | **FAIL** (launch) |
| Screens per case | **FAIL** |
| Visual Aligned | **SKIP** (no CORE) |
| phase≠done | kept · **cấm** phase=done |
| next | queue `failed` · `qa_fail_rollback` · Pending capture |

## Notes

- CLI JSON: `ok:false` · steps chỉ `A10-BFF=PASS` · error simctl launch.
- Hint (peer dang-nhap): bundle CLI `org.linmsoft.rmms` ≠ store `com.drvn.rmms.store` — re-QA với `--bundle-id` / `--package-name` đúng.
- **Cấm** rerun Maestro / xcodebuild / assemble trong task này.
- Docker: WebService :5101 + Mobile.Bff :5202 healthy trước CLI.
