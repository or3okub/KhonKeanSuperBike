/* หน้ารถทั้งหมด: กรอง/ค้นหา (รับ ?brand= และ ?q= จาก URL) */
let flt={st:'all',br:qs('brand')||'all',sort:'new',q:qs('q')||''};
function draw(){
 let l=B.filter(b=>(flt.st=='all'||b.st==flt.st)&&(flt.br=='all'||b.br==flt.br)&&(b.br+' '+b.m).toLowerCase().includes(flt.q.toLowerCase()));
 if(flt.sort=='km')l.sort((a,b)=>parseInt(a.km)-parseInt(b.km));
 $('#box').innerHTML=`<div class="bar">${[['all','ทั้งหมด'],['a','พร้อมขาย'],['r','ติดจอง'],['s','กำลังเซอร์วิส']].map(([k,t])=>`<button class="chip ${flt.st==k?'on':''}" data-st="${k}">${t}</button>`).join('')}<select id="fb" aria-label="ยี่ห้อ"><option value="all">ทุกยี่ห้อ</option>${brands.map(x=>`<option ${flt.br==x?'selected':''}>${x}</option>`).join('')}</select><select id="fs" aria-label="เรียง"><option value="new">เรียงตามรถล่าสุด</option><option value="km" ${flt.sort=='km'?'selected':''}>ไมล์น้อยสุดก่อน</option></select></div>`+
 (l.length?`<div class="grid">${l.map(card).join('')}</div>`:`<p>ไม่พบรถที่ตรงกับ “${flt.q}” ลองเปลี่ยนคำค้นหา หรือ <a href="${LINE}">ถาม Line @kksuperbike</a> เราหารถให้ได้</p>`);
 $('#box').querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{flt.st=b.dataset.st;draw()});
 $('#fb').onchange=e=>{flt.br=e.target.value;draw()};$('#fs').onchange=e=>{flt.sort=e.target.value;draw()};
}
draw();
