const portfolioProjects = [
  {
    "id": 9,
    "title": {
      "th": "MODUERP",
      "en": "MODUERP"
    },
    "description": {
      "th": "ระบบ ERP แบบโมดูลที่ตั้งค่าตามแต่ละบริษัทได้ จัดการข้อมูลสินค้าและ SKU หน่วยนับและแพ็ก พร้อมงานรับเข้า–จ่ายออกผ่านโหมด PDA และพิมพ์ฉลาก QR สำหรับสินค้า ออกแบบให้ติดตั้งแบบ on-premise",
      "en": "A modular ERP configurable per company, with product and SKU management, units and packs, goods receipt and issue in PDA mode, and QR label printing. Designed for on-premises deployment."
    },
    "techStack": [
      "PHP",
      "Laravel",
      "Livewire",
      "PostgreSQL",
      "Tailwind CSS"
    ],
    "github": "",
    "liveDemo": ""
  },
  {
    "id": 1,
    "title": {
      "th": "Stockroom",
      "en": "Stockroom"
    },
    "description": {
      "th": "ระบบหลังบ้านที่อ่านข้อมูลจาก Express DBF ให้ทีมดูสต็อกพร้อมขาย ยอดขาย การคืนสินค้า และบัญชีรายเดือนผ่านเว็บ มีสิทธิ์ผู้ใช้และ Audit Log รันบน Windows Server ด้วย IIS",
      "en": "Internal web app for reviewing available stock, sales, returns, and monthly accounting from Express DBF. It includes user permissions and audit logs and runs on Windows Server with IIS."
    },
    "techStack": [
      "Laravel",
      "PHP",
      "SQLite",
      "Express DBF",
      "Windows Server",
      "IIS"
    ],
    "github": "",
    "liveDemo": ""
  },
  {
    "id": 2,
    "title": {
      "th": "Jod-Jai (จดใจ)",
      "en": "Jod-Jai (จดใจ)"
    },
    "description": {
      "th": "LINE Bot สำหรับบันทึกรายจ่ายผ่าน LINE OA ใช้ Tesseract OCR อ่านสลิป ให้ผู้ใช้ตรวจแล้วกดยืนยัน พร้อมสรุปรายจ่ายและ Export เป็น CSV",
      "en": "LINE OA expense bot that reads receipts with Tesseract OCR, asks users to review and confirm entries, and provides expense summaries and CSV export."
    },
    "techStack": [
      "Next.js",
      "TypeScript",
      "Supabase",
      "LINE Messaging API",
      "Tesseract.js"
    ],
    "github": "https://github.com/krittanonmss/Jod-Jai",
    "liveDemo": "https://jod-jai.vercel.app",
    "status": "active"
  },
  {
    "id": 3,
    "title": {
      "th": "Weather Farm / FarmWeather",
      "en": "Weather Farm / FarmWeather"
    },
    "capability": {
      "th": "ออกแบบ API และเชื่อมข้อมูลภายนอก",
      "en": "API design & data integration"
    },
    "description": {
      "th": "API สำหรับจัดการข้อมูลเกษตรกรและแปลงเพาะปลูก ดึงข้อมูลจาก TMD API เพื่อประเมินความเสี่ยงตามชนิดพืชและระยะเติบโต พร้อมแจ้งเตือนในระบบ",
      "en": "API for farmers and crop plots, integrating TMD weather data to assess risks by crop type and growth stage, with an in-app notification inbox."
    },
    "techStack": [
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Docker",
      "TMD API"
    ],
    "github": "https://github.com/krittanonmss/farmweather",
    "liveDemo": "",
    "status": ""
  },
  {
    "id": 4,
    "title": {
      "th": "PAPAIWAT",
      "en": "PAPAIWAT"
    },
    "capability": {
      "th": "พัฒนา CMS และระบบสิทธิ์",
      "en": "Content management & permissions"
    },
    "description": {
      "th": "CMS สำหรับจัดการข้อมูลวัด บทความ สื่อ และเมนู มี Page Builder และระบบกำหนดสิทธิ์ผู้ใช้",
      "en": "CMS for temple information, articles, media, menus and a page builder, with user permissions."
    },
    "techStack": [
      "Laravel",
      "MySQL",
      "Tailwind CSS",
      "Docker"
    ],
    "github": "https://github.com/krittanonmss/PAPAIWAT",
    "liveDemo": "",
    "status": "development"
  },
  {
    "id": 5,
    "title": {
      "th": "Focus — Todo List",
      "en": "Focus — Todo List"
    },
    "capability": {
      "th": "พัฒนาและทดสอบระบบ Full-stack",
      "en": "Full-stack development & testing"
    },
    "description": {
      "th": "แอปจัดการงานแบบ Full-stack แยก Frontend กับ Backend รองรับหลาย Workspace ค้นหาและกรองงานตามสถานะ บันทึกลง PostgreSQL ผ่าน REST API พร้อมทำ Validation และทดสอบทั้ง API กับ Browser",
      "en": "Full stack task manager with separate frontend and backend, multiple workspaces, search and status filters, persistent PostgreSQL storage through a REST API, validation, and API and browser tests."
    },
    "techStack": [
      "React",
      "TypeScript",
      "Vite",
      "AdonisJS",
      "Lucid ORM",
      "PostgreSQL",
      "Docker"
    ],
    "github": "https://github.com/krittanonmss/focus",
    "liveDemo": ""
  },
  {
    "id": 6,
    "title": {
      "th": "ICG_CV — Interactive 3D Portfolio",
      "en": "ICG_CV — Interactive 3D Portfolio"
    },
    "capability": {
      "th": "สร้างประสบการณ์ 3D บนเว็บ",
      "en": "Interactive 3D on the web"
    },
    "description": {
      "th": "พอร์ตแบบ Interactive 3D เปิดผลงานผ่านหนังสือในห้องและสลับแสงกลางวัน–กลางคืนได้ มีตัวอย่าง Canvas, โมเดล 3D, Lighting, Materials, Shaders และการโหลดไฟล์ OBJ",
      "en": "Interactive 3D portfolio room with clickable project books and day/night lighting, featuring canvas experiments, 3D models, lighting, materials, shaders and OBJ loading."
    },
    "techStack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Three.js",
      "Blender"
    ],
    "github": "https://github.com/krittanonmss/ICG_CV",
    "liveDemo": "https://krittanonmss.site/ICG_CV/"
  },
  {
    "id": 7,
    "title": {
      "th": "TableSchedule",
      "en": "TableSchedule"
    },
    "capability": {
      "th": "แปลงข้อความเป็นข้อมูลและสร้างตาราง",
      "en": "Text parsing & data visualization"
    },
    "description": {
      "th": "เว็บสร้างตารางเรียนจากข้อมูลรายวิชาที่คัดลอกมา เลือก Theme ได้ รองรับมือถือ และ Export เป็น PNG",
      "en": "Class schedule generator from pasted course information, with themes, mobile layouts and PNG export."
    },
    "techStack": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "github": "https://github.com/krittanonmss/TableSchedule",
    "liveDemo": "https://krittanonmss.site/TableSchedule/",
    "status": ""
  },
  {
    "id": 8,
    "title": {
      "th": "Personal Portfolio Website",
      "en": "Personal Portfolio Website"
    },
    "capability": {
      "th": "พัฒนาเว็บสองภาษาและ Deploy แบบ static",
      "en": "Bilingual static web development"
    },
    "description": {
      "th": "เว็บพอร์ตสองภาษาที่รวม Skills, ประสบการณ์, ผลงาน และ Resume",
      "en": "Bilingual portfolio showcasing skills, experience, projects and a downloadable resume."
    },
    "techStack": [
      "HTML",
      "CSS",
      "JavaScript",
      "GitHub Pages"
    ],
    "github": "https://github.com/krittanonmss/krittanonmss.github.io",
    "liveDemo": "https://krittanonmss.site/",
    "status": ""
  }
];
