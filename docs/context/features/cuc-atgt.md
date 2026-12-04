# Feature context — cuc-atgt

> **Slug:** `cuc-atgt` · **Wave:** Cục · An toàn giao thông  
> **Status:** data_analy · **packKind:** `hub` · **changeScope:** `new_page` (native)  
> **Demo:** **N/A** · web SSOT `SafetyHubPage.tsx` · **cấm** re-scan DemoRoot  
> **Web peer:** `Linm.Web.RMMS.Mobile` · route `/cuc/atgt` · zone `LAY-ATGT` / `PH-HUB`  
> **Twin:** `/hoat-dong/atgt` · cùng `SafetyHubPage` · slug `hoat-dong-atgt`  
> **Native:** iOS + Android · zone `#sc-cuc-atgt` · **cấm** mfeStdUrl  
> **BE / BFF:** URL-MAP **api: —** · Mobile.Bff **none** trên slug · **cấm ERP.*** · **cấm** invent safety-hub API  
> **Lookup:** `ACTIVITY_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')`  
> **Entry:** `cuc-dbvn` rowSafety · deep-link `/cuc/atgt` · `?focus=safetyReport|safetyResult` (alias report/result)  
> **Sibling CTA:** twin `hoat-dong-atgt` · pending_confirm · **cấm** auto start (GAP-MOB-ACT-06)  
> **thisAction:** Hub ATGT · hero safety + 2 PlaceholderRow · **cấm** gộp list deferred / invent kid screens / typed CRUD

## 1. Mục tiêu

Màn **hub an toàn giao thông**: title LOOKUP `safetyTitle`, hero `bg-safety-hq.jpg`, **2 hàng placeholder** (Báo cáo ATGT · Kết quả xử lý) hiển thị «Chưa có màn hình.» — **không** `to` NavLink P1 · **không** GET list · **không** form submit trên slug này.

## 2. changeScope HARD

| | |
|--|--|
| Scope | `new_page` native · web `SafetyHubPage` live · BY-URL kind **hub** |
| Cấm | invent `GET/POST …/cuc/atgt` · typed CRUD · ERP.* · mfeStdUrl · watermark · invent BY-URL list cho kids (listDeferred · do not mount) · gộp twin body |
| Sibling | twin hub `hoat-dong-atgt` — **cấm** auto start · share same page |

## 3. Màn / zone

| Id | Surface | Việc |
|----|---------|------|
| `#sc-cuc-atgt` / `LAY-ATGT` / `PH-HUB` | hub full · dual | root |
| pageTitle | Text | LOOKUP `safetyTitle` = An toàn giao thông · icon `shield` |
| heroPhoto | Image | `media/bg-safety-hq.jpg` · decorative · **≠** map pack |
| rowReport | PlaceholderRow | LOOKUP `safetyReport` / `safetyReportSub` · icon `chart` tone blue · `data-field=report` · pending |
| rowResult | PlaceholderRow | LOOKUP `safetyResult` / `safetyResultSub` · icon `bars` · `data-field=result` |
| pendingCopy | Text | LOOKUP `placeholder` = Chưa có màn hình. |
| focusScroll | chrome | `?focus=` → scroll row nearest |
| navBack | Back | → `cuc-dbvn` (`useActivityBase` · ACTIVITY_CHILD) |

**tabs:** none · 1 surface hub.

## 4. Real-data bind (cite analy)

| uiField | Source |
|---------|--------|
| title / 2 rows / pending | `ACTIVITY_LOOKUP_STATIC` |
| heroPhoto | static asset `bg-safety-hq.jpg` |
| 2 rows | **không** `to` · placeholder only |
| focus | query `focus` · resolveFocusTitleKey · scroll |
| alias redirect | `/web-rmms-ph-safety-{report,result}` → hub `?focus=` |

**offline:** mở được sau auth · không BFF. **map/progress:** none (hero decorative).

## 5. Out of scope

- List deferred `/cuc/atgt/ket-qua` (cite `WebRmmsPhSafetyResult/paths.ts`) — **do not mount** P1 · cấm invent slug/API
- Invent list path cho safety-report (không có paths.ts listDeferred) · **cấm invent**
- Twin route body — share page · slug `hoat-dong-atgt`
- Asset tile ATGT (`cuc-tai-san` tileAtgt) — owner khác
- Excel / config / typed CRUD / invent Safety* API

## Cite

- `specs/_data-analy/cuc-atgt-{control-hint,real-data,bff-endpoints,action-tree}.md`
- Web: `SafetyHubPage.tsx` · `HubCards.tsx` · `lookupStatic.ts` · `WebRmmsPhSafetyResult/paths.ts`
- URL-MAP `/cuc/atgt` · kind hub · api —
- BY-URL `cuc-atgt` → hub

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T07:12:23.738Z` |
