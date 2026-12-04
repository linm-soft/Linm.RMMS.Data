# Task pack — cuc-atgt (Team Lead)

| Field | Value |
|-------|-------|
| feature | `cuc-atgt` |
| packKind | `hub` |
| changeScope | `new_page` |
| lane | `mobile` |
| formPattern | N/A (hub · no form · no submit) |
| skillVersion | `2026.11.18.1` |
| rulesVersion | `2026.11.15.2` |
| contentHash | `sha256:d0009fa05d8ab85ee415d6e359ea321825766ae7842ae15de22472df8b42cdb1` |
| analyHash | `sha256:d0009fa05d8ab85ee415d6e359ea321825766ae7842ae15de22472df8b42cdb1` |
| taskId | `task_60058dfe` |
| writtenAt | `2026-11-19T13:55:00.000+07:00` |
| autoApprove | ON |
| e2eQa | ON (queued → `/agent-qa*` only) |
| route_confirm | `task/route_confirm.md` · approve (new URL `/cuc/atgt`) |

## Decisions (locked)

- **changeScope=new_page** · hub static · **cấm** typed CRUD · **cấm** invent row `to`
- Native only · URL-MAP `/cuc/atgt` · **api —** · BFF **none** · Step 4b **N/A**
- **cấm ERP.*** · **cấm mfeStdUrl** · **cấm** yarn build/e2e/start:std ở TL
- Twin `hoat-dong-atgt` = **pending_confirm** · **cấm** auto start · **cấm** gộp
- OUT: listDeferred · Safety* invent · invent hub API · asset ATGT tile
- Gates SA: `tz_na` / `xco_na` / `share_na` · Offline: no queue · hub vẫn mở · GPS/camera/push n/a
- Dev: `/agent-dev-ios` + `/agent-dev-android` · QA queued riêng

## Screen / zones

| id | zone | notes |
|----|------|-------|
| DES-MOB-CUC-ATGT | `#sc-cuc-atgt` · `LAY-ATGT` · `PH-HUB` | data-testid=`cuc-atgt` |
| DES-MOB-CUC-ATGT-HUB | hub body | 2 PlaceholderRow |
| — | tabs | none |
| states | `#guest` · `?focus=safetyReport\|safetyResult` | focus scroll |

**Proto (path only):**  
- iOS: `specs/cuc-atgt/ui/prototype/ios/index.html#sc-cuc-atgt`  
- Android: `specs/cuc-atgt/ui/prototype/android/index.html#sc-cuc-atgt`

## Inventory → Dev

| id | label | controlHint | Dev notes |
|----|-------|-------------|-----------|
| pageTitle | An toàn giao thông | Text | LOOKUP `safetyTitle` · shield |
| navBack | Quay lại | BackButton | → `cuc-dbvn` |
| heroPhoto | (safety) | Image | `bg-safety-hq.jpg` · decorative ≠ map |
| rowReport | Báo cáo An toàn giao thông | PlaceholderRow | **no `to`** · pending · chart blue |
| rowResult | Kết quả xử lý | PlaceholderRow | **no `to`** · pending · bars |
| pendingCopy | Chưa có màn hình. | Text | LOOKUP placeholder |
| focus | `?focus=` | Scroll | chrome · `safetyReport` \| `safetyResult` |

## Tasks

| id | role | deps | status | assign | notes |
|----|------|------|--------|--------|-------|
| T-IOS-HUB | dev-ios | TL done | **ready** | `/agent-dev-ios` | New screen hub · auth gate · hero · 2 PlaceholderRow · LOOKUP · focus scroll · back → cuc-dbvn · parity proto iOS · **cấm** invent `to` / API |
| T-AND-HUB | dev-android | TL done | **ready** | `/agent-dev-android` | Mirror T-IOS-HUB · parity proto Android · same AC · **cấm** invent `to` / API |
| T-BE-API | — | — | **n/a** | — | api — · BFF none · Step 4b N/A |
| T-BE-MIG | — | — | **n/a** | — | entity/migration none |
| T-QA-E2E | qa | T-IOS + T-AND | pending | `/agent-qa*` | e2eQa ON · sim 6.9" + emulator · Maestro · **chỉ** QA role |

### T-IOS-HUB — acceptance map

- AC-AUTH auth required (guest → login / block per product)
- AC-HUB-STATIC title LOOKUP `safetyTitle` · hero decorative · 2 PlaceholderRow + pending copy · **no navigation `to`**
- AC-FOCUS/BACK `?focus=safetyReport|safetyResult` scrolls matching row · `navBack` → `cuc-dbvn`
- AC-OFFLINE hub vẫn mở · no write queue · GPS/camera/push n/a
- AC-OUT no invent listDeferred / Safety* / typed CRUD / hub API / row `to` / ERP / mfeStdUrl
- Implement notes: `implement/ios.md` (Dev writes)

### T-AND-HUB — acceptance map

- Same AC-AUTH · AC-HUB-STATIC · AC-FOCUS/BACK · AC-OFFLINE · AC-OUT as iOS
- data-testid / contentDescription align `cuc-atgt`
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
| url | `/cuc/atgt` |
| nativeRoute | `cuc-atgt` |
| screen | DES-MOB-CUC-ATGT · `#sc-cuc-atgt` · `data-testid=cuc-atgt` |
| api | — |
| mfeStdUrl | — (**cấm**) |
| decision | **approve** (new_page · URL-MAP) |
| detail | `task/route_confirm.md` |

## Repo gates (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | **confirm** — `Linm.RMMS.Mobile.iOS` |
| `android_repo_confirm` | **confirm** — `Linm.RMMS.Mobile.Android` |
| `be_repo_confirm` | **confirm** — WebService · **không** align BE ở TL |
| `scaffold_new` | **N/A** — repos sẵn |
| kit | **reuse** TopBar / BackButton / PlaceholderRow / Image hero per `ui/html-to-native-map.md` · `T-KIT` **n/a** |
| Step 4b / `T-BE-*` | **n/a** · **cấm** BE align / migration / `/new-endpoint` ở TL |

## Dev assign (agent-dev-assign)

| lane | slash | repo | artifact out | blocked by |
|------|-------|------|--------------|------------|
| iOS | `/agent-dev-ios` | `Linm.RMMS.Mobile.iOS` | `implement/ios.md` | — (TL PASS) |
| Android | `/agent-dev-android` | `Linm.RMMS.Mobile.Android` | `implement/android.md` | — (TL PASS) |
| BE | — | — | — | N/A hub |

**DoD Dev:** screen mounts · AC pass · no new BFF · no invent routes · twin not started.

## OUT of scope (HARD)

- invent row `to` · listDeferred mounts · Safety* invent · typed CRUD · hub API · asset ATGT tile
- ERP.* · mfeStdUrl · Step 4b / migration / e2e / start:std ở TL
- auto-start twin `hoat-dong-atgt` · gộp iOS+Android 1 task id · WebView HTML prototype

## Prior artifacts (compact first)

- data_analy · po · design · sa compact under `handoff/`
- full: po/requirement · ui/design · ui/html-to-native-map · be/solution-discovery · `_data-analy/cuc-atgt-*`

## Next

1. STATUS team_lead → **confirmed** · phase → `dev` · T-IOS/T-AND ready
2. Queue next: `/agent-dev-ios` (then android) — **GAP-PKT-ROLE-01** không start trong task này
3. QA e2e chỉ sau Dev · `/agent-qa*`
