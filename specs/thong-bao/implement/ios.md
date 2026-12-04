# Implement — iOS — thong-bao

| Field | Value |
|-------|-------|
| feature | `thong-bao` |
| platform | iOS SwiftUI |
| status | **done** |
| tasks | T-IOS-LIST · T-IOS-MARK |
| route | `/thong-bao` · DES-MOB-INBOX |
| build | `xcodegen generate` + `xcodebuild` dest **iPhone 17 Pro** → **PASS** |
| skillVersion | `2026.11.18.1` |
| updatedAt | `2026-11-19T10:20:00.000Z` |

## Delivered

| Zone | Implementation |
|------|----------------|
| OP-02 list | `Presentation/Features/ThongBao/ThongBaoView.swift` · `sc-thong-bao` |
| OP-03 row | `LinmListRow` · title · type/sentAt subtitle · priority secondaryBadge · unread badge |
| OP-04 mark-read | unread tap → `MarkOpsReadUseCase` · success toast · fail giữ unread |
| OP-06 guest | EmptyChrome + CTA → `openLogin(nextPath: "/thong-bao")` |
| reload | TopBar trailing **Làm mới** · GET refetch |
| nav | Home bell + Me notify → `ThongBaoView` · peer `OpsView` **không** overwrite |

## API bind (§B)

- GET `notification/inbox?page=1&pageSize=50` via `FetchOpsInboxUseCase`
- POST `notification/inbox/{id}/mark-read` via `MarkOpsReadUseCase`
- DTO extended: `priority` · `type` · `createdAt` · datetime ICT `sentAt\|\|createdAt`

## Files

- `Presentation/Features/ThongBao/ThongBaoView.swift`
- `Presentation/Features/ThongBao/ThongBaoViewModel.swift`
- `Presentation/Features/ThongBao/ThongBaoUiState.swift`
- `App/AppRouter.swift` (wire)
- `Presentation/Features/Me/MeView.swift` (Me → ThongBao)
- `Data/Dto/OpsDto.swift` · `Data/Mappers/OpsDtoMapper.swift` · `Domain/Entities/OpsModels.swift`
- `Presentation/Shared/LinmCopy.swift` (`thongBao.*`)

## OUT / debt

- filter · mark-all · detail · invent `api/v1/ops` · ERP.* · mfeStdUrl · overwrite `Features/Ops/*`
- Step 4b SKIP (BFF Notification live)
- E2E deferred → `/agent-qa-mobile`
