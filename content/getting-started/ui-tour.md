# ทำความรู้จัก UI ของ Revit

## 🖥️ ส่วนประกอบหลักของหน้าจอ

```
┌─────────────────────────────────────────────────────────┐
│ File Tab │  Quick Access Toolbar  │  InfoCenter         │
├─────────────────────────────────────────────────────────┤
│ Ribbon (Architecture / Structure / Systems / ...)       │
├──────────────┬──────────────────────────┬───────────────┤
│              │                          │               │
│   Project    │                          │  Properties   │
│   Browser    │     Drawing Area         │   Palette     │
│              │                          │               │
│              │                          │               │
├──────────────┴──────────────────────────┴───────────────┤
│ View Control Bar │ Status Bar                           │
└─────────────────────────────────────────────────────────┘
```

## 🎀 Ribbon — แถบคำสั่งหลัก

Ribbon แบ่งออกเป็น **Tabs** และแต่ละ Tab แบ่งเป็น **Panels**:

| Tab | ใช้สำหรับ |
|---|---|
| **Architecture** | ผนัง, ประตู, หน้าต่าง, พื้น, หลังคา, ห้อง |
| **Structure** | คาน, เสา, ฐานราก, เหล็กเสริม |
| **Steel** | งานเหล็กรายละเอียดสูง |
| **Systems** | MEP ทั้งหมด (HVAC, Electrical, Plumbing) |
| **Insert** | นำเข้า/Link CAD, Revit, IFC, PDF |
| **Annotate** | มิติ, ข้อความ, แท็ก, สัญลักษณ์ |
| **Analyze** | วิเคราะห์โครงสร้าง, ภาระไฟฟ้า, energy |
| **Massing & Site** | Conceptual Mass, Topography |
| **Collaborate** | Worksets, Sync, Copy/Monitor |
| **View** | สร้างมุมมอง, sheets, schedules |
| **Manage** | ตั้งค่าโปรเจกต์, Materials, พารามิเตอร์ |
| **Modify** | คำสั่งแก้ไขทั่วไป (Move, Copy, Trim) |

!!! tip "ย่อ/ขยาย Ribbon"
    คลิกลูกศรเล็กๆ ข้างชื่อ Tab สุดท้าย หรือกด <kbd>Ctrl</kbd>+<kbd>F1</kbd> เพื่อสลับโหมด

## 📂 Project Browser

ที่อยู่ของทุก **มุมมอง (Views)** ในโปรเจกต์:

- **Views** — Plans, Elevations, Sections, 3D, Schedules
- **Legends** — สัญลักษณ์อ้างอิง
- **Sheets** — กระดาษพิมพ์แบบ
- **Families** — Family ที่โหลดเข้ามาในโปรเจกต์
- **Groups** — กลุ่มวัตถุที่จัดไว้
- **Revit Links** — ไฟล์ที่ link เข้ามา

กด <kbd>Ctrl</kbd>+<kbd>2</kbd> เพื่อเปิด/ปิด Project Browser

## ⚙️ Properties Palette

แสดง parameter ของวัตถุที่เลือกอยู่ — แก้ไขค่าได้ทันที

- กด <kbd>P</kbd><kbd>P</kbd> เพื่อเปิด/ปิด
- กด <kbd>Ctrl</kbd>+<kbd>1</kbd> ก็ได้

## 🎚️ View Control Bar (แถบล่าง)

| ไอคอน | คำสั่ง | คีย์ลัด |
|---|---|---|
| 📏 | Scale | — |
| 🔍 | Detail Level (Coarse/Medium/Fine) | — |
| 🎨 | Visual Style | — |
| ☀️ | Sun Path | <kbd>S</kbd><kbd>U</kbd> |
| 🌑 | Shadows | — |
| 🖼️ | Render | <kbd>R</kbd><kbd>R</kbd> |
| 👁️‍🗨️ | Show/Hide Crop | — |
| 💡 | Reveal Hidden Elements | <kbd>R</kbd><kbd>H</kbd> |
| ⊕ | Temporary Hide/Isolate | <kbd>H</kbd><kbd>H</kbd>, <kbd>H</kbd><kbd>I</kbd> |
