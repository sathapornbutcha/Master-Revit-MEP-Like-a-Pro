# 👥 Worksets & การทำงานเป็นทีม

Worksets คือระบบการแบ่งโมเดลใน Revit ให้ทีมหลายคนทำงานพร้อมกันได้ในไฟล์เดียว

## 🎯 หลักการทำงาน

```
                  Central File (บน Server)
                  ▲           ▲           ▲
            Sync  │           │   Sync    │  Sync
                  │           │           │
        ┌─────────┴───┐  ┌───┴───────┐  ┌┴──────────┐
        │  Local A    │  │  Local B  │  │  Local C  │
        │  (สถาปนิก)  │  │  (โครงสร้าง) │ │  (MEP)    │
        └─────────────┘  └───────────┘  └───────────┘
```

- **Central File** — ไฟล์ต้นฉบับบน shared drive
- **Local File** — สำเนาที่ผู้ใช้แต่ละคนเปิดทำงาน
- **Sync with Central** — ดันงานขึ้น + ดึงงานคนอื่นมา

## 🚀 การเริ่มต้นใช้ Worksets

### 1) เปิดใช้งาน Workshare

```
Collaborate → Worksets → Enable Worksharing
```

Revit จะสร้าง 2 Worksets ให้อัตโนมัติ:

- `Shared Levels and Grids` — สำหรับ Level + Grid
- `Workset1` — สำหรับวัตถุอื่นๆ ทั้งหมด

### 2) แบ่ง Workset ตาม discipline

```
Collaborate → Worksets → New
```

แนะนำให้มี:

| Workset | สำหรับ |
|---|---|
| `Shared Levels and Grids` | Level, Grid |
| `Architecture` | งานสถาปัตย์ทั้งหมด |
| `Structure` | งานโครงสร้าง |
| `MEP-Mechanical` | HVAC, Duct |
| `MEP-Electrical` | Power, Lighting, Conduit |
| `MEP-Plumbing` | Pipe, Sanitary, Sprinkler |
| `Linked Files` | Revit Links, CAD Links |
| `Site` | Topography, Property Lines |

### 3) Save As → Central File

```
File → Save As → Project
→ Options → Make this a Central Model
```

วางไฟล์ใน **network drive ที่ทุกคนเข้าถึงได้**

### 4) สมาชิกทีมเปิด Local File

เมื่อเปิด Central File จาก network:

- Revit จะถาม → ตอบ **Create New Local**
- ใช้งาน Local File เท่านั้น **อย่าแก้ Central โดยตรง!**

## 🔄 Sync with Central (SwC)

### คำสั่งที่ใช้

| คำสั่ง | ใช้เมื่อไหร่ |
|---|---|
| **Synchronize and Modify Settings** | Sync แบบเลือก option ได้ |
| **Synchronize Now** | Sync ทันทีด้วย setting เดิม |
| **Reload Latest** (<kbd>R</kbd><kbd>L</kbd>) | ดึงงานคนอื่นมาดู แต่ยังไม่ส่งของตัวเองขึ้น |

### มารยาทในการ Sync

!!! warning "Best Practice"
    - **Sync ทุก 30-60 นาที** เพื่อไม่ให้ conflict
    - **Relinquish Borrowed Elements** ทุกครั้งที่ Sync
    - **ห้าม Sync ตอนพักเที่ยง** — คนอื่นรอนาน
    - แจ้งทีมก่อน Sync ครั้งใหญ่ที่กระทบงานเยอะ

## 🤝 การยืม (Borrow) ชิ้นงาน

เมื่อคุณคลิก element ของ workset ที่คนอื่นถือไว้:

- Revit จะแจ้งว่า **"Element Borrowed"** → คุณ borrow ชั่วคราว
- หรือ **"Request Permission"** → ขออนุญาตคนที่ถือ workset

ใช้ <kbd>E</kbd><kbd>R</kbd> (Editing Requests) เพื่อดู/อนุมัติ request

## 🎨 มุมมองตาม Workset

ไปที่ `Visibility/Graphics → Worksets` เพื่อ:

- ซ่อน workset ที่ไม่เกี่ยวข้องในมุมมองนั้น
- เปลี่ยนสีตาม discipline (เช่น MEP = สีฟ้า, Structure = สีเทา)

## 🆘 แก้ปัญหา Worksets

| ปัญหา | วิธีแก้ |
|---|---|
| Sync ช้ามาก | ปิด workset ที่ไม่ใช้ก่อน Sync |
| ไฟล์ Central พัง | ใช้ `File → Open → Detach from Central` แล้ว Save as Central ใหม่ |
| คนอื่น Borrow ไว้นาน | ใช้ Editing Requests ขอคืน หรือคุยกันตรงๆ |
| Local File ใหญ่เกินไป | Save As → Local ใหม่ทุกสัปดาห์ |

→ ดูเพิ่มเติม: [Sync & Workshare ขัดข้อง](../troubleshooting/sync-issues.md)
