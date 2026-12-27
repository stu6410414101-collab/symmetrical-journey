// เลือกผลงานหน้า Hero ของ ดราฟ 1/index.html ที่บรรทัดด้านล่าง
// ใส่รหัสจาก id ของแต่ละโครงการ เรียงจากภาพแรกไปภาพสุดท้าย แล้วบันทึกและรีเฟรชหน้าเว็บ
const HERO_PROJECT_IDS = ["P004", "P010", "P009", "P008", "P002", "P025", "P036"];

// ตัวอย่าง ถ้าต้องการแสดง GINBA CAFE ก่อน แล้วตามด้วยห้องนั่งเล่น ให้เปลี่ยนรายการเป็น ["P007", "P004"]
// ลบรหัสออกเพื่อซ่อนจาก Hero โดยข้อมูลในคลังผลงานและค่า featured ยังคงเดิม
// ระบบข้ามรหัสซ้ำหรือรหัสที่ไม่พบ ถ้าเลือกเพียงโครงการเดียว ภาพจะไม่เลื่อน
// รูปมาจาก cover โดยอัตโนมัติ ถ้าไม่ได้ระบุ hero ระบบจะแสดงชื่อโครงการและหมวดงาน

/* ============================================================================
   ฐานข้อมูลกลางโครงการ — บริษัท ช่วยคิด ครีเอชั่น จำกัด (CHUAYKIT CREATION)
   ไฟล์นี้รองรับโครงการจำนวน 100+ โครงการ โดยทั้งหน้า index.html และ works.html
   จะดึงข้อมูลจากตัวแปร PROJECTS_DATA ไปสร้าง Tabs ประเภทงาน การ์ดผลงาน
   การค้นหา และการแบ่งหน้า (Pagination) ให้อัตโนมัติ (รองรับภาษาไทย / อังกฤษ)

   ----------------------------------------------------------------------------
   วิธีเพิ่มโครงการใหม่ (สำหรับผู้เริ่มต้น)
   ----------------------------------------------------------------------------
   1. สร้างโฟลเดอร์ใหม่ในโฟลเดอร์ images/ โดยตั้งชื่อเป็นรหัสโครงการ เช่น P037
   2. นำรูปภาพใส่ไว้ในโฟลเดอร์นั้น เช่น cover.jpg, 1.jpg, 2.jpg, 3.jpg
   3. คัดลอก (Copy) บล็อกตัวอย่างด้านล่างตั้งแต่ปีกกาเปิด { ถึงปีกกาปิด },
   4. นำไปวาง (Paste) ต่อท้ายรายการสุดท้ายก่อนเครื่องหมาย ];
   5. แก้ไขข้อมูลแต่ละบรรทัดให้เป็นโครงการใหม่ของคุณ แล้วกดบันทึก (Save)
      (ฟิลด์ลงท้ายด้วย En เป็นตัวเลือกเสริมสำหรับภาษาอังกฤษ ถ้าเว้นว่างระบบจะใช้ภาษาไทยแทน)

   ตัวอย่างสำหรับคัดลอกไปวางเพิ่มโครงการใหม่:
   ----------------------------------------------------------------------------
   {
     id: "P037",                          // รหัสโครงการ (ห้ามซ้ำกัน)
     hero: { th: "หัวเรื่องสั้น", en: "Short Heading", focus: "50%" }, // ไม่บังคับ ใช้เมื่อนำรหัสไปใส่ใน HERO_PROJECT_IDS
     featured: false,                     // true = ปักหมุดขึ้นหน้าแรกก่อน, false = เรียงปกติ
     category: "ที่พักอาศัย",              // ประเภทงาน (ระบบจะสร้างปุ่ม Tab ให้อัตโนมัติ)
     title: "ชื่อโครงการใหม่ของคุณ",        // ชื่อเต็มของโครงการ (ไทย)
     titleEn: "Your New Project Title",   // ชื่อโครงการ (อังกฤษ - ไม่บังคับ)
     location: "กรุงเทพมหานคร",            // ที่ตั้งโครงการ (ไทย)
     locationEn: "Bangkok",               // ที่ตั้งโครงการ (อังกฤษ - ไม่บังคับ)
     year: "2025",                        // ปีที่ออกแบบ/แล้วเสร็จ
     area: "120 ตร.ม.",                    // พื้นที่ใช้สอย (ไทย)
     areaEn: "120 sq.m.",                 // พื้นที่ใช้สอย (อังกฤษ - ไม่บังคับ)
     concept: "คำอธิบายแนวคิดการออกแบบ...", // แนวคิดการออกแบบ (ไทย)
     conceptEn: "Design concept...",      // แนวคิดการออกแบบ (อังกฤษ - ไม่บังคับ)
     cover: "images/P037/cover.jpg",      // ที่อยู่รูปภาพหน้าปก
     gallery: [                           // รูปภาพเพิ่มเติม (เพิ่มหรือลบได้ตามต้องการ)
       { src: "images/P037/1.jpg", caption: "มุมมองภายในโครงการ", captionEn: "Interior view" },
       { src: "images/P037/2.jpg", caption: "รายละเอียดการตกแต่ง", captionEn: "Interior detailing" }
     ]
   },
   ============================================================================ */

