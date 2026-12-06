/* หน้ารายละเอียดรถ: เปิดด้วย detail.html?id=<id> */
const b=B.find(x=>x.id==qs('id'))||B[0],pr=b.p||0;
document.title=`${b.br} ${b.m} | ขอนแก่นซุปเปอร์ไบค์`;
/* คลิปรีวิว: ใส่ clip:'ลิงก์' ใน data.js — ลิงก์ YouTube จะฝังเล่นในหน้า ลิงก์อื่น (เช่น Facebook) จะขึ้นเป็นปุ่ม */
let clip='';
if(b.clip){
  const yt=b.clip.match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{11})/);
  clip='<h3>คลิปรีวิว</h3>'+(yt
    ?`<iframe src="https://www.youtube.com/embed/${yt[1]}" title="คลิปรีวิว" allowfullscreen loading="lazy" style="width:100%;aspect-ratio:16/9;border:0;border-radius:16px"></iframe>`
    :`<a class="btn b" href="${b.clip}" target="_blank" rel="noopener">▶ ดูคลิปรีวิว</a>`);
}
const fin=pr?`<h3>ตารางจัดไฟแนนซ์</h3><p style="color:var(--mut);margin:0">ปรับดาวน์และจำนวนงวด เพื่อประมาณค่างวดเบื้องต้น (ดอกเบี้ยแบบเรทคงที่ ไม่ใช่ข้อเสนอจริง)</p><div class="f" style="max-width:none;grid-template-columns:repeat(auto-fit,minmax(150px,1fr))"><div><label for="dp">ดาวน์ (%)</label><input id="dp" type="number" min="0" max="50" value="20"></div><div><label for="mo">งวด</label><select id="mo">${[12,24,36,48,60].map(n=>`<option ${n==48?'selected':''}>${n}</option>`).join('')}</select></div><div><label for="ir">ดอกเบี้ย (%/ปี)</label><input id="ir" type="number" min="0" max="30" step=".5" value="10"></div></div><div class="fin" id="fo"></div>`:'';
$('#d').innerHTML=`<h2>รายละเอียดรถ</h2><div class="pan det"><div><img src="images/${b.id}.jpg" alt="${b.br} ${b.m}"></div><div><div class="sp"><div><span>ยี่ห้อ</span><b>${b.br}</b></div><div><span>รุ่น</span><b>${b.m}</b></div><div><span>ปี</span><b>${b.y}</b></div><div><span>เลขไมล์</span><b>${b.km}</b></div><div><span>สถานะ</span><b>${ST[b.st][0]}</b></div>${pr?`<div><span>ราคาเงินสด</span><b>${fm(pr)} บาท</b></div>`:`<div><span>ราคา</span><b>สอบถามทาง Line</b></div>`}</div><h3>ของแต่ง / จุดเด่น</h3><ul>${b.ft.map(x=>`<li>${x}</li>`).join('')}</ul>${clip}${fin}<div class="tags"><a class="btn b" href="${LINE}">ติดต่อสอบถามเซลล์</a><a class="btn g" href="booking.html?id=${b.id}">จองรถ</a></div><p style="color:var(--mut);font-size:14px">ส่งรถถึงบ้านทั่วประเทศ · จบสดมีบริการเก็บปลายทาง · แถมฟรีประกันรถหาย 1 ปี เปลี่ยนถ่ายน้ำมันเครื่องใหม่ และเช็กรถ 19 รายการก่อนส่งมอบ (โปรโมชั่นสำหรับจัดไฟแนนซ์)</p></div></div><h2>รถคันอื่นที่น่าสนใจ</h2><div class="grid">${B.filter(x=>x.id!=b.id&&x.st=='a').slice(0,3).map(card).join('')}</div>`;
function calc(){const d=+$('#dp').value||0,n=+$('#mo').value,r=+$('#ir').value||0,dn=pr*d/100,lo=pr-dn,mo=(lo+lo*r/100*n/12)/n;
$('#fo').innerHTML=`<div>เงินดาวน์<b>${fm(dn)} บาท</b></div><div>ยอดจัด<b>${fm(lo)} บาท</b></div><div>ผ่อนประมาณ<b>${fm(mo)} บาท × ${n} งวด</b></div>`}
if(pr){calc();['dp','mo','ir'].forEach(i=>$('#'+i).oninput=calc)}
