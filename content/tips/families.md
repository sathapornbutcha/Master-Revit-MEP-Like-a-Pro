# 👨‍👩‍👧 Family Best Practices

Family คือหัวใจของ Revit — Family ดีทำให้โปรเจกต์เร็ว, schedule ตรง, และดูแลง่าย

## 🏗️ ประเภทของ Family

| ประเภท | คำอธิบาย | ตัวอย่าง |
|---|---|---|
| **System Family** | สร้างไม่ได้ใหม่ แก้ไขใน Project | Wall, Floor, Roof, Pipe |
| **Loadable Family** | สร้างใน .rfa file โหลดเข้า Project | Door, Window, FCU |
| **In-Place Family** | สร้างเฉพาะใน Project นี้ | งานพิเศษเฉพาะที่ |

## 🎨 หลักการสร้าง Family ที่ดี

### 1) เริ่มจาก Template ที่ถูก

```
New → Family → เลือก .rft ที่ตรงกับงาน
```

| Template | ใช้สำหรับ |
|---|---|
| Metric Generic Model | ทั่วไป |
| Metric Door | ประตู (มี opening cut อัตโนมัติ) |
| Metric Window | หน้าต่าง |
| Metric Lighting Fixture | โคมไฟ (มี electrical connector) |
| Metric Mechanical Equipment | HVAC |

### 2) ใช้ Reference Plane เสมอ

อย่าผูก geometry กับ origin ของ family โดยตรง — ใช้ **Reference Plane + Parameter**

```
RP (Width) ────────┐
                   │
                   ▼
              Geometry  ← lock เข้า RP
                   ▲
                   │
RP (Depth) ────────┘
```

### 3) Parametric — ปรับขนาดได้

ทุก dimension สำคัญต้องเป็น **Parameter**:

| Parameter | Type |
|---|---|
| Width | Length |
| Height | Length |
| Depth | Length |
| Material | Material |
| Visible | Yes/No |
| Cost | Currency |

### 4) Shared Parameters

```
Manage → Shared Parameters
```

ใช้ **Shared Parameter** (ไม่ใช่ Family Parameter) เมื่อ:

- ต้องการให้ปรากฏใน **Schedule**
- ต้องการให้ **Tag** อ่านค่าได้
- ใช้ร่วมกัน **หลาย Family**

### 5) Symbolic Lines

วาดเส้น 2D ใน:

- **Plan View** สำหรับสัญลักษณ์แปลน
- **Elevation View** สำหรับด้านตัด

จะแสดงผลตามมุมมอง — ไม่กระทบ 3D geometry

## 🧪 การทดสอบ Family

### Test Project

สร้างไฟล์ test เปล่าๆ:

1. โหลด Family ใหม่
2. วางหลาย instance
3. ลองเปลี่ยน **Type** หลายค่า
4. ลองเปลี่ยน **Instance Parameter** ทุกตัว
5. ดูใน **Schedule** ว่าค่าตรง

### Family Editor → Family Types

```
Family Editor → Create → Family Types
```

ลอง:

- เปลี่ยนค่าทุก parameter
- ดู Flexing ใน preview window
- ค้นหา error ถ้า geometry ทะลุกัน

## 📦 Family Library Organization

### โครงสร้างที่แนะนำ

```
\\Network\BIM\Library\
├── _Office Standard\  (อย่าให้ใครแก้)
│   ├── Doors\
│   │   ├── DR-Single-Swing.rfa
│   │   └── DR-Double-Swing.rfa
│   ├── Windows\
│   └── ...
├── Project-Specific\  (โหลดเฉพาะโปรเจกต์)
│   └── ProjectA\
└── Vendor\  (จากผู้ผลิต)
    ├── Daikin\
    └── Schneider\
```

### Naming Convention

```
[Category]-[Type]-[Variant]-[Size].rfa

เช่น:
DR-Single-Swing-0900.rfa
WN-Sliding-2Pane-1800x1500.rfa
AT-Square-Diffuser-600x600.rfa
```

## 🚫 Family ที่ควรเลี่ยง

!!! danger "ห้ามใช้"
    - Family ที่มี **Void cut ในตำแหน่งคงที่** — ทำให้ขยับไม่ได้
    - Family ที่ใช้ **Generic Model** เป็นทุกอย่าง — ไม่มี connector
    - Family ที่ **import CAD** เข้ามาแล้วใช้เลย — ไฟล์ใหญ่และช้า
    - Family ที่มี **Nested Family > 3 layer** — ปรับ parameter ลำบาก

## 🔧 Family Optimization

### File Size

- Family เดียวควรเล็กกว่า **500 KB**
- Family ใหญ่ (เช่น Equipment) **<2 MB**

### Reduce LOD ที่ไม่จำเป็น

| Detail Level | ใช้ทำอะไร |
|---|---|
| Coarse | แสดงเฉพาะ Mass หรือ Symbol |
| Medium | แสดง shape หลัก |
| Fine | แสดงทุกรายละเอียด |

ตั้งใน Family Editor → `Visibility / Graphics Overrides`

### Subcategories

```
Family Editor → Manage → Object Styles → New
```

แบ่ง geometry เป็น subcategory เพื่อให้ user เปิด/ปิดได้:

ตัวอย่าง Door Family:

- `Door — Panel`
- `Door — Frame`
- `Door — Glass`
- `Door — Hardware`

## ✅ Family Audit Checklist

ก่อน release Family เข้า Library ตรวจ:

- [ ] ตั้งชื่อตาม convention
- [ ] มี **Type Catalog** (.txt) ถ้ามีหลาย type
- [ ] Reference Plane สำคัญทั้งหมด **Pin + IsReference**
- [ ] Visibility Subcategories ครบ
- [ ] Parameters เป็น **Shared Parameter** เมื่อต้องการ tag
- [ ] Tested ใน Project file
- [ ] Family Size < 2 MB
- [ ] ไม่มี **imported CAD**
- [ ] **Description / Manufacturer / Model** กรอกครบ
- [ ] รูป Preview ดี (มุมมอง 3D)
