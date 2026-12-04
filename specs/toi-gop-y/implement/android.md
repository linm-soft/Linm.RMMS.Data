# Dev — Implement — toi-gop-y (Android)

> Status: **done** · `/agent-dev-android` · `/dev-android-compose` · `/dev-ui-review`  
> task `task_8c397df3` · **T-AND-TGY**

| Feature | `toi-gop-y` |
| Tree | Peer reuse `presentation/feature/feedback/*` list · **cấm** overwrite create/detail · **cấm** invent `toi_gop_y` DTO |
| Route | `/toi/gop-y` · parent `toi` · MeDeepLinkTarget.FeedbackList |
| assembleDebug | **PASS** |
| Kit | `LinmTopBar` · `LinmChip` · `LinmPrimaryButton` · card · `LinmBadge` · `EmptyChrome`/`ErrorChrome` · toastFail · type ≥16 · **cấm** AlertDialog / search |
| mfeStdUrl | — (**cấm**) |

## Layers

| Presentation | `FeedbackListScreen` · `FeedbackListViewModel` · `FeedbackListUiState` · DES-MOB-FEEDBACK-LIST · FEEDBACK-LIST |
| Domain | `AppFeedbackListItem` (+ `senderName`) · `AppFeedbackStatusFilter` · `FetchAppFeedbacksUseCase` |
| Data | GET `integration/feedbacks` · mapper binds `senderName` · Bearer BFF · **cấm** ERP.* |

## IA / zones

- S-TGY-01 · same dual kit / tags as iOS (`feedbackList` · `statusFilter` · `btnNew` · `listEmpty` · `listError` · `meta-sender` · …)
- PullToRefreshBox · toastFail Danger · CTA/row nav sibling only
- **cấm** search UI (GAP-F-TGY-02)

## VERIFY GATE

`./gradlew assembleDebug` **PASS**.  
BFF `dotnet build` **PASS** · Step 4b **SKIP**.

## Debt

- DEP-MOI / DEP-DETAIL · GAP-F-TGY-02

## Notes

changeScope=`new_page` · packKind=`list` · peer reuse · e2eQa queued `/agent-qa*` only · **cấm** e2e Dev.
