# Harness INDEX — RMMS

1 dòng / alias. Card chi tiết: `docs/harness/cards/{alias}.md`. Alias SSOT: `docs/harness/features.json` (kèm `slug` · `hangMucCode`).

Cột `status` là trạng thái **lúc dựng card**. Trạng thái hiện tại: `harness-check --json --detail`.

Tài liệu của tính năng: `docs/tinh-nang/{mã}-{slug}/` (`docs/tinh-nang/README.md`) · trao đổi theo kỳ: `ky-hop-bo/README.md` · context: `docs/context/features/{slug}.md`.

| alias | routes | title | roles | apis | status | updatedAt |
|-------|--------|-------|-------|------|--------|-----------|
| `gop-y` | /toi/gop-y /toi/gop-y/moi /toi/gop-y/:id | Góp ý hệ thống | user (góp ý của mình) · platform admin (mọi góp ý, đổi trạng thái, Dev thread) | 6 | fresh | 2026-11-28T00:00:00Z |
| `ban-do-tuan` | /ban-do-tuan /patrol-map /field/map | Bản đồ tuần | người đã đăng nhập (ca của chính mình · `audience=self`) | 4 | fresh | 2026-11-27T21:27:41Z |
| `camera-tuan` | /camera-tuan /field/cam | Camera tuần đường | nhân viên đã đăng nhập (ca của chính mình · `audience=self`) · lưu sự cố cần `rmms-mobile:incident:create` | 9 | fresh | 2026-12-02T15:02:44Z |
| `cong-tac` | /cong-tac?vai=td\|tk\|ql | Hoạt động (hub theo vai) | tab theo `roleCaps` (tuanDuong · tuanKiem · quan-ly · cuc) · tab Quản lý khi `seesStaff` (`supervise:read` · quản lý · phạm vi xem) hoặc vai quan-ly · nghiệm thu cần `acceptance:read` (UI_PERMISSION_OFF đang mở) | 5 | fresh | 2026-12-02T18:21:02Z |
