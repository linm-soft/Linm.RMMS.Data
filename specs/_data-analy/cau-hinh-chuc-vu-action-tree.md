# Action tree — cau-hinh-chuc-vu (verify web ChucVuConfigPage + BY-URL)

Scan SSOT: `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` · `ChucVuConfigPage.tsx`  
Verify zone `RG-02` — **không** bịa nút.

```
toi (#meChucVu)                  ← parent · isLinmSoftSession only · **không** implement turn này
└── cau-hinh-chuc-vu             ← kind=sheet · /cau-hinh-chuc-vu · RG-02 · **this turn**
    ├── gate !LinmSoft           ← replace → web-rmms-role-gate · peer · **không** enqueue
    ├── back → toi               ← Quay lại / previous · **không** enqueue
    ├── search submit            ← GET job-titles?search= · in-page · **không** enqueue
    ├── init views               ← GET init-data · in-page · **không** enqueue
    ├── add                      ← EMPTY_FORM · in-page · **không** enqueue
    ├── row press                ← edit form · in-page · **không** enqueue
    ├── cancel                   ← clear form · in-page · **không** enqueue
    └── save                     ← PrimaryButton → POST|PUT job-titles → reload list
        └── (no child slug)      ← list+form cùng page · **không** enqueue create/detail
```

| feature | parent | action | demo/web | kind | share | reuse | mapCite | enqueue |
|---------|--------|--------|----------|------|-------|-------|---------|---------|
| `cau-hinh-chuc-vu` | `toi` | Sheet list+form CRUD | `RG-02` | sheet | unique | — | `.save` / rows | **this turn** `task_1dc26712` |
| `toi` | shell | Entry `#meChucVu` | `DES-MOB-ME` | shell | unique | — | nav | **không** (đã pack) |
| `web-rmms-role-gate` | shell | Gate redirect target | mimic | sheet | shared_action | — | replace | **không** gộp |
| `job-title` | Master web | Peer catalog `/mas/chuc-vu` | Kind B | master | cite | — | — | **không** gộp / overwrite |
| `xac-nhan-tuyen` | shell | Consumer `requireRouteConfirm` | sheet | sheet | cite | — | flag | **không** gộp |

## Chrome (không enqueue)

| Control | Lý do |
|---------|--------|
| Nav back / Quay lại | system · parent `toi` |
| Search field | in-page GET |
| Thêm / Huỷ / Lưu | in-page form toggle |
| View Enable/Default matrix | in-page từ init-data |
| Flags + select + code/name | in-page validation |
| Inline load/save error · empty · loading | in-page · toast optional |
| Badge Đã ẩn | row state |

**GAP-MOB-ACT-01:** không. 1 slug sheet.  
**GAP-MOB-ACT-02:** không child form slug — add/edit **in-page**.  
**GAP-MOB-ACT-03:** peers `toi` / role-gate / `job-title` / `xac-nhan-tuyen` — **không** gộp.  
**GAP-MOB-ACT-07:** **có** write POST/PUT job-titles trên slug này (đúng URL-MAP).

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T18:16:00.000Z |
| versionGate | ok |
| contentHash | sha256:chuc-vu-act-20261119a |
| status | done |
| taskId | task_1dc26712 |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
