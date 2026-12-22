# Tài liệu 2 — Camera AI cảnh báo mực nước: tính khả thi và kỹ thuật áp dụng

> Module Camera của RMMS · Ngày lập: 14/12/2026 · Bản nháp 1, chờ rà soát
> Căn cứ: Hồ sơ giải pháp kỹ thuật — Hệ thống Camera AI giám sát mực nước và cảnh báo tự động (7 trang, cấu hình 1 điểm).
> Tài liệu đi cùng: Tài liệu 1 — Yêu cầu module Camera của RMMS.

## 1. Kết luận

Giải pháp trong hồ sơ **khả thi về kỹ thuật** cho mục đích cảnh báo vận hành. Kiến trúc xử lý tại trạm, truyền 4G, nguồn DC dự phòng là hợp lý với một điểm đơn lẻ. Trước khi giao đội phát triển, cần sửa sáu điểm:

1. **Kênh cảnh báo.** Hồ sơ lấy Telegram làm kênh chính và để thiết bị tại trạm gửi thẳng. Cần đổi: trạm gửi về hệ thống trung tâm, trung tâm phân phối cảnh báo. Telegram không nên là kênh chính của một cơ quan nhà nước tại Việt Nam (mục 3.6).
2. **Cảnh báo pin yếu.** Tiếp điểm «pin yếu» của bộ nguồn báo theo điện áp, với pin LiFePO4 thì báo rất muộn. Cần đo dung lượng còn lại bằng cách khác (mục 3.5).
3. **Độ chính xác ±1 đến ±3 cm** chỉ đạt khi thước chiếm đủ lớn trong khung hình và điều kiện ánh sáng tốt. Ban đêm, mưa, sóng sẽ kém hơn. Phải đo thử tại hiện trường mới cam kết (mục 3.1).
4. **Cách đọc mực nước.** Nên hiệu chuẩn cố định điểm ảnh sang cao độ một lần, rồi chỉ tìm đường mép nước. Không nên dựa vào việc đọc chữ số trên thước (mục 4.2).
5. **Trạng thái «không đo được».** Hồ sơ chưa nói tới. Khi hình bị che, mờ, tối, hệ thống phải báo là không đo được, không được đưa ra số sai (mục 4.3).
6. **Dự toán còn lệch.** Bảng thiết bị mục 2 của hồ sơ vẫn tính UPS 220V, trong khi mục 3 đề nghị thay bằng cụm nguồn DC. Hai gói giá tổng chưa rõ đã gồm cụm DC hay chưa (mục 3.7).

Đề xuất: làm một điểm thử nghiệm theo phương án A (có thước thủy chí), đo đối chiếu ít nhất 30 ngày có cả đêm và mưa, rồi mới chốt chỉ tiêu và nhân rộng.

## 2. Bài toán

### 2.1. Hồ sơ đề xuất gì

| Hạng mục | Nội dung trong hồ sơ |
|---|---|
| Phạm vi | Một điểm lắp đặt, điện lưới, mạng 4G |
| Phương án A | Lắp thước thủy chí; AI tách vùng mặt nước và đọc vạch, quy ra cm; sai số ±1 đến ±3 cm; ba cấp báo động |
| Phương án B | Vẽ vạch cảnh báo ảo trên khung hình tại mốc cố định; nước chạm vạch thì báo. Dùng cho hố ga, hầm chui, cống |
| Thiết bị | Camera IP 4 MP ống kính thay đổi tiêu cự, WDR ≥ 120 dB, IP67 (ví dụ Hikvision DS-2CD1743G2-IZ); máy tính AI tại trạm (Jetson Orin Nano 8 GB); router 4G công nghiệp; đèn LED trắng 20 W; kính lọc phân cực |
| Nguồn | Bộ nguồn DC có sạc (Mean Well DRC-180A), pin LiFePO4 12,8 V 100 Ah, lưu điện 18–22 giờ |
| Phần mềm tại trạm | Đọc hình 1–2 khung mỗi giây; trung bình trượt 15–30 giây; giám sát điện lưới qua tiếp điểm; lọc và chống lặp; hàng đợi lưu tạm khi mất mạng; gửi cảnh báo |
| Kênh cảnh báo | Telegram, Zalo OA/ZNS, SMS và gọi tự động cho mức khẩn |
| Chi phí một điểm | 32–45 triệu đồng (gói tối ưu) hoặc 50–70 triệu đồng (gói công nghiệp); vận hành khoảng 300–550 nghìn đồng mỗi tháng |

