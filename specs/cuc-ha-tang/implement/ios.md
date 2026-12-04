# Dev — Implement — cuc-ha-tang (iOS)

> Status: **done** · task `task_8310c942` · `/agent-dev-ios`  
> changeScope=`new_page` · packKind=`sheet`

| | |
|--|--|
| Feature | `cuc-ha-tang` |
| Title | [Mobile] Chi tiết sổ hạ tầng |
| Role | `dev-ios` |
| Screen | `#sc-cuc-ha-tang` · `data-testid=cuc-infra-detail` |
| Route | `/cuc/:khuKey/ha-tang/:topic` · qs `id?` |
| API | `GET cuc/zones/{code}/infrastructure/{topic}` · BFF MobileApiProxy 1:1 |

## Delivered

- Sheet RO: `CucHaTangView` + VM + UiState
- Kit: `LinmChartHost` Donut\|BarList (dual · **cấm** type 3)
- Bind: title / series / rows · center Σ km · empty / error+retry / busy
- Deep link + auth gate (`openLogin` nextPath) · topics allowlist 11
- Repo/UseCase: `CucRepository` · `FetchCucInfraDetailUseCase`
- **Cấm**: invent API · CRUD · ERP · GIS · mfeStdUrl · overview bind

## Build

- `xcodegen generate` PASS
- `xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro'` PASS

## Debt / notes

- Entry tile owner `cuc-khu` pending_confirm — sheet mở qua deep link; back pop stack (cuc-khu chưa ship)
- Soft last-200 cache: optional · chưa bật (SA optional)

## Version meta

| Field | Value |
|-------|-------|
| skillVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| contentHash | sha256:fff7499e63cad5b9b8b6e710536496dfdd98d0349b15f053e933ab03deb0925d |
| writtenAt | 2026-11-19T13:45:00.000+07:00 |
