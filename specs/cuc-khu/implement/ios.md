# Dev — Implement iOS — cuc-khu

| | |
|--|--|
| Feature | `cuc-khu` |
| Role | `dev` · `/agent-dev-ios` |
| Task | `T-IOS-CKH` · queue `task_3276debc` |
| Status | **done** |
| writtenAt | `2026-11-19T19:10:00.000+07:00` |
| contentHash | `sha256:0841d17a130b52bfe3d15d7a7c9b9578b8f44d4c5ee335adc7dd32a8483e6102` |
| analyHash | `sha256:0841d17a130b52bfe3d15d7a7c9b9578b8f44d4c5ee335adc7dd32a8483e6102` |

## Delivered

- Hub `#sc-cuc-khu` · `accessibilityIdentifier=cuc-khu` · deep link `/cuc/:khuKey` (+ `?mat=khu`)
- Parallel GET `cuc/zones/{code}` + `cuc/zones/{code}/infrastructure` (BFF proxy · **không** invent)
- 2-face LinmSegment (work InfraDashboard · area routes) · local qs only
- Sibling CTA → `cuc-ha-tang` / `cuc-van-hanh` · emptyInfra / routeEmpty / error+retry · auth gate
- **Cấm** dashboard GET / infra-detail GET / mfeStdUrl / ERP.* / CRUD

## Files

- `Presentation/Features/CucKhu/{CucKhuView,CucKhuViewModel,CucKhuUiState}.swift`
- `Domain/Entities/CucKhuModels.swift` · `Domain/UseCases/FetchCucZoneDetailUseCase.swift` · `FetchCucInfraOverviewUseCase.swift`
- `Data/Dto/CucZoneDetailDto.swift` · `CucInfraOverviewDto.swift` · `CucRepository(+Impl)`
- Wire: `AppContainer` · `FeatureDeepLink.cucKhuRoute` · `AppRouter` · `LinmCopy` `cuc.khu.*`

## VERIFY

- `xcodegen generate` + `xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build` → **PASS**

## AC map

CKH-AC-01…10 · AC-OUT-01 covered (auth · title · parallel GET · work/area · sibling CTA · back · no invent).

## Debt

- Parent board zone-card → `cucPaths.khu` wire stays on parent `cuc`/`cuc-dbvn` (OUT on owner).
- Soft last-200 offline cache optional · not shipped P1.
