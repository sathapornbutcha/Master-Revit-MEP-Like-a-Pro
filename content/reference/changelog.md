# 📝 Changelog

ประวัติการปรับปรุงเว็บไซต์ Revit & BIM Vault

## [1.0.0] — 2026-05-22

### 🎉 เปิดตัวอย่างเป็นทางการ

**ภาพรวม:**
ก่อตั้งคลังความรู้ Revit & BIM Vault สำหรับทีม BIM โดยใช้ MkDocs + Material theme พร้อมเนื้อหาเริ่มต้นครอบคลุม 7 หมวดหลัก

### Added

- ✨ หน้าแรกพร้อม Hero card และ Category Grid
- 📖 หมวด **Getting Started** (5 หน้า)
    - UI Tour
    - Project Setup
    - Keyboard Shortcuts (รวมคีย์ลัด 130+ ตัว)
    - Worksets & Workshare
- 🧰 หมวด **Core Commands** (5 หน้า)
    - Architectural
    - Structural
    - Modify
    - Annotate
    - View & Visibility
- 🔧 หมวด **MEP & Systems** (6 หน้า)
    - Mechanical (HVAC)
    - Electrical
    - Conduits & Cable Tray
    - Plumbing & Sprinkler
    - System Browser
    - MEP Settings
- 🤖 หมวด **Automation** (5 หน้า)
    - Dynamo Basics
    - Dynamo Workflows (10 graph สำเร็จรูป)
    - Python Scripting
    - pyRevit
    - Revit API
- 💡 หมวด **Tips & Tricks** (3 หน้า)
    - Productivity Hacks
    - Performance & Model Health
    - Family Best Practices
- 🔧 หมวด **Troubleshooting** (4 หน้า)
    - Common Issues
    - Warnings & Errors
    - Recovery
    - Sync & Workshare
- 📚 หมวด **Reference** (3 หน้า)
    - Glossary (60+ คำศัพท์)
    - Resources (เว็บไซต์, YouTube, หนังสือ)
    - Changelog

### Theme & UX

- 🎨 Custom CSS theme — soft peach/orange gradients
- 🌓 Light/Dark mode toggle
- 🇹🇭 รองรับภาษาไทยเต็มรูปแบบ (font Prompt)
- 🔍 Search ครอบคลุมทุกหน้า
- 📱 Responsive — Desktop, Tablet, Mobile
- ⌨️ Code Copy buttons
- 🎯 Sticky navigation tabs
- 🍞 Breadcrumb navigation

### Tech Stack

- MkDocs Material 9.5+
- Python Virtual Environment
- pymdown-extensions
- mkdocs-glightbox (image zoom)
- Ready for GitHub Pages deployment

---

## Roadmap

### [1.1] — มิถุนายน 2026 (วางแผน)

- [ ] เพิ่มหมวด **Schedules & Quantity Takeoff**
- [ ] เพิ่มหมวด **Sheets & Title Blocks**
- [ ] เพิ่ม Dynamo Graph ตัวอย่างให้ดาวน์โหลด (.dyn)
- [ ] เพิ่ม Family Templates ตัวอย่าง (.rfa)
- [ ] อัปเดต Keyboard Shortcuts สำหรับ Revit 2026

### [1.2] — สิงหาคม 2026 (วางแผน)

- [ ] หมวด **Rendering & Visualization**
- [ ] หมวด **Energy Analysis**
- [ ] หมวด **Coordination with Navisworks**
- [ ] Video tutorials embed

### [2.0] — ปลายปี 2026 (วางแผน)

- [ ] รองรับหลายภาษา (TH + EN)
- [ ] Internal Search อัจฉริยะ
- [ ] User comments + feedback
- [ ] Integration กับ Confluence/Notion

---

## วิธีร่วมพัฒนา

ทีม BIM สามารถส่งเนื้อหาเพิ่มเติมได้:

1. Fork repo ใน GitHub
2. แก้ไขไฟล์ `.md` ที่ต้องการ
3. Pull Request → reviewer ตรวจ
4. Merge → auto-deploy

หรือแจ้งทาง Slack channel `#bim-knowledge-base`

---

!!! info "Versioning Convention"
    เราใช้ [Semantic Versioning](https://semver.org/):

    - **MAJOR.MINOR.PATCH**
    - **MAJOR**: เปลี่ยนโครงสร้างใหญ่
    - **MINOR**: เพิ่มหมวด/หน้า
    - **PATCH**: แก้ typo, อัปเดตเล็กๆ
