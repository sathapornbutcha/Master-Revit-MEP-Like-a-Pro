# 👁️ View & Visibility

การจัดการมุมมองและการควบคุมการแสดงผล — หัวใจของงาน Documentation

## 🎛️ Visibility / Graphics (VG)

```
View → Visibility/Graphics (VG หรือ VV)
```

หน้าต่างหลักสำหรับควบคุม **เปิด/ปิด** และ **รูปลักษณ์** ของวัตถุในมุมมอง

### Tabs สำคัญ

| Tab | ใช้สำหรับ |
|---|---|
| **Model Categories** | วัตถุ 3D (Walls, Doors, Pipes...) |
| **Annotation Categories** | วัตถุ 2D (Dimensions, Tags, Text...) |
| **Analytical Model Categories** | เส้นวิเคราะห์โครงสร้าง |
| **Imported Categories** | Layer ของ CAD ที่ link/import |
| **Filters** | ฟิลเตอร์ตามเงื่อนไข |
| **Worksets** | เปิด/ปิด Workset |
| **Revit Links** | ไฟล์ Revit ที่ link เข้ามา |

### Override Graphic ในมุมมอง

คลิก **Projection / Surface** หรือ **Cut** เพื่อตั้งค่า:

- **Lines** — สีและน้ำหนักเส้น
- **Patterns** — ลวดลายภายในผิว
- **Transparency** — ความโปร่งใส 0-100%
- **Halftone** — สีจาง (ใช้กับ existing/linked)

## 🔍 Filters — ฟิลเตอร์อัตโนมัติ

```
View → Filters
```

ตัวอย่าง: ทำให้ **ท่อน้ำเย็น** แสดงสีฟ้าทุกมุมมอง

### ขั้นตอน

1. **Manage → Filters → New Filter**
2. เลือก Category: **Pipes**, **Pipe Fittings**, **Pipe Accessories**
3. ตั้งเงื่อนไข: `System Classification` **equals** `Hydronic Supply`
4. ไปที่มุมมองที่ต้องการ → กด <kbd>V</kbd><kbd>G</kbd> → Filters → Add → เลือก filter
5. ตั้งสี/น้ำหนักเส้น

!!! tip "ใช้ View Template เพื่อ apply Filter หลายมุมมองพร้อมกัน"
    หลังตั้ง Filter เสร็จ ให้ **Create View Template from View** → apply ไปยังมุมมองอื่นๆ ได้ทันที

## 🎨 View Templates

```
View → View Templates → Create from Current View
```

View Template เก็บค่า:

- VG settings
- Filters
- Detail Level
- Visual Style
- Scale
- Sun/Shadow
- Phase Filter

**Apply View Template** จะให้มุมมองอื่นได้รูปแบบเดียวกันทันที

## ✂️ การสร้างมุมมองใหม่

### Section — รูปตัด

```
View → Section
```

- ลากเส้น section ในแปลน
- ปรับ Crop ลึก/แคบ ในด้านข้าง

### Callout — รายละเอียดขยาย

```
View → Callout
```

| ประเภท | ใช้สำหรับ |
|---|---|
| Rectangle | ขยายส่วนสี่เหลี่ยม |
| Sketch | ขยายตามรูปวาด |

### Elevation — รูปด้านหน้า

```
View → Elevation
```

ลากสัญลักษณ์ elevation marker → Revit สร้าง 4 ด้านอัตโนมัติ

### Plan / RCP / Area Plan

| คำสั่ง | ใช้สำหรับ |
|---|---|
| Floor Plan | แปลนพื้น |
| Reflected Ceiling Plan (RCP) | แปลนเพดาน |
| Structural Plan | แปลนโครงสร้าง |
| Area Plan | แปลนพื้นที่ |
| Plan Region | กำหนด view range เฉพาะส่วน |

## 🙈 ซ่อน / แยกแสดง

| คำสั่ง | คีย์ลัด | ใช้สำหรับ |
|---|---|---|
| Hide Element | <kbd>H</kbd><kbd>H</kbd> | ซ่อนชิ้นเดียว (ชั่วคราว) |
| Hide Category | <kbd>H</kbd><kbd>C</kbd> | ซ่อนทั้ง category |
| Isolate Element | <kbd>H</kbd><kbd>I</kbd> | แสดงเฉพาะที่เลือก |
| Isolate Category | <kbd>I</kbd><kbd>C</kbd> | แสดงเฉพาะ category |
| Reset Hide/Isolate | <kbd>H</kbd><kbd>R</kbd> | คืนสถานะปกติ |
| Reveal Hidden Mode | <kbd>R</kbd><kbd>H</kbd> | โหมดสีชมพู: ดูสิ่งที่ถูกซ่อน |
| Unhide Element | <kbd>E</kbd><kbd>U</kbd> | (ใน Reveal Mode) ปลดซ่อน |
| Unhide Category | <kbd>V</kbd><kbd>U</kbd> | (ใน Reveal Mode) ปลดซ่อนทั้ง cat |

!!! warning "Hide แค่มุมมองนี้ vs ทุกมุมมอง"
    `H``H` = ซ่อนเฉพาะมุมมองปัจจุบัน
    `Hide in View → All views` = ซ่อนถาวร (อันตราย!)

## 📏 View Range

```
Properties → View Range (VR)
```

ควบคุม **ระยะการมองเห็น** ของแปลน:

- **Top** — ขอบบนการตัด
- **Cut Plane** — ระนาบที่ตัดผ่าน (default 1200mm)
- **Bottom** — ขอบล่างการมอง
- **View Depth** — ลึกที่สุดที่มองเห็น (จาง)

!!! tip "วัตถุไม่โผล่ในแปลน?"
    เช็คก่อนเลย: **View Range** — มักลืม set ให้ครอบคลุมระดับชิ้นงานนั้น
