# ⚠️ Warnings & Errors

การจัดการ Warnings เพื่อรักษาสุขภาพของโมเดล

## 📋 Review Warnings

```
Manage → Inquiry → Review Warnings
```

แสดงรายการ warnings ทั้งหมดพร้อม:

- **Show Element** — ไปดูในมุมมอง
- **Delete Checked** — ลบ warning ที่ติ๊ก (ทีละกลุ่ม)
- **Export** — ส่งออก HTML รายงาน

## 🔴 Warnings ที่ต้องแก้ทันที

### 1) Duplicate Mark Values

```
Highlighted elements have duplicate "Mark" values
```

**สาเหตุ:** Door/Window 2 ชิ้นมี Mark เลขเดียวกัน
**แก้:** เลือกชิ้นใดชิ้นหนึ่ง → เปลี่ยน Mark ใน Properties

!!! tip "ใช้ Dynamo Auto-Renumber"
    ทำ Graph ที่ตั้ง Mark ตามตำแหน่ง X,Y อัตโนมัติ → ดู [Dynamo Workflows](../automation/dynamo-workflows.md)

### 2) Identical Instances in Same Place

```
There are identical instances in the same place
```

**สาเหตุ:** กด <kbd>Ctrl</kbd>+<kbd>V</kbd> ซ้ำ
**แก้:** ลบทับซ้อน — ใช้ pyRevit Wipe ช่วย

### 3) Rooms not Enclosed

```
Room is not in a properly enclosed region
```

**สาเหตุ:** ผนังขาด ห้องไหลออกข้างนอก
**แก้:**

1. เปิด `Architecture → Room → Show Boundary Lines`
2. หาช่องว่าง
3. เพิ่ม **Wall** หรือ **Room Separator**

### 4) Phasing Conflict

```
Element exists in a phase before it was created
```

**สาเหตุ:** element มี Phase Created หลัง Phase Demolished
**แก้:** เลือก element → ตั้ง Phase ให้ถูก

## 🟡 Warnings ที่ดูเรื่อยๆ

### Wall Slightly off Axis

```
Wall is slightly off axis and may cause inaccuracies
```

**สาเหตุ:** ผนังเอียง 0.001-0.5°
**แก้:**

- ถ้าเยอะ: เลือกผนัง → Rotate ให้ตรง
- ถ้าน้อย: ปล่อยได้ ไม่กระทบ

### Joined but Don't Intersect

```
Highlighted elements are joined but do not intersect
```

**แก้:** เลือก element → **Modify → Unjoin Geometry**

## 🟢 Warnings ที่ปล่อยได้

- Element is outside the view
- Floor isn't perfectly horizontal
- One element is slightly off another

ไม่ต้องเสียเวลาแก้ — ดูแค่ว่าจำนวนรวมไม่เกิน 100

## 📊 Threshold ของ Warning Count

| จำนวน Warnings | สุขภาพไฟล์ |
|---|---|
| < 100 | 🟢 ดีมาก |
| 100-500 | 🟡 ควรเริ่มแก้ |
| 500-1000 | 🟠 เสี่ยง |
| > 1000 | 🔴 ไฟล์ใกล้พัง |
| > 5000 | 💀 อาจเปิดไฟล์ไม่ได้ |

## 🚨 Error ที่ Crash Revit

### Critical Errors

| Error | สาเหตุ | วิธีแก้ |
|---|---|---|
| **Cannot Save** | สิทธิ์ folder, network ขาด | ตรวจสอบ permission |
| **Out of Memory** | RAM ไม่พอ | ปิด view, restart |
| **Internal Error** | bug ของ Revit | Report → Save → restart |
| **Corrupt Family** | family เสีย | reload family ใหม่ |
| **Cannot Convert** | type mismatch | revert ไฟล์เก่า |

### ถ้า Revit Crash

1. **อย่ารีบเปิดไฟล์เดิม** — รอ 1 นาที
2. เปิด **Task Manager** → kill Revit.exe ถ้ายังค้าง
3. หา **\.[username].journal\** file ดู error ล่าสุด
4. เปิดไฟล์ `.backup` ที่ Revit สำรองอัตโนมัติ

## 🛠️ Audit เมื่อเปิดไฟล์

```
File → Open → ☑ Audit
```

ทำเมื่อ:

- ไฟล์เริ่มมี behavior แปลกๆ
- หลังจาก Crash
- ก่อน upgrade Revit version

!!! warning "Audit ใช้เวลานาน"
    ไฟล์ใหญ่ 500 MB อาจใช้เวลา 30-60 นาที — ทำตอนพักเที่ยง
