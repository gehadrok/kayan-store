import { EduTrack, EduStage, EduLesson, EduAssessment, LessonImage } from '../types/education.ts';

export const defaultEduTrack: EduTrack = {
  id: 'track_kali_cyber',
  slug: 'kali-linux-cybersecurity',
  titleAr: 'تعلم Kali Linux والأمن السيبراني من الصفر',
  titleEn: 'Kali Linux & Cybersecurity from Scratch',
  shortDescAr: 'مسار تعليمي احترافي وعملي متكامل لنظام Kali Linux ومبادئ الأمن السيبراني واختبار الاختراق الأخلاقي في مختبرات مصرح بها.',
  shortDescEn: 'Comprehensive hands-on training track for Kali Linux, cybersecurity fundamentals, and ethical penetration testing in authorized virtual labs.',
  fullDescAr: 'مسار عملي متخصص يأخذك خطوة بخطوة من المبادئ الأولية لأنظمة التشغيل والشبكات، مروراً باحتراف سطر الأوامر في Linux والبرمجة بلغة Python، وصولاً إلى تقنيات الاستطلاع، فحص الثغرات، والتحصين الدفاعي، مع الالتزام التام بأخلاقيات المهنة وحدود الترخيص المصرح به.',
  fullDescEn: 'A hands-on professional curriculum taking you from computer & network fundamentals to Linux CLI mastery, Python security scripting, reconnaissance, vulnerability analysis, and network defense within safe, isolated virtual environments.',
  icon: 'Terminal',
  bannerUrl: '/src/assets/images/edu_kali_cyber_hero_1792006149313.jpg',
  badgeUrl: '/src/assets/images/edu_cert_badge_1792006149583.jpg',
  level: 'all_levels',
  estimatedHours: 48,
  isPublished: true,
  sortOrder: 1,
  createdAt: new Date('2026-09-01T00:00:00Z').toISOString(),
  updatedAt: new Date().toISOString()
};

export const defaultEduStages: EduStage[] = [
  {
    id: 'stage_1_fundamentals',
    trackId: 'track_kali_cyber',
    stageNumber: 1,
    titleAr: 'المرحلة 1: أساسيات الحاسوب والأمن السيبراني',
    titleEn: 'Stage 1: Computer & Cybersecurity Fundamentals',
    descAr: 'المفاهيم الجوهرية لأنظمة التشغيل، ثالوث الأمان (CIA Triad)، والالتزام بالأخلاقيات والحدود المصرح بها.',
    descEn: 'Core operating system concepts, the CIA Triad, cybersecurity landscape, and legal/ethical testing boundaries.',
    icon: 'Shield',
    imageUrl: '/assets/images/edu_lab_diagram_1792006149845.jpg',
    animationType: 'cia-triad',
    interactiveConceptTitleAr: 'محاكي ثالوث الأمان (CIA Triad) وحدود الفحص',
    interactiveConceptDescAr: 'نموذج تفاعلي متحرك يوضح التوازن بين السرية والسلامة والتوافر مع سيناريوهات الهجمات والحماية والدفاع.',
    isPublished: true,
    createdAt: new Date('2026-09-01T00:00:00Z').toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'stage_2_kali_setup',
    trackId: 'track_kali_cyber',
    stageNumber: 2,
    titleAr: 'المرحلة 2: تثبيت Kali Linux والتعرف عليه',
    titleEn: 'Stage 2: Installing & Configuring Kali Linux',
    descAr: 'تجهيز بيئة المختبر المعزول على VirtualBox، إعداد المستودعات وتحديث النظام والتعرف على سطح مكتب XFCE.',
    descEn: 'Building an isolated virtual lab in VirtualBox, configuring package mirrors, updating system components, and exploring desktop environments.',
    icon: 'Laptop',
    imageUrl: '/assets/images/edu_vbox_setup_1792153558965.jpg',
    animationType: 'vm-setup',
    interactiveConceptTitleAr: 'محاكي شبكة المختبر المعزول (Host-Only Network)',
    interactiveConceptDescAr: 'رسم متحرك يوضح تدفق الحزم بين جهاز المهاجم والهدف داخل المحول الافتراضي مع عزل كامل عن الإنترنت.',
    isPublished: true,
    createdAt: new Date('2026-09-01T00:00:00Z').toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'stage_3_linux_cli',
    trackId: 'track_kali_cyber',
    stageNumber: 3,
    titleAr: 'المرحلة 3: أساسيات Linux والطرفية',
    titleEn: 'Stage 3: Linux Architecture & CLI Mastery',
    descAr: 'إتقان سطر الأوامر (Bash)، نظام الملفات، أذونات الوصول (Permissions & SUID)، والتحكم بالعمليات والخدمات.',
    descEn: 'Mastering the command line interface, filesystem hierarchy standard, file permissions, process management, and background services.',
    icon: 'Terminal',
    imageUrl: '/assets/images/edu_linux_cli_1792153596311.jpg',
    animationType: 'permissions',
    interactiveConceptTitleAr: 'حاسبة ومحاكي أذونات Linux الرقمية (Chmod)',
    interactiveConceptDescAr: 'تطبيق تفاعلي لحظي لتبديل خانات القراءة والكتابة والتنفيذ (rwx) ومعاينة رمز الثماني (755/644) وتأثيره الأمني.',
    isPublished: true,
    createdAt: new Date('2026-09-01T00:00:00Z').toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'stage_4_networking',
    trackId: 'track_kali_cyber',
    stageNumber: 4,
    titleAr: 'المرحلة 4: أساسيات الشبكات',
    titleEn: 'Stage 4: Networking Principles for Security',
    descAr: 'نموذج OSI وTCP/IP، عناوين IP وتقسيم الشبكات (Subnetting)، والمنافذ والبروتوكولات الشائعة كـ DNS وDHCP.',
    descEn: 'Understanding the OSI and TCP/IP stack, IP addressing, subnet masking, routing tables, and core protocols including DNS, DHCP, and HTTP.',
    icon: 'Globe',
    imageUrl: '/assets/images/edu_networking_tcp_1792153626663.jpg',
    animationType: 'tcp-handshake',
    interactiveConceptTitleAr: 'محاكي مصافحة TCP الثلاثية (3-Way Handshake)',
    interactiveConceptDescAr: 'محاكاة بصرية خطوة بخطوة لحزم SYN و SYN-ACK و ACK مع تفكيك ترويسات الحزم وأرقام التسلسل وحالات الاتصال.',
    isPublished: true,
    createdAt: new Date('2026-09-01T00:00:00Z').toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'stage_5_python_security',
    trackId: 'track_kali_cyber',
    stageNumber: 5,
    titleAr: 'المرحلة 5: Python للأمن السيبراني',
    titleEn: 'Stage 5: Python for Cybersecurity Automation',
    descAr: 'كتابة برمجيات استكشافية، التعامل مع Sockets، بناء ماسح منافذ بسيط، وأتمتة المهام الأمنية المتكررة.',
    descEn: 'Writing security automation scripts, socket networking, building a port scanner, and parsing network logs with Python.',
    icon: 'Code',
    imageUrl: '/assets/images/edu_python_script_1792153652664.jpg',
    animationType: 'python-socket',
    interactiveConceptTitleAr: 'محاكي فحص المنافذ وبرمجة المقابس (Socket Scanner)',
    interactiveConceptDescAr: 'رادار مسح تفاعلي يختبر المنافذ (22, 80, 443, 3306) ويقارنها مع أسطر كود بايثون البرمجي وسرعة الاستجابة.',
    isPublished: true,
    createdAt: new Date('2026-09-01T00:00:00Z').toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'stage_6_recon_nmap_wireshark',
    trackId: 'track_kali_cyber',
    stageNumber: 6,
    titleAr: 'المرحلة 6: الاستطلاع وتحليل الشبكات (Nmap & Wireshark)',
    titleEn: 'Stage 6: Reconnaissance & Packet Analysis',
    descAr: 'تقنيات جمع المعلومات السلبي والنشط، فحص الشبكات بأداة Nmap، وتحليل حزم البيانات وتدفقات البروتوكول عبر Wireshark.',
    descEn: 'Passive and active reconnaissance techniques, advanced port scanning with Nmap, and traffic packet inspection using Wireshark.',
    icon: 'Search',
    imageUrl: '/assets/images/edu_nmap_wireshark_1792153677984.jpg',
    animationType: 'packet-sniffer',
    interactiveConceptTitleAr: 'محلل تدفق الحزم الحي واستطلاع Nmap & Wireshark',
    interactiveConceptDescAr: 'محاكاة متزامنة لفحص Nmap الشبح مع التقاط الحزم الحية وتصنيف البروتوكولات (TCP, HTTP, DNS, ARP).',
    isPublished: true,
    createdAt: new Date('2026-09-01T00:00:00Z').toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'stage_7_pentesting_labs',
    trackId: 'track_kali_cyber',
    stageNumber: 7,
    titleAr: 'المرحلة 7: أساسيات اختبار الاختراق في مختبرات مصرح بها',
    titleEn: 'Stage 7: Ethical Penetration Testing in Labs',
    descAr: 'منهجية اختبار الاختراق، فحص الثغرات الأمنية في أهداف تعليمية محلية (Metasploitable وDVWA)، وتوثيق التقارير.',
    descEn: 'Methodologies of penetration testing, vulnerability discovery on local targets (Metasploitable & DVWA), and remediation reporting.',
    icon: 'Lock',
    imageUrl: '/assets/images/edu_pentest_phases_1792153716360.jpg',
    animationType: 'pentest-lifecycle',
    interactiveConceptTitleAr: 'مخطط مراحل اختبار الاختراق الأخلاقي الخمس (Pentest Lifecycle)',
    interactiveConceptDescAr: 'مسار متحرك يوضح الانتقال من الاستطلاع إلى التقرير النهائي مع أدوات كل مرحلة ومعايير الامتثال الأخلاقي.',
    isPublished: true,
    createdAt: new Date('2026-09-01T00:00:00Z').toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'stage_8_defense_monitoring',
    trackId: 'track_kali_cyber',
    stageNumber: 8,
    titleAr: 'المرحلة 8: الدفاع والحماية ومراقبة الشبكات',
    titleEn: 'Stage 8: Network Defense, Firewalls & Monitoring',
    descAr: 'إعداد جدران الحماية (UFW / iptables)، كشف التسلل (IDS/IPS)، تحليل السجلات الأمنية، وتقسيم الشبكات لمنع الانتشار.',
    descEn: 'Hardening Linux hosts, configuring UFW and iptables firewalls, intrusion detection principles, and log analysis.',
    icon: 'Shield',
    imageUrl: '/assets/images/edu_firewall_ufw_1792153733622.jpg',
    animationType: 'firewall-defense',
    interactiveConceptTitleAr: 'محاكي درع جدار الحماية (UFW Firewall Defense)',
    interactiveConceptDescAr: 'محاكاة تفاعلية لحركة البيانات الوافدة واصطدامها بالجدار الناري: السماح للحزم الآمنة وإسقاط محاولات الاختراق.',
    isPublished: true,
    createdAt: new Date('2026-09-01T00:00:00Z').toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'stage_9_capstone_cert',
    trackId: 'track_kali_cyber',
    stageNumber: 9,
    titleAr: 'المرحلة 9: المشاريع العملية والتقييم النهائي',
    titleEn: 'Stage 9: Capstone Lab & Final Evaluation',
    descAr: 'مشروع تطبيقي لبناء مختبر آمن وتدقيق أمانه، الاختبار الشامل، وإصدار شهادة الإتمام الموثقة رقمياً.',
    descEn: 'End-to-end practical capstone lab, final comprehensive assessment, and verified digital certificate issuance.',
    icon: 'Award',
    imageUrl: '/assets/images/edu_capstone_lab_1792153753192.jpg',
    animationType: 'capstone-audit',
    interactiveConceptTitleAr: 'محاكي التدقيق الأمني الختامي وجاهزية الشهادة',
    interactiveConceptDescAr: 'لوحة تفاعلية لإجراء تدقيق أمني شامل للمختبر الافتراضي، إغلاق الثغرات، وإصدار الشهادة الرقمية المعتمدة.',
    isPublished: true,
    createdAt: new Date('2026-09-01T00:00:00Z').toISOString(),
    updatedAt: new Date().toISOString()
  }
];

