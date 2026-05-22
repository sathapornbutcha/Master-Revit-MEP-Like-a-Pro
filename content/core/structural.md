# 🏗️ Structural Commands

คำสั่งสำหรับงานวิศวกรรมโครงสร้าง จาก Ribbon Tab **Structure**

## 🔩 Structure Panel

### Beam — คาน

```
Structure → Beam (BM)
```

วาดตามแนวเส้นตรงหรือเส้นโค้ง สามารถระบุ:

- **Structural Usage**: Girder / Joist / Horizontal Bracing / Other
- **Reference Level + Z Offset**: ตำแหน่งสูง/ต่ำจากชั้น
- **Cross-Section Rotation**: หมุนหน้าตัด

### Column — เสาโครงสร้าง

```
Structure → Column (CL)
```

| Option | คำอธิบาย |
|---|---|
| **Height/Depth** | กำหนดทิศทาง (ขึ้น/ลง) |
| **Move with Grids** | เสาเลื่อนตาม Grid อัตโนมัติ |
| **At Grids** | วางเสาทุกจุดตัด Grid |
| **At Columns** | สร้างเสาโครงสร้างทับ Architectural Column |

### Wall: Structural — ผนังโครงสร้าง

```
Structure → Wall (WA)
```

- ใช้สำหรับ Shear Wall, ผนัง Basement
- ตั้งค่า **Structural Material** + **Reinforcement Cover**

### Floor: Structural — พื้นโครงสร้าง

```
Structure → Floor: Structural (SB)
```

- มี **Span Direction Symbol** อัตโนมัติ
- แตกต่างจาก Architectural Floor ที่มีการคำนวณ Analytical Model

## 🪜 Brace, Truss, Beam System

| คำสั่ง | คีย์ลัด | ใช้สำหรับ |
|---|---|---|
| Brace | <kbd>B</kbd><kbd>R</kbd> | ค้ำยันทแยง |
| Truss | — | โครงถักสำเร็จรูป |
| Beam System | <kbd>B</kbd><kbd>S</kbd> | คานซอยกระจายตัวอัตโนมัติ |
| Connection | — | จุดต่อโครงสร้างเหล็ก |

## 🧱 Foundation — ฐานราก

| คำสั่ง | คีย์ลัด | ใช้สำหรับ |
|---|---|---|
| Isolated Foundation | — | ฐานรากแผ่ใต้เสา |
| Wall Foundation | <kbd>F</kbd><kbd>T</kbd> | ฐานรากกำแพง |
| Slab Foundation | — | แผ่นฐานราก/Raft |

## 🔗 Rebar — เหล็กเสริม

| คำสั่ง | ใช้สำหรับ |
|---|---|
| Rebar | เหล็กเส้นเสริมในคอนกรีต |
| Area Reinforcement | ตะแกรงเหล็กเต็มพื้นที่ |
| Path Reinforcement | เหล็กเสริมตามแนวขอบ |
| Fabric Sheet | แผ่นไวร์เมชสำเร็จรูป |
| Fabric Area | กำหนดบริเวณวางไวร์เมช |

!!! warning "Rebar Cover"
    ตั้งค่า **Rebar Cover** ที่ `Structure → Reinforcement → Rebar Cover Settings`
    ก่อนวาดเหล็กเสริม — หน่วยเริ่มต้นมักไม่ถูกต้องตามมาตรฐานไทย (ควรเป็น 25, 40, 50 mm)

## 🔧 Analytical Model

```
Analyze → Analytical Model
```

โมเดลเส้นแกนกลาง (Stick Model) ที่ Revit ใช้เชื่อมต่อกับโปรแกรมวิเคราะห์โครงสร้าง เช่น **Robot Structural Analysis** หรือ **ETABS**

ตรวจสอบให้แน่ใจว่า:

- [x] เสากับคานต่อกันที่ analytical node
- [x] ผนัง shear wall มี boundary condition
- [x] โหลด (Dead/Live/Wind) ใส่ครบถ้วน
