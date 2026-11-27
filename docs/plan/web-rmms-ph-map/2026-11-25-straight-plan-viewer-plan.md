# Bình đồ duỗi thẳng — viewer pan/zoom/xoay + tài sản theo nhãn đoạn — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** On the phone straight-line plan (Mẫu 10), let the user drag, zoom and rotate the sheet, and show the assets of the segment the user picked even when its km repeats on the route.

**Architecture:** Backend: for a segment whose km repeats (`route.Ambiguous`), stop returning the empty `KmRepeats` sheet; select assets by `RouteCanon` + km window + `RouteSegment == NormCatalogCode(segment km label)`. Phone: `StraightPlanView` gets a fixed viewport with a CSS-transformed sheet driven by pointer events; the math lives in pure functions in `straightPlanModel.ts`.

**Tech Stack:** .NET 8 / EF Core / xUnit (`Linm.RMMS.WebService/api`) · React 18 + TS, node:test (`MFE-Source/Linm.Web.RMMS.Mobile`).

**Spec:** `Linm.RMMS.Data/docs/plan/web-rmms-ph-map/ux-design-straight-plan.md` · prototype https://claude.ai/artifact/6YtbgFvvnJpmHZXNuhAYJ9 (frame **A — Nút nổi + cử chỉ tự do**)

## Global Constraints

