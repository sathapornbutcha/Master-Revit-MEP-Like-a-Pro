# 🎨 Dynamo Basics

Dynamo คือ Visual Programming Language ที่มาพร้อม Revit — เขียนโปรแกรมโดย **ลาก-วาง Node แทนการพิมพ์โค้ด**

## 🚀 เปิด Dynamo

```
Manage → Visual Programming → Dynamo
```

หรือคีย์ลัด: ไม่มี default (ตั้งเองได้ที่ <kbd>K</kbd><kbd>S</kbd>)

## 🧩 องค์ประกอบของ Dynamo

### 1) Node

แต่ละ block สี่เหลี่ยมที่ทำงานอย่างใดอย่างหนึ่ง

```
┌──────────────────────┐
│  Element.Name        │
├──────────────────────┤
│  element  ●          │
│                  ●   │  ← output
└──────────────────────┘
```

### 2) Wire (สาย)

ลากจาก output ของ Node หนึ่ง ไปยัง input ของอีก Node

### 3) Watch

```
Core → View → Watch
```

แสดงค่าที่ออกมาจาก Node — ดีบักได้ทันที

## 🔍 ประเภท Node ที่ใช้บ่อย

| Category | Node ตัวอย่าง | ใช้สำหรับ |
|---|---|---|
| **Input** | Number, String, Boolean | ป้อนค่า |
| **Lists** | List.Create, List.Map | จัดการ list |
| **Math** | +, -, ×, ÷ | คำนวณ |
| **Geometry** | Point.ByCoordinates, Line.ByStartPointEndPoint | สร้างรูปทรง |
| **Revit** | Element.ByQuery, All Elements of Category | เข้าถึง Revit |

## 📋 ตัวอย่าง Graph: นับจำนวนผนัง

```
[Categories ▾]  Walls
       │
       ▼
[All Elements of Category]
       │
       ▼
[List.Count]
       │
       ▼
[Watch] → 142
```

### ขั้นตอน

1. ลาก **Categories** → เลือก "Walls"
2. ลาก **All Elements of Category** → ต่อจาก Categories
3. ลาก **List.Count** → ต่อจาก All Elements
4. ลาก **Watch** → ต่อจาก Count
5. กด **Run** → ดูตัวเลขใน Watch

## 🎯 ตัวอย่าง Graph: เปลี่ยนชื่อทุก View

```
[All Elements of Category]
       Views ─────────────┐
                          ▼
                    [Element.Name]    [String "PLAN_"]
                          │                   │
                          └───┬───────────────┘
                              ▼
                       [String.Concat]
                              │
                              ▼
[Selected Elements]──────[Element.SetName]
```

## ⚙️ Run Modes

| Mode | ทำงานเมื่อไหร่ |
|---|---|
| **Automatic** | Run ทันทีเมื่อแก้ Graph (ระวัง! ทำลายโปรเจกต์ได้) |
| **Manual** | Run เมื่อกดปุ่ม **Run** เท่านั้น |
| **Periodic** | Run ทุก X วินาที |

!!! danger "เปิด Manual Mode เสมอสำหรับ Graph ที่แก้ Revit"
    Automatic Mode อันตราย — แค่ลาก node ใหม่ก็อาจสร้าง Element 1000 ชิ้นใน Revit ได้

## 📦 Custom Nodes & Packages

```
Packages → Search for a Package
```

Package ยอดนิยม:

| Package | ใช้สำหรับ |
|---|---|
| **Clockwork** | Utilities ทั่วไป (ใหญ่ที่สุด) |
| **archi-lab.net** | งานสถาปัตย์ |
| **Bumblebee** | Excel integration |
| **Rhythm** | View management, sheets |
| **Crumple** | Room utilities |
| **MEPover** | MEP utilities |
| **Genius Loci** | Site & Topography |

ติดตั้ง: **Packages → Search → กดลูกศรลง**

## 💾 บันทึก Graph

- **.dyn** — Dynamo Graph (default)
- **.dyf** — Custom Node (ใช้เป็น node ใน graph อื่น)

วางไฟล์ใน:

```
%APPDATA%\Dynamo\Dynamo Revit\2.x\definitions\
```

→ Custom Node จะปรากฏใน Library ของทุก Graph

## 🆘 Debugging Tips

| ปัญหา | วิธีแก้ |
|---|---|
| Node สีแดง (Error) | Hover ดู error message ที่มุม node |
| Wire ขาด (สีเทา) | input type ไม่ตรงกับ output |
| Run แล้วไม่มีอะไรเกิดขึ้น | ตรวจสอบ Run Mode = Manual แล้วกด Run |
| Graph ช้ามาก | ใช้ **List@Level** แทน loop ปกติ |
