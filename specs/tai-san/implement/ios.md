# Dev — Implement — tai-san (iOS)

| | |
|--|--|
| Feature | `tai-san` |
| Title | [Mobile] Tài sản — hub `#sc-tai-san` |
| Role | `dev` · `/agent-dev-ios` |
| status | **done** |
| taskId | `task_6dccec7a` |
| writtenAt | `2026-11-19T20:35:00.000+07:00` |
| skillVersion | `2026.11.18.1` |
| peer | cite `AssetHub` · **cấm** overwrite |

## Decisions

- changeScope=`new_page` · hub RO · formPattern N/A
- New module `Presentation/Features/TaiSan/*` · `#sc-tai-san` · deep link `/tai-san` alias `/asset`
- Entry: TrangChu wallet + gridAsset → `openTaiSan()` · guestGate on screen · **no GET** khi guest
- API-01..03: reuse `SearchRoadRoutes` / `FetchAssetTypesCount` / `FetchDraftAssetCandidates`
- GAP-F-TS-01/02: walletTitle first route / `—` · walletSub Live `taiSan.wallet.subFmt` · **cấm** «32»
- 5 tiles + pending* → toast VN sibling pending_confirm · rowGis → `GisMap` (ban-do)
- btnReload → re-GET 3 · guest CTA → login nextPath `/tai-san`
- Step 4b **N/A** · BFF proxy sẵn · **cấm** invent asset-hub / ERP / mfeStdUrl
- Peer `AssetHub` giữ nguyên cho nested sibling stacks

## Files

| Path | Note |
|------|------|
| `Presentation/Features/TaiSan/TaiSanView.swift` | UI kit · zones AH-02…AH-07 |
| `Presentation/Features/TaiSan/TaiSanViewModel.swift` | load + toast + gis |
| `Presentation/Features/TaiSan/TaiSanUiState.swift` | state + copy |
| `App/AppRouter.swift` | showTaiSan · wire · openTaiSan |
| `App/FeatureDeepLink.swift` | HomeAction.taiSan |
| `Presentation/Features/TrangChu/TrangChuViewModel.swift` | setOpenTaiSan |
| `Presentation/Shared/LinmCopy.swift` | `taiSan.*` keys |

## VERIFY

| Gate | Result |
|------|--------|
| xcodegen | PASS |
| xcodebuild iPhone 17 Pro | PASS (`build/verify-taisan`) |
| BFF dotnet build | PASS (Step 4b N/A) |

## Debt / OUT

- Sibling packs (ket-cau / danh-sach / …) vẫn toast đến khi pending_confirm ship
- **Cấm** e2e @ Dev · queued QA
