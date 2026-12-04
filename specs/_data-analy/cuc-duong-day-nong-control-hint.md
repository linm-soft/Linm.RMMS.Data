# Control hint — cuc-duong-day-nong (mobile · Đường dây nóng)

| | |
|---|---|
| feature | `cuc-duong-day-nong` |
| title | Đường dây nóng |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`sheet`** (STATUS · URL-MAP) |
| changeScope | `new_page` (native) · web page live |
| status | **done** |
| taskId | `task_e3f8a3d9` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web SSOT `HotlinePage.tsx` `data-testid=cuc-hotline` `data-zone=LAY-M4` |
| ctx | **MISSING** `docs/context/features/cuc-duong-day-nong.md` — cite web page + URL-MAP · PO tạo CTX |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsCucPublic/HotlinePage.tsx` |
| webRoute | `/cuc/duong-day-nong` · `CucHotlinePage` |
| webCommit | `58fb53481fee3ea6261d1e248e146545fbb343e1` (SCREEN-HISTORY) |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-18T14:20:19.000Z` |
| thisAction | **Đường dây nóng** only · entry từ hub `cuc` door hot · **cấm** gộp `phan-anh` form |

**Cấm:** invent API hotline · ERP.* · mfeStdUrl · ship list từ demoItems · watermark process · gộp submit phản ánh vào slug này.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech + tabs |
| [`cuc-duong-day-nong-bff-endpoints.md`](cuc-duong-day-nong-bff-endpoints.md) | 6 BFF · **không invent** |
| [`cuc-duong-day-nong-action-tree.md`](cuc-duong-day-nong-action-tree.md) | 7 tree + share |
| [`cuc-duong-day-nong-real-data.md`](cuc-duong-day-nong-real-data.md) | 6b real-data |

## § Source (CTX missing → web SSOT)

| Source | Cite |
|--------|------|
| Web page | `HotlinePage.tsx` · zones `LAY-M4` · pills hotline/address · CTA mail |
| Lookup | `lookupStatic.ts` · `PUBLIC_LOOKUP_STATIC` keys `hot` `org` `hotline` `address` `addressValue` `mail` |
| Paths | `paths.ts` · `publicCucPaths.hotline` · `publicCucPaths.mail` → `/phan-anh` |
| URL-MAP | `/cuc/duong-day-nong` · slug `cuc-duong-day-nong` · kind sheet · **api: —** |
| Entry | `PublicHomePage.tsx` door → `publicCucPaths.hotline` |

## UI control — `#sc-cuc-hotline` (native dual)

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| bandHot | (hero photo) | Image | full-bleed | `LinmHeroImage` / Image | web `bg-hotline.jpg` · **cấm** invent icon |
| orgTitle | Cục Đường bộ Việt Nam | Text | ≥16 | `LinmSectionTitle` | lookup `org` |
| hotlinePill | Hotline: + số | PhoneLink | label **13** / num **≥16** | `LinmListRow` + `tel:` | `1900 545 570` · `href=tel:1900545570` |
| hotlineIcon | Phone white | Icon | — | reuse web `PhoneWhite` / SF phone | **cấm** invent glyph |
| addressPill | Địa chỉ: + value | Text | label **13** / body **≥16** | `LinmListRow` | lookup `address` + `addressValue` |
| addressIcon | Pin | Icon | — | reuse web `Pin` | |
| btnMail | Gửi phản ánh, kiến nghị | PrimaryButton / NavLink | 16 | `LinmPrimaryButton` | → feature `phan-anh` `/phan-anh` |
| mailIcon | Pen | Icon | — | reuse web `Pen` | |
| navBack | (chrome) | BackButton | 16 | shell | pop → hub `cuc` |

## § Tab index (GAP-TAB-01)

`tabs: none` — 1 surface sheet · không segment. Entry hub `cuc` door «Đường dây nóng».

## § Demo dual

Cùng copy VN từ `PUBLIC_LOOKUP_STATIC` · cùng zone ids `LAY-M4` / `#sc-cuc-hotline` · cùng số `1900 545 570` · cùng địa chỉ Ô D20… · cùng CTA «Gửi phản ánh, kiến nghị». **Cấm** invent icon ngoài Phone / Pin / Pen đã có trên web.

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | no | |
| camera | no | |
| offline | **yes** | static sheet · mở không cần BFF |
| map | no | |
| biometric | no | |
| push | no | |
| phone dialer | **yes** | OS `tel:1900545570` · iOS/Android dialer |
| token | optional | public surface · CTA mail có thể yêu cầu auth trên `phan-anh` |

## Hành vi

| Case | UI |
|------|-----|
| Appear | Render static org + hotline + address · **không** GET list |
| Tap số hotline | OS dialer `tel:1900545570` |
| Tap «Gửi phản ánh, kiến nghị» | push / deep-link feature `phan-anh` (`/phan-anh`) |
| Back | pop hub `cuc` |
| CTX file missing | PO tạo `docs/context/features/cuc-duong-day-nong.md` từ packet này |

## UNCLEAR

**none** — web page + URL-MAP `api: —` chốt static · sibling `phan-anh` đã map URL-MAP.

## Handoff → PO

| Field | Value |
|-------|-------|
| feature / packKind | `cuc-duong-day-nong` / **sheet** |
| phase_from / phase_to | `data_analy` **done** → `po` |
| BFF | `cuc-duong-day-nong-bff-endpoints.md` · **none** |
| Action tree | `cuc-duong-day-nong-action-tree.md` |
| Real-data | `cuc-duong-day-nong-real-data.md` |
| Next | `/agent-po-mobile` |
| Open for PO | tạo CTX file (path STATUS) · AC static + tel + CTA `phan-anh` |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T14:20:19.000Z |
| contentHash | sha256:5631bb014b82e60630a00edd38ed3c69db98aa78e45b1821d94046d3f9fa8002 |
| sources | HotlinePage.tsx · lookupStatic.ts · URL-MAP `/cuc/duong-day-nong` |
