# Harness — Góp ý (route peer `web-rmms-feedback`)

> schemaVersion 2 · updatedAt 2026-12-05T02:47:56Z · status fresh · lane web
> MFE = `Linm.Web.RMMS.Mobile` (`dev`). Path `src/…` tương đối MFE.

## 1. Tóm tắt
Route peer `/web-rmms-feedback` (hằng `paths.feedback`) dành cho màn Góp ý khi mount — hiện **chưa mount**: không có màn, không gọi API.
Tính năng Góp ý thật trên web mobile chạy ở `/toi/gop-y` → xem card [`gop-y`](gop-y.md). Sửa / hỏi về Góp ý → dùng card `gop-y`, không dùng card này.

## 2. Màn & route
| Route | Page component | Con chính |
|-------|----------------|-----------|
| `/web-rmms-feedback` (`paths.ts` `feedback`) — `src/pages/WebRmmsShell/paths.ts:20` | chưa thấy trong code (không có `<Route>` trong `src/index.tsx`) | — |

- `MOUNTED_PEER_ROUTES` rỗng, comment: feedback / cam-view chưa mount, tab Tôi dùng toast `me.peerPending` — `src/pages/WebRmmsShell/paths.ts:44`, `:45`.
- `paths.feedback` chưa thấy nơi dùng ngoài khai báo.
- Hàng «Góp ý hệ thống» ở tab Tôi (chỉ khi `staff`) điều hướng thẳng `/toi/gop-y`, không qua route này — `src/pages/WebRmmsShell/MeTabPage.tsx:323`, `:328`.
- Nhãn: key `feedback` = «Góp ý» (chưa thấy nơi dùng), `feedbackSystem` = «Góp ý hệ thống» — `src/services/shell/lookupStatic.ts:132`, `:133`. Toast `peerPending` = «Tính năng chưa mở trên bản này.» — `src/services/shell/lookupStatic.ts:151`.

## 3. Luồng dữ liệu
Không có call API từ route này (`integrate[]` rỗng). Luồng góp ý (`api/v1/integration/feedbacks`, upload ảnh, ghim ảnh, Dev thread) xem card `gop-y` § 3.

State giữa màn: chưa thấy trong code.

## 4. Quyền & luật nghiệp vụ
- Route chỉ coi là có khi nằm trong `MOUNTED_PEER_ROUTES` — `src/pages/WebRmmsShell/paths.ts:44`; hiện rỗng → «chưa mở» (theo comment `paths.ts:45`).
- Lối vào Góp ý ở tab Tôi chỉ hiện khi `staff` — `src/pages/WebRmmsShell/MeTabPage.tsx:323`.
- Permission / role riêng cho route này: chưa thấy trong code. Luật góp ý (admin, trạng thái, validate) xem card `gop-y` § 4.

## 5. Chuyển native
Bảng component web → native: xem [`docs/html-to-native-map.md`](../../html-to-native-map.md) (link, không copy).

Không có màn web riêng để port. Port màn Góp ý theo card `gop-y` § 5 (List · Form · Detail · Dev thread) và specs `specs/feedback/ui/prototype/{ios,android}/index.html` `#sc-feedback`.

Native-only: không thêm gì ngoài card `gop-y`.

## 6. Bẫy đã biết
Chưa có (`docs/harness/LEARNINGS.md` chưa tồn tại).

## 7. Nguồn
| Repo | Branch | Path | sha1 |
|------|--------|------|------|
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/paths.ts` (neo ×2, 3 dòng) | `42042fb7fbbcd0540ef852a90a32a4fa89d710ad` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/shell/lookupStatic.ts` (neo ×2, 2 dòng) | `f68f1347c4f777f35d004cc20c6cdf2c3ae622e4` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/MeTabPage.tsx` (neo ×1, 5 dòng) | `1b23f0b0c7bea3f5ee9178c9b2928db3487c3311` |

Nguồn có ghi chú «neo»: file dùng chung nhiều tính năng — chỉ băm các đoạn chứa chuỗi neo (xem `anchors` trong file `.json`). Thêm `feedback` vào `MOUNTED_PEER_ROUTES` hoặc đổi đích hàng Góp ý ở tab Tôi làm card lỗi thời (đúng ý: lúc đó cần dựng lại).

sourceCommit: `Linm.Web.RMMS.Mobile` @ `05f52c85fc38087eb69ee09e3169cc4eae406172`

| Layer | Exist | Path |
|-------|-------|------|
| L1 Context | yes (khớp theo nghĩa) | `docs/context/features/feedback.md` |
| L2 Demo | no | — (demo góp ý ghi ở card `gop-y`) |
| L3 Specs | yes | `specs/feedback/` (STATUS `done`) · prototype `specs/feedback/ui/prototype/{ios,android}/index.html` |
| L4 App | no | MFE `Linm.Web.RMMS.Mobile` — chỉ hằng route, chưa có page |
| L5 State | yes | `specs/feedback/STATUS.md` |
| L6 API | no | route không gọi API — API góp ý xem card `gop-y` |

**Tài liệu:** `docs/context/features/feedback.md` (entry `features.json` chưa có `slug`; `slug: feedback` đang thuộc alias `gop-y` — không tự thêm).

GAP-HARNESS-01 (nhẹ): alias này trùng nghĩa với `gop-y` (route `/web-rmms-feedback` chưa mount). User cân nhắc bỏ entry khỏi `features.json` hoặc giữ làm alias peer.
GAP-HARNESS-02 (ghi nhận, không sửa): `specs/feedback/STATUS.md` ghi `mfe` = `Linm.Web.RMMS.Integration` (`/integration/feedback`), không phải route web mobile này.