### 2.2. Dùng vào việc gì trong quản lý đường bộ

Hồ sơ không nêu vị trí lắp cụ thể. Các vị trí phù hợp trên đường bộ: hầm chui, ngầm tràn, đoạn đường thường ngập, cống lớn, trụ và mố cầu. Mục đích là cảnh báo sớm để đơn vị quản lý cử người, đặt biển, chặn đường.

Số đo từ camera là số liệu vận hành. Nó không thay số liệu quan trắc thủy văn chính thức.

## 3. Đánh giá tính khả thi

### 3.1. Độ chính xác

Sai số phụ thuộc số điểm ảnh trên mỗi cm thước. Ước tính với camera 4 MP (2688 × 1520):

| Thước chiếm trong khung hình | Tỷ lệ | Sai số mép nước 3–5 điểm ảnh tương đương |
|---|---|---|
| 3 m thước trên 1000 điểm ảnh chiều dọc | 3 mm mỗi điểm ảnh | 1–1,5 cm |
| 3 m thước trên 500 điểm ảnh | 6 mm mỗi điểm ảnh | 2–3 cm |
| 3 m thước trên 250 điểm ảnh | 12 mm mỗi điểm ảnh | 4–6 cm |

Đây là tính toán của tài liệu này, chưa phải số đo thực tế. Rút ra:

- Mức ±1 đến ±3 cm của hồ sơ đạt được **ban ngày, nước lặng, thước chiếm từ một phần ba chiều cao khung hình trở lên**. Ống kính thay đổi tiêu cự là bắt buộc để đạt điều này.
- Ban đêm, mưa lớn, sóng, thước bám bùn rêu: nên dự kiến ±3 đến ±5 cm hoặc kém hơn.
- Biên độ nước lớn (trên 3 m) thì một camera khó vừa bao hết thước vừa đủ phân giải. Khi đó cần chấp nhận sai số lớn hơn hoặc dùng hai vùng nhìn.

Với phương án B, kết quả chỉ là «đã chạm vạch» hay «chưa chạm». Không có số đo, không vẽ được biểu đồ, không tính được tốc độ nước lên.

### 3.2. Ánh sáng, mưa, chói

| Đề xuất của hồ sơ | Đánh giá |
|---|---|
| Không chỉ dựa vào hồng ngoại; thêm đèn LED trắng 20 W chiếu xiên vào thước | Đúng. Đèn chiếu xiên còn giảm bóng lóa trên thước phản quang. Cần thử góc chiếu tại chỗ, vì thước phủ phản quang dễ cháy sáng khi đèn chiếu thẳng |
| Kính lọc phân cực trước ống kính | Có tác dụng giảm chói ban ngày, nhưng có ba hạn chế. Kính làm mất khoảng một nửa lượng sáng, bất lợi ban đêm. Camera thân trụ không có ren gắn kính lọc, phải chế gá. Góc phân cực cố định trong khi hướng nắng đổi theo giờ. Nên coi là tùy chọn, chỉ lắp khi thử thấy chói làm hỏng kết quả |
| Trung bình trượt 15–30 giây để lọc sóng, rác trôi, tàu thuyền | Đúng. Nên dùng trung vị thay cho trung bình, vì trung vị ít bị kéo lệch bởi vài khung hình sai |

Hồ sơ chưa nói tới: ống kính bám nước mưa, mạng nhện, bụi; sương mù; thước bị che bởi rác; camera bị xê dịch do gió hoặc va chạm. Các trường hợp này xử lý bằng trạng thái «không đo được» (mục 4.3) và kiểm tra xê dịch (mục 4.2).

