# Feature context — web-rmms-layout

> **Slug:** `web-rmms-layout` · **Wave:** LAY-HOME + layout-10-11 (Cục public + hub hoạt động)  
> **Status:** draft → data_analy · **packKind:** `list` · **changeScope:** `edit_page`  
> **Demo:** N/A (master · **cấm** demo HTML / mock SSOT / dán JPEG tờ làm nền)  
> **MFE:** `Linm.Web.RMMS.Mobile` · khung phone `max-width` 430px · **cấm** iOS/Android native · **cấm** `/agent-qldb-workflow-mobile`  
> **BE:** `Linm.RMMS.WebService` + Mobile.Bff `:5202` · DOMAIN-MAP only · **cấm ERP.*** / Domains/Master  
> **mfeStdRoute:** `/web-rmms-layout` · **mfeStdUrl:** `http://localhost:9301/web-rmms-layout`  
> **Queue:** `/agent-qldb-workflow` · alias `web-rmms-layout` · **cấm** thay `/trang-chu` · **cấm** dựng `phan-quyen.jpg` / `time-line.jpg` thành màn

## 1. Mục tiêu

Khớp tờ **home-support** + **layout-10-11** lên **route/view đang có** trong Mobile MFE. **Menu giữa các màn trên tờ** → mở đúng route catalog. **Mọi action bên trong màn** = placeholder (đúng nhãn + dòng phụ). **Cấm** mở `/tai-san/danh-sach`, `/tuan-duong`, `/tuan-kiem`, `/nghiem-thu`, `/nhat-ky`, `/ban-do`, `/phan-anh` **từ các ô trong màn**. **Cấm** bịa flow / invent controller.

`activity_hub=six`: hub `/cuc/dbvn` và `/hoat-dong` = **6 hàng** home-support (có dòng phụ đúng tờ) — **không** thêm hàng tài sản trên hub. Màn tài sản = `/cuc/tai-san` (và alias activity `/hoat-dong/tai-san`).

## 2. Route map (đã có trong MFE)

| Id | Route | View / note |
|----|-------|-------------|
| M1 | `/cuc` | `PublicHomePage` · 3 cửa Thông tin / Hoạt động / Đường dây nóng |
| M2 | `/cuc/thong-tin` | `InfoHubPage` · 3 hàng · works = menu → `/cuc/tai-san` · map = menu → `/ban-do` · net = placeholder |
| M2-works | `/cuc/dbvn` · `/hoat-dong` | Hub **6** hàng + dòng phụ · `CucHomePage` / `ActivityHomePage` |
| M2-asset | `/cuc/tai-san` · `/hoat-dong/tai-san` | `AssetHubPage` · 6 ô + tra cứu |
| M2-map | `/ban-do` | peer Gis · **không** invent |
| M4 | `/cuc/duong-day-nong` | `HotlinePage` · hotline + địa chỉ |
| M4-mail | `/phan-anh` | peer FieldReflect · CTA mail |
| Plan | `…/ke-hoach` | 4 khu số 1–4 · 3 việc **không** tiền tố «Kế hoạch» · Thông tin chung placeholder |
| Patrol | `…/tuan` | Tuần đường · Tuần kiểm |
| Accept | `…/nghiem-thu` | Nghiệm thu · Thanh toán |
| Storm | `…/thien-tai` | 4 hàng + dòng phụ |
| Safety | `…/atgt` | 2 hàng + dòng phụ |
| Report | `…/bao-cao` | 6 ô **không** dòng phụ |

**Out:** thay `/trang-chu` · `phan-quyen.jpg` / `time-line.jpg` as screens · dòng phụ «Sổ nhật ký đã có» / «Mở đợt để vào sổ» · ERP Kind B filter · invent CRUD slug này.

## 3. Nguồn SSOT (cite)

| Source | Path |
|--------|------|
| Tờ home-support | `docs/img/layout/home-support.jpg` |
| Tờ layout-10-11 | `docs/img/layout/layout-10-11.jpg` |
| Catalog (cite) | `common/skill/rmms-implement-new-layout-feature/example/home-support-screens.md` · `layout-10-11-screens.md` |
| MFE views | `Linm.Web.RMMS.Mobile/src/pages/WebRmmsCucPublic` · `WebRmmsCuc` · `WebRmmsActivity` |
| Peer | `web-rmms-shell` · `web-rmms-home` · `web-rmms-gis` · `web-rmms-field-reflect` · asset hubs |
| DOMAIN-MAP | Auth · Notification chrome · Gis · Incident(phan-anh) · Asset cite · **GAP** slug `web-rmms-layout` |
| BFF | Mobile.Bff `mobile-bff/api/v1` `:5202` · **cấm** Web BFF base client |

## 4. API Live (layout = nav chrome)

| Surface | Prefix / path |
|---------|----------------|
| Mobile BFF | `http://localhost:5202` · `mobile-bff/api/v1` |
| Auth gate | login / session · `GET auth/profile` (role-gate chip Cục) |
| Deep peers | Gis `/ban-do` · FieldReflect `/phan-anh` · Asset list types · patrol/nghiem-thu peers |
| Layout slug | **không** invent LayoutController / mock list |

GPS trên hub layout: **không**. Deep map/reflect: peer rules · `navigator.geolocation` · deny → chặn CTA cần tọa độ · **cấm** fake.

## 5. UI HARD

- Phone frame `max-width: 430px`
- Nhãn: `useFormOptions()` / LOOKUP_STATIC copy keys — **cấm** hardcode nhãn mới trên JSX
- Header ảnh = file riêng trong `media/` — **cấm** dán JPEG tờ làm nền
- Icon: một silhouette / một key · màu đúng ô tờ
- Hub 6 hàng home-support có dòng phụ; báo cáo lưới 6 ô **không** dòng phụ

## 6. Delta vs code (edit_page)

| Area | Current | Target |
|------|---------|--------|
| `/hoat-dong` hub | `ActivityHomePage` **7** hàng (+ tài sản) | **6** hàng home-support · tài sản chỉ `/…/tai-san` |
| `/cuc/dbvn` | `CucHomePage` 6 hàng + sub | Giữ khớp tờ |
| Info / Hotline menu | map·mail placeholder | Menu tờ: map→`/ban-do` · mail→`/phan-anh` · works→`/cuc/tai-san` |
| Child hub **inner** actions | may deep-link peers | **Placeholder only** · cấm mở `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` `/ban-do` `/phan-anh` từ ô trong màn |
| Child hubs chrome | Plan/Asset/Patrol/Accept/Storm/Safety/Report | Khớp layout-10-11 nhãn/sub/icon |

## 7. DoD (data_analy)

- control-hint + real-data **done** · handoff compact  
- changeScope=`edit_page` · packKind=`list` · phone 430  
- Route inventory chỉ từ MFE + tờ · **cấm** bịa  
- PO/Design/Dev/QA **pending** (roleOnly)

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | `qa` | `await_confirm` | `2026-11-13T21:05:27.233Z` |
| mobile | — | — | — |