const PROJECTS_DATA = [
  {
    id: "P001",
    featured: true,
    category: "ที่พักอาศัย",
    title: "ห้องนอนสไตล์โมเดิร์นลอฟท์",
    titleEn: "Modern Loft Bedroom",
    location: "กรุงเทพมหานคร",
    locationEn: "Bangkok",
    year: "2024",
    area: "36 ตร.ม.",
    areaEn: "36 sq.m.",
    concept: "ผสานความอบอุ่นของงานไม้เข้ากับกรอบเหล็กสีดำสไตล์ลอฟท์ พร้อมช่องแสงธรรมชาติขนาดใหญ่ที่ช่วยให้พื้นที่พักผ่อนโปร่งสบายและมีเอกลักษณ์เฉพาะตัว",
    conceptEn: "Blends warm wood joinery with matte black loft steel framing and generous natural glazing, creating an airy bedroom with distinctive character.",
    cover: "images/P001/cover.jpg",
    gallery: [
      { src: "images/P001/1.jpg", caption: "มุมมองหลักห้องนอนสไตล์โมเดิร์นลอฟท์", captionEn: "Primary view of the modern loft bedroom" },
      { src: "images/P001/2.jpg", caption: "มุมทำงานและชั้นวางของบิลท์อิน", captionEn: "Work desk nook and built-in shelving" },
      { src: "images/P001/3.jpg", caption: "รายละเอียดผนังตกแต่งและแสงธรรมชาติ", captionEn: "Feature wall detailing and daylighting" },
      { src: "images/P001/4.jpg", caption: "โทนสีและการจัดวางเฟอร์นิเจอร์", captionEn: "Color palette and furniture layout" },
      { src: "images/P001/5.jpg", caption: "มุมมองต่อเนื่องภายในห้อง", captionEn: "Continuous interior perspective" },
      { src: "images/P001/6.jpg", caption: "การจัดเก็บและฟังก์ชันใช้งาน", captionEn: "Integrated storage and functionality" },
      { src: "images/P001/7.jpg", caption: "แสงไฟบรรยากาศยามค่ำคืน", captionEn: "Evening ambient lighting" }
    ]
  },
  {
    id: "P002",
    hero: { th: "รอบโต๊ะของครอบครัว", en: "Around the Family Table", focus: "31%" },
    featured: true,
    category: "ที่พักอาศัย",
    title: "รีโนเวทพื้นที่นั่งเล่นและทานอาหาร",
    titleEn: "Living & Dining Area Renovation",
    location: "กรุงเทพมหานคร",
    locationEn: "Bangkok",
    year: "2025",
    area: "85 ตร.ม.",
    areaEn: "85 sq.m.",
    concept: "ปรับปรุงพื้นที่ส่วนกลางของบ้านให้เชื่อมต่อกันอย่างลงตัว เน้นโทนสีเข้มอบอุ่นตัดกับโคมไฟแขวนสไตล์อินดัสเทรียลเพื่อสร้างบรรยากาศสำหรับครอบครัว",
    conceptEn: "Reconfigures the home’s main social zone into one seamless space, pairing rich dark tones with industrial pendant lighting for warm family gatherings.",
    cover: "images/P002/cover.jpg",
    gallery: [
      { src: "images/P002/1.jpg", caption: "โซนรับประทานอาหารและโคมไฟแขวน", captionEn: "Dining zone with statement pendant lights" },
      { src: "images/P002/2.jpg", caption: "มุมนั่งเล่นและผนังทีวีบิลท์อิน", captionEn: "Living area and built-in TV wall" },
      { src: "images/P002/3.jpg", caption: "มุมมองต่อเนื่องเชื่อมโซนครัวและอาหาร", captionEn: "Open sightline linking kitchen and dining" },
      { src: "images/P002/4.jpg", caption: "รายละเอียดกรอบรูปและงานตกแต่งผนัง", captionEn: "Framed wall art and surface detailing" },
      { src: "images/P002/5.jpg", caption: "การจัดแสงไฟ Warm White สร้างความอบอุ่น", captionEn: "Warm white lighting for a cozy ambiance" },
      { src: "images/P002/6.jpg", caption: "พื้นที่สัญจรที่โปร่งและใช้งานสะดวก", captionEn: "Clear, comfortable circulation space" },
      { src: "images/P002/7.jpg", caption: "รายละเอียดวัสดุพื้นผิวและการจับคู่สี", captionEn: "Material textures and color pairing" },
      { src: "images/P002/8.jpg", caption: "ภาพรวมหลังการปรับปรุงพื้นที่", captionEn: "Overall view after renovation" }
    ]
  },
  {
    id: "P003",
    featured: false,
    category: "ที่พักอาศัย",
    title: "ห้องรับประทานอาหารสไตล์มินิมอลมูจิ",
    titleEn: "Muji Minimalist Dining Room",
    location: "ปทุมธานี",
    locationEn: "Pathum Thani",
    year: "2024",
    area: "42 ตร.ม.",
    areaEn: "42 sq.m.",
    concept: "เน้นความเรียบง่าย สะอาดตา ด้วยไม้สีอ่อนและผ้าม่านโปร่งแสง เติมความสงบผ่อนคลายให้กับมื้ออาหารประจำวันของครอบครัว",
    conceptEn: "Emphasizes quiet simplicity using light natural timber and sheer linen curtains to bring calm relaxation to daily family meals.",
    cover: "images/P003/cover.jpg",
    gallery: [
      { src: "images/P003/1.jpg", caption: "โต๊ะอาหารไม้ธรรมชาติและโคมไฟคู่", captionEn: "Solid wood dining table and twin pendants" },
      { src: "images/P003/2.jpg", caption: "มุมมองด้านข้างรับแสงจากม่านโปร่ง", captionEn: "Side view illuminated through sheer curtains" },
      { src: "images/P003/3.jpg", caption: "งานฝ้าเพดานตีระแนงไม้", captionEn: "Slatted timber ceiling feature" },
      { src: "images/P003/4.jpg", caption: "รายละเอียดชุดเฟอร์นิเจอร์และเก้าอี้ไม้", captionEn: "Dining furniture and wooden chair details" },
      { src: "images/P003/5.jpg", caption: "มุมเชื่อมต่อพื้นที่ส่วนกลาง", captionEn: "Transition into the shared living area" },
      { src: "images/P003/6.jpg", caption: "บรรยากาศแสงธรรมชาติช่วงกลางวัน", captionEn: "Soft daylight atmosphere" },
      { src: "images/P003/7.jpg", caption: "ภาพรวมการตกแต่งโทนอบอุ่น", captionEn: "Overall warm minimalist interior" }
    ]
  },
  {
    id: "P004",
    hero: { th: "แสงอุ่นในห้องสีครีม", en: "Warm Light, Pale Oak", focus: "4% bottom", mobileZoom: 1.18, mobileOrigin: "25% top" },
    featured: true,
    category: "ที่พักอาศัย",
    title: "ห้องนั่งเล่นคอนโดมิเนียม Warm Contemporary",
    titleEn: "Warm Contemporary Condo Living Room",
    location: "กรุงเทพมหานคร",
    locationEn: "Bangkok",
    year: "2024",
    area: "54 ตร.ม.",
    areaEn: "54 sq.m.",
    concept: "ออกแบบงานบิลท์อินเต็มพื้นที่เพื่อเพิ่มการจัดเก็บสูงสุด ใช้โทนสีครีม-ไม้อ่อนตัดกับเส้นโค้งและช่องวางของวงกลมที่ช่วยลดความแข็งกระด้างของพื้นที่",
    conceptEn: "Full-height built-ins maximize storage while cream hues, pale oak, soft curves, and a circular display niche lend effortless warmth.",
    cover: "images/P004/cover.jpg",
    gallery: [
      { src: "images/P004/1.jpg", caption: "มุมโซฟารับแขกและชั้นวางตกแต่งทรงกลม", captionEn: "Sofa lounge and circular display niche" },
      { src: "images/P004/2.jpg", caption: "ผนังทีวีและตู้เก็บของบิลท์อิน", captionEn: "Built-in TV wall and concealed cabinetry" },
      { src: "images/P004/3.jpg", caption: "มุมมองเชื่อมต่อทางเดินภายในห้อง", captionEn: "View toward the interior corridor" }
    ]
  },
  {
    id: "P005",
    featured: true,
    category: "คาเฟ่และร้านค้า",
    title: "รีโนเวทหน้าร้านคาเฟ่สไตล์ยูโรเปียนมินิมอล",
    titleEn: "European Minimalist Cafe Storefront",
    location: "กรุงเทพมหานคร",
    locationEn: "Bangkok",
    year: "2024",
    area: "68 ตร.ม.",
    areaEn: "68 sq.m.",
    concept: "โดดเด่นด้วยซุ้มหน้าต่างโค้งสีขาวบริสุทธิ์เรียงต่อกัน เพิ่มเสน่ห์ให้หน้าร้านดูโปร่ง ละมุน และเปิดรับแสงธรรมชาติเข้าสู่พื้นที่นั่งภายใน",
    conceptEn: "A rhythmic sequence of crisp white arched windows defines the facade, softening the streetscape and inviting natural light indoors.",
    cover: "images/P005/cover.jpg",
    gallery: [
      { src: "images/P005/1.jpg", caption: "รายละเอียดซุ้มหน้าต่างโค้งสีขาว", captionEn: "White arched window detailing" },
      { src: "images/P005/2.jpg", caption: "มุมมองด้านหน้าและการตกแต่งต้นไม้", captionEn: "Front elevation with greenery accents" },
      { src: "images/P005/3.jpg", caption: "ภาพรวมหน้าร้านเชื่อมกับพื้นที่ภายใน", captionEn: "Storefront opening onto indoor seating" }
    ]
  },
  {
    id: "P006",
    featured: false,
    category: "คาเฟ่และร้านค้า",
    title: "ออกแบบอาคารคาเฟ่สไตล์โมเดิร์นมินิมอล",
    titleEn: "Modern Minimalist Cafe Building",
    location: "นนทบุรี",
    locationEn: "Nonthaburi",
    year: "2024",
    area: "110 ตร.ม.",
    areaEn: "110 sq.m.",
    concept: "ออกแบบสถาปัตยกรรมภายนอกรูปทรงเรขาคณิตสะอาดตา เน้นผนังสีขาวตัดกับโทนสีน้ำเงินเข้มและพื้นที่ระเบียงกึ่งภายนอกสำหรับนั่งพักผ่อน",
    conceptEn: "Crisp geometric architecture pairs white stucco walls with deep navy accents and a shaded semi-outdoor terrace for relaxed seating.",
    cover: "images/P006/cover.jpg",
    gallery: [
      { src: "images/P006/1.jpg", caption: "ทัศนียภาพด้านหน้าอาคารคาเฟ่", captionEn: "Front perspective of the cafe building" },
      { src: "images/P006/2.jpg", caption: "มุมมองพื้นที่กึ่งภายนอกและที่จอดรถ", captionEn: "Semi-outdoor terrace and parking approach" }
    ]
  },
  {
    id: "P007",
    featured: true,
    category: "คาเฟ่และร้านค้า",
    title: "GINBA CAFE",
    titleEn: "GINBA CAFE",
    location: "กรุงเทพมหานคร",
    locationEn: "Bangkok",
    year: "2024",
    area: "75 ตร.ม.",
    areaEn: "75 sq.m.",
    concept: "สร้างเอกลักษณ์ให้แบรนด์ด้วยการออกแบบหน้าร้านและทางเข้าทรงโค้งสีขาวละมุน พร้อมจัดวางพื้นที่เคาน์เตอร์บาร์และมุมถ่ายภาพที่ลงตัว",
    conceptEn: "Shapes a memorable brand identity through a soft white arched entrance, streamlined coffee bar counter, and photogenic guest corners.",
    cover: "images/P007/cover.jpg",
    gallery: [
      { src: "images/P007/1.jpg", caption: "ป้ายร้านและทางเข้าซุ้มโค้ง GINBA CAFE", captionEn: "Signage and arched entrance of GINBA CAFE" },
      { src: "images/P007/2.jpg", caption: "มุมมองหน้าร้านและการจัดวางป้ายเมนู", captionEn: "Storefront composition and menu display" },
      { src: "images/P007/3.jpg", caption: "บรรยากาศภายในและเคาน์เตอร์บริการ", captionEn: "Interior ambiance and service counter" }
    ]
  },
  {
    id: "P008",
    hero: { th: "จิบกาแฟกลางสวน", en: "Coffee in the Garden", focus: "57%" },
    featured: true,
    category: "คาเฟ่และร้านค้า",
    title: "คาเฟ่เรือนกระจกและงานภูมิทัศน์สวน",
    titleEn: "Glasshouse Cafe & Garden Landscape",
    location: "นครปฐม",
    locationEn: "Nakhon Pathom",
    year: "2024",
    area: "240 ตร.ม.",
    areaEn: "240 sq.m.",
    concept: "ออกแบบอาคารกลาสเฮาส์สีขาวท่ามกลางสนามหญ้าและสวนสีเขียวขจี พร้อมทางเดินแผ่นหินที่เชื่อมโยงพื้นที่พักผ่อนภายนอกกับตัวอาคารอย่างเป็นธรรมชาติ",
    conceptEn: "A white glasshouse pavilion set amid lush lawns and trees, linked by stepping-stone paths that blur indoor and garden seating.",
    cover: "images/P008/cover.jpg",
    gallery: [
      { src: "images/P008/1.jpg", caption: "มุมมองอาคารเรือนกระจกจากสวนด้านหน้า", captionEn: "View of the glasshouse from the front garden" },
      { src: "images/P008/2.jpg", caption: "ทางเดินแผ่นหินและภูมิทัศน์โดยรอบ", captionEn: "Stepping-stone walkway and surrounding landscape" },
      { src: "images/P008/3.jpg", caption: "บรรยากาศร่มรื่นสำหรับลูกค้าโซนเอาท์ดอร์", captionEn: "Shaded outdoor seating atmosphere" }
    ]
  },
  {
    id: "P009",
    hero: { th: "จังหวะไม้ที่โถงต้อนรับ", en: "A Rhythm in Timber", focus: "56%" },
    featured: true,
    category: "สำนักงานและห้องประชุม",
    title: "ล็อบบี้และโถงต้อนรับสำนักงานโมเดิร์น",
    titleEn: "Modern Corporate Lobby & Reception",
    location: "กรุงเทพมหานคร",
    locationEn: "Bangkok",
    year: "2024",
    area: "95 ตร.ม.",
    areaEn: "95 sq.m.",
    concept: "สร้างความประทับใจแรกด้วยซุ้มระแนงไม้ดีไซน์เฉียบคม ตัดกับผนังกระจกสีเข้มและหลืบไฟฝ้าเพดานโทนสีเหลืองอุ่นที่สะท้อนตัวตนทันสมัยขององค์กร",
    conceptEn: "Makes a bold first impression with sculptural timber slats, smoked glass partitions, and warm recessed cove lighting.",
    cover: "images/P009/cover.jpg",
    gallery: [
      { src: "images/P009/1.jpg", caption: "ซุ้มระแนงไม้บริเวณโถงทางเข้าหลัก", captionEn: "Timber slat archway at the main entrance" },
      { src: "images/P009/2.jpg", caption: "มุมเคาน์เตอร์ต้อนรับและป้ายองค์กร", captionEn: "Reception desk and corporate branding wall" },
      { src: "images/P009/3.jpg", caption: "รายละเอียดแสงไฟซ่อนฝ้าและวัสดุตกแต่ง", captionEn: "Concealed ceiling lighting and finish details" }
    ]
  },
  {
    id: "P010",
    hero: { th: "ใต้เพดานเดียวกัน", en: "Under One Roof", focus: "54%" },
    featured: true,
    category: "สถาบันการศึกษาและห้องสมุด",
    title: "โถงเรียนรู้ร่วมและ Co-Working Space",
    titleEn: "Collaborative Learning Hall & Co-Working Space",
    location: "กรุงเทพมหานคร",
    locationEn: "Bangkok",
    year: "2024",
    area: "320 ตร.ม.",
    areaEn: "320 sq.m.",
    concept: "ออกแบบพื้นที่เพดานสูงโปร่งสไตล์ลอฟท์ร่วมสมัย ผสมผสานโต๊ะทำงานกลุ่มขนาดใหญ่และพื้นที่สีเขียวเพื่อส่งเสริมความคิดสร้างสรรค์และการทำงานร่วมกัน",
    conceptEn: "Double-height contemporary loft interiors unite generous collaborative tables with indoor greenery to spark creativity and teamwork.",
    cover: "images/P010/cover.jpg",
    gallery: [
      { src: "images/P010/1.jpg", caption: "ภาพรวมโถงเรียนรู้ร่วมเพดานสูง", captionEn: "Overview of the double-height learning hall" },
      { src: "images/P010/2.jpg", caption: "โซนโต๊ะทำงานกลุ่มและแสงธรรมชาติ", captionEn: "Group worktables bathed in daylight" },
      { src: "images/P010/3.jpg", caption: "มุมพักผ่อนและชั้นลอย", captionEn: "Lounge nook and mezzanine level" },
      { src: "images/P010/4.jpg", caption: "การจัดวางฟังก์ชันที่ยืดหยุ่น", captionEn: "Flexible spatial layout" },
      { src: "images/P010/5.jpg", caption: "รายละเอียดงานเหล็กและงานไม้", captionEn: "Exposed steel and timber craftsmanship" },
      { src: "images/P010/6.jpg", caption: "มุมมองต่อเนื่องภายในพื้นที่", captionEn: "Continuous interior sightlines" }
    ]
  },
  {
    id: "P011",
    featured: false,
    category: "สถาบันการศึกษาและห้องสมุด",
    title: "ห้องอบรมและสัมมนาอเนกประสงค์",
    titleEn: "Multipurpose Training & Seminar Room",
    location: "กรุงเทพมหานคร",
    locationEn: "Bangkok",
    year: "2024",
    area: "180 ตร.ม.",
    areaEn: "180 sq.m.",
    concept: "ปรับโฉมห้องอบรมให้สดใสและทันสมัยด้วยไฟซ่อนฝ้าโทนสีน้ำเงินตัดกับเฟอร์นิเจอร์สีเขียวสด พร้อมจัดวางโต๊ะแบบปรับเปลี่ยนรูปแบบได้ตามกิจกรรม",
    conceptEn: "Refreshes a conventional training room with cool blue cove lighting, vibrant green seating, and easily reconfigurable tables.",
    cover: "images/P011/cover.jpg",
    gallery: [
      { src: "images/P011/1.jpg", caption: "บรรยากาศภายในห้องอบรมอเนกประสงค์", captionEn: "Interior view of the multipurpose training room" },
      { src: "images/P011/2.jpg", caption: "ดีไซน์ฝ้าเพดานพร้อมแสงไฟ LED", captionEn: "Ceiling design with integrated LED lighting" },
      { src: "images/P011/3.jpg", caption: "การจัดวางโต๊ะและเก้าอี้สำหรับการบรรยาย", captionEn: "Lecture-style desk and chair arrangement" },
      { src: "images/P011/4.jpg", caption: "มุมมองจากด้านหลังห้อง", captionEn: "Perspective from the rear of the room" }
    ]
  },
  {
    id: "P012",
    featured: true,
    category: "สถาบันการศึกษาและห้องสมุด",
    title: "ห้องประชุมสัมมนาและหอประชุมสโลปทันสมัย",
    titleEn: "Modern Tiered Auditorium & Seminar Hall",
    location: "กรุงเทพมหานคร",
    locationEn: "Bangkok",
    year: "2024",
    area: "260 ตร.ม.",
    areaEn: "260 sq.m.",
    concept: "ออกแบบห้องบรรยายระดับมืออาชีพด้วยงานอะคูสติกผนังและเพดานทรงโค้งพร้อมแสงไฟบรรยากาศโทนน้ำเงิน-ส้ม มอบมุมมองที่คมชัดทุกที่นั่ง",
    conceptEn: "A professional lecture auditorium crafted with curved acoustic ceilings, blue-and-amber accent lighting, and clear sightlines from every seat.",
    cover: "images/P012/cover.jpg",
    gallery: [
      { src: "images/P012/1.jpg", caption: "มุมมองด้านข้างของหอประชุมและระบบไฟ", captionEn: "Side angle highlighting lighting and acoustic walls" },
      { src: "images/P012/2.jpg", caption: "ที่นั่งสโลปและการจัดแนวสายตาสู่เวที", captionEn: "Tiered seating aligned toward the main stage" },
      { src: "images/P012/3.jpg", caption: "ระบบภาพและเสียงบนเวทีหลัก", captionEn: "Integrated audio-visual presentation stage" }
    ]
  },
  {
    id: "P013",
    featured: true,
    category: "สถาบันการศึกษาและห้องสมุด",
    title: "ห้องเรียน Active Learning คณะเศรษฐศาสตร์ มธ.",
    titleEn: "Active Learning Classroom, Thammasat University",
    location: "ปทุมธานี",
    locationEn: "Pathum Thani",
    year: "2024",
    area: "145 ตร.ม.",
    areaEn: "145 sq.m.",
    concept: "เน้นรูปแบบการเรียนการสอนเชิงรุกด้วยการจัดโต๊ะกลุ่มแบบเคลื่อนย้ายได้ พร้อมเส้นไฟเรขาคณิตบนฝ้าเพดานที่สร้างพลังและความกระฉับกระเฉงในการเรียนรู้",
    conceptEn: "Built around interactive group learning with mobile tables and bold geometric ceiling lighting that energizes the classroom.",
    cover: "images/P013/cover.jpg",
    gallery: [
      { src: "images/P013/1.jpg", caption: "ภาพรวมห้องเรียน Active Learning", captionEn: "Overview of the Active Learning classroom" },
      { src: "images/P013/2.jpg", caption: "มุมมองด้านหน้าพร้อมจอแสดงผลขนาดใหญ่", captionEn: "Front view featuring a large presentation display" },
      { src: "images/P013/3.jpg", caption: "การจัดโต๊ะกลุ่มและโทนสีแดง-ดำ", captionEn: "Group desk layout in signature red and black" },
      { src: "images/P013/4.jpg", caption: "งานฝ้าเพดานและไฟเส้นเรขาคณิต", captionEn: "Geometric linear lighting ceiling feature" }
    ]
  },
  {
    id: "P014",
    featured: false,
    category: "สถาบันการศึกษาและห้องสมุด",
    title: "ห้องเรียนและอบรมแบบยืดหยุ่น (Flexible Classroom)",
    titleEn: "Flexible Classroom & Training Studio",
    location: "กรุงเทพมหานคร",
    locationEn: "Bangkok",
    year: "2024",
    area: "130 ตร.ม.",
    areaEn: "130 sq.m.",
    concept: "ออกแบบห้องเรียนสมัยใหม่ที่ติดตั้งหน้าจอแสดงผลรอบทิศทาง พร้อมชุดโต๊ะเก้าอี้มีล้อเลื่อนเพื่อรองรับการจัดกลุ่มและกิจกรรมหลากหลายรูปแบบ",
    conceptEn: "Equipped with 360-degree displays and caster-mounted furniture to support rapid reconfiguration across workshops and lectures.",
    cover: "images/P014/cover.jpg",
    gallery: [
      { src: "images/P014/1.jpg", caption: "พื้นที่เรียนแบบปรับเปลี่ยนรูปแบบได้", captionEn: "Adaptable collaborative learning space" },
      { src: "images/P014/2.jpg", caption: "ตำแหน่งจอแสดงผลและระบบแสงสว่าง", captionEn: "Display placement and even lighting scheme" }
    ]
  },
  {
    id: "P015",
    featured: false,
    category: "สถาบันการศึกษาและห้องสมุด",
    title: "ห้องบรรยายโมเดิร์นพร้อมดีไซน์ไฟหกเหลี่ยม",
    titleEn: "Modern Lecture Hall with Hexagonal Lighting",
    location: "กรุงเทพมหานคร",
    locationEn: "Bangkok",
    year: "2024",
    area: "160 ตร.ม.",
    areaEn: "160 sq.m.",
    concept: "สร้างจุดเด่นด้วยฝ้าเพดานลายหกเหลี่ยมและผนังโทนสีเขียวช่วยผ่อนคลายสายตา ควบคู่กับพื้นที่หน้าชั้นเรียนที่มองเห็นชัดเจนจากทุกมุมห้อง",
    conceptEn: "Pairs a striking hexagonal ceiling light grid with calm sage-green walls for reduced eye strain and unobstructed front visibility.",
    cover: "images/P015/cover.jpg",
    gallery: [
      { src: "images/P015/1.jpg", caption: "มุมมองหน้าชั้นเรียนและจอแสดงผล", captionEn: "Front teaching wall and main display" },
      { src: "images/P015/2.jpg", caption: "ดีไซน์ฝ้าเพดานลายหกเหลี่ยม", captionEn: "Hexagonal ceiling lighting design" },
      { src: "images/P015/3.jpg", caption: "รายละเอียดผนังตกแต่งและชุดที่นั่ง", captionEn: "Wall paneling and seating details" },
      { src: "images/P015/4.jpg", caption: "มุมมองจากหลังห้อง", captionEn: "View from the rear seating row" }
    ]
  },
  {
    id: "P016",
    featured: false,
    category: "สถาบันการศึกษาและห้องสมุด",
    title: "ห้องบรรยายแบบขั้นบันได มหาวิทยาลัยมหิดล",
    titleEn: "Stepped Lecture Room, Mahidol University",
    location: "นครปฐม",
    locationEn: "Nakhon Pathom",
    year: "2024",
    area: "190 ตร.ม.",
    areaEn: "190 sq.m.",
    concept: "ออกแบบด้วยเส้นสายมินิมอลโทนขาว-เทาเข้ม-ดำ พร้อมไฟเส้นแฉกบนเพดาน ให้บรรยากาศการบรรยายที่สุขุม ทันสมัย และมีสมาธิ",
    conceptEn: "Minimalist monochrome planes in white, charcoal, and black combine with radial linear lighting for a focused, modern lecture setting.",
    cover: "images/P016/cover.jpg",
    gallery: [
      { src: "images/P016/1.jpg", caption: "มุมมองภายในห้องบรรยายแบบขั้นบันได", captionEn: "Interior view of the stepped lecture hall" }
    ]
  },
  {
    id: "P017",
    featured: false,
    category: "สถาบันการศึกษาและห้องสมุด",
    title: "หอประชุมบรรยายขนาดใหญ่",
    titleEn: "Grand Lecture Auditorium",
    location: "กรุงเทพมหานคร",
    locationEn: "Bangkok",
    year: "2024",
    area: "420 ตร.ม.",
    areaEn: "420 sq.m.",
    concept: "ผสานความอบอุ่นของงานไม้กับผนังอะคูสติกสีเข้มตัดเส้นสีเขียว เพิ่มคุณภาพเสียงและสร้างมิติให้พื้นที่ประชุมขนาดใหญ่ดูสง่างาม",
    conceptEn: "Combines warm wood finishes with dark acoustic wall panels accented in green, enhancing sound quality and architectural gravitas.",
    cover: "images/P017/cover.jpg",
    gallery: [
      { src: "images/P017/1.jpg", caption: "แนวที่นั่งและมุมมองสู่จอหลัก", captionEn: "Seating rows facing the main projection screen" },
      { src: "images/P017/2.jpg", caption: "งานผนังอะคูสติกและการจัดแสงไฟ", captionEn: "Acoustic wall treatment and ambient lighting" }
    ]
  },
  {
    id: "P018",
    featured: false,
    category: "สถาบันการศึกษาและห้องสมุด",
    title: "ห้องเรียน Active Learning ดีไซน์ฝ้าวงกลม",
    titleEn: "Circular-Ceiling Active Learning Room",
    location: "กรุงเทพมหานคร",
    locationEn: "Bangkok",
    year: "2024",
    area: "210 ตร.ม.",
    areaEn: "210 sq.m.",
    concept: "เน้นความโปร่งสว่างด้วยโทนสีขาวและหน้าต่างรับแสงธรรมชาติ เสริมด้วยฝ้าเพดานทรงโค้งซ้อนชั้นที่ช่วยนำสายตาและกระจายแสงได้สม่ำเสมอ",
    conceptEn: "Bright white interiors and expansive windows meet layered circular ceiling coves that guide sightlines and diffuse light evenly.",
    cover: "images/P018/cover.jpg",
    gallery: [
      { src: "images/P018/1.jpg", caption: "ภาพรวมห้องเรียนและฝ้าเพดานทรงโค้ง", captionEn: "Overall classroom view and curved ceiling" },
      { src: "images/P018/2.jpg", caption: "มุมมองด้านหน้าพร้อมพื้นที่บรรยาย", captionEn: "Front view with instructor presentation zone" },
      { src: "images/P018/3.jpg", caption: "แสงธรรมชาติและบรรยากาศการเรียนรู้", captionEn: "Daylit learning atmosphere" },
      { src: "images/P018/4.jpg", caption: "การจัดวางที่นั่งรองรับผู้เรียนจำนวนมาก", captionEn: "High-capacity seating configuration" }
    ]
  },
  {
    id: "P019",
    featured: false,
    category: "สำนักงานและห้องประชุม",
    title: "ห้องประชุมระดมความคิด (Creative Meeting Room)",
    titleEn: "Creative Brainstorming Meeting Room",
    location: "กรุงเทพมหานคร",
    locationEn: "Bangkok",
    year: "2024",
    area: "62 ตร.ม.",
    areaEn: "62 sq.m.",
    concept: "ออกแบบผนังกระดานไวท์บอร์ดขนาดใหญ่ทรงโค้งมนรอบห้อง เพื่อรองรับการจดบันทึกและระดมสมองได้อย่างคล่องตัว เสริมด้วยโทนสีเหลืองช่วยกระตุ้นความคิดสร้างสรรค์",
    conceptEn: "Wraparound curved whiteboard walls support free-flowing ideation, energized by warm yellow accents that stimulate creative thinking.",
    cover: "images/P019/cover.jpg",
    gallery: [
      { src: "images/P019/1.jpg", caption: "ผนังไวท์บอร์ดโค้งและโต๊ะประชุมหลัก", captionEn: "Curved whiteboard wall and central meeting table" },
      { src: "images/P019/2.jpg", caption: "จอแสดงผลและการจัดแสงไฟภายในห้อง", captionEn: "Presentation screen and balanced lighting" }
    ]
  },
  {
    id: "P020",
    featured: false,
    category: "สถาบันการศึกษาและห้องสมุด",
    title: "มุมอ่านหนังสือและอัฒจันทร์เรียนรู้ร่วม",
    titleEn: "Reading Corner & Learning Amphitheater",
    location: "กรุงเทพมหานคร",
    locationEn: "Bangkok",
    year: "2024",
    area: "140 ตร.ม.",
    areaEn: "140 sq.m.",
    concept: "สร้างสรรค์พื้นที่นั่งแบบขั้นบันไดพร้อมเบาะสีสันสดใส ช่วยให้เด็กและผู้เรียนสามารถเลือกมุมนั่งอ่านหนังสือหรือทำกิจกรรมกลุ่มได้อย่างอิสระและเป็นกันเอง",
    conceptEn: "Stepped amphitheater seating lined with playful cushions invites learners to read, lounge, or collaborate in a welcoming setting.",
    cover: "images/P020/cover.jpg",
    gallery: [
      { src: "images/P020/1.jpg", caption: "พื้นที่อัฒจันทร์เรียนรู้และเบาะนั่ง", captionEn: "Stepped learning bleachers and colorful cushions" },
      { src: "images/P020/2.jpg", caption: "บรรยากาศความโปร่งและโทนสีอบอุ่น", captionEn: "Airy layout and warm interior palette" }
    ]
  },
  {
    id: "P021",
    featured: false,
    category: "สถาบันการศึกษาและห้องสมุด",
    title: "ห้องสมุดและพื้นที่ค้นคว้าสไตล์โมเดิร์น",
    titleEn: "Modern Library & Research Commons",
    location: "กรุงเทพมหานคร",
    locationEn: "Bangkok",
    year: "2024",
    area: "220 ตร.ม.",
    areaEn: "220 sq.m.",
    concept: "ผสมผสานงานไม้สีอ่อนเข้ากับโทนสีเหลืองสดใสและกระจกลอนเพื่อแบ่งสัดส่วนพื้นที่อ่านหนังสือเงียบสงบกับโซนทำงานกลุ่มอย่างลงตัว",
    conceptEn: "Pairs pale wood and bright yellow accents with fluted glass partitions to gracefully separate quiet reading zones from group collaboration.",
    cover: "images/P021/cover.jpg",
    gallery: [
      { src: "images/P021/1.jpg", caption: "มุมนั่งอ่านหนังสือและชั้นวางหนังสือ", captionEn: "Quiet reading nook and custom bookshelves" },
      { src: "images/P021/2.jpg", caption: "เคาน์เตอร์บาร์อ่านหนังสือพร้อมผนังกระจกลอน", captionEn: "Study bar framed by fluted glass partition" },
      { src: "images/P021/3.jpg", caption: "โซนทำงานกลุ่มสีเหลืองสดใส", captionEn: "Vibrant yellow group study zone" }
    ]
  },
  {
    id: "P022",
    featured: false,
    category: "สถาบันการศึกษาและห้องสมุด",
    title: "IDS Library & Learning Commons",
    titleEn: "IDS Library & Learning Commons",
    location: "กรุงเทพมหานคร",
    locationEn: "Bangkok",
    year: "2024",
    area: "175 ตร.ม.",
    areaEn: "175 sq.m.",
    concept: "โดดเด่นด้วยซุ้มประตูทรงโค้งสีม่วงเอกลักษณ์ขององค์กร เชื่อมต่อพื้นที่ต้อนรับ มุมนั่งเล่น และโคมไฟทรงกลมให้บรรยากาศที่สนุกสนานและทันสมัย",
    conceptEn: "Anchored by a signature purple arched portal connecting reception, lounge seating, and globe pendants for a lively contemporary identity.",
    cover: "images/P022/cover.jpg",
    gallery: [
      { src: "images/P022/1.jpg", caption: "ทางเข้าห้องสมุด IDS Library", captionEn: "Signature entrance portal to IDS Library" },
      { src: "images/P022/2.jpg", caption: "มุมพักผ่อนและที่นั่งทรงโค้ง", captionEn: "Curved lounge seating corner" },
      { src: "images/P022/3.jpg", caption: "ภาพรวมพื้นที่การเรียนรู้ภายใน", captionEn: "Overall view of the learning commons" }
    ]
  },
  {
    id: "P023",
    featured: true,
    category: "สำนักงานและห้องประชุม",
    title: "ห้องประชุมผู้บริหารรูปตัวยู",
    titleEn: "U-Shaped Executive Conference Room",
    location: "กรุงเทพมหานคร",
    locationEn: "Bangkok",
    year: "2024",
    area: "150 ตร.ม.",
    areaEn: "150 sq.m.",
    concept: "ออกแบบห้องประชุมขนาดใหญ่ระดับผู้บริหาร เน้นความโปร่งโอ่อ่าด้วยฝ้าหลืบไฟทรงโค้งและการจัดวางชุดโต๊ะประชุมพร้อมระบบไมโครโฟนที่ครบครัน",
    conceptEn: "A stately executive boardroom distinguished by sweeping curved ceiling coves and a fully integrated U-shaped conferencing table.",
    cover: "images/P023/cover.jpg",
    gallery: [
      { src: "images/P023/1.jpg", caption: "ภาพรวมห้องประชุมและชุดโต๊ะประชุมรูปตัวยู", captionEn: "Overview of the U-shaped executive conference table" }
    ]
  },
  {
    id: "P024",
    featured: false,
    category: "สำนักงานและห้องประชุม",
    title: "ห้องประชุมสภาร่วมสมัย",
    titleEn: "Contemporary Council Chamber",
    location: "กรุงเทพมหานคร",
    locationEn: "Bangkok",
    year: "2024",
    area: "135 ตร.ม.",
    areaEn: "135 sq.m.",
    concept: "ผสมผสานความสง่างามแบบคลาสสิกเข้ากับฟังก์ชันประชุมยุคใหม่ ใช้ผนังไม้สีเข้มและผ้าม่านสีอบอุ่นตัดกับฝ้าเพดานสีขาวสว่าง",
    conceptEn: "Marries classic dignity with modern AV capability, contrasting dark timber paneling and warm drapery against a crisp white ceiling.",
    cover: "images/P024/cover.jpg",
    gallery: [
      { src: "images/P024/1.jpg", caption: "มุมมองด้านหน้าห้องประชุมและจอแสดงผล", captionEn: "Front perspective of the chamber and display wall" }
    ]
  },
  {
    id: "P025",
    hero: { th: "สวนในห้องประชุม", en: "A Garden at Work", focus: "24%" },
    featured: true,
    category: "สำนักงานและห้องประชุม",
    title: "ห้องประชุมองค์กรพร้อมสวนแนวตั้ง",
    titleEn: "Corporate Meeting Room with Vertical Garden",
    location: "กรุงเทพมหานคร",
    locationEn: "Bangkok",
    year: "2024",
    area: "110 ตร.ม.",
    areaEn: "110 sq.m.",
    concept: "ผสานธรรมชาติเข้าสู่พื้นที่ทำงานด้วยการตกแต่งสวนแนวตั้งตัดกับผนังไม้สีอ่อนและฝ้าเพดานตะแกรงเหล็กสีดำ ให้ความรู้สึกผ่อนคลายแต่คงความเป็นมืออาชีพ",
    conceptEn: "Brings biophilic calm into the workplace through a lush vertical garden framed by pale wood paneling and a sleek black mesh ceiling.",
    cover: "images/P025/cover.jpg",
    gallery: [
      { src: "images/P025/1.jpg", caption: "ภาพรวมห้องประชุมและผนังสวนแนวตั้ง", captionEn: "Meeting room featuring the vertical garden wall" }
    ]
  },
  {
    id: "P026",
    featured: false,
    category: "สำนักงานและห้องประชุม",
    title: "ห้องประชุมบอร์ดบริหารโทนอบอุ่น",
    titleEn: "Warm-Toned Executive Boardroom",
    location: "กรุงเทพมหานคร",
    locationEn: "Bangkok",
    year: "2024",
    area: "125 ตร.ม.",
    areaEn: "125 sq.m.",
    concept: "สร้างบรรยากาศที่น่าเชื่อถือและสุขุมด้วยงานผนังกรุคิ้วโทนเบจ-น้ำตาล พร้อมดีไซน์ฝ้าหลืบไฟทรงหกเหลี่ยมที่ให้แสงนุ่มนวลทั่วถึงทั้งโต๊ะประชุม",
    conceptEn: "Conveys quiet authority through paneled beige-and-walnut walls and a hexagonal recessed ceiling cove that casts soft uniform light.",
    cover: "images/P026/cover.jpg",
    gallery: [
      { src: "images/P026/1.jpg", caption: "โต๊ะประชุมบอร์ดบริหารและฝ้าเพดานหลืบไฟ", captionEn: "Boardroom table beneath hexagonal cove lighting" }
    ]
  },
  {
    id: "P027",
    featured: true,
    category: "ที่พักอาศัย",
    title: "บ้านเดี่ยวโมเดิร์นสองชั้น (สถาปัตยกรรมและตกแต่งภายใน)",
    titleEn: "Two-Story Modern Detached House",
    location: "กรุงเทพมหานคร",
    locationEn: "Bangkok",
    year: "2024",
    area: "285 ตร.ม.",
    areaEn: "285 sq.m.",
    concept: "ออกแบบบ้านพักอาศัยสไตล์โมเดิร์นเน้นรูปทรงกล่องเรขาคณิตสะอาดตา ตัดโทนสีขาว-เทาเข้ม-น้ำเงิน พร้อมช่องหน้าต่างบานใหญ่เพื่อรับลมและแสงธรรมชาติ",
    conceptEn: "Clean interlocking geometric volumes in white, charcoal, and navy feature generous glazing for cross-ventilation and natural daylight.",
    cover: "images/P027/cover.jpg",
    gallery: [
      { src: "images/P027/1.jpg", caption: "ทัศนียภาพภายนอกบ้านโมเดิร์นสองชั้น", captionEn: "Exterior perspective of the two-story house" },
      { src: "images/P027/2.jpg", caption: "มุมมองด้านข้างและแนวรั้วบ้าน", captionEn: "Side elevation and boundary fence design" },
      { src: "images/P027/3.jpg", caption: "การตกแต่งพื้นที่รับแขกภายใน", captionEn: "Interior living area design" },
      { src: "images/P027/4.jpg", caption: "มุมรับประทานอาหารและโถงเชื่อมชั้น", captionEn: "Dining zone and double-height stairwell" },
      { src: "images/P027/5.jpg", caption: "พื้นที่พักผ่อนสำหรับครอบครัว", captionEn: "Family lounge space" },
      { src: "images/P027/6.jpg", caption: "การออกแบบห้องนอนหลัก", captionEn: "Master bedroom interior" },
      { src: "images/P027/7.jpg", caption: "รายละเอียดวัสดุและการจัดแสงสว่าง", captionEn: "Material palette and lighting details" }
    ]
  },
  {
    id: "P028",
    featured: false,
    category: "คาเฟ่และร้านค้า",
    title: "เคาน์เตอร์บาร์และเลานจ์สไตล์โมเดิร์น",
    titleEn: "Modern Bar Counter & Lounge",
    location: "กรุงเทพมหานคร",
    locationEn: "Bangkok",
    year: "2024",
    area: "48 ตร.ม.",
    areaEn: "48 sq.m.",
    concept: "เน้นบรรยากาศลึกลับน่าค้นหาด้วยโทนสีเข้ม ระแนงไม้แนวตั้ง และชั้นวางเครื่องดื่มพร้อมไฟซ่อน LED ช่วยขับเน้นความหรูหราในพื้นที่ขนาดกะทัดรัด",
    conceptEn: "Moody dark finishes, vertical timber slats, and backlit LED shelving create intimate luxury within a compact bar footprint.",
    cover: "images/P028/cover.jpg",
    gallery: [
      { src: "images/P028/1.jpg", caption: "มุมมองเคาน์เตอร์บาร์และโคมไฟแขวน", captionEn: "Bar counter and sculpted pendant lighting" },
      { src: "images/P028/2.jpg", caption: "ชั้นวางตกแต่งและรายละเอียดระแนงไม้", captionEn: "Backlit display shelves and timber slats" }
    ]
  },
  {
    id: "P029",
    featured: false,
    category: "ที่พักอาศัย",
    title: "ตกแต่งภายในคอนโดโทน Deep Navy & Walnut",
    titleEn: "Deep Navy & Walnut Condo Interior",
    location: "กรุงเทพมหานคร",
    locationEn: "Bangkok",
    year: "2024",
    area: "45 ตร.ม.",
    areaEn: "45 sq.m.",
    concept: "ถ่ายทอดความสุขุมหรูหราด้วยผนังสีน้ำเงินเข้มตัดกับงานไม้สีวอลนัท เสริมด้วยเส้นไฟซ่อนและเฟอร์นิเจอร์บิลท์อินที่ตอบโจทย์การใช้ชีวิตคนเมือง",
    conceptEn: "Deep navy walls and warm walnut millwork paired with linear cove lights and smart built-ins define refined urban living.",
    cover: "images/P029/cover.jpg",
    gallery: [
      { src: "images/P029/1.jpg", caption: "มุมนั่งเล่นและผนังทีวีสีน้ำเงินเข้ม", captionEn: "Living corner with deep navy TV feature wall" },
      { src: "images/P029/2.jpg", caption: "โซนครัวบิลท์อินไม้สีวอลนัท", captionEn: "Built-in walnut kitchenette" },
      { src: "images/P029/3.jpg", caption: "มุมมองเชื่อมต่อพื้นที่นั่งเล่นและทานอาหาร", captionEn: "Open flow between living and dining zones" },
      { src: "images/P029/4.jpg", caption: "รายละเอียดแสงไฟและชั้นวางของ", captionEn: "Accent lighting and shelving details" }
    ]
  },
  {
    id: "P030",
    featured: false,
    category: "ที่พักอาศัย",
    title: "ห้องนั่งเล่นคอนเทมโพรารีโทนน้ำเงิน-ขาว",
    titleEn: "Navy & White Contemporary Living Room",
    location: "กรุงเทพมหานคร",
    locationEn: "Bangkok",
    year: "2024",
    area: "64 ตร.ม.",
    areaEn: "64 sq.m.",
    concept: "ออกแบบโดยจับคู่สีน้ำเงินกรมท่ากับผนังสีขาวสะอาดตา เพิ่มความละมุนด้วยคิ้วบัวและซุ้มประตูไม้สีอ่อน ให้บรรยากาศหรูหราแต่อบอุ่นน่าอยู่อาศัย",
    conceptEn: "Pairs tailored navy tones with crisp white walls, subtle wainscoting, and pale timber door casings for warm, timeless elegance.",
    cover: "images/P030/cover.jpg",
    gallery: [
      { src: "images/P030/1.jpg", caption: "มุมโซฟาหลักและผนังโทนน้ำเงินกรมท่า", captionEn: "Main sofa against the deep navy feature wall" },
      { src: "images/P030/2.jpg", caption: "ผนังทีวีและชั้นวางของสไตล์โมเดิร์น", captionEn: "Modern TV wall and open shelving" },
      { src: "images/P030/3.jpg", caption: "ภาพรวมการเชื่อมโยงพื้นที่รับแขก", captionEn: "Overall living room flow" }
    ]
  },
  {
    id: "P031",
    featured: false,
    category: "ที่พักอาศัย",
    title: "ห้องนั่งเล่นและทานอาหารโทนโมเดิร์นเกรย์",
    titleEn: "Modern Grey Living & Dining Space",
    location: "กรุงเทพมหานคร",
    locationEn: "Bangkok",
    year: "2024",
    area: "52 ตร.ม.",
    areaEn: "52 sq.m.",
    concept: "เน้นความเรียบง่ายสบายตาด้วยโทนสีเทา-ขาว-ไม้เข้ม จัดแบ่งโซนนั่งเล่นและโต๊ะทานอาหารอย่างเป็นสัดส่วนภายในพื้นที่เปิดโล่ง",
    conceptEn: "Calm grey, white, and dark timber tones cleanly define lounging and dining zones inside an airy open-plan layout.",
    cover: "images/P031/cover.jpg",
    gallery: []
  },
  {
    id: "P032",
    featured: false,
    category: "สำนักงานและห้องประชุม",
    title: "ห้องประชุมกระจกขนาดกะทัดรัด",
    titleEn: "Compact Glass-Walled Meeting Room",
    location: "กรุงเทพมหานคร",
    locationEn: "Bangkok",
    year: "2024",
    area: "28 ตร.ม.",
    areaEn: "28 sq.m.",
    concept: "ออกแบบห้องประชุมสำหรับทีมขนาดเล็กโดยใช้ผนังกระจกใสเพื่อลดความอึดอัด พร้อมโต๊ะประชุมไม้โอ๊คและจอโปรเจกเตอร์สำหรับงานนำเสนอ",
    conceptEn: "Designed for small teams using full-height clear glass walls to maintain openness, anchored by an oak table and projection display.",
    cover: "images/P032/cover.jpg",
    gallery: [
      { src: "images/P032/1.jpg", caption: "ภาพรวมห้องประชุมและผนังกระจก", captionEn: "Overview of the glass-enclosed meeting room" },
      { src: "images/P032/2.jpg", caption: "ชุดโต๊ะประชุมและเก้าอี้ผู้บริหาร", captionEn: "Oak conference table and executive seating" },
      { src: "images/P032/3.jpg", caption: "มุมมองด้านหน้าจอรับภาพ", captionEn: "View toward the projection screen" },
      { src: "images/P032/4.jpg", caption: "รายละเอียดงานกระจกและแสงสว่าง", captionEn: "Glazing frame and ceiling lighting details" }
    ]
  },
  {
    id: "P033",
    featured: false,
    category: "ที่พักอาศัย",
    title: "ชุดครัวบิลท์อินมินิมอลโทนไม้-น้ำเงิน",
    titleEn: "Minimalist Wood & Navy Built-in Kitchen",
    location: "กรุงเทพมหานคร",
    locationEn: "Bangkok",
    year: "2024",
    area: "18 ตร.ม.",
    areaEn: "18 sq.m.",
    concept: "ออกแบบชุดครัวบิลท์อินเต็มผนังเพื่อให้เก็บอุปกรณ์ได้เป็นระเบียบ ตัดกันอย่างโดดเด่นด้วยหน้าบานลายไม้อ่อนและผนังกันเปื้อนกระจกสีน้ำเงินเงางาม",
    conceptEn: "Full-wall custom cabinetry streamlines storage, pairing pale wood-grain fronts against a glossy deep blue glass backsplash.",
    cover: "images/P033/cover.jpg",
    gallery: [
      { src: "images/P033/1.jpg", caption: "เคาน์เตอร์ครัวและตู้แขวนบิลท์อิน", captionEn: "Kitchen counter and built-in overhead cabinets" },
      { src: "images/P033/2.jpg", caption: "รายละเอียดผนังกระจกกันเปื้อนสีน้ำเงิน", captionEn: "Glossy blue glass backsplash detailing" },
      { src: "images/P033/3.jpg", caption: "ฟังก์ชันการจัดเก็บใต้เคาน์เตอร์", captionEn: "Under-counter storage compartments" },
      { src: "images/P033/4.jpg", caption: "ภาพรวมพื้นที่ครัวหลังติดตั้ง", captionEn: "Completed kitchen overview" }
    ]
  },
  {
    id: "P035",
    featured: false,
    category: "ที่พักอาศัย",
    title: "ทางเดินระเบียงและมุมพักผ่อนกึ่งภายนอก",
    titleEn: "Semi-Outdoor Deck Walkway & Lounge",
    location: "กรุงเทพมหานคร",
    locationEn: "Bangkok",
    year: "2024",
    area: "30 ตร.ม.",
    areaEn: "30 sq.m.",
    concept: "ปรับปรุงพื้นที่ข้างบ้านให้เป็นทางเดินระเบียงอบอุ่นด้วยพื้นไม้ลายธรรมชาติ ผนังอิฐโชว์แนว และระแนงพรางตาที่ช่วยกรองแสงแดดและสร้างความเป็นส่วนตัว",
    conceptEn: "Transforms a side yard into a warm timber-decked walkway with exposed brick and slatted privacy screens that filter sunlight.",
    cover: "images/P035/cover.jpg",
    gallery: [
      { src: "images/P035/1.jpg", caption: "ทางเดินระเบียงไม้และระแนงพรางสายตา", captionEn: "Timber walkway and slatted privacy screen" },
      { src: "images/P035/2.jpg", caption: "มุมนั่งพักผ่อนกึ่งภายนอก", captionEn: "Semi-outdoor seating nook" },
      { src: "images/P035/3.jpg", caption: "รายละเอียดผนังอิฐและแสงไฟแขวน", captionEn: "Exposed brick wall and pendant lights" },
      { src: "images/P035/4.jpg", caption: "ภาพรวมบรรยากาศช่วงเย็น", captionEn: "Warm evening ambiance" }
    ]
  },
  {
    id: "P036",
    hero: { th: "เส้นสายเหนือเวที", en: "Lines Above the Stage", focus: "50%" },
    featured: true,
    category: "สถาบันการศึกษาและห้องสมุด",
    title: "หอประชุมและห้องสัมมนามินิมอลร่วมสมัย",
    titleEn: "Contemporary Minimalist Auditorium & Seminar Hall",
    location: "กรุงเทพมหานคร",
    locationEn: "Bangkok",
    year: "2025",
    area: "380 ตร.ม.",
    areaEn: "380 sq.m.",
    concept: "สร้างเอกลักษณ์ทางสถาปัตยกรรมภายในด้วยฝ้าเพดานเรขาคณิตและผนังไม้กรุเสียงดีไซน์เฉียง มอบความรู้สึกกว้างขวาง สว่างไสว และสง่างามในทุกมุมมอง",
    conceptEn: "Geometric ceiling architecture and angled acoustic timber walls deliver an expansive, luminous, and dignified seminar hall.",
    cover: "images/P036/cover.jpg",
    gallery: [
      { src: "images/P036/2.jpg", caption: "ภาพรวมหอประชุมและแนวที่นั่ง", captionEn: "Auditorium overview and seating layout" },
      { src: "images/P036/3.jpg", caption: "ดีไซน์ฝ้าเพดานเรขาคณิตและระบบไฟ", captionEn: "Geometric ceiling design and integrated lighting" },
      { src: "images/P036/4.jpg", caption: "งานผนังไม้กรุเสียงด้านหลังเวที", captionEn: "Acoustic wood paneling behind the stage" },
      { src: "images/P036/5.jpg", caption: "มุมมองด้านข้างของพื้นที่สัมมนา", captionEn: "Side perspective of the seminar hall" },
      { src: "images/P036/6.jpg", caption: "ทางเดินและการจัดวางแถวที่นั่ง", captionEn: "Aisles and row seating spacing" },
      { src: "images/P036/7.jpg", caption: "บรรยากาศแสงสว่างทั่วทั้งโถง", captionEn: "Uniform illumination across the hall" }
    ]
  }
];
