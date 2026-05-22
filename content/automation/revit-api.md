# 🛠️ Revit API เบื้องต้น

Revit API คือ Application Programming Interface ที่ Autodesk เปิดให้นักพัฒนาเขียน Plug-in สำหรับ Revit

## 🎯 เมื่อไหร่ควรใช้ Revit API แทน Dynamo/pyRevit?

| สถานการณ์ | เครื่องมือที่เหมาะ |
|---|---|
| ทำงานครั้งเดียว | Manual |
| ทำซ้ำ 5-50 ครั้ง | Dynamo |
| ใช้ทั้งทีม, hot reload | pyRevit |
| **Plug-in ระดับองค์กร** | **Revit API (C#)** |
| ต้องการ Custom UI / Ribbon | Revit API |
| Distribute ให้ลูกค้า | Revit API (compiled DLL) |

## 🛒 สิ่งที่ต้องเตรียม

| Tool | ใช้สำหรับ |
|---|---|
| **Visual Studio 2022** (Community ฟรี) | IDE |
| **Revit SDK** | Sample code + Documentation |
| **.NET Framework** | 4.8 (Revit 2022+) |
| **Revit API DLLs** | `RevitAPI.dll`, `RevitAPIUI.dll` |

ดาวน์โหลด SDK:

```
https://www.autodesk.com/developer-network/platform-technologies/revit
```

## 🏗️ โครงสร้าง Plug-in

### 1) IExternalCommand — คำสั่งทั่วไป

```csharp
using System;
using Autodesk.Revit.Attributes;
using Autodesk.Revit.DB;
using Autodesk.Revit.UI;

[Transaction(TransactionMode.Manual)]
public class HelloWorld : IExternalCommand
{
    public Result Execute(
        ExternalCommandData commandData,
        ref string message,
        ElementSet elements)
    {
        UIDocument uidoc = commandData.Application.ActiveUIDocument;
        Document doc = uidoc.Document;

        // นับจำนวนผนัง
        FilteredElementCollector collector = new FilteredElementCollector(doc);
        var walls = collector
            .OfCategory(BuiltInCategory.OST_Walls)
            .WhereElementIsNotElementType()
            .ToElements();

        TaskDialog.Show("จำนวนผนัง", \$"ในโปรเจกต์มี {walls.Count} ผนัง");

        return Result.Succeeded;
    }
}
```

### 2) IExternalApplication — Custom Ribbon

```csharp
public class App : IExternalApplication
{
    public Result OnStartup(UIControlledApplication app)
    {
        // สร้าง Tab + Panel
        app.CreateRibbonTab("BIM Team");
        RibbonPanel panel = app.CreateRibbonPanel("BIM Team", "Utilities");

        // เพิ่มปุ่ม
        string dllPath = System.Reflection.Assembly.GetExecutingAssembly().Location;
        PushButtonData btn = new PushButtonData(
            "btnCountWalls",
            "นับผนัง",
            dllPath,
            "Namespace.HelloWorld"
        );
        panel.AddItem(btn);

        return Result.Succeeded;
    }

    public Result OnShutdown(UIControlledApplication app)
    {
        return Result.Succeeded;
    }
}
```

## 📋 Transaction Pattern

### Single Transaction

```csharp
using (Transaction tx = new Transaction(doc, "Move Walls"))
{
    tx.Start();

    foreach (Wall wall in walls)
    {
        ElementTransformUtils.MoveElement(doc, wall.Id, new XYZ(1, 0, 0));
    }

    tx.Commit();
}
```

### Transaction Group (สำหรับงานหลาย step)

```csharp
using (TransactionGroup tg = new TransactionGroup(doc, "Big Operation"))
{
    tg.Start();

    using (Transaction t1 = new Transaction(doc, "Step 1"))
    {
        t1.Start();
        // ทำงาน
        t1.Commit();
    }

    using (Transaction t2 = new Transaction(doc, "Step 2"))
    {
        t2.Start();
        // ทำงานต่อ
        t2.Commit();
    }

    tg.Assimilate();  // หรือ tg.RollBack() ถ้ามีปัญหา
}
```

## 📦 .addin Manifest

ไฟล์ `.addin` คือ manifest ที่บอก Revit ให้โหลด plug-in:

```xml
<?xml version="1.0" encoding="utf-8"?>
<RevitAddIns>
  <AddIn Type="Application">
    <Name>BIM Team Tools</Name>
    <Assembly>C:\Plugins\BIMTeamTools.dll</Assembly>
    <AddInId>12345678-1234-1234-1234-123456789ABC</AddInId>
    <FullClassName>BIMTeam.App</FullClassName>
    <VendorId>BIMTEAM</VendorId>
    <VendorDescription>ทีม BIM ของบริษัท</VendorDescription>
  </AddIn>
</RevitAddIns>
```

**ตำแหน่งไฟล์ .addin:**

| Scope | Path |
|---|---|
| User | `%APPDATA%\Autodesk\Revit\Addins\<Year>\` |
| Machine | `C:\ProgramData\Autodesk\Revit\Addins\<Year>\` |

## 🎓 หัวข้อขั้นสูง

| Topic | ใช้สำหรับ |
|---|---|
| **DocumentChanged Event** | จับการเปลี่ยนแปลงโมเดล |
| **IUpdater** | trigger code เมื่อ element เปลี่ยน |
| **ExternalEvent** | run code จาก background thread |
| **WPF / Windows Forms** | สร้าง UI |
| **Schema / ExtensibleStorage** | เก็บ custom data บน element |
| **DirectShape** | สร้าง geometry แบบไม่ใช้ Family |
| **FilterRule** | สร้าง filter ใน View |
| **Selection Filter** | จำกัด selection ใน UI |

## 📚 แหล่งเรียนรู้

| แหล่ง | ระดับ |
|---|---|
| **Revit API Docs** (revitapidocs.com) | Reference |
| **The Building Coder** blog | All levels |
| **Jeremy Tammik's blog** | Advanced |
| **Revit SDK Samples** | Beginner-Intermediate |
| **AU (Autodesk University)** sessions | Real cases |
| **GitHub: pyrevit-extensions** | Open source examples |

## 💡 Tips

!!! tip "เริ่มจาก Sample ใน SDK"
    Revit SDK มี Sample ครบทุกเรื่อง — copy แล้วดัดแปลงเร็วกว่าเริ่มจากศูนย์

!!! warning "API เปลี่ยนทุกปี"
    Code ที่เขียนสำหรับ Revit 2022 อาจไม่ทำงานบน 2025 — ตรวจสอบ **What's New API** ทุกครั้ง

!!! example "Pattern ทอง"
    ทุก Plug-in ที่ดีควรมี:

    - [x] Logging (NLog / Serilog)
    - [x] Try-catch ทุกฟังก์ชัน
    - [x] Transaction ครอบทุกการเปลี่ยนแปลง
    - [x] Progress Bar สำหรับงานนาน
    - [x] Settings file (JSON) สำหรับ config
    - [x] About / Help dialog
    - [x] Version checker
