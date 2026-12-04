# Control hint — cuc-atgt (mobile · Hub ATGT `/cuc/atgt`)

| | |
|---|---|
| feature | `cuc-atgt` |
| title | An toàn giao thông |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`hub`** (STATUS · BY-URL · URL-MAP) |
| changeScope | `new_page` (native) · web page live |
| status | **done** |
| taskId | `task_5181928d` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web SSOT `SafetyHubPage.tsx` · zones `LAY-ATGT` / `PH-HUB` |
| ctx | `docs/context/features/cuc-atgt.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsActivity/SafetyHubPage.tsx` |
| webRoute | `/cuc/atgt` · twin `/hoat-dong/atgt` |
| webCommit | cite URL-MAP / BY-URL `/cuc/atgt` · SCREEN-HISTORY `9c06a0e14a0f876d49ef2b8dc55e3dca80c97c0f` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T06:44:31.000Z` |
| thisAction | **Hub `/cuc/atgt` only** · hero + 2 PlaceholderRow · **cấm** invent listDeferred / gộp twin |

**Cấm:** invent `api/v1/cuc/atgt/*` · typed CRUD new_page · ERP.* · mfeStdUrl · ship list từ demoItems · watermark · invent BY-URL list kids · toolbar/export Kind B · gộp asset tile ATGT.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech + tabs |
| [`cuc-atgt-bff-endpoints.md`](cuc-atgt-bff-endpoints.md) | 6 BFF · **không invent** |
| [`cuc-atgt-action-tree.md`](cuc-atgt-action-tree.md) | 7 tree + share |
| [`cuc-atgt-real-data.md`](cuc-atgt-real-data.md) | 6b real-data |

## § Source

| Source | Cite |
|--------|------|
| Web page | `SafetyHubPage.tsx` · `data-zone=LAY-ATGT` · `data-zone-hub=PH-HUB` · `ActivityScreen` |
| Layout | `HubCards.tsx` · `ActivityScreen` + `RowList` · photo `safety` |
| Lookup | `WebRmmsActivity/lookupStatic.ts` · `ACTIVITY_LOOKUP_STATIC` · `useActivityLabel` |
| Paths | `WebRmmsPhSafetyResult/paths.ts` · alias → hub focus · listDeferred ket-qua |
| Entry parent | `CucHomePage` / `cuc-dbvn` · HOME rowSafety → `/cuc/atgt` |
| Focus | `?focus=safetyReport\|safetyResult` (+ short report/result) |
| Auth | `ActivityScreen` · `guestLoginTo` · `/dang-nhap?next=` |
| URL-MAP / BY-URL | `/cuc/atgt` · slug `cuc-atgt` · kind **hub** · **api: —** |

## § Delta Current vs New (`new_page` · BY-URL hub)

| ID | Current | New | Surface |
|----|---------|-----|---------|
| GAP-MOB-ATGT-NAV-01 | specs draft stub | Native route `/cuc/atgt` · dual chrome | screen |
| GAP-MOB-ATGT-DATA-01 | — | **api none** · LOOKUP + auth + 2 placeholder | BFF |
| GAP-MOB-ATGT-PLACE-01 | 2 rows placeholder web | **giữ** placeholder · **cấm** invent list slug | hub |
| GAP-MOB-ATGT-TWIN-01 | twin route share page | `hoat-dong-atgt` pending_confirm | twin |
| GAP-MOB-ATGT-CRUD-01 | — | **cấm** typed CRUD new_page (hub-only) | pack |

**OUT:** listDeferred mount · invent Safety* API · Excel · ERP · mfeStdUrl · asset ATGT tile body.

## UI control — `#sc-cuc-atgt` (native dual)

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| pageTitle | An toàn giao thông | Text / NavTitle | ≥16 | `LinmTopBar` / ActivityScreen | LOOKUP `safetyTitle` · icon `shield` |
| navBack | Quay lại | BackButton | — | TopBar leading | → `cuc-dbvn` |
| heroPhoto | (safety hero) | Image | full | Image | `media/bg-safety-hq.jpg` · decorative · **≠** map |
| rowReport | Báo cáo An toàn giao thông | PlaceholderRow | label ≥16 | `LinmListRow` + pending | LOOKUP `safetyReport` · sub `safetyReportSub` · icon `chart` blue · **không** NavLink |
| rowResult | Kết quả xử lý | PlaceholderRow | label ≥16 | same | LOOKUP `safetyResult` · icon `bars` |
| pendingCopy | Chưa có màn hình. | Text | 13 | caption | LOOKUP `placeholder` · dưới mỗi row không `to` |
| rowChevron | › | Chrome | — | chevron | visual only |
| focusScroll | (focus) | chrome | — | scrollIntoView | `?focus=` |

## Fields (inventory)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| safetyTitle | An toàn giao thông | Text | * | LOOKUP | |
| heroPhoto | — | Image | * | asset | decorative |
| safetyReport | Báo cáo An toàn giao thông | PlaceholderRow | * | LOOKUP | no route |
| safetyReportSub | Tình hình tai nạn, sự cố, điểm đen, điểm tiềm ẩn TNGT trên các tuyến | Text | | LOOKUP | |
| safetyResult | Kết quả xử lý | PlaceholderRow | * | LOOKUP | no route |
| safetyResultSub | Kết quả khắc phục bất cập hạ tầng, điểm đen, kiến nghị ATGT | Text | | LOOKUP | |
| placeholder | Chưa có màn hình. | Text | * | LOOKUP | |

## § Tab index (GAP-TAB-01)

`tabs: none` trên content hub (1 surface · 2 placeholder rows). Shell stack header = chrome.

## § Demo dual

Cùng copy VN từ `ACTIVITY_LOOKUP_STATIC` · cùng zone `LAY-ATGT` / `PH-HUB` · cùng 2 row labels/subs/icons · cùng auth · cùng hero safety · cùng pending copy. **Cấm** invent icon · **cấm** thêm NavLink `to` khi web chưa có.

## Tech factors

| Factor | Hub `cuc-atgt` | Notes |
|--------|----------------|-------|
| GPS | no | |
| camera | no | |
| offline | **yes** (sau auth) | static hub · không BFF |
| map | no (hero decorative) | |
| biometric | no | |
| push | no | |
| token | **required** | guest → login `next=/cuc/atgt` |

## Hành vi

| Case | UI |
|------|-----|
| Guest open `/cuc/atgt` | Navigate login `next=/cuc/atgt` |
| Signed-in Appear | Hero + 2 placeholder rows · **không** GET |
| Tap row* | **không** navigate · giữ pending (parity web) |
| `?focus=safetyReport` (etc.) | scroll row nearest · highlight data-focus |
| Alias `/web-rmms-ph-safety-*` | redirect → hub `?focus=` (web) · native deep-link tương đương |
| Back | pop → `cuc-dbvn` |
| Leave dirty | N/A (không form) |

## UNCLEAR

**none** — web page + URL-MAP `api: —` chốt hub static · 2 rows placeholder · twin BY-URL có · listDeferred chưa mount = **không** invent.

## Handoff → PO

- packKind=`hub` · formPattern=N/A · AC = auth gate + hero + 2 placeholder rows + LOOKUP parity + focus scroll
- twin `hoat-dong-atgt` = pending_confirm (GAP-MOB-ACT-06)
- 2 kids = **không** enqueue (không BY-URL list · giữ placeholder)
- **cấm** AC Lưu/submit / list load trên slug này

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T06:44:31.000Z |
| contentHash | sha256:d0009fa05d8ab85ee415d6e359ea321825766ae7842ae15de22472df8b42cdb1 |
| sources | SafetyHubPage.tsx · HubCards.tsx · lookupStatic.ts · PhSafetyResult/paths.ts · URL-MAP `/cuc/atgt` |
| versionGate | ok |
| status | done |
| taskId | `task_5181928d` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
