# Action tree — hoat-dong-tai-san (Hub tài sản Activity)

| | |
|---|---|
| feature | `hoat-dong-tai-san` |
| owner | **this pack** · Asset hub twin · `#sc-hoat-dong-tai-san` · `LAY-ASSET` |
| parent | deep-link `/hoat-dong/tai-san` · back chrome → `hoat-dong` · **không** row trên root HUB (GAP-LAY-HUB-7) |
| web | `AssetHubPage.tsx` · route `/hoat-dong/tai-san` · twin `/cuc/tai-san` |
| demo | N/A · zone `LAY-ASSET` · Design dual proto pending |
| kind | **`hub`** (STATUS · BY-URL · CTX) |
| changeScope | `new_page` |
| taskId | `task_419bf0c9` |
| generatedAt | `2026-11-20T08:06:10.000Z` |

## § Delta Current vs New

| Action | Current | New |
|--------|---------|-----|
| Open hub | web `/hoat-dong/tai-san` live | Native owner slug `hoat-dong-tai-san` · same tiles + CTA |
| API | none | giữ none · **cấm** invent |
| Root HUB row | không trên `hoat-dong` | giữ OUT · GAP-LAY-HUB-7 |
| Auth | guest → login next path | parity native |
| Search CTA | twin list URL-MAP | enqueue `hoat-dong-tai-san-tra-cuu` pending_confirm · **cấm** auto start |
| Peer | `cuc-tai-san` done | cite only · **không** overwrite |

## Tree

```
deep-link / hoat-dong (back only · **không** row root)
└── hoat-dong-tai-san               ← kind=hub · LAY-ASSET · owner · **this turn**
    ├── (6 placeholder tiles)       ← same-slug display · **cấm** enqueue
    ├── (focus scroll)              ← chrome · **cấm** enqueue
    ├── hoat-dong-tai-san-tra-cuu   ← btnSearch assetSearch · pending_confirm
    ├── cuc-tai-san                 ← twin peer · cite done · **không** enqueue
    └── dang-nhap                   ← auth gate · reuse · **không** enqueue
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `hoat-dong-tai-san` | deep-link / back `hoat-dong` | Asset hub twin | `/hoat-dong/tai-san` · `LAY-ASSET` · PH-HUB | hub | twin | `cuc-tai-san` chrome | AssetHubPage tiles + assetSearch | deep-link | **this turn** `task_419bf0c9` |
| `hoat-dong-tai-san-tra-cuu` | `hoat-dong-tai-san` | Search CTA | `data-field=assetSearch` · `/hoat-dong/tai-san/tra-cuu` | list | twin | — | `assetSearchListBase` · URL-MAP | hub CTA | **pending_confirm** |
| `hoat-dong-tai-san-tra-cuu-detail` | list | Detail | URL-MAP sheet | sheet | twin | — | — | **không** CTA hub | **không** từ hub |
| `cuc-tai-san` | — | Twin product | `/cuc/tai-san` | hub | twin peer | analy **done** | same page | peer | **không** (cite) |
| `dang-nhap` | — | Auth gate | login `next=` | sheet | reuse | `dang-nhap` | — | guest | **không** |
| `hoat-dong` | — | Parent back | `/hoat-dong` | hub | reuse | — | — | back | **không** từ tile |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| pageTitle / shell stack header | chrome · LOOKUP title |
| 6 HubTile placeholder (`road`…`other`) | display · `data-placeholder=1` · **không** `to` trên web |
| tile pending copy | LOOKUP `placeholder` · cùng slug |
| `?focus=` scroll | chrome · không màn mới |
| Back → `hoat-dong` | parent nav chrome |
| ShellTabBar | `shared_kit` |

## Enqueue sibling (pending_confirm · cấm auto start · GAP-MOB-ACT-06)

| feature | status | note |
|---------|--------|------|
| `hoat-dong-tai-san-tra-cuu` | **pending_confirm** | URL-MAP list · GET road-assets · **cấm** start trong role này |
| `cuc-tai-san` | **done** (cite) | peer twin · **không** re-enqueue / overwrite |

## Cấm enqueue từ hub `hoat-dong-tai-san`

| Control / child | Why |
|-----------------|-----|
| Invent `hoat-dong-tai-san-road` / bridge / tunnel / culvert / atgt / other | tile **không** có `to` · GAP-MOB-ACT-07 |
| `hoat-dong-tai-san-tra-cuu-detail` | thuộc list · không CTA trên hub |
| `/tai-san` WebRmmsAssetHub siblings | khác URL-MAP · ≠ ActivityAsset |
| Login form submit | GAP-MOB-ACT-07 · auth reuse |
| typed CRUD / export | không có trên hub |
| Row trên `hoat-dong` root | GAP-LAY-HUB-7 · không có row |

**GAP-MOB-ACT-01:** ok — 1 slug owner.  
**GAP-MOB-ACT-03:** search CTA → pending_confirm · peer cite done.  
**GAP-MOB-ACT-04:** share/reuse/mapCite stamped.  
**GAP-MOB-ACT-07:** không enqueue placeholder / submit trên owner.  
**GAP-MOB-BFF-01:** api none · Step 4b N/A.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-20T08:06:10.000Z` |
| taskId | `task_419bf0c9` |
| contentHash | sha256:1ae47497f0bec42c3dc5e4eb2720e473515e3e3bbf023683ab1e0bc553fcfdec |