### 3.3. Xử lý tại trạm hay tại trung tâm

Hồ sơ chọn xử lý tại trạm. Lựa chọn này đúng cho trạm 4G:

- Đo liên tục không phụ thuộc đường truyền; mất mạng vẫn có chuỗi số đo để gửi bù.
- Dữ liệu gửi về chỉ là số đo và ảnh khi cần, vài chục MB mỗi ngày.

Phương án ngược lại là trạm gửi ảnh về trung tâm 30 giây một lần để trung tâm xử lý. Cách này bỏ được máy tính AI tại trạm, nhưng tốn khoảng 0,5 GB dữ liệu mỗi ngày cho mỗi trạm, và mất mạng thì mất luôn số đo đúng lúc mưa bão. Không khuyến nghị cho trạm cảnh báo.

Về phần cứng: bài toán 1–2 khung hình mỗi giây là nhẹ. Jetson Orin Nano dư sức. Hồ sơ cũng nêu Raspberry Pi 5 kèm bo tăng tốc AI cho gói tối ưu chi phí; phương án này đủ dùng và tiêu thụ điện thấp hơn, kéo dài thời gian chạy pin. Chốt phần cứng sau khi đo tốc độ của mô hình thật trên từng loại.

### 3.4. Truyền dẫn

4G đủ cho số đo, ảnh cảnh báo và xem trực tiếp khi cần xác minh. Rủi ro chính: trạm phát sóng di động cũng có thể mất điện trong bão lũ, đúng lúc cần cảnh báo nhất. Biện pháp:

- Router hai SIM, hai nhà mạng.
- Trung tâm tự phát cảnh báo «mất tín hiệu trạm» khi không nhận được dữ liệu quá ngưỡng. Trạm im lặng trong lúc mưa lớn phải được coi là tình huống cần xử lý.
- Bản tin nhịp tim một lần mỗi ngày như hồ sơ đề xuất là quá thưa. Nên 5 phút một lần, gộp chung với bản tin số đo.

### 3.5. Nguồn dự phòng

| Nội dung hồ sơ | Đánh giá |
|---|---|
| Thay UPS 220V bằng nguồn DC, thiết bị nhận điện trực tiếp từ pin | Hợp lý, giảm tổn hao chuyển đổi |
| Tải trung bình 42–45 W, khoảng 1.050 Wh mỗi ngày | Phép tính khớp: 30–35 W chạy cả ngày cộng đèn 20 W chạy 12 giờ |
| Pin LiFePO4 100 Ah, khả dụng 1.100–1.150 Wh, lưu điện 18–22 giờ | Khớp và thiên về an toàn. Trường hợp xấu nhất là mất điện suốt đêm với tải 55 W, được khoảng 20 giờ |
| Sạc pin LiFePO4 ở 13,8 V | Chấp nhận được, pin nạp chưa đầy hẳn nhưng bền |
| Tiếp điểm «điện lưới» và «pin yếu» của bộ nguồn nối vào chân GPIO của máy tính AI | Tiếp điểm «điện lưới» dùng tốt. Tiếp điểm «pin yếu» có vấn đề, xem dưới |

Ba điểm cần bổ sung:

- **Pin yếu báo muộn.** Bộ nguồn báo pin yếu theo ngưỡng điện áp thiết kế cho ắc quy chì. Pin LiFePO4 giữ điện áp gần như phẳng cho tới khi sắp cạn, nên khi tiếp điểm đóng thì thời gian còn lại rất ngắn. Cần pin có mạch quản lý xuất được phần trăm dung lượng (qua RS485 hoặc CAN), hoặc gắn thêm bộ đo dòng. Phần mềm ước tính số giờ còn lại và cảnh báo từ mức 30%. Ngưỡng điện áp cụ thể của bộ nguồn cần đối chiếu tài liệu kỹ thuật của hãng.
- **Sạc lại chậm.** Dòng sạc 4 A cần hơn một ngày để nạp đầy pin 100 Ah. Hai đợt mất điện liên tiếp trong một cơn bão có thể làm trạm cạn pin ở đợt sau. Nếu vị trí hay mất điện kéo dài, chọn pin 150 Ah hoặc thêm tấm pin mặt trời.
- **Cách ly tín hiệu.** Tủ ngoài trời chịu sét lan truyền. Tiếp điểm nên qua bộ cách ly quang trước khi vào chân GPIO.

