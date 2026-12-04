# UX design — Chi tiết góp ý · Trao đổi với Dev

> `/ux-design` · chốt 2026-12-02 · phương án **B** (đã sửa theo góp ý)
> Prototype: https://claude.ai/artifact/N6cWuAyeBuXM97MCsftfBD (khung «B — Ghim tin chờ duyệt trên ô nhập»)
> Harness: `docs/harness/cards/gop-y.md`

## 1. Mục đích

Admin (phiên Linm) và Dev **nhắn qua lại nhiều lượt** trong một góp ý. Thỉnh thoảng Dev gửi tin cần duyệt (`approval`), tin hỏi (`question`) hoặc báo lỗi (`error`). Màn hình phải chạy như một màn chat: tin mới nhất luôn trong tầm mắt, ô nhập lúc nào cũng thấy, và tin đang chờ trả lời không bị trôi mất.

## 2. Vấn đề hiện tại (`DevThreadPanel.tsx`)

1. Ô nhập và nút «Gửi» full width tự viết, không dùng `LinmChatComposer`.
2. Cả trang cuộn: tab và ô nhập trôi theo nội dung, tin dài đẩy ô nhập ra khỏi màn.
3. Nút «↻» nằm lẻ ở đầu danh sách, không biết lần tải gần nhất là lúc nào.
4. Tin Dev dài (đề xuất A/B/C) hiện toàn bộ, chiếm hết màn.
5. Mở tab không tự cuộn tới tin mới nhất.
6. Nút «Sửa» mở thêm một ô nhập thứ hai ngay trong bong bóng.

## 3. Phương án

| Khung | Ý | Kết quả |
|-------|---|---------|
| A — Nút trong bong bóng | Sửa · Duyệt nằm dưới tin Dev | Bỏ: nhắn thêm vài lượt là nút bị đẩy lên khỏi màn |
| **B — Ghim tin chờ duyệt trên ô nhập** | Thanh vàng ghim trên ô nhập cho tới khi trả lời | **Chọn** |
| C — Tin dài đọc trong sheet | Bong bóng 4 dòng + «Đọc đầy đủ» mở sheet | Bỏ: thêm một bước bấm mới đọc được, lại che mất khung chat |

**Thay đổi sau chốt (user):**
- Dev gửi link Claude design → hiện **thẻ link bấm được** trong bong bóng. Trên thanh ghim có nút **«Xem thiết kế ↗»** (phụ, trái) đặt cạnh **«Duyệt»** (chính, phải), để mở thiết kế ngay lúc duyệt.
- **Bỏ nút «Sửa».** Phía trên ô nhập có một gợi ý nhỏ **«Cần sửa: …»**. Bấm vào thì ô nhập điền sẵn `Cần sửa: ` và chuyển sang chế độ ghi chú sửa (dải «Ghi chú sửa cho bước {step} ✕»). Admin tự viết rồi tự gửi.

## 4. Thiết kế đã chốt (khung B)

- Header và hàng tab cố định. Chỉ khung tin nhắn cuộn. Mở tab thì cuộn tới tin mới nhất.
- Bong bóng theo `LinmChatThread`: tin của mình bên phải, nền primary. Tin Dev bên trái, nền trắng, có dòng meta «Dev · {bước}» và nhãn «Chờ duyệt» / «✓ Đã duyệt».
- Tin dài gập còn 6 dòng, có «Xem thêm» / «Thu gọn». Phần đính kèm (`attachment`) đặt trong `<details>`.
- URL `claude.ai/…` trong `body` → hiện thẻ «Bản thiết kế» bấm được (`target=_blank`). Các URL khác → link thường.
- **Thanh ghim** (khi có tin `state=open`, lấy tin mở **mới nhất**; **ẩn khi admin đã nhắn bất kỳ tin nào sau tin đó** — user sửa 2026-12-02; gợi ý «Cần sửa» ẩn theo; nhãn «Chờ duyệt» trong bong bóng và badge tab vẫn theo `state` của BE):
  - `approval`: «Dev chờ duyệt bước {step}» · «Xem tin ↑» (cuộn tới tin đó) · [Xem thiết kế ↗ nếu tin có link] [Duyệt]. Không có link thì «Duyệt» full width. **«Duyệt» không gửi ngay** (user sửa 2026-12-02): điền `Duyệt ` vào ô nhập + dải «Duyệt bước {step} ✕», admin gõ phương án («Duyệt C») rồi tự gửi → `{decision:'approve', text: cả dòng, replyTo}`; chỉ «Duyệt» vẫn gửi được.
  - `error`: hai nút «Bỏ qua» (phụ) · «Chạy lại» (chính).
  - `question`: các lựa chọn (`options`) hiện thành chip trên thanh. «Khác» là gợi ý nhỏ trên ô nhập, giống «Cần sửa».
