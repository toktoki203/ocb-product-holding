/* Original storybook pictograms & 9-product Product Holding specifications. */
window.productHoldingSpecs = [
 {
  stt:'01',
  name:'CASA',
  short:'Duy trì CASA đạt chuẩn chức danh trong 30 ngày',
  condition:'Có CASA trong 30 ngày, theo ngưỡng: CBNV ≥ 1 triệu; CBQL ≥ 5 triệu; BOM/BOD ≥ 50 triệu đồng.',
  icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H18a2 2 0 0 1 2 2v1.5H5.5A2.5 2.5 0 0 1 3 7.5Z"/><path d="M3 7.5v10A2.5 2.5 0 0 0 5.5 20H19a2 2 0 0 0 2-2v-7.5a2 2 0 0 0-2-2H5.5A2.5 2.5 0 0 1 3 7.5Z"/><circle cx="16.5" cy="14" r="1.25" fill="currentColor" stroke="none"/></svg>'
 },
 {
  stt:'02',
  name:'FD',
  short:'Duy trì tiền gửi FD đạt chuẩn chức danh trong 30 ngày',
  condition:'Có FD trong 30 ngày, theo ngưỡng: CBNV ≥ 1 triệu; CBQL ≥ 10 triệu; BOM/BOD ≥ 100 triệu đồng. Áp dụng Flexi, eSaving, MaxSaving.',
  icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="6.5" rx="7" ry="3"/><path d="M5 6.5v5c0 1.66 3.13 3 7 3s7-1.34 7-3v-5"/><path d="M5 11.5v5c0 1.66 3.13 3 7 3s7-1.34 7-3v-5"/></svg>'
 },
 {
  stt:'03',
  name:'Debit Card',
  short:'Phát sinh giao dịch thẻ ghi nợ trong 60 ngày',
  condition:'Có giao dịch thẻ trong vòng 60 ngày.',
  icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 9.5h19"/><path d="M6.5 14.5h4.5"/><path d="M15.5 14.5h2"/></svg>'
 },
 {
  stt:'04',
  name:'Credit Card',
  short:'Phát sinh giao dịch thẻ tín dụng trong 60 ngày',
  condition:'Có giao dịch thẻ trong vòng 60 ngày.',
  icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><rect x="5.5" y="9" width="4.5" height="3.2" rx=".8"/><path d="M5.5 15.5h5"/><path d="M16.5 9.2a3.2 3.2 0 0 1 0 5.6"/><path d="M14.3 10.7a1.6 1.6 0 0 1 0 2.6"/></svg>'
 },
 {
  stt:'05',
  name:'OCB OMNI',
  short:'Phát sinh giao dịch hợp lệ trên OMNI trong 30 ngày',
  condition:'Trong 30 ngày có giao dịch thanh toán hóa đơn, thanh toán thẻ tín dụng hoặc chuyển khoản.',
  icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 5.5h3"/><path d="M9.5 12l1.8 1.8 3.4-3.6"/><circle cx="12" cy="18.2" r=".8" fill="currentColor" stroke="none"/></svg>'
 },
 {
  stt:'06',
  name:'FX',
  short:'Phát sinh giao dịch ngoại hối trong 30 ngày',
  condition:'Có phát sinh giao dịch FX trong 30 ngày gần nhất.',
  icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 9.5h7.5l-2-2"/><path d="M16 14.5H8.5l2 2"/></svg>'
 },
 {
  stt:'07',
  name:'Vay',
  short:'Có dư nợ vay theo kỳ xét 30 ngày',
  condition:'Còn dư nợ vay trong vòng 30 ngày.',
  icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 10.5 12 4l8.5 6.5"/><path d="M5.5 9.5V19h13V9.5"/><path d="M9.5 19v-5h5v5"/></svg>'
 },
 {
  stt:'08',
  name:'Bảo hiểm',
  short:'Duy trì hợp đồng bảo hiểm còn hiệu lực',
  condition:'Có hợp đồng bảo hiểm còn hiệu lực.',
  icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 4.5 6v5.8c0 4.6 3.1 8 7.5 9.2 4.4-1.2 7.5-4.6 7.5-9.2V6L12 3Z"/><path d="m9 12 2.1 2.1L15.3 10"/></svg>'
 },
 {
  stt:'09',
  name:'Bond',
  short:'Nắm giữ tối thiểu 01 trái phiếu theo kỳ xét 30 ngày',
  condition:'Có nắm giữ tối thiểu 01 trái phiếu trong 30 ngày gần nhất.',
  icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3.5h8.5L18.5 7.5V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z"/><path d="M14 3.5V8h4.5"/><path d="M8.5 15.5 10.8 13l1.9 1.6 2.8-3.1"/></svg>'
 }
];