### 3.6. Kênh cảnh báo

Hồ sơ để máy tính tại trạm gọi thẳng Telegram và Zalo. Cách này chạy được ở mức thử nghiệm, nhưng không nên dùng khi triển khai:

| Vấn đề | Hệ quả |
|---|---|
| Không có nơi quản lý người nhận theo đơn vị, theo tuyến | Đổi người trực phải sửa cấu hình từng trạm |
| Không ghi nhận ai đã đọc, ai tiếp nhận, xử lý ra sao | Không đáp ứng yêu cầu nhật ký và trách nhiệm |
| Mã truy cập kênh nhắn tin nằm trên thiết bị ngoài hiện trường | Mất thiết bị là lộ mã |
| Telegram: cơ quan quản lý viễn thông Việt Nam đã yêu cầu các nhà mạng chặn Telegram từ giữa năm 2025 | Kênh có thể không tới người nhận. Cần xác minh tình trạng hiện tại trước khi dùng, kể cả cho thử nghiệm |
| Zalo: mã truy cập hết hạn sau khoảng 25 giờ; tin ZNS phải duyệt mẫu và tính phí theo tin | Hồ sơ đã nêu đúng và đã đề nghị đi qua máy chủ trung gian |

Thiết kế áp dụng: trạm chỉ gửi về hệ thống trung tâm. Trung tâm phân phối theo thứ tự:

1. Thông báo đẩy trong ứng dụng và chuông trên web, tới đơn vị quản lý trạm (yêu cầu K-03, K-04 của Tài liệu 1).
2. Zalo ZNS tới số điện thoại người trực, cho cấp 2 trở lên.
3. SMS và gọi tự động, cho cấp 3 hoặc khi cảnh báo chưa có người tiếp nhận sau thời gian đặt trước.

### 3.7. Chi phí

Mức giá trong hồ sơ là ước tính của hồ sơ, tài liệu này không kiểm chứng. Hai điểm cần làm rõ trước khi lập dự toán:

- Bảng thiết bị mục 2 có dòng UPS 1000 VA (lưu 45–60 phút). Mục 3 thay bằng cụm nguồn DC giá 9,5–12 triệu đồng. Hai gói tổng 32–45 triệu và 50–70 triệu chưa nói rõ tính theo nguồn nào.
- Cần cộng thêm: router hai SIM, pin có cổng đọc dung lượng, bộ cách ly tín hiệu, phần việc tích hợp với hệ thống trung tâm.

### 3.8. So với cảm biến đo mực nước

Hồ sơ không so sánh với cảm biến. Đội phát triển cần biết để tư vấn đúng:

| Tiêu chí | Camera AI | Cảm biến radar hoặc siêu âm |
|---|---|---|
| Sai số | 1–5 cm, phụ thuộc ánh sáng, thời tiết | Thường dưới 1 cm, ít phụ thuộc ánh sáng |
| Ban đêm, mưa | Cần đèn; có lúc không đo được | Vẫn đo |
| Hình ảnh để người xác minh | Có | Không |
| Thấy được tình huống khác: xe mắc kẹt, rác chắn cống, người vào vùng ngập | Có | Không |
| Bảo trì | Lau ống kính, lau thước | Ít |

Camera mạnh ở chỗ người trực nhìn thấy hiện trường và tin được cảnh báo. Cảm biến mạnh ở độ tin cậy của số đo. Với điểm quan trọng (hầm chui, ngầm tràn có người qua lại), nên lắp cả hai: cảm biến cho số đo, camera để xác minh và làm nguồn đo dự phòng. Với module Camera, phương án chỉ dùng camera chấp nhận được khi có thước thủy chí, vì người xem ảnh đọc được thước bằng mắt để kiểm tra lại.

