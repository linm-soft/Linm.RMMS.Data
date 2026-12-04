# Design — web-rmms-mobile-a

| Field | Value |
|-------|-------|
| feature | `web-rmms-mobile-a` |
| title | Tuần đường / Tuần kiểm đợt A — hub, mở ca, check-in, lịch sử |
| this role | `design` · `/agent-design` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_2149670c`) |
| changeScope | `edit_page` · `editTask=1` · keep prior · **§ Delta only** |
| packKind | **`list`** (PO confirm · UI = **phone Field hub** · **≠** Kind B desktop) |
| lane | `web` |
| stack | `web_mfe_phone` · `Linm.Web.RMMS.Mobile` · `max-width: 430px` |
| formPattern | Full page (TD-00/01/02/07 · TK-00/01) · **Sheet** (TD-03) |
| DES-GRID / LinErpListFilterBar | **N/A** — phone hub · **cấm** clone · WAIVE |
| Report AC / DES-RPT | **N/A** |
| shared_grid_example | **N/A** (phone) |
| real_view_parity | **v1** |
| peerStdUrl | `http://localhost:9301/web-rmms-mobile-a` |
| mfeStdUrl | `http://localhost:9301/web-rmms-mobile-a` |
| mfeStdRoute | `/web-rmms-mobile-a` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-mobile-a/ui/prototype/index.html` |
| demo | **N/A** · hash skip · **cấm** re-scan (**GAP-DES-DEMO-RESCAN-01**) |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · Patrol + Integration + Auth + Files · **cấm ERP.*** |
| controlHint | `specs/_data-analy/features/web-rmms-mobile-a-control-hint.md` |
| realData | `specs/_data-analy/features/web-rmms-mobile-a-real-data.md` · §A+§B PASS |
| deltaCite | `docs/plan/web-rmms-mobile/SUBMIT-VALIDATE.md` |
| prior | PO `confirmed` · `handoff/po-compact.md` · contentHash `sha256:110e845481b0f27091c0f5ca856fef74524bc1634ab8e3785a5d7755730eea45` |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / `yarn start:std` ở Design |
| `devSlash` | `/agent-dev` |
| updatedAt | `2026-09-27T14:20:00.000Z` |
| taskId | `task_2149670c` |
| skillId | `agent-design` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.09.27.1` |
| versionGate | `ok` |
| contentHash | `sha256:110e845481b0f27091c0f5ca856fef74524bc1634ab8e3785a5d7755730eea45` |

**Cấm:** Dev/BE trước confirm (đã autoApprove) · ERP.* · iOS/Android native dual · Kind B DES-GRID · `LinErpListFilterBar` · invent journal/findings A · fake GPS · hardcode label keys ngoài `useFormOptions` · native `alert`/`confirm` · re-scan demo · `yarn build` / e2e / start:std ở role này · **cấm** khóa Lưu TD-03 trước bấm (Pattern B).

## 0. Context / Demo

| ID | Path | Notes |
|----|------|-------|
| CTX-01 | `docs/context/features/web-rmms-mobile-a.md` | feature P0 |
| CTX-02 | `docs/plan/web-rmms-mobile/IMPLEMENT-SCREENS.md` | screens A |
| CTX-03 | `docs/plan/web-rmms-mobile/GAP-TUAN-DUONG-TUAN-KIEM.md` | Note-encode |
| CTX-04 | `docs/context/features/patrol.md` | peer desktop · **cấm** clone shell |
| DELTA | `docs/plan/web-rmms-mobile/SUBMIT-VALIDATE.md` | Pattern B · no-seed · users · mobileApiBase |
| DEM | — | **N/A** · hash skip |
| DA-01 / DA-02 | `_data-analy/features/web-rmms-mobile-a-{control-hint,real-data}.md` | inventory + §B |
| PO | `po/requirement.md` | Screens · Pattern · Leave · § Delta |
| tokens | `docs/mobile-tokens.json` | color/radius/size |

## 0b. § Delta Current vs New (edit_page HARD)

| Area | Current (shipped) | New (Design chốt) |
|------|-------------------|-------------------|
| CheckInSheet Lưu | `disabled={!gps.ok && !saving}` | **Pattern B:** Lưu **luôn bật** trừ `saving` · GPS deny → **banner khi bấm** · **cấm** khóa nút trước |
| Route SearchInput | `ROAD_ROUTE_SEED` / filterSeed / QL.22 | **no seed** · API rỗng/lỗi → list rỗng · mã không catalog → **`--`** |
| «Người» TD-02/TK-01 | Text RO resolve miss `--` | **SearchInput** `GET patrol/actors` · danh mục user/emp **theo quyền tuần** · default = nhân viên đang đăng nhập |
| Transport | mixed / web-bff risk | **chỉ** `mobileApiBase()` / `VITE_MOBILE_API_URL` |
| Align | — | `/align-mobile-to-mfe` · 430px · **cấm** tab/route/icon mới |
| Grid / filter | N/A phone | **KEEP WAIVE** |

