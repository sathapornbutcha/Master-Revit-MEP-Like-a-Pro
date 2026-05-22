# 🤖 Automation

การใช้ระบบอัตโนมัติช่วยทำงาน Revit — ตั้งแต่ Dynamo (Visual Programming) ไปจนถึง Revit API

## 🛣️ เส้นทางการเรียนรู้

```mermaid
graph LR
    A[Manual<br/>Revit] --> B[Dynamo<br/>Visual]
    B --> C[Python<br/>ใน Dynamo]
    C --> D[pyRevit<br/>Add-in]
    D --> E[Revit API<br/>C#]
```

| ระดับ | ใช้เวลาเรียน | ความสามารถ |
|---|---|---|
| **Dynamo Basic** | 1-2 สัปดาห์ | เปลี่ยนชื่อ View, สร้าง Schedule, Export Data |
| **Dynamo + Python** | 1 เดือน | จัดการ Family, Manipulate Geometry |
| **pyRevit** | 2 เดือน | สร้าง Custom Add-in, Toolbar |
| **Revit API (C#)** | 6 เดือน+ | Plug-in ระดับองค์กร, Compiled DLL |

## 📚 เนื้อหาในหมวดนี้

<div class="grid cards" markdown>

-   :material-graph:{ .lg .middle } **[Dynamo Basics](dynamo-basics.md)**

    ---

    เริ่มต้น Visual Programming — Node, Wire, Watch

-   :material-cog-sync:{ .lg .middle } **[Dynamo Workflows](dynamo-workflows.md)**

    ---

    Workflow ที่ใช้บ่อย — Rename, Export, Batch Operations

-   :material-language-python:{ .lg .middle } **[Python Scripting](python-scripting.md)**

    ---

    เขียน Python ใน Python Script Node ของ Dynamo

-   :material-puzzle:{ .lg .middle } **[pyRevit](pyrevit.md)**

    ---

    Add-in ฟรีที่ดีที่สุด — Toolbar, Custom Commands

-   :material-api:{ .lg .middle } **[Revit API](revit-api.md)**

    ---

    เริ่ม Compiled Plug-in ด้วย C# / Visual Studio

</div>

## 💡 เมื่อไหร่ควรใช้ Automation?

!!! tip "Rule of 3"
    ถ้าทำงานเดียวกัน **3 ครั้งขึ้นไป** → ควรพิจารณา Automation
    
    - 3 ครั้ง = พิจารณา
    - 5 ครั้ง = ทำ Dynamo Graph
    - 10 ครั้ง = ทำ pyRevit Tool
    - 100 ครั้ง = ทำ Revit Plug-in compiled

## 🎯 ตัวอย่างงานที่ Automate ได้

| งาน | เครื่องมือที่เหมาะ | เวลาที่ประหยัด |
|---|---|---|
| ตั้งชื่อ View ทุกชั้น | Dynamo | 30 นาที → 30 วินาที |
| Export Schedule เป็น Excel | Dynamo / pyRevit | 10 นาที/sheet → ทันที |
| Sync MEP กับ Architecture | Dynamo + Copy/Monitor | 2 ชั่วโมง → 5 นาที |
| ตรวจ Naming Convention ของ Family | pyRevit | 1 วัน → 1 นาที |
| Auto-tag Door ทุกชั้น | Dynamo | 2 ชั่วโมง → 10 วินาที |
| สร้าง Sheet 100+ แผ่นจาก Excel | Dynamo | 1 วัน → 10 นาที |
| Renumber Room อัตโนมัติ | Dynamo / pyRevit | 4 ชั่วโมง → 30 วินาที |
