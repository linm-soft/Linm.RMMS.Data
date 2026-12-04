# Dev — Implement iOS — cuc-tuan-tuan-kiem

> Status: **done** · 2026-11-19T02:33:37.000Z · task `task_b5bd95de` · T-IOS-CTTK  
> Skill: `/agent-dev-ios` · `/dev-ios-swiftui` · twin reuse `hoat-dong-tuan-tuan-kiem`

| | |
|--|--|
| Feature | `cuc-tuan-tuan-kiem` |
| Screen | `#sc-cuc-tuan-tuan-kiem` · DES-MOB-CTTK · PH-00..05 |
| Detail | `#sc-cuc-tuan-tuan-kiem-detail` · nav-only stub · **cấm** embed GET `{id}` |
| Twin | same native surface · deep link `/hoat-dong/tuan/tuan-kiem` |

## APIs (BFF proxy · **cấm** invent)

| Call | Path |
|------|------|
| Sessions picker | `GET patrol/sessions?patrolType=Tuần kiểm&page=1&pageSize=50` |
| Findings | `GET patrol/findings?sessionId={guid}&page=&pageSize=20` |
| Journal RO | `GET patrol/sessions/{sessionId}/reviewed-journal-lines` |

## Behavior

- Session gate HARD · **cấm** findings-without-session
- Auto-pick when sessions.length === 1
- Client haystack: code · findingKind · hangMuc · status · description · submit → page=1
- Parallel findings + journal · pager 20 · empty/error+retry · **cấm** mock
- Row tap → detail stub (sibling pack)

## Files

- `Presentation/Features/CucTuanTuanKiem/*` · `CucTuanTuanKiemDetail/*`
- `Domain/Entities/CucTuanTuanKiemModels.swift`
- `Domain/UseCases/FetchPatrolInspectSessionsUseCase.swift` · `FetchPatrolFindingsUseCase.swift` · `FetchReviewedJournalLinesUseCase.swift`
- `PatrolRepository` + `PatrolRepositoryImpl` + `PatrolDto` mappers
- `AppRouter` · `FeatureDeepLink` · `AppContainer` · `LinmCopy` (`cttk.*`)

## VERIFY

- `xcodegen generate` PASS
- `xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build` PASS

## Debt

- Detail stub only (no GET findings/{id}) — detail pack later
- TrangChu tile still toast-sibling (hub HARD) · entry = deep link