## 1. Pattern & shell

| | |
|--|--|
| Frame | Phone **430px** · content-only · tokens primary `#0C84C0` · label **13** · field **≥16** |
| Shell | App topbar (title · back · sync/notify) · **không** ERP `LinPageLayout` catalog chrome |
| Full forms | TD-02 · TK-01 — header rồi **Hủy / Lưu** onTop · **cấm** footer |
| Sheet | TD-03 — bottom sheet + scrim · footer sheet Hủy/Đóng + Lưu (**Pattern B**) |
| Leave | **LeaveConfirmModal** (`DES-LEAVE`) · dirty TD-02/TK-01/TD-03 · **cấm** native dialog |
| Tabs | none (app tab peer — **cấm** invent segment pack) |
| Out of A | TD-04/05/06 · TK-02…07 — **hide/disable** · **cấm** stub fake list |

## 2. Screens / zones

| Zone | Route | Surface | Wire |
|------|-------|---------|------|
| **TD-00** | `/field` | Full | 2 doors Tuần đường / Tuần kiểm · badge ca · sync → `/field/offline` · notify → `/ops` |
| **TD-01** | `/field/tuan-duong` | Full | empty → Mở ca · active → Check-in · history · journal/book/end **disabled A** |
| **TD-02** | `/field/tuan-duong/mo-ca` | Full | SearchInput route (no seed) · Dropdown chiều · Date · SearchInput người theo quyền · POST sessions |
| **TD-03** | `/field/tuan-duong/check-in` | **Sheet** | planPoint optional · route RO (`--` miss) · GPS · content · FileMulti · POST check-ins · **Pattern B** |
| **TD-07** | `/tuan-duong/lich-su` | Full | Nhật ký ngày → ca → điểm. Bộ lọc nguồn Tuần đường và Sự cố, mặc định bật cả hai. Sự cố chỉ hiện khi lý trình giao đoạn tuyến. Nút In mở preview A4 trong khung phone. Tuần đường Mẫu 2, cột tình hình in nhãn Thời tiết / Sự cố / Nội dung, cột xử lý in nhãn Kết quả. Tuần kiểm Mẫu 1. Cấm portal `document.body`. Cấm in note ca. |
| **TD-01 detail** | `/tuan-duong/:id` | Full | Chi tiết ca · nav back = danh sách đã mở (Hôm nay hoặc Lịch sử) · hit **56px** · scale khi nhấn |
| **TK-00** | `/field/tuan-kiem` | Full | Mở đợt · list active inspect empty OK |
| **TK-01** | `/field/tuan-kiem/mo-dot` | Full | route · kmFrom/To · inspectMode · reason if đột xuất · SearchInput người theo quyền · POST sessions `Tuần kiểm` |
| **DES-LEAVE** | overlay | Modal | dirty leave |

### IA

```
(auth) → app tab Field
  TD-00 hub
    → TD-01 (Tuần đường) → TD-02 mở ca | TD-03 sheet CI | TD-07 lịch sử
    → TK-00 (Tuần kiểm) → TK-01 mở đợt
```

## 3. Field inventory (Control = controlHint)

