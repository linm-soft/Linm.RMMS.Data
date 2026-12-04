# route_confirm — cau-hinh-chuc-vu

> autoApprove=ON · `/agent-tl-mobile` · 2026-11-19T18:35:00.000Z · task `task_9f1d2986`

| Field | Value |
|-------|-------|
| feature | `cau-hinh-chuc-vu` |
| decision | **approve** |
| route_id | `route_cau_hinh_chuc_vu` |
| deep_link | `/cau-hinh-chuc-vu` |
| parent | toi `#meChucVu` · gate `isLinmSoftSession` else → `/web-rmms-role-gate` |
| screen | DES-MOB-CHUC-VU · RG-02 · `data-testid=rmms-chuc-vu-page` · `#chucVuPage` · `#listPane` · `#formPane` |
| tab_bar | **hidden** |
| back | → toi |
| nav_out | deny → `/web-rmms-role-gate` · save → refresh list · cancel → clear form |
| stack | native_dual · **cấm** mfeStdUrl |
| notes | new_page sheet list+in-page form · **không** gộp Master/toi/role-gate · **cấm** ERP.* |