export const defaultEduLessons: EduLesson[] = [
  // Stage 1 Lessons
  {
    id: 'les_1_1_intro',
    stageId: 'stage_1_fundamentals',
    trackId: 'track_kali_cyber',
    lessonNumber: 1,
    slug: 'introduction-to-cybersecurity-and-cia-triad',
    titleAr: 'مقدمة في الأمن السيبراني وثالوث الأمان (CIA Triad)',
    titleEn: 'Introduction to Cybersecurity & The CIA Triad',
    durationMinutes: 20,
    contentAr: `### مفهوم الأمن السيبراني وثالوث الحماية
الأمن السيبراني (Cybersecurity) هو ممارسة حماية الأنظمة الحوسبية، والشبكات، والبيانات الحساسة من الوصول غير المصرح به أو التعديل أو التدمير.

#### أركان ثالوث الأمان (CIA Triad):
1. **السرية (Confidentiality):**
   ضمان أن البيانات لا يمكن الوصول إليها إلا من قِبل الأشخاص أو الأنظمة المصرح لهم بذلك فقط. يتم تطبيقها عبر التشفير (Encryption) والمصادقة متعددة العوامل (MFA) وإدارة الصلاحيات (RBAC).
2. **السلامة والتكامل (Integrity):**
   ضمان دقة وصحة البيانات وعدم التلاعب بها أثناء تخزينها أو نقلها. يتم التأكد منها عبر دوال التجزئة الرياضية (Cryptographic Hashes مثل SHA-256) والتوقيعات الرقمية.
3. **التوفر والإتاحة (Availability):**
   ضمان أن الموارد والخدمات والبيانات متاحة وجاهزة للاستخدام من قبل المصرح لهم كلما دعت الحاجة. يتم الحفاظ عليها عبر أنظمة النسخ الاحتياطي، وتوزيع الأحمال (Load Balancing)، والتصدي لهجمات حجب الخدمة (DDoS).

> **ملاحظة أمان أساسية:**
> الأمن ليس منتجاً تشتريه وتثبته، بل هو نهج مستمر متعدد الطبقات (Defense in Depth) يشمل العنصر البشري، والسياسات، والتقنيات التقنية.`,
    contentEn: `### Fundamentals of Cybersecurity and the CIA Triad
Cybersecurity is the discipline and practice of safeguarding computer systems, networks, and sensitive digital assets from unauthorized access, disruption, or tampering.

#### The Pillars of the CIA Triad:
1. **Confidentiality:** Preventing unauthorized disclosure through strong cryptography, multi-factor authentication, and strict least-privilege access control.
2. **Integrity:** Maintaining the consistency, accuracy, and trustworthiness of data throughout its lifecycle via checksum verification (SHA-256) and digital signatures.
3. **Availability:** Ensuring legitimate users have uninterrupted access to critical systems using redundancy, failover architecture, and DDoS resilience.`,
    attachments: [
      { name: 'CIA_Triad_Summary_CheatSheet.pdf', url: '/assets/docs/cia_triad_guide.pdf', type: 'pdf', size: '1.2 MB' }
    ],
    linuxCommands: [
      {
        command: 'sha256sum sensitive_document.pdf',
        descriptionAr: 'حساب بصمة التجزئة SHA-256 للتحقق من سلامة وعدم تلاعب الملف.',
        descriptionEn: 'Computes cryptographic SHA-256 hash to verify file integrity.',
        example: 'sha256sum report.pdf',
        safetyNote: 'أمر قراءة فقط آمن تماماً.'
      }
    ],
    images: [
      {
        id: 'img_1_1_arch',
        url: '/src/assets/images/edu_lab_diagram_1792006149845.jpg',
        titleAr: 'مخطط بنية المختبر الافتراضي المعزول وثالوث الأمان',
        titleEn: 'Isolated Virtual Lab Architecture & Security Topology',
        descriptionAr: 'رسم توضيحي يوضح فصل بيئة الاختبار الافتراضية عن الشبكة الحقيقية لحماية البيانات وضمان السرية والسلامة.',
        captionAr: 'شكل 1.1: بنية شبكة المختبر الافتراضي وتطبيق مبادئ ثالوث الأمان (CIA Triad)',
        altAr: 'مخطط شبكة مختبر افتراضي معزول يوضح تقسيم الأنظمة وحمايتها',
        altEn: 'Isolated virtual lab topology diagram showing security boundaries',
        order: 1,
        position: 'middle'
      }
    ],
    isFree: true,
    isPublished: true,
    createdAt: new Date('2026-09-01T00:00:00Z').toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'les_1_2_ethics',
    stageId: 'stage_1_fundamentals',
    trackId: 'track_kali_cyber',
    lessonNumber: 2,
    slug: 'ethics-legal-boundaries-and-scope',
    titleAr: 'أخلاقيات الأمن السيبراني ونطاق التفويض القانوني (Scope of Authorization)',
    titleEn: 'Cybersecurity Ethics & Authorized Scope',
    durationMinutes: 25,
    contentAr: `### الأخلاقيات والمسؤولية القانونية
يجب على كل دارس ومهندس أمن سيبراني أن يفهم الفرق الفاصل بين الاختبار المصرح به قانونياً والاختراق غير المشروع.

#### الفروق الجوهرية:
* **القبعة البيضاء (White Hat):** خبراء أمان يعملون بإذن خطي وموثق من مالك النظام بهدف اكتشاف الثغرات والمساعدة في إغلاقها وحماية المستخدمين.
* **القبعة السوداء (Black Hat):** مهاجمون يخترقون الأنظمة دون إذن بحثاً عن مكاسب شخصية أو تخريبية، وهو عمل مُجرّم يعاقب عليه القانون في كافة أنحاء العالم.
* **القبعة الرمادية (Grey Hat):** يفحصون دون إذن مسبق ولكن دون نية تخريبية؛ ورغم ذلك فهو غير قانوني وينطوي على مسؤولية جنائية.

#### وثيقة نطاق العمل (Rules of Engagement & Scope):
قبل فحص أي نظام حقيقي، يجب توقيع وثيقة تحدد:
1. **عناوين IP والأنظمة المسموح بفحصها بدقة (In-Scope).**
2. **الأنظمة المحظور لمسها إطلاقاً (Out-of-Scope).**
3. **أوقات الاختبار المسموح بها لتجنب التأثير على الأعمال التشغيلية.**
4. **آلية الإبلاغ الفوري عند العثور على ثغرات حرجة.**

> ⚠️ **تنبيه قانوني صريح:**
> جميع التمارين والمهام في هذه الدورة يجب أن تُنفذ حصرياً داخل بيئة المختبر الافتراضي المحلي (Virtual Lab) المعزول على جهازك، أو على منصات تدريبية مخصصة ومصرح بها كتابياً. يُحظر تماماً استهداف أي موقع أو خادم أو شبكة عامة دون إذن صريح.`,
    contentEn: `### Ethics, Legal Frameworks & Scope of Authorization
Ethical hackers operate with strict adherence to laws, professional ethics, and explicit scope agreements.

Key aspects include:
- Rules of Engagement (RoE)
- Defined IP targets (In-Scope vs Out-of-Scope)
- Responsible Disclosure Guidelines
- Complete adherence to local cyber crime legislation.`,
    images: [
      {
        id: 'img_1_2_phases',
        url: '/src/assets/images/edu_pentest_phases_1792007742831.jpg',
        titleAr: 'المراحل الخمس المعتمدة لاختبار الاختراق الأخلاقي المصرح به',
        titleEn: 'Authorized Ethical Penetration Testing 5 Phases',
        descriptionAr: 'مخطط تفصيلي للمراحل الخمس المعتمدة لاختبار الأمان الأخلاقي في إطار التفويض المسبق.',
        captionAr: 'شكل 1.2: دورة حياة اختبار الأمان الأخلاقي والالتزام بنطاق العمل المرخص',
        altAr: 'رسم توضيحي للمراحل الخمس لاختبار الاختراق الأخلاقي المصرح به',
        altEn: 'Five phases of authorized ethical penetration testing lifecycle',
        order: 1,
        position: 'middle'
      }
    ],
    isFree: true,
    isPublished: true,
    createdAt: new Date('2026-09-01T00:00:00Z').toISOString(),
    updatedAt: new Date().toISOString()
  },

  // Stage 2 Lessons
  {
    id: 'les_2_1_lab_setup',
    stageId: 'stage_2_kali_setup',
    trackId: 'track_kali_cyber',
    lessonNumber: 1,
    slug: 'building-isolated-virtual-lab-virtualbox',
    titleAr: 'بناء المختبر الافتراضي المعزول باستخدام VirtualBox',
    titleEn: 'Building an Isolated Virtual Lab with VirtualBox',
    durationMinutes: 30,
    contentAr: `### معمارية المختبر الافتراضي الآمن
لبدء تعلم واختبار أدوات Kali Linux بأمان ودون أي خطر على نظامك الأساسي أو شبكتك المنزلية، نقوم ببناء مختبر افتراضي معزول.

#### عناصر المختبر:
1. **نظام المضيف (Host OS):** جهازك الفعلي (Windows, macOS, أو Linux).
2. **برنامج المحاكاة الافتراضية (Hypervisor Type-2):** مثل Oracle VirtualBox المجاني والمفتوح المصدر.
3. **نظام المهاجم الأخلاقي (Attacker VM):** Kali Linux.
4. **نظام الهدف التدريبي (Target VM):** Metasploitable 2 أو OWASP BWA (أجهزة افتراضية مجهزة عمداً بثغرات تدريبية).
5. **الشبكة الافتراضية المعزولة (Host-Only Network أو Internal Network):** لضمان عدم تسرب أي حركة بيانات إلى الإنترنت العام.`,
    contentEn: `### Safe Isolated Virtual Lab Architecture
Learn how to configure an isolated host-only network topology with Kali Linux as the testing guest and Metasploitable as the target guest inside Oracle VirtualBox.`,
    linuxCommands: [
      {
        command: 'sudo apt update && sudo apt upgrade -y',
        descriptionAr: 'تحديث قوائم الحزم وترقية كافة برمجيات نظام Kali Linux إلى آخر إصدار.',
        descriptionEn: 'Updates APT package repository indexes and upgrades all installed packages.',
        example: 'sudo apt update',
        safetyNote: 'يجب تنفيذه بامتيازات المدير sudo.'
      },
      {
        command: 'ip a',
        descriptionAr: 'عرض عناوين IP وواجهات الشبكة الحالية للتحقق من ارتباط الجهاز بالمختبر الداخلي.',
        descriptionEn: 'Displays IP addresses and network interfaces on the Linux system.',
        example: 'ip a show eth0'
      }
    ],
    practicalProject: {
      titleAr: 'مشروع عملي: تثبيت Kali Linux وإعداد شبكة Host-Only',
      titleEn: 'Hands-on Project: Kali Setup on Host-Only Adapter',
      difficulty: 'beginner',
      estimatedHours: 2,
      objectiveAr: 'إنشاء بيئة افتراضية مغلقة وتثبيت Kali Linux وضبط واجهة الشبكة الداخلية.',
      objectiveEn: 'Set up an isolated VM environment with Kali Linux and configure virtual host-only adapter.',
      labEnvironment: {
        targetSystem: 'Oracle VirtualBox 7.x',
        hypervisor: 'Type-2 Hypervisor',
        networkScope: '192.168.56.0/24 (Host-Only Isolated Subnet)',
        warningAr: 'تأكد أن نمط بطاقة الشبكة هو Host-Only لمنع أي اتصال بالشبكات الخارجية أثناء التدريب.',
        warningEn: 'Ensure adapter mode is strictly Host-Only to isolate traffic from external networks.'
      },
      requirements: [
        'Oracle VirtualBox مثبت على جهازك',
        'ملف صورة Kali Linux الافتراضية (OVA أو ISO الرسمية من kali.org)',
        'مساحة تخزين حرة لا تقل عن 25 جيجابايت وذاكرة RAM لا تقل عن 4 جيجابايت'
      ],
      steps: [
        {
          stepNumber: 1,
          titleAr: 'استيراد الآلة الافتراضية',
          titleEn: 'Import Virtual Appliance',
          instructionsAr: 'افتح VirtualBox واضغط File -> Import Appliance واختر ملف Kali Linux OVA الذي قمت بتحميله.',
          instructionsEn: 'Open VirtualBox, choose File -> Import Appliance and select the Kali Linux OVA.'
        },
        {
          stepNumber: 2,
          titleAr: 'ضبط بطاقة الشبكة',
          titleEn: 'Configure Network Adapter',
          instructionsAr: 'في إعدادات الآلة، انتقل إلى Network واختر Adapter 1 على نمط Host-Only Adapter (vboxnet0).',
          instructionsEn: 'In VM Settings -> Network, set Adapter 1 to Host-Only Adapter.'
        },
        {
          stepNumber: 3,
          titleAr: 'تشغيل النظام والتحقق من العنوان',
          titleEn: 'Boot Kali and verify address',
          instructionsAr: 'قم بتشغيل النظام، وسجل الدخول باسم kali وكلمة المرور kali، ثم افتح الطرفية ونفذ الأمر:',
          instructionsEn: 'Boot the machine, log in with user kali / password kali, open terminal and run:',
          command: 'ip -brief address show'
        }
      ],
      expectedResultAr: 'ظهور واجهة eth0 تحمل عنواناً من النطاق 192.168.56.x مع استقرار النظام.',
      expectedResultEn: 'eth0 interface assigned a private IP within 192.168.56.x subnet.'
    },
    images: [
      {
        id: 'img_2_1_vbox',
        url: '/src/assets/images/edu_vbox_setup_1792007692180.jpg',
        titleAr: 'خطوات إعداد VirtualBox وتكوين محول الشبكة المعزول Host-Only',
        titleEn: 'VirtualBox VM Setup & Host-Only Network Configuration',
        descriptionAr: 'دليل مرئي تفصيلي لخطوات إنشاء الآلة الافتراضية، وتخصيص الذاكرة العشوائية والمعالجات، وتفعيل محول Host-Only Adapter.',
        captionAr: 'شكل 2.1: واجهة معالج VirtualBox وإعداد محول الشبكة Host-Only لضمان عزل المختبر',
        altAr: 'شاشة إعداد آلة افتراضية لنظام Kali Linux في VirtualBox مع بطاقة Host-Only',
        altEn: 'VirtualBox VM configuration wizard with Host-Only network adapter settings',
        order: 1,
        position: 'top'
      },
      {
        id: 'img_2_1_desktop',
        url: '/src/assets/images/edu_kali_desktop_terminal_1792007585350.jpg',
        titleAr: 'واجهة سطح مكتب Kali Linux وتشغيل سطر الأوامر الأولي',
        titleEn: 'Kali Linux XFCE Desktop & Primary Terminal Launch',
        descriptionAr: 'واجهة سطح المكتب والطرفية الرئيسية في Kali Linux مع استعراض قائمة أدوات الأمن السيبراني المدمجة.',
        captionAr: 'شكل 2.2: سطح مكتب Kali Linux والطرفية الجاهزة لتنفيذ المهام والاختبارات',
        altAr: 'واجهة سطح مكتب Kali Linux مع الطرفية وشريط الأدوات',
        altEn: 'Kali Linux desktop environment and shell terminal window',
        order: 2,
        position: 'bottom'
      }
    ],
    isFree: true,
    isPublished: true,
    createdAt: new Date('2026-09-01T00:00:00Z').toISOString(),
    updatedAt: new Date().toISOString()
  },

  // Stage 3 Lessons
  {
    id: 'les_3_1_cli_navigation',
    stageId: 'stage_3_linux_cli',
    trackId: 'track_kali_cyber',
    lessonNumber: 1,
    slug: 'linux-terminal-mastery-and-filesystem',
    titleAr: 'احتراف سطر الأوامر ونظام ملفات Linux (FHS)',
    titleEn: 'Linux CLI Mastery & Filesystem Hierarchy',
    durationMinutes: 35,
    contentAr: `### هيكلية نظام الملفات في Linux
يبدأ كل شيء في Linux من الجذر (Root Directory) المرموز له بشرطة مائلة \`/\`، ولا توجد أحرف للأقراص مثل C: أو D: كما في Windows.

#### أهم الدلائل في النظام:
* \`/etc\`: يحتوي على جميع ملفات التكوين والإعدادات للنظام والخدمات (مثل \`/etc/passwd\` و\`/etc/shadow\`).
* \`/var/log\`: يحتوي على سجلات الأحداث وسجلات الأمان (Security Logs).
* \`/bin\` و\`/sbin\`: البرامج والأوامر التنفيذية الأساسية للنظام.
* \`/home\` و\`/root\`: المجلدات الشخصية للمستخدمين العاديين ولمدير النظام.
* \`/tmp\`: ملفات مؤقتة تُمسح دورياً عند إعادة التشغيل.

#### أذونات الملفات (Permissions):
تتكون من ثلاثة أقسام: المالك (Owner)، المجموعة (Group)، والآخرون (Others):
* \`r\` (Read = 4)
* \`w\` (Write = 2)
* \`x\` (Execute = 1)
مثال: \`chmod 750 script.sh\` يمنح المالك كافة الصلاحيات (7)، والمجموعة القراءة والتشغيل (5)، وباقي المستخدمين لا شيء (0).`,
    contentEn: `### Understanding the Filesystem Hierarchy Standard (FHS)
Linux organizes files in a single unified tree starting from root \`/\`. Key directories include \`/etc\` for system configurations, \`/var/log\` for audit trails, and \`/home\` for user directories.`,
    linuxCommands: [
      {
        command: 'ls -lah /var/log',
        descriptionAr: 'عرض محتويات مجلد السجلات بالتفصيل الكامل مع الأحجام بصيغة مقروءة والملفات المخفية.',
        descriptionEn: 'Lists directory contents in detailed long format with human-readable sizes and hidden files.',
        example: 'ls -lah'
      },
      {
        command: 'grep -rnw "/etc" -e "PORT" 2>/dev/null',
        descriptionAr: 'البحث عن كلمة PORT داخل ملفات مجلد /etc بشكل متكرر مع تجاهل رسائل رفض الإذن.',
        descriptionEn: 'Recursively searches for PORT keyword across /etc directory suppressing permission errors.'
      },
      {
        command: 'chmod 700 ~/.ssh && chmod 600 ~/.ssh/id_rsa',
        descriptionAr: 'تأمين مجلد ومفتاح SSH الخاص بمنح الصلاحيات للمالك فقط ومنع القراءة من أي مستخدم آخر.',
        descriptionEn: 'Secures private SSH directory and keys ensuring owner-only access.'
      }
    ],
    images: [
      {
        id: 'img_3_1_cli_perm',
        url: '/src/assets/images/edu_linux_cli_1792007708961.jpg',
        titleAr: 'تفكيك أذونات الملفات في Linux وشرح أمر chmod وصلاحيات root',
        titleEn: 'Linux File Permissions Breakdown (chmod rwx) & User Privileges',
        descriptionAr: 'مخطط تعليمي يفكك بالتفصيل خانات الإذن rwx للمالك والمجموعة والآخرين ومقارنتها بالصيغة الثمانية (Octal).',
        captionAr: 'شكل 3.1: تفكيك أذونات الملفات وسطر الأوامر وصلاحيات root مقارنة بالمستخدم العادي',
        altAr: 'شاشة طرفية توضح تحليل أذونات الملفات rwx وأمر chmod في لينكس',
        altEn: 'Linux terminal screen demonstrating file permissions breakdown and chmod commands',
        order: 1,
        position: 'middle'
      }
    ],
    isFree: true,
    isPublished: true,
    createdAt: new Date('2026-09-01T00:00:00Z').toISOString(),
    updatedAt: new Date().toISOString()
  },

  // Stage 4 Lessons
  {
    id: 'les_4_1_tcp_ip_protocols',
    stageId: 'stage_4_networking',
    trackId: 'track_kali_cyber',
    lessonNumber: 1,
    slug: 'networking-fundamentals-tcp-ip-and-ports',
    titleAr: 'أساسيات الشبكات: بروتوكولات TCP/IP، المنافذ، والمصافحة الثلاثية',
    titleEn: 'Networking Core: TCP/IP Stack & 3-Way Handshake',
    durationMinutes: 30,
    contentAr: `### كيف تتواصل الحواسيب عبر الشبكة؟
كل عملية فحص أو حماية سيبرانية تعتمد بشكل مباشر على فهم عميق لبروتوكول TCP/IP.

#### المصافحة الثلاثية لـ TCP (TCP 3-Way Handshake):
لإنشاء اتصال موثوق بين جهازين:
1. يرسل العميل حزمة **SYN** (Synchronize) تحمل رقم تسلسلي عشوائي.
2. يرد الخادم بحزمة **SYN-ACK** (Synchronize-Acknowledgment) تأكيداً للاستلام.
3. يرسل العميل حزمة **ACK** (Acknowledgment) نهائية، ويبدأ تبادل البيانات.

#### المنافذ الشائعة والمهمة أمنياً:
* **Port 21:** FTP (نقل الملفات - غير مشفر)
* **Port 22:** SSH (إدارة آمنة ومشفرة)
* **Port 53:** DNS (تحليل أسماء النطاقات)
* **Port 80 / 443:** HTTP / HTTPS (تصفح الويب)
* **Port 445:** SMB (مشاركة الملفات في Windows - هدف شهير لثغرات مثل EternalBlue)`,
    contentEn: `### Network Protocols & TCP 3-Way Handshake
Explaining the SYN, SYN-ACK, ACK handshake mechanism, common networking ports, and how firewalls and network monitors intercept connections.`,
    linuxCommands: [
      {
        command: 'ss -tulpn',
        descriptionAr: 'عرض جميع المنافذ المفتوحة والخدمات المستمعة (Listening) حالياً على الجهاز وعناوين الارتباط.',
        descriptionEn: 'Shows all active listening TCP and UDP sockets along with process identifiers.'
      },
      {
        command: 'dig +short kayansoft.com A',
        descriptionAr: 'الاستعلام عن سجلات نظام أسماء النطاقات DNS وعنوان IP للنطاق.',
        descriptionEn: 'Performs DNS lookup query retrieving IP address mapping.'
      }
    ],
    images: [
      {
        id: 'img_4_1_tcp',
        url: '/src/assets/images/edu_networking_tcp_handshake_1792007585740.jpg',
        titleAr: 'مخطط المصافحة الثلاثية في بروتوكول TCP/IP وتبادل حزم SYN وACK',
        titleEn: 'TCP/IP 3-Way Handshake Connection Protocol & State Flow',
        descriptionAr: 'مخطط تعليمي يوضح تسلسل تبادل حزم المصافحة الثلاثية بين العميل والخادم وحالات المنافذ المستمعة والمغلقة.',
        captionAr: 'شكل 4.1: مراحل المصافحة الثلاثية لبروتوكول TCP وآلية تمييز المنافذ المفتوحة أثناء الفحص',
        altAr: 'مخطط توضيحي لحزم المصافحة الثلاثية في بروتوكول TCP بين العميل والخادم',
        altEn: 'TCP 3-way handshake diagram illustrating SYN, SYN-ACK and ACK packet flows',
        order: 1,
        position: 'middle'
      }
    ],
    isFree: true,
    isPublished: true,
    createdAt: new Date('2026-09-01T00:00:00Z').toISOString(),
    updatedAt: new Date().toISOString()
  },

  // Stage 5 Lessons
  {
    id: 'les_5_1_python_sockets',
    stageId: 'stage_5_python_security',
    trackId: 'track_kali_cyber',
    lessonNumber: 1,
    slug: 'python-socket-programming-and-automation',
    titleAr: 'برمجة الشبكات بلغة Python: بناء ماسح منافذ بسيط (Port Scanner)',
    titleEn: 'Python Sockets: Building a Simple Port Scanner',
    durationMinutes: 35,
    contentAr: `### لماذا Python في الأمن السيبراني؟
Python هي اللغة الأولى في مجال الأمن السيبراني لأنها تتيح كتابة أدوات سريعة للأتمتة وتحليل الحزم واختبار الأنظمة بأقل عدد من أسطر الكود.

#### مكتبة \`socket\` في Python:
تتيح الاتصال المباشر بطبقة النقل (Transport Layer) عبر الشبكة.

#### كود ماسح المنافذ البسيط (للاستخدام في المختبر المحلي فقط):
\`\`\`python
import socket

target_ip = "127.0.0.1" # فحص الجهاز المحلي فقط
ports_to_check = [21, 22, 80, 443, 8080]

print(f"[*] Starting local scan on: {target_ip}")
for port in ports_to_check:
    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    sock.settimeout(0.5)
    result = sock.connect_ex((target_ip, port))
    if result == 0:
        print(f"[+] Port {port} is OPEN")
    else:
        print(f"[-] Port {port} is CLOSED")
    sock.close()
\`\`\`

> 💡 **مبدأ البرمجة الآمنة:**
> عند كتابة نصوص فحص برمجية، احرص دائماً على إضافة مهلة انتظار (\`timeout\`) لمنع تجمد البرنامج عند عدم استجابة الهدف.`,
    contentEn: `### Python for Cybersecurity Automation
Learn how to use Python's built-in \`socket\` module to programmatically interact with TCP endpoints and detect open services within local sandbox environments.`,
    linuxCommands: [
      {
        command: 'python3 -c "import socket; print(socket.gethostbyname(\'localhost\'))"',
        descriptionAr: 'اختبار دالة socket المدمجة في Python وطباعة عنوان الـ IP المحلي.',
        descriptionEn: 'Executes a one-line Python test checking host resolution.'
      }
    ],
    images: [
      {
        id: 'img_5_1_socket_script',
        url: '/src/assets/images/edu_python_script_1792007726081.jpg',
        titleAr: 'كود سكريبت فحص المنافذ بلغة Python عبر مكتبة socket ومخرجات التنفيذ',
        titleEn: 'Python Socket Port Scanner Code Structure & Scanner Output',
        descriptionAr: 'هيكلية سكريبت بايثون لاستكشاف المنافذ المحلية مع معالجة الاستثناءات وتوضيح حالات OPEN وCLOSED على الطرفية.',
        captionAr: 'شكل 5.1: بنية سكريبت Python لفحص منافذ 127.0.0.1 ونتيجة الفحص على الطرفية',
        altAr: 'كود بايثون ملون لسكريبت فحص المنافذ وخرج التنفيذ على الطرفية',
        altEn: 'Python source code for socket port scanner and simulated terminal scan output',
        order: 1,
        position: 'middle'
      }
    ],
    isFree: true,
    isPublished: true,
    createdAt: new Date('2026-09-01T00:00:00Z').toISOString(),
    updatedAt: new Date().toISOString()
  },

  // Stage 6 Lessons
  {
    id: 'les_6_1_nmap_wireshark',
    stageId: 'stage_6_recon_nmap_wireshark',
    trackId: 'track_kali_cyber',
    lessonNumber: 1,
    slug: 'network-recon-with-nmap-and-wireshark',
    titleAr: 'الاستطلاع وفحص المنافذ باستخدام Nmap وتحليل الحزم بـ Wireshark',
    titleEn: 'Network Recon with Nmap & Wireshark Analysis',
    durationMinutes: 40,
    contentAr: `### أداة Nmap (Network Mapper)
تُعد أداة Nmap المعيار القياسي عالمياً لفحص الشبكات واكتشاف الأجهزة والخدمات النشطة.

#### أشهر أنماط الفحص في Nmap:
* **فحص TCP SYN الفردي (\`-sS\`):** يُعرف بالفحص النصف مفتوح (Stealth Scan)؛ حيث يرسل حزمة SYN، فإذا رد الهدف بـ SYN-ACK، يرد Nmap بـ RST فوراً لقطع الاتصال دون إكمال المصافحة الثلاثية، مما يقلل تسجيل الاتصال في سجلات التطبيقات.
* **فحص كشف الإصدارات (\`-sV\`):** يرسل مجسات محددة لتحديد اسم الخدمة ورقم إصدارها الدقيق (مثل Apache 2.4.50).
* **الفحص الشامل الافتراضي (\`-A\`):** يشمل كشف الإصدارات، ونظام التشغيل، ومسار التوجيه (Traceroute)، ومخطوطات NSE الأساسية.

#### تحليل الحزم عبر Wireshark:
Wireshark هو محلل بروتوكولات الشبكة الأكثر شهرة في العالم:
* استخدام فلاتر العرض (Display Filters) مثل:
  - \`ip.addr == 192.168.56.10\` (تصفية حركة جهاز محدد)
  - \`tcp.port == 80\` (مراقبة حركة HTTP غير المشفرة)
  - \`http.request.method == "POST"\` (فحص طلبات إرسال البيانات)`,
    contentEn: `### Network Reconnaissance with Nmap & Traffic Inspection via Wireshark
Deep dive into TCP SYN scans (-sS), service fingerprinting (-sV), and packet capture filtering within Wireshark.`,
    linuxCommands: [
      {
        command: 'nmap -sS -p 22,80,443 -Pn 192.168.56.10',
        descriptionAr: 'إجراء فحص SYN للمنافذ المحددة على هدف المختبر الافتراضي المحلي.',
        descriptionEn: 'Performs a stealth TCP SYN scan against specified ports on local lab target.',
        safetyNote: 'نفذ فقط على عنوان IP الخاص بجهاز المختبر المحلي لديك.'
      },
      {
        command: 'tshark -i eth0 -f "tcp port 80" -c 10',
        descriptionAr: 'التقاط أول 10 حزم بيانات مارة عبر المنفذ 80 في الطرفية باستخدام أداة tshark.',
        descriptionEn: 'Captures first 10 packets on port 80 via terminal interface tshark.'
      }
    ],
    images: [
      {
        id: 'img_6_1_nmap_wireshark',
        url: '/src/assets/images/edu_nmap_wireshark_scan_1792007588216.jpg',
        titleAr: 'فحص المنافذ والخدمات بـ Nmap ومطابقة الحزم الملتقطة في Wireshark',
        titleEn: 'Nmap Port & Service Scan with Live Wireshark Packet Inspection',
        descriptionAr: 'شاشة مقارنة توضح أوامر فحص Nmap للخدمات مع تحليل حزم SYN وRST الملتقطة في بيئة Wireshark.',
        captionAr: 'شكل 6.1: مطابقة نتائج فحص Nmap مع تحليل تدفق الحزم عبر Wireshark',
        altAr: 'شاشة مقسمة لنتائج فحص أداة Nmap مع واجهة التقاط حزم Wireshark',
        altEn: 'Split view of Nmap port scan execution and Wireshark packet capture analysis',
        order: 1,
        position: 'middle'
      }
    ],
    isFree: true,
    isPublished: true,
    createdAt: new Date('2026-09-01T00:00:00Z').toISOString(),
    updatedAt: new Date().toISOString()
  },

  // Stage 7 Lessons
  {
    id: 'les_7_1_pentest_labs',
    stageId: 'stage_7_pentesting_labs',
    trackId: 'track_kali_cyber',
    lessonNumber: 1,
    slug: 'ethical-pentesting-methodologies-and-vulnerability-scanning',
    titleAr: 'منهجية اختبار الاختراق واكتشاف الثغرات في أهداف المختبر',
    titleEn: 'Pentesting Methodologies & Vulnerability Discovery',
    durationMinutes: 45,
    contentAr: `### مراحل اختبار الاختراق القياسية (PTES)
يتبع اختبار الاختراق الاحترافي معيار PTES (Penetration Testing Execution Standard):
1. **الاتفاق المسبق وتحديد النطاق (Pre-engagement Interactions):** تحديد الأهداف ونطاق الصلاحيات.
2. **جمع المعلومات والاستطلاع (Intelligence Gathering):** فحص البنية التحتية والأنظمة.
3. **نمذجة التهديدات (Threat Modeling):** تحليل سيناريوهات الهجوم المحتملة.
4. **تحليل الثغرات (Vulnerability Analysis):** اكتشاف نقاط الضعف البرمجية أو أخطاء التكوين (Misconfigurations).
5. **الاستغلال المصرح به (Exploitation):** إثبات قابلية استغلال الثغرة في بيئة آمنة (Proof of Concept).
6. **ما بعد الاستغلال (Post-Exploitation):** تقييم حجم الضرر المحتمل وما يمكن الوصول إليه.
7. **كتابة التقرير وسبل المعالجة (Reporting & Remediation):** أهم خطوة تتضمن توضيح الخطورة وخطة المعالجة للمطورين ومديري الأنظمة.

> 🛡️ **مبدأ الحماية الاستباقية:**
> الهدف الحقيقي من اختبار الاختراق ليس مجرد العثور على ثغرة، بل تقديم خطة عملية وموثقة لإغلاقها وتحصين الأنظمة ضد المهاجمين الحقيقيين.`,
    contentEn: `### Penetration Testing Execution Standard (PTES)
Step-by-step review of standard industry methodology from scoping and vulnerability scanning to PoC validation and remediation reporting.`,
    linuxCommands: [
      {
        command: 'searchsploit "vsftpd 2.3.4"',
        descriptionAr: 'البحث في قاعدة بيانات الثغرات المحلية exploit-db عن ثغرات الإصدار المذكور.',
        descriptionEn: 'Searches local Exploit-DB archive for known vulnerabilities affecting software versions.'
      }
    ],
    images: [
      {
        id: 'img_7_1_pentest_methodology',
        url: '/src/assets/images/edu_pentest_phases_1792007742831.jpg',
        titleAr: 'مخطط المراحل الخمس لاختبار الاختراق الأخلاقي في البيئات المصرح بها',
        titleEn: 'Authorized Penetration Testing 5 Phases & Scope',
        descriptionAr: 'مخطط تعليمي يوضح تدفق العمليات من الاستطلاع والمسح إلى استغلال الثغرات التجريبي وصياغة تقارير المعالجة.',
        captionAr: 'شكل 7.1: المنهجية التطبيقية لاختبار الثغرات والتوثيق الأمني',
        altAr: 'رسم توضيحي لمراحل اختبار الأمان على أهداف المختبر المعزولة',
        altEn: 'Diagram showing the 5 stages of authorized ethical penetration testing',
        order: 1,
        position: 'middle'
      }
    ],
    isFree: true,
    isPublished: true,
    createdAt: new Date('2026-09-01T00:00:00Z').toISOString(),
    updatedAt: new Date().toISOString()
  },

  // Stage 8 Lessons
  {
    id: 'les_8_1_defense_ufw',
    stageId: 'stage_8_defense_monitoring',
    trackId: 'track_kali_cyber',
    lessonNumber: 1,
    slug: 'network-defense-and-firewall-configuration-ufw',
    titleAr: 'الدفاع السيبراني وإعداد جدران الحماية (UFW & iptables)',
    titleEn: 'Host Hardening & Firewall Configuration with UFW',
    durationMinutes: 35,
    contentAr: `### تأمين خوادم Linux وجدران الحماية
الأمن الدفاعي (Blue Teaming) هو الركيزة الأساسية لحماية أي منشأة رقمية.

#### استراتيجية الجدار الناري الافتراضية (Default Deny):
القاعدة الذهبية في أمان الشبكات هي: **حظر كل شيء افتراضياً، والسماح فقط بما هو ضروري صراحة (Drop All by Default, Allow Only by Exception).**

#### إدارة UFW (Uncomplicated Firewall):
أداة سهلة وقوية للتحكم في قواعد حزم نواة Linux (netfilter/iptables):
1. ضبط السياسة الافتراضية: حظر الوارد، والسماح بالصادر.
2. فتح المنافذ المعتمدة فقط (مثل SSH من عنوان IP محدد).
3. تفعيل الحماية من هجمات التخمين بتحديد معدل الاتصال (Rate Limiting).`,
    contentEn: `### Hardening Linux and Managing Firewalls
Learn the Default Deny principle, setting up UFW rules, rate-limiting SSH connections to mitigate brute-force attempts, and auditing security logs.`,
    linuxCommands: [
      {
        command: 'sudo ufw default deny incoming && sudo ufw default allow outgoing',
        descriptionAr: 'ضبط السياسة الأمنية الافتراضية للجدار الناري لحظر أي اتصال وارد غير مصرح به.',
        descriptionEn: 'Sets default firewall policies to drop inbound connections and permit outbound traffic.'
      },
      {
        command: 'sudo ufw limit 22/tcp',
        descriptionAr: 'تطبيق تحديد معدل الاتصال على منفذ SSH لمنع محاولات التخمين العشوائي لكلمات المرور.',
        descriptionEn: 'Rate limits connections to SSH port 22 blocking brute-force attacks.'
      },
      {
        command: 'sudo ufw status verbose',
        descriptionAr: 'عرض حالة جدار الحماية UFW وجميع القواعد النشطة بالتفصيل.',
        descriptionEn: 'Displays detailed status of active firewall rules.'
      }
    ],
    images: [
      {
        id: 'img_8_1_ufw_defense',
        url: '/src/assets/images/edu_firewall_ufw_defense_1792007586472.jpg',
        titleAr: 'بنية جدار الحماية UFW في Linux وتطبيق سياسة المنع الافتراضي وتصفية المنافذ',
        titleEn: 'Linux UFW & iptables Architecture: Default Deny & Port Filtering',
        descriptionAr: 'رسم بياني يوضح مسار حزم الشبكة عبر جدار الحماية UFW وتطبيق قيود المنافذ وحظر الهجمات.',
        captionAr: 'شكل 8.1: هندسة جدار حماية لينكس UFW وتطبيق مبدأ المنع الافتراضي',
        altAr: 'مخطط قواعد جدار الحماية UFW في لينكس وتصفية المنافذ الواردة',
        altEn: 'Linux UFW firewall architecture diagram with rule filtering and logging',
        order: 1,
        position: 'middle'
      }
    ],
    isFree: true,
    isPublished: true,
    createdAt: new Date('2026-09-01T00:00:00Z').toISOString(),
    updatedAt: new Date().toISOString()
  },

  // Stage 9 Lessons
  {
    id: 'les_9_1_capstone_project',
    stageId: 'stage_9_capstone_cert',
    trackId: 'track_kali_cyber',
    lessonNumber: 1,
    slug: 'capstone-project-and-final-assessment',
    titleAr: 'المشروع العملي النهائي والتقييم الشامل للاعتماد',
    titleEn: 'Capstone Lab Audit & Final Certification Exam',
    durationMinutes: 45,
    contentAr: `### المشروع التكاملي النهائي
في هذا المشروع النهائي، تجمع كافة المهارات التي اكتسبتها عبر المراحل السابقة لتنفيذ تدقيق أمني ومراجعة شاملة لبيئة المختبر المحلي.

#### أهداف التقييم النهائي:
1. إثبات القدرة على التحقق من صحة إعدادات الشبكة المعزولة.
2. تنفيذ فحص شامل للخدمات النشطة وتحديد نقاط الضعف.
3. وضع خطة تحصين دفاعية وتطبيق قواعد جدار الحماية المناسبة.
4. اجتياز الاختبار النظري والعملي النهائي بنسبة 70% فما فوق للحصول على شهادة منصة كيان المعتمدة رقمياً.

> 🎓 **شروط الحصول على شهادة الإتمام:**
> * إكمال ما لا يقل عن 80% من دروس المسار.
> * اجتياز التقييم النهائي بدرجة لا تقل عن 70%.
> * الحصول على كود تحقق رقمي فريد يمكن التحقق من صحته عبر رابط الشهادة العام في المنصة.`,
    contentEn: `### Capstone Project & Certification Requirements
Integrate your Kali Linux command line proficiency, networking inspection, and defense strategies to pass the final evaluation and earn your verified certificate.`,
    practicalProject: {
      titleAr: 'مشروع التخرج: تدقيق وتحصين مختبر Linux متكامل',
      titleEn: 'Capstone Project: Lab Audit and Host Hardening',
      difficulty: 'advanced',
      estimatedHours: 4,
      objectiveAr: 'فحص خادم تجريبي محلي، رصد المنافذ المفتوحة، صياغة تقرير أمني، وتطبيق جدار ناري لحظر الثغرات.',
      objectiveEn: 'Audit a local lab machine, identify vulnerable services, and apply defensive firewall rules.',
      labEnvironment: {
        targetSystem: 'Ubuntu/Debian Server (Local VM)',
        hypervisor: 'VirtualBox Host-Only Network',
        networkScope: '192.168.56.0/24',
        warningAr: 'نفذ التدقيق والتحصين على آلتك الافتراضية فقط.',
        warningEn: 'Apply tests strictly on your local virtual machine instance.'
      },
      requirements: [
        'إكمال جميع مراحل المسار السابقة',
        'تشغيل بيئة Kali Linux وآلة الهدف في المختبر المحلي',
        'مفكرة لتدوين نتائج الفحص وصياغة التقرير'
      ],
      steps: [
        {
          stepNumber: 1,
          titleAr: 'الفحص والاستطلاع الأولي',
          titleEn: 'Initial Reconnaissance',
          instructionsAr: 'قم بفحص كامل لمنافذ الهدف الافتراضي المحلي وسجل الخدمات المكتشفة.',
          instructionsEn: 'Scan the target VM and document listening ports and services.',
          command: 'nmap -sV -p- 192.168.56.10'
        },
        {
          stepNumber: 2,
          titleAr: 'تطبيق خطة التحصين الدفاعي',
          titleEn: 'Apply Defense Hardening',
          instructionsAr: 'قم بتفعيل الجدار الناري UFW وحظر كافة الخدمات غير الضرورية.',
          instructionsEn: 'Activate UFW and restrict access only to secure services.',
          command: 'sudo ufw default deny incoming && sudo ufw allow from 192.168.56.1 to any port 22'
        },
        {
          stepNumber: 3,
          titleAr: 'إعادة الفحص والتحقق من الإغلاق',
          titleEn: 'Rescan and Verify Remediation',
          instructionsAr: 'أعد فحص الهدف وتأكد من أن المنافذ غير المصرح بها أصبحت مغلقة أو مفلترة (Filtered).',
          instructionsEn: 'Rescan the target to verify vulnerable ports are now closed or filtered.',
          command: 'nmap -sS -p- 192.168.56.10'
        }
      ],
      expectedResultAr: 'تحصين النظام بنجاح وتأكيد إغلاق كافة المنافذ غير المستخدمة.',
      expectedResultEn: 'Host successfully hardened with all non-essential ports filtered.'
    },
    images: [
      {
        id: 'img_9_1_capstone_workflow',
        url: '/src/assets/images/edu_capstone_lab_1792007761511.jpg',
        titleAr: 'المخطط التنفيذي لمشروع التخرج: تدقيق الأمان، مراقبة الشبكة، وصياغة التقرير',
        titleEn: 'Capstone Security Audit Workflow: Hardening, IDS Monitoring & Reporting',
        descriptionAr: 'مخطط شامل لتدفق مراحل تنفيذ تدقيق الأمان لمشروع التخرج وتطبيق التحصين وإصدار تقرير المطابقة النهائي.',
        captionAr: 'شكل 9.1: المخطط التنفيذي لمشروع التخرج ومراجعة وتدقيق معايير الأمان الشاملة',
        altAr: 'مخطط متكامل لخطوات تدقيق أمان المختبر وإعداد تقرير الأمان النهائي',
        altEn: 'Comprehensive capstone cybersecurity audit workflow diagram',
        order: 1,
        position: 'middle'
      }
    ],
    isFree: true,
    isPublished: true,
    createdAt: new Date('2026-09-01T00:00:00Z').toISOString(),
    updatedAt: new Date().toISOString()
  }
];