| uiField | screen | controlHint | Required | Bind / notes |
|---------|--------|-------------|----------|--------------|
| doorPatrol / doorInspect | TD-00 | Button/Nav | * | routes hub |
| syncBtn / notifyBtn | TD-00 | Button | — | peer offline / ops |
| openSession / checkInNav / historyNav | TD-01 | Button | * | journal/book/end out A |
| route | TD-02 · TK-01 · TD-07 | **SearchInput** | * (open) | `GET integration/road-routes/search` · **no seed** · miss → **`--`** |
| direction | TD-02 | **Dropdown** | * | LOOKUP `chieu-*` · Note `chieu=` |
| userName | TD-02 · TK-01 | **Text readonly** | * | `GET patrol/actors` `caller` · khóa sửa · danh sách bỏ tài khoản store |
| plannedDate | TD-02 · TK-01 | **Date** | * | default hôm nay |
| patrolType / status | TD-02 · TK-01 | hidden | * | khóa loại + `Đang tuần` |
| kmFrom / kmTo | TK-01 | **Cột KM + Khoảng cách (m)** | * cột KM | Note `kmFrom`/`kmTo` lý trình · stamp «Tên - Lý trình» |
| inspectMode | TK-01 | **Dropdown** | * | `dinh-ky` / `dot-xuat` |
| inspectReason | TK-01 | **Text** | if đột xuất | Note · Pattern B: không khóa submit trước bấm |
| planPointLabel | TD-03 | Text | — | empty OK · **cấm** fake match |
| checkInRoute | TD-03 | Text RO | * | từ ca · miss catalog → **`--`** |
| lat / lng / accuracyM | TD-03 | **GPS** | * | «Ghim vị trí hiện tại» · deny → **banner on Lưu click** · **cấm** `disabled={!gps}` · **cấm** «Thử lại GPS» |
| submitCheckIn | TD-03 | Button | * | Pattern B · disable **chỉ** `saving` |
| content | TD-03 | Text | — | |
| photoLocalIds | TD-03 | FileMulti | — | `files/*` guid |
| historyCards | TD-07 | List cards | — | Code · Route · PlannedDate · Status · CheckInCount. Sự cố mở `/van-de/:id` |
| historySource | TD-07 | Checkbox | — | Tuần đường · Sự cố · mặc định cả hai bật · query `sources` |
| activeInspect | TK-00 | List | — | sessions TK + Đang tuần |

**Labels:** `useFormOptions()` / copy keys — prototype hiện nhãn nghiệp vụ VN để review; Dev wire key.

## 4. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/index.html` |
| Zones | TD-00 · TD-01 (empty+active) · TD-02 · TD-03 sheet · TD-07 · TK-00 · TK-01 · DES-LEAVE |
| Form | Full header actions · Sheet TD-03 Pattern B · LeaveConfirmModal |
| Grid/filter desktop | **N/A** |
| SSOT | `design-prototype-review` · `design-real-view-parity` · control-hint · mobile-tokens · **cấm** shared-grid desktop |
| **reviewUrl** | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-mobile-a/ui/prototype/index.html` |
| **peerStdUrl** | `http://localhost:9301/web-rmms-mobile-a` |
| **real_view_parity** | `v1` |

### Wire

```
TD-00: [title Field] [sync] [notify] · door TD · door TK (+ badge ca)
TD-01 loading: skeleton · cấm «Mở ca» / «Chưa có ca» / «Đang tải…» trước khi list về
TD-01 empty: CTA Mở ca · Lịch sử
TD-01 active: card ca · nhân sự = `userDisplayName` trên GET sessions (không gọi danh mục theo card) · Check-in
TD-02: [Hủy|Mở ca] · SearchInput (no seed) · Dropdown chiều · Date · SearchInput người (quyền tuần · default caller)
TD-03 sheet: planPoint · route RO (miss → --) · GPS · Lưu always-on except saving · banner on deny-click · content · FileMulti
TD-07: SearchInput route optional · cards history
TK-00: Mở đợt · empty active list
TK-01: [Hủy|Mở đợt] · route · từ/đến km (cột KM + m · stamp Tên - Lý trình) · mode · reason? · SearchInput người (quyền tuần · default caller) · Date
Leave: Modal Ở lại / Rời
```

## 5. API map (cite real-data §B)

| Action | API |
|--------|-----|
| List / active ca | `GET …/patrol/sessions` · UI hiển thị đúng response · lọc user ở BE |
| Open session | `POST …/patrol/sessions` |
| Check-in | `POST …/sessions/{id}/check-ins` |
| Plan points | `GET …/sessions/{id}/plan-points` (empty OK) |
| History | `GET …/sessions?route&page&pageSize` |
| Route search | `GET integration/road-routes/search` via **mobileApiBase** · **no seed** |
| Users resolve | `GET integration/users?search=` via Mobile.Bff · A resolve-only |
| Profile | `GET auth/profile` |
| Photos | `files/init` → object → commit |

## 6. UNCLEAR (handoff SA)

| id | Design chốt | SA |
|----|-------------|-----|
| UNCLEAR-PLAN-POINT | empty OK · không auto MatchOk | giữ |
| UNCLEAR-NOTE-ENCODE | UI fields chiều/km/mode · encode Note | format một lần |
| UNCLEAR-USER-RESOLVE-A | resolve-only A (PO chốt) | Bff forward users |

## 7. design_confirm

| | |
|--|--|
| autoApprove | ON → **approve** |
| reviewUrl opened | prototype path above |
| handoff | SA · zone ids · control-map · Pattern B · `--` miss · real_view_parity v1 |

## Notes — Chi tiết ca scrollbar

