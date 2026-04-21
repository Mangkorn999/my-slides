import { useState, useEffect, useCallback } from "react";

const slides = [  {    id: 1,    chapter: "บทนำ",    type: "cover",    title: "Backend คืออะไร?",    subtitle: "เข้าใจ Backend ตั้งแต่ศูนย์",    content: null,    bg: "from-blue-900 to-indigo-950",  },  {    id: 2,    chapter: "บทนำ",    type: "concept",    title: "Frontend vs Backend",    subtitle: "แบ่งหน้าที่กันชัดเจน",    content: {      type: "compare",      left: {        label: "💻 Frontend",        color: "border-blue-400 bg-blue-900/30",        textColor: "text-blue-300",        items: [          "สิ่งที่ผู้ใช้มองเห็น",          "React, HTML, CSS",          "รันใน Browser",          "Port 5173",          "ส่ง request ไป backend",        ],
      },
      right: {
        label: "⚙️ Backend",
        color: "border-orange-400 bg-orange-900/30",
        textColor: "text-orange-300",
        items: [
          "สมองของระบบ",
          "Bun + Hono + TypeScript",
          "รันบน Server",
          "Port 3000",
          "รับ request → ประมวลผล → ตอบกลับ",
        ],
      },
    },
    bg: "from-gray-900 to-gray-950",
  },
  {
    id: 3,
    chapter: "บทนำ",
    type: "concept",
    title: "โครงสร้าง Backend โปรเจกต์นี้",
    subtitle: "มีกี่ชั้น แต่ละชั้นทำอะไร",
    content: {
      type: "layers",
      items: [
        { icon: "🌐", label: "Browser / Frontend", desc: "ส่ง HTTP Request มา", color: "bg-gray-700" },
        { icon: "🚦", label: "index.ts", desc: "เปิด server รับ request แจกไป route ถูกต้อง", color: "bg-purple-700" },
        { icon: "🛡️", label: "Middleware", desc: "ตรวจสอบสิทธิ์ก่อนให้เข้า route", color: "bg-yellow-700" },
        { icon: "📡", label: "Routes", desc: "Logic หลัก: auth, urls, analytics, notifications", color: "bg-red-700" },
        { icon: "🔧", label: "Utils", desc: "ฟังก์ชันช่วย: JWT, errors, notifications", color: "bg-green-700" },
        { icon: "🗄️", label: "Database (PostgreSQL)", desc: "เก็บข้อมูลจริงผ่าน Drizzle ORM", color: "bg-blue-700" },
      ],
    },
    bg: "from-gray-900 to-gray-950",
  },
  {
    id: 4,
    chapter: "Database",
    type: "cover-chapter",
    title: "🗄️ Database",
    subtitle: "ข้อมูลอยู่ที่ไหน? โครงสร้างเป็นยังไง?",
    content: null,
    bg: "from-blue-950 to-cyan-950",
  },
  {
    id: 5,
    chapter: "Database",
    type: "concept",
    title: "4 ตารางหลักของระบบ",
    subtitle: "แต่ละตารางเก็บข้อมูลอะไร",
    content: {
      type: "cards",
      items: [
        { icon: "👤", label: "users", desc: "ข้อมูลผู้ใช้ทั้งหมด: ชื่อ, email, password_hash", color: "border-blue-400 bg-blue-900/20", textColor: "text-blue-300" },
        { icon: "🔗", label: "urls", desc: "short link ทุกอัน: original_url, short_code, เจ้าของ", color: "border-green-400 bg-green-900/20", textColor: "text-green-300" },
        { icon: "👆", label: "clicks", desc: "ทุกการคลิก: เวลา, IP, device, ประเทศ, referer", color: "border-orange-400 bg-orange-900/20", textColor: "text-orange-300" },
        { icon: "🔔", label: "notifications", desc: "การแจ้งเตือนของผู้ใช้แต่ละคน", color: "border-purple-400 bg-purple-900/20", textColor: "text-purple-300" },
      ],
    },
    bg: "from-gray-900 to-gray-950",
  },
  {
    id: 6,
    chapter: "Database",
    type: "concept",
    title: "ความสัมพันธ์ระหว่างตาราง",
    subtitle: "ตารางเชื่อมกันด้วย Foreign Key",
    content: {
      type: "relation",
      items: [
        { from: "users", to: "urls", label: "1 user → หลาย urls", color: "text-green-400" },
        { from: "urls", to: "clicks", label: "1 url → หลาย clicks", color: "text-orange-400" },
        { from: "users", to: "notifications", label: "1 user → หลาย notifications", color: "text-purple-400" },
      ],
      note: "Foreign Key = เลข id ของตารางอื่นที่เอามาอ้างอิง",
    },
    bg: "from-gray-900 to-gray-950",
  },
  {
    id: 7,
    chapter: "Database",
    type: "code",
    title: "Drizzle ORM คืออะไร?",
    subtitle: "เขียน TypeScript แทน SQL ดิบ",
    content: {
      type: "code-compare",
      left: {
        label: "❌ SQL ดิบ (อันตราย)",
        code: "-- เสี่ยง SQL Injection\nSELECT * FROM users\nWHERE email = '${req.body.email}'",
      },
      right: {
        label: "✅ Drizzle ORM (ปลอดภัย)",
        code: "// TypeScript + type-safe\ndb.select()\n  .from(users)\n  .where(eq(users.email, email))",
      },
    },
    bg: "from-gray-900 to-gray-950",
  },
  {
    id: 8,
    chapter: "Authentication",
    type: "cover-chapter",
    title: "🔐 Authentication",
    subtitle: "ระบบพิสูจน์ตัวตน — ใครคือคุณ?",
    content: null,
    bg: "from-green-950 to-emerald-950",
  },
  {
    id: 9,
    chapter: "Authentication",
    type: "concept",
    title: "JWT คืออะไร?",
    subtitle: "JSON Web Token — กุญแจดิจิทัล",
    content: {
      type: "jwt",
      parts: [
        { label: "Header", color: "text-red-400 bg-red-900/30 border-red-500", desc: "บอกว่าใช้ algorithm อะไร เช่น HS256", value: "eyJhbGciOiJIUzI1NiJ9" },
        { label: "Payload", color: "text-yellow-400 bg-yellow-900/30 border-yellow-500", desc: "เก็บข้อมูล เช่น userId, email, หมดอายุเมื่อไหร่", value: "eyJ1c2VySWQiOjQyfQ" },
        { label: "Signature", color: "text-blue-400 bg-blue-900/30 border-blue-500", desc: "ลายเซ็น ป้องกันการปลอมแปลง ใช้ JWT_SECRET", value: "SflKxwRJSMeKKF2QT4fw" },
      ],
      note: "JWT ไม่ได้เข้ารหัส แต่มีลายเซ็น — ถ้าปลอมจะตรวจพบทันที",
    },
    bg: "from-gray-900 to-gray-950",
  },
  {
    id: 10,
    chapter: "Authentication",
    type: "concept",
    title: "bcrypt คืออะไร?",
    subtitle: "เข้ารหัส password ก่อนเก็บ DB",
    content: {
      type: "bcrypt",
      steps: [
        { icon: "📝", label: "password ต้นฉบับ", value: '"mypassword123"', color: "text-white" },
        { icon: "⚙️", label: "bcrypt.hash(password, 10)", value: "saltRounds = 10 → ยิ่งมาก ยิ่งปลอดภัย แต่ช้ากว่า", color: "text-yellow-300" },
        { icon: "🔒", label: "hash ที่ได้", value: '"$2b$10$X9mK2jd...abc"', color: "text-green-300" },
      ],
      compare: {
        wrong: "เก็บ password ตรงๆ → ถ้า DB หลุด ทุกคนโดน",
        right: "เก็บ hash → ถึงหลุด ก็ไม่รู้ password จริง",
      },
      note: "bcrypt.compare() เปรียบเทียบ password กับ hash ได้ แต่ถอดรหัสไม่ได้",
    },
    bg: "from-gray-900 to-gray-950",
  },
  {
    id: 11,
    chapter: "Authentication",
    type: "flow-slide",
    title: "Flow: สมัครสมาชิก",
    subtitle: "ตั้งแต่กดปุ่ม Register จนได้ JWT",
    content: {
      type: "flow",
      steps: [
        { icon: "💻", actor: "Frontend", action: "POST /api/auth/register\n{ email, username, password }", color: "border-gray-500 bg-gray-800/50" },
        { icon: "🌐", actor: "CORS Middleware", action: "ตรวจว่า request มาจาก origin ที่อนุญาต", color: "border-yellow-500 bg-yellow-900/20" },
        { icon: "📡", actor: "auth.ts", action: "ตรวจ input ครบไหม? email ซ้ำไหม?", color: "border-red-500 bg-red-900/20" },
        { icon: "🔒", actor: "bcrypt", action: "hash password → '$2b$10$...'", color: "border-orange-500 bg-orange-900/20" },
        { icon: "🗄️", actor: "PostgreSQL", action: "INSERT user ลง table users", color: "border-blue-500 bg-blue-900/20" },
        { icon: "🔑", actor: "jwt.ts", action: "signToken({ userId, email }) → JWT", color: "border-green-500 bg-green-900/20" },
        { icon: "💻", actor: "Frontend", action: "รับ JWT → เก็บ localStorage → redirect Dashboard", color: "border-gray-500 bg-gray-800/50" },
      ],
    },
    bg: "from-gray-900 to-gray-950",
  },
  {
    id: 12,
    chapter: "Authentication",
    type: "flow-slide",
    title: "Flow: เข้าสู่ระบบ",
    subtitle: "ตั้งแต่กด Login จนเข้า Dashboard",
    content: {
      type: "flow",
      steps: [
        { icon: "💻", actor: "Frontend", action: "POST /api/auth/login\n{ email, password }", color: "border-gray-500 bg-gray-800/50" },
        { icon: "📡", actor: "auth.ts", action: "ค้นหา user จาก email ใน DB", color: "border-red-500 bg-red-900/20" },
        { icon: "🔒", actor: "bcrypt.compare()", action: "เปรียบเทียบ password กับ hash\n→ true ✅ หรือ false ❌", color: "border-orange-500 bg-orange-900/20" },
        { icon: "🔑", actor: "jwt.ts", action: "สร้าง JWT หมดอายุ 7 วัน", color: "border-green-500 bg-green-900/20" },
        { icon: "💻", actor: "Frontend", action: "รับ token → เก็บ → ไป Dashboard", color: "border-gray-500 bg-gray-800/50" },
      ],
    },
    bg: "from-gray-900 to-gray-950",
  },
  {
    id: 13,
    chapter: "Authentication",
    type: "concept",
    title: "Middleware ตรวจ JWT",
    subtitle: "ยาม รปภ. ที่ยืนหน้าทุก Protected Route",
    content: {
      type: "code-explain",
      code: `// middleware/auth.ts
app.use('/api/*', async (c, next) => {
  // 1. อ่าน token จาก header
  const authHeader = c.req.header("Authorization")
  const token = authHeader?.replace("Bearer ", "")
  
  // 2. ถ้าไม่มี token → ไม่ให้เข้า
  if (!token) return c.json({ error: "Unauthorized" }, 401)
  
  // 3. ตรวจว่า token ถูกต้องไหม
  const decoded = verifyToken(token)
  
  // 4. ถ้าถูก → ส่งข้อมูล user ต่อ
  c.set("user", decoded)
  
  await next() // ผ่านเข้า route ต่อไป
})`,
      points: [
        "ทุก route /api/* จะผ่านตัวนี้ก่อน",
        "ถ้าไม่มีหรือ token ผิด → ตอบ 401 ทันที",
        "ถ้าถูกต้อง → route นั้นจะรู้ว่า user คือใคร",
      ],
    },
    bg: "from-gray-900 to-gray-950",
  },
  {
    id: 14,
    chapter: "URL Shortener",
    type: "cover-chapter",
    title: "🔗 URL Shortener",
    subtitle: "หัวใจหลักของโปรเจกต์",
    content: null,
    bg: "from-purple-950 to-violet-950",
  },
  {
    id: 15,
    chapter: "URL Shortener",
    type: "concept",
    title: "nanoid คืออะไร?",
    subtitle: "ตัวสร้าง short code 6 ตัวอักษร",
    content: {
      type: "nanoid",
      examples: ["xK9mPq", "aB3rTz", "Yw7nQs", "mP2kLx"],
      points: [
        "สุ่ม 6 ตัวอักษร a-z A-Z 0-9",
        "มี combination ได้ถึง 56 พันล้านแบบ",
        "โอกาสซ้ำน้อยมาก แต่ก็เช็กทุกครั้ง",
        "สั้น จำง่าย แชร์ง่าย",
      ],
      note: "ถ้าชน (collision) → สร้างใหม่จนกว่าจะไม่ซ้ำ",
    },
    bg: "from-gray-900 to-gray-950",
  },
  {
    id: 16,
    chapter: "URL Shortener",
    type: "flow-slide",
    title: "Flow: สร้าง Short Link",
    subtitle: "ตั้งแต่ส่ง URL จนได้ short link",
    content: {
      type: "flow",
      steps: [
        { icon: "💻", actor: "Frontend", action: "POST /api/urls + JWT\n{ original_url, title, custom_alias? }", color: "border-gray-500 bg-gray-800/50" },
        { icon: "🛡️", actor: "Auth Middleware", action: "ตรวจ JWT → ดึง userId ออกมา", color: "border-yellow-500 bg-yellow-900/20" },
        { icon: "🎲", actor: "nanoid(6)", action: "สร้าง short_code เช่น 'xK9mPq'", color: "border-purple-500 bg-purple-900/20" },
        { icon: "🔍", actor: "urls.ts", action: "เช็ค collision — ซ้ำในDB ไหม?", color: "border-red-500 bg-red-900/20" },
        { icon: "🗄️", actor: "PostgreSQL", action: "INSERT urls\n{ user_id, original_url, short_code }", color: "border-blue-500 bg-blue-900/20" },
        { icon: "💻", actor: "Frontend", action: 'รับ short_url: "http://localhost:3000/xK9mPq"', color: "border-gray-500 bg-gray-800/50" },
      ],
    },
    bg: "from-gray-900 to-gray-950",
  },
  {
    id: 17,
    chapter: "URL Shortener",
    type: "flow-slide",
    title: "Flow: คนกด Short Link",
    subtitle: "สิ่งที่เกิดขึ้นใน < 100ms",
    content: {
      type: "flow",
      steps: [
        { icon: "🌍", actor: "Browser (ทุกคน)", action: "GET /xK9mPq — ไม่ต้อง login", color: "border-gray-500 bg-gray-800/50" },
        { icon: "🔍", actor: "redirect.ts", action: "ค้นหา xK9mPq ใน urls table", color: "border-red-500 bg-red-900/20" },
        { icon: "✅", actor: "redirect.ts", action: "ตรวจ: is_active? ยังไม่ expires_at?", color: "border-red-500 bg-red-900/20" },
        { icon: "📊", actor: "redirect.ts", action: "parse User-Agent → device_type\n(mobile / desktop / tablet)", color: "border-red-500 bg-red-900/20" },
        { icon: "🗄️", actor: "PostgreSQL", action: "INSERT clicks\n{ url_id, ip, device, country, clicked_at }", color: "border-blue-500 bg-blue-900/20" },
        { icon: "↩️", actor: "Backend", action: "HTTP 302 → Location: original_url", color: "border-green-500 bg-green-900/20" },
        { icon: "🌍", actor: "Browser", action: "เปิดหน้าเว็บจริงอัตโนมัติ", color: "border-gray-500 bg-gray-800/50" },
      ],
    },
    bg: "from-gray-900 to-gray-950",
  },
  {
    id: 18,
    chapter: "Analytics",
    type: "cover-chapter",
    title: "📊 Analytics",
    subtitle: "ข้อมูลคลิกถูกสรุปกลายเป็นกราฟได้ยังไง",
    content: null,
    bg: "from-pink-950 to-rose-950",
  },
  {
    id: 19,
    chapter: "Analytics",
    type: "concept",
    title: "ข้อมูลมาจากตาราง clicks",
    subtitle: "ทุกคลิกเก็บไว้เป็น record",
    content: {
      type: "table-preview",
      headers: ["url_id", "clicked_at", "device", "country", "referer"],
      rows: [
        ["101", "2026-04-21 08:10", "mobile", "Thailand", "facebook.com"],
        ["101", "2026-04-21 08:15", "desktop", "Japan", "google.com"],
        ["101", "2026-04-21 09:00", "mobile", "Thailand", "direct"],
        ["102", "2026-04-21 09:30", "tablet", "USA", "twitter.com"],
      ],
      note: "analytics.ts จะ query ตารางนี้แล้ว GROUP BY เพื่อสรุป",
    },
    bg: "from-gray-900 to-gray-950",
  },
  {
    id: 20,
    chapter: "Analytics",
    type: "code",
    title: "Query สรุปข้อมูลเป็นกราฟ",
    subtitle: "GROUP BY คือเครื่องมือสรุปข้อมูล",
    content: {
      type: "code-list",
      items: [
        {
          label: "🥧 Pie Chart — Device Type",
          code: "SELECT device_type, COUNT(*) as count\nFROM clicks WHERE url_id = 101\nGROUP BY device_type\n-- mobile: 1100, desktop: 620, tablet: 122",
        },
        {
          label: "🗺️ Bar Chart — Country",
          code: "SELECT country, COUNT(*) as count\nFROM clicks WHERE url_id = 101\nGROUP BY country ORDER BY count DESC\n-- Thailand: 1500, Japan: 200, ...",
        },
        {
          label: "📈 Line Chart — Traffic ราย 7 วัน",
          code: "SELECT DATE(clicked_at) as date, COUNT(*) as count\nFROM clicks WHERE url_id = 101\nGROUP BY DATE(clicked_at)\n-- 2026-04-15: 250, 04-16: 310, ...",
        },
      ],
    },
    bg: "from-gray-900 to-gray-950",
  },
  {
    id: 21,
    chapter: "Analytics",
    type: "flow-slide",
    title: "Flow: ดู Analytics",
    subtitle: "จาก DB ถึงกราฟบนหน้าจอ",
    content: {
      type: "flow",
      steps: [
        { icon: "💻", actor: "AnalyticsPage.jsx", action: "GET /api/analytics/101 + JWT", color: "border-gray-500 bg-gray-800/50" },
        { icon: "🛡️", actor: "Auth Middleware", action: "ตรวจ JWT + ตรวจว่าลิงก์เป็นของ user นี้จริงไหม", color: "border-yellow-500 bg-yellow-900/20" },
        { icon: "📡", actor: "analytics.ts", action: "Query clicks GROUP BY device, country, date", color: "border-red-500 bg-red-900/20" },
        { icon: "🗄️", actor: "PostgreSQL", action: "ส่งข้อมูลดิบกลับมา", color: "border-blue-500 bg-blue-900/20" },
        { icon: "📡", actor: "analytics.ts", action: "รวม response เป็น JSON เดียว", color: "border-red-500 bg-red-900/20" },
        { icon: "📊", actor: "Recharts", action: "วาด DeviceChart, CountryChart, TrafficChart", color: "border-pink-500 bg-pink-900/20" },
      ],
    },
    bg: "from-gray-900 to-gray-950",
  },
  {
    id: 22,
    chapter: "PSU OAuth",
    type: "cover-chapter",
    title: "🎓 PSU OAuth SSO",
    subtitle: "Login ด้วย PSU Passport โดยไม่ต้องสมัครใหม่",
    content: null,
    bg: "from-indigo-950 to-blue-950",
  },
  {
    id: 23,
    chapter: "PSU OAuth",
    type: "flow-slide",
    title: "Flow: PSU OAuth Login",
    subtitle: "OAuth 2.0 Authorization Code Flow",
    content: {
      type: "flow",
      steps: [
        { icon: "💻", actor: "LoginPage.jsx", action: "คลิก 'Login with PSU Passport'\n→ redirect ไป passport.psu.ac.th", color: "border-gray-500 bg-gray-800/50" },
        { icon: "🎓", actor: "PSU Passport Server", action: "ผู้ใช้ login ด้วยรหัสนักศึกษา\nเราไม่เห็น password เลย", color: "border-indigo-500 bg-indigo-900/20" },
        { icon: "↩️", actor: "PSU Server", action: "redirect กลับ /callback?code=abc123xyz", color: "border-indigo-500 bg-indigo-900/20" },
        { icon: "💻", actor: "CallbackPage.jsx", action: "รับ code จาก URL → ส่งไป backend", color: "border-gray-500 bg-gray-800/50" },
        { icon: "📡", actor: "auth.ts", action: "แลก code → access_token → user info", color: "border-red-500 bg-red-900/20" },
        { icon: "🗄️", actor: "PostgreSQL", action: "Upsert user (มีแล้ว update / ไม่มี insert)", color: "border-blue-500 bg-blue-900/20" },
        { icon: "🔑", actor: "jwt.ts", action: "สร้าง JWT → ส่งกลับ frontend", color: "border-green-500 bg-green-900/20" },
        { icon: "💻", actor: "Frontend", action: "เก็บ JWT → redirect Dashboard", color: "border-gray-500 bg-gray-800/50" },
      ],
    },
    bg: "from-gray-900 to-gray-950",
  },
  {
    id: 24,
    chapter: "สรุป",
    type: "cover-chapter",
    title: "🎯 สรุปทั้งหมด",
    subtitle: "ทบทวนสิ่งที่ได้เรียนรู้",
    content: null,
    bg: "from-emerald-950 to-teal-950",
  },
  {
    id: 25,
    chapter: "สรุป",
    type: "concept",
    title: "Backend นี้ทำอะไรได้บ้าง",
    subtitle: "ทบทวนด้วย 7 หัวข้อ",
    content: {
      type: "summary",
      items: [
        { icon: "👤", label: "Authentication", desc: "สมัคร / ล็อกอิน / PSU OAuth ด้วย JWT + bcrypt", color: "text-green-400" },
        { icon: "🔗", label: "Short URL", desc: "สร้าง short code ด้วย nanoid, ตรวจ collision", color: "text-blue-400" },
        { icon: "↩️", label: "Redirect", desc: "รับ short code → บันทึก click → redirect", color: "text-orange-400" },
        { icon: "📊", label: "Analytics", desc: "query GROUP BY device/country/date → กราฟ", color: "text-pink-400" },
        { icon: "🔔", label: "Notifications", desc: "แจ้งเตือนผู้ใช้ผ่านระบบ in-app", color: "text-purple-400" },
        { icon: "🛡️", label: "Middleware", desc: "ตรวจ JWT ก่อนเข้าทุก protected route", color: "text-yellow-400" },
        { icon: "🗄️", label: "Database", desc: "4 ตาราง + Drizzle ORM + PostgreSQL", color: "text-cyan-400" },
      ],
    },
    bg: "from-gray-900 to-gray-950",
  },
  {
    id: 26,
    chapter: "สรุป",
    type: "cover",
    title: "🎉 จบบทเรียน Backend!",
    subtitle: "ขั้นต่อไป: ลองอ่านโค้ดจริงทีละไฟล์",
    content: {
      type: "next",
      items: [
        "📁 db/schema.ts — ดูโครงสร้างตาราง",
        "📁 middleware/auth.ts — ดูการตรวจ JWT",
        "📁 routes/auth.ts — ดู register/login จริง",
        "📁 routes/redirect.ts — ดูการบันทึก click",
        "📁 routes/analytics.ts — ดู GROUP BY query",
      ],
    },
    bg: "from-blue-900 to-indigo-950",
  },
];

