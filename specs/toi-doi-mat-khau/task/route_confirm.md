# route_confirm — toi-doi-mat-khau

> autoApprove=ON · `/agent-tl-mobile` · 2026-11-19T09:00:00.000Z · task `task_a8c87d19`

| Field | Value |
|-------|-------|
| feature | `toi-doi-mat-khau` |
| decision | **approve** |
| route_id | `route_toi_doi_mat_khau` |
| deep_link | `/toi/doi-mat-khau` |
| parent | `toi` · `#mePassword` |
| screen | S-TDMK-01 · `DES-MOB-PASSWORD` · `ME-PASSWORD` · `#passwordSheet` |
| back | → `toi` only · dirty → leave confirm DES |
| nav_out | success → `/toi` replace · session Bearer giữ |
| stack | native_dual · **cấm** mfeStdUrl |
| notes | new_page sheet đổi MK · peer `me-profile` pwd **không** overwrite · **không** gộp shell |