window.passportTrailIcon = index => {
 const scenes=[
  /* 01 CASA - Wallet */
  '<ellipse cx="27" cy="47" rx="20" ry="3" fill="#619555" opacity=".23"/><path d="M8 27c0-5 4-8 8-8h23c4 0 7 3 7 8v12c0 5-3 7-7 7H16c-4 0-8-2-8-7z" fill="#81c69b"/><path d="M12 19l20-7c4-1 7 1 8 5l1 3" fill="#f9df89"/><path d="M30 29h16v9H34c-4 0-5-2-5-4 0-2 1-5 1-5z" fill="#d2efd7"/><path d="M35 34h1" stroke-width="2.8"/><path d="M12 14v-5m-3 3h6" stroke="#c47838" stroke-width="1.6"/>',
  /* 02 FD - Savings Piggy & Coin */
  '<ellipse cx="28" cy="47" rx="21" ry="3" fill="#619555" opacity=".23"/><path d="M9 27c-4 0-5 7-1 8h5m24 6v5h-5v-7M19 41v5h-5v-7" fill="#f0a4a3"/><path d="M13 34c-3-1-4-4-2-8 2-4 7-7 11-8l-1-6c5 0 9 2 10 5 8 0 14 6 14 13l3 1v7l-6 1c-4 5-11 6-16 5-7 0-13-4-13-10Z" fill="#f2afa9"/><path d="M22 21h10m7 7h1" stroke-width="1.8"/><circle cx="29" cy="10" r="6" fill="#fbd784"/><path d="M29 8v4" stroke="#ad7038" stroke-width="1.6"/>',
  /* 03 Debit Card */
  '<ellipse cx="27" cy="47" rx="20" ry="3" fill="#619555" opacity=".23"/><rect x="10" y="15" width="36" height="27" rx="6" fill="#9ad7cf" transform="rotate(-9 28 29)"/><path d="m9 24 35-6 1 6-35 6Z" fill="#4b9690" stroke="none"/><rect x="15" y="30" width="9" height="6" rx="1.7" fill="#ffe194" transform="rotate(-9 20 33)"/><path d="m30 33 9-1.5M30 37l6-1" stroke="#2b655d" stroke-width="1.5"/><circle cx="43" cy="10" r="2" fill="#f4cd72" stroke="none"/>',
  /* 04 Credit Card */
  '<ellipse cx="30" cy="47" rx="21" ry="3" fill="#619555" opacity=".23"/><rect x="10" y="12" width="39" height="28" rx="6" fill="#f5c477" transform="rotate(9 29 26)"/><rect x="6" y="18" width="39" height="27" rx="6" fill="#7c79bd" transform="rotate(-10 25 31)"/><rect x="13" y="26" width="10" height="7" rx="2" fill="#ffdc88" transform="rotate(-10 18 29)"/><path d="m16 25 1 8m3-8 1 7" stroke="#a87650" stroke-width=".9"/><path d="m27 35 10-2m-9 6 7-1" stroke="#fff4d9" stroke-width="1.5"/><path d="M43 12v-7m-3 3h6" stroke="#c17937" stroke-width="1.6"/>',
  /* 05 OCB OMNI - Digital Banking Phone */
  '<ellipse cx="28" cy="47" rx="18" ry="3" fill="#619555" opacity=".23"/><rect x="15" y="6" width="24" height="42" rx="6" fill="#397f60"/><rect x="18" y="11" width="18" height="29" rx="3" fill="#d7efb4" stroke="none"/><path d="M23 9h8m-6 35h4" stroke="#fff2c9" stroke-width="1.5"/><path d="m22 26 4 4 6-9" stroke="#22634a" stroke-width="2.6"/><path d="M43 15l3-3m-2 9 4-1" stroke="#bd7d32" stroke-width="1.6"/>',
  /* 06 FX - Foreign Exchange Globe & Arrows */
  '<ellipse cx="28" cy="47" rx="19" ry="3" fill="#619555" opacity=".23"/><circle cx="28" cy="26" r="16" fill="#9dd5c4"/><ellipse cx="28" cy="26" rx="7" ry="16" fill="#c7eadf"/><path d="M12 26h32" stroke="#355d46" stroke-width="1.5"/><path d="M18 19h17l-4-4" stroke="#bd7d32" stroke-width="2.2"/><path d="M38 33H21l4 4" stroke="#1c6747" stroke-width="2.2"/><circle cx="45" cy="11" r="4" fill="#fbd784"/>',
  /* 07 Vay - Home & Loan */
  '<ellipse cx="28" cy="47" rx="20" ry="3" fill="#619555" opacity=".23"/><path d="M12 25v19h32V25" fill="#fff3cf"/><path d="M8 26 28 10l20 16H8Z" fill="#529b73"/><rect x="23" y="31" width="10" height="13" rx="2" fill="#e6b662"/><circle cx="30" cy="38" r="1" fill="#355d46" stroke="none"/><circle cx="43" cy="12" r="5" fill="#fbd784"/><path d="M43 10v4" stroke="#ad7038" stroke-width="1.5"/>',
  /* 08 Bảo hiểm - Protective Shield */
  '<ellipse cx="28" cy="47" rx="18" ry="3" fill="#619555" opacity=".23"/><path d="M28 8 11 15v12c0 10 7 16 17 19 10-3 17-9 17-19V15L28 8Z" fill="#77bf96"/><path d="M28 13 16 18v9c0 7 5 11 12 14 7-3 12-7 12-14v-9l-12-5Z" fill="#dff4e4" stroke="none"/><path d="m21 27 5 5 10-10" stroke="#186a47" stroke-width="2.8"/><path d="M45 11v-5m-2.5 2.5h5" stroke="#c47838" stroke-width="1.6"/>',
  /* 09 Bond - Ribbon Certificate */
  '<ellipse cx="28" cy="47" rx="19" ry="3" fill="#619555" opacity=".23"/><rect x="12" y="9" width="28" height="34" rx="4" fill="#fff5d4"/><path d="M17 17h12M17 22h16M17 29l5-4 4 3 6-7" stroke="#226d4b" stroke-width="2"/><circle cx="38" cy="36" r="7" fill="#f7c85f"/><path d="m35 42-2 6 5-2 5 2-2-6" fill="#e59d43"/><path d="M36 36l1.5 1.5 3-3" stroke="#fff8e0" stroke-width="1.6"/>'
 ];
 return '<svg viewBox="0 0 56 54" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#355d46" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(scenes[index]||scenes[0])+'</g></svg>';
};
