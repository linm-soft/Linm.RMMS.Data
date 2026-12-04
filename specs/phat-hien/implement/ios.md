# Dev — Implement — phat-hien (iOS)

| Field | Value |
|-------|-------|
| Feature | `phat-hien` |
| Title | [Mobile] Phiếu phát hiện hub — FindingEntryPage |
| Role | `dev` · `/agent-dev-ios` |
| Platform | iOS · SwiftUI |
| Status | **done** |
| changeScope | `new_page` · hub only |
| route_confirm | route_a · `/phat-hien` → `#sc-phat-hien` |
| Step 4b | **SKIP** · reuse Live `patrol/sessions` · T-BE n/a |
| updatedAt | `2026-11-20T08:55:00.000Z` |
| taskId | `task_a157e1c5` |
| contentHash | sha256:phat-hien-dev-ios-hub-20261120a |
| priorSaHash | sha256:phat-hien-sa-hub-20261120a |
| priorDesignHash | sha256:phat-hien-des-hub-20261120a |

## Done (T-PH-IOS-01..03)

| Task | Result |
|------|--------|
| T-PH-IOS-01 | Shell `#sc-phat-hien` · LargeTitle «Phiếu phát hiện» · loading/empty/error/guest · Home tile + deep link |
| T-PH-IOS-02 | GET `patrol/sessions` audience=self · pageSize=50 · patrolType=Tuần kiểm · filter isActive · hit → toast + replace callback · miss Empty + CTA `/tuan-kiem` · guest → login · error toast/inline · forward `?status=` |
| T-PH-IOS-03 | Retry · dual toast · XCO forward-only · GPS N/A · xcodegen + xcodebuild **iPhone 17 Pro Max** **PASS** |

## Files

- `Presentation/Features/PhatHien/PhatHienUiState.swift`
- `Presentation/Features/PhatHien/PhatHienViewModel.swift`
- `Presentation/Features/PhatHien/PhatHienView.swift`
- `App/AppRouter.swift` · `App/FeatureDeepLink.swift`
- `Presentation/Features/TrangChu/TrangChuViewModel.swift` · tile findings → open hub
- `Presentation/Shared/LinmCopy.swift` · `ph.*` keys

## API

- App→Bff only · `GET patrol/sessions?audience=self&page=1&pageSize=50&patrolType=Tuần kiểm`
- Client pick first `isActive` (status Đang tuần) · **cấm** invent PhatHienController · **cấm** fake sessionId

## OUT / debt

- Sibling `phat-hien-session` pending_confirm · hit = toast «Phiếu phát hiện phiên · sắp có» + dismiss hub
- Findings CRUD / journal / session write · **không** trên hub
- mfeStdUrl · ERP.* · Step 4b · **cấm**

## Build

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS && xcodegen generate
xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max' build
# → BUILD SUCCEEDED
```

## Gaps closed

GAP-MOB-PH-NAV/SCR/API/ACT/KIT-01 · cite peer `nhat-ky` + `tuan-kiem`

---
<!-- Version meta: skillId=agent-dev-ios skillVersion=2026.11.18.1 schemaVersion=1 -->
