# 🔧 MEP & Systems

ระบบ MEP (Mechanical, Electrical, Plumbing) คือหัวใจของงานอาคารยุคใหม่ — คิดเป็น 30-50% ของงบประมาณก่อสร้าง

## 📚 เนื้อหาในหมวดนี้

<div class="grid cards" markdown>

-   :material-fan:{ .lg .middle } **[Mechanical (HVAC)](mechanical.md)**

    ---

    Duct, Air Terminal, AHU/FCU, Damper, VAV — ระบบปรับอากาศและระบายอากาศ

-   :material-lightning-bolt:{ .lg .middle } **[Electrical](electrical.md)**

    ---

    Power, Lighting, Panel, Circuit — ระบบไฟฟ้ากำลังและแสงสว่าง

-   :material-pipe-wrench:{ .lg .middle } **[Conduits & Cable Tray](conduits-cabletray.md)**

    ---

    ท่อร้อยสายไฟและรางเคเบิล

-   :material-pipe-leak:{ .lg .middle } **[Plumbing & Sprinkler](plumbing.md)**

    ---

    Pipe, Sanitary Fixture, Sprinkler — ระบบประปาและดับเพลิง

-   :material-cog-outline:{ .lg .middle } **[System Browser](system-browser.md)**

    ---

    การตรวจสอบและจัดการระบบทั้งหมด

-   :material-tune:{ .lg .middle } **[MEP Settings](settings.md)**

    ---

    Mechanical, Electrical, Pipe Settings และมาตรฐานการออกแบบ

</div>

## 🎯 หลักการออกแบบ MEP ใน Revit

### 1. เริ่มจาก Spaces, Zones

```
Analyze → Spaces / Zones
```

- **Space** = ปริมาตรอากาศของห้อง (สำหรับคำนวณ Cooling/Heating Load)
- **Zone** = กลุ่ม Spaces ที่ควบคุมโดย AHU เดียวกัน

### 2. สร้าง System ก่อน Element

ใน Revit, **System** คือกลุ่มของวัตถุที่เชื่อมโยงกันทาง logic:

- **Duct System** (Supply Air, Return Air, Exhaust)
- **Piping System** (Domestic Cold/Hot, Chilled Water, Sanitary)
- **Electrical System** (Circuit)

### 3. ใช้ Connector ที่ถูก Family

ทุก MEP Family ต้องมี **Connector** (Duct/Pipe/Electrical/Cable Tray/Conduit) — Revit ใช้ตรงนี้คำนวณการไหล, ขนาดท่อ, โหลด

### 4. Routing Solutions

Revit มี **Automatic Routing Preview** ช่วยเดินท่อ:

- เลือกจุดเริ่ม → จุดปลาย
- Revit แสดงเส้นทางที่เป็นไปได้
- เลือกอันที่ดีที่สุด

## ⚠️ ข้อควรระวัง

!!! danger "ห้ามทำ"
    - ห้ามใช้ **Generic Model** แทน MEP Family — ไม่มี connector, ไม่เชื่อม system
    - ห้ามวาง equipment ที่ `Level: Unassigned` — จะหายในมุมมอง
    - ห้าม link MEP เข้า Architecture โดยไม่ Copy/Monitor Level + Grid

!!! tip "ทำได้"
    - ใช้ **Fabrication Parts** สำหรับงาน Shop Drawing
    - เปิด **Interference Check** สม่ำเสมอ
    - ตั้ง **Pipe/Duct Material** ให้ตรงตามมาตรฐาน
