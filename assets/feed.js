/* سجل النتائج · Results feed
   لإضافة نتيجة جديدة: حط الصورة في مجلد assets وزيد سطر هون. الأحدث بيطلع أول لحاله.
   To add a result: put the image in assets/ and add one line. Newest shows first automatically.

   img   : اسم الصورة داخل assets
   p     : المنصة  snap | tiktok | meta | google | salla
   d     : الشهر YYYY-MM (للترتيب)
   per   : الفترة [عربي, English]
   num   : الرقم الكبير
   unit  : الوحدة [عربي, English]
   note  : سطر قصير [عربي, English]
   focus : (اختياري) أي جزء من الصورة يظهر في البطاقة، مثل "20% 15%"
*/
window.FEED = [
  {img:'snap-nov.webp',    p:'snap',   d:'2026-11', per:['نوفمبر 2026','Nov 2026'], num:'6.74x', unit:['ROAS','ROAS'], note:['صرف 66,785 ← مبيعات 450,098 ر.س','Spend 66,785 → sales 450,098 SAR'], focus:'30% 15%'},
  {img:'snap-oct.webp',    p:'snap',   d:'2026-10', per:['أكتوبر 2026','Oct 2026'], num:'6.42x', unit:['ROAS','ROAS'], note:['صرف 59,952 ← مبيعات 384,976 ر.س · 788 طلب','Spend 59,952 → sales 384,976 SAR · 788 orders'], focus:'30% 30%'},
  {img:'snap-sep.webp',    p:'snap',   d:'2026-09', per:['سبتمبر 2026','Sep 2026'], num:'6.92x', unit:['ROAS','ROAS'], note:['صرف 65,502 ← مبيعات 453,453 ر.س · 924 طلب','Spend 65,502 → sales 453,453 SAR · 924 orders'], focus:'30% 30%'},
  {img:'snap-apr-may.webp',p:'snap',   d:'2026-05', per:['أبريل – مايو 2026','Apr – May 2026'], num:'8.42x', unit:['ROAS','ROAS'], note:['صرف 127,142 ← مبيعات 1,071,023 ر.س · 2,227 طلب','Spend 127,142 → sales 1,071,023 SAR · 2,227 orders'], focus:'30% 30%'},
  {img:'tiktok-apr.webp',  p:'tiktok', d:'2026-04', per:['أبريل 2026','Apr 2026'], num:'8.53x', unit:['ROAS','ROAS'], note:['صرف 54,226 ر.س · 218 حملة','Spend 54,226 SAR · 218 campaigns'], focus:'50% 100%'},
  {img:'salla-nov-b.webp', p:'salla',  d:'2026-11', per:['نوفمبر 2026','Nov 2026'], num:'511,162', unit:['ر.س','SAR'], note:['986 طلب · 102% من الهدف','986 orders · 102% of target'], focus:'60% 25%'},
  {img:'salla-nov-a.webp', p:'salla',  d:'2026-11', per:['نوفمبر 2026','Nov 2026'], num:'54,616', unit:['ر.س','SAR'], note:['145 طلب · 109% من الهدف','145 orders · 109% of target'], focus:'60% 25%'},
  {img:'google.webp',      p:'google', d:'2026-11', per:['يوليو 2025 – نوفمبر 2026','Jul 2025 – Nov 2026'], num:'15x', unit:['عائد','return'], note:['صرف 155,312 ← 2,337,635 قيمة تحويلات','Spend 155,312 → 2,337,635 conv. value'], focus:'30% 50%'},
  {img:'snap.webp',        p:'snap',   d:'2026-09', per:['مارس – سبتمبر 2026','Mar – Sep 2026'], num:'7.4x', unit:['ROAS','ROAS'], note:['صرف 415,029 ← مبيعات 3,072,505 ر.س','Spend 415,029 → sales 3,072,505 SAR'], focus:'25% 12%'},
  {img:'tiktok.webp',      p:'tiktok', d:'2026-09', per:['مارس – سبتمبر 2026','Mar – Sep 2026'], num:'2,626,785', unit:['ر.س','SAR'], note:['5,254 طلب · ROAS 6.1','5,254 orders · ROAS 6.1'], focus:'40% 100%'},
  {img:'meta.webp',        p:'meta',   d:'2026-09', per:['مارس – سبتمبر 2026','Mar – Sep 2026'], num:'1,932,109', unit:['ر.س','SAR'], note:['3,861 طلب · 537 حملة','3,861 orders · 537 campaigns'], focus:'70% 100%'},
  {img:'salla-april.webp', p:'salla',  d:'2026-04', per:['أبريل 2026','Apr 2026'], num:'1,088,768', unit:['ر.س','SAR'], note:['2,287 طلب · 105,794 زيارة','2,287 orders · 105,794 visits'], focus:'60% 40%'}
];
