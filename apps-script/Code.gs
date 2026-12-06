/* Google Apps Script — รับคำขอจองจากหน้า booking.html บันทึกลง Google Sheet และออกเลขที่จอง */
const SHEET_ID='1zJ5vP3JNET5y7aEIMkmbWCBS65I1ywfesR9Fl1UxMeA'; // รหัส Sheet จากลิงก์ .../d/<รหัสนี้>/edit
const SHEET_NAME='การจอง';
const HEAD=['เลขที่จอง','วันที่จอง','รหัสรถ','รถ','ชื่อ','เบอร์โทร','LINE ID','วิธีชำระ','แผนไฟแนนซ์','ยอด','การรับรถ','ที่อยู่จัดส่ง','วันนัด','ช่วงเวลา','หมายเหตุ','สถานะ'];
const clean=s=>{s=String(s||'').trim().slice(0,300);return /^[=+\-@]/.test(s)?"'"+s:s};
const out=o=>ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
function doGet(){try{return out({ok:true,msg:'KK booking endpoint',sheet:SpreadsheetApp.openById(SHEET_ID).getName()})}catch(err){return out({ok:false,error:String(err)})}}
function doPost(e){
  const lock=LockService.getScriptLock();lock.waitLock(15000);
  try{
    const d=JSON.parse(e.postData.contents);
    if(d.website)return out({ok:false,error:'rejected'});
    if(!d.name||!d.phone)return out({ok:false,error:'ข้อมูลไม่ครบ'});
    const ss=SpreadsheetApp.openById(SHEET_ID);
    const sh=ss.getSheetByName(SHEET_NAME)||ss.insertSheet(SHEET_NAME);
    if(!sh.getLastRow())sh.appendRow(HEAD);
    const tz=Session.getScriptTimeZone(),now=new Date();
    const prefix='KK-'+Utilities.formatDate(now,tz,'yyMMdd')+'-';
    const ids=sh.getLastRow()>1?sh.getRange(2,1,sh.getLastRow()-1,1).getValues().flat():[];
    const no=prefix+String(ids.filter(x=>String(x).indexOf(prefix)==0).length+1).padStart(3,'0');
    const at=Utilities.formatDate(now,tz,'dd/MM/yyyy HH:mm');
    const row=[no,at,d.bikeId,d.bikeName,d.name,d.phone,d.line,d.pay,d.plan,d.amount,d.delivery,d.addr,d.date,d.time,d.note,'รอยืนยัน'].map((v,i)=>i<2?v:clean(v));
    const r=sh.getLastRow()+1;
    sh.getRange(r,1,1,HEAD.length).setNumberFormat('@').setValues([row]);
    return out({ok:true,no:no,at:at});
  }catch(err){return out({ok:false,error:String(err)})}
  finally{lock.releaseLock()}
}
