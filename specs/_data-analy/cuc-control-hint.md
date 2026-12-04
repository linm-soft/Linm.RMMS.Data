# Control hint — cuc (mobile · Public hub Cục)

| | |
|---|---|
| feature | `cuc` |
| title | Trang chủ công khai Cục (AI-RMMS) |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`hub`** (STATUS · URL-MAP) |
| changeScope | `new_page` (native) · web page live |
| status | **done** |
| taskId | `task_45f9bd09` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web SSOT `PublicHomePage.tsx` `data-testid=cuc-public-home` `data-zone=LAY-M1` |
| ctx | `docs/context/features/cuc.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsCucPublic/PublicHomePage.tsx` |
| webRoute | `/cuc` · `CucPublicHomePage` |
| webCommit | cite SCREEN-HISTORY / URL-MAP `/cuc` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-18T14:49:42.000Z` |
| thisAction | **Hub `/cuc` only** · 3 doors enqueue `pending_confirm` · **cấm** gộp InfoHub / hotline / dbvn body |

**Cấm:** invent API home · ERP.* · mfeStdUrl · ship list từ demoItems · watermark process · gộp submit / child form vào slug này.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech + tabs |
| [`cuc-bff-endpoints.md`](cuc-bff-endpoints.md) | 6 BFF · **không invent** |
| [`cuc-action-tree.md`](cuc-action-tree.md) | 7 tree + share |
| [`cuc-real-data.md`](cuc-real-data.md) | 6b real-data |

## § Source

| Source | Cite |
|--------|------|
| Web page | `PublicHomePage.tsx` · zones `LAY-M1` · 3 doors |
| Layout | `SkyLayout.tsx` · brand + map stage + mark + optional `ShellTabBar` |
| Lookup | `lookupStatic.ts` · `PUBLIC_LOOKUP_STATIC` |
| Paths | `paths.ts` · `publicCucPaths.home/info/work/hotline` · login next |
| URL-MAP | `/cuc` · slug `cuc` · kind **hub** · **api: —** |

## UI control — `#sc-cuc` (native dual)

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| logoRing | RMMS / AI-RMMS | Image | — | Image / logo asset | web `/icons/logo.svg` · **cấm** invent glyph |
| brandOrg | Cục Đường bộ Việt Nam | Text | ≥16 | `LinmSectionTitle` | LOOKUP `org` |
| brandOrgEn | Vietnam Road Administration | Text | 13 | caption | LOOKUP `orgEn` |
| brandBar / flagLine | (decorative) | Divider | — | chrome | web `brandBar` · `flagLine` |
| homeMap | (map stage) | Image | full | Image | `map-bg.svg` · decorative · **≠** map pack |
| brandMark | AI-RMMS | Text / Display | hero | `LinmBrandMark` / H1 | LOOKUP `mark` |
| doorInfo | Thông tin về hệ thống đường bộ | HubDoor / NavLink | label ≥16 | `LinmHubTile` / door row | → `cuc-thong-tin` · auth gate |
| doorInfoIcon | road | Icon | — | reuse ActivityIcon `road` | **cấm** invent |
| doorWork | Hoạt động quản lý, bảo trì đường bộ | HubDoor / NavLink | label ≥16 | `LinmHubTile` / door row | → `cuc-dbvn` · auth gate |
| doorWorkSub | Dành cho cán bộ được cấp quyền | Text | 13 | caption + Lock | LOOKUP `workSub` |
| doorWorkIcon | SafetyGear | Icon | — | reuse web `SafetyGear` | |
| doorHot | Đường dây nóng | HubDoor / NavLink | label ≥16 | `LinmHubTile` / door row | → `cuc-duong-day-nong` |
| doorHotIcon | PhoneWhite | Icon | — | reuse web `PhoneWhite` | |
| doorChevron | › | Chrome | — | chevron | không route riêng |
| shellTabs | (tab bar) | ShellTabs | 13 | `ShellTabBar` | khi `showSkyMenu` · **shared_kit** · **cấm** enqueue |

## § Tab index (GAP-TAB-01)

`tabs: none` trên content hub (1 surface doors). Shell tab bar = chrome `shared_kit` — không segment body.

## § Demo dual

Cùng copy VN từ `PUBLIC_LOOKUP_STATIC` · cùng zone `LAY-M1` / `#sc-cuc` · cùng 3 door labels · cùng auth gate info/work · cùng hotline door public. **Cấm** invent icon ngoài road / SafetyGear / PhoneWhite / Lock đã có trên web.

## Tech factors

| Factor | Hub `cuc` | Notes |
|--------|-----------|-------|
| GPS | no | |
| camera | no | |
| offline | **yes** | static hub · mở không cần BFF |
| map | no (decorative bg only) | sibling map = `cuc-ban-do-so` qua `cuc-thong-tin` |
| biometric | no | |
| push | no | |
| token | optional | door info/work → login nếu chưa token |
| phone dialer | no | sibling hotline |

## Hành vi

| Case | UI |
|------|-----|
| Appear | Brand + 3 doors · **không** GET list |
| Tap doorInfo (signed-in) | push `cuc-thong-tin` |
| Tap doorInfo (guest) | login `next=/cuc/thong-tin` |
| Tap doorWork (signed-in) | push `cuc-dbvn` |
| Tap doorWork (guest) | login `next=/cuc/dbvn` |
| Tap doorHot | push `cuc-duong-day-nong` (public) |
| Leave dirty | N/A (không form) |

## UNCLEAR

**none** — web page + URL-MAP `api: —` chốt hub static · 3 sibling slug đã có URL-MAP.

## Handoff → PO

| Field | Value |
|-------|-------|
| feature / packKind | `cuc` / **hub** |
| phase_from / phase_to | `data_analy` **done** → `po` |
| BFF | `cuc-bff-endpoints.md` · **none** |
| Action tree | `cuc-action-tree.md` |
| Real-data | `cuc-real-data.md` |
| Next | `/agent-po-mobile` |
| Open for PO | AC 3 doors + auth gate · **cấm** gộp child hubs |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T14:49:42.000Z |
| contentHash | sha256:de99c5b606524fff7722a615572ccf49d5791aae93a20a994a8c17535bfac6bc |
| sources | PublicHomePage.tsx · SkyLayout.tsx · lookupStatic.ts · paths.ts · URL-MAP `/cuc` |
