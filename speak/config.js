/* ============================================================
   録音・オンライン版の設定（ここだけ書き換えればよい）
   การตั้งค่าของเว็บอัดเสียง (แก้เฉพาะไฟล์นี้)
   ============================================================ */
window.REC_CONFIG = {
  // Google Apps Script のウェブアプリの URL（https://script.google.com/macros/s/……/exec）
  // URL ของ Web App จาก Apps Script — ถ้าเว้นว่าง เสียงจะไม่ถูกส่ง (ใช้ทดสอบเท่านั้น)
  endpoint: "https://script.google.com/macros/s/AKfycbzuONLusX49Iw5wZs7NVmPMBxommRfMUNp0x5_yNZdm86qhSd42Y03ixz7lkP42546T/exec",

  consentUrl: "https://sugawarome.github.io/thai-study/info/",                    // 研究説明書（PDF）へのリンク ／ ลิงก์เอกสารชี้แจงการวิจัย
  contact: "",                       // 問い合わせ先 ／ ช่องทางติดต่อผู้วิจัย (ทุกคนที่มีลิงก์จะเห็น)
  withdrawDeadline: "2026-12-31",    // 同意撤回の期限（YYYY-MM-DD）／ วันสุดท้ายที่ถอนตัวได้ (ต้องตรงกับใบยินยอม)

  // 録音の設定（オフライン版の既定値と同じ）／ ค่าการอัด (เหมือนเวอร์ชันออฟไลน์)
  reps: 2,                           // 各語の回数 ／ จำนวนรอบ
  fillers: true,                     // F01〜F08
  practice: 3,                       // 練習の語数 ／ จำนวนคำฝึก
  japanese: "auto",                  // 日本語36語："auto"＝タイ語母語話者以外 / "on" / "off"
  breakEvery: 40,                    // 休憩の間隔 ／ พักทุกกี่คำ
};
