# Cài đặt máy chủ VNPT Cloud cho RMMS

Tài liệu này là quy trình dựng toàn bộ RMMS trên một máy chủ VNPT Cloud, từ lúc mua máy đến lúc chuyển người dùng sang. Làm theo thứ tự từ trên xuống.

Railway vẫn chạy nguyên trong suốt quá trình. Chỉ đổi DNS ở Phần 12, và chỉ tắt Railway sau khi máy mới đã chạy ổn 1–2 tuần.

Các lệnh trong tài liệu chưa được chạy trọn vẹn trên máy này. Những chỗ còn phải kiểm được ghi ở [Phần 14](#14-các-điểm-chưa-xác-minh).

## Tiến độ (cập nhật 23/12/2026)

| Phần | Việc | Trạng thái |
|---|---|---|
| 1 | Mua máy, tạo VPC | Xong |
| 2 | Mở cổng trong security group | Xong cổng 22; kiểm lại 80 và 443 |
| 3 | SSH vào máy | Xong |
| 4 | Cập nhật hệ điều hành | Xong |
| 5 | Docker và swap | Xong (Docker 29.10.2, Compose 5.8.1, swap 4 GB) |
| 6 | Đăng nhập bằng SSH key | Xong bước 6.1–6.4; chưa tắt đăng nhập bằng mật khẩu (6.5) |
| 8 | Database | Đã chép `rmms`, `auth`, `files` ngày 23/12. `maps` để rỗng, tự dựng lại khi service khởi động (xem 8.5) |
| 9 | OSRM | Xong 23/12: trả `code: Ok`, dùng 2,4 GB RAM |
| 11 | Runner GitHub Actions | Xong 23/12: runner `rmms-jcnet` cấp tổ chức `linm-soft-org`, nhãn `rmms-vnpt`, chạy bằng tài khoản `runner` (cài bằng `vnpt-server/setup-runner.sh`) |
| 10, 12–13 | Service, chuyển đổi | Chưa làm |

## Cách đọc các bước

Có hai nơi gõ lệnh, nhìn dấu nhắc để biết đang ở đâu:

| Ký hiệu trong tài liệu | Dấu nhắc trên màn hình | Là gì |
|---|---|---|
| **[Windows]** | `PS C:\Users\...>` | PowerShell trên máy của bạn |
| **[Server]** | `root@rmms-jcnet:~#` | Phiên SSH đang ở trên máy chủ |

- **Mở cửa sổ [Windows] mới:** bấm phím Windows, gõ `powershell`, Enter. Cửa sổ đang SSH vẫn để nguyên.
- **Từ [Windows] sang [Server]:** gõ `ssh root@14.225.106.232`. Quay lại [Windows] trong cùng cửa sổ: gõ `exit`.
- **Dán từng dòng một.** Dán dòng, Enter, chờ dấu nhắc hiện lại rồi mới dán dòng kế. Dán cả khối sẽ làm các dòng dính vào nhau hoặc rơi vào ô hỏi của lệnh trước.
- Khi một lệnh đang hỏi (`Enter file...`, `password:`), chỉ trả lời đúng câu hỏi đó, không dán lệnh khác vào.

## 1. Thông tin máy chủ

| Mục | Giá trị |
|---|---|
| Nhà cung cấp, khu vực | VNPT Cloud, `vn-hni-02` (Hà Nội) |
| VPC | `rmms-jcnet`, loại VPC mặc định |
| Tên máy | `RMMS_JCNET` (hostname `rmms-jcnet`) |
| Gói | SMC08-SSD: 8 vCPU, 16 GB RAM, 100 GB SSD (IOPS 1000), Standard CPU |
| Hệ điều hành | Ubuntu 24.04.2 LTS 64 bit |
| IP public | `14.225.106.232` |
| Băng thông | Trong nước 300 Mbps, quốc tế 10 Mbps |
| Security group | `default` |
| Ngày tạo, ngày hết hạn | 22/12/2026, **21/01/2027** (thuê theo tháng, nhớ gia hạn trước khoảng 5 ngày) |
| Trang quản trị | https://console.cloud.vnpt.vn |

Vì sao chọn cấu hình này: số đo 7 ngày trên Railway (13–20/12/2026) cho thấy toàn hệ thống dùng khoảng 10 GB RAM lúc đỉnh, dưới 0,5 vCPU và khoảng 10 GB đĩa. Cộng thêm hệ điều hành thì còn dư khoảng 3–4 GB RAM.

Băng thông quốc tế 10 Mbps ảnh hưởng tới mọi thao tác kéo dữ liệu từ nước ngoài (image Docker, dump database từ Railway): tốc độ khoảng 4–5 GB mỗi giờ.

## 2. Mở cổng trong security group

Trang quản trị → `Network` → `Security Groups` → nhóm `default` → khung **Inbound** → `+ Thêm mới`.

| Chọn rule | Cổng | Remote IP | Dùng cho |
|---|---|---|---|
| `SSH` | 22 | IP public của người quản trị, dạng `x.x.x.x/32` | Quản trị máy |
| `HTTP` | 80 | `0.0.0.0/0` | Xin và gia hạn chứng chỉ HTTPS |
| `HTTPS` | 443 | `0.0.0.0/0` | Web, API, SignalR |

- "Remote IP" là địa chỉ nguồn được phép vào, tức IP public của mạng người quản trị (tra bằng "what is my ip"), không phải IP máy chủ.
- Giữ nguyên các luật có sẵn, kể cả hai luật Outbound.
- Không mở cổng 5432 (Postgres) và 5000/8080 (OSRM, API). Các cổng này chỉ dùng trong mạng nội bộ Docker.

## 3. Truy cập máy

Từ PowerShell trên máy Windows:

```powershell
ssh root@14.225.106.232
```

- Báo `Connection timed out`: security group chưa mở cổng 22 cho IP của bạn (Phần 2).
- Không SSH được mà cần cứu máy: trang quản trị → `Compute` → `VM (Máy ảo)` → mở máy → `Thêm` → `Truy cập` để vào console trên web (noVNC).

## 4. Cập nhật hệ điều hành

Lần khởi động đầu tiên Ubuntu tự cài bản vá bảo mật ở chế độ nền. Trong lúc đó mọi lệnh `apt` báo `Waiting for cache lock ... unattended-upgr`. Đây không phải lỗi; chờ nó xong, không `kill` tiến trình và không xoá file khoá.

```bash
# Đứng chờ cập nhật nền, in XONG khi hết
while pgrep -f unattended-upgr >/dev/null; do sleep 10; done; echo XONG
```

Thường mất 10–30 phút. Xem tiến độ ở cửa sổ SSH khác bằng `tail -f /var/log/unattended-upgrades/unattended-upgrades-dpkg.log`.

Sau đó:

```bash
apt update && apt -y upgrade
reboot
```

Chờ một phút rồi SSH lại. Nếu `apt` lại báo khoá thì chạy lại vòng chờ ở trên.

## 5. Cài Docker và tạo swap

Tất cả lệnh trong phần này chạy ở **[Server]**, dán từng dòng một.

### 5.1 Kiểm tra Docker đã có chưa

```bash
docker --version && docker compose version
```

In ra hai số phiên bản thì bỏ qua bước 5.2. Báo `command not found` thì làm bước 5.2.

### 5.2 Cài Docker

```bash
curl -fsSL https://get.docker.com | sh
```

Mất vài phút. Nếu báo `Could not get lock` thì cập nhật nền chưa xong: quay lại vòng chờ ở Phần 4 rồi chạy lại.

Không cài Docker bằng `snap install docker` hay `apt install docker.io`. Docker Engine miễn phí (giấy phép Apache 2.0); chỉ Docker Desktop mới tính phí với công ty lớn.

### 5.3 Chạy thử

```bash
docker run --rm hello-world
```

Thấy dòng `Hello from Docker!` là đạt.

### 5.4 Tạo swap 4 GB

Swap giúp máy không tự diệt tiến trình khi RAM chạm đỉnh. Dán lần lượt bốn dòng:

```bash
fallocate -l 4G /swapfile
```

```bash
chmod 600 /swapfile
```

```bash
mkswap /swapfile
```

```bash
swapon /swapfile
```

Ghi vào `/etc/fstab` để swap tự bật sau khi khởi động lại. Lệnh này chạy lại nhiều lần vẫn chỉ để một dòng:

```bash
sed -i '/swapfile/d' /etc/fstab && echo '/swapfile none swap sw 0 0' >> /etc/fstab
```

Kiểm tra:

```bash
grep swapfile /etc/fstab
```

```bash
free -h
```

`grep` phải in đúng một dòng, và dòng `Swap:` của `free -h` phải hiện `4.0Gi`.

## 6. Chuyển sang đăng nhập bằng SSH key

Khoá phải tạo trên máy Windows, vì đó là máy đi đăng nhập. Chạy `ssh-keygen` trên máy chủ không có tác dụng gì cho việc này.

### 6.1 Mở cửa sổ PowerShell mới

Bấm phím Windows, gõ `powershell`, Enter. Dấu nhắc phải là `PS C:\Users\...>`. Nếu thấy `root@rmms-jcnet` thì đang nhầm cửa sổ.

### 6.2 Tạo khoá — **[Windows]**

Gõ tay dòng này rồi Enter:

```powershell
ssh-keygen -t ed25519
```

Lệnh sẽ hỏi ba câu. Mỗi câu **chỉ bấm Enter**, không gõ hay dán gì:

1. `Enter file in which to save the key (...)` → Enter
2. `Enter passphrase (empty for no passphrase)` → Enter
3. `Enter same passphrase again` → Enter

Kết quả đúng có hai dòng `Your identification has been saved in C:\Users\...\.ssh\id_ed25519` và `Your public key has been saved in ...id_ed25519.pub`, rồi dấu nhắc `PS C:\Users\...>` hiện lại.

- Hỏi `Overwrite (y/n)?`: máy đã có khoá sẵn, gõ `n` rồi sang bước 6.3.
- Báo `Saving key "..." failed`: có chữ bị dán vào ô hỏi tên file. Chạy lại bước này.

### 6.3 Gửi khoá lên máy chủ — **[Windows]**

Chỉ dán khi dấu nhắc `PS C:\Users\...>` đã hiện lại:

```powershell
type $env:USERPROFILE\.ssh\id_ed25519.pub | ssh root@14.225.106.232 "mkdir -p ~/.ssh && cat >> ~/.ssh/authorized_keys"
```

Nhập mật khẩu `root` khi được hỏi (màn hình không hiện ký tự khi gõ). Lệnh xong không in gì là đúng.

### 6.4 Thử đăng nhập — **[Windows]**

```powershell
ssh root@14.225.106.232
```

Vào thẳng `root@rmms-jcnet` mà không hỏi mật khẩu là đạt.

### 6.5 Tắt đăng nhập bằng mật khẩu — **[Server]**

Chỉ làm khi bước 6.4 đã đạt và mọi máy cần quản trị đã có khoá (xem 6.6). Giữ cửa sổ SSH đang mở cho tới khi đăng nhập lại thành công ở cửa sổ khác.

```bash
sed -i 's/^#\?PasswordAuthentication.*/PasswordAuthentication no/' /etc/ssh/sshd_config
```

```bash
grep -rl PasswordAuthentication /etc/ssh/sshd_config.d/ 2>/dev/null
```

```bash
systemctl restart ssh
```

- Nếu `grep` in ra tên file, sửa cả dòng `PasswordAuthentication` trong file đó thành `no`, vì nó ghi đè cấu hình chính.
- Xong bước này thì đổi mật khẩu `root` bằng `passwd` và thu hẹp luật cổng 22 về đúng IP quản trị.

### 6.6 Khi đổi hoặc thêm máy quản trị

Mỗi máy có một khoá riêng; máy chủ chấp nhận nhiều khoá cùng lúc.

| Tình huống | Cách làm |
|---|---|
| Chưa tắt đăng nhập bằng mật khẩu | Trên máy mới lặp lại bước 6.1–6.4 |
| Đã tắt đăng nhập bằng mật khẩu | Trên máy mới làm 6.1–6.2, mở file `C:\Users\<tên>\.ssh\id_ed25519.pub` chép dòng bắt đầu bằng `ssh-ed25519`. Từ máy cũ vào **[Server]** và chạy `echo 'DÒNG_VỪA_CHÉP' >> ~/.ssh/authorized_keys` |
| Không còn máy nào vào được | Dùng console trên web (Phần 3), đăng nhập bằng mật khẩu `root`, rồi thêm khoá như dòng trên |
| Bỏ một máy | Trên **[Server]** chạy `nano ~/.ssh/authorized_keys`, xoá dòng có tên máy đó ở cuối dòng |

- Không chép file `id_ed25519` (không có đuôi `.pub`) sang máy khác và không gửi qua chat hay email. Ai có file này là vào được máy chủ. File `.pub` thì chia sẻ được.
- Luôn giữ mật khẩu `root` ở nơi an toàn, vì console trên web là đường dự phòng duy nhất khi mất khoá.

## 7. Bố cục thư mục và các thành phần

```text
/opt/rmms/
├── docker-compose.yml     toàn bộ stack
├── .env                   mật khẩu và khoá (chmod 600, không đưa vào git)
├── Caddyfile              định tuyến theo tên miền
├── osrm-data/             dữ liệu bản đồ đã build cho OSRM
└── backup/                file dump tạm khi chuyển dữ liệu
```

| Container | Image | Giới hạn RAM | Ra internet |
|---|---|---|---|
| `pg-app` | `postgres:18` | 3 GB | Không |
| `pg-gis` | `postgis/postgis:16-3.4-alpine` | 1 GB | Không |
| `osrm-backend` | `ghcr.io/project-osrm/osrm-backend:v5.27.1` | 4,5 GB | Không |
| `rmms-api` | `ghcr.io/linm-soft-org/rmms-api:current` | 1,5 GB | Không |
| `rmms-web-bff` | `ghcr.io/linm-soft-org/rmms-bff:current` | 512 MB | Qua Caddy |
| `rmms-mobile-bff` | build từ repo `Linm.RMMS.Mobile.Bff` | 768 MB | Qua Caddy |
| `map-service` | build từ repo `Linm.Platform.MapService` | 512 MB | Qua Caddy nếu web gọi trực tiếp |
| `auth` | build từ repo `Linm.Platform.Authentication` | 512 MB | Qua Caddy |
| `file-service` | build từ repo `Linm.Platform.FileService` | 512 MB | Qua Caddy |
| `postgres-backup` | `ghcr.io/linm-soft-org/linm.postgres-s3-backup:18` | 256 MB | Không |
| `caddy` | `caddy:2` | 128 MB | Cổng 80, 443 |

Tổng giới hạn khoảng 13 GB trên 16 GB. Camera (MediaMTX) chưa nằm trong phạm vi đợt này.

## 8. Database

Hai container Postgres: `pg-app` chứa database của RMMS API, Auth và File (Railway đang dùng Postgres 18); `pg-gis` chứa database của Map-Service vì cần PostGIS trên bản 16.

### 8.1 Chép hai file cấu hình lên máy chủ

Hai file nằm sẵn trong thư mục `vnpt-server/` cạnh tài liệu này, nên không phải gõ hay dán nội dung dài:

| File | Việc nó làm |
|---|---|
| `docker-compose.yml` | Khai báo hai container `pg-app` và `pg-gis` |
| `setup-db.sh` | Sinh mật khẩu vào `.env`, khởi động hai container, tạo role, database và extension |

**[Server]** tạo thư mục:

```bash
mkdir -p /opt/rmms
```

**[Windows]** (mở cửa sổ PowerShell mới) chép file lên:

```powershell
scp D:\AI-QLBD\Linm.RMMS.Data\docs\server-info\vnpt-server\docker-compose.yml D:\AI-QLBD\Linm.RMMS.Data\docs\server-info\vnpt-server\setup-db.sh root@14.225.106.232:/opt/rmms/
```

Kết quả đúng là hai dòng có `100%`.

- Cổng database gắn vào `127.0.0.1` nên không lộ ra internet.
- Hai đường mount volume khác nhau là cố ý: image Postgres 18 đổi thư mục dữ liệu so với bản 16.
- `shared_buffers` chỉ đặt ở `command:` của container Postgres, không đặt từ phía API.

### 8.2 Khởi động, tạo database và user

**[Server]**:

```bash
bash /opt/rmms/setup-db.sh
```

Lần đầu mất vài phút vì phải tải hai image qua đường quốc tế 10 Mbps. Kết quả đúng kết thúc bằng:

```text
pg-app: auth
pg-app: files
pg-app: rmms
pg-gis: maps
XONG. Mat khau nam trong /opt/rmms/.env
```

- Script chạy lại nhiều lần được: không ghi đè mật khẩu, không tạo lại thứ đã có.
- Mật khẩu nằm trong `/opt/rmms/.env` (chỉ `root` đọc được). Xem bằng `cat /opt/rmms/.env` khi cần điền chuỗi kết nối cho service; không chép file này ra chat hay git.

| Biến trong `.env` | Dùng cho |
|---|---|
| `PG_APP_PASSWORD`, `PG_GIS_PASSWORD` | Tài khoản quản trị `postgres` của từng container |
| `PG_RMMS_PASSWORD` | Role `rmms`, database `rmms` (RMMS API) |
| `PG_AUTH_PASSWORD` | Role `auth`, database `auth` |
| `PG_FILES_PASSWORD` | Role `files`, database `files` |
| `PG_MAPS_PASSWORD` | Role `maps`, database `maps` (Map-Service, có PostGIS) |

### 8.3 Chép dữ liệu từ Railway

Script `copy-db.sh` trên máy chủ tự kết nối tới Railway, kéo dữ liệu về và nạp vào database. Dữ liệu không đi qua máy Windows, và Railway chỉ bị đọc nên người dùng vẫn làm việc bình thường.

| Tên dùng trong lệnh | Nguồn trên Railway | Container đích |
|---|---|---|
| `rmms` | `API-Database` (project RMMS-Service) | `pg-app` |
| `auth` | Postgres của project RMMS-Auth | `pg-app` |
| `files` | Postgres của project Linm-File-Service | `pg-app` |
| `maps` | `Map-Gis-Database` | `pg-gis` |

Có hai kiểu chạy:

| Kiểu | Lệnh | Dùng khi |
|---|---|---|
| Chép lần đầu | `bash /opt/rmms/copy-db.sh rmms` | Database đích còn rỗng. Nếu đã có dữ liệu, script dừng và không làm gì |
| Chép lại (thay thế) | `bash /opt/rmms/copy-db.sh rmms --replace` | Cần lấy dữ liệu mới nhất. Xoá database đích trên máy VNPT rồi chép lại toàn bộ |

#### Bước A — Cài script lên máy chủ — **[Windows]**

Làm một lần, và làm lại mỗi khi file `copy-db.sh` được sửa:

```powershell
scp D:\AI-QLBD\Linm.RMMS.Data\docs\server-info\vnpt-server\copy-db.sh root@14.225.106.232:/opt/rmms/
```

Kết quả đúng là một dòng có `100%`.

#### Bước B — Lấy link kết nối trên Railway — trình duyệt

1. Mở Railway, vào project và bấm vào service Postgres tương ứng (xem bảng trên).
2. Bấm tab `Database`, rồi nút `Connect`.
3. Chọn tab `Public Network`.
4. Ở dòng `Connection URL`, bấm biểu tượng chép bên phải. Không cần bấm `show`.

Link đúng có dạng `postgresql://postgres:********@<tên>.proxy.rlwy.net:<cổng>/railway`. Tab `Private Network` cho link có chữ `railway.internal`, máy chủ VNPT không gọi tới được.

Trong trang Settings của service này, không bấm `Upgrade to ...`, `Disconnect` hay biểu tượng thùng rác cạnh địa chỉ `proxy.rlwy.net`.

#### Bước C — Chạy — **[Server]**

```bash
bash /opt/rmms/copy-db.sh rmms
```

Khi hiện dòng `Dan DATABASE_PUBLIC_URL ...`:

1. Bấm chuột phải **đúng một lần**. Màn hình không hiện gì; link đã vào.
2. Bấm Enter.

Giữ cửa sổ mở tới khi thấy `XONG rmms`. Kết quả in ra số bảng, dung lượng và migration mới nhất.

Lặp lại bước B và C cho `auth`, `files`, `maps`.

#### Chép lại để lấy dữ liệu mới (resync)

Dữ liệu trên máy VNPT là bản chụp tại lúc chạy lệnh; không có đồng bộ tự động. Để lấy lại, làm bước B rồi chạy bước C với `--replace`:

```bash
bash /opt/rmms/copy-db.sh rmms --replace
```

- Chép lại toàn bộ, không phải chỉ phần mới, nên mất thời gian như lần đầu.
- Một chiều: dữ liệu thử nghiệm đã tạo trên máy VNPT sẽ mất.
- Nếu các service trên máy VNPT đang chạy, chúng bị ngắt kết nối database trong lúc chép; khởi động lại chúng sau khi xong.
- Ngày chuyển người dùng sang (Phần 12): báo người dùng ngừng nhập liệu, chạy `--replace` cho cả bốn database, kiểm tra, rồi mới đổi DNS.

#### Lỗi thường gặp

| Thông báo | Nguyên nhân và cách xử lý |
|---|---|
| `URL bi dan HAI lan` hoặc `database "railwaypostgresql://..." does not exist` | Link bị dán hai lần. Chạy lại, chỉ bấm chuột phải một lần |
| `URL phai bat dau bang postgresql://` | Chép nhầm dòng. Lấy lại ở bước B |
| `Day la URL noi bo cua Railway` | Chép từ tab `Private Network`. Chuyển sang `Public Network` |
| `Database ... da co N bang` | Đã chép trước đó. Muốn chép lại thì thêm `--replace` |
| `No such file or directory` khi chạy script | Chưa làm bước A |
| Vài lỗi `COMMENT ON EXTENSION` lúc restore | Bỏ qua được. Lỗi khác xem `/opt/rmms/backup/<tên>.restore.log` |

Link kết nối chứa mật khẩu database. Chỉ dán vào ô hỏi của script; không dán vào chat, tài liệu hay git. Nếu link hoặc mật khẩu lọt ra ngoài (ví dụ trong ảnh chụp màn hình), đổi mật khẩu database đó trên Railway.

### 8.4 Kiểm tra

```bash
docker exec -it pg-app psql -U postgres -d rmms -c 'SELECT count(*) FROM "__EFMigrationsHistory";'
```

So số dòng migration và số dòng vài bảng chính với Railway.

### 8.5 Database `maps` không cần chép

Trên Railway, `Map-Gis-Database` không có địa chỉ công khai và không có volume, nên không chép theo cách ở 8.3. Không cần chép, vì dữ liệu trong đó được dựng lại từ nguồn khác:

| Bảng | Dựng lại bằng cách nào | Tự động? |
|---|---|---|
| Cấu trúc bảng | Map-Service chạy migration khi khởi động | Có |
| `vietnam_boundaries`, `clip_masks`, `gis_seed_imports` | Map-Service nạp từ file ranh giới có sẵn trong image (`Map__IngestOnStartup=true`) | Có |
| `route_centerlines`, `route_km_marks` | RMMS API đẩy sang lúc khởi động khi thấy Map-Service chưa có mốc Km. Nguồn là database `rmms` đã chép | Có |
| `osm_road_refs` | Chạy `scripts/osrm-railway/osm-refs-export.ps1` trong repo Map-Service, trỏ vào Map-Service trên máy VNPT | Không, chạy tay một lần |
| `overlay_features`, `forbidden_geofences` | Chưa rõ Railway có dòng nào không; code Map-Service chỉ đọc hai bảng này | Chưa xác minh |

Chỉ số ghim tài sản (`pinSnap...`) và nét tuyến đã dựng (`bakedRoute...`) nằm trong database `rmms`, đã theo sang ở bước 8.3, không phải dựng lại.

Sau khi các service chạy, kiểm bằng `gis/health` và các dòng `gis` trong script `compare-deploy-health.ps1`.

## 9. OSRM

OSRM cần bộ file graph đã build sẵn (`vietnam-clipped.osrm.*`). Đây **không phải** database: nó là dữ liệu đường đi tính từ OpenStreetMap, tách biệt với database `maps` ở Phần 8. Bộ file này đã đóng gói sẵn trên máy build tại `D:\API-CORE\Linm.Platform.MapService\osrm-data\_export\vietnam-clipped.osrm.tar` (3,9 GB).

Chỉ dựng graph `car`. Graph `streets` là tuỳ chọn (tra tên ngõ, hẻm) và Railway hiện cũng chưa chạy nó.

### 9.1 Chép script và cấu hình — **[Windows]**

```powershell
scp D:\AI-QLBD\Linm.RMMS.Data\docs\server-info\vnpt-server\docker-compose.yml D:\AI-QLBD\Linm.RMMS.Data\docs\server-info\vnpt-server\setup-osrm.sh root@14.225.106.232:/opt/rmms/
```

### 9.2 Chép file graph — **[Windows]**

```powershell
scp D:\API-CORE\Linm.Platform.MapService\osrm-data\_export\vietnam-clipped.osrm.tar root@14.225.106.232:/opt/rmms/osrm-data/
```

File 3,9 GB, thời gian tuỳ tốc độ tải lên của mạng bạn (khoảng 10 phút ở 50 Mbps, hơn một giờ ở 8 Mbps). Giữ cửa sổ mở tới khi hiện `100%`. Nếu đứt giữa chừng thì chạy lại lệnh; bước 9.3 có kiểm mã sha256 nên file chép thiếu sẽ bị phát hiện.

### 9.3 Giải nén và khởi động — **[Server]**

```bash
bash /opt/rmms/setup-osrm.sh
```

Script kiểm mã sha256 của file tar, giải nén vào `osrm-data/releases/<ngày-giờ>/`, trỏ `osrm-data/current` vào đó, xoá file tar, khởi động container `osrm-backend` rồi gọi thử một điểm trên cao tốc CT.01. Kết quả đúng kết thúc bằng:

```text
tra loi thu : {"code":"Ok","waypoints":[...
RAM dang dung: 3.xGiB / 4.395GiB
XONG osrm
```

- OSRM chỉ nghe trong mạng nội bộ Docker (`http://osrm-backend:8080`) và ở `127.0.0.1:5000` trên máy chủ để kiểm thử; không lộ ra internet.
- Nâng cấp graph sau này: chép file tar mới lên như bước 9.2, sửa `EXPECTED_SHA` trong `setup-osrm.sh` theo file `SHA256SUMS` mới, rồi chạy lại bước 9.3. Bản cũ vẫn nằm trong `releases/`, tên của nó ghi ở `osrm-data/previous`.

OSRM dùng giấy phép BSD 2-Clause, không tốn phí. Dữ liệu OpenStreetMap yêu cầu ghi nguồn trên bản đồ.

## 10. Các service .NET

### 10.1 Image

- **RMMS API và Web BFF:** build bằng GitHub Actions, xem Phần 11.
- **Các service còn lại** (Mobile BFF, Map-Service, Auth, File): lần đầu clone repo lên máy và build bằng Dockerfile production đang dùng cho Railway, truyền `LINM_SOFT_AUTH_TOKEN` (quyền `read:packages`) làm build arg. Sau đó nên làm workflow tương tự Phần 11 cho từng repo.

### 10.2 Biến môi trường

Lấy nguyên bộ biến đang đặt trên Railway cho từng service (danh sách của RMMS API và BFF có trong `Linm.RMMS.WebService/docs/railway-deploy.md`), chỉ thay ba loại:

| Trên Railway | Trên máy VNPT |
|---|---|
| `http://${{X.RAILWAY_PRIVATE_DOMAIN}}:8080` | `http://<tên container>:8080`, ví dụ `Gis__OsrmUrl=http://osrm-backend:8080`, `ApiBase=http://rmms-api:8080` |
| Chuỗi kết nối Postgres của Railway | `Host=pg-app;Port=5432;Database=rmms;Username=rmms;Password=...;Maximum Pool Size=30` (Map-Service dùng `Host=pg-gis`, database `maps`) |
| Cấu hình Cloudflare R2 của File Service | Endpoint, bucket và khoá của VNPT Object Storage (Phần 10.4) |

- Giá trị bí mật (`Jwt__Key`, `Map__ServiceKey`, client secret) chép từ Railway vào `/opt/rmms/.env`, giữ nguyên giá trị cũ để token đang phát hành vẫn hợp lệ.
- `ApplyMigrationsOnStartup=false`; migrate database trước khi cho người dùng vào.
- Khung khai báo một service:

```yaml
  rmms-api:
    image: ghcr.io/linm-soft-org/rmms-api:current
    pull_policy: never
    container_name: rmms-api
    restart: unless-stopped
    env_file: ./env/rmms-api.env
    mem_limit: 1500m
    depends_on:
      pg-app:
        condition: service_healthy
    healthcheck:
      test: ["CMD-SHELL", "cat /proc/net/tcp6 | grep -q ':1F90 ' || cat /proc/net/tcp | grep -q ':1F90 ' || exit 1"]
      interval: 30s
      timeout: 5s
      start_period: 180s
      retries: 3
    networks: [rmms-net]
```

Không khai báo `ports:` cho các service này; chỉ Caddy mở cổng ra ngoài.

### 10.3 Caddy

Caddy nhận cổng 80 và 443, tự xin chứng chỉ Let's Encrypt và chuyển theo tên miền con. SignalR (WebSocket) đi qua được mà không cần cấu hình thêm.

```yaml
  caddy:
    image: caddy:2
    container_name: caddy
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile:ro
      - caddy-data:/data
    mem_limit: 128m
    networks: [rmms-net]
```

Thêm `caddy-data:` vào mục `volumes:` cuối file. Nội dung `Caddyfile`:

```text
web-bff.rmms.vn {
    reverse_proxy rmms-web-bff:8080
}
mobile-bff.rmms.vn {
    reverse_proxy rmms-mobile-bff:8080
}
```

Thêm khối tương tự cho tên miền của Auth, File và Map-Service. Các service .NET phải bật `UseForwardedHeaders` để nhận đúng `https` và IP người dùng.

### 10.4 Lưu file và sao lưu

1. Trang quản trị → `Storage` → tạo bucket Object Storage (S3), để private, khoảng 100 GB; tạo access key.
2. Trỏ File Service sang bucket này (`FileStorage__ServiceUrl` và các khoá liên quan). File Service dùng giao thức S3 nên không phải sửa mã.
3. Chép file cũ từ Cloudflare R2 sang bằng `rclone`, giữ nguyên key.
4. Chạy container `postgres-backup` đẩy bản dump của cả bốn database sang một bucket riêng, kể cả `maps` (trên Railway database này chưa có volume và chưa được sao lưu).

## 11. Deploy bằng GitHub Actions

Workflow `deploy-to-vnpt.yml` trong repo `Linm.RMMS.WebService` build image trên runner của GitHub, rồi job deploy chạy trên runner cài tại máy này.

1. Cài self-hosted runner trên máy VNPT với nhãn `rmms-vnpt` (GitHub → repo hoặc org → Settings → Actions → Runners → New self-hosted runner, chọn Linux). Chạy runner bằng một user thường thuộc nhóm `docker`, không chạy bằng `root`.
2. Hai service trong compose phải dùng tag `current` và `pull_policy: never` như khung ở Phần 10.2.
3. Chạy tay: tab Actions → `Deploy to VNPT` → `Run workflow`, chọn `all`, `api` hoặc `bff`.
4. Rollback: chạy lại và điền `image_tag` bằng mã commit cũ.

Workflow không chạy migration và không tự chạy khi push. Deploy Railway hiện có không bị ảnh hưởng.

## 12. Chuyển người dùng sang máy mới

1. Dựng đủ stack, kiểm `/health` của từng service từ trong máy.
2. Thử trước khi đổi DNS: sửa file `hosts` trên máy mình để trỏ các tên miền về `14.225.106.232`, rồi đăng nhập, mở bản đồ, tải file, nhận thông báo.
3. Chọn giờ thấp tải, thông báo bảo trì.
4. Dừng ghi trên Railway, dump và restore lần cuối (Phần 8.3), chép phần file mới phát sinh.
5. Đổi bản ghi DNS của các tên miền sang `14.225.106.232`.
6. Theo dõi log và RAM (`docker stats`) trong ngày đầu.
7. Giữ Railway chạy thêm 1–2 tuần rồi mới tắt.

## 13. Vận hành thường ngày

| Việc | Lệnh hoặc nơi làm |
|---|---|
| Xem trạng thái | `cd /opt/rmms && docker compose ps` |
| Xem log một service | `docker compose logs --tail 200 <service>` |
| Xem RAM, CPU | `docker stats --no-stream` |
| Khởi động lại một service | `docker compose up -d --no-deps <service>` |
| Dung lượng đĩa | `df -h /` và `docker system df` |
| Gia hạn máy | Trang quản trị → máy ảo → `Thêm` → `Gia hạn`, trước ngày 21 hằng tháng |
| Giám sát | Trang quản trị → máy ảo → `Giám sát` |

## 14. Các điểm chưa xác minh

- Phiên bản Postgres của Auth và File trên Railway: chạy `SELECT version()` trước khi dump; bản đích phải bằng hoặc mới hơn bản nguồn.
- Tên biến môi trường đầy đủ của Auth, File Service, Mobile BFF và job sao lưu: lấy từ Railway, tài liệu này chưa liệt kê.
- Cơ chế gia hạn của VNPT (tự động hay thủ công) và điều gì xảy ra với IP khi quá hạn.
- Giá và endpoint của VNPT Object Storage; có hỗ trợ presigned URL (SigV4) và CORS như Cloudflare R2 không.
- Ứng dụng di động có đang gọi tên miền `*.up.railway.app` không; nếu có thì phải phát hành bản mới trước khi tắt Railway.
- IOPS 1000 của ổ đĩa có đủ cho Postgres khi tải thật không; theo dõi trong giai đoạn chạy song song.
- Hồ sơ an toàn thông tin cấp độ 3 của chính hệ thống RMMS là việc riêng, chứng nhận của nhà cung cấp không thay thế được.
