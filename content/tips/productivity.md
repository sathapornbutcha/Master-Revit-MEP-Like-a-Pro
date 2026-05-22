# 🚀 Productivity Hacks

เคล็ดลับเพิ่มความเร็วในการทำงาน Revit ที่ใช้ได้ทุกวัน

## ⌨️ คีย์ลัดทอง — ฝึกให้ได้

| คีย์ | คำสั่ง | ประหยัด/วัน |
|---|---|---|
| <kbd>Space</kbd> | พลิกทิศทางวัตถุก่อนวาง | 5 นาที |
| <kbd>Tab</kbd> | สลับเลือกวัตถุที่ทับกัน | 10 นาที |
| <kbd>S</kbd><kbd>E</kbd> | Snap to Endpoint | 5 นาที |
| <kbd>S</kbd><kbd>M</kbd> | Snap to Midpoint | 5 นาที |
| <kbd>S</kbd><kbd>I</kbd> | Snap to Intersection | 5 นาที |
| <kbd>R</kbd><kbd>P</kbd> | Reference Plane | — |
| <kbd>W</kbd><kbd>F</kbd> | Wireframe (ดูทะลุได้) | 3 นาที |

## 🎯 EQ — แบ่งเท่าๆ กันอัตโนมัติ

หลังใส่ Dimension หลายช่วง คลิก **EQ** บนเส้นมิติ → ทุกช่วงจะเท่ากันทันที

```
ก่อน: |--800--|--900--|--850--|--950--|
หลัง:  |--875--|--875--|--875--|--875--|  (EQ)
```

ใช้กับ:

- เสากระจายทั่วหน้าอาคาร
- ช่องหน้าต่าง
- ดวงโคม
- หัวจ่ายลม

## 📋 Aligned to Selected Levels/Views

```
Modify → Clipboard → Paste → Aligned to Selected Levels
```

**คัดลอกเสาขึ้นหลายชั้นในคลิกเดียว:**

1. เลือกเสาทั้งชั้น 1
2. <kbd>Ctrl</kbd>+<kbd>C</kbd>
3. **Paste → Aligned to Selected Levels** → เลือก Level 2-10
4. เสร็จ! 9 ชั้นในคลิกเดียว

## 🔄 Create Similar (CS)

```
Modify → Create Similar (CS)
```

แทนที่จะเปิด Tab → Wall → เลือก Type → วาด:
**คลิกผนังที่มีอยู่ → <kbd>C</kbd><kbd>S</kbd> → วาดต่อทันที**

## 🎨 Match Type Properties (MA)

```
Modify → Match Type Properties (MA)
```

1. <kbd>M</kbd><kbd>A</kbd>
2. คลิกชิ้น **ต้นแบบ**
3. คลิกชิ้นที่ต้องการ **เปลี่ยน type**

ผนัง 50 ผนังเปลี่ยน type พร้อมกันได้ในไม่กี่วินาที

## 🔍 Selection Tricks

### Filter Selection

หลังเลือกหลายชิ้น → **Modify → Filter** → ติ๊กเฉพาะ category ที่ต้องการ

### Select All Instances

- **In View** — เฉพาะมุมมองปัจจุบัน
- **In Entire Project** (<kbd>S</kbd><kbd>A</kbd>) — ทั้งโปรเจกต์

### Save Selection

```
Modify → Save Selection
```

ตั้งชื่อ → กลับมาใช้ใหม่ได้ที่ **Manage → Selection → Load**

## 👁️ View Tricks

### Selection Box (BX)

```
เลือก element → BX
```

สร้าง 3D View ที่ crop เฉพาะรอบ element ที่เลือก — ดูเฉพาะส่วนนั้นได้

### Section Box (Properties Panel ใน 3D View)

ติ๊ก **Section Box** → ได้กล่องตัดสำหรับ 3D View ใดๆ

### Temporary View Properties

```
View Control Bar → Temporary View Properties → Enable
```

ทดลองเปลี่ยน VG, Filter, Detail Level โดย **ไม่กระทบ View Template**
ต้องการ apply จริงค่อย **Convert Temporary Hide/Isolate to Permanent**

## 🪟 Multi-Monitor Workflow

```
View → Windows → Tile Views (WT)
```

แสดง 4 มุมมองพร้อมกัน (Plan + 2 Elevations + 3D)

- ลากเส้นในแปลน → เห็นผลใน elevation/3D ทันที
- เปลี่ยนความสูงผนังใน Properties → ทุกมุมมองอัปเดต

## 📐 Reference Plane (RP) เป็นเพื่อนสนิท

```
Architecture → Reference Plane (RP)
```

ใช้ RP เป็นไกด์:

- วาง column ที่จุดตัด RP
- ตั้ง work plane เพื่อวาด 3D
- snap วัตถุได้แม้นอก Grid

**Pin Reference Plane** หลังตั้งแล้ว — ป้องกันการขยับโดยไม่ตั้งใจ

## ⚡ Speed Tips ทั่วไป

!!! tip "10 นิสัยของผู้ใช้ Revit Pro"
    1. ปิด **Visibility** ของ category ที่ไม่ใช้ในมุมมอง → Revit เร็วขึ้น
    2. ใช้ **Detail Level: Coarse** ในระหว่างทำงาน — เปลี่ยน Fine แค่ตอน present
    3. **Close Inactive Views** เป็นนิสัย
    4. ตั้ง **View Templates** ไว้แต่แรก — ประหยัด overhead
    5. ใช้ **Worksets** กับ **Linked Models** ขนาด >100 MB
    6. **Purge Unused** ทุกสัปดาห์
    7. ปิด **Sun Path** ในมุมมองทั่วไป
    8. ใช้ **Wireframe** เพื่อวาดงานละเอียด
    9. ทำ **Save Local** ทุก 10 นาที, **Sync** ทุก 30 นาที
    10. **Pin Grids + Levels** ตั้งแต่ Setup โปรเจกต์
