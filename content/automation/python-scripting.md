# 🐍 Python Scripting ใน Dynamo

เมื่อ Visual Node เริ่มไม่พอ ใช้ **Python Script Node** เพิ่มพลังให้ Graph

## 📦 Python Script Node

```
Core → Scripting → Python Script
```

หรือกด <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd>

## 🧰 Boilerplate Template

```python
# Imports
import clr
clr.AddReference('RevitAPI')
clr.AddReference('RevitServices')

from Autodesk.Revit.DB import *
from RevitServices.Persistence import DocumentManager
from RevitServices.Transactions import TransactionManager

# Get current Revit Document
doc = DocumentManager.Instance.CurrentDBDocument

# Inputs
elements = IN[0]      # List from previous node
threshold = IN[1]     # Number input
mode = IN[2]          # String input

# Make sure input is a list
if not isinstance(elements, list):
    elements = [elements]

# UnwrapElement (Dynamo wraps Revit elements)
elements = [UnwrapElement(e) for e in elements]

# ----- TRANSACTION (when modifying Revit) -----
TransactionManager.Instance.EnsureInTransaction(doc)

results = []
for elem in elements:
    # do something
    try:
        param = elem.LookupParameter("Comments")
        if param:
            param.Set("Processed by Dynamo")
            results.append(elem.Id.IntegerValue)
    except Exception as ex:
        results.append(str(ex))

TransactionManager.Instance.TransactionTaskDone()
# -----------------------------------------------

# Output
OUT = results
```

## 🔑 หลักการสำคัญ

### 1) ทุกการแก้ไข Revit ต้องอยู่ใน Transaction

```python
TransactionManager.Instance.EnsureInTransaction(doc)
# ... แก้ไข Element ที่นี่ ...
TransactionManager.Instance.TransactionTaskDone()
```

ไม่ทำ → จะได้ error: `Attempted to modify model outside of transaction`

### 2) UnwrapElement / Wrapper

| สถานการณ์ | ใช้ |
|---|---|
| รับ element จาก Dynamo (wrapped) | `UnwrapElement(e)` |
| ส่ง element กลับให้ Dynamo | `elem.ToDSType(False)` |

### 3) FilteredElementCollector

ดึง element จาก document:

```python
# All walls
walls = FilteredElementCollector(doc)\
    .OfCategory(BuiltInCategory.OST_Walls)\
    .WhereElementIsNotElementType()\
    .ToElements()

# Specific family
collector = FilteredElementCollector(doc)\
    .OfClass(FamilyInstance)\
    .OfCategory(BuiltInCategory.OST_Doors)
```

## 🎯 ตัวอย่างใช้งานจริง

### ตัวอย่าง 1: นับจำนวนผนังต่อชั้น

```python
import clr
clr.AddReference('RevitAPI')
clr.AddReference('RevitServices')
from Autodesk.Revit.DB import *
from RevitServices.Persistence import DocumentManager

doc = DocumentManager.Instance.CurrentDBDocument

walls = FilteredElementCollector(doc)\
    .OfCategory(BuiltInCategory.OST_Walls)\
    .WhereElementIsNotElementType()\
    .ToElements()

count_by_level = {}
for wall in walls:
    level_id = wall.LevelId
    level = doc.GetElement(level_id)
    name = level.Name if level else "Unassigned"
    count_by_level[name] = count_by_level.get(name, 0) + 1

OUT = count_by_level
```

### ตัวอย่าง 2: เปลี่ยน Type ของ door ที่ Width < 800mm

```python
import clr
clr.AddReference('RevitAPI')
clr.AddReference('RevitServices')
from Autodesk.Revit.DB import *
from RevitServices.Persistence import DocumentManager
from RevitServices.Transactions import TransactionManager

doc = DocumentManager.Instance.CurrentDBDocument

new_type_id = ElementId(IN[0])  # input: new door type ElementId

doors = FilteredElementCollector(doc)\
    .OfCategory(BuiltInCategory.OST_Doors)\
    .WhereElementIsNotElementType()\
    .ToElements()

TransactionManager.Instance.EnsureInTransaction(doc)

changed = []
for door in doors:
    width_param = door.Symbol.LookupParameter("Width")
    if width_param and width_param.AsDouble() < 800/304.8:  # mm → ft
        door.ChangeTypeId(new_type_id)
        changed.append(door.Id.IntegerValue)

TransactionManager.Instance.TransactionTaskDone()

OUT = changed
```

### ตัวอย่าง 3: Export Room ID + Name ลง CSV

```python
import clr
clr.AddReference('RevitAPI')
clr.AddReference('RevitServices')
from Autodesk.Revit.DB import *
from RevitServices.Persistence import DocumentManager
import csv

doc = DocumentManager.Instance.CurrentDBDocument
path = IN[0]  # e.g. "C:\\rooms.csv"

rooms = FilteredElementCollector(doc)\
    .OfCategory(BuiltInCategory.OST_Rooms)\
    .WhereElementIsNotElementType()\
    .ToElements()

with open(path, 'w', newline='', encoding='utf-8-sig') as f:
    writer = csv.writer(f)
    writer.writerow(['Number', 'Name', 'Level', 'Area (m²)'])
    for r in rooms:
        if r.Area > 0:
            writer.writerow([
                r.Number,
                r.LookupParameter("Name").AsString(),
                doc.GetElement(r.LevelId).Name,
                round(r.Area * 0.0929, 2)
            ])

OUT = "Exported {} rooms".format(len(rooms))
```

## 📐 หน่วยใน Revit API

!!! warning "Revit ใช้หน่วยภายในเป็น Feet เสมอ!"
    - **Length** เก็บเป็น feet
    - **Area** เก็บเป็น ft²
    - **Volume** เก็บเป็น ft³
    - **Angle** เก็บเป็น radians

    การแปลง:

    ```python
    # mm → ft
    mm * 0.00328084
    # ft → mm
    ft * 304.8
    # m² → ft²
    m2 * 10.7639
    ```

    **Revit 2021+** มี API ใหม่: `UnitUtils.ConvertFromInternalUnits()`

## 🔄 IN[] / OUT

```python
# Inputs
my_list   = IN[0]
my_number = IN[1]
my_text   = IN[2]

# Output (single value)
OUT = "Hello"

# Output (multiple — use list)
OUT = [list1, list2, list3]
```

→ ลาก wire จาก output port → จะแยกเป็น 3 ports อัตโนมัติ

## 📚 อ้างอิง Revit API

- **Revit API Docs**: [https://www.revitapidocs.com/](https://www.revitapidocs.com/)
- **The Building Coder**: [https://thebuildingcoder.typepad.com/](https://thebuildingcoder.typepad.com/)
- **Jeremy Tammik's Blog**

## ✅ Tips

!!! tip "ทำความรู้จัก Revit API ทีละน้อย"
    1. เริ่มด้วยการ **อ่าน** parameter ก่อนเขียน
    2. ทดสอบบน **Detached Model** เสมอ
    3. ใช้ **try-except** ครอบรอบ loop เผื่อ element แปลก
    4. `print(elem.GetType())` เพื่อรู้ว่ากำลังทำงานกับ class อะไร
    5. `dir(elem)` แสดง method ที่ใช้ได้
