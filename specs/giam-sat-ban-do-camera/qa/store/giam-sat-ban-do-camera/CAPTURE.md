# CAPTURE — giam-sat-ban-do-camera

| | |
|--|--|
| Feature | `giam-sat-ban-do-camera` |
| method | `e2e runtime · yarn e2e-qa-mobile` |
| verdict | **FAIL** |
| writtenAt | `2026-11-19T00:42:00.000Z` |
| taskId | `task_40e42114` |

## Shots

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | BFF reachable | listen :5202 | PASS · store A10/P11 | **PASS** | — |
| A11-LAUNCH | Launch app | foreground map/home | simctl launch FAIL code=4 · `org.linmsoft.rmms` | **FAIL** | — |
| A9-LOGIN | Demo login | auth/login OK | not run | **FAIL** | — |
| A3-CORE | Core UX iPhone map | live PNG `#sc-giam-sat-ban-do-camera` | missing | **FAIL** | — |
| P6-CORE | Play shot 1 | 1080×1920 | missing | **FAIL** | — |
| P6-CORE-2 | Play shot 2 | 1080×1920 | missing | **FAIL** | — |

## Store px

| Platform | Target | Status |
|----------|--------|--------|
| iOS 6.9" | iPhone 17 Pro Max | launch FAIL · no PNG |
| Android Pixel 2 | 1080×1920 | not reached |

## Notes

- Capture incomplete · worker skip capture default · re-run từ Pending capture khi queue xong.
- Error: `Simulator device failed to launch org.linmsoft.rmms` (FBSOpenApplicationServiceErrorDomain code=4).
- Store bundle/id thật: `com.drvn.rmms.store` (iOS PRODUCT_BUNDLE_IDENTIFIER · Android applicationId).
