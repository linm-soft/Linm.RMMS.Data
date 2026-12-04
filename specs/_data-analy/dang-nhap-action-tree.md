# Action tree — dang-nhap (verify)

Scan ref: peer `login` · demo `#sc-login` · CTX `dang-nhap.md` / `login.md`  
**1 nút primary = 1 slug** · **cấm** gộp child form.

```
dang-nhap                     ← kind=shell · màn Đăng nhập · **this turn**
├── login-forgot              ← link Quên mật khẩu? · pending_confirm (sibling)
└── login-logout              ← Đăng xuất (màn Tôi) · backlog
```

| feature | parent | action | demo / zone | kind | enqueue |
|---------|--------|--------|-------------|------|---------|
| `dang-nhap` | — | Đăng nhập | `#sc-login` `button.btn-primary` · DES-MOB-LOGIN | shell | **this turn** · `task_1f0c62d6` |
| `login-forgot` | `dang-nhap` | Quên mật khẩu? | `#sc-login` `.login-meta a` | shell | **pending_confirm** · hyperlink ≠ submit · **cấm** start trước Approve |
| `login-logout` | `dang-nhap` | Đăng xuất | `#sc-me` logout | shell | backlog · POST `auth/logout` |

## Chrome (không enqueue)

| Control | Demo | Lý do |
|---------|------|--------|
| Hiện/ẩn MK | `#f-pass` eye | field chrome |
| Tín hiệu · bản Gói | `.login-meta` | meta chrome |
| Tagline OS | Hiện trường · iPhone/Android | chrome OS |
| Tab bar | DES-MOB-TABBAR | nav chrome |

Logo: DES-MOB-LOGIN-BRAND = AppIcon `logo/mobile`. **Cấm** `rmms.png`.

**GAP-MOB-ACT-01:** không — 1 primary = `dang-nhap`.  
**GAP-MOB-ACT-02:** không — không child form/sheet trên shell.  
**GAP-MOB-ACT-07:** không enqueue submit/API làm sibling.

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T17:56:00.000Z |
| versionGate | ok |
| contentHash | sha256:574ca993e1ce7ef35f53cdb214766946d102519c60049d9ff5266450c0ef2899 |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=1 rulesVersion=2026.11.15.2 versionGate=ok -->