### 3.9. Bảng rủi ro

| Rủi ro | Mức | Biện pháp |
|---|---|---|
| Báo động giả do sóng, rác, bóng, chói | Cao | Lọc trung vị 15–30 giây; khoảng trễ khi hủy báo; ảnh kèm cảnh báo để người xác minh |
| Bỏ sót do không nhìn được: đêm, mưa, ống kính bẩn | Cao | Đèn trắng; trạng thái «không đo được» có cảnh báo riêng; lịch lau ống kính |
| Mất mạng đúng lúc bão lũ | Cao | Hai SIM; hàng đợi gửi bù; trung tâm báo «mất tín hiệu trạm» |
| Camera xê dịch làm sai hiệu chuẩn | Trung bình | Điểm mốc trong khung hình; tự kiểm tra mỗi giờ |
| Cạn pin không báo trước | Trung bình | Đọc dung lượng pin; cảnh báo từ 30% |
| Mô hình kém ở vị trí mới | Trung bình | Thu ảnh tại chỗ, huấn luyện bổ sung trước khi đưa vào vận hành |
| Thiết bị bị trộm, phá | Trung bình | Tủ khóa; không lưu mã truy cập kênh nhắn tin tại trạm; cảnh báo mở tủ |

## 4. Kỹ thuật áp dụng

### 4.1. Kiến trúc

```
TRẠM
  Camera Hikvision 4 MP → Máy tính AI (RTSP)
  Bộ nguồn, pin → Máy tính AI (tiếp điểm, RS485)
      1. Đọc hình 1-2 khung/giây
      2. Kiểm tra chất lượng hình
      3. Tìm mép nước, quy ra cm
      4. Lọc trung vị 15-30 giây
      5. Xét ngưỡng, khoảng trễ
      6. Hàng đợi lưu tạm (SQLite)
      7. Gửi về trung tâm (HTTPS)
  Đường truyền: 4G, hai SIM
TRUNG TÂM (module Camera của RMMS, Tài liệu 1)
  Nhận số đo, cảnh báo, ảnh, tình trạng nguồn
  Lưu chuỗi số đo; vẽ biểu đồ
  Phân phối cảnh báo: ứng dụng → Zalo ZNS → SMS, gọi
  Xem trực tiếp camera khi cần xác minh
  Theo dõi tín hiệu trạm; báo khi trạm im lặng
```

Trạm mực nước là một trạm trong module Camera của RMMS. Camera của trạm được khai báo, kết nối, xem hình, phân quyền như mọi camera khác. Phần riêng của tài liệu này là phần mềm trên máy tính AI và các màn hình số đo ở trung tâm.

### 4.2. Nhận diện mực nước

**Phương án A — có thước thủy chí**

| Bước | Cách làm |
|---|---|
| Hiệu chuẩn khi lắp | Kỹ thuật viên đánh dấu trên ảnh ít nhất 4 vạch thước đã biết cao độ. Phần mềm lập bảng quy đổi từ hàng điểm ảnh sang cm. Lưu kèm ảnh hiệu chuẩn |
| Điểm mốc | Chọn 2–3 điểm cố định trong khung hình (đầu thước, mép bê tông). Mỗi giờ phần mềm so vị trí điểm mốc; lệch quá 3 điểm ảnh thì báo «camera xê dịch» và ngừng phát số đo |
| Tách vùng nước | Mô hình phân vùng ảnh, chạy trong vùng quanh thước. Mô hình loại nhẹ, đủ cho 1–2 khung mỗi giây trên phần cứng tại trạm |
| Tìm mép nước | Hàng điểm ảnh nơi cột thước chuyển từ «thước» sang «nước». Kết hợp kết quả phân vùng với biên sáng tối dọc theo cột thước |
| Quy ra cm | Tra bảng hiệu chuẩn |
| Độ tin cậy | Mỗi số đo kèm điểm tin cậy; dưới ngưỡng thì không dùng |

Lý do không dựa vào đọc chữ số trên thước: chữ số dễ bị che, mờ, phản chiếu trên mặt nước. Camera cố định thì chỉ cần hiệu chuẩn một lần; việc còn lại là tìm một đường mép, đơn giản và bền hơn.

