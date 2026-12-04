# Implement iOS — toi-gop-y-detail

| Field | Value |
|-------|-------|
| feature | `toi-gop-y-detail` |
| task | T-IOS-TGYD · `task_e4035d62` |
| status | **done** |
| changeScope | `new_page` |
| packKind | sheet |
| skillVersion | 2026.11.18.1 |
| updatedAt | 2026-11-19T14:55:00.000Z |

## Screen

- S-TGYD-01 · `DES-MOB-TGYD` · `#feedbackDetail` · title **Chi tiết góp ý**
- Folder: `Presentation/Features/ToiGopYDetail/` (`ToiGopYDetailView` · `ViewModel` · `UiState`)
- Nav: list/moi → `feedbackDetailId` → GET by id · deep link `/toi/gop-y/:id`
- Peer: `FeedbackDetailView` snapshot **kept** · **not** routed · peer P1 `FeedbackView` untouched

## API

| Action | Path |
|--------|------|
| Load | GET `integration/feedbacks/{id}` |
| Status / confirm / reply | POST `integration/feedbacks/{id}/status` |
| Media | GET `files/{id}/object` · GET `incident/image-marks?photoId=` |
| Reply upload | `UploadFileAttachmentUseCase` purpose `app-feedback` |

## Behaviors

- adminGate: `RoleGateStore` userName `linm-soft`|`linm-admin` · email `admin@linm-soft.com` · non-admin RO
- Status: pending→confirm form→doing→reply form→done · reject · LinmToast only
- Offline: require-net · toastFail · **cấm** fake 200
- Pin RO overlay · hide empty media · soft image miss
- Confirm ticketId: `nextTicketId` soft → `ticketId` → `code`

## Build

- `xcodegen generate` PASS
- `xcodebuild` dest **iPhone 17 Pro Max** PASS

## Debt

- BE `nextTicketId` wire soft (DTO omit) — fallback `code`
- Step 4b n/a · T-BE n/a

## Version meta

skillId=agent-dev-ios · analyHash=sha256:tgyd-hint-20261119a · bffContentHash=sha256:tgyd-bff-20261119a
