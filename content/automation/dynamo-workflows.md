# 🔄 Dynamo Workflows ที่ใช้บ่อย

รวม Graph ที่ใช้จริงในงานประจำวัน — copy ไปใช้ได้เลย

## 1️⃣ Rename Views ตามชื่อ Level

**Use Case**: ตั้งชื่อ Plan View ของทุกชั้นให้ตรงกับชื่อ Level

```
[Categories: Views] → [All Elements of Category]
   │
   ▼
[List.Filter ByBoolMask]
   ├── mask: [Element.GetParameterValueByName "View Type" == "Floor Plan"]
   │
   ▼
[Element.GetParameterValueByName "Associated Level"]
   │
   ▼
[Element.Name]  → "L1 GROUND FLOOR"
   │
   ▼
[String "PLAN — "] ←[String.Concat]
   │
   ▼
[Element.SetName]
```

## 2️⃣ Export Schedules เป็น Excel

**Use Case**: ส่ง Door Schedule, Room Schedule ออก Excel ทีเดียวหลายแผ่น

**Package**: Bumblebee

```
[Schedules]
   │
   ▼
[Schedule.ToData]  → [List of rows]
   │
   ▼
[Excel.WriteToFile]
   ├── filePath: "C:\Schedules.xlsx"
   ├── sheetName: → [Schedule.Name]
   └── data: → [rows]
```

## 3️⃣ Auto-tag Door ทุกชั้น

```
[Categories: Doors] → [All Elements of Category]
   │
   ▼
[Element.Location]
   │
   ▼
[FamilyInstance.ByPoint]
   ├── familyType: [Door Tag Family Types]
   ├── location: → location
   └── view: → [Active View]
```

!!! tip "ทำงานในทุกมุมมอง"
    Loop ผ่าน **Floor Plans ทุก level**:

    1. `Views.FloorPlans`
    2. ใช้ **List@Level**
    3. `SetActiveView` ก่อน tag

## 4️⃣ สร้าง Sheet จาก Excel List

**Excel Input:**

| Sheet Number | Sheet Name | View to Place |
|---|---|---|
| A-101 | Ground Floor Plan | Plan: Level 1 |
| A-102 | Second Floor Plan | Plan: Level 2 |
| A-201 | Building Section | Section A |

**Dynamo Graph:**

```
[Excel.ReadFromFile]
   │
   ▼
[List.Transpose]
   │
   ├──→ [Sheet Numbers]
   ├──→ [Sheet Names]
   └──→ [View Names]
       │
       ▼
[TitleBlock.Default] → [Sheet.ByNameNumberTitleBlockAndViews]
       │
       ▼
[Watch] → 50 sheets created!
```

## 5️⃣ Renumber Rooms ตามทิศทาง

**Use Case**: ตั้งเลขห้องใหม่จากซ้ายไปขวา, ล่างขึ้นบน

```
[Categories: Rooms]
   │
   ▼
[Room.Location] → [Point]
   │
   ├── X (sort first)
   ├── Y (sort second)
   │
   ▼
[List.SortByKey]
   │
   ▼
[Element.SetParameterByName "Number"]
   ├── name: "Number"
   └── value: → [Range 101..200]
```

## 6️⃣ Copy Levels & Grids ข้ามไฟล์

**Use Case**: Setup ไฟล์ MEP/Structure ให้มี level + grid เหมือนไฟล์ Architecture

```
[FilePath: "C:\arch.rvt"]
   │
   ▼
[Document.LinkedDocuments]
   │
   ▼
[All Elements of Category: Levels]  ←  [from Architecture]
[All Elements of Category: Grids]
   │
   ▼
[Element.Copy ToView]  → ไปยัง current document
```

## 7️⃣ ลบ Unused Family Types

```
[All Family Types]
   │
   ▼
[FamilyType.GetInstances]  → empty list?
   │
   ▼
[List.Filter]: count == 0
   │
   ▼
[Element.Delete]
```

!!! warning
    Test ใน Detached Model ก่อน! การลบใน production model เป็นเรื่องอันตราย

## 8️⃣ Place Sprinklers in Grid Pattern

**Use Case**: วาง sprinkler ตาราง 3.0 × 3.0 m ทั่วพื้นที่ห้อง

```
[Room]
   │
   ▼
[Room.Boundary] → [Curve Loop]
   │
   ▼
[Bounding Box]
   │
   ▼
[Sequence: X every 3m] × [Sequence: Y every 3m]
   │
   ▼
[Point.ByCoordinates]
   │
   ▼
[FamilyInstance.ByPoint]
   └── family: "Sprinkler Pendant 1/2 inch"
```

## 9️⃣ Color Pipes by System Type

```
[Categories: Pipes] → [All Elements]
   │
   ▼
[Element.GetParameterValueByName "System Type"]
   │
   ▼
[Dictionary]
   ├── "Domestic Cold Water" → Color(0, 150, 255)
   ├── "Domestic Hot Water"  → Color(255, 50, 50)
   ├── "Sanitary"            → Color(120, 80, 40)
   └── "Vent"                → Color(100, 200, 100)
   │
   ▼
[Element.OverrideColorInView]
```

## 🔟 Sheet Index Auto-Generator

**Use Case**: สร้าง drawing list อัตโนมัติ — ใช้เป็น cover sheet

```
[Sheets] → [All Sheets]
   │
   ▼
[Sort by Sheet Number]
   │
   ▼
[Sheet.Number + Sheet.Name]
   │
   ▼
[Excel.WriteToFile] / [Text in Drafting View]
```

---

!!! success "Best Practice"
    - บันทึก graph ที่ใช้บ่อยเป็น **Custom Package** ของบริษัท
    - ใช้ **Group Node** + comment ภาษาไทย เพื่อให้คนใหม่อ่านได้
    - ทดสอบใน Detached Model เสมอก่อน production
    - Lock node positions เมื่อทำงานเสร็จ