**Phương án B — vạch ảo**

Kỹ thuật viên vẽ các vạch trên ảnh tại mốc cố định. Phần mềm tách vùng nước và xét vùng nước đã phủ qua vạch hay chưa. Kết quả là cấp báo động, không có số cm. Vẫn áp dụng điểm mốc, lọc theo thời gian, khoảng trễ và trạng thái «không đo được».

**Dữ liệu huấn luyện**

- Bắt đầu bằng mô hình phân vùng nước huấn luyện trên ảnh công khai, rồi huấn luyện bổ sung bằng ảnh thu tại chính vị trí lắp.
- Mỗi vị trí cần ảnh đủ các điều kiện: ngày, đêm có đèn, mưa, nước đục, nước trong, mực nước thấp và cao.
- Giai đoạn thử nghiệm lưu ảnh 10 phút một lần để làm dữ liệu.

### 4.3. Trạng thái của một lần đo

| Trạng thái | Khi nào | Hành động |
|---|---|---|
| Đo được | Điểm tin cậy đạt ngưỡng; điểm mốc đúng vị trí | Phát số đo |
| Không đo được | Hình tối, mờ, bị che; điểm tin cậy thấp; mất hình từ camera | Không phát số đo. Kéo dài quá 10 phút thì gửi cảnh báo kỹ thuật kèm ảnh |
| Camera xê dịch | Điểm mốc lệch | Ngừng phát số đo; cảnh báo kỹ thuật; cần hiệu chuẩn lại |

Trong lúc «không đo được», cấp báo động giữ nguyên mức gần nhất và hiển thị rõ là số cũ.

### 4.4. Quy tắc cảnh báo

| Tham số | Mặc định | Nguồn |
|---|---|---|
| Tốc độ đọc hình | 1–2 khung mỗi giây | Hồ sơ |
| Cửa sổ lọc | 15–30 giây, lấy trung vị | Hồ sơ; đổi trung bình thành trung vị |
| Cấp báo động | 3 cấp: vàng, cam, đỏ; ngưỡng đặt theo từng trạm | Hồ sơ |
| Khoảng trễ khi hủy | 5 cm dưới ngưỡng (ví dụ báo ở 150 cm, hủy ở 145 cm) | Hồ sơ |
| Gửi khi đổi cấp | Ngay | Hồ sơ |
| Nhắc lại khi còn báo động | 15–30 phút | Hồ sơ |
| Tốc độ nước lên | Cảnh báo khi vượt mức cm mỗi giờ đặt theo trạm | Bổ sung |
| Chống rung tiếp điểm nguồn | 5–10 giây | Hồ sơ |
| Bản tin định kỳ | 5 phút: số đo, trạng thái, nguồn | Bổ sung; hồ sơ đề xuất một lần mỗi ngày |
| Ảnh kèm cảnh báo | JPEG 150–300 KB, vẽ vạch mực nước, giá trị, thời điểm | Hồ sơ |
| Ảnh định kỳ | 10–15 phút | Bổ sung |

Ngưỡng từng cấp do đơn vị quản lý quyết định cho từng vị trí. Tài liệu này không đặt giá trị chung.

### 4.5. Bản tin từ trạm về trung tâm

Trạm gọi HTTPS tới trung tâm, xác thực bằng khóa API của trạm. Mọi bản tin có mã trạm, thời điểm phát sinh tại trạm và số thứ tự tăng dần để trung tâm phát hiện thiếu và loại trùng.

| Bản tin | Nội dung | Tần suất |
|---|---|---|
| Số đo | Mực nước (cm), điểm tin cậy, trạng thái đo, cấp báo động, tốc độ lên (cm/giờ) | 1 phút khi đang báo động; 5 phút khi bình thường |
| Cảnh báo mực nước | Cấp cũ, cấp mới, mực nước, ảnh | Khi đổi cấp và khi nhắc lại |
| Tình trạng nguồn | Có điện lưới hay không, phần trăm pin, số giờ ước tính còn lại | Khi thay đổi và kèm bản tin định kỳ |
| Cảnh báo kỹ thuật | Không đo được, camera xê dịch, mất hình, nhiệt độ tủ, mở tủ | Khi phát sinh và khi hết |
| Ảnh định kỳ | Ảnh có vẽ vạch mực nước | 10–15 phút |

