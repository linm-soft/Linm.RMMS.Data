# Prototype — web-rmms-ph-storm-forecast

Design gate: **prototype + reviewUrl** — autoApprove=ON → design_confirm **approve**.
Repo confirm: user tick BE+UI trên `/qldb-workflow` Progress trước Dev (**không auto** · cấm ERP.*).

- Demo SSOT: **N/A** (hash skip · cấm re-scan)
- Title: Dự báo
- Pack kind: `list`
- MFE: `Linm.Web.RMMS.Mobile`
- changeScope: `edit_page` · hub placeholder only · Live list **none P1**

## reviewUrl

`file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-forecast/ui/prototype/index.html`

## Zones

PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST (deferred) · PH-STD · PH-AUTH · PH-PUBLIC

## Scope P1

- 1 nút: row `forecast` / LOOKUP `stormForecast` + `stormForecastSub` + `placeholder`
- **giữ** `data-placeholder="1"` · **cấm** Nav `/cuc/thien-tai/du-bao`
- sibling doc/work/result Out
