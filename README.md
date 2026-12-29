# SMT 產線 3D

**VIC 製作**

可以轉動、放大、逐站查看的 3D SMT 產線：送板 → 印刷 → 錫膏檢查 → 貼片 → 爐前目檢 → 迴焊 → AOI → 收板。

用瀏覽器打開 `index.html` 就能看，不用安裝，也不用網路。

## 修改

原始檔在 `src/`，改完後在 `src/` 裡執行 `python build_line.py`，會重新產生 `index.html`。

- `line3.js`：整條產線、各站設備與作業員
- `line_template.html`：畫面、按鈕、各站說明
- `e3.js`、`parts3.js`、`machine3.js`：3D 引擎、共用零件、貼片機

## 說明

設備外形參考 YAMAHA、TAMURA、昇士達（SUNSDA）的公開資料自行繪製，只作教學示意，不是原廠圖面，也與各廠商無關。迴焊爐的長度與溫區數為示意。
