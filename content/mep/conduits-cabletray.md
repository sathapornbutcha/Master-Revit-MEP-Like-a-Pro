# 🔌 Conduits & Cable Tray

ระบบรองรับสายไฟ — ท่อร้อยสาย (Conduit) และรางเคเบิล (Cable Tray)

## 🧪 Conduit — ท่อร้อยสายไฟ

```
Systems → Electrical → Conduit (CN)
```

### ประเภท Conduit

| ประเภท | ใช้สำหรับ |
|---|---|
| **EMT** (Electrical Metallic Tubing) | ท่อบาง ติดผนัง/ลอย |
| **IMC** (Intermediate Metal Conduit) | ทนทานปานกลาง |
| **RMC** (Rigid Metal Conduit) | ฝังดิน/ใต้คอนกรีต |
| **RNC** (PVC) | ฝังดิน/พื้นที่กัดกร่อน |
| **Flexible Metal Conduit** | จุดต่อกับเครื่องสั่น |

### ขนาดท่อมาตรฐาน (ไทย)

| Diameter | ใช้กับ |
|---|---|
| 15 mm (½") | สายเส้นเล็ก, จุดต่อ |
| 20 mm (¾") | สายขนาด 1-4 mm² |
| 25 mm (1") | สายขนาด 6-10 mm² |
| 32 mm (1¼") | สายขนาด 16 mm² |
| 40 mm (1½") | สายขนาด 25 mm² |
| 50 mm (2") | สายขนาด 35 mm² ขึ้นไป |

### Conduit Fitting

```
Systems → Electrical → Conduit Fitting (NF)
```

| Fitting | ใช้สำหรับ |
|---|---|
| **Elbow 90°** | งอ 90 องศา |
| **Coupling** | ต่อตรง |
| **Reducer** | ลดขนาด |
| **Junction Box** | กล่องพักสาย |
| **Cap** | ปิดปลาย |

## 🛤️ Cable Tray — รางเคเบิล

```
Systems → Electrical → Cable Tray (CT)
```

### ประเภท Cable Tray

| ประเภท | ใช้สำหรับ |
|---|---|
| **Ladder Type** | สายขนาดใหญ่, ระบายความร้อนดี |
| **Solid Bottom** | สายเล็ก, ป้องกันฝุ่น |
| **Wire Mesh (Cablofil)** | สายโทรคมนาคม |
| **Trunking** | กล่องปิดทึบ ใช้ในสำนักงาน |

### ขนาดมาตรฐาน

| Width | Height | ใช้สำหรับ |
|---|---|---|
| 100 mm | 50 mm | สายโทรศัพท์, Data |
| 200 mm | 100 mm | สายไฟทั่วไป |
| 300 mm | 100 mm | Riser หลัก |
| 500 mm | 150 mm | Main Distribution |
| 800 mm | 150 mm | Substation feeder |

## 🛠️ การเดิน Conduit/Cable Tray

### Slope

- **Conduit** — ตั้ง slope 1:200 ถ้าอยู่ในที่อาจมีน้ำเข้า
- **Cable Tray** — ปกติ horizontal, มี slope ไปยัง drain point

### Fittings มาตรฐาน

ตั้งค่าใน **Routing Preferences** ของ Conduit/Cable Tray Type:

- Elbow (90°, 45°)
- Junction (Tee, Cross)
- Transition (Reducer)
- Tap (เชื่อม branch)

## ⚠️ Bend Radius

!!! warning "Bend Radius เป็นกฎที่สายไฟทุกประเภทต้องเคารพ"
    | ประเภทสาย | Bend Radius (เท่าของ OD) |
    |---|---|
    | Power Cable | 6-8x |
    | Data/Comm Cable | 4-6x |
    | Fiber Optic | 10-20x |

Revit ไม่ enforce อัตโนมัติ — ต้องเช็คในขั้นตอน coordination

## 📐 Spacing & Support

### Conduit

- **Horizontal Support**: ทุก 1.5-3 m
- **Vertical Support**: ทุก 4-5 m

### Cable Tray

- **Support Span**: 1.5-3 m (ขึ้นกับ load class)
- **Distance from Wall**: อย่างน้อย 50 mm

## 🔄 Multi-tier Cable Tray

วาง Cable Tray ซ้อนกันเป็นชั้นๆ ในงาน Riser หรือ Main Distribution:

| Tier | ใช้สำหรับ |
|---|---|
| **Tier 1 (บนสุด)** | Power High Voltage |
| **Tier 2** | Power Low Voltage |
| **Tier 3** | Control/Instrumentation |
| **Tier 4 (ล่างสุด)** | Data/Communication |

!!! tip
    ระยะห่างระหว่าง tier อย่างน้อย **300 mm** เพื่อให้เปิดฝาบำรุงรักษาได้