const chapters = [...new Set(slides.map((s) => s.chapter))];

export default function App() {
  const [current, setCurrent] = useState(0);
  const [showNav, setShowNav] = useState(false);

  const prev = useCallback(() => setCurrent((c) => Math.max(0, c - 1)), []);
  const next = useCallback(() => setCurrent((c) => Math.min(slides.length - 1, c + 1)), []);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next();
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") prev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [next, prev]);

  const slide = slides[current];
  const progress = ((current + 1) / slides.length) * 100;

  return (
    <div className={`min-h-screen bg-gradient-to-br ${slide.bg} text-white flex flex-col transition-all duration-500`}>
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 py-3 bg-black/30 backdrop-blur border-b border-white/10">
        <div className="flex items-center gap-3">
          <button onClick={() => setShowNav(!showNav)} className="text-gray-400 hover:text-white text-sm transition-colors">☰</button>
          <span className="text-xs text-gray-400 font-mono">
            Backend Course — <span className="text-white">{slide.chapter}</span>
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-500 font-mono">{current + 1} / {slides.length}</span>
          <div className="w-24 h-1 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-white/60 rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      {/* Slide Navigator */}
      {showNav && (
        <div className="absolute top-12 left-0 w-64 bg-gray-900/95 backdrop-blur border-r border-white/10 h-full z-50 overflow-y-auto">
          <div className="p-4">
            <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider mb-3">สารบัญ</p>
            {chapters.map((chap) => (
              <div key={chap} className="mb-3">
                <p className="text-xs text-gray-500 mb-1 font-medium">{chap}</p>
                {slides.filter((s) => s.chapter === chap).map((s) => (
                  <button
                    key={s.id}
                    onClick={() => { setCurrent(s.id - 1); setShowNav(false); }}
                    className={`w-full text-left px-3 py-1.5 rounded text-xs transition-all mb-0.5 ${
                      current === s.id - 1 ? "bg-white/20 text-white" : "text-gray-400 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {s.id}. {s.title}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Slide Area */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-8 max-w-4xl mx-auto w-full">
        {/* Cover */}
        {(slide.type === "cover" || slide.type === "cover-chapter") && (
          <div className="text-center space-y-6">
            {slide.type === "cover-chapter" && (
              <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white/60 text-sm font-mono border border-white/20 mb-2">
                {slide.chapter}
              </div>
            )}
            <h1 className={`font-bold leading-tight ${slide.type === "cover" ? "text-5xl" : "text-4xl"}`}>{slide.title}</h1>
            <p className="text-xl text-white/60">{slide.subtitle}</p>
            {slide.content?.type === "next" && (
              <div className="mt-8 text-left inline-block space-y-2">
                {slide.content.items.map((item, i) => (
                  <div key={i} className="text-white/70 text-base">{item}</div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Concept */}
        {slide.type === "concept" && (
          <div className="w-full space-y-5">
            <div className="text-center mb-2">
              <div className="text-xs text-white/40 font-mono mb-1">{slide.chapter}</div>
              <h2 className="text-3xl font-bold">{slide.title}</h2>
              <p className="text-white/50 mt-1">{slide.subtitle}</p>
            </div>

            {slide.content.type === "compare" && (
              <div className="grid grid-cols-2 gap-4 mt-4">
                {[slide.content.left, slide.content.right].map((side, i) => (
                  <div key={i} className={`rounded-2xl border-2 p-5 ${side.color}`}>
                    <p className={`font-bold text-lg mb-3 ${side.textColor}`}>{side.label}</p>
                    <ul className="space-y-2">
                      {side.items.map((item, j) => (
                        <li key={j} className="text-sm text-white/80 flex gap-2">
                          <span className={side.textColor}>•</span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {slide.content.type === "layers" && (
              <div className="space-y-2">
                {slide.content.items.map((item, i) => (
                  <div key={i} className={`flex items-center gap-4 rounded-xl px-5 py-3 ${item.color} bg-opacity-40`}>
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <span className="font-bold text-white">{item.label}</span>
                      <span className="text-white/50 text-sm ml-3">{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {slide.content.type === "cards" && (
              <div className="grid grid-cols-2 gap-3">
                {slide.content.items.map((item, i) => (
                  <div key={i} className={`rounded-2xl border-2 p-5 ${item.color}`}>
                    <div className="text-3xl mb-2">{item.icon}</div>
                    <div className={`font-bold font-mono ${item.textColor}`}>{item.label}</div>
                    <div className="text-white/60 text-sm mt-1">{item.desc}</div>
                  </div>
                ))}
              </div>
            )}

            {slide.content.type === "relation" && (
              <div className="space-y-4">
                {slide.content.items.map((rel, i) => (
                  <div key={i} className="flex items-center gap-4 bg-white/5 rounded-xl px-6 py-4">
                    <span className="font-mono text-blue-300 bg-blue-900/40 px-3 py-1 rounded-lg">{rel.from}</span>
                    <span className={`text-2xl ${rel.color}`}>→</span>
                    <span className="font-mono text-blue-300 bg-blue-900/40 px-3 py-1 rounded-lg">{rel.to}</span>
                    <span className={`text-sm ${rel.color} ml-2`}>{rel.label}</span>
                  </div>
                ))}
                <div className="bg-yellow-900/20 border border-yellow-500/30 rounded-xl px-5 py-3 text-yellow-300 text-sm">
                  💡 {slide.content.note}
                </div>
              </div>
            )}

            {slide.content.type === "jwt" && (
              <div className="space-y-3">
                <div className="flex gap-1 text-xs font-mono bg-black/40 rounded-xl p-3 overflow-hidden flex-wrap">
                  {slide.content.parts.map((p, i) => (
                    <span key={i} className={`px-2 py-0.5 rounded ${p.color.split(" ")[0]} ${p.color.split(" ")[1]}`}>{p.value}</span>
                  ))}
                </div>
                {slide.content.parts.map((p, i) => (
                  <div key={i} className={`flex items-start gap-3 rounded-xl border p-4 ${p.color.split(" ").slice(1).join(" ")}`}>
                    <span className={`font-bold text-sm w-20 flex-shrink-0 ${p.color.split(" ")[0].replace("bg-", "text-").replace("/30", "")}`}>{p.label}</span>
                    <span className="text-white/70 text-sm">{p.desc}</span>
                  </div>
                ))}
                <div className="bg-blue-900/20 border border-blue-500/30 rounded-xl px-5 py-3 text-blue-300 text-sm">
                  💡 {slide.content.note}
                </div>
              </div>
            )}

            {slide.content.type === "bcrypt" && (
              <div className="space-y-3">
                <div className="space-y-2">
                  {slide.content.steps.map((s, i) => (
                    <div key={i} className="flex items-center gap-4 bg-white/5 rounded-xl px-5 py-3">
                      <span className="text-2xl">{s.icon}</span>
                      <div>
                        <div className="text-xs text-white/40">{s.label}</div>
                        <div className={`font-mono text-sm font-bold ${s.color}`}>{s.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-3 mt-2">
                  <div className="bg-red-900/20 border border-red-500/30 rounded-xl p-4 text-sm text-red-300">❌ {slide.content.compare.wrong}</div>
                  <div className="bg-green-900/20 border border-green-500/30 rounded-xl p-4 text-sm text-green-300">✅ {slide.content.compare.right}</div>
                </div>
                <div className="bg-yellow-900/20 border border-yellow-500/30 rounded-xl px-5 py-3 text-yellow-300 text-sm">
                  💡 {slide.content.note}
                </div>
              </div>
            )}

            {slide.content.type === "nanoid" && (
              <div className="space-y-4">
                <div className="flex gap-3 justify-center flex-wrap">
                  {slide.content.examples.map((ex, i) => (
                    <div key={i} className="bg-purple-900/40 border border-purple-400 rounded-xl px-6 py-3 font-mono text-2xl font-bold text-purple-300">{ex}</div>
                  ))}
                </div>
                <ul className="space-y-2">
                  {slide.content.points.map((p, i) => (
                    <li key={i} className="flex gap-2 text-sm text-white/70 bg-white/5 rounded-xl px-5 py-3">
                      <span className="text-purple-400">✦</span> {p}
                    </li>
                  ))}
                </ul>
                <div className="bg-yellow-900/20 border border-yellow-500/30 rounded-xl px-5 py-3 text-yellow-300 text-sm">
                  💡 {slide.content.note}
                </div>
              </div>
            )}

            {slide.content.type === "table-preview" && (
              <div className="space-y-3">
                <div className="overflow-x-auto rounded-xl border border-white/10">
                  <table className="w-full text-sm">
                    <thead className="bg-white/10">
                      <tr>{slide.content.headers.map((h, i) => <th key={i} className="px-4 py-2 text-left text-white/60 font-mono text-xs">{h}</th>)}</tr>
                    </thead>
                    <tbody>
                      {slide.content.rows.map((row, i) => (
                        <tr key={i} className="border-t border-white/5">
                          {row.map((cell, j) => <td key={j} className="px-4 py-2 font-mono text-xs text-white/70">{cell}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="bg-pink-900/20 border border-pink-500/30 rounded-xl px-5 py-3 text-pink-300 text-sm">
                  💡 {slide.content.note}
                </div>
              </div>
            )}

            {slide.content.type === "summary" && (
              <div className="grid grid-cols-1 gap-2">
                {slide.content.items.map((item, i) => (
                  <div key={i} className="flex items-center gap-4 bg-white/5 rounded-xl px-5 py-3">
                    <span className="text-2xl">{item.icon}</span>
                    <span className={`font-bold w-36 ${item.color}`}>{item.label}</span>
                    <span className="text-white/60 text-sm">{item.desc}</span>
                  </div>
                ))}
              </div>
            )}

            {slide.content.type === "code-explain" && (
              <div className="space-y-3">
                <pre className="bg-black/60 rounded-xl p-5 text-xs text-green-300 font-mono overflow-x-auto whitespace-pre-wrap leading-relaxed">
                  {slide.content.code}
                </pre>
                <div className="space-y-2">
                  {slide.content.points.map((p, i) => (
                    <div key={i} className="flex gap-2 bg-white/5 rounded-xl px-4 py-2 text-sm text-white/70">
                      <span className="text-yellow-400">{i + 1}.</span> {p}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Code slide */}
        {slide.type === "code" && (
          <div className="w-full space-y-5">
            <div className="text-center mb-2">
              <div className="text-xs text-white/40 font-mono mb-1">{slide.chapter}</div>
              <h2 className="text-3xl font-bold">{slide.title}</h2>
              <p className="text-white/50 mt-1">{slide.subtitle}</p>
            </div>
            {slide.content.type === "code-compare" && (
              <div className="grid grid-cols-2 gap-4">
                {[slide.content.left, slide.content.right].map((side, i) => (
                  <div key={i} className={`rounded-xl border p-4 ${i === 0 ? "border-red-500/40 bg-red-900/10" : "border-green-500/40 bg-green-900/10"}`}>
                    <p className={`text-xs font-semibold mb-2 ${i === 0 ? "text-red-400" : "text-green-400"}`}>{side.label}</p>
                    <pre className="text-xs font-mono text-white/70 whitespace-pre-wrap">{side.code}</pre>
                  </div>
                ))}
              </div>
            )}
            {slide.content.type === "code-list" && (
              <div className="space-y-3">
                {slide.content.items.map((item, i) => (
                  <div key={i} className="bg-black/40 rounded-xl overflow-hidden border border-white/10">
                    <div className="px-4 py-2 bg-white/5 text-xs text-white/60 font-semibold">{item.label}</div>
                    <pre className="px-4 py-3 text-xs text-green-300 font-mono whitespace-pre-wrap">{item.code}</pre>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Flow Slide */}
        {slide.type === "flow-slide" && (
          <div className="w-full space-y-4">
            <div className="text-center mb-2">
              <div className="text-xs text-white/40 font-mono mb-1">{slide.chapter}</div>
              <h2 className="text-3xl font-bold">{slide.title}</h2>
              <p className="text-white/50 mt-1">{slide.subtitle}</p>
            </div>
            <div className="space-y-2">
              {slide.content.steps.map((step, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-xs font-bold flex-shrink-0">
                    {i + 1}
                  </div>
                  <div className={`flex-1 flex items-center gap-3 rounded-xl border px-4 py-2.5 ${step.color}`}>
                    <span className="text-lg flex-shrink-0">{step.icon}</span>
                    <div>
                      <span className="text-xs text-white/40 block">{step.actor}</span>
                      <pre className="text-sm text-white/80 font-sans whitespace-pre-wrap leading-snug">{step.action}</pre>
                    </div>
                  </div>
                  {i < slide.content.steps.length - 1 && (
                    <span className="text-white/20 text-xs flex-shrink-0">↓</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="flex items-center justify-between px-6 py-4 bg-black/30 backdrop-blur border-t border-white/10">
        <button
          onClick={prev}
          disabled={current === 0}
          className="flex items-center gap-2 px-5 py-2 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-20 transition-all text-sm font-medium"
        >
          ← ก่อนหน้า
        </button>
        <div className="flex gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`rounded-full transition-all ${i === current ? "w-5 h-2 bg-white" : "w-2 h-2 bg-white/20 hover:bg-white/40"}`}
            />
          ))}
        </div>
        <button
          onClick={next}
          disabled={current === slides.length - 1}
          className="flex items-center gap-2 px-5 py-2 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-20 transition-all text-sm font-medium"
        >
          ถัดไป →
        </button>
      </div>
    </div>
  );
}
