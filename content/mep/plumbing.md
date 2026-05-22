# 🚰 Plumbing & Sprinkler

ระบบประปา สุขาภิบาล และดับเพลิง — จาก Tab **Systems → Plumbing & Piping**

## 🔧 คำสั่งหลัก

| คำสั่ง | คีย์ลัด | ใช้สำหรับ |
|---|---|---|
| Pipe | <kbd>P</kbd><kbd>I</kbd> | ท่อน้ำ |
| Pipe Fitting | <kbd>P</kbd><kbd>F</kbd> | ข้อต่อ (Elbow, Tee, Reducer) |
| Pipe Accessory | <kbd>P</kbd><kbd>A</kbd> | Valve, Strainer, Check Valve |
| Flex Pipe | <kbd>F</kbd><kbd>P</kbd> | ท่อยืดหยุ่น |
| Plumbing Equipment | <kbd>P</kbd><kbd>E</kbd> | ปั๊มน้ำ, ถังเก็บน้ำ |
| Plumbing Fixture | <kbd>P</kbd><kbd>X</kbd> | สุขภัณฑ์ |
| Sprinkler | <kbd>S</kbd><kbd>K</kbd> | หัวสปริงเกอร์ |

## 💧 ประเภทระบบท่อ

| System | ใช้สำหรับ | สี (Default) |
|---|---|---|
| **Domestic Cold Water** | น้ำดี | ฟ้าอ่อน |
| **Domestic Hot Water** | น้ำร้อน | แดง |
| **Hot Water Return** | น้ำร้อน return | แดงเข้ม |
| **Sanitary** | น้ำเสียจากสุขภัณฑ์ | น้ำตาล |
| **Vent** | ท่อระบายอากาศ | เขียวอ่อน |
| **Storm Drainage** | น้ำฝน | ฟ้าเข้ม |
| **Fire Protection Wet** | ดับเพลิงเปียก | แดงสด |
| **Hydronic Supply/Return** | น้ำเย็นปรับอากาศ | ฟ้า/ฟ้าเข้ม |

## 🚽 Plumbing Fixture

| Fixture | ตัวอย่าง |
|---|---|
| **Water Closet** | โถส้วม |
| **Lavatory** | อ่างล้างหน้า |
| **Sink** | อ่างล้างจาน/ซิงค์ |
| **Shower** | ฝักบัว |
| **Bathtub** | อ่างอาบน้ำ |
| **Urinal** | โถปัสสาวะชาย |
| **Drinking Fountain** | น้ำดื่ม |
| **Floor Drain** | ตะแกรงพื้น |

### Connector ที่ต้องมี

แต่ละ Plumbing Fixture ต้องมี connector ครบ:

- **Cold Water IN**
- **Hot Water IN** (สำหรับอ่างล้าง, ฝักบัว, อ่างอาบ)
- **Sanitary OUT** (ทางออกน้ำเสีย)
- **Vent** (ระบายอากาศ)

## 🔥 Sprinkler System

```
Systems → Plumbing & Piping → Sprinkler (SK)
```

### Hazard Classification

| Class | พื้นที่ครอบคลุม/หัว |
|---|---|
| **Light Hazard** | 20.9 m² (office, school, hospital) |
| **Ordinary Hazard Group 1** | 12.1 m² (parking, laundry) |
| **Ordinary Hazard Group 2** | 12.1 m² (warehouse retail) |
| **Extra Hazard Group 1** | 9.3 m² (printing, woodworking) |
| **Extra Hazard Group 2** | 9.3 m² (flammable liquids) |

### ระยะห่างหัวสปริงเกอร์

- **Max spacing**: 4.6 m (Light), 4.0 m (Ordinary)
- **Min distance from wall**: 100 mm
- **Max distance from wall**: 2.3 m (half of max spacing)

## 📐 Slope ของท่อระบาย

| ขนาดท่อ | Slope ขั้นต่ำ |
|---|---|
| ≤ 50 mm | 1:50 (2%) |
| 65-100 mm | 1:100 (1%) |
| 125-150 mm | 1:200 (0.5%) |
| > 200 mm | 1:400 (0.25%) |

ตั้ง slope ใน Revit:

```
เลือกท่อ → Properties → Slope
```

หรือใช้ **Slope Editor**: `Modify Pipe → Slope`

## ✅ Check Pipe Systems

```
Analyze → Check Systems → Check Pipe Systems (PC)
```

ตรวจสอบ:

- [x] ทุก fixture ต่อกับ system
- [x] ไม่มี open end
- [x] System มี source (ปั๊ม/ถัง)
- [x] Slope ครบทุกท่อ sanitary

## 🛠️ Pipe Material มาตรฐานไทย

| ระบบ | Material |
|---|---|
| Cold Water | PVC, HDPE, Copper (Type L) |
| Hot Water | CPVC, Copper, PPR |
| Sanitary (ใต้ดิน) | PVC, Cast Iron |
| Sanitary (ในอาคาร) | PVC, Cast Iron |
| Vent | PVC |
| Storm | PVC, Concrete (ใต้ดิน) |
| Fire | Steel (Sch.40), Galvanized |
| Chilled Water | Steel (Sch.40), HDPE (ใต้ดิน) |
