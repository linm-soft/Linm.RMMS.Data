# Dev — Implement — cuc-ha-tang (Android)

> Status: **done** · task `task_8310c942` · `/agent-dev-android`  
> changeScope=`new_page` · packKind=`sheet` · parity iOS

| | |
|--|--|
| Feature | `cuc-ha-tang` |
| Title | [Mobile] Chi tiết sổ hạ tầng |
| Role | `dev-android` |
| Screen | `#sc-cuc-ha-tang` · testTag=`cuc-infra-detail` |
| Route | `/cuc/:khuKey/ha-tang/:topic` · qs `id?` |
| API | `GET cuc/zones/{code}/infrastructure/{topic}` · BFF MobileApiProxy 1:1 |

## Delivered

- Sheet RO: `CucHaTangScreen` + VM + UiState (Hilt)
- Kit: `LinmChartHost` Donut\|BarList (dual · **cấm** type 3)
- Bind: title / series / rows · center Σ km · empty / error+retry / busy
- Deep link `AppDeepLinkTarget.CucHaTang` + auth gate · topics allowlist 11
- Repo/UseCase: `CucRepository` · `FetchCucInfraDetailUseCase` · Retrofit `cucInfraDetail`
- **Cấm**: invent API · CRUD · ERP · GIS · mfeStdUrl · overview bind

## Build

- `./gradlew :app:assembleDebug` PASS
- BFF `dotnet build` PASS (proxy reuse · Step 4b N/A)

## Debt / notes

- Entry tile owner `cuc-khu` pending_confirm — sheet mở qua deep link
- Soft last-200 cache: optional · chưa bật

## Version meta

| Field | Value |
|-------|-------|
| skillVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| contentHash | sha256:fff7499e63cad5b9b8b6e710536496dfdd98d0349b15f053e933ab03deb0925d |
| writtenAt | 2026-11-19T13:45:00.000+07:00 |
