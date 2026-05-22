# ⚡ Electrical — Power & Lighting

ระบบไฟฟ้ากำลังและแสงสว่าง — จาก Ribbon Tab **Systems → Electrical**

## 🔌 อุปกรณ์ไฟฟ้าหลัก

| คำสั่ง | คีย์ลัด | ใช้สำหรับ |
|---|---|---|
| Electrical Equipment | <kbd>E</kbd><kbd>E</kbd> | Panel Board, MDB, Transformer |
| Lighting Fixture | <kbd>L</kbd><kbd>F</kbd> | ดวงโคม |
| Device | — | Receptacle, Switch, Data Outlet |
| Arc Wire | <kbd>E</kbd><kbd>W</kbd> | สายไฟเชื่อม Circuit |
| Panel Schedules | <kbd>P</kbd><kbd>S</kbd> | ตารางวงจรไฟฟ้า |

## 🏗️ ลำดับการออกแบบ Electrical

```mermaid
graph LR
    A[วาง Panel Board] --> B[วาง Devices]
    B --> C[สร้าง Circuit]
    C --> D[เชื่อม Wire]
    D --> E[Generate Panel Schedule]
```

### 1) วาง Panel Board

```
Systems → Electrical → Electrical Equipment (EE)
```

ตั้งค่า Properties:

- **Distribution System** (เช่น 380/220V 3-Phase + N)
- **Max Number of Single Pole Breakers**
- **Modifications**: Voltage, Number of Phases

### 2) วาง Lighting Fixture / Receptacle

```
Systems → Electrical → Lighting Fixture (LF)
```

- ตรวจสอบ **Apparent Load** ของแต่ละชิ้น
- เลือก family ที่มี **Photometric Web (IES)** สำหรับการคำนวณ Lighting Calculation

### 3) สร้าง Circuit

1. **เลือกหลายชิ้น** ที่จะอยู่ในวงจรเดียวกัน (Ctrl+Click)
2. คลิก **Modify → Power** หรือ **Lighting**
3. เลือก **Panel** → เลือก **Circuit Number**

### 4) Arc Wire (เดินสาย)

```
Systems → Electrical → Arc Wire (EW)
```

- คลิกที่ device → ลากไปยัง device ถัดไป
- Revit จะสร้างเส้นสายโค้งอัตโนมัติ
- จำนวน hot/neutral/ground แสดงเป็น tick marks

## 📊 Panel Schedule

```
Analyze → Reports & Schedules → Panel Schedules (PS)
```

แสดง:

- เลขวงจร
- ชื่อโหลด
- Pole, Phase, Breaker Size
- VA / W
- Total Connected Load
- Total Demand Load

## ⚙️ Electrical Settings

```
Manage → MEP Settings → Electrical Settings (ES)
```

ตั้งค่าสำคัญ:

| Setting | แนะนำ (ไทย) |
|---|---|
| **Voltage** | 220V (1Φ), 380V (3Φ) |
| **Frequency** | 50 Hz |
| **Wire Material** | Copper (THW/NYY) |
| **Distribution System** | 380/220V 3-Phase 4-Wire |
| **Wire Size Type** | by Power |

## 🔆 Lighting Calculation

```
View → Render
หรือ
Plug-in: DIALux, Relux, AGi32
```

ค่าที่ต้องคำนวณ:

| ประเภทห้อง | Lux ที่แนะนำ |
|---|---|
| สำนักงานทั่วไป | 300-500 lux |
| ห้องประชุม | 300-500 lux |
| ทางเดิน | 100-150 lux |
| ห้องน้ำ | 200 lux |
| ห้องครัว | 500-750 lux |
| โรงงานละเอียด | 750-1000 lux |

## ✅ Check Circuits

```
Analyze → Check Systems → Check Circuits (EC)
```

ตรวจสอบ:

- [x] ทุก device ต่อเข้า circuit
- [x] ไม่มี Panel ที่ overload
- [x] Phase balance ไม่เกิน 10%

!!! warning "Wire Bend Radius"
    Revit ไม่คำนวณ bend radius ของสายอัตโนมัติ — ต้องเช็คใน Conduit หรือ Cable Tray manually