Mất mạng thì bản tin nằm trong hàng đợi tại trạm, gửi lại theo đúng thứ tự khi có mạng. Hàng đợi giữ tối thiểu 7 ngày.

### 4.6. Phần mềm tại trạm

| Thành phần | Việc |
|---|---|
| Đọc hình | Kéo luồng RTSP từ camera; tự nối lại khi rớt |
| Đo mực nước | Theo mục 4.2 và 4.3 |
| Giám sát nguồn | Đọc tiếp điểm điện lưới; đọc dung lượng pin |
| Quy tắc | Lọc, ngưỡng, khoảng trễ, nhắc lại, tốc độ lên |
| Hàng đợi | SQLite; gửi lại khi có mạng |
| Gửi dữ liệu | HTTPS về trung tâm |
| Cấu hình từ xa | Nhận ngưỡng, vạch, tham số từ trung tâm; có số phiên bản cấu hình |
| Tự phục hồi | Dịch vụ tự khởi động lại; bộ giám sát phần cứng khởi động lại máy khi treo |
| Bảo trì từ xa | Qua VPN do dự án quản lý, không mở cổng trực tiếp |

Mã truy cập các kênh nhắn tin không nằm trên thiết bị tại trạm.

### 4.7. Chức năng tại trung tâm

| Mã | Yêu cầu | Ưu tiên |
|---|---|---|
| W-01 | Khai báo trạm mực nước: vị trí, tuyến, lý trình, đơn vị quản lý, phương án A hoặc B, cao độ mốc | P1 |
| W-02 | Màn hiệu chuẩn: đánh dấu vạch thước hoặc vẽ vạch ảo trên ảnh; chọn điểm mốc; lưu lịch sử hiệu chuẩn | P1 |
| W-03 | Đặt ngưỡng ba cấp, khoảng trễ, chu kỳ nhắc, ngưỡng tốc độ lên cho từng trạm; đẩy cấu hình xuống trạm | P1 |
| W-04 | Biểu đồ mực nước theo thời gian có các đường ngưỡng; xem ảnh tại một thời điểm trên biểu đồ | P1 |
| W-05 | Phân phối cảnh báo theo mục 3.6; danh sách người nhận theo đơn vị và theo cấp báo động | P1 |
| W-06 | Người trực tiếp nhận cảnh báo, ghi cách xử lý, đóng cảnh báo | P1 |
| W-07 | Từ cảnh báo, mở xem trực tiếp camera của trạm | P1 |
| W-08 | Trạm không gửi dữ liệu quá 15 phút thì trung tâm phát cảnh báo «mất tín hiệu trạm» | P1 |
| W-09 | Trạm mực nước hiện trên bản đồ camera, màu theo cấp báo động | P1 |
| W-10 | Chuyển cảnh báo thành sự cố trên RMMS, có người xác nhận | P2 |
| W-11 | Báo cáo: số lần báo động theo cấp, thời lượng, mực nước cao nhất theo ngày, tháng; xuất Excel, PDF | P2 |
| W-12 | Người trực sửa được số đo sai và ghi lý do; số sửa được dùng để huấn luyện lại | P2 |
| W-13 | Kênh Zalo ZNS, SMS, gọi tự động | P2 |

## 5. Thử nghiệm một điểm

### 5.1. Các bước

