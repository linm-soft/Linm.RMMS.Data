# CAPTURE — dang-nhap

| | |
|--|--|
| Feature | `dang-nhap` |
| method | `e2e runtime · yarn e2e-qa-mobile` |
| verdict | **FAIL** |
| writtenAt | `2026-11-18T18:24:30.000Z` |
| taskId | `task_b503d164` |

## Shots

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | BFF reachable | listen :5202 | PASS | **PASS** | — |
| A11-LAUNCH | Launch app | foreground login | simctl launch FAIL code=4 | **FAIL** | — |
| A9-LOGIN | Demo login | auth/login OK | not run | **FAIL** | — |
| A3-CORE | Core UX iPhone | live PNG | missing | **FAIL** | — |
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
