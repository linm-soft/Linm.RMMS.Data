# Dev — Implement Android — phan-anh

> Status: **done** · task `task_5fc2f885` · T-AND-PA  
> skillVersion: 2026.11.18.1 · writtenAt: 2026-11-20T14:00:00.000Z

| | |
|--|--|
| Feature | `phan-anh` |
| Title | [Mobile] Phản ánh hiện trường |
| Role | `dev` · `/agent-dev-android` |
| Route | BY-URL `phan-anh` · `#FR-REFLECT` / `#sc-pick` / `#sc-form` |
| Peer | `field-reflect` **keep** · PhotoGeoCaptureSheet |

## Ship

- Feature pack: `presentation/feature/phananh/` (`PhanAnhScreen` · `PhanAnhViewModel` · `PhanAnhUiState`)
- Domain/UseCases: `FetchIncidentChecklistUseCase` · `SearchGisStreetsUseCase` · `PhanAnhCopy`
- Data: ApiService + repos `incident/checklist` · `gis/streets/search`
- Entry: Field hub quick `phan-anh` · `MainTabScreen` composable
- Dual zones 1-1 iOS / proto (GAP-MOB-PA-DUAL-01)
- Same API/AC: sessions live-only · MediaIds ≤10 · GPS deny · leaveConfirm · offline Create queue

## Verify

- `./gradlew :app:assembleDebug` **PASS**

## Out / debt

- Same ResolvedOnSite → description append (BE CreateIncidentRequest thiếu field)
- Checklist soft fallback local catalog
- Step 4b / T-BE / T-BFF **n/a**
