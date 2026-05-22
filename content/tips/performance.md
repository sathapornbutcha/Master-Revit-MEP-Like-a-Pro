# ⚡ Performance & Model Health

วิธีดูแลโมเดล Revit ให้เปิด-ทำงานเร็ว ไม่ค้าง ไม่พัง

## 🩺 Health Check Routine

ทำสัปดาห์ละครั้ง:

- [ ] **Audit** ตอนเปิดไฟล์ — ตรวจไฟล์เสีย
- [ ] **Purge Unused** — ลบ Family/Type ที่ไม่ใช้
- [ ] **Compact Central** ตอน Sync
- [ ] ตรวจ **Warnings** — Solve อย่างน้อย 10 อันที่สำคัญ
- [ ] รัน **Interference Check** ระหว่าง discipline
- [ ] เช็ค **File Size** — ควรอยู่ใต้ 300 MB

## 🧹 Purge Unused

```
Manage → Settings → Purge Unused
```

ลบของที่ไม่ใช้:

- Family ขยะ
- Group ที่ไม่ได้ใช้
- View Template ที่ไม่ได้อ้างอิง
- Imported CAD ที่ลบไปแล้วแต่ยังหลงเหลือ

!!! tip "Purge 3 รอบ"
    บางอย่างต้อง purge หลายรอบเพราะ dependency
    - รอบ 1: ลบ Family
    - รอบ 2: ลบ Type ที่ขึ้นกับ Family ที่ถูกลบ
    - รอบ 3: ลบ Pattern/Material ที่ไม่ใช้แล้ว

## 🚨 Warnings Management

```
Manage → Inquiry → Review Warnings
```

| ประเภท Warning | ระดับร้ายแรง | ควรแก้ |
|---|---|---|
| Highlighted elements are joined but do not intersect | 🟡 | ตอนสุดท้าย |
| Wall is slightly off axis | 🟡 | ถ้าเยอะ |
| Duplicated mark values | 🔴 | ทันที |
| Identical instances in the same place | 🔴 | ทันที |
| Element is outside the view | 🟢 | ปล่อยได้ |
| Rooms not enclosed | 🔴 | ทันที (กระทบ schedule) |

!!! danger "Warnings เกิน 1000 อัน = ไฟล์ใกล้พัง"
    เริ่มแก้ตอน 100+ อย่าปล่อยถึง 1000

## 📊 File Size

### ขนาดที่เหมาะสม

| ประเภทไฟล์ | ขนาดที่ยอมรับได้ |
|---|---|
| Architectural | < 250 MB |
| Structural | < 150 MB |
| MEP (per discipline) | < 200 MB |
| Combined Federated | < 500 MB (Linked) |

### Compact

```
File → Save As → Project → Options → ☑ Compact File
```

ลดขนาดไฟล์ 20-40% ได้

### Save As ใหม่ทุกเดือน

```
File → Save As → V_YYYY-MM-DD.rvt
```

ไฟล์ใหม่จะเล็กลงเพราะ Revit clean up history

## 🔄 Linked Files Best Practice

### Unload Link ที่ไม่ใช้

```
Insert → Manage Links → เลือก link → Unload
```

ต่างจาก **Remove**: Unload ปิดชั่วคราว, Remove ลบทิ้ง

### Worksets สำหรับ Links

ใส่ทุก Linked File ใน Workset **`Linked Files`** เดี่ยวๆ — ปิดทั้งหมดในคลิกเดียวได้

### Overlay vs Attach

| Method | Re-link ใน Host ถัดไป? |
|---|---|
| **Overlay** | ❌ ไม่ link ต่อ |
| **Attach** | ✅ link ต่อให้อัตโนมัติ |

ส่วนใหญ่ใช้ **Overlay** เพื่อควบคุม link ในแต่ละไฟล์อย่างชัดเจน

## 🎨 Visibility คือพลัง

### ปิด Categories ที่ไม่ใช้ในมุมมอง

```
VG → Model Categories → ติ๊กออก
```

| Category | ปิดได้ถ้าทำงานสถาปัตย์ |
|---|---|
| Analytical Surfaces | ✅ |
| Structural Stiffeners | ✅ |
| Cable Trays | ✅ |
| Conduits | ✅ |
| MEP Fabrication Parts | ✅ |

### Detail Level

| Level | ใช้ใน |
|---|---|
| **Coarse** | ทำงานทั่วไป — เร็วที่สุด |
| **Medium** | Schematic Design |
| **Fine** | Construction Documents |

## 🚀 Hardware Recommendations

### ขั้นต่ำ

- **CPU**: i7 / Ryzen 7 (8+ core)
- **RAM**: 32 GB
- **GPU**: NVIDIA RTX 3060 / Quadro P2200 (4GB+ VRAM)
- **Storage**: SSD NVMe 1 TB
- **Monitor**: 2 × 27" QHD

### แนะนำสำหรับงานใหญ่

- **CPU**: i9 / Ryzen 9 (16+ core)
- **RAM**: 64-128 GB
- **GPU**: NVIDIA RTX 4070 / Quadro A4500
- **Storage**: NVMe Gen4 2 TB
- **Monitor**: 3 × 32" 4K

!!! tip "RAM > CPU > GPU"
    Revit ใช้ RAM เป็นหลัก — เพิ่ม RAM ก่อนเสมอ (ขั้นต่ำ 32 GB, แนะนำ 64 GB)

## 🩹 ไฟล์เสีย — สัญญาณเตือน

ถ้าเริ่มเจอ:

- เปิดไฟล์ช้าผิดปกติ (>5 นาที)
- Sync error บ่อย
- Crash ระหว่างทำงานบ่อย
- View บางตัวเปิดแล้ว Revit ค้าง

→ ดู [การกู้คืนไฟล์ที่เสียหาย](../troubleshooting/recovery.md)
