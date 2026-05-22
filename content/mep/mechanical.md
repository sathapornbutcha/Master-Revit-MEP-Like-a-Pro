# 💨 Mechanical (HVAC)

ระบบปรับอากาศและระบายอากาศ — จาก Ribbon Tab **Systems → HVAC**

## 🌬️ Duct — ท่อลม

### คำสั่งหลัก

| คำสั่ง | คีย์ลัด | ใช้สำหรับ |
|---|---|---|
| Duct | <kbd>D</kbd><kbd>T</kbd> | ท่อส่งลม/ดูดลม |
| Flex Duct | <kbd>F</kbd><kbd>D</kbd> | ท่อยืดหยุ่น |
| Duct Fitting | <kbd>D</kbd><kbd>F</kbd> | ข้อต่อ (Elbow, Tee, Reducer) |
| Duct Accessory | <kbd>D</kbd><kbd>A</kbd> | Damper, VAV, Silencer |
| Convert to Flex Duct | <kbd>C</kbd><kbd>V</kbd> | แปลงท่อแข็งเป็น Flex |

### Duct Shape

| Shape | ใช้สำหรับ |
|---|---|
| **Rectangular** | ทั่วไป งบประหยัด |
| **Round** | ลมแรงดันสูง, ระบบ Spiral Duct |
| **Oval** | พื้นที่จำกัดด้านสูง |

### Auto-Sizing

```
เลือก Duct Network → Modify → Analysis → Duct/Pipe Sizing
```

Revit คำนวณขนาดท่ออัตโนมัติจาก:

- **Friction Loss** (ปกติ 1.0 Pa/m)
- **Velocity** (ปกติ 5-7 m/s)
- **Equal Friction** หรือ **Static Regain**

## 🌀 Air Terminal — หัวจ่ายลม

```
Systems → HVAC → Air Terminal (AT)
```

| ประเภท | ใช้สำหรับ |
|---|---|
| **Supply Diffuser** | จ่ายลมเย็น (เพดาน) |
| **Return Grille** | ดูดลมกลับ |
| **Exhaust Grille** | ระบายลมทิ้ง |
| **Linear Diffuser** | ผนัง/หน้าต่าง |
| **Slot Diffuser** | เพดานยาว |

!!! tip "วิธีเลือก Diffuser ที่ถูก"
    ตรวจสอบ:

    - **Air Flow (CFM/L-s)** — เพียงพอต่อพื้นที่ห้อง
    - **Throw Distance** — ลมเข้าถึงทุกมุมห้อง
    - **Noise Criteria (NC)** — ไม่ดังเกินมาตรฐาน

## ⚙️ Mechanical Equipment

```
Systems → Mechanical → Mechanical Equipment (ME)
```

อุปกรณ์หลักในระบบ HVAC:

| Equipment | ทำหน้าที่ | ตำแหน่ง |
|---|---|---|
| **AHU** (Air Handling Unit) | ปรับอากาศแบบกลาง | ห้องเครื่อง/ดาดฟ้า |
| **FCU** (Fan Coil Unit) | ปรับอากาศประจำห้อง | เพดาน/ผนัง |
| **VRF/VRV** | ระบบน้ำยา หลายตัวต่อ 1 outdoor | โรงแรม/อาคารสำนักงาน |
| **Chiller** | ทำน้ำเย็น | ห้องเครื่อง |
| **Cooling Tower** | ระบายความร้อน | ดาดฟ้า |
| **Boiler** | ทำน้ำร้อน | ห้องเครื่อง |
| **Heat Exchanger** | แลกเปลี่ยนความร้อน | ห้องเครื่อง |
| **Pump** | ส่งน้ำเย็น/น้ำร้อน | ห้องเครื่อง |
| **Exhaust Fan** | ระบายลม | ห้องน้ำ/ครัว |

## 🔄 Duct System

```
Systems → HVAC → Duct → เลือก System Type
```

| System Type | สี (Default) | ใช้สำหรับ |
|---|---|---|
| **Supply Air** | สีฟ้า | ลมเย็นจ่ายเข้าห้อง |
| **Return Air** | สีเขียว | ลมกลับ |
| **Exhaust Air** | สีน้ำตาล | ลมระบายทิ้ง |
| **Outside Air** | สีเหลือง | ลมจากภายนอก |

## ✅ Check Duct Systems

```
Analyze → Check Duct Systems (DC)
```

ตรวจสอบ:

- [x] System มี Equipment ต้นทาง (AHU) หรือไม่
- [x] Duct ทุกชิ้นเชื่อมต่อกับ System
- [x] ไม่มี Open End (ปลายเปิดที่ไม่มี diffuser)

!!! example "เคล็ดลับ"
    เปิด **System Browser** (<kbd>Fn</kbd>+<kbd>9</kbd>) ดูภาพรวม system ทั้งหมด — ทำงานเร็วกว่าเช็คทีละท่อ
