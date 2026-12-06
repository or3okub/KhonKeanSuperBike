หน้า: index / bike / detail / reserved / service / booking / contact (เกี่ยวกับเรา+ติดต่อเรา) / review (รีวิวลูกค้า) .html (HTML+CSS อยู่ในไฟล์เดียวกัน แก้ในแท็ก <style>)
พื้นหลัง: images/bg.jpg · header/footer: สร้างจาก js/common.js + CSS ท้าย <style> ของแต่ละหน้า
JS: js/data.js (ข้อมูลรถ) · common.js · bike/detail/forms.js · config.js (ลิงก์ Sheet — ดู config.example.js)
หน้าจอง: booking.html?id=<รหัสรถ>  โค้ดทั้งหมดอยู่ท้ายไฟล์ แบ่งเป็น 5 ขั้นตอนมีคอมเมนต์กำกับ
รูป: images/  ·  ตั้งค่า Google Sheet: apps-script/README.txt
เพิ่มรูปรีวิว: ใส่รูปใน images/ แล้วเพิ่มบรรทัด <img src="images/ชื่อรูป.jpg"> ใน review.html
