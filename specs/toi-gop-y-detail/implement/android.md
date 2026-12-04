# Implement Android — toi-gop-y-detail

| Field | Value |
|-------|-------|
| feature | `toi-gop-y-detail` |
| task | T-AND-TGYD · `task_e4035d62` |
| status | **done** |
| changeScope | `new_page` |
| packKind | sheet |
| skillVersion | 2026.11.18.1 |
| updatedAt | 2026-11-19T14:55:00.000Z |

## Screen

- S-TGYD-01 · `DES-MOB-TGYD` · `#feedbackDetail` · parity iOS
- Package: `presentation/feature/toi_gop_y_detail/` (`ToiGopYDetailScreen` · `ViewModel` · `UiState`)
- Nav: `feedback-detail/{id}` · list/create pass id · deep link `/toi/gop-y/:id`
- Peer: `FeedbackDetailScreen.kt` file kept · **not** routed · P1 `FeedbackScreen` untouched

## API

Same BFF contract as iOS · Hilt use cases `GetAppFeedbackByIdUseCase` · `UpdateAppFeedbackStatusUseCase`

## Behaviors

- adminGate RoleGateStore · toast via `LoginToastHub` · **cấm** AlertDialog
- Offline require-net · reply upload 0–10 · pin RO soft

## Build

- `./gradlew :app:assembleDebug` PASS

## Debt

- Same `nextTicketId` soft fallback as iOS
- Step 4b n/a

## Version meta

skillId=agent-dev-android · analyHash=sha256:tgyd-hint-20261119a · bffContentHash=sha256:tgyd-bff-20261119a
