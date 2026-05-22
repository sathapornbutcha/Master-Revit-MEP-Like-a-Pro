# 🌐 System Browser & Circuits

System Browser คือเครื่องมือที่ทำให้คุณ "เห็น" ระบบ MEP ทั้งหมดในโปรเจกต์ในมุมมองเดียว

## 🔍 เปิด System Browser

```
View → User Interface → System Browser
```

หรือกด <kbd>Fn</kbd>+<kbd>9</kbd>

## 📊 โครงสร้าง System Browser

```
System Browser
├── Mechanical (HVAC)
│   ├── Supply Air
│   │   ├── AHU-01
│   │   │   ├── Duct 600x300
│   │   │   ├── Diffuser SA-01
│   │   │   └── ...
│   │   └── AHU-02
│   ├── Return Air
│   └── Exhaust Air
│
├── Piping
│   ├── Domestic Cold Water
│   ├── Domestic Hot Water
│   ├── Sanitary
│   └── Vent
│
├── Electrical
│   ├── Panel-A (LP-01)
│   │   ├── Circuit 1 — Lighting Office
│   │   ├── Circuit 3 — Receptacle Office
│   │   └── ...
│   └── Panel-B (LP-02)
│
└── Unassigned  ⚠️
```

!!! warning "Unassigned คือสัญญาณอันตราย"
    ถ้ามี element ใต้ **Unassigned** แสดงว่าไม่ได้เชื่อม system — โหลดจะไม่ถูกคำนวณ และไม่ปรากฏใน schedule

## 🛠️ การใช้งานพื้นฐาน

### 1) คลิกขวาที่ system → ดู options

- **Select on Sheet/View** — ไปดูในมุมมอง
- **Edit System** — เพิ่ม/ลบสมาชิก
- **Create Plan View** — สร้างมุมมองเฉพาะ system
- **Disconnect** — ปลดออกจาก system

### 2) Filter

แสดงเฉพาะ:

- **Discipline** (Mechanical / Electrical / Piping)
- **All** หรือ **Unassigned** เท่านั้น

### 3) Drag-and-Drop ไม่ได้!

System Browser ใช้เพื่อ **ดู** และ **เลือก** — ต้องไป edit ในมุมมองจริง

## ⚡ Electrical Circuits

### สร้าง Circuit

1. เลือก devices หลายชิ้น (Ctrl+Click)
2. คลิก **Modify | Electrical Fixtures → Power** (หรือ **Lighting**)
3. เลือก **Panel** + **Circuit Number**

### ตัวแปรของ Circuit

| Property | ความหมาย |
|---|---|
| **Apparent Load** | โหลดรวม (VA) |
| **True Load** | โหลดจริง (W) |
| **Voltage Drop** | แรงดันตก (%) |
| **Length** | ความยาวสาย |
| **Wire Size** | ขนาดสาย (auto จาก setting) |
| **Number of Poles** | 1, 2, หรือ 3 |

### Renumber Circuits

```
เลือก Panel → Modify | Electrical → Renumber Indexes (RI)
```

ปรับเลขวงจรให้เรียงใหม่หลังเพิ่ม/ลบ

## 📋 Panel Schedule

```
View → Panel Schedules
```

สร้าง schedule แสดงทุกวงจรของ panel ใดๆ — แสดงโดยอัตโนมัติเมื่อมีการสร้าง circuit

| Column ที่สำคัญ | คำอธิบาย |
|---|---|
| **CKT** | เลขวงจร |
| **Load Name** | ชื่อโหลด (auto จาก circuit) |
| **Trip** | ขนาด breaker |
| **Frame** | ขนาด case ของ breaker |
| **Poles** | จำนวน pole |
| **A / B / C** | โหลดแต่ละ phase (VA) |
| **Total Connected Load** | โหลดรวม |
| **Total Demand Load** | โหลด demand |

## 🧪 Check System Tools

| คำสั่ง | คีย์ลัด | ตรวจสอบ |
|---|---|---|
| Check Duct Systems | <kbd>D</kbd><kbd>C</kbd> | Duct ทุกชิ้นเชื่อม system, ไม่มี open end |
| Check Pipe Systems | <kbd>P</kbd><kbd>C</kbd> | Pipe ทุกชิ้นเชื่อม system |
| Check Circuits | <kbd>E</kbd><kbd>C</kbd> | Device ทุกชิ้นเชื่อม circuit |

## 🎯 Best Practice

!!! success "นิสัยที่ดีของ MEP Engineer"
    1. **เปิด System Browser ค้างไว้** เป็น dockable panel ด้านขวา
    2. **เช็ค Unassigned ทุกวัน** ก่อนเลิกงาน
    3. **ตั้งชื่อ Equipment เป็นมาตรฐาน** (AHU-01, FCU-2-1, P-CW-1)
    4. **ใช้ Color Filter** ตาม System Type ในทุกมุมมอง MEP
    5. **Run Interference Check** หลัง Sync ทุกครั้ง