Khung tuần đường trên desktop không dùng `min-height: 100vh`: nằm trong shell nên mép cột không cuộn. Nội dung ca cuộn trong `.content`, không hiện thanh cuộn mép ngoài.

## Notes — ghim mở ca

Ghim vị trí: ô Tuyến bắt buộc. Tiếp tục mở ca tuần đường theo tuyến đã chọn khi chưa có ca, rồi vào ghi điểm tuần. Không toast «Chưa có ca đang chạy». Không có tuyến gần vị trí: dòng «Không tìm thấy tuyến gần bạn». Ô bắt buộc nhãn «Chọn tuyến». «Ca đang tuần» liệt kê mọi ca đang chạy của chính user (kể cả admin/quản lý); bấm một ca thì điền tuyến ca đó vào «Chọn tuyến». Header và Hôm nay cũng chỉ ca của caller. Tuần đường / tuần kiểm chỉ có mục Hôm nay. Admin/quản lý thêm «Ca nhân sự quản lý»: lọc danh sách theo ngày hiện tại (`fromDate`/`toDate`), tổng, trạng thái, card có tên nhân sự, khung cao tối đa có thanh cuộn và phân trang. Hôm nay hiện tuyến của ca. Chi tiết ca hiện `routeCode` đã chọn lúc mở ca.

## Notes — menu hub tuần kiểm

Hub tuần kiểm luôn hiện menu: Mở đợt, Sự cố của đợt, Phiếu phát hiện, Sổ nhật ký. Một đợt đang mở thì menu vào thẳng màn đó. Nhiều đợt thì chọn card. Trang chủ và cửa tuần đường có cùng ba mục, dẫn `/tuan-kiem?open=`.

## Notes — sổ trạng thái và ký

Bìa sổ: mã một bên, «Chờ ký» nền hổ phách hoặc «Đã ký» nền xanh một bên. Khối «Ký cuối tuần»: quản lý không phải chủ sổ thấy nhận xét và nút ký; tuần kiểm chỉ thấy «Chỉ quản lý ký. Tuần kiểm không ký hộ.»; đã ký thì hiện người ký và nhận xét.

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:110e845481b0f27091c0f5ca856fef74524bc1634ab8e3785a5d7755730eea45` · `rulesVersion=2026.09.27.1` · `updatedAt=2026-09-27T14:20:00.000Z`

## Hub tuần kiểm Điều 19 — 2026-11-10

`/tuan-kiem` là lưới hai cột sáu nhóm (bảo vệ kết cấu, hư hỏng, an toàn giao thông, nhật ký, tần suất, tạm dừng) và một nút Mở ca / Ghi điểm tuần. Ghi điểm trên `/tuan-kiem/:id/diem-tuan`. Sổ in Mẫu 1. Biển báo tạm, báo tai nạn, điểm tiềm ẩn là phiếu gắn ca.

Nhóm bảo vệ kết cấu, hư hỏng, an toàn giao thông là màn làm việc của ca: việc đã ghi (lọc `findingKind` trên API) và nút ghi mới. Vi phạm trên ca mở lập biên bản đúng phiếu cha.

Báo tai nạn thêm phương tiện gây nạn và bị nạn, hậu quả với người và xe, và ô gây ùn tắc. Huỷ và Quay lại trên phiếu việc không bị kẹt bởi vòng render của ô ảnh.

Thẻ đợt đang kiểm và ca đã kết thúc: bấm thẻ mở chi tiết ca (số lượt check-in, điểm tuần, Mở bản đồ ca, Ghi điểm, Kết thúc ca). Bản đồ nhận `sessionId` của ca đó. Kết thúc ca mở phiếu kết ca. Tạm dừng vẫn vào cùng phiếu với lý do 19.6. Thẻ ca có nhân sự, mã ca, tuyến, lý trình, trạng thái. Dưới đó là ca Tuần kiểm đã kết thúc trong ngày; bấm vào mở sổ. Mở ca điền sẵn tuyến và lý trình từ ca Tuần kiểm gần nhất, không có thì từ tuyến user đã xác nhận.

Báo tai nạn tách số liệu công văn: số phương tiện, số người chết, số người bị thương. Đoạn chữ phương tiện và hậu quả giữ để ghi biển số và mô tả.

Thẻ nhận xét tuần kiểm trên giám sát tuần đường: header «Người nhận báo cáo», nền thẻ `rgba(255, 255, 255, 0.72)`, content `#f7fafc`.

## Notes — tuyến đã xác nhận (2026-11-14)

