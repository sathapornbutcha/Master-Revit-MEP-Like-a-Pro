# 🔧 ปัญหาที่พบบ่อย

รวมปัญหาที่เจอประจำในงาน Revit และวิธีแก้

## 🚪 Door/Window ไม่โผล่ในแปลน

**สาเหตุที่เป็นไปได้:**

1. **View Range** ไม่ครอบคลุมระดับชิ้นงาน → ตั้ง <kbd>V</kbd><kbd>R</kbd>
2. **Category ถูกปิด** ใน VG → <kbd>V</kbd><kbd>G</kbd> → ติ๊ก Doors/Windows
3. **Filter** ซ่อนอยู่ → ปิด Filter ใน VG → Filters
4. **Workset ปิด** → ตรวจ Worksets dialog
5. **Phase Filter** → ตรวจ Phase ของ element vs view

## 🧱 Wall ไม่ Join กัน

```
Modify → Join Geometry
```

ถ้ายัง Join ไม่ได้:

- ผนังคนละ **Function** (Exterior vs Interior) อาจไม่ Join อัตโนมัติ
- ผนัง **Structural vs Architectural** — ไม่ Join ข้าม category
- ใช้ **Disallow Join** ปุ่มเปิดไว้

แก้: คลิกที่ปลายผนัง → คลิกขวา → **Allow Join**

## 🔢 Schedule นับไม่ตรง

| ปัญหา | สาเหตุ | วิธีแก้ |
|---|---|---|
| นับเกิน | Element ซ้อนทับ | ใช้ `Highlight in Model` หา |
| นับขาด | Filter ใน Schedule | Schedule Properties → Filter |
| Phase ไม่ตรง | Phase Filter ผิด | ตั้ง Phase ใน Schedule Properties |
| Linked file ไม่นับ | ติ๊ก "Include elements in links" | Schedule Properties → Fields |

## 🎨 สีของ Element ผิดเพี้ยน

ลำดับ priority (สูง → ต่ำ):

1. **Override Graphics by Element** (RMB → Override...)
2. **Filter Override** ใน VG
3. **Worksets Color** (Worksets dialog)
4. **Phase Override**
5. **Object Style** (Manage → Object Styles)
6. **Material Color**

ตรวจที่ละชั้น

## 📏 Dimension หาย / เปลี่ยน

| สถานการณ์ | สาเหตุ |
|---|---|
| Dimension แสดง **`?`** | reference ถูกลบ |
| Dimension เปลี่ยนค่าเอง | element ถูกขยับ |
| Dimension หาย | reference ใน Linked file ที่ unload |

**แก้:** ลบ dimension เก่า → ใส่ใหม่

## 🔗 Link ไม่ขึ้น

```
Insert → Manage Links
```

| Status | ความหมาย | วิธีแก้ |
|---|---|---|
| **Loaded** | ใช้งานปกติ | — |
| **Unloaded** | ปิดชั่วคราว | Reload |
| **Not Found** | ไฟล์ย้ายตำแหน่ง | Reload From... → ชี้ path ใหม่ |
| **Local Copy** | สำเนาในเครื่อง | OK ถ้า Central อยู่ไกล |

## 🆔 Mark Duplicates

```
Warning: There are identical instances in the same place
```

ใช้ **pyRevit → Wipe → Find Duplicates** หรือ:

```
Manage → Inquiry → Review Warnings
```

จากนั้น `Show Element` → ลบหรือย้ายอันที่ซ้ำ

## 🌐 Model ช้าผิดปกติ

1. ปิด Linked Files ทั้งหมดชั่วคราว → เปิดทีละไฟล์ดูว่าอันไหนทำช้า
2. ปิด **Shadows / Lighting / Realistic View**
3. เปลี่ยน Detail Level เป็น **Coarse**
4. **Close Inactive Views**
5. ตรวจสอบขนาดไฟล์ → Compact + Purge

## 🚧 ไม่สามารถ Edit Element

ถ้าเลือก element แล้วเทาๆ ไม่ให้แก้:

| สาเหตุ | วิธีแก้ |
|---|---|
| **Pinned** | <kbd>U</kbd><kbd>P</kbd> Unpin ก่อน |
| **Locked Group** | Ungroup ก่อน |
| **In a Linked File** | เปิดไฟล์ link โดยตรง |
| **Workset borrowed by another user** | Request permission |
| **Worksharing Display: Owners** | ดูว่าใครถือ |

## 🪟 Section / Elevation Marker หาย

- ตรวจ **VG → Annotation Categories → Section Marks**
- ตรวจ **VG → Annotation Categories → Elevation Marks**
- Section ที่ markers อยู่นอก **Crop Region** จะไม่แสดง

## 💾 ไฟล์ Sync ไม่ได้

→ ดู [Sync & Workshare ขัดข้อง](sync-issues.md)
