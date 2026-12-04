# Control hint — hoat-dong (mobile · Hub hoạt động `/hoat-dong`)

| | |
|---|---|
| feature | `hoat-dong` |
| title | Hoạt động quản lý, bảo trì đường bộ |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`hub`** (STATUS · BY-URL · URL-MAP) |
| changeScope | `new_page` (native) · web page live |
| status | **done** |
| taskId | `task_b7ee0c01` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web SSOT zone `LAY-HUB` |
| ctx | `docs/context/features/hoat-dong.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsActivity/ActivityHomePage.tsx` |
| webRoute | `/hoat-dong` · `ActivityHomePage` |
| webCommit | `7c5edb38d33a2eff04c423bc61da1792a2f0eb5a` (SCREEN-HISTORY) |
| byUrl | `BY-URL.md` · `hoat-dong` · hub · yes |
| urlMap | `URL-MAP.md` · `ActivityHomePage` · **api: —** |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-20T04:38:00.000Z` |
| thisAction | **Hub `/hoat-dong` only** · hero + 6 HubRow nav · **cấm** typed CRUD · **cấm** gộp body sibling · **cấm** row tài sản trên root (GAP-LAY-HUB-7) |

**Cấm:** invent `api/v1/hoat-dong*` / hub-summary · ERP.* · Domains/Master · mfeStdUrl · ship list từ demoItems · watermark · FilterBar/export · deep list từ ô hub (GAP-LAY-INNER-DEEP) · Step 4b / MIG ở role này.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech + tabs |
| [`hoat-dong-bff-endpoints.md`](hoat-dong-bff-endpoints.md) | 6 BFF · **không invent** |
| [`hoat-dong-real-data.md`](hoat-dong-real-data.md) | 6b real-data |
| [`hoat-dong-action-tree.md`](hoat-dong-action-tree.md) | 7 tree + share |

## § Source

| Source | Cite |
|--------|------|
| Web page | `ActivityHomePage.tsx` · `HubCards.ActivityHome` · `data-zone=LAY-HUB` |
| Lookup | `lookupStatic.ts` · `ACTIVITY_LOOKUP_STATIC` · OMS `web-rmms-activity` |
| Paths | `paths.ts` · `activityPaths.root` + 6 tails · **không** asset trên HUB array |
| Icons | `ActivityIcons.tsx` · cal / tools / tasks / cloud / shield / chart |
| Hero | `media/bg-home-hq.jpg` |
| Auth | `guestLoginTo` → `/dang-nhap?next=/cuc/dbvn` khi guest |
| URL-MAP | `/hoat-dong` · slug `hoat-dong` · kind **hub** · **api: —** |
| BY-URL | `hoat-dong` · hub · yes |
| Peer | `cuc-dbvn` / Activity chrome share — **không** overwrite peer packs |

## § Delta Current vs New (`new_page` · BY-URL hub)

| ID | Current | New (BY-URL + ActivityHomePage) | Surface |
|----|---------|----------------------------------|---------|
| GAP-MOB-HD-HUB-01 | slug specs draft · CTX missing → filled | Native route `/hoat-dong` · same hub RO | screen |
| GAP-MOB-HD-HUB-02 | — | **api none** · LOOKUP + static hero · **cấm** invent hub API | BFF |
| GAP-MOB-HD-HUB-03 | — | 6 rows → BY-URL sibling hubs · pending_confirm | nav |
| GAP-MOB-HD-HUB-04 | GAP-LAY-HUB-7 | **không** row `tai-san` trên root · owner `hoat-dong-tai-san` | pack |
| GAP-MOB-HD-HUB-05 | — | **cấm** typed CRUD / FilterBar / export trên hub | pack |
| GAP-MOB-HD-AUTH-01 | web guest redirect | Native auth gate · next `/cuc/dbvn` parity | auth |
| GAP-MOB-HD-DUAL-01 | Design pending | Dual iOS/Android proto + reviewUrl | dual |

**OUT:** invent hub API · ERP.* · mfeStdUrl · gộp list/sheet sibling · deep PH từ ô hub · overwrite `cuc-dbvn` artifacts.

**Reuse:** ActivityIcon kit · shell TopBar · `dang-nhap` auth · LOOKUP keys web.

## § Tab / filter / toolbar

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | Hub screen | `#sc-hoat-dong` · `LAY-HUB` | packKind=`hub` |
| — | In-page tabs | `tabs: none` | Shell tab host active |
| — | Filter bar | `filter: none` | **cấm** invent Kind B |
| — | Toolbar | `toolbar: none` | title shell only · **không** reload API |
| — | Toolbar export | `export: none` | pack hub · **cấm invent** |

