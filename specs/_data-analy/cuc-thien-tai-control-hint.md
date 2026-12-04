# Control hint — cuc-thien-tai (mobile · Hub PCTT `/cuc/thien-tai`)

| | |
|---|---|
| feature | `cuc-thien-tai` |
| title | Phòng chống thiên tai |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`hub`** (STATUS · BY-URL · URL-MAP) |
| changeScope | `new_page` (native) · web page live |
| status | **done** |
| taskId | `task_a13db312` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web SSOT `StormHubPage.tsx` · zones `LAY-STORM` / `PH-HUB` |
| ctx | `docs/context/features/cuc-thien-tai.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsActivity/StormHubPage.tsx` |
| webRoute | `/cuc/thien-tai` · twin `/hoat-dong/thien-tai` |
| webCommit | cite URL-MAP / BY-URL `/cuc/thien-tai` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T05:36:07.000Z` |
| thisAction | **Hub `/cuc/thien-tai` only** · hero + 4 PlaceholderRow · **cấm** invent listDeferred / gộp twin |

**Cấm:** invent `api/v1/cuc/thien-tai/*` · typed CRUD new_page · ERP.* · mfeStdUrl · ship list từ demoItems · watermark · invent BY-URL `van-ban|du-bao|ung-pho|ket-qua` · toolbar/export Kind B · gộp `rpt-thien-tai`.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech + tabs |
| [`cuc-thien-tai-bff-endpoints.md`](cuc-thien-tai-bff-endpoints.md) | 6 BFF · **không invent** |
| [`cuc-thien-tai-action-tree.md`](cuc-thien-tai-action-tree.md) | 7 tree + share |
| [`cuc-thien-tai-real-data.md`](cuc-thien-tai-real-data.md) | 6b real-data |

## § Source

| Source | Cite |
|--------|------|
| Web page | `StormHubPage.tsx` · `data-zone=LAY-STORM` · `data-zone-hub=PH-HUB` · `ActivityScreen` |
| Layout | `HubCards.tsx` · `ActivityScreen` + `RowList` · photo `storm` |
| Lookup | `WebRmmsActivity/lookupStatic.ts` · `ACTIVITY_LOOKUP_STATIC` · `useActivityLabel` |
| Paths | `WebRmmsPhStorm{Doc,Forecast,Work,Result}/paths.ts` · alias → hub focus · listDeferred |
| Entry parent | `CucHomePage` / `cuc-dbvn` · HOME rowStorm → `/cuc/thien-tai` |
| Focus | `?focus=stormDoc\|stormForecast\|stormWork\|stormResult` (+ short doc/forecast/work/result) |
| Auth | `ActivityScreen` · `guestLoginTo` · `/dang-nhap?next=` |
| URL-MAP / BY-URL | `/cuc/thien-tai` · slug `cuc-thien-tai` · kind **hub** · **api: —** |

## § Delta Current vs New (`new_page` · BY-URL hub)

| ID | Current | New | Surface |
|----|---------|-----|---------|
| GAP-MOB-CTT-NAV-01 | specs draft stub | Native route `/cuc/thien-tai` · dual chrome | screen |
| GAP-MOB-CTT-DATA-01 | — | **api none** · LOOKUP + auth + 4 placeholder | BFF |
| GAP-MOB-CTT-PLACE-01 | 4 rows placeholder web | **giữ** placeholder · **cấm** invent list slug | hub |
| GAP-MOB-CTT-TWIN-01 | twin route share page | `hoat-dong-thien-tai` pending_confirm | twin |
| GAP-MOB-CTT-CRUD-01 | — | **cấm** typed CRUD new_page (hub-only) | pack |

**OUT:** listDeferred mount · invent Forecast* API · Excel · ERP · mfeStdUrl · `rpt-thien-tai` body.

## UI control — `#sc-cuc-thien-tai` (native dual)

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| pageTitle | Phòng chống thiên tai | Text / NavTitle | ≥16 | `LinmTopBar` / ActivityScreen | LOOKUP `stormTitle` · icon `cloud` |
| navBack | Quay lại | BackButton | — | TopBar leading | → `cuc-dbvn` |
| heroPhoto | (storm hero) | Image | full | Image | `media/bg-storm-hq.jpg` · decorative · **≠** map |
| rowDoc | Văn bản chỉ đạo | PlaceholderRow | label ≥16 | `LinmListRow` + pending | LOOKUP `stormDoc` · sub `stormDocSub` · icon `doc` blue · **không** NavLink |
| rowForecast | Dự báo | PlaceholderRow | label ≥16 | same | LOOKUP `stormForecast` · icon `sun` |
| rowWork | Hoạt động | PlaceholderRow | label ≥16 | same | LOOKUP `stormWork` · icon `gear` blue |
| rowResult | Kết quả | PlaceholderRow | label ≥16 | same | LOOKUP `stormResult` · icon `bars` |
| pendingCopy | Chưa có màn hình. | Text | 13 | caption | LOOKUP `placeholder` · dưới mỗi row không `to` |
| rowChevron | › | Chrome | — | chevron | visual only |
| focusScroll | (focus) | chrome | — | scrollIntoView | `?focus=` |

## Fields (inventory)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| stormTitle | Phòng chống thiên tai | Text | * | LOOKUP | |
| heroPhoto | — | Image | * | asset | decorative |
| stormDoc | Văn bản chỉ đạo | PlaceholderRow | * | LOOKUP | no route |
| stormDocSub | Các văn bản, chỉ thị… | Text | | LOOKUP | |
| stormForecast | Dự báo | PlaceholderRow | * | LOOKUP | no route |
| stormForecastSub | Thông tin dự báo… | Text | | LOOKUP | |
| stormWork | Hoạt động | PlaceholderRow | * | LOOKUP | no route |
| stormWorkSub | Công tác chuẩn bị… | Text | | LOOKUP | |
| stormResult | Kết quả | PlaceholderRow | * | LOOKUP | no route |
| stormResultSub | Tổng hợp, đánh giá… | Text | | LOOKUP | |
| placeholder | Chưa có màn hình. | Text | * | LOOKUP | |

## § Tab index (GAP-TAB-01)

`tabs: none` trên content hub (1 surface · 4 placeholder rows). Shell stack header = chrome.

## § Demo dual

Cùng copy VN từ `ACTIVITY_LOOKUP_STATIC` · cùng zone `LAY-STORM` / `PH-HUB` · cùng 4 row labels/subs/icons · cùng auth · cùng hero storm · cùng pending copy. **Cấm** invent icon · **cấm** thêm NavLink `to` khi web chưa có.

## Tech factors

| Factor | Hub `cuc-thien-tai` | Notes |
|--------|---------------------|-------|
| GPS | no | |
| camera | no | |
| offline | **yes** (sau auth) | static hub · không BFF |
| map | no (hero decorative) | |
| biometric | no | |
| push | no | |
| token | **required** | guest → login `next=/cuc/thien-tai` |

## Hành vi

| Case | UI |
|------|-----|
| Guest open `/cuc/thien-tai` | Navigate login `next=/cuc/thien-tai` |
| Signed-in Appear | Hero + 4 placeholder rows · **không** GET |
| Tap row* | **không** navigate · giữ pending (parity web) |
| `?focus=stormDoc` (etc.) | scroll row nearest · highlight data-focus |
| Alias `/web-rmms-ph-storm-*` | redirect → hub `?focus=` (web) · native deep-link tương đương |
| Back | pop → `cuc-dbvn` |
| Leave dirty | N/A (không form) |

## UNCLEAR

**none** — web page + URL-MAP `api: —` chốt hub static · 4 rows placeholder · twin BY-URL có · listDeferred chưa mount = **không** invent.

## Handoff → PO

- packKind=`hub` · formPattern=N/A · AC = auth gate + hero + 4 placeholder rows + LOOKUP parity + focus scroll
- twin `hoat-dong-thien-tai` = pending_confirm (GAP-MOB-ACT-06)
- 4 kids = **không** enqueue (không BY-URL list · giữ placeholder)
- **cấm** AC Lưu/submit / list load trên slug này

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T05:36:07.000Z |
| contentHash | sha256:8d876a1b1a49140bce0d06f82ea474c256337d350a3c98babeb122a4ca49abba |
| sources | StormHubPage.tsx · HubCards.tsx · lookupStatic.ts · PhStorm*/paths.ts · URL-MAP `/cuc/thien-tai` |
| versionGate | ok |
| status | done |
| taskId | `task_a13db312` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
