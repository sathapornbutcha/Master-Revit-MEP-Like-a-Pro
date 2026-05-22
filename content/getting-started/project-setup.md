# การตั้งค่าโปรเจกต์เริ่มต้น

แนวทางการ setup โปรเจกต์ Revit ใหม่ให้พร้อมทำงานเป็นทีม

## 1️⃣ เลือก Template ที่เหมาะสม

| Template | เหมาะกับ |
|---|---|
| **Architectural Template** | งานอาคารทั่วไป |
| **Structural Template** | งานโครงสร้างเป็นหลัก |
| **Mechanical Template** | งานปรับอากาศ/ระบายอากาศ |
| **Electrical Template** | งานไฟฟ้า |
| **Plumbing Template** | งานสุขาภิบาล/ดับเพลิง |
| **Construction Template** | จัดเฟส งานก่อสร้าง |

!!! warning "อย่าใช้ default template ของ Revit ตรงๆ"
    ทำ **Office Template** ที่มี:

    - Title Block และมาตรฐานของบริษัท
    - View Templates ครบทุก discipline
    - Object Styles, Line Patterns
    - Shared Parameters
    - Family Library ที่ผ่านการ approve แล้ว

## 2️⃣ Project Information

```
Manage → Project Information
```

กรอกข้อมูล:

- **Project Name** — ชื่อโครงการ
- **Project Number** — เลขที่โครงการ
- **Client Name** — ชื่อเจ้าของโครงการ
- **Project Address** — ที่อยู่
- **Project Status** — สถานะ (Design Development / Construction / ...)

## 3️⃣ Project Units

```
Manage → Project Units (UN)
```

| หน่วย | แนะนำ |
|---|---|
| Length | **mm** (Millimeter) |
| Area | m² |
| Volume | m³ |
| Angle | degree |
| Slope | 1:x ratio |

## 4️⃣ Levels (ระดับชั้น)

```
Architecture → Datum → Level (LL)
```

!!! tip "ตั้งชื่อ Level อย่างเป็นระบบ"
    - `L1 GROUND FLOOR` (+0.000)
    - `L2 SECOND FLOOR` (+3.500)
    - `L3 THIRD FLOOR` (+7.000)
    - `ROOF` (+24.500)

    ใช้ตัวเลขนำหน้าเพื่อให้เรียงลำดับใน Project Browser ถูกต้อง

## 5️⃣ Grids (เส้นกริด)

```
Architecture → Datum → Grid (GR)
```

- แนวตั้ง: ตัวเลข 1, 2, 3, ...
- แนวนอน: ตัวอักษร A, B, C, ...
- ระยะ Grid ทั่วไป: 6-9 m

## 6️⃣ เปิด Worksets

```
Collaborate → Worksets → Enable Worksharing
```

แบ่ง Workset อย่างน้อย:

- `Shared Levels and Grids` (default)
- `Workset1` → เปลี่ยนชื่อเป็น `Architecture`
- `Structure`
- `MEP-Mechanical`
- `MEP-Electrical`
- `MEP-Plumbing`
- `Linked Files`

→ [อ่านเพิ่มเติมเกี่ยวกับ Worksets](worksets.md)

## 7️⃣ บันทึกเป็น Central File

```
File → Save As → Project → Options → Make this a Central Model
```

วางไฟล์ใน **shared network drive** ที่ทีมเข้าถึงได้ทุกคน
