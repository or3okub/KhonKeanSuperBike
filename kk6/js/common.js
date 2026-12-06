/* ส่วนที่ใช้ร่วมกันทุกหน้า: เมนู ฟุตเตอร์ การ์ดรถ */
const LINE='https://line.me/R/ti/p/@kksuperbike';
const ST={a:['พร้อมขาย',''],r:['ติดจอง','r'],s:['กำลังเซอร์วิส','s']};
const $=s=>document.querySelector(s),fm=n=>Math.round(n).toLocaleString('th-TH');
const qs=k=>new URLSearchParams(location.search).get(k);
const brands=[...new Set(B.map(b=>b.br))];
const card=b=>`<a class="card" href="detail.html?id=${b.id}"><img src="images/${b.id}.jpg" alt="${b.br} ${b.m}" loading="lazy"><div class="i"><span class="st ${ST[b.st][1]}">${ST[b.st][0]}</span><small>${b.y} ${b.br}</small><b>${b.m}</b><span class="tag">ปี ${b.y}</span> <span class="tag">ไมล์ ${b.km}</span></div></a>`;
const page=document.body.dataset.page;
const nav=[['หน้าแรก','index.html','index'],['รถทั้งหมด','bike.html','bike'],['เกี่ยวกับเรา','contact.html','contact'],['รีวิวลูกค้า','review.html','review']];
const active=({index:'index',bike:'bike',detail:'bike',booking:'bike',contact:'contact',review:'review'})[page];
$('#site-header').innerHTML=`<div class="in"><a class="brand" href="index.html">KHONKAEN SUPERBIKE</a><nav aria-label="เมนูหลัก">${nav.map(([t,h,k])=>`<a href="${h}" class="${k&&k==active?'on':''}">${t}</a>`).join('')}</nav><form class="sr" action="bike.html"><input name="q" placeholder="SEARCH" aria-label="ค้นหา"><button aria-label="ค้นหา"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#3a3a3a" stroke-width="3" stroke-linecap="round"><circle cx="10" cy="10" r="7"/><path d="M15.5 15.5 21 21"/></svg></button></form></div>`;
$('#site-footer').innerHTML=`<div class="foot"><div class="about"><div class="logo"><img src="images/logo.jpg" alt="KK Superbike"></div><h4>ขอนแก่นซุปเปอร์ไบค์</h4><p>ศูนย์รวมบิ๊กไบค์มือสองคุณภาพ จังหวัดขอนแก่น ตรวจสภาพละเอียด 150 จุด รับประกันเครื่อง 6 เดือน คัดสรรทุกคันด้วยมาตรฐานพรีเมียม</p></div>
<div><h4>เมนูหลัก</h4><ul><li><a href="index.html">หน้าแรก</a></li><li><a href="bike.html">บิ๊กไบค์ทั้งหมด</a></li><li><a href="contact.html">เกี่ยวกับเรา</a></li><li><a href="contact.html#contact">ติดต่อเรา</a></li><li><a href="review.html">รีวิวจากลูกค้า</a></li></ul></div>
<div><h4>บริการของเรา</h4><ul><li><a href="bike.html">ขายรถบิ๊กไบค์</a></li><li><a href="service.html">รับซื้อ-ตีเทิร์นรถ</a></li><li><a href="service.html">บริการหลังการขาย</a></li><li><a href="service.html">รับซื้อบิ๊กไบค์ ขอนแก่น</a></li></ul></div>
<div><h4>ติดต่อเรา</h4><ul class="contact"><li><svg viewBox="0 0 24 24"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11 11 0 0 0 3.5.55 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.2.2 2.4.55 3.5a1 1 0 0 1-.25 1z"/></svg><a href="tel:0816086376">081-608-6376</a></li><li><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M7 11.5c0-2 2.2-3.5 5-3.5s5 1.5 5 3.5-2.2 3.5-5 3.5l-3 1.8.6-2.3C7.9 13.6 7 12.7 7 11.5z" fill="#060606"/></svg><a href="${LINE}">Line : @kksuperbike</a></li><li><svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>168 ต.ในเมือง อ.เมือง จ.ขอนแก่น</li><li><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6.5V12l3.5 2" stroke="#060606" stroke-width="2" fill="none" stroke-linecap="round"/></svg>เปิดทุกวัน 09.00 - 20.00 น.</li></ul></div></div>`;
/* ปุ่มกลับขึ้นบน */
const up=document.createElement('button');up.className='to-top';up.setAttribute('aria-label','กลับขึ้นบน');up.textContent='⌃';
up.onclick=()=>scrollTo({top:0,behavior:'smooth'});document.body.appendChild(up);
addEventListener('scroll',()=>{up.style.display=scrollY>300?'block':'none'});

