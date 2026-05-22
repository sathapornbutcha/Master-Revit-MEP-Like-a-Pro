# 🩹 การกู้คืนไฟล์ที่เสียหาย

ขั้นตอนเมื่อไฟล์ Revit เริ่มมีปัญหา ก่อนจะถึงจุดเปิดไม่ได้

## 🎯 ระดับความเสียหาย

| ระดับ | อาการ | วิธีแก้ |
|---|---|---|
| 🟢 Level 1 | Sync ช้า, View บางตัวเปิดช้า | Compact + Purge |
| 🟡 Level 2 | Crash ระหว่างทำงาน | Audit |
| 🟠 Level 3 | Open ไม่ได้ผ่าน Recent | Detach from Central |
| 🔴 Level 4 | Open ไม่ได้เลย | Workset by Workset Recovery |
| 💀 Level 5 | Critical Error ทุกครั้ง | Restore จาก Backup |

## 🟢 Level 1: Light Maintenance

### Compact

```
File → Save As → Project → Options → ☑ Compact File
```

ลดขนาดและล้าง history

### Purge Unused

```
Manage → Settings → Purge Unused → Check All → OK
```

รัน 2-3 รอบ จนกว่าจะไม่มีของให้ purge

### Close Inactive Views

```
View → Windows → Close Inactive
```

ปิด view ที่ไม่ใช้ — Revit เร็วขึ้นทันที

## 🟡 Level 2: Audit

```
File → Open → เลือกไฟล์ → ☑ Audit → Open
```

Audit ทำอะไรบ้าง:

- ตรวจ relationship ของ element
- แก้ orphan reference
- ลบ ghost element
- ปรับ schema ของไฟล์ให้ถูก

!!! warning "ทำกับ Central File เท่านั้น"
    Audit บน Local จะไม่มีผล — ต้องทำกับ Central แล้ว ให้คนอื่น Create New Local ใหม่

## 🟠 Level 3: Detach from Central

ถ้า Sync ไม่ได้ หรือ Central พัง:

```
File → Open → เลือก Central File → ☑ Detach from Central → ☑ Audit
```

ตัวเลือก:

- **Detach and Preserve Worksets** — เก็บ worksets ไว้
- **Detach and Discard Worksets** — ลบ worksets ทิ้ง (ใหม่หมด)

### หลัง Detach

1. ไฟล์จะเปิดเป็น "Detached" — แก้ทุกอย่างได้ แต่ Sync ไม่ได้
2. **Save As** → ตั้งชื่อใหม่ → ☑ **Make this a Central Model**
3. วางใน network drive ใหม่
4. ทีมสร้าง Local จากไฟล์นี้

## 🔴 Level 4: Workset Recovery

ถ้า Detach แล้วยัง open ไม่ได้:

```
File → Open → ☑ Detach + Specify
```

เปิดเฉพาะบาง Workset:

1. ติ๊กเฉพาะ Worksets ที่จำเป็น (Levels + Grids + 1 discipline)
2. Open
3. ค่อยๆ open workset อื่นใน `Worksets dialog`
4. ถ้า workset ใดที่ open แล้ว crash → workset นั้นเสีย → ดูข้อต่อไป

### กู้ Workset ที่เสีย

1. เปิดไฟล์โดย **ไม่** open workset ที่เสีย
2. Save As → ไฟล์ใหม่
3. **Copy/Paste** elements จาก backup file ของ workset นั้นเข้ามาใหม่

## 💀 Level 5: Restore from Backup

### Revit Backup Files

Revit สร้าง backup อัตโนมัติทุกครั้งที่ Save:

```
ProjectName.0001.rvt
ProjectName.0002.rvt
ProjectName.0003.rvt
```

จำนวน backup ตั้งใน:

```
File → Options → General → Maximum Backups = 5-20
```

### Restore

1. ปิด Revit
2. ไป folder ที่มี backup
3. เลือกตัวล่าสุดที่ใช้ได้ (เช่น `Project.0008.rvt`)
4. Rename: `Project.0008.rvt` → `Project_Recovery.rvt`
5. เปิดด้วย Revit + Audit

### Workshare Backup

Central File backup อยู่ในโฟลเดอร์:

```
ProjectName_backup\
├── Revit_temp\
├── 0001\
│   ├── ProjectName.rvt
│   └── ...
└── 0002\
```

แต่ละ folder ของ central คือ Sync ก่อนหน้า — ย้อนกลับได้ถึง 30+ sync

```
File → Open → Workshare Monitor (RestoreCentral.exe) — ใน SDK
```

หรือ:

```
File → Open → ☑ Restore Backup
```

## 🛡️ Prevention

### Local Backup ที่ดี

- **OneDrive / Google Drive / Dropbox**: sync `*.rvt` folder
- **External HDD**: weekly backup
- **NAS**: enterprise backup ทุก 1 ชั่วโมง

### Naming Strategy

```
Project_Central.rvt
Project_Central_BACKUP_2026-05-22.rvt   ← ก่อนทำงานใหญ่
Project_Central_BACKUP_BEFORE_UPGRADE.rvt
```

### Sync Strategy

- Sync ทุก **30 นาที**
- ก่อน Sync: Save Local + Reload Latest
- หลัง Sync: Relinquish All

## 🆘 ติดต่อ Autodesk Support

ถ้าทุกวิธีไม่ work:

1. รวบรวม **journal files** (.txt)
2. **Crash report** (.dmp)
3. **System Info** (Help → About Revit)
4. Submit ที่ [autodesk.com/support](https://www.autodesk.com/support)
