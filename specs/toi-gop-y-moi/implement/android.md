# Dev — Implement Android — toi-gop-y-moi

> Status: **done** · `/agent-dev-android` · 2026-11-19T13:10:00.000Z · task `task_d342a3ca` · **T-AND-TGYM**

| Field | Value |
|-------|-------|
| feature | `toi-gop-y-moi` |
| packKind | `sheet` |
| screen | S-TGYM-01 · `DES-MOB-FEEDBACK-FORM` · `#feedbackForm` |
| route | `feedback-create` · deep link `gop-y/moi` → **ToiGopYMoiScreen** (peer `FeedbackScreen` kept) |
| build | `./gradlew assembleDebug` **PASS** |
| Step 4b | SKIP · T-BE n/a |
| mfeStdUrl | — (**cấm**) |

## Delivered

Parity dual kit: TopBar · TextField · TextArea · ImageUpload 0–10 · pin tap · PrimaryButton busy · leave Confirm · Toast · success navigate detail replace.

## Write seq

Same as iOS: validate → commit `app-feedback` → POST feedbacks → marks soft → toast → detail.

## Files

- `presentation/feature/toi_gop_y_moi/*`
- `domain/usecase/SubmitAppFeedbackFormUseCase.kt`
- `data/remote/ImageMarksDto.kt` · `ApiService.replaceImageMarks`
- `FileAttachmentDto` / repo · `entityType` app-feedback
- `MainTabScreen` · `LinmCopy` form keys

## Verify

- `./gradlew assembleDebug` PASS  

## Non-goals

Peer `FeedbackScreen` artifacts untouched · no ERP.* · no mfeStdUrl · no e2e in Dev · no AlertDialog.
