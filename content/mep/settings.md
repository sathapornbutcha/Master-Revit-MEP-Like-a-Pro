# ⚙️ MEP Settings

ตั้งค่าระบบ MEP ในโปรเจกต์ — กำหนดมาตรฐานของบริษัทที่นี่

## 🛠️ เข้าถึงการตั้งค่า

```
Manage → MEP Settings
```

หรือคีย์ลัดเฉพาะ:

| คีย์ | เปิดอะไร |
|---|---|
| <kbd>M</kbd><kbd>S</kbd> | Mechanical Settings |
| <kbd>E</kbd><kbd>S</kbd> | Electrical Settings |
| <kbd>F</kbd><kbd>S</kbd> | Fabrication Settings |

## 💨 Mechanical Settings (MS)

### Duct Settings

| ตั้งค่า | ค่าแนะนำ |
|---|---|
| **Duct Conversion** | ติ๊ก Main + Branch shape ที่ใช้ |
| **Rectangular Duct Sizes** | กำหนดขนาดมาตรฐาน (100, 150, 200...) |
| **Round Duct Sizes** | 100, 125, 150, 200, 250, 300, 400... |
| **Friction** | 1.0 Pa/m (ASHRAE) |
| **Calculation** | Velocity Pressure (ASHRAE Fitting Loss) |

### Air Density

```
Default: 1.204 kg/m³ (20°C, sea level)
```

### Annotations

- **Single Line / Two Line** representation switch
- **Tag** ขนาดและ flow rate

## 🚰 Pipe Settings

### Sizes

ตั้งค่า **Pipe Segment** ที่ใช้:

| Material | ขนาด (DN) |
|---|---|
| PVC Sch.40 | 15, 20, 25, 32, 40, 50, 65, 80, 100, 125, 150, 200 |
| Steel Sch.40 | 25, 32, 40, 50, 65, 80, 100, 125, 150, 200, 250 |
| Copper Type L | 15, 20, 25, 32, 40, 50, 65, 80, 100 |

### Slopes

```
1:50, 1:100, 1:200, 1:400
```

### Fluids

| Fluid | Density | Viscosity |
|---|---|---|
| Water (15°C) | 999.1 kg/m³ | 1.139 mPa·s |
| Water (60°C) | 983.2 kg/m³ | 0.467 mPa·s |
| Chilled Water (7°C) | 999.9 kg/m³ | 1.42 mPa·s |

## ⚡ Electrical Settings (ES)

### Wiring

```
Wiring → Wire Sizes
```

| Type | Material | ขนาด (mm²) |
|---|---|---|
| THW | Copper | 1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240 |
| NYY | Copper | 1.5, 2.5, 4, 6, 10... |
| VAF | Copper | 1.5, 2.5, 4 (in raceway only) |

### Voltage Definitions

| Type | Min | Default | Max |
|---|---|---|---|
| 220V | 209 | 220 | 231 |
| 380V | 361 | 380 | 399 |
| 24V | 22.8 | 24 | 25.2 |

### Distribution Systems

สร้าง template สำหรับระบบที่ใช้บ่อย:

| Name | Phase | Configuration | LV (L-N) | HV (L-L) |
|---|---|---|---|---|
| 220V 1Φ 2W | Single | Two Wire | — | 220V |
| 380/220V 3Φ 4W | Three | Wye | 220V | 380V |
| 240V 3Φ 3W | Three | Delta | — | 240V |

### Load Calculations

ตั้ง **Demand Factor** ตาม code:

| Load Type | Demand Factor |
|---|---|
| Lighting | 100% (first 3000W), then 35% |
| Receptacle | 100% (first 10kVA), then 50% |
| HVAC | 100% |
| Motor (largest) | 125% |

## 🔥 Fabrication Settings (FS)

สำหรับ **MEP Fabrication** workflow — ใช้ปาร์ทจริงที่ผลิตได้:

```
Manage → MEP Settings → Fabrication Settings
```

โหลด **MEP Fabrication Configuration** (.xml/.maj file):

- LOD 350-400
- มีข้อมูลผู้ผลิต, รหัสสินค้า
- ใช้ใน Shop Drawing และ Estimate

## 🌡️ Building / Space Type (BS)

```
Manage → MEP Settings → Building/Space Type Settings
```

ตั้งค่ามาตรฐานต่อประเภทห้อง:

| Space Type | Occupancy | Ventilation | Cooling Setpoint |
|---|---|---|---|
| Office — Open Plan | 10 m²/person | 10 L/s/person | 24°C |
| Office — Private | 12 m²/person | 10 L/s/person | 24°C |
| Conference Room | 1.5 m²/person | 10 L/s/person | 23°C |
| Classroom | 2 m²/person | 8 L/s/person | 24°C |
| Hotel — Guest | 2 person/room | 25 L/s/room | 22°C |
| Restaurant | 1 m²/person | 10 L/s/person | 23°C |

## ☀️ Sun Settings (SU)

```
Manage → Sun Settings
```

- **Project Location**: ตั้งพิกัด lat/long (กรุงเทพฯ: 13.75°N, 100.5°E)
- **True North**: หมุนทิศเหนือจริง
- **Solar Study**: Still / Single Day / Multi-Day

ใช้สำหรับ:

- การคำนวณ Cooling Load
- การวาง Solar PV
- การออกแบบ Shading Device
