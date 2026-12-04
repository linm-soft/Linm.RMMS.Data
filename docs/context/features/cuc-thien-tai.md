# Feature context — cuc-thien-tai

> **Slug:** `cuc-thien-tai` · **Wave:** Cục · Phòng chống thiên tai  
> **Status:** data_analy · **packKind:** `hub` · **changeScope:** `new_page` (native)  
> **Demo:** **N/A** · web SSOT `StormHubPage.tsx` · **cấm** re-scan DemoRoot  
> **Web peer:** `Linm.Web.RMMS.Mobile` · route `/cuc/thien-tai` · zone `LAY-STORM` / `PH-HUB`  
> **Twin:** `/hoat-dong/thien-tai` · cùng `StormHubPage` · slug `hoat-dong-thien-tai`  
> **Native:** iOS + Android · zone `#sc-cuc-thien-tai` · **cấm** mfeStdUrl  
> **BE / BFF:** URL-MAP **api: —** · Mobile.Bff **none** trên slug · **cấm ERP.*** · **cấm** invent storm-hub API  
> **Lookup:** `ACTIVITY_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')`  
> **Entry:** `cuc-dbvn` rowStorm · deep-link `/cuc/thien-tai` · `?focus=stormDoc|stormForecast|stormWork|stormResult` (alias doc/forecast/work/result)  
> **Sibling CTA:** twin `hoat-dong-thien-tai` · pending_confirm · **cấm** auto start (GAP-MOB-ACT-06)  
> **thisAction:** Hub PCTT · hero storm + 4 PlaceholderRow · **cấm** gộp list deferred / invent kid screens / typed CRUD

## 1. Mục tiêu

Màn **hub phòng chống thiên tai**: title LOOKUP `stormTitle`, hero `bg-storm-hq.jpg`, **4 hàng placeholder** (Văn bản chỉ đạo · Dự báo · Hoạt động · Kết quả) hiển thị «Chưa có màn hình.» — **không** `to` NavLink P1 · **không** GET list · **không** form submit trên slug này.

## 2. changeScope HARD

| | |
|--|--|
| Scope | `new_page` native · web `StormHubPage` live · BY-URL kind **hub** |
| Cấm | invent `GET/POST …/cuc/thien-tai` · typed CRUD · ERP.* · mfeStdUrl · watermark · invent BY-URL cho `/van-ban|/du-bao|/ung-pho|/ket-qua` (listDeferred · do not mount) · gộp twin body |
| Sibling | twin hub `hoat-dong-thien-tai` — **cấm** auto start · share same page |

## 3. Màn / zone

| Id | Surface | Việc |
|----|---------|------|
| `#sc-cuc-thien-tai` / `LAY-STORM` / `PH-HUB` | hub full · dual | root |
| pageTitle | Text | LOOKUP `stormTitle` = Phòng chống thiên tai · icon `cloud` |
| heroPhoto | Image | `media/bg-storm-hq.jpg` · decorative · **≠** map pack |
| rowDoc | PlaceholderRow | LOOKUP `stormDoc` / `stormDocSub` · icon `doc` tone blue · `data-field=doc` · pending |
| rowForecast | PlaceholderRow | LOOKUP `stormForecast` / `stormForecastSub` · icon `sun` · `data-field=forecast` |
| rowWork | PlaceholderRow | LOOKUP `stormWork` / `stormWorkSub` · icon `gear` tone blue · `data-field=work` |
| rowResult | PlaceholderRow | LOOKUP `stormResult` / `stormResultSub` · icon `bars` · `data-field=result` |
| pendingCopy | Text | LOOKUP `placeholder` = Chưa có màn hình. |
| focusScroll | chrome | `?focus=` → scroll row nearest |
| navBack | Back | → `cuc-dbvn` (`useActivityBase` · ACTIVITY_CHILD) |

**tabs:** none · 1 surface hub.

## 4. Real-data bind (cite analy)

| uiField | Source |
|---------|--------|
| title / 4 rows / pending | `ACTIVITY_LOOKUP_STATIC` |
| heroPhoto | static asset `bg-storm-hq.jpg` |
| 4 rows | **không** `to` · placeholder only |
| focus | query `focus` · resolveTitleKey · scroll |
| alias redirect | `/web-rmms-ph-storm-{doc,forecast,work,result}` → hub `?focus=` |

**offline:** mở được sau auth · không BFF. **map/progress:** none (hero decorative).

## 5. Out of scope

- List deferred `/cuc/thien-tai/{van-ban,du-bao,ung-pho,ket-qua}` — **do not mount** P1 · cấm invent slug
- Twin route body — share page · slug `hoat-dong-thien-tai`
- Report leaf `rpt-thien-tai` (`/bao-cao/thien-tai`) — owner khác
- Excel / config / typed CRUD / invent Forecast* API

## Cite

- `specs/_data-analy/cuc-thien-tai-{control-hint,real-data,bff-endpoints,action-tree}.md`
- Web: `StormHubPage.tsx` · `HubCards.tsx` · `lookupStatic.ts` · `WebRmmsPhStorm*/paths.ts`
- URL-MAP `/cuc/thien-tai` · kind hub · api —
- BY-URL `cuc-thien-tai` → hub

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T06:06:57.200Z` |
