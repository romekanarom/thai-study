/* ============================================================
   知覚実験・オンライン版の設定（ここだけ書き換えればよい）
   การตั้งค่าของเวอร์ชันออนไลน์ (แก้เฉพาะไฟล์นี้)
   ============================================================ */
window.EXP_CONFIG = {
  // Google Apps Script のウェブアプリの URL（https://script.google.com/macros/s/……/exec）
  // URL ของ Web App จาก Google Apps Script — ถ้าเว้นว่าง ผลจะไม่ถูกส่ง (ใช้ทดสอบเท่านั้น)
  endpoint: "https://script.google.com/macros/s/AKfycbwkmAvCg7-dtH-LBkU6RKXweXIsKerPgtmyAUby5yMghK-I3JTt5jaonOCrpvQ1N4mz/exec",

  // 音声ファイルの置き場所（index.html から見た相対パス）／ ที่อยู่ไฟล์เสียง
  audioBase: "audio/",
  stimuliCsv: "stimuli.csv",

  // 研究説明書（PDF など）へのリンク。空なら画面内の説明だけ表示
  // ลิงก์เอกสารชี้แจงการวิจัย (เช่น PDF ใน Google Drive) — เว้นว่างได้
  consentUrl: "../info/",
  recordUrl: "../speak/",   // 番号なしで開いた人に案内する録音のページ（空なら案内しない）／ หน้าอัดเสียง สำหรับคนที่เปิดหน้านี้โดยไม่มีรหัส
  contact: "",          // 問い合わせ先（例：メールアドレス）／ ช่องทางติดต่อผู้วิจัย

  // 実験の設定（オフライン版の既定値と同じ）／ ค่าการทดลอง (เหมือนเวอร์ชันออฟไลน์)
  order: "auto",        // auto（IDの番号：奇数＝識別→AX、偶数＝AX→識別）/ "ident,ax" / "ax,ident" / "ident" / "ax"
  keys: "auto",         // auto（奇数＝A標準、偶数＝B逆）/ "A" / "B"   ※スマホではボタンの並び順になる
  identTalkers: "both", // "both"＝72試行（各語をテイク1・2で1回ずつ）/ "one"＝36試行　※話者は T1 の1名
  identReps: 1,
  axReps: 1,
  axCombos: "4",        // "4"＝短縮版 72試行 / "8"＝完全版
  isi: 1500,            // AX：2語の間の無音（ms）／ ช่วงเงียบระหว่าง 2 คำ
  iti: 700,
  timeout: 0,
  practice: 8,
  replayMain: 0,        // 本番での聞き直しの回数：0＝なし、1＝1回まで（結果の replays 列に記録）／ ฟังซ้ำในข้อจริงได้กี่ครั้ง
  breakEvery: 36,
  noRepeat: true,

  autoPrep: false,      // true にすると読み込み時に無音の切りそろえ・音量調整をする（書き出しツールで処理済みなら false のまま）
  headphoneCheck: true, // ヘッドホン確認（Woods et al. 2017 の逆位相テスト、6試行）。結果は記録のみで、不合格でも続けられる
  sendEvery: 12,        // 何試行ごとに結果を送るか
};
