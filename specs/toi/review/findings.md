# Review findings — toi

| Field | Value |
|-------|-------|
| feature | `toi` |
| this role | `review` · `/agent-review-mobile` |
| review_confirm | **approve** (autoApprove=ON) |
| taskId | `task_1d0a542d` |
| packKind | `shell` |
| changeScope | `new_page` |
| updatedAt | `2026-11-18T11:40:11.000Z` |
| skillVersion | `2026.11.15.2` |

## Security / DTO

| Check | Result |
|-------|--------|
| Token Keychain / EncryptedSharedPreferences | **PASS** — iOS `KeychainTokenStore` · Android `EncryptedSharedPreferences` · no plaintext JWT in Me |
| `X-Company-Id` interceptor | **PASS** — iOS `ApiClient` · Android `AuthInterceptor` |
| IDOR `{id}` | **N/A** — hub GET `auth/profile` (self) · no `{id}` route |
| Location/camera Info.plist / Manifest | **PASS** — existing app copy · hub GPS N/A |
| DTO iOS = Android (`UserProfileDto` + enrich) | **PASS** — dual `fullName`/`segments`/`confirmations` |
| No `alert` / system AlertDialog | **PASS** — `MeLogoutConfirmModal` / kit leave |
| No forked API / ERP.* | **PASS** |
| Family `1` · **cấm** A4 listing | **PASS** — shell · no submit images |
| PrivacyInfo.xcprivacy | **PASS** — present · **cấm** READY_TO_SUBMIT this turn |
| Real data · no `demoItems` hub | **PASS** — GET auth/profile live · A10-BFF |
| GAP-QA-REAL-01 | **closed** — CAPTURE A10 · manifest ok:true |

## UI align (5c)

| Check | Result |
|-------|--------|
| demo-parity.md | **PASS** · Must open = 0 |
| QA visual | **Aligned** · A3-CORE + P6-CORE (+ P6-CORE-2) vs DES-MOB-ME |
| Vision CORE dual | **PASS** — title Tôi · orgSignal · views · rows · tab Tôi · logout danger |
| GAP-MOB-ALIGN-* / UX-* / ICON-* / DEMO-* | **none** open |
| GAP-MOB-E2E-VIS-01 | **n/a** — QA vision Aligned |
| Tab index Tôi | **PASS** — shell-tabs · T-QA-TAB-01 cite |
| bugs `qa/bugs/toi.md` | none |

## Clickables (5d)

| Check | Result |
|-------|--------|
| `qa/e2e/CLICKABLES.md` | written · inventory + PNG (VERIFY GATE · **cấm** live e2e) |
| GAP-MOB-ACT-03 | **none** open — siblings SKIP + `pending_confirm` |
| Enqueue | analy/task already: `toi-gop-y` · `toi-ly-trinh` · `toi-thiet-bi` · `toi-doi-mat-khau` · `toi-cap-nhat` · `thong-bao` · `luu-tru` (+ host) |

## Counts

| Severity | Count |
|----------|-------|
| P0 | 0 |
| Must align / ACT-03 open | 0 |
| Debt (document) | 1 |

## P0

none

## Open / debt

- kit `LinmSignalQuality` thiếu grade **Mất mạng** (document only · **cấm** T-KIT pack này)
- siblings `pending_confirm` only — **cấm** start trước Approve (`GAP-MOB-ACT-06`)
- peer P1 `me` kept separate

## review_confirm

**approve** · autoApprove=ON · next = phase done (queue mark completed) · **cấm** READY_TO_SUBMIT

## Version meta

skillId=agent-review-mobile · skillVersion=2026.11.15.2 · workflowVersion=2026.11.15.2 · rulesVersion=2026.11.15.2 · schemaVersion=1 · versionGate=ok · analyHash=`sha256:3b5c7f6df88c3fb7054c1eb3a309f66fa7b56fb06cecaa878e710e4b0b389d6b`