| Bước | Việc | Kết quả |
|---|---|---|
| 1 | Chọn vị trí có biến động mực nước thật, có sóng 4G, có điện lưới | Biên bản khảo sát: khoảng cách và góc đặt camera, biên độ nước, hướng nắng |
| 2 | Lắp camera, thước, đèn; chưa cần máy tính AI. Ghi ảnh 1 phút một lần trong 2 tuần | Bộ ảnh đủ ngày, đêm, mưa |
| 3 | Huấn luyện bổ sung mô hình; chạy trên bộ ảnh đã thu; so với số người đọc thước trên ảnh | Sai số trên dữ liệu thật; quyết định phần cứng |
| 4 | Lắp máy tính AI và cụm nguồn; nối về trung tâm; chạy song song 30 ngày | Số liệu để đối chiếu tiêu chí 5.2 |
| 5 | Thử các tình huống: cắt điện lưới, rút SIM, che ống kính, đẩy lệch camera, dâng nước qua ngưỡng | Biên bản từng tình huống |
| 6 | Tổng kết; chốt chỉ tiêu, phần cứng, chi phí cho nhân rộng | Báo cáo thử nghiệm |

### 5.2. Tiêu chí đề xuất

Các con số dưới đây là đề xuất của tài liệu này để có mốc đánh giá. Chốt lại sau bước 3.

| Tiêu chí | Mức đề xuất |
|---|---|
| Sai số ban ngày, so với người đọc thước | 95% số đo trong ±3 cm |
| Sai số ban đêm có đèn | 95% số đo trong ±5 cm |
| Tỷ lệ thời gian «đo được» | Từ 90% trở lên trong 30 ngày |
| Báo động giả | Không quá 1 lần mỗi tuần |
| Bỏ sót khi nước thật sự vượt ngưỡng | Không có |
| Thời gian từ lúc nước vượt ngưỡng ổn định tới lúc người trực nhận thông báo | Không quá 90 giây khi có mạng |
| Mất mạng 2 giờ rồi có lại | Đủ số đo và cảnh báo, đúng thứ tự, đúng thời điểm phát sinh |
| Cắt điện lưới | Nhận thông báo mất điện trong 1 phút; trạm chạy tiếp từ 18 giờ trở lên |
| Pin còn 30% | Có cảnh báo kèm số giờ ước tính còn lại |
| Che ống kính | Chuyển «không đo được» trong 1 phút; cảnh báo kỹ thuật sau 10 phút |
| Đẩy lệch camera | Phát hiện ở lần kiểm tra điểm mốc kế tiếp; ngừng phát số đo |

## 6. Điểm chưa chốt

| Mã | Câu hỏi | Ai trả lời |
|---|---|---|
| WQ1 | Lắp ở loại vị trí nào: hầm chui, ngầm tràn, cầu, cống. Bao nhiêu điểm | Chủ đầu tư |
| WQ2 | Cần số đo cm (phương án A) hay chỉ cần báo chạm ngưỡng (phương án B) | Chủ đầu tư |
| WQ3 | Ngưỡng ba cấp tại từng vị trí do ai quyết định | Đơn vị quản lý tuyến |
| WQ4 | Có lắp kèm cảm biến mực nước ở điểm quan trọng không | Chủ đầu tư |
| WQ5 | Kênh cảnh báo ngoài ứng dụng: Zalo ZNS, SMS, gọi tự động — dùng kênh nào, ai trả phí | Chủ đầu tư |
| WQ6 | Có vị trí không có điện lưới không. Nếu có cần phương án pin mặt trời | Khảo sát |
| WQ7 | Phần cứng máy tính AI: Jetson Orin Nano hay loại nhẹ hơn | Đội phát triển, sau bước 3 thử nghiệm |
| WQ8 | Dự toán một điểm sau khi thay UPS bằng cụm nguồn DC và thêm các hạng mục ở mục 3.7 | Đơn vị lập hồ sơ |

## 7. Tài liệu tham khảo

| Tài liệu | Dùng để |
|---|---|
| Hồ sơ giải pháp kỹ thuật — Hệ thống Camera AI giám sát mực nước và cảnh báo tự động | Căn cứ chính |
| Tài liệu 1 — Yêu cầu module Camera của RMMS | Quản lý thiết bị, xem hình, cảnh báo, phân quyền |
| Tài liệu kỹ thuật của hãng cho camera, bộ nguồn, pin được chọn | Đối chiếu thông số trước khi mua |
