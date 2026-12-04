# Task pack — cuc-thien-tai (Team Lead)

| Field | Value |
|-------|-------|
| feature | `cuc-thien-tai` |
| packKind | `hub` |
| changeScope | `new_page` |
| lane | `mobile` |
| formPattern | N/A (hub · no form · no submit) |
| skillVersion | `2026.11.18.1` |
| rulesVersion | `2026.11.15.2` |
| contentHash | `sha256:8d876a1b1a49140bce0d06f82ea474c256337d350a3c98babeb122a4ca49abba` |
| analyHash | `sha256:8d876a1b1a49140bce0d06f82ea474c256337d350a3c98babeb122a4ca49abba` |
| taskId | `task_72bba26a` |
| writtenAt | `2026-11-19T12:50:00.000+07:00` |
| autoApprove | ON |
| e2eQa | ON (queued → `/agent-qa*` only) |
| route_confirm | `task/route_confirm.md` · approve (new URL `/cuc/thien-tai`) |

## Decisions (locked)

- **changeScope=new_page** · hub static · **cấm** typed CRUD · **cấm** invent row `to`
- Native only · URL-MAP `/cuc/thien-tai` · **api —** · BFF **none** · Step 4b **N/A**
- **cấm ERP.*** · **cấm mfeStdUrl** · **cấm** yarn build/e2e/start:std ở TL
- Twin `hoat-dong-thien-tai` = **pending_confirm** · **cấm** auto start · **cấm** gộp
- OUT: listDeferred · Forecast* · StormHubController · rpt-thien-tai bind · invent hub API
- Gates SA: `tz_na` / `xco_na` / `share_na` · Offline: no queue · hub vẫn mở
- Dev: `/agent-dev-ios` + `/agent-dev-android` · QA queued riêng

## Screen / zones

| id | zone | notes |
|----|------|-------|
| DES-MOB-CUC-THIEN-TAI | `#sc-cuc-thien-tai` · `LAY-STORM` · `PH-HUB` | data-testid=`cuc-thien-tai` |
| DES-MOB-CUC-THIEN-TAI-HUB | hub body | 4 PlaceholderRow |
| — | tabs | none |
| states | `#guest` · `?focus=stormDoc\|stormForecast\|stormWork\|stormResult` | focus scroll |

**Proto (path only):**  
- iOS: `specs/cuc-thien-tai/ui/prototype/ios/index.html#sc-cuc-thien-tai`  
- Android: `specs/cuc-thien-tai/ui/prototype/android/index.html#sc-cuc-thien-tai`

## Inventory → Dev

| id | label | controlHint | Dev notes |
|----|-------|-------------|-----------|
| pageTitle | Phòng chống thiên tai | Text | LOOKUP `stormTitle` · cloud |
| navBack | Quay lại | BackButton | → `cuc-dbvn` |
| heroPhoto | (storm) | Image | `bg-storm-hq.jpg` · decorative ≠ map |
| rowDoc | Văn bản chỉ đạo | PlaceholderRow | **no `to`** · pending copy |
| rowForecast | Dự báo | PlaceholderRow | **no `to`** · pending copy |
| rowWork | Hoạt động | PlaceholderRow | **no `to`** · pending copy |
| rowResult | Kết quả | PlaceholderRow | **no `to`** · pending copy |
| pendingCopy | Chưa có màn hình. | Text | LOOKUP placeholder |

## Tasks

| id | role | deps | status | assign | notes |
|----|------|------|--------|--------|-------|
| T-IOS-HUB | dev-ios | TL done | **ready** | `/agent-dev-ios` | New screen hub · auth gate · hero · 4 PlaceholderRow · LOOKUP · focus scroll · back → cuc-dbvn · parity proto iOS · **cấm** invent `to` / API |
| T-AND-HUB | dev-android | TL done | **ready** | `/agent-dev-android` | Mirror T-IOS-HUB · parity proto Android · same AC · **cấm** invent `to` / API |
| T-BE-API | — | — | **n/a** | — | api — · BFF none · Step 4b N/A |
| T-BE-MIG | — | — | **n/a** | — | entity/migration none |
| T-QA-E2E | qa | T-IOS + T-AND | pending | `/agent-qa*` | e2eQa ON · sim 6.9" + emulator · Maestro · **chỉ** QA role |

### T-IOS-HUB — acceptance map

- AC-HUB-01 auth required (guest → login / block per product)
- AC-HUB-02 title LOOKUP `stormTitle`
- AC-HUB-03 hero decorative asset
- AC-HUB-04..07 four PlaceholderRow + pending copy · **no navigation `to`**
- AC-OUT-01 no invent listDeferred / Forecast* / typed CRUD
- Focus: `?focus=` scrolls matching row
- Back: `navBack` → `cuc-dbvn`
- Implement notes: `implement/ios.md` (Dev writes)

### T-AND-HUB — acceptance map

- Same AC-HUB-01..07 · AC-OUT-01 as iOS
- data-testid / contentDescription align `cuc-thien-tai`
- Implement notes: `implement/android.md` (Dev writes)

## API / BFF

| item | value |
|------|-------|
| FormMode↔API | N/A |
| API catalog | none |
| BFF endpoints | none |
| Step 4b | N/A |
| T-BE | skip |

## route_confirm

| field | value |
|-------|-------|
| url | `/cuc/thien-tai` |
| nativeRoute | `cuc-thien-tai` |
| api | — |
| mfeStdUrl | — (**cấm**) |
| decision | **approve** (new_page · URL-MAP) |
| detail | `task/route_confirm.md` |

## Dev assign (agent-dev-assign)

| lane | slash | repo | artifact out | blocked by |
|------|-------|------|--------------|------------|
| iOS | `/agent-dev-ios` | `Linm.RMMS.Mobile.iOS` | `implement/ios.md` | — (TL PASS) |
| Android | `/agent-dev-android` | `Linm.RMMS.Mobile.Android` | `implement/android.md` | — (TL PASS) |
| BE | — | — | — | N/A hub |

**DoD Dev:** screen mounts · AC-HUB pass · no new BFF · no invent routes · twin not started.

## OUT of scope (HARD)

- invent row `to` · listDeferred mounts · Forecast* · typed CRUD · rpt-thien-tai · StormHubController
- ERP.* · mfeStdUrl · Step 4b / migration / e2e ở TL
- auto-start twin `hoat-dong-thien-tai`

## Prior artifacts (compact first)

- data_analy · po · design · sa compact under `handoff/`
- full: po/requirement · ui/design · ui/html-to-native-map · be/solution-discovery · `_data-analy/cuc-thien-tai-*`

## Next

1. STATUS team_lead → **confirmed** · phase → `dev` · T-IOS/T-AND ready
2. Queue next: `/agent-dev-ios` (then android) — **GAP-PKT-ROLE-01** không start trong task này
3. QA e2e chỉ sau Dev · `/agent-qa*`
