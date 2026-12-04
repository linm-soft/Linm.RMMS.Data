# Implement — Android — thong-bao

| Field | Value |
|-------|-------|
| feature | `thong-bao` |
| platform | Android Compose |
| status | **done** |
| tasks | T-AND-LIST · T-AND-MARK |
| route | `thong-bao` · DES-MOB-INBOX |
| build | `./gradlew :app:assembleDebug` → **PASS** |
| skillVersion | `2026.11.18.1` |
| updatedAt | `2026-11-19T10:20:00.000Z` |

## Delivered

| Zone | Implementation |
|------|----------------|
| OP-02 list | `presentation/feature/thongbao/ThongBaoScreen.kt` · `sc-thong-bao` |
| OP-03 row | `LinmListRow` · title · type/sentAt · priority chip · unread badge |
| OP-04 mark-read | unread tap → `MarkOpsReadUseCase` · success toast · fail giữ unread |
| OP-06 guest | EmptyChrome + CTA → `openLogin(nextPath=/thong-bao)` |
| reload | TopBar trailing **Làm mới** |
| nav | Home + Me → `thong-bao` · peer `ops` route **giữ** |

## API bind (§B)

- GET `notification/inbox?page=1&pageSize=50`
- POST `notification/inbox/{id}/mark-read`
- DTO: `priority` · `type` · `createdAt` · ICT display

## Files

- `presentation/feature/thongbao/ThongBaoScreen.kt`
- `presentation/feature/thongbao/ThongBaoViewModel.kt`
- `presentation/feature/thongbao/ThongBaoUiState.kt`
- `presentation/navigation/MainTabScreen.kt`
- `data/remote/OpsDto.kt` · `data/mapper/OpsDtoMapper.kt` · `domain/model/OpsModels.kt`
- `presentation/copy/LinmCopy.kt` (`thongBao.*`)

## OUT / debt

- filter · mark-all · detail · invent ops · ERP.* · mfeStdUrl · overwrite `feature/ops/*`
- Step 4b SKIP · E2E → QA
