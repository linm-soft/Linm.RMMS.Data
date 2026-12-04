# QA bugs — tuan-duong-lich-su

| ID | Severity | Note | Block |
|----|----------|------|-------|
| GAP-QA-E2E-LAUNCH-01 | P0 | `yarn e2e-qa-mobile` ×1 · `simctl launch org.linmsoft.rmms` → FBSOpenApplicationServiceErrorDomain code=4 · no Maestro · no PNG | yes · Pending capture re-run |

## CLI excerpt

```
ok: false
A10-BFF: PASS
error: simctl launch FAIL: An error was encountered processing the command (domain=FBSOpenApplicationServiceErrorDomain, code=4):
Simulator device failed to launch org.linmsoft.rmms.
```

## Notes

- **Cấm** re-run CLI/Maestro/xcodebuild/assemble trong `task_0f8e9a54`.
- store_qa=skip · visual align BLOCKED.
- Re-run capture từ Pending capture khi queue xong.
