/* ฟอร์มจองรถ (reserved.html) และฟอร์มประเมินราคา (service.html) — ตอนนี้แสดงข้อความยืนยัน + ปุ่ม Line (ยังไม่ส่งข้อมูลไปเซิร์ฟเวอร์) */
const done=(id,t)=>{$(id).innerHTML=`<div class="ok">${t}<br><a class="btn g" style="margin-top:10px" href="${LINE}">ยืนยันทาง Line @kksuperbike</a></div>`};
if($('#rlist'))$('#rlist').innerHTML=B.filter(b=>b.st=='r').map(card).join('');
if($('#sf'))$('#sf').onsubmit=e=>{e.preventDefault();done('#sm2',`รับข้อมูล ${$('#sm').value} แล้ว ทีมงานจะโทรกลับที่ ${$('#sp').value} เพื่อแจ้งราคาประเมิน`)};

