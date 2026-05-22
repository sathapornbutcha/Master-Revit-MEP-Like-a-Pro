# ✏️ Modify Commands

คำสั่งแก้ไขชิ้นงาน — ใช้ทุกวัน ทุก discipline จาก Ribbon Tab **Modify**

## 🔄 Geometry Modify

### Align — จัดแนว

```
Modify → Align (AL)
```

**วิธีใช้:**

1. กด <kbd>A</kbd><kbd>L</kbd>
2. คลิกเส้น/ผิวที่ต้องการ **อ้างอิง**
3. คลิกเส้น/ผิวที่ต้องการ **ขยับ**
4. (ทางเลือก) กด <kbd>L</kbd> เพื่อ **Lock** อัตโนมัติ

!!! tip
    `Align` ทำงานข้าม discipline ได้ — เช่น เอาท่อไปชนแนวฝ้าได้ทันที

### Move / Copy / Rotate

| คำสั่ง | คีย์ลัด | กดเสริม |
|---|---|---|
| Move | <kbd>M</kbd><kbd>V</kbd> | กด <kbd>Ctrl</kbd> ขณะลาก = Copy |
| Copy | <kbd>C</kbd><kbd>O</kbd> | ติ๊ก **Multiple** เพื่อ copy ต่อเนื่อง |
| Rotate | <kbd>R</kbd><kbd>O</kbd> | กด <kbd>Space</kbd> ก่อนวาง = หมุน 90° |

### Mirror — สะท้อนกระจก

| คำสั่ง | คีย์ลัด | ความหมาย |
|---|---|---|
| Mirror – Pick Axis | <kbd>M</kbd><kbd>M</kbd> | เลือกแกนที่มีอยู่แล้ว |
| Mirror – Draw Axis | <kbd>D</kbd><kbd>M</kbd> | วาดแกนสะท้อนใหม่ |

ติ๊ก **Copy** ใน Option Bar = สะท้อนแล้ว copy เหลือต้นฉบับด้วย

### Offset — คัดลอกขนาน

```
Modify → Offset (OF)
```

- **Numerical**: ระบุระยะ
- **Graphical**: ลากในจอเอง

### Trim / Extend

| คำสั่ง | คีย์ลัด | ลำดับคลิก |
|---|---|---|
| Trim/Extend to Corner | <kbd>T</kbd><kbd>R</kbd> | คลิก 2 ชิ้นที่ต้องการให้ชนกันเป็นมุม |
| Trim/Extend Single Element | — | คลิก ขอบเขต → คลิก ชิ้นที่ต้องตัด/ยืด |
| Trim/Extend Multiple Elements | — | คลิก ขอบเขต → ลากเลือก หลายชิ้น |

!!! danger "ระวัง! Trim บน Wall"
    การ Trim ผนังที่มีประตูหน้าต่างอาจทำให้ host หาย — ใช้ `Edit Wall Profile` แทนถ้าเป็นไปได้

### Split Element

```
Modify → Split (SL)
```

- คลิก 1 จุด = ตัดธรรมดา
- ติ๊ก **Delete Inner Segment** = ตัด 2 จุด ลบส่วนกลาง

### Array — สำเนาเรียง

```
Modify → Array (AR)
```

| โหมด | ใช้สำหรับ |
|---|---|
| **Linear Array** | เรียงเป็นแถวเส้นตรง |
| **Radial Array** | เรียงเป็นวงกลม |

ติ๊ก **Group and Associate** เพื่อให้ Array ปรับจำนวนได้ภายหลัง

### Scale

```
Modify → Scale (RE)
```

!!! note "Scale ทำงานกับวัตถุประเภทเดียวเท่านั้น"
    ใช้กับ Detail Component, Filled Region, Reference Plane, Imported CAD เท่านั้น
    **ไม่สามารถ Scale ผนัง พื้น เสา ฯลฯ**

### Pin / Unpin

| คำสั่ง | คีย์ลัด | ใช้สำหรับ |
|---|---|---|
| Pin | <kbd>P</kbd><kbd>N</kbd> | ล็อกชิ้นที่สำคัญ (Grid, Level, Linked File) |
| Unpin | <kbd>U</kbd><kbd>P</kbd> | ปลดล็อกเพื่อแก้ไข |

## 📋 Clipboard

| คำสั่ง | คีย์ลัด | ใช้สำหรับ |
|---|---|---|
| Cut | <kbd>Ctrl</kbd>+<kbd>X</kbd> | ตัดไป clipboard |
| Copy | <kbd>Ctrl</kbd>+<kbd>C</kbd> | คัดลอก |
| Paste | <kbd>Ctrl</kbd>+<kbd>V</kbd> | วาง |
| Paste — Aligned to Selected Levels | — | วางขึ้นหลายชั้นพร้อมกัน |
| Paste — Aligned to Selected Views | — | วาง 2D ลงหลายมุมมอง |

!!! tip "เทคนิคทอง"
    **Copy → Paste Aligned to Selected Levels** เป็นคำสั่งที่ทำให้คุณ Copy เสา/MEP/Family ข้ามชั้นได้ในคลิกเดียว — ประหยัดเวลามหาศาล!

## 🎨 Geometry Editing

| คำสั่ง | คีย์ลัด | ใช้สำหรับ |
|---|---|---|
| Paint | <kbd>P</kbd><kbd>T</kbd> | ทาสี/วัสดุที่ผิว |
| Split Face | <kbd>S</kbd><kbd>F</kbd> | แบ่งผิวเพื่อใช้วัสดุต่างกัน |
| Cope | <kbd>C</kbd><kbd>P</kbd> | บากขอบคานเหล็ก |
| Remove Coping | <kbd>R</kbd><kbd>C</kbd> | ยกเลิก Cope |
| Join Geometry | — | รวมผิวให้เป็นเนื้อเดียว |
| Cut Geometry | — | ตัดผิวออกจากกัน |
| Match Type Properties | <kbd>M</kbd><kbd>A</kbd> | คัดลอก Type ระหว่างวัตถุ |
| Create Similar | <kbd>C</kbd><kbd>S</kbd> | สร้างชิ้นเดียวกับที่เลือก |
