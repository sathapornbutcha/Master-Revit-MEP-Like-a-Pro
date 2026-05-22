# 🏛️ Architectural Commands

คำสั่งหลักสำหรับงานสถาปัตยกรรม จาก Ribbon Tab **Architecture**

## 🧱 Build Panel — งานก่อสร้างพื้นฐาน

### Wall — ผนัง

```
Architecture → Wall (WA)
```

| ประเภท | ใช้สำหรับ |
|---|---|
| **Wall: Architectural** | ผนังตกแต่ง/แบ่งห้องทั่วไป |
| **Wall: Structural** | ผนังรับน้ำหนัก (Shear Wall) |
| **Wall by Face** | สร้างจากผิว Mass |
| **Wall Sweep** | บัวผนัง |
| **Wall Reveal** | ร่องเซาะลึก |

!!! tip "Location Line"
    เลือก **Location Line** (Wall Centerline / Core Centerline / Finish Face: Exterior/Interior)
    ก่อนวาดผนัง — เปลี่ยนภายหลังจะกระทบ host ของประตู/หน้าต่าง

### Door / Window — ประตูและหน้าต่าง

| คำสั่ง | คีย์ลัด | หมายเหตุ |
|---|---|---|
| Door | <kbd>D</kbd><kbd>R</kbd> | ต้องมีผนัง host ก่อน |
| Window | <kbd>W</kbd><kbd>N</kbd> | ต้องมีผนัง host ก่อน |

กด <kbd>Space</kbd> ก่อนคลิกวาง เพื่อพลิกทิศการเปิด

### Column — เสา

| คำสั่ง | คีย์ลัด | ใช้สำหรับ |
|---|---|---|
| Column: Architectural | <kbd>C</kbd><kbd>L</kbd> | เสาตกแต่ง (รวมเข้ากับผนังได้) |
| Column: Structural | <kbd>C</kbd><kbd>L</kbd> | เสารับน้ำหนัก (วิเคราะห์โครงสร้างได้) |

### Floor — พื้น

| ประเภท | ใช้สำหรับ |
|---|---|
| Floor: Architectural | พื้นทั่วไป |
| Floor: Structural | พื้นรับน้ำหนัก |
| Floor by Face | สร้างจากผิว Mass |
| Slab Edge | บัวขอบพื้น/กันตก |

### Roof — หลังคา

| ประเภท | ใช้สำหรับ |
|---|---|
| Roof by Footprint | วาดเส้นขอบในแปลน |
| Roof by Extrusion | วาดหน้าตัด แล้วยืด |
| Roof by Face | สร้างจากผิว Mass |
| Fascia | เชิงชาย |
| Gutter | รางน้ำฝน |
| Soffit | ฝ้าชายคา |

### Ceiling, Stair, Ramp

| คำสั่ง | คีย์ลัด | หมายเหตุ |
|---|---|---|
| Ceiling | — | Auto / Sketch |
| Stair by Component | — | บันไดสำเร็จรูป |
| Stair by Sketch | — | บันไดอิสระ |
| Ramp | — | ทางลาด |

## 🚪 Curtain Wall — ผนังเคอร์เทน

| คำสั่ง | ใช้สำหรับ |
|---|---|
| Curtain Wall | สร้างผนังกระจก |
| Curtain Grid | เส้นแบ่งช่องกระจก |
| Mullion | กรอบบาน |
| Curtain System | สร้างบนผิว Mass |

## 🪟 Room & Area

| คำสั่ง | คีย์ลัด | ใช้สำหรับ |
|---|---|---|
| Room | <kbd>R</kbd><kbd>M</kbd> | กำหนดขอบเขต/พื้นที่ห้อง |
| Tag Room | <kbd>R</kbd><kbd>T</kbd> | ใส่ป้ายชื่อห้อง |
| Room Separator | — | แบ่งห้องโดยไม่มีผนัง |
| Area | — | พื้นที่รวม (Gross/Rentable) |

!!! tip "Compute Room Volumes"
    เปิด `Manage → Area and Volume Computations → Areas and Volumes` เพื่อให้ Revit คำนวณ **ปริมาตรห้อง** — จำเป็นสำหรับงาน MEP (Heating/Cooling Load)

## 🧩 Component & Model

| คำสั่ง | คีย์ลัด | ใช้สำหรับ |
|---|---|---|
| Place a Component | <kbd>C</kbd><kbd>M</kbd> | วาง Family ทั่วไป |
| Model In-Place | — | สร้างชิ้นเฉพาะที่ |
| Model Line | <kbd>L</kbd><kbd>I</kbd> | เส้น 3D |
| Model Text | — | ตัวอักษร 3D |
| Reference Plane | <kbd>R</kbd><kbd>P</kbd> | ระนาบอ้างอิง |

## 📐 Datum

| คำสั่ง | คีย์ลัด |
|---|---|
| Level | <kbd>L</kbd><kbd>L</kbd> |
| Grid | <kbd>G</kbd><kbd>R</kbd> |
