# Dev — Implement — toi-gop-y (iOS)

> Status: **done** · `/agent-dev-ios` · `/dev-ios-swiftui` · `/dev-ui-review`  
> task `task_8c397df3` · **T-IOS-TGY**

| Feature | `toi-gop-y` |
| Tree | Peer reuse `Presentation/Features/Feedback/*` list · **cấm** overwrite create/detail sheet · **cấm** invent `ToiGopY` DTO |
| Route | `/toi/gop-y` · parent `toi` `#meFeedback` · back only |
| dest | **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** **BUILD SUCCEEDED** |
| xcodegen | **PASS** (`LinmRmms.xcodeproj`) |
| Kit | `LinmTopBar` · `LinmChip` · `LinmPrimaryButton` · card · `LinmBadge` · `EmptyChromeView` · toastFail · **cấm** UIAlert / search |
| mfeStdUrl | — (**cấm**) |

## Layers

| Presentation | `FeedbackListView` · `FeedbackListViewModel` · `FeedbackListUiState` · zones DES-MOB-FEEDBACK-LIST · FEEDBACK-LIST |
| Domain | `AppFeedbackListItem` (+ `senderName`) · `AppFeedbackStatusFilter` · `FetchAppFeedbacksUseCase` |
| Data | GET `integration/feedbacks?page=1&pageSize=50[&status=]` · `AppFeedbackDtoMapper.listItem` binds `senderName` · **cấm** ERP.* / invent feedback path |

## IA / zones

- S-TGY-01 · DES-MOB-FEEDBACK-LIST · FEEDBACK-LIST · `data-field=feedback`
- e2e: `feedbackList` · `nav-back` · `statusFilter` · `chip-*` · `btnNew` · `listEmpty` · `listError` · `btn-retry` · `list` · `feedback-{id}` · `row-title` · `meta-sender` · `meta-*`
- CTA `btnNew` → sibling `toi-gop-y-moi` (FeedbackView) · row → `toi-gop-y-detail` (FeedbackDetailView) · **nav only**
- EmptyChrome dual · pull refresh · toastFail on load error · **cấm** search UI (GAP-F-TGY-02)

## VERIFY GATE

`xcodegen generate` + `xcodebuild` dest **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** **PASS**.  
BFF `dotnet build` **PASS** · Step 4b **SKIP** (T-BE n/a · catch-all live).

## Debt

- DEP-MOI / DEP-DETAIL: siblings draft — nav-only from list · không gộp
- GAP-F-TGY-02: no search UI

## Notes

changeScope=`new_page` · packKind=`list` · peer `feedback` P1 reuse list · e2eQa queued `/agent-qa*` only · **cấm** e2e Dev.