- **Gợi ý trên ô nhập:** hiện khi có tin mở và ô nhập đang trống. Gửi trong chế độ ghi chú sửa → `POST messages {text, replyTo, decision:'revise'}`.
- **Đáy danh sách:** vuốt lên khi đã ở cuối thì tải tin mới. Trạng thái: «↑ Vuốt lên để tải tin mới» → «Đang tải tin mới…» → «Đã cập nhật lúc HH:mm». Bỏ nút «↻».
- **Đầu danh sách:** kéo lên tới đầu thì tải tin cũ hơn (phân trang, mục 6). Giữ nguyên vị trí cuộn sau khi chèn tin cũ.
- Ô nhập = `LinmChatComposer` (nút ➤, Enter để gửi, Shift/Ctrl+Enter xuống dòng).

## 5. `{Variants}` và control

| Màn | Áp |
|-----|----|
| Chi tiết góp ý · tab Trao đổi với Dev (admin) | Toàn bộ mục 4 |
| Chat sự cố `IncidentChatPage` | Vuốt ở đáy để tải tin mới, thay nút «Tải lại» trên `LinmChatToolbar`. Nút tắt thông báo giữ nguyên |
| Chat công việc `MntChatPage` | Giống Chat sự cố |

| Control có sẵn | Prototype khác ở | `ux_component` |
|----------------|------------------|----------------|
| `LinmChatComposer` | Thêm gợi ý nhỏ phía trên + dải ngữ cảnh (chế độ ghi chú sửa) + điền sẵn chữ | `layout`: thêm prop tùy chọn `suggestions`, `contextBar`, `draft` điều khiển từ ngoài. Không truyền prop thì giống hệt hiện tại |
| `LinmChatThread` | Meta / nhãn, gập tin dài, thẻ link, đính kèm, vùng vuốt đáy, tải tin cũ ở đầu | `layout`: thêm prop tùy chọn `renderMeta`, `renderExtra`, `collapseLines`, `onPullNewer`, `onLoadOlder`, `hasOlder`. Không truyền prop thì giống hệt hiện tại |
| `LinmChatToolbar` | Bỏ nút «Tải lại» ở 3 màn trên | Thêm prop để ẩn nút reload; nút tắt thông báo giữ nguyên |

## 6. API — phân trang tin nhắn (làm luôn)

- `GET api/v1/integration/feedbacks/{id}/messages?before={messageId}&take={n}`
  - **Không truyền tham số** → trả toàn bộ, sắp tăng dần như hiện nay (tương thích, luật #16).
  - Có `take` → trả tối đa `take` tin **mới nhất** có `CreatedAt` nhỏ hơn tin `before` (bỏ `before` = mới nhất), vẫn sắp tăng dần. `take` giới hạn 1–100.
  - Mốc `before` so theo `CreatedAt` (`<`). Tin trùng đúng `CreatedAt` với mốc bị bỏ qua — chấp nhận (tin người gửi, không trùng ms; so Guid không chắc dịch được sang SQL).
- Web BFF `AppFeedbacksBffController.ListMessages` hiện **bỏ query string** → phải chuyển `QueryString()` đi tiếp.
- Không đổi bảng, không cần migration.
- FE: lần đầu `take=30`. Kéo lên đầu → `before=` id tin cũ nhất. `hasOlder = rows.length === take`. Tải tin mới = gọi lại `take=30` rồi gộp theo `id`.
- **Giới hạn đã biết:** nếu tin `open` nằm cũ hơn 30 tin gần nhất thì thanh ghim không thấy nó. Ghi gap: sau này BE trả kèm tin mở mới nhất (`openId`) hoặc FE dùng cờ `devPending`.

## 7. Gap

- Không realtime → vuốt ở đáy là cách làm mới duy nhất.
- `authorName` của Dev, `createdAt`: lấy từ API. Prototype ghi [giờ gửi] vì ảnh chụp không có.
- Link thiết kế không có field riêng: nhận diện URL trong `body`.

## 8. Không làm

Realtime / SignalR · đổi schema · app native · tab «Chi tiết góp ý» (giữ nguyên).
