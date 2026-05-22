# 🔌 pyRevit Add-in

pyRevit คือ Add-in ฟรีที่ดีที่สุดสำหรับ Revit — ใช้ Python เขียน custom command ได้ทันที โดยไม่ต้อง compile DLL

## 📥 ติดตั้ง

1. ดาวน์โหลดจาก [pyrevit.com](https://www.pyrevit.io/)
2. ติดตั้ง installer (.exe)
3. เปิด Revit → จะมี **pyRevit Tab** ใหม่ปรากฏ

ทดสอบ:

```
pyRevit → About → ดู version และ status
```

## 🎯 จุดเด่นของ pyRevit

| Feature | คำอธิบาย |
|---|---|
| **Hot Reload** | แก้ Python → ใช้ทันที ไม่ต้องปิด Revit |
| **No Compilation** | ไม่ต้อง Visual Studio |
| **Bundle System** | จัด script เป็น Tab/Panel/Button |
| **CLI Tools** | ใช้ command line ได้ |
| **Telemetry** | track การใช้งาน tool ทีม |
| **Open Source** | แก้/ปรับ code ได้ทุกบรรทัด |

## 🏗️ โครงสร้าง Extension

```
MyExtension.extension/
├── MyTab.tab/
│   ├── MyPanel.panel/
│   │   ├── MyButton.pushbutton/
│   │   │   ├── script.py
│   │   │   ├── icon.png
│   │   │   └── bundle.yaml
│   │   └── MyPulldown.pulldown/
│   │       ├── Tool1.pushbutton/
│   │       └── Tool2.pushbutton/
└── lib/
    └── helper.py  ← shared utilities
```

### bundle.yaml ตัวอย่าง

```yaml
title: เปลี่ยนชื่อมุมมอง
author: BIM Team
tooltip: เปลี่ยนชื่อ View ทุกชั้นให้ตรงกับ Level
min_revit_version: 2021
```

## 🧪 script.py ตัวอย่าง

```python
# -*- coding: utf-8 -*-
"""เปลี่ยนชื่อ View ตาม Level"""

from pyrevit import revit, DB
from pyrevit import forms
from pyrevit import script

doc = revit.doc
logger = script.get_logger()
output = script.get_output()

# UI prompt
prefix = forms.ask_for_string(
    default='PLAN — ',
    prompt='ป้อน Prefix สำหรับชื่อ View',
    title='Rename Views'
)
if not prefix:
    script.exit()

# Get all floor plans
views = DB.FilteredElementCollector(doc)\
    .OfClass(DB.View)\
    .ToElements()

plans = [v for v in views if v.ViewType == DB.ViewType.FloorPlan and not v.IsTemplate]

# Transaction
with revit.Transaction('Rename Plans'):
    renamed = 0
    for v in plans:
        level = doc.GetElement(v.GenLevel.Id)
        new_name = prefix + level.Name
        try:
            v.Name = new_name
            renamed += 1
        except Exception as e:
            logger.warning('ไม่สามารถเปลี่ยนชื่อ {}: {}'.format(v.Name, e))

forms.alert('เปลี่ยนชื่อ {} มุมมอง เรียบร้อย'.format(renamed))
```

## 💼 Built-in Tools ที่ใช้บ่อย

### pyRevit Tab → Tools Panel

| Tool | ใช้สำหรับ |
|---|---|
| **Wipe** | ลบ Element ที่ไม่ได้ใช้ในไฟล์ |
| **Match** | จับคู่ properties ระหว่าง elements |
| **Find/Replace** | ค้นหาแทนที่ text ในทุก View |
| **Workset Selector** | switch active workset เร็ว |

### Selection Panel

| Tool | ใช้สำหรับ |
|---|---|
| **Pick** | เลือก element แบบกำหนด filter |
| **Save Selection** | บันทึก selection ไว้ใช้ซ้ำ |
| **Memo** | ใส่หมายเหตุบน element |

### Modify Panel

| Tool | ใช้สำหรับ |
|---|---|
| **Convert Lines** | แปลง Detail Lines ↔ Model Lines |
| **Match Properties Plus** | match advanced |
| **Update Symbols** | refresh family symbols |

### Drawing Set

| Tool | ใช้สำหรับ |
|---|---|
| **Sheet Manager** | จัดการ sheet เป็น batch |
| **View Manager** | filter / search view ทั้งหมด |
| **Print Sheet Sets** | print หลาย sheet พร้อม config |

## 🎓 การเขียน Custom Bundle

### 1) สร้าง folder structure

```
%APPDATA%\pyRevit\Extensions\
└── BIMTeam.extension\
    └── BIMTeam.tab\
        └── Tools.panel\
            └── HelloWorld.pushbutton\
                ├── script.py
                ├── icon.png
                └── bundle.yaml
```

### 2) Reload pyRevit

```
pyRevit Tab → Reload
```

ปุ่มใหม่ของคุณจะปรากฏทันที!

## 🌐 Repo & Resources

- **Official**: [pyrevitlabs/pyRevit](https://github.com/pyrevitlabs/pyRevit)
- **Wiki**: [docs.pyrevitlabs.io](https://docs.pyrevitlabs.io/)
- **Forum**: [pyRevit Forums](https://discourse.pyrevitlabs.io/)

## ✅ Best Practices

!!! tip "องค์กรควรมี Internal pyRevit Extension"
    - สร้าง shared extension บน network drive
    - ตั้ง `PYREVIT_EXTENSIONS_PATH` ใน environment variable
    - ทุก seat ของบริษัทจะมี tool เดียวกันอัตโนมัติ

!!! warning "Hot Reload ไม่เสมอไป"
    - แก้ `script.py` → reload อัตโนมัติ
    - แก้ `bundle.yaml` → ต้อง pyRevit → Reload
    - เพิ่ม folder ใหม่ → ต้อง Reload
