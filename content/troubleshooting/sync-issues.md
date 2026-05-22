# 🔄 Sync & Workshare ขัดข้อง

ปัญหา Sync with Central คือฝันร้ายของทีม BIM — รวมวิธีแก้ที่นี่

## ⚠️ Error: Cannot Synchronize

### สาเหตุที่พบบ่อย

| Error | สาเหตุ | วิธีแก้ |
|---|---|---|
| **Conflict with another user** | คนอื่น sync พร้อมกัน | รอ 30 วินาที ลองใหม่ |
| **Workset borrowed** | คุณยืม workset ของคนอื่น | Relinquish + คุยกัน |
| **Network drive disconnected** | network ขาด | check connection |
| **File is read-only** | Central permission | ตรวจ folder permission |
| **Out of disk space** | network drive เต็ม | clear backup เก่า |
| **Revit version mismatch** | คนละ build | upgrade ทั้งหมด |

## 🤝 Borrowing & Relinquishing

### Borrowing ทำงานยังไง

เมื่อคุณแก้ element ที่ workset ของคนอื่น:

1. Revit ขออนุญาตอัตโนมัติ
2. ถ้าคนอื่นยังไม่ได้แตะ → คุณ borrow ได้ทันที
3. ถ้าคนอื่นแตะอยู่ → **ส่ง Editing Request**

### Editing Requests

```
Collaborate → Editing Requests (ER)
```

หน้านี้แสดง:

- **My Pending Requests** — request ที่คุณส่งไป
- **Others' Pending Requests** — request ที่คนอื่นส่งมา

| Action | คำอธิบาย |
|---|---|
| **Grant** | อนุญาตให้คนอื่นแก้ |
| **Deny / Retract** | ปฏิเสธ / ยกเลิก |

### Relinquish

```
Collaborate → Synchronize → Relinquish All Mine
```

ปล่อย element ทั้งหมดที่คุณ borrow ไว้ — ทำก่อน Sync ทุกครั้ง

## 🚦 Sync Strategy ที่ดี

### Synchronize and Modify Settings

```
Collaborate → Synchronize → Synchronize and Modify Settings
```

ตั้งค่า:

- [x] **Save Local before sync**
- [x] **Save Local after sync**
- [x] **Compact Central** (ถ้าเป็นคนสุดท้ายที่ sync วันนั้น)
- [x] **Relinquish Worksets** (ติ๊กทุกอย่าง)
- [ ] Reload Latest — ติ๊กออก (จะทำตอน save ก่อน sync แล้ว)

### Sync Order

```mermaid
sequenceDiagram
    Local->>Local: Save Local
    Local->>Central: Reload Latest (pull)
    Local->>Local: ตรวจ Conflict
    Local->>Central: Push changes
    Central->>Local: Refresh
    Local->>Local: Save Local (after)
```

## 🐌 Sync ช้ามาก

### ตรวจสอบ

1. **Network speed** — ping central drive: ควร < 5ms
2. **Workset count** — ถ้าเกิน 20 worksets อาจช้า
3. **File size** — ถ้า Central > 500 MB sync จะช้า
4. **Antivirus** — exclude `*.rvt` ใน real-time scan

### แก้ไข

- **ปิด workset ที่ไม่ใช้** ก่อน sync
- **Compact Central** เดือนละครั้ง
- **Purge Unused** ใน Central
- เปลี่ยน network จาก WiFi → LAN

## 💔 Sync Failed — File Pending Operation

```
The central file has a pending sync operation.
Cannot continue.
```

**สาเหตุ:** มีคน sync ค้างไว้ (Revit crash ระหว่าง sync)

**วิธีแก้:**

1. หาคนที่ Crash → ให้เปิด Revit ใหม่ → จะมี dialog **"Recover"**
2. ถ้าหาไม่เจอ:
   ```
   File → Open → ☑ Detach from Central
   → Save As → ☑ Make Central
   ```
   = สร้าง Central ใหม่จากของเดิม

## 🏚️ Local File เสีย

อาการ:

- Sync แล้วได้ error ตลอด
- Crash ทันทีที่เปิด

**แก้:**

1. ปิดไฟล์
2. ไปที่ folder ของ Local file
3. **ลบ Local file ทิ้ง**
4. เปิด Central ใหม่ → **Create New Local**

!!! warning "ตรวจก่อนลบ"
    มั่นใจว่า **Sync ของคุณขึ้น Central แล้ว** ก่อนลบ Local

## 🎭 Worksharing Display Modes

```
View Control Bar → Worksharing Display
```

| Mode | แสดงอะไร |
|---|---|
| **Checkout Status** | สีเขียว = คุณ borrow, สีฟ้า = คนอื่น |
| **Owners** | สีแยกตาม user |
| **Model Updates** | สีแสดงสิ่งที่ sync เข้ามาใหม่ |
| **Worksets** | สีแยกตาม workset |

ใช้ดูว่า:

- ทำไม element แก้ไม่ได้ (ถ้าเห็นสีฟ้า = คนอื่นถือ)
- ใครทำงานบนส่วนไหน

## 📞 ก่อนโทรหา IT

เก็บข้อมูลก่อน:

- [ ] ชื่อ Central file + path
- [ ] เวลาที่ error เกิด
- [ ] Screenshot ของ error message
- [ ] ตอนนั้นทำอะไรอยู่
- [ ] **Journal file** (`%LOCALAPPDATA%\Autodesk\Revit\Autodesk Revit <ver>\Journals\`)

→ ช่วย support วิเคราะห์ได้ตรงจุด