export const defaultEduAssessments: EduAssessment[] = [
  // Stage 1 Quiz
  {
    id: 'quiz_stage_1',
    stageId: 'stage_1_fundamentals',
    trackId: 'track_kali_cyber',
    lessonId: 'les_1_1_intro',
    titleAr: 'اختبار المرحلة 1: أساسيات الأمن السيبراني والأخلاقيات',
    titleEn: 'Stage 1 Quiz: Fundamentals & Ethics',
    descAr: 'اختبار قصير للتأكد من استيعاب ثالوث الأمان CIA ونطاق التفويض القانوني.',
    descEn: 'Short quiz testing comprehension of the CIA Triad and ethical boundaries.',
    passingScore: 70,
    timeLimitMinutes: 10,
    isFinal: false,
    questions: [
      {
        id: 'q1_1',
        questionAr: 'ما هو الركن في ثالوث الأمان (CIA) الذي يضمن عدم التلاعب بالبيانات أو تعديلها دون تصريح؟',
        questionEn: 'Which pillar of the CIA Triad ensures data has not been modified or tampered with?',
        options: [
          { id: 'opt_a', textAr: 'السرية (Confidentiality)', textEn: 'Confidentiality' },
          { id: 'opt_b', textAr: 'السلامة والتكامل (Integrity)', textEn: 'Integrity' },
          { id: 'opt_c', textAr: 'التوفر والإتاحة (Availability)', textEn: 'Availability' },
          { id: 'opt_d', textAr: 'عدم الإنكار (Non-Repudiation)', textEn: 'Non-Repudiation' }
        ],
        correctOptionId: 'opt_b',
        explanationAr: 'ركن السلامة والتكامل (Integrity) يركز على حماية البيانات من التعديل غير المصرح به وضمان صحتها، مثل استخدام التجزئة SHA-256.',
        explanationEn: 'Integrity ensures data remains accurate and unaltered throughout its lifecycle.',
        points: 25
      },
      {
        id: 'q1_2',
        questionAr: 'ما هي الوثيقة الأساسية التي تحدد الأنظمة المسموح باختبارها والمحظورة قبل بدء اختبار الاختراق؟',
        questionEn: 'Which document formally defines what targets are allowed or forbidden during testing?',
        options: [
          { id: 'opt_a', textAr: 'رخصة الاستخدام العامة (GPL)', textEn: 'General Public License (GPL)' },
          { id: 'opt_b', textAr: 'نطاق العمل وقواعد الاشتباك (Rules of Engagement & Scope)', textEn: 'Rules of Engagement & Scope' },
          { id: 'opt_c', textAr: 'سياسة الخصوصية (Privacy Policy)', textEn: 'Privacy Policy' },
          { id: 'opt_d', textAr: 'شهادة SSL/TLS', textEn: 'SSL/TLS Certificate' }
        ],
        correctOptionId: 'opt_b',
        explanationAr: 'وثيقة نطاق العمل وقواعد الاشتباك (RoE) هي الاتفاقية القانونية الملزمة التي تحدد ما هو مسموح بفحصه وما هو محظور.',
        explanationEn: 'Rules of Engagement and Scope define the exact legal targets, timing, and boundaries.',
        points: 25
      },
      {
        id: 'q1_3',
        questionAr: 'أي من الأوامر التالية يُستخدم للتحقق من سلامة ملف ومطابقة بصمته الرقمية؟',
        questionEn: 'Which command is used to verify the cryptographic checksum of a file?',
        options: [
          { id: 'opt_a', textAr: 'sha256sum filename', textEn: 'sha256sum filename' },
          { id: 'opt_b', textAr: 'chmod 777 filename', textEn: 'chmod 777 filename' },
          { id: 'opt_c', textAr: 'rm -rf filename', textEn: 'rm -rf filename' },
          { id: 'opt_d', textAr: 'ping filename', textEn: 'ping filename' }
        ],
        correctOptionId: 'opt_a',
        explanationAr: 'أمر sha256sum يقوم بحساب دالة التجزئة للملف للتحقق من سلامته وعدم تعديله.',
        explanationEn: 'sha256sum calculates the cryptographic SHA-256 hash of a file.',
        points: 25
      },
      {
        id: 'q1_4',
        questionAr: 'أين يجب أن تجرى كافة التمارين العملية والتطبيقية في مسارات الأمن السيبراني؟',
        questionEn: 'Where should all cybersecurity practical exercises be conducted?',
        options: [
          { id: 'opt_a', textAr: 'على أي موقع عام على الإنترنت', textEn: 'On any public internet website' },
          { id: 'opt_b', textAr: 'داخل بيئة مختبر افتراضي محلي معزول أو نظام مصرح باختباره صراحة', textEn: 'Inside an isolated local virtual lab or explicitly authorized target' },
          { id: 'opt_c', textAr: 'على خوادم شركات الاتصالات', textEn: 'On telecommunication servers' },
          { id: 'opt_d', textAr: 'على أجهزة الجيران دون علمهم', textEn: 'On neighboring devices without consent' }
        ],
        correctOptionId: 'opt_b',
        explanationAr: 'يجب أن تُجرى التطبيقات حصراً داخل مختبر افتراضي محلي معزول أو أهداف مصرح باختبارها كتابياً منعاً لأي ضرر أو مسؤولية قانونية.',
        explanationEn: 'Testing must always remain within isolated virtual lab environments or explicitly authorized scope.',
        points: 25
      }
    ],
    isPublished: true,
    createdAt: new Date('2026-09-01T00:00:00Z').toISOString(),
    updatedAt: new Date().toISOString()
  },

  // Final Assessment (Stage 9)
  {
    id: 'quiz_final_assessment',
    stageId: 'stage_9_capstone_cert',
    trackId: 'track_kali_cyber',
    lessonId: 'les_9_1_capstone_project',
    titleAr: 'التقييم الشامل النهائي لنيل شهادة الاعتماد في Kali Linux والأمن السيبراني',
    titleEn: 'Comprehensive Final Evaluation for Certified Cybersecurity Specialist',
    descAr: 'الامتحان النهائي المتكامل المكون من 10 أسئلة تخصصية لتحديد استحقاق شهادة منصة كيان الموثقة.',
    descEn: 'Final comprehensive 10-question evaluation certifying foundational proficiency in Kali Linux and Cybersecurity.',
    passingScore: 70,
    timeLimitMinutes: 20,
    isFinal: true,
    questions: [
      {
        id: 'fq_1',
        questionAr: 'في بروتوكول TCP، ما هي الحزمة الأولى التي يرسلها العميل لبدء المصافحة الثلاثية (3-Way Handshake)؟',
        questionEn: 'In TCP protocol, what is the initial packet sent to initiate the 3-Way Handshake?',
        options: [
          { id: 'opt_1', textAr: 'ACK', textEn: 'ACK' },
          { id: 'opt_2', textAr: 'SYN', textEn: 'SYN' },
          { id: 'opt_3', textAr: 'FIN', textEn: 'FIN' },
          { id: 'opt_4', textAr: 'RST', textEn: 'RST' }
        ],
        correctOptionId: 'opt_2',
        explanationAr: 'تبدأ المصافحة بإرسال حزمة SYN من العميل، ثم يرد الخادم بـ SYN-ACK، ثم يرسل العميل ACK.',
        explanationEn: 'The handshake begins with a SYN packet from the client.',
        points: 10
      },
      {
        id: 'fq_2',
        questionAr: 'ما المنفذ الافتراضي المخصص لبروتوكول الإدارة الآمنة والمشفرة SSH؟',
        questionEn: 'What is the default TCP port for SSH secure remote administration?',
        options: [
          { id: 'opt_1', textAr: 'Port 21', textEn: 'Port 21' },
          { id: 'opt_2', textAr: 'Port 22', textEn: 'Port 22' },
          { id: 'opt_3', textAr: 'Port 80', textEn: 'Port 80' },
          { id: 'opt_4', textAr: 'Port 443', textEn: 'Port 443' }
        ],
        correctOptionId: 'opt_2',
        explanationAr: 'منفذ SSH الافتراضي هو المنفذ 22.',
        explanationEn: 'Port 22 is standard for SSH.',
        points: 10
      },
      {
        id: 'fq_3',
        questionAr: 'أي أمر في Linux يُستخدم لعرض المنافذ المفتوحة والخدمات المستمعة وحالة الاتصالات النشطة؟',
        questionEn: 'Which Linux command displays active listening sockets and open ports?',
        options: [
          { id: 'opt_1', textAr: 'ss -tulpn', textEn: 'ss -tulpn' },
          { id: 'opt_2', textAr: 'cat /etc/passwd', textEn: 'cat /etc/passwd' },
          { id: 'opt_3', textAr: 'chmod +x', textEn: 'chmod +x' },
          { id: 'opt_4', textAr: 'whoami', textEn: 'whoami' }
        ],
        correctOptionId: 'opt_1',
        explanationAr: 'أمر ss (Socket Statistics) مع المعاملات -tulpn يعرض كافة منافذ TCP وUDP المستمعة مع أسماء العمليات.',
        explanationEn: 'ss -tulpn provides a comprehensive summary of open listening ports.',
        points: 10
      },
      {
        id: 'fq_4',
        questionAr: 'ما هو خيار فحص النصف المفتوح (TCP SYN Stealth Scan) في أداة Nmap؟',
        questionEn: 'Which parameter specifies a TCP SYN Stealth scan in Nmap?',
        options: [
          { id: 'opt_1', textAr: '-sT', textEn: '-sT' },
          { id: 'opt_2', textAr: '-sS', textEn: '-sS' },
          { id: 'opt_3', textAr: '-sU', textEn: '-sU' },
          { id: 'opt_4', textAr: '-O', textEn: '-O' }
        ],
        correctOptionId: 'opt_2',
        explanationAr: 'المعامل -sS ينفذ فحص SYN دون إكمال المصافحة الثلاثية، وهو الفحص الافتراضي الأكثر استخداماً.',
        explanationEn: '-sS designates a SYN stealth scan.',
        points: 10
      },
      {
        id: 'fq_5',
        questionAr: 'ما هي استراتيجية الجدار الناري الافتراضية الأكثر أماناً وفق أفضل الممارسات السيبرانية؟',
        questionEn: 'What is the most secure default firewall policy strategy according to cybersecurity standards?',
        options: [
          { id: 'opt_1', textAr: 'السماح بكل حركة المرور دون استثناء', textEn: 'Allow all traffic indiscriminately' },
          { id: 'opt_2', textAr: 'حظر كل شيء افتراضياً والسماح فقط بالمنافذ المصرح بها صراحة (Default Deny)', textEn: 'Default Deny: Drop all traffic except explicitly permitted services' },
          { id: 'opt_3', textAr: 'إيقاف جدار الحماية بالكامل', textEn: 'Disabling firewall completely' },
          { id: 'opt_4', textAr: 'حظر الصادر والسماح بالوارد', textEn: 'Blocking outbound and permitting inbound' }
        ],
        correctOptionId: 'opt_2',
        explanationAr: 'مبدأ Default Deny يضمن عدم فتح أي منفذ إلا إذا وُجدت حاجة تشغيلية مؤكدة.',
        explanationEn: 'Default Deny guarantees minimal attack surface.',
        points: 10
      },
      {
        id: 'fq_6',
        questionAr: 'في أذونات Linux الرقمية، ماذا تعني الصلاحية 750 الممنوحة لملف تنفيذي؟',
        questionEn: 'In octal Linux file permissions, what does 750 represent?',
        options: [
          { id: 'opt_1', textAr: 'الجميع يملكون صلاحيات كاملة', textEn: 'Full permissions for everyone' },
          { id: 'opt_2', textAr: 'المالك: كاملة (rwx)، المجموعة: قراءة وتشغيل (r-x)، الآخرون: لا شيء (---)', textEn: 'Owner: rwx (7), Group: r-x (5), Others: none (0)' },
          { id: 'opt_3', textAr: 'قراءة فقط للمالك ولا شيء للمجموعة', textEn: 'Read only for owner and nothing for group' },
          { id: 'opt_4', textAr: 'حذف الملف', textEn: 'Delete file' }
        ],
        correctOptionId: 'opt_2',
        explanationAr: 'الرقم 7 = 4+2+1 (rwx)، والرقم 5 = 4+1 (r-x)، والرقم 0 = لا صلاحية.',
        explanationEn: '7=rwx for user, 5=r-x for group, 0=none for others.',
        points: 10
      },
      {
        id: 'fq_7',
        questionAr: 'ما الفلتر الذي يُستخدم في Wireshark لمراقبة طلبات HTTP من نوع POST فقط؟',
        questionEn: 'What Wireshark display filter isolates HTTP POST method requests?',
        options: [
          { id: 'opt_1', textAr: 'http.request.method == "POST"', textEn: 'http.request.method == "POST"' },
          { id: 'opt_2', textAr: 'tcp.port == 443', textEn: 'tcp.port == 443' },
          { id: 'opt_3', textAr: 'ip.addr == 0.0.0.0', textEn: 'ip.addr == 0.0.0.0' },
          { id: 'opt_4', textAr: 'arp.opcode', textEn: 'arp.opcode' }
        ],
        correctOptionId: 'opt_1',
        explanationAr: 'فلتر http.request.method == "POST" يقوم بتصفية حزم HTTP لإظهار طلبات إرسال البيانات فقط.',
        explanationEn: 'http.request.method == "POST" filters specifically for POST requests.',
        points: 10
      },
      {
        id: 'fq_8',
        questionAr: 'أي دليل في نظام Linux يحتوي على ملفات إعدادات وتكوين النظام والخدمات (مثل passwd وufw)؟',
        questionEn: 'Which directory in Linux stores system and service configuration files?',
        options: [
          { id: 'opt_1', textAr: '/etc', textEn: '/etc' },
          { id: 'opt_2', textAr: '/var/log', textEn: '/var/log' },
          { id: 'opt_3', textAr: '/tmp', textEn: '/tmp' },
          { id: 'opt_4', textAr: '/dev', textEn: '/dev' }
        ],
        correctOptionId: 'opt_1',
        explanationAr: 'الدليل /etc مخصص حصراً لكافة ملفات التكوين والإعدادات في نظام Linux.',
        explanationEn: '/etc is the standard location for configuration files in Linux.',
        points: 10
      },
      {
        id: 'fq_9',
        questionAr: 'ما هو المبدأ الأساسي للأمان السيبراني المتعدد الطبقات (Defense in Depth)؟',
        questionEn: 'What is the core premise of Defense in Depth?',
        options: [
          { id: 'opt_1', textAr: 'الاعتماد على كلمة مرور واحدة قوية جداً', textEn: 'Relying exclusively on a single strong password' },
          { id: 'opt_2', textAr: 'بناء طبقات حماية أمنية متتالية بحيث إذا فشلت طبقة تصدت الطبقات الأخرى للهجوم', textEn: 'Layering multiple security controls so failure of one does not compromise the whole system' },
          { id: 'opt_3', textAr: 'عدم استخدام جدران حماية إطلاقاً', textEn: 'Avoiding firewalls altogether' },
          { id: 'opt_4', textAr: 'فصل الخوادم عن الكهرباء فقط', textEn: 'Simply disconnecting power' }
        ],
        correctOptionId: 'opt_2',
        explanationAr: 'مبدأ الدفاع متعدد الطبقات يضمن صمود المنظومة حتى لو تمكن المهاجم من تجاوز طبقة حماية واحدة.',
        explanationEn: 'Defense in depth utilizes multiple defense mechanisms to protect data and systems.',
        points: 10
      },
      {
        id: 'fq_10',
        questionAr: 'ما هي الخطوة الأخيرة والأهم في منهجية اختبار الاختراق القياسية (PTES) لتقديم القيمة للجهة المالكة للنظام؟',
        questionEn: 'What is the final and most crucial phase in the PTES methodology?',
        options: [
          { id: 'opt_1', textAr: 'مسح القرص الصلب', textEn: 'Erasing the storage drive' },
          { id: 'opt_2', textAr: 'كتابة التقرير الشامل وإرشادات المعالجة والتحصين (Reporting & Remediation)', textEn: 'Comprehensive Reporting & Remediation Guidance' },
          { id: 'opt_3', textAr: 'إيقاف الشبكة بالكامل', textEn: 'Shutting down the entire network' },
          { id: 'opt_4', textAr: 'نشر الثغرات للعامة فوراً', textEn: 'Publicly publishing exploits immediately' }
        ],
        correctOptionId: 'opt_2',
        explanationAr: 'مرحلة التقرير هي جوهر العمل الأخلاقي؛ حيث تشرح الثغرات المكتشفة وتمنح فريق الدفاع التوجيهات الدقيقة لإغلاقها.',
        explanationEn: 'Reporting and remediation provides actionable insights to fix discovered vulnerabilities.',
        points: 10
      }
    ],
    isPublished: true,
    createdAt: new Date('2026-09-01T00:00:00Z').toISOString(),
    updatedAt: new Date().toISOString()
  }
];