Tuần đường và tuần kiểm: khi user đã xác nhận tuyến, `GET patrol/sessions/start-options` chỉ trả các đoạn đó, nguồn `profile`, nhãn «Tuyến được giao». Không hiện «Không có tuyến trong vùng này.», «Đang tìm tuyến…», «Tuyến của bạn», khoảng cách, hay câu chưa có tuyến. Chưa xác nhận thì không hiện khối trạng thái trống. Ảnh trên điểm tuần, nhật ký, phiếu việc và sự cố dùng cùng danh sách đã xác nhận.

## Print lock 2026-11-05

Nút In trên nhật ký web mobile mở preview trong khung trang (`frame`), layout `Linm.Web.RMMS.Mobile/src/print/official`. Mỗi nhà thầu một cuốn. Quyển số để dấu chấm, người dùng ghi tay. Dòng in = điểm tuần đang hiện theo bộ lọc đã áp dụng. Tuần đường = Mẫu 2. Tuần kiểm = Mẫu 1. Bìa: `phongName`, không có thì `assigneeOrgName`. Cấm portal `document.body`. Cấm in note ca.

Ghi điểm tuần bắt buộc Thời tiết (`nang`, `mua`, `khong-mua`), Sự cố (`co`, `khong`) và ít nhất một ảnh. Các ô bắt buộc trên sheet có dấu *. Sổ Mẫu 1 và Mẫu 2 in hai dòng thời tiết và Có/Không trên nội dung. Điểm cũ để trống thì chỉ in nội dung.

Ghi điểm tuần: Sự cố / vấn đề phát sinh là nút Có | Không. Mở form chưa chọn bên nào. Bấm lại nút đang chọn thì bỏ chọn. Chọn Có thì ngay dưới nút hiện «Đã giải quyết / xử lý tại chỗ». Bật checkbox thì hiện mục «Kết quả» và bắt buộc nhập kết quả xử lý trước khi lưu.

Nội dung nhật ký và ô nội dung trên sổ in dùng `white-space: pre-wrap` để tự xuống dòng. Thẻ và sổ in thêm xử lý tại chỗ cùng kết quả khi điểm đã đánh dấu. Dòng in theo `CreatedAt` tăng dần do API (`sort=asc`). UI chỉ bind `items`. Nút In trên header là icon `print`, nhãn aria vẫn «In».

## Notes — danh sách ghi nhận sự cố (2026-11-17)

Hub tuần đường thêm hàng «Danh sách ghi nhận sự cố» → `/tuan-duong/ghi-nhan`. List đọc mọi trang `GET incident/incidents`. Thẻ cùng kiểu Giám sát tuần đường: người, mã, tuyến, km, mô tả, trạng thái, ảnh hiện trường full chiều ngang. Bấm thẻ mở `/van-de/:id`.

Sổ tuần đường in hết dữ liệu của user: điểm thuộc ca xếp theo ca. Phiếu ghi nhận chưa gắn ca vẫn in, gom theo user rồi thời gian.

## Notes — Chi tiết ca / Chi tiết đợt theo prototype A (2026-11-25)

Tab Chi tiết ca (tuần đường) và Chi tiết đợt (tuần kiểm) cùng một bố cục. Thẻ tóm tắt: mã, tuyến, lý trình, nhãn trạng thái. Tuần đường có thêm thanh độ phủ. Dưới là 3 số: Điểm tuần · Ảnh · Bắt đầu (tuần kiểm thay Bắt đầu bằng Phát hiện). Lưới 2 cột chỉ giữ trường còn lại: tuần đường Nhân viên · Loại tuần · Ngày KH, tuần kiểm Nhân viên · Bắt đầu. Bỏ dòng Độ phủ, Tuyến, Lý trình bị lặp. Dòng mã ca trên tab ẩn khi đang ở tab chi tiết. Điểm tuần dạng timeline (giờ · chấm · vị trí · chip ảnh), tiêu đề kèm số điểm và nút «Xem bản đồ». Thanh Kết ca dính đáy, nền trắng đặc, viền trên, không đè thẻ.

- 2026-12-04 — Hub Tuần đường / Tuần kiểm: hàng [Mở ca] [Ghi điểm tuần] (`hub-top-actions` · `inspect-top-actions`) ngay dưới nhãn «Hoạt động…», **trên** tab Ca của tôi / Nhân sự quản lý, hiện cả 2 tab. Bỏ nút Mở ca trong thẻ trống + link «Thêm ca» (trùng; Mở ca khi đã có ca vẫn gửi `state.add`). Dưới thẻ ca còn 1 nút ngang (`.hubActs1`): Ghi nhận hư hỏng / Tạm dừng.
