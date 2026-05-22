# 📏 Annotate Commands

การใส่มิติ ข้อความ และสัญลักษณ์บนแบบ — สร้างจาก Tab **Annotate**

## 📐 Dimensions

| คำสั่ง | คีย์ลัด | ใช้สำหรับ |
|---|---|---|
| Aligned Dimension | <kbd>D</kbd><kbd>I</kbd> | มิติเอียงตามวัตถุ |
| Linear Dimension | — | มิติแนวระดับ/แนวดิ่ง |
| Angular Dimension | — | มิติมุม |
| Radial Dimension | — | มิติรัศมี |
| Diameter Dimension | — | มิติเส้นผ่านศูนย์กลาง |
| Arc Length Dimension | — | มิติความยาวส่วนโค้ง |
| Spot Elevation | <kbd>E</kbd><kbd>L</kbd> | ระดับความสูง |
| Spot Coordinate | — | ค่าพิกัด X, Y |
| Spot Slope | — | ความลาดเอียง |

### เทคนิคการใช้ Dimension

!!! tip "EQ — แบ่งเท่ากันอัตโนมัติ"
    หลังใส่ Dimension หลายๆ ช่วงแล้ว คลิกที่สัญลักษณ์ **EQ** บนเส้นมิติ
    Revit จะปรับให้แต่ละช่วงเท่ากันอัตโนมัติ

!!! tip "Witness Lines"
    ใช้ <kbd>E</kbd><kbd>W</kbd> (Edit Witness Lines) เพื่อ:

    - เพิ่ม/ลบจุดอ้างอิงในเส้นมิติเดียว
    - ย้ายจุดอ้างอิงโดยไม่ต้องลบเส้นมิติ

## 📝 Text & Detail

| คำสั่ง | คีย์ลัด | ใช้สำหรับ |
|---|---|---|
| Text | <kbd>T</kbd><kbd>X</kbd> | ข้อความ/หมายเหตุ |
| Find / Replace | <kbd>F</kbd><kbd>R</kbd> | ค้นหาและแทนที่ข้อความ |
| Check Spelling | — | ตรวจคำผิด (ENG) |
| Detail Line | <kbd>D</kbd><kbd>L</kbd> | เส้น 2D เฉพาะมุมมอง |
| Detail Component | — | บล็อก 2D สำเร็จรูป |
| Region: Filled | — | ถมลายวัสดุ |
| Region: Masking | — | ถมสีทึบบังภาพ |
| Insulation | — | สัญลักษณ์ฉนวน |

## 🏷️ Tags

| คำสั่ง | คีย์ลัด | ใช้สำหรับ |
|---|---|---|
| Tag by Category | <kbd>T</kbd><kbd>G</kbd> | ใส่แท็กตามประเภทวัตถุ |
| Tag All | — | แท็กวัตถุทุกชิ้นในมุมมอง |
| Multi-Category Tag | — | แท็กข้าม category |
| Material Tag | — | แท็กระบุวัสดุ |
| Room Tag | <kbd>R</kbd><kbd>T</kbd> | แท็กห้อง |
| Area Tag | — | แท็กพื้นที่ |

### Tag All — ใส่แท็กทีเดียวทั้งมุมมอง

```
Annotate → Tag → Tag All
```

1. เลือก category ที่ต้องการ (ติ๊กได้หลายอัน)
2. เลือก family tag ที่จะใช้
3. กด OK → Revit จะใส่แท็กให้ทุกชิ้นในมุมมองที่ยังไม่มีแท็ก

## 🎨 Symbol

| คำสั่ง | ใช้สำหรับ |
|---|---|
| Symbol | สัญลักษณ์ 2D ทั่วไป |
| Revision Cloud | เมฆแสดงจุดแก้ไข |
| Detail Group | กลุ่ม 2D ใช้ซ้ำได้ |
| Stair Path | ลูกศรเดินขึ้น/ลงบันได |

## ✅ Best Practices

!!! success "หลักการใส่มิติที่ดี"
    - ใส่มิติ **เรียงชั้น**: Overall → Major → Detail
    - มิติทุกเส้นต้อง **อ้างอิงจุดสำคัญ** (Grid / Wall Face / Centerline)
    - หลีกเลี่ยงการใส่มิติทับเส้นวัตถุ
    - ใช้ **EQ** เพื่อล็อกระยะให้เท่ากัน
    - **Pin Grid** ไว้ก่อนใส่มิติทั้งหมด

!!! danger "อย่าทำ"
    - อย่าใส่มิติบน Linked File โดยตรง — มิติจะหายเมื่อ unload link
    - อย่าใช้ **Text** แทน **Dimension** — ข้อมูลไม่อัปเดตอัตโนมัติ
    - อย่าใส่มิติใน 3D View — ทำได้แต่ไม่ควร
