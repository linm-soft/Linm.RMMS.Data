# Feature context — cuc-nghiem-thu

> **Slug:** `cuc-nghiem-thu` · **Wave:** Cục · Hub nghiệm thu / thanh toán  
> **Status:** data_analy · **packKind:** `hub` · **changeScope:** `new_page` (native)  
> **Demo:** **N/A** · web SSOT `AcceptHubPage.tsx` · **cấm** re-scan DemoRoot  
> **Web peer:** `Linm.Web.RMMS.Mobile` · route `/cuc/nghiem-thu` · twin `/hoat-dong/nghiem-thu` · zones `LAY-NT` · `PH-HUB`  
> **Native:** iOS + Android · zone `#sc-cuc-nghiem-thu` · **cấm** mfeStdUrl  
> **BE / BFF:** URL-MAP **api: —** · Mobile.Bff **none** trên slug · **cấm ERP.*** · **cấm** invent hub/summary / PhPay API  
> **Lookup:** `ACTIVITY_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')`  
> **Entry:** `cuc-dbvn` / ActivityHome `id=accept` → `nghiem-thu` · deep-link `/cuc/nghiem-thu` · guest → login `next=`  
> **thisAction:** Hub 2 RowList tiles (1 live `to` + 1 placeholder pay) · **cấm** gộp list/detail / typed CRUD / invent `to` pay

## 1. Mục tiêu

Màn **hub Nghiệm thu, thanh toán**: auth gate, title LOOKUP `acceptTitle`, tile Nghiệm thu NavLink → `cuc-nghiem-thu-danh-sach`, tile Thanh toán **placeholder** (`data-placeholder=1` · «Chưa có màn hình.» · **không** `to`). Không GET list · không form submit trên slug này. `?focus=acceptPay|pay` scroll tới tile pay.

## 2. changeScope HARD

| | |
|--|--|
| Scope | `new_page` native · web `AcceptHubPage` live |
| Cấm | invent `GET …/cuc/nghiem-thu` · invent `to` cho pay / PhPay* list · ERP.* · mfeStdUrl · watermark · typed CRUD · gộp list/detail body |
| Sibling | `cuc-nghiem-thu-danh-sach` · `cuc-nghiem-thu-danh-sach-detail` (done cite) · twin `hoat-dong-nghiem-thu` — enqueue `pending_confirm` · **cấm** auto start |

## 3. Màn / zone

| Id | Surface | Việc |
|----|---------|------|
| `#sc-cuc-nghiem-thu` / `LAY-NT` | hub full · dual | root · `data-zone-hub=PH-HUB` |
| pageTitle | Text | LOOKUP `acceptTitle` = Nghiệm thu, thanh toán |
| tileAccept | HubTile / NavLink | LOOKUP `acceptList` + `acceptListSub` · `to` → `cuc-nghiem-thu-danh-sach` · `id=accept` · feature `web-rmms-ph-accept` |
| tilePay | HubTile placeholder | LOOKUP `acceptPay` + `acceptPaySub` · **no `to`** · pending caption · `id=pay` · feature `web-rmms-ph-pay` |
| navBack | Back | `useActivityBase` → `cuc-dbvn` (path `/cuc/…`) · twin base `/hoat-dong` |

**tabs:** none · 1 surface hub.

## 4. Real-data bind (cite analy)

| uiField | Source |
|---------|--------|
| title / tile labels / subs / placeholder | LOOKUP_STATIC (`acceptTitle` / `acceptList*` / `acceptPay*` / `placeholder`) |
| tileAccept | static RowList · live `to` via `acceptListBase(pathname)` |
| tilePay | static · **không** nav · `data-placeholder=1` |
| auth | `guestLoginTo` trong `ActivityScreen` · guest → `/dang-nhap?next=` |

**offline:** mở được sau auth · không BFF. **map/progress:** none.

## 5. Out of scope

- List/detail nghiệm thu — owner `cuc-nghiem-thu-danh-sach` · `cuc-nghiem-thu-danh-sach-detail`
- Field pack `/nghiem-thu` create/edit — **≠** slug này
- PhPay list `/thanh-toan` — deferred · **cấm** invent trên hub
- Twin body — share page · slug `hoat-dong-nghiem-thu`

## Cite

- `specs/_data-analy/cuc-nghiem-thu-{control-hint,real-data,bff-endpoints,action-tree}.md`
- Web: `AcceptHubPage.tsx` · `HubCards.tsx` · `lookupStatic.ts` · PhAccept `paths.ts`
- URL-MAP `/cuc/nghiem-thu` · kind hub · api —

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T05:34:45.886Z` |
