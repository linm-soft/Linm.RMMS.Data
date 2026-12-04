# Dev — Implement iOS — toi-gop-y-moi

> Status: **done** · `/agent-dev-ios` · 2026-11-19T13:10:00.000Z · task `task_d342a3ca` · **T-IOS-TGYM**

| Field | Value |
|-------|-------|
| feature | `toi-gop-y-moi` |
| packKind | `sheet` |
| screen | S-TGYM-01 · `DES-MOB-FEEDBACK-FORM` · `#feedbackForm` |
| route | `/toi/gop-y/moi` · list CTA + deep link → **new** form (peer `#sc-feedback` kept, not overwritten) |
| build | xcodegen + xcodebuild **iPhone 17 Pro Max** PASS · **iPad Pro 13-inch (M5)** PASS |
| Step 4b | SKIP · T-BE n/a |
| mfeStdUrl | — (**cấm**) |

## Delivered

| Zone | Implementation |
|------|----------------|
| pageTitle | `LinmTopBar` «Gửi góp ý» · back → list |
| screenName | `LinmTextField` · max 256 · required |
| body | `LinmTextArea` · max 4000 · required |
| images | `LinmImageUpload` 0–10 · camera + PhotosPicker · purpose/`entityType` `app-feedback` |
| pins | tap overlay review · local `tapNx`/`tapNy` · **cấm** GPS |
| btnSend | busy · validate → commit → POST feedbacks → marks soft |
| toastOk / pinFail | `LinmToast` · soft pin fail không rollback |
| leaveModal | DES copy · **cấm** UIAlert |

## Write seq

1. validate screenName + body  
2. files init/PUT/commit `{ entityType: app-feedback }` (reuse attachmentId if already uploaded)  
3. POST `integration/feedbacks` `{ screenName, body, mediaIds }`  
4. optional POST `incident/image-marks` soft  
5. toast → replace detail `/:id`

## Files

- `Presentation/Features/ToiGopYMoi/*`
- `Domain/UseCases/SubmitAppFeedbackFormUseCase.swift`
- `Data/Dto/ImageMarksDto.swift` · `IncidentRepository.replaceImageMarks`
- `FileAttachmentDto` / repo · `entityType` app-feedback
- `AppRouter` · `AppContainer` · `LinmCopy` form keys

## Verify

- `xcodegen generate` PASS  
- `xcodebuild` dest **iPhone 17 Pro Max** PASS  
- `xcodebuild` dest **iPad Pro 13-inch (M5)** PASS  

## Non-goals

Peer `FeedbackView` artifacts untouched · no ERP.* · no mfeStdUrl · no e2e in Dev · no Step 4b.
