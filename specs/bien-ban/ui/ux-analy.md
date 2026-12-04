# UX analy — bien-ban

**Sources:** prototype/ios · prototype/android · ui/design.md · `_data-analy/bien-ban-control-hint.md` + `bien-ban-real-data.md` (hash skip) · po/requirement.md  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · success `#3CB448` · warn `#FCB43C` · danger `#F03C30` · surface iOS `#F2F2F7` / Android `#FFFBFE`  
**Command:** `/mobile-ui-ux-analy`

## 1. IA

```
home / Field → push bien-ban / BB-01 (DES-MOB-BB-LIST)
  !auth → guestGate → login
  GET patrol/petitions?kind=hanh-lang → cards / empty / error
  search debounce 300ms → GET search
  BB-07 «Từ tuần đường» → bien-ban-td-new
  BB-07 «Từ tuần kiểm» → bien-ban-tk-new
  row press → bien-ban-detail
  back → home/Field
```

In-page tabs: **none**. Filter: **search only**. Export: **none**. Toolbar: title shell · **không** reload icon riêng · **không** status/route chips P1.

## 2. Màn

| DES / id | Tên VN | iOS chrome | Android chrome | CTA |
|----------|--------|------------|----------------|-----|
| DES-MOB-BB-LIST `BB-01` | Đề nghị biên bản | LargeTitle + search | TopAppBar + search | list |
| DES-MOB-BB-PILLS `BB-07` | CTA tạo | chip row | chip row | → child create |
| DES-MOB-BB-CARD `row.*` | Card | pressable card | pressable card | → detail |
| DES-MOB-BB-GUEST `guestGate` | Guest | empty + primary | empty + primary | → login |

## 3. Zone

### DES-MOB-BB-LIST `BB-01`

| Zone | User thấy | Map | SwiftUI | Compose |
|------|-----------|-----|---------|---------|
| Nav | Title + back | LargeTitle/TopBar | `LinmLargeTitle` | `LinmTopBar` |
| Search | Tìm mã, tuyến, nội dung… | Text search | search field | same |
| Pills `BB-07` | Từ tuần đường / tuần kiểm | Button chip ×2 | chips | same |
| Loading/Error/Empty | §E copy | state | Empty/Toast | same |
| Card `row.*` | code·status·kind·route·km·content | list card | `LinmListCard` | same |
| Guest | Đăng nhập… | Empty + primary | EmptyChrome | same |

**States:** guest · loading · ready · empty · error  
**OUT:** export · status/route filter chips P1 · typed CRUD · invent API · gộp create/detail form · map.

## 4. Copy SSOT

Đề nghị biên bản · Tìm mã, tuyến, nội dung… · Từ tuần đường · Từ tuần kiểm · Đang tải… · Chưa có đề nghị hành lang · Tạo đề nghị từ tuần đường hoặc tuần kiểm. · Không tải danh sách. Thử lại. · Đăng nhập để xem đề nghị biên bản. · Đăng nhập · Chưa phân loại · Hành lang · `—`

**Cấm trên máy:** export · filter chip status/route P1 · «bản Gói» · watermark · raw alert · ERP copy · invent status ngoài PETITION_STATUS.

## 5. Brand

Primary `#0C84C0` · deep `#086A9A` · warn `#FCB43C` · success `#3CB448` · danger `#F03C30` · radius card 14–16 · pill radius 999 · **cấm** M3 tím indicator trên Android.

## 6. Signal

N/A badge trên slug (entry từ home/Field). Guest/error = empty/banner+toast — **không** giả list khi BFF OK.

## 7. Pictogram

Back chevron dual · search field · status chip · card chevron optional. **Cấm** Material invent ngoài kit map · **cấm** FAB (create = pills BB-07).

## 8. Motion

Không `/wf-anim`. Search debounce · card press opacity · pill press · toast fade · state crossfade guest↔list.

## 9. GAP

| ID | Demo vs native | Quyết định |
|----|----------------|------------|
| GAP-DES-DEMO-RESCAN-01 | hash skip | **PASS** · control-hint + real-data · không crawl |
| GAP-F-BB-01 | CTX | **PASS** · PO closed |
| GAP-F-BB-02 | export / filter chips P1 | **PASS** · OUT · cấm invent |
| GAP-F-BB-03 | child sheets | **PASS** · enqueue riêng · không implement trên list |
| GAP-F-BB-04 | sổ 07 | **PASS** · detail peer only |
| GAP-MOB-BB-SCR-01 | dual Design + reviewUrl | **PASS** · this turn |
| kit_missing | LargeTitle/search/chip/card/Empty/Toast | **implement_kit** |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| generatedAt | 2026-11-20T02:30:00.000Z |
| versionGate | ok |
| contentHash | sha256:bien-ban-design-list-20261120a |
| taskId | task_0e84aa3f |
| status | confirmed |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=2 versionGate=ok -->
