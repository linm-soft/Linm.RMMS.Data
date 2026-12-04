# Feature context — cuc-duong-day-nong

> **Slug:** `cuc-duong-day-nong` · **Wave:** Public Cục · Đường dây nóng  
> **Status:** po · **packKind:** `sheet` · **changeScope:** `new_page` (native)  
> **Demo:** **N/A** · web SSOT `HotlinePage.tsx` · **cấm** re-scan DemoRoot  
> **Web peer:** `Linm.Web.RMMS.Mobile` · route `/cuc/duong-day-nong` · `data-testid=cuc-hotline` · `LAY-M4`  
> **Native:** iOS + Android · **cấm** mfeStdUrl  
> **BE / BFF:** URL-MAP **api: —** · Mobile.Bff **none** trên slug · **cấm ERP.*** · **cấm** invent hotline API  
> **Lookup:** `PUBLIC_LOOKUP_STATIC` · keys `hot` `org` `hotline` `address` `addressValue` `mail`  
> **Entry:** hub `cuc` door «Đường dây nóng»  
> **Sibling CTA:** `phan-anh` `/phan-anh` · pending_confirm · **cấm** auto start (GAP-MOB-ACT-06)

## 1. Mục tiêu

Màn **sheet tĩnh** hiển thị tổ chức Cục Đường bộ, số hotline **1900 545 570** (tap → OS dialer `tel:1900545570`), địa chỉ trụ sở, hero ảnh, và CTA **Gửi phản ánh, kiến nghị** → feature `phan-anh`. Không GET list · không form submit trên slug này.

## 2. changeScope HARD

| | |
|--|--|
| Scope | `new_page` native · web HotlinePage đã live |
| Cấm | invent `GET/POST …/hotline` · gộp POST incident vào slug · mock số khác · ERP.* · watermark process |
| Sibling | `phan-anh` = CTA nav only · **không** AC Lưu/submit trên owner |

## 3. Màn / zone

| Id | Surface | Việc |
|----|---------|------|
| `#sc-cuc-hotline` | sheet full · phone ≤430 | org + hotline pill + address pill + CTA mail · dual iOS/Android |
| bandHot | hero Image | asset `bg-hotline.jpg` · **cấm** invent icon |
| hotlineNumber | PhoneLink | `1900 545 570` · `tel:1900545570` |
| btnMail | PrimaryButton / NavLink | → `/phan-anh` |
| navBack | chrome | pop → hub `cuc` |

**tabs:** none · 1 surface.

## 4. Real-data bind (cite analy)

| uiField | Source |
|---------|--------|
| orgTitle | LOOKUP `org` · Cục Đường bộ Việt Nam |
| hotlineNumber | page const · `1900 545 570` |
| addressValue | LOOKUP `addressValue` · Ô D20… Hà Nội |
| btnMail | LOOKUP `mail` · nav `phan-anh` |
| bandHot | static asset |

**offline:** mở được không cần BFF. **map/progress:** none.

## 5. Out of scope

- Form phản ánh / POST `/incident/incidents` (owner = `phan-anh`)
- API hotline / duty-logs
- Grid/Report Kind B · Excel · DES-GRID
- Signup / xóa tài khoản (không signup trên sheet)

## Cite

- `specs/_data-analy/cuc-duong-day-nong-{control-hint,real-data,bff-endpoints,action-tree}.md`
- Web: `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsCucPublic/HotlinePage.tsx` · `lookupStatic.ts`
- URL-MAP `/cuc/duong-day-nong` · kind sheet · api —

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `dev` | `pending` | `2026-11-18T14:42:42.212Z` |