- Never show assets of another section with the same km (e.g. QL1 Km0–25 Huế / Ninh Bình on the Tuyến tránh Vinh sheet). No invented numbers.
- Incidents for a repeating-km segment stay empty (until the OSRM self-host index).
- No new npm / NuGet dependency. No EF migration.
- Labels only via `lookupStatic` + `labelOf` — no hardcoded Vietnamese in JSX (Top 14 #9).
- `useEffect` timers: `setTimeout(fn,0)` + `clearTimeout` (Top 14 #8).
- Touch targets ≥ 44px. Viewport: `touch-action: none` and `data-pull-lock=""`.
- BE verified with `dotnet build` + `dotnet test`; no docker rebuild (no migration).
- Commits: ask the user first (rules: no commit unless asked).

**Calls made while planning (deviations from spec, flagged):**
- Spec's bool flag becomes `MatchedSegmentLabel: string?` (null = not matched by label). It carries the label for the notice text and implies the bool.
- `NormalizeCode` already strips all whitespace and upper-cases, so one label string is enough (no whitespace variants).

## Review Focus

1. KmTo with a fractional metre (`25.2704`) or near a whole km (`0.9996`) → label `Km 25 + 270` / `Km 1 + 000`, never `+ 1000`. → Task 1 test.
2. Asset with `RouteSegment` null / other label on a repeating-km segment → excluded. → Task 1 test.
3. Zoom after rotate: the clamp uses the rotated fit (900×1400), so the sheet cannot shrink below 0.8× fit. → Task 2 test.
4. Page / jump to another sheet → view back to fit, offsets 0. → Task 3 step.
5. A drag that ends with `pointercancel` (pull-refresh, system gesture) clears that pointer so the next one-finger drag is not read as a pinch. → Task 3 step.

---

### Task 1: Backend — assets by segment label for repeating-km segments

**Files:**
- Modify: `Linm.RMMS.WebService/api/src/RMMS.Service.Api/Domains/Gis/Services/StraightPlanSheet.cs`
- Modify: `Linm.RMMS.WebService/api/src/RMMS.Service.Api/Domains/Gis/Services/RouteSegmentService.cs:187-225` (`GetStraightPlanAsync`)
- Modify: `Linm.RMMS.WebService/api/domains/gis/LINM.RMMS.Gis.Models/DTOs/GisRouteSegmentDtos.cs:155-188` (`GisStraightPlanSheetDto`)
- Test: `Linm.RMMS.WebService/api/tests/RMMS.Service.Api.Tests/StraightPlanSheetTests.cs`

**Interfaces:**
- Produces: `public static string SegmentKmLabel(GisRouteSegmentInfoDto seg)` → `"Km {lo} + {mmm} - Km {hi} + {mmm}"` (lo/hi = min/max of KmFrom/KmTo).
- Produces: `public static bool MatchesSegmentLabel(string? assetRouteSegment, string segmentLabel)` → `RoadRouteService.NormCatalogCode(assetRouteSegment) == RoadRouteService.NormCatalogCode(segmentLabel)`, false when asset value is null/blank.
- Produces DTO: `public string? MatchedSegmentLabel { get; set; }` on `GisStraightPlanSheetDto` (raw label, e.g. `Km 0 + 000 - Km 25 + 270`).

- [ ] **Step 1: Write failing tests** in `StraightPlanSheetTests`:
  - `SegmentKmLabel_formats_dump_style`: KmFrom 0, KmTo 25.27 → `"Km 0 + 000 - Km 25 + 270"`; KmFrom 641, KmTo 657.1 → `"Km 641 + 000 - Km 657 + 100"`; reversed KmFrom 25.27 / KmTo 0 → same as first.
  - `SegmentKmLabel_rounds_metres_without_overflow`: KmTo 25.2704 → ends `"Km 25 + 270"`; KmTo 0.9996 → ends `"Km 1 + 000"`.
  - `MatchesSegmentLabel_ignores_spacing_and_case`: `("KM0+000-KM25+270", "Km 0 + 000 - Km 25 + 270")` → true; `("Km 0+000 - Km 25+270", same)` → true; `(null, same)` → false; `("Km 0 + 000 - Km 13 + 258", same)` → false.
- [ ] **Step 2: Run** `dotnet test Linm.RMMS.WebService/api/tests/RMMS.Service.Api.Tests --filter StraightPlanSheetTests` → FAIL (methods missing).
- [ ] **Step 3: Implement** `SegmentKmLabel` and `MatchesSegmentLabel` in `StraightPlanSheet`. Metre part: `m = Math.Round((km - Math.Floor(km)) * 1000)`; when `m == 1000` carry to the next whole km.
- [ ] **Step 4: Add DTO field** `MatchedSegmentLabel` (xml doc: "Repeating-km segment: assets were matched by this segment label instead of geometry. Null otherwise.").
- [ ] **Step 5: Change `GetStraightPlanAsync`:** when `route.Ambiguous.Contains(s.Code)`:
  - `label = StraightPlanSheet.SegmentKmLabel(seg)`, `labelCode = RoadRouteService.NormCatalogCode(label)`.
  - Same asset query as today but `.Where(x => x.RouteSegment == labelCode)` (DB side) instead of the `OnLine` filter. Stored `RouteSegment` is already `NormCatalogCode` output (importer `CatalogChildCode`); keep `MatchesSegmentLabel` as the in-memory guard after the query.
  - Posts from the same rows (`KM_POST`); incidents `[]`.
  - `sheet = StraightPlanSheet.Build(seg, km, rows≠KM_POST, posts, [], withKm)`; then `sheet.KmRepeatsOnRoute = true; sheet.MatchedSegmentLabel = label`.
  - Delete `StraightPlanSheet.KmRepeats(...)` (its only caller was this branch) and its test at `StraightPlanSheetTests.cs:137`. `GisSegmentGeometry.KmRepeats` is a different method — keep it.
- [ ] **Step 6: Run** tests again → PASS; `dotnet build Linm.RMMS.WebService/api` → 0 errors.
- [ ] **Step 7: Commit (ask first)** `feat(gis): straight plan matches repeating-km segment assets by segment label`

### Task 2: Phone model — pan / zoom / rotate math

**Files:**
- Modify: `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsGis/straightPlanModel.ts`
- Modify: `MFE-Source/Linm.Web.RMMS.Mobile/src/services/gis/types.ts:228-248` (add `matchedSegmentLabel?: string | null`)
- Test: `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsGis/straightPlanModel.test.ts`

**Interfaces:**
- Produces:
  - `export type PlanView = { r: 0 | 90 | 180 | 270; s: number | null; x: number; y: number }` (`s` null = fit).
  - `export const PLAN_VIEW_FIT: PlanView = { r: 0, s: null, x: 0, y: 0 }`
  - `export function planFitScale(r: PlanView['r'], vw: number, vh: number): number` → `min((vw-16)/w, (vh-16)/h)`, `w,h` = 1400×900 or 900×1400 when `r` is 90/270.
  - `export function planZoom(v: PlanView, k: number, vw: number, vh: number): PlanView` → scale clamped to `[0.8 × fit, 3]`, `x,y` multiplied by the applied ratio (zoom about the viewport centre).
  - `export function planRotate(v: PlanView): PlanView` → next `r` (+90 mod 360), `s: null, x: 0, y: 0`.
  - `export function planTransform(v: PlanView, vw: number, vh: number): string` → `translate(${x}px, ${y}px) rotate(${r}deg) scale(${s ?? fit})`.
  - `export function planWindow(v: PlanView, vw: number, vh: number): { from: number; to: number } | null` → fractions 0..1 of the km window seen (road x0 150 … x1 1340 of the 1400 sheet, sheet centre 700); null unless `r === 0`.

- [ ] **Step 1: Write failing tests:**
  - `fit scale portrait vs rotated`: `planFitScale(0, 390, 582)` ≈ `374/1400`; `planFitScale(90, 390, 582)` ≈ `min(374/900, 566/1400)`.
  - `zoom clamps to 0.8×fit and 3`: from fit, `planZoom(v, 0.1, …).s` = `0.8 × fit`; `planZoom(v, 100, …).s` = 3; with `r: 90` the floor uses the rotated fit.
  - `zoom scales offsets`: `{r:0,s:1,x:100,y:-40}` zoom 2 → `{s:2,x:200,y:-80}`.
  - `rotate cycles and resets`: 0→90→180→270→0, each with `s:null,x:0,y:0`.
  - `window at fit covers whole km`: `planWindow(PLAN_VIEW_FIT, 390, 582)` → `{from:0,to:1}`; `{r:0,s:1,x:0,y:0}` at vw 390 → from ≈ `(700-195-150)/1190`, to ≈ `(700+195-150)/1190`; `r:90` → null.
- [ ] **Step 2: Run** `node --experimental-strip-types --test src/pages/WebRmmsGis/straightPlanModel.test.ts` (cwd `MFE-Source/Linm.Web.RMMS.Mobile`) → FAIL.
- [ ] **Step 3: Implement** the five functions + type field.
- [ ] **Step 4: Run** the same command → PASS (old tests still pass).
- [ ] **Step 5: Commit (ask first)** `feat(gis-mobile): straight plan view math (pan/zoom/rotate)`

### Task 3: Phone view — viewer A, notice, labels

**Files:**
- Modify: `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsGis/StraightPlanView.tsx`
- Modify: `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsGis/styles.module.css:1401-1423` (`.planScroll`, `.planCanvas`, `.planSvg`) + new classes
- Modify: `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsGis/lookupStatic.ts` (near line 149)
- Modify docs: `Linm.RMMS.Data/specs/web-rmms-ph-map/ui/design.md`, `Linm.RMMS.Data/specs/web-rmms-ph-map/implement/web-rmms-ph-map.md` (one line each)

**Interfaces:**
- Consumes: Task 2 `PlanView`, `PLAN_VIEW_FIT`, `planFitScale`, `planZoom`, `planRotate`, `planTransform`, `planWindow`; Task 1 `matchedSegmentLabel`.
- Produces labels: `plan.zoomIn` «Phóng to» · `plan.zoomOut` «Thu nhỏ» · `plan.fit` «Vừa màn» · `plan.rotate` «Xoay 90°» · `plan.viewing` «Đang xem» · `plan.noAssetsOnSegment` «Chưa có tài sản gắn đoạn này trong dữ liệu (khớp theo đoạn {label}).» (replace `{label}` in the component).

- [ ] **Step 1: Viewport.** Replace `.planScroll` scroller with `.planViewport` (`position:relative; flex:1; min-height:0; overflow:hidden; touch-action:none; background:#eef1f4`), `data-pull-lock=""`. Measure size with a `ResizeObserver` on a ref → `{vw, vh}` state. Sheet wrapper `.planStage` absolutely centred 1400×900 (`left:50%; top:50%; margin:-450px 0 0 -700px`), `style={{ transform: planTransform(view, vw, vh) }}`; SVG `width=1400 height=900` (drop `width:100%`).
- [ ] **Step 2: Gestures.** `view` state (`PlanView`, initial `PLAN_VIEW_FIT`), pointer map in a `useRef<Map<number,{x:number;y:number}>>`. `onPointerDown`: `setPointerCapture`, add. `onPointerMove`: 1 pointer → add delta to `x,y`; 2 pointers → `planZoom(view, d1/d0, vw, vh)`. `onPointerUp` and `onPointerCancel` → delete the id. `onWheel` → `planZoom(view, Math.exp(-deltaY * 0.0015), vw, vh)`. Incident markers stay clickable: start a drag only after >4px movement, so a tap still reaches `onOpenIncident`.
- [ ] **Step 3: Controls** (match frame A): zoom chip top-left `{Math.round(scale*100)}%`; floating column bottom-right of 44px buttons `+`, `−`, Vừa màn, Xoay with `aria-label` from labels; km bar at the bottom only when `planWindow` ≠ null: `{plan.viewing} {fmtChainage(sheet.km + from)} – {fmtChainage(sheet.km + to)}` and a filled track `left: from*100%`, `width: max(2, (to-from)*100)%`.
- [ ] **Step 4: Reset on sheet change.** In the existing `wantKm` effect path, `setView(PLAN_VIEW_FIT)` when `sheet.km` changes (one `useEffect` on `sheet?.km`).
- [ ] **Step 5: Notice.** `sheet.matchedSegmentLabel` set and `symbols.length === 0 && kmPosts.length === 0` → blue notice `.planNotice` with `plan.noAssetsOnSegment`; `matchedSegmentLabel` set with assets → no notice; `kmRepeatsOnRoute && !matchedSegmentLabel` → old `segment.kmRepeats` note.
- [ ] **Step 6: Verify:** `yarn typecheck` and `yarn build` clean; model tests pass; locally open K2-60 → sheet fits, drag/pinch/wheel/rotate work, notice shows; open a non-repeating segment (QL1 Km641) → sign count equals the earlier Task 6 SQL count; drag in the viewport never triggers pull-to-refresh.
- [ ] **Step 7: Compare with prototype frame A:** list each difference with a reason (target 0).
- [ ] **Step 8: Docs:** one line in `ui/design.md` (viewer A + label matching) and `implement/web-rmms-ph-map.md` (files touched).
- [ ] **Step 9: Commit (ask first)** `feat(gis-mobile): straight plan viewer pan/zoom/rotate + segment-label assets`
