# Harness — Xem camera giám sát (`web-rmms-cam-view`)

> schemaVersion 2 · updatedAt 2026-12-05T02:43:29Z · status fresh · lane web
> MFE = `Linm.Web.RMMS.Mobile` (`dev`) · BE = `Linm.RMMS.WebService` (`dev`). Path `src/…` tương đối MFE; path `api/…` tương đối BE.

## 1. Tóm tắt
Màn **Xem camera giám sát** (hàng ở tab Tôi): xem ảnh JPEG snapshot camera tuyến và danh sách sự kiện (tốc độ, biển số) — theo specs `cam-view`.
Trên web mobile **chưa có màn**: chỉ có hằng route `/web-rmms-cam-view` và nhãn; route chưa mount, chưa có call API. Specs `cam-view` chốt native-only (cấm `mfeStdUrl`).

## 2. Màn & route
| Route | Page component | Con chính |
|-------|----------------|-----------|
| `/web-rmms-cam-view` (`paths.ts` `camView`) — `src/pages/WebRmmsShell/paths.ts:21` | chưa thấy trong code (không có `<Route>` trong `src/index.tsx`) | — |

- `MOUNTED_PEER_ROUTES` rỗng, comment: feedback / cam-view chưa mount, tab Tôi dùng toast `me.peerPending` — `src/pages/WebRmmsShell/paths.ts:44`, `:45`.
- Nhãn hàng tab Tôi: key `camView` = «Xem camera giám sát» — `src/services/shell/lookupStatic.ts:134`. Toast `peerPending` = «Tính năng chưa mở trên bản này.» — `src/services/shell/lookupStatic.ts:151`.
- `MeTabPage` ghi «cam» trong danh sách khối DES-MOB-ME — `src/pages/WebRmmsShell/MeTabPage.tsx:141`; hàng bấm mở `paths.camView` chưa thấy trong code.

## 3. Luồng dữ liệu
Chưa có call API nào từ MFE cho tính năng này (`integrate[]` rỗng).

Sẵn có để dùng lại khi làm màn (chưa nối):
- MFE service camera, base `/cameras` trên mobile BFF — `src/services/camera/endpoint.ts:6`: `list` (`GET /cameras`) — `:55`; `liveStart` / `liveHeartbeat` / `liveStop` — `:83`, `:91`, `:95` (đang dùng cho bản đồ camera Giám sát). Chưa có hàm snapshot / events.
- BE `api/v1/cameras` — `api/src/RMMS.Service.Api/Domains/Camera/Controllers/CamerasController.cs:17`: snapshot theo thiết bị `POST api/v1/cameras/{id}/snapshot` — `:175`; sự kiện `GET api/v1/cameras/events` — `:240`.

State giữa màn: chưa thấy trong code.

## 4. Quyền & luật nghiệp vụ
- Hiện màn: route chỉ coi là có khi nằm trong `MOUNTED_PEER_ROUTES` — `src/pages/WebRmmsShell/paths.ts:44`; hiện rỗng → toast «chưa mở» (theo comment `paths.ts:45`).
- `CamerasController` chưa gắn `[Authorize]` (TODO JWT) — `CamerasController.cs:15`.
- Permission / role riêng cho màn: chưa thấy trong code.

## 5. Chuyển native
Bảng component web → native: xem [`docs/html-to-native-map.md`](../../html-to-native-map.md) (link, không copy).

Chưa có màn web để port — cây block lấy theo specs `cam-view` (`docs/context/features/cam-view.md` § 2, prototype `specs/cam-view/ui/prototype/{ios,android}/index.html` `#sc-cam-view`), không theo code:
- TopBar (back «Tôi» · action «Làm mới») → Card ảnh JPEG + dòng «Cập nhật HH:mm» → SectionHeader «Sự kiện» → List ListRow sự kiện.

Native-only: không cần GPS / camera máy / offline (màn chỉ đọc ảnh từ API). Không RTSP ở P1 (theo context).

## 6. Bẫy đã biết
Chưa có.

## 7. Nguồn
| Repo | Branch | Path | sha1 |
|------|--------|------|------|
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/paths.ts` (neo ×2, 3 dòng) | `67e9b102cfca8a5b1c9bd7d527a735fdde81c965` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/shell/lookupStatic.ts` (neo ×2, 1 dòng) | `a17d90ada97702fadd91ba34fe8c4bcba40ebe82` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/MeTabPage.tsx` (neo ×1, 1 dòng) | `29b6c36112c31619fb1112a387bd919a3cac1844` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/camera/endpoint.ts` (neo ×2, 15 dòng) | `a15e1ecb541c6bbf31bfa26226951bffa5db14ad` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Camera/Controllers/CamerasController.cs` (neo ×3, 1 dòng) | `d609b8607d41e7a57656b6678f2f18100186182d` |

Nguồn có ghi chú «neo»: file dùng chung nhiều tính năng — chỉ băm các đoạn chứa chuỗi neo (xem `anchors` trong file `.json`). Thêm `cam-view` vào `MOUNTED_PEER_ROUTES` làm card lỗi thời (đúng ý: lúc đó cần dựng lại).

sourceCommit: `Linm.Web.RMMS.Mobile` @ `05f52c85fc38087eb69ee09e3169cc4eae406172` · `Linm.RMMS.WebService` @ `766fc2d7e438d4f7ed143ce6e046b0021f945aba`

| Layer | Exist | Path |
|-------|-------|------|
| L1 Context | yes (khớp theo nghĩa) | `docs/context/features/cam-view.md` |
| L2 Demo | no | — |
| L3 Specs | yes | `specs/cam-view/` (STATUS `done`, native) · prototype `specs/cam-view/ui/prototype/{ios,android}/index.html` |
| L4 App | no | MFE `Linm.Web.RMMS.Mobile` — chỉ hằng route + nhãn, chưa có page |
| L5 State | yes | `specs/cam-view/STATUS.md` |
| L6 API | yes (chưa nối) | `CamerasController` `api/v1/cameras` |

**Tài liệu:** `docs/context/features/cam-view.md` (entry `features.json` chưa có `slug` — không tự thêm, GAP-HARNESS-01 nhẹ: user xác nhận `slug: cam-view`, `specsDir: specs/cam-view` nếu đúng).

GAP-HARNESS-02 (ghi nhận, không sửa): `specs/cam-view/STATUS.md` ghi `mfe` = — (native only), còn alias này là route web mobile `/web-rmms-cam-view` chưa mount.