## UI control — `#sc-hoat-dong` (native dual)

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| pageTitle | Hoạt động quản lý, / bảo trì đường bộ | Text (2 line) | ≥16 | shell / `LinmTopBar` | LOOKUP `rootLine1` + `rootLine2` |
| navBack | (chrome) | BackButton | 16 | `LinmTopBar` | → `trang-chu` / shell |
| heroPhoto | (ảnh) | ImageHero | full | Image | `bg-home-hq.jpg` · decorative · `#hero-photo` |
| rowPlan | Kế hoạch bảo trì | HubRow / NavLink | ≥16 | `LinmHubRow` · `#row-plan` | sub LOOKUP · icon `cal` · → `hoat-dong-ke-hoach` |
| rowPatrol | Hoạt động Tuần đường và Tuần kiểm đường bộ | HubRow | ≥16 | `#row-patrol` | icon `tools` · → `hoat-dong-tuan` |
| rowAccept | Nghiệm thu, thanh toán | HubRow | ≥16 | `#row-accept` | icon `tasks` · → `hoat-dong-nghiem-thu` |
| rowStorm | Phòng chống thiên tai | HubRow | ≥16 | `#row-storm` | icon `cloud` · → `hoat-dong-thien-tai` |
| rowSafety | An toàn giao thông | HubRow | ≥16 | `#row-safety` | icon `shield` · → `hoat-dong-atgt` |
| rowReport | Báo cáo, thống kê | HubRow | ≥16 | `#row-report` | icon `chart` · → `hoat-dong-bao-cao` |
| rowChevron | › | Chrome | — | chevron | không route riêng |
| guestRedirect | (auth) | Navigate | — | `dang-nhap` | guest · **không** render hub |
| shellTabs | (tab bar) | ShellTabs | 13 | `ShellTabBar` | shared_kit · **cấm** enqueue |

### Fields (inventory)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| rootLine1/2 | title 2 dòng | Text | * | LOOKUP | shell |
| heroPhoto | (ảnh) | ImageHero | * | asset | decorative |
| rows[6] | title+sub+icon | HubRow | * | LOOKUP + paths | nav sibling |
| row.tai-san | — | — | — | **OUT** | GAP-LAY-HUB-7 · không trên root |

## § Demo dual

demo **N/A**. Dual parity web `ActivityHomePage` / `LAY-HUB` / LOOKUP `web-rmms-activity`:

| # | iOS | Android | notes |
|---|-----|---------|-------|
| Title | 2 dòng LOOKUP | **same** | |
| Hero | home photo | **same** | |
| 6 rows | plan…report | **same** order | |
| Auth guest | → đăng nhập | **same** next | |
| Back | shell / trang-chu | **same** | |

**Cấm** invent icon ngoài ActivityIcon names web · **cấm** thêm row tài sản trên root.

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | no | sibling tuần / map |
| Camera | no | |
| Offline | **yes** (sau auth) | static hub · **không** cần BFF |
| Map | no | decorative hero ≠ GIS |
| Biometric | no | |
| Push | no | |
| JWT | **required** | guest → login · **không** GET |

## Hành vi

| Case | UI |
|------|-----|
| Guest | Navigate login `next=/cuc/dbvn` · **không** hiện hub |
| Appear signed-in | hero + 6 rows · **không** GET |
| Tap row | push sibling slug · **không** implement sibling turn này |
| Sibling chưa native | CTA vẫn route đúng slug · blocker theo feature đó |
| Back | pop → `trang-chu` / shell |
| Leave dirty | N/A (không form) |

## UNCLEAR

**none** — web + URL-MAP `api: —` + BY-URL hub chốt · 6 sibling URL-MAP đã có · CTX filled this turn.

## Handoff → PO

DoD: màn mở = hero + 6 HubRow thật (nav) · auth gate · dual Design · **không** API trên slug · **không** row tài sản root.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T04:38:00.000Z |
| versionGate | ok |
| taskId | `task_b7ee0c01` |
| status | done |
| contentHash | sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
