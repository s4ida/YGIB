import {
  ActivityArea,
  BlogPost,
  EventItem,
  GalleryItem,
  NewsArticle,
  ProjectItem,
  SampleMetric,
} from '../types';

/**
 * ============================================================================
 * REDAKTƏ OLUNA BİLƏN MƏZMUN KONFİQURASİYASI (EDITABLE CONTENT CONFIGURATION)
 * ============================================================================
 * Bütün nümunə mətnlər, şəkillər, başlıqlar, tarixlər, göstəricilər və əlaqə
 * məlumatları bu fayldan asanlıqla yenilənə bilər.
 * Təşkilatın rəsmi fotoşəkilləri və rəsmi məlumatları hazır olduqda aşağıdakı
 * sahələri əvəz edin.
 */

export const IMAGES = {
  heroSummit: '/src/assets/images/hero_youth_summit_1796030292847.jpg',
  workshopTeamwork: '/src/assets/images/workshop_teamwork_1796030293889.jpg',
  techInnovation: '/src/assets/images/tech_innovation_event_1796030295406.jpg',
  volunteerAction: '/src/assets/images/volunteer_community_action_1796030295588.jpg',
  conferenceHall: '/src/assets/images/youth_conference_hall_1796030294931.jpg',
  creativeStudio: '/src/assets/images/creative_arts_workshop_1796030295896.jpg',
} as const;

export const SITE_INFO = {
  organizationName: 'Yaradıcı Gənclər İctimai Birliyi',
  shortName: 'Yaradıcı Gənclər',
  // Rəsmi loqo faylını əlavə etdikdə buraya yolunu yazın (məsələn: '/logo.png').
  // Boş buraxıldıqda təşkilatın vektor emblemi göstərilir.
  logoImageUrl: '',
  heroHeadline: 'Gənclərin yaradıcılığı ilə gələcəyi formalaşdırırıq.',
  heroIntro:
    'Təhsil, innovasiya, mədəni təşəbbüslər və könüllülük proqramları vasitəsilə gənclərin potensialını üzə çıxaran və cəmiyyətə töhfə verməsini dəstəkləyən ictimai platforma.',
  heroImage: IMAGES.heroSummit,
  sampleContentNotice:
    'Qeyd: Hazırda saytda göstərilən layihələr, xəbərlər, tədbirlər, rəqəmlər və əlaqə məlumatları nümunə məzmun kimi təqdim olunur və rəsmi məlumatlarla əvəz olunmaq üçün nəzərdə tutulub.',
  contact: {
    // Nümunə əlaqə məlumatları — rəsmi məlumatlarla əvəz edilməlidir
    isSample: true,
    address: 'Nümunə ünvan: Bakı şəhəri, Nəsimi rayonu, Gənclik küçəsi 24',
    email: 'info@yaradicigencler.az (nümunə)',
    phone: '+994 12 000 00 00 (nümunə)',
    workingHours: 'Bazar ertəsi – Cümə, 09:30 – 18:00',
    socialNote: 'Rəsmi sosial media keçidləri əlavə olunduqda burada aktivləşdiriləcək.',
  },
};

export const ABOUT_DATA = {
  sectionKicker: 'Haqqımızda',
  sectionTitle: 'Gənclərin təşəbbüskarlığını və yaradıcı düşüncəsini dəstəkləyirik',
  leadParagraph:
    'Yaradıcı Gənclər İctimai Birliyi gənclərin intellektual, mədəni və sosial inkişafına yönəlmiş proqramlar həyata keçirən qeyri-hökumət təşkilatıdır. Məqsədimiz gənclərə öz ideyalarını reallaşdırmaq üçün açıq, əməkdaşlığa əsaslanan və öyrədici mühit yaratmaqdır.',
  secondaryParagraph:
    'Təlimlər, seminarlar, sosial layihələr və könüllülük fəaliyyətləri vasitəsilə iştirakçılar komanda işi, layihə idarəetməsi, rəqəmsal savadlılıq və ictimai iştirakçılıq bacarıqlarını təcrübədə inkişaf etdirirlər.',
  mission: {
    title: 'Missiyamız',
    text: 'Gənclərin yaradıcı potensialını, tənqidi düşüncəsini və sosial məsuliyyətini gücləndirərək onların təhsil, mədəniyyət və innovasiya sahələrində fəal iştirakına şərait yaratmaq.',
  },
  vision: {
    title: 'Vizyonumuz',
    text: 'Öz ideyaları ilə cəmiyyətdə müsbət dəyişiklik yaradan, bilikli, təşəbbüskar və əməkdaşlığa açıq gənclər icmasının formalaşmasına töhfə vermək.',
  },
  values: [
    {
      title: 'Yaradıcılıq və Açıq Düşüncə',
      description: 'Yeni ideyalara, fərqli baxış bucaqlarına və eksperimental öyrənməyə dəstək.',
    },
    {
      title: 'Şəffaflıq və Məsuliyyət',
      description: 'Bütün layihə və təşəbbüslərdə açıq hesabatlılıq və etibarlı icma idarəçiliyi.',
    },
    {
      title: 'İnklüzivlik və Əməkdaşlıq',
      description: 'Regionlardan və müxtəlif ixtisas sahələrindən olan gənclər üçün bərabər imkanlar.',
    },
    {
      title: 'Təcrübəyə Əsaslanan İnkişaf',
      description: 'Nəzəri biliklərin real sosial layihələr və mentorluq vasitəsilə möhkəmləndirilməsi.',
    },
  ],
  image: IMAGES.conferenceHall,
  // Nümunə göstəricilər — rəsmi fəaliyyət statistikaları ilə əvəz edilməlidir
  sampleMetrics: [
    {
      label: 'Nümunə proqram istiqaməti',
      value: '6',
      note: 'Nümunə struktur göstəricisi',
    },
    {
      label: 'Nümunə illik təlim və seminar planı',
      value: '12+',
      note: 'Nümunə təqvim hədəfi',
    },
    {
      label: 'Nümunə layihə modulu',
      value: '4',
      note: 'Nümunə əsas layihə xətti',
    },
    {
      label: 'Nümunə könüllü proqramı',
      value: 'Açıq',
      note: 'İlboyu müraciət qəbulu',
    },
  ] as SampleMetric[],
};

export const ACTIVITY_AREAS: ActivityArea[] = [
  {
    id: 'tehsil-liderlik',
    number: '01',
    title: 'Təhsil və Gənc Liderlik',
    shortDescription:
      'Gənclər üçün interaktiv seminarlar, debat klubları, layihə yazılışı və liderlik bacarıqları üzrə təlim proqramları.',
    fullDescription:
      'Bu istiqamət çərçivəsində gənclərin ünsiyyət, təqdimat, komanda idarəetməsi və analitik düşüncə bacarıqlarının inkişafına yönəlmiş qeyri-formal təhsil proqramları təşkil olunur.',
    focusPoints: [
      'Qeyri-formal təhsil və interaktiv vorkşoplar',
      'Layihə idarəetməsi və komanda liderliyi təlimləri',
      'Region gəncləri üçün maarifləndirici seminarlar',
    ],
    image: IMAGES.conferenceHall,
  },
  {
    id: 'yaradiciliq-medeniyyet',
    number: '02',
    title: 'Yaradıcılıq və Mədəni Təşəbbüslər',
    shortDescription:
      'Dizayn, fotoqrafiya, ədəbiyyat, media məzmunu və mədəni irsin gənclər arasında təbliğinə həsr olunmuş yaradıcı platformalar.',
    fullDescription:
      'Yaradıcı sahələrə marağı olan gənclərin bir araya gəlməsi, sərgilər, yaradıcı laboratoriyalar və mədəni mübadilə görüşləri vasitəsilə öz işlərini təqdim etməsi dəstəklənir.',
    focusPoints: [
      'Yaradıcı sənayelər və vizual hekayəçilik laboratoriyaları',
      'Gənc sənətkarların əsərlərindən ibarət icma sərgiləri',
      'Mədəni irs və müasir incəsənət dialoqları',
    ],
    image: IMAGES.creativeStudio,
  },
  {
    id: 'texnologiya-innovasiya',
    number: '03',
    title: 'Texnologiya və Sosial İnnovasiya',
    shortDescription:
      'Rəqəmsal bacarıqlar, sosial problemlərə texnoloji həllər tapan hakatonlar və ideya inkubasiya görüşləri.',
    fullDescription:
      'Gəncləri müasir rəqəmsal alətlərlə tanış etmək, sosial sahibkarlıq və texnoloji təşəbbüslər vasitəsilə icma problemlərinə praktik həllər hazırlamağa təşviq etmək əsas hədəflərdəndir.',
    focusPoints: [
      'Sosial innovasiya hakatonları və ideatonlar',
      'Rəqəmsal savadlılıq və media təhlükəsizliyi təlimləri',
      'Gənc təşəbbüskarlar üçün prototip hazırlama sessiyaları',
    ],
    image: IMAGES.techInnovation,
  },
  {
    id: 'konulluluk-icma',
    number: '04',
    title: 'Könüllülük və İcma Fəaliyyəti',
    shortDescription:
      'İctimai tədbirlərin təşkili, sosial həmrəylik aksiyaları və yerli icmalar üçün könüllü dəstək təşəbbüsləri.',
    fullDescription:
      'Könüllülük proqramı gənclərə real təşkilatçılıq təcrübəsi qazandırır, sosial həssas qruplarla iş və icma faydalı təşəbbüslərdə iştirak imkanı yaradır.',
    focusPoints: [
      'Tədbir təşkilatçılığı və koordinasiya təcrübəsi',
      'Kitab və təhsil ləvazimatı toplama kampaniyaları',
      'İcma yönümlü sosial aksiyalar',
    ],
    image: IMAGES.volunteerAction,
  },
  {
    id: 'karyera-mentorluq',
    number: '05',
    title: 'Karyera və Mentorluq',
    shortDescription:
      'Gənclərin peşə seçimi, CV və müsahibə hazırlığı, təcrübəli mütəxəssislərlə mentorluq görüşləri.',
    fullDescription:
      'Tələbə və məzunların əmək bazarına hazırlığını gücləndirmək məqsədilə müxtəlif sahələrdən olan mütəxəssislərlə təcrübə mübadiləsi proqramları keçirilir.',
    focusPoints: [
      'Fərdi və qrup mentorluq sessiyaları',
      'Karyera planlaması və peşəkar ünsiyyət bacarıqları',
      'Sahə mütəxəssisləri ilə açıq müzakirələr',
    ],
    image: IMAGES.workshopTeamwork,
  },
  {
    id: 'ekologiya-maariflendirme',
    number: '06',
    title: 'Ekoloji Maarifləndirmə',
    shortDescription:
      'Yaşıl düşüncə tərzi, tullantıların azaldılması, ağacəkmə aksiyaları və davamlı inkişaf mövzusunda maarifləndirmə.',
    fullDescription:
      'Ətraf mühitin qorunmasında gənclərin rolunu artırmaq üçün açıq hava aksiyaları, ekoloji seminarlar və məktəb-universitet yönümlü maarifləndirmə işləri aparılır.',
    focusPoints: [
      'Park və ictimai ərazilərdə yaşıllaşdırma təşəbbüsləri',
      'Davamlı inkişaf və təkrar emal vərdişləri üzrə vorkşoplar',
      'Gənc ekokönüllülər şəbəkəsi',
    ],
    image: IMAGES.volunteerAction,
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    slug: 'yaradici-ideya-laboratoriyasi',
    title: 'Yaradıcı İdeya Laboratoriyası (Nümunə Layihə)',
    category: 'Təhsil və İnnovasiya',
    period: 'Sentyabr – Dekabr 2026',
    statusLabel: 'Nümunə layihə · Qeydiyyat açıq',
    summary:
      'Gənclərin sosial və mədəni ideyalarını strukturlaşdırılmış layihə təklifinə çevirməsinə kömək edən 8 həftəlik praktiki proqram.',
    description: [
      'Yaradıcı İdeya Laboratoriyası universitet tələbələri və gənc təşəbbüskarlar üçün nəzərdə tutulmuş təlim və mentorluq proqramı nümunəsidir. İştirakçılar komandalara bölünərək yerli icmaların aktual ehtiyaclarını araşdırır və yaradıcı həll modelləri hazırlayırlar.',
      'Proqram boyunca dizayn düşüncəsi, büdcə planlaması, təqdimat texnikaları və komanda koordinasiyası üzrə interaktiv sessiyalar keçirilir. Yekunda komandalar öz layihə konseptlərini açıq təqdimat günündə nümayiş etdirirlər.',
    ],
    objectives: [
      'Gənclərdə layihə düşüncəsi və komanda işi vərdişlərini gücləndirmək',
      'Sosial təsir yönümlü yeni gənclər təşəbbüslərinin formalaşmasına dəstək olmaq',
      'İştirakçılar arasında davamlı əməkdaşlıq şəbəkəsi yaratmaq',
    ],
    targetGroup: '18–26 yaş arası tələbələr və gənc mütəxəssislər',
    location: 'Bakı (nümunə məkan)',
    image: IMAGES.workshopTeamwork,
    isSample: true,
  },
  {
    slug: 'reqemsal-bacariqlar-ve-sosial-media',
    title: 'Rəqəmsal Gənclik Akademiyası (Nümunə Layihə)',
    category: 'Texnologiya',
    period: 'Oktyabr – Noyabr 2026',
    statusLabel: 'Nümunə layihə · Davam edir',
    summary:
      'Gənclər üçün rəqəmsal savadlılıq, məzmun yaradıcılığı və ictimai təşəbbüslərin onlayn təqdimatı üzrə praktiki seminarlar silsiləsi.',
    description: [
      'Müasir dövrdə sosial təşəbbüslərin uğuru onların düzgün kommunikasiya edilməsindən və rəqəmsal alətlərdən səmərəli istifadədən asılıdır. Bu nümunə layihə çərçivəsində iştirakçılar vizual ünsiyyət, mətn redaktəsi və rəqəmsal təhlükəsizlik mövzularında praktiki tapşırıqlar yerinə yetirirlər.',
      'Təlimlər kiçik qruplar formatında, real nümunələr üzərində müzakirələr və qrup çalışması ilə təşkil olunur.',
    ],
    objectives: [
      'Rəqəmsal alətlərdən yaradıcı və məsuliyyətli istifadə bacarıqlarını artırmaq',
      'İctimai təşəbbüslərin media savadlılığı səviyyəsini yüksəltmək',
      'Gənc kommunikatorlar arasında təcrübə mübadiləsi təşkil etmək',
    ],
    targetGroup: '16–25 yaş arası gənclər',
    location: 'Bakı və onlayn (nümunə)',
    image: IMAGES.techInnovation,
    isSample: true,
  },
  {
    slug: 'yasil-icma-konullu-aksiyasi',
    title: 'Yaşıl İcma və Kitab Paylaşımı (Nümunə Layihə)',
    category: 'Könüllülük və Ekologiya',
    period: 'May – Oktyabr 2026',
    statusLabel: 'Nümunə layihə · Mövsümi',
    summary:
      'Könüllü gənclərin iştirakı ilə ictimai məkanların yaşıllaşdırılması və məktəblilər üçün oxu guşələrinin zənginləşdirilməsi təşəbbüsü.',
    description: [
      'Yaşıl İcma və Kitab Paylaşımı təşəbbüsü ekoloji məsuliyyət ilə maarifləndirmə fəaliyyətini birləşdirən nümunə sosial layihədir. Könüllülər həftəsonları açıq hava aksiyalarında iştirak edir, həmçinin toplanan bədii və tədris kitablarını çeşidləyərək təqdimata hazırlayırlar.',
      'Layihə gənclərin birgə əməkdaşlıq ruhunu gücləndirir və ictimai məkanlara qayğı mədəniyyətini təşviq edir.',
    ],
    objectives: [
      'Gənclər arasında ekoloji fəallığı və könüllülük mədəniyyətini yaymaq',
      'İctimai kitab paylaşımı təşəbbüslərinə dəstək vermək',
      'Könüllülərə komanda koordinasiyası təcrübəsi qazandırmaq',
    ],
    targetGroup: '17–29 yaş arası könüllülər',
    location: 'Müxtəlif ictimai parklar (nümunə)',
    image: IMAGES.volunteerAction,
    isSample: true,
  },
  {
    slug: 'medeniyyet-ve-hekayecilik-emalatxanasi',
    title: 'Vizual Hekayəçilik Emalatxanası (Nümunə Layihə)',
    category: 'Mədəniyyət və İncəsənət',
    period: 'Dekabr 2026 – Fevral 2027',
    statusLabel: 'Nümunə layihə · Planlaşdırılır',
    summary:
      'Fotoqrafiya, qısa sənədli hekayəçilik və qrafik eskiz vasitəsilə şəhər və icma mövzularını araşdıran yaradıcı emalatxana.',
    description: [
      'Emalatxana gənc fotoqraflar, rəssamlar və yazarlar üçün ortaq yaradıcılıq məkanı yaradır. İştirakçılar mentorların rəhbərliyi ilə sənədli foto layihələr və vizual esselər hazırlayırlar.',
      'Yekun mərhələdə hazırlanan işlərin açıq müzakirəsi və kataloq təqdimatının keçirilməsi nəzərdə tutulur.',
    ],
    objectives: [
      'Gənc yaradıcıların vizual ifadə bacarıqlarını inkişaf etdirmək',
      'Yerli mədəniyyət və icma həyatını sənədli perspektivdən işıqlandırmaq',
      'Fərqli yaradıcı sahələr arasında əməkdaşlıq qurmaq',
    ],
    targetGroup: 'Yaradıcı sahələrə marağı olan gənclər',
    location: 'Yaradıcılıq mərkəzi (nümunə)',
    image: IMAGES.creativeStudio,
    isSample: true,
  },
];

export const NEWS_DATA: NewsArticle[] = [
  {
    slug: 'yaradici-gencler-payiz-forumu-kecirilib',
    title: 'Gənclər üçün Payız Yaradıcılıq və Liderlik Forumu keçirilib (Nümunə Xəbər)',
    category: 'Tədbirlər',
    date: '18 Noyabr 2026',
    location: 'Bakı (nümunə)',
    summary:
      'Forum çərçivəsində gənclərin təhsil, sosial təşəbbüslər və mədəni layihələrdə iştirak imkanları müzakirə olunub, panel çıxışları və qrup sessiyaları təşkil edilib.',
    content: [
      'Yaradıcı Gənclər İctimai Birliyinin təşkilatçılığı ilə gənclərin təşəbbüskarlığının artırılmasına həsr olunmuş Payız Yaradıcılıq və Liderlik Forumu baş tutub. Bu yazı sayt strukturunu nümayiş etdirmək üçün hazırlanmış nümunə xəbər mətnidir.',
      'Tədbirin birinci hissəsində qeyri-formal təhsil metodları, layihələrin planlaşdırılması və icma yönümlü fəaliyyətlərin təşkili barədə təqdimatlar dinlənilib. İştirakçılar müxtəlif mövzular üzrə sual-cavab sessiyalarında fəal iştirak ediblər.',
      'Günün ikinci yarısında keçirilən paralel işçi qruplarında gənclər öz komandaları ilə yeni sosial və mədəni layihə ideyalarını müzakirə edərək ilkin təqdimatlar hazırlayıblar. Növbəti mərhələdə seçilmiş ideyalar üzrə mentorluq görüşlərinin keçirilməsi planlaşdırılır.',
    ],
    image: IMAGES.conferenceHall,
    isSample: true,
  },
  {
    slug: 'sosial-innovasiya-telim-proqrami-yekunlasib',
    title: 'Sosial İnnovasiya və Rəqəmsal Bacarıqlar təlim proqramı yekunlaşıb (Nümunə Xəbər)',
    category: 'Layihələr',
    date: '10 Noyabr 2026',
    location: 'Bakı (nümunə)',
    summary:
      'Bir neçə həftə davam edən təlim modulunda gənclər komanda şəklində sosial problemlər üçün rəqəmsal prototiplər və maarifləndirici həllər hazırlayıblar.',
    content: [
      'Texnologiya və sosial innovasiya istiqaməti üzrə keçirilən təlim proqramının yekun təqdimat günü təşkil olunub. Mətn nümunə xarakteri daşıyır və təşkilatın real xəbərləri ilə əvəz edilmək üçün hazırlanıb.',
      'Təlim müddətində iştirakçılar istifadəçi ehtiyaclarının öyrənilməsi, ideyanın yoxlanılması və sadə rəqəmsal təqdimatların hazırlanması üzrə praktiki biliklər əldə ediblər.',
      'Komandaların hazırladığı təşəbbüslər arasında tələbələr üçün açıq tədris resursları platforması və könüllülük fəaliyyətlərinin koordinasiyası ilə bağlı konseptlər xüsusi maraq doğurub.',
    ],
    image: IMAGES.techInnovation,
    isSample: true,
  },
  {
    slug: 'konullulerin-payiz-qebulu-elan-edilib',
    title: 'Payız-Qış mövsümü üzrə yeni könüllü qeydiyyatına start verilib (Nümunə Xəbər)',
    category: 'Könüllülük',
    date: '02 Noyabr 2026',
    location: 'Onlayn və Bakı (nümunə)',
    summary:
      'Tədbir təşkilatçılığı, media kommunikasiyası, təlim koordinasiyası və sosial aksiyalarda iştirak etmək istəyən gənclər üçün müraciət qəbulu açılıb.',
    content: [
      'Yaradıcı Gənclər İctimai Birliyi növbəti mövsüm üçün könüllü komandasına qoşulmaq istəyən gənclər üçün qeydiyyat elan edib. Bu material nümunə elan formatında təqdim olunur.',
      'Könüllülər seçdikləri istiqamətdən asılı olaraq layihələrin hazırlanmasında, seminarların koordinasiyasında, foto-video çəkilişlərdə və ictimai aksiyalarda iştirak edə biləcəklər.',
      'Müraciət etmək istəyən gənclər saytın "Könüllü ol" bölməsində yerləşən qeydiyyat formasını dolduraraq öz maraq sahələrini qeyd edə bilərlər.',
    ],
    image: IMAGES.volunteerAction,
    isSample: true,
  },
  {
    slug: 'yaradici-emalatxana-ve-sergi-hazirligi',
    title: 'Gənc yaradıcıların birgə emalatxana görüşü təşkil olunub (Nümunə Xəbər)',
    category: 'Mədəniyyət',
    date: '24 Oktyabr 2026',
    location: 'Bakı (nümunə)',
    summary:
      'Fotoqrafiya, illüstrasiya və mədəni layihələrə maraq göstərən gənclər yaradıcı ideya mübadiləsi və birgə sərgi konsepsiyası üzərində işləyiblər.',
    content: [
      'Yaradıcılıq və mədəni təşəbbüslər istiqaməti çərçivəsində gənclərin iştirakı ilə növbəti açıq emalatxana görüşü keçirilib. Bu yazı saytın xəbərlər bölməsi üçün nümunə məzmundur.',
      'Görüş zamanı iştirakçılar müasir vizual hekayəçilik, icma mövzularının incəsənət dili ilə ifadəsi və birgə yaradıcı layihələrin planlanması barədə fikir mübadiləsi aparıblar.',
      'Gələcək həftələrdə hazırlanacaq işlərin açıq ictimai təqdimatının təşkili nəzərdə tutulur.',
    ],
    image: IMAGES.creativeStudio,
    isSample: true,
  },
];

export const BLOG_DATA: BlogPost[] = [
  {
    slug: 'qeyri-formal-tehsilin-genclerin-inkisafinda-rolu',
    title: 'Qeyri-formal təhsil gənclərin peşəkar və sosial inkişafına necə təsir edir?',
    category: 'Təhsil',
    date: '15 Noyabr 2026',
    readTime: '4 dəq oxu',
    authorName: 'Redaksiya Heyəti (Nümunə müəllif)',
    authorRole: 'Təhsil proqramları bölməsi',
    summary:
      'İnteraktiv vorkşoplar, komanda layihələri və praktiki təlim mühiti gənclərdə tənqidi düşüncə və əməkdaşlıq bacarıqlarını necə gücləndirir?',
    content: [
      'Akademik biliklərlə yanaşı, müasir gənclərin ünsiyyət qurmaq, komandada işləmək, problemləri yaradıcı yolla həll etmək və təşəbbüs göstərmək bacarıqlarına ehtiyacı getdikcə artır. Qeyri-formal təhsil məhz bu boşluğu dolduran çevik və iştirakçı öyrənmə modelidir.',
      'Ənənəvi mühazirə formatından fərqli olaraq, təlim və vorkşop mühitində iştirakçılar passiv dinləyici deyil, prosesin fəal müəllifləridir. Real situasiyaların müzakirəsi, qrup tapşırıqları və qarşılıqlı rəy mübadiləsi öyrənilənlərin daha dərindən mənimsənilməsinə kömək edir.',
      'Könüllülük və gənclər təşkilatlarında qazanılan təcrübə gənclərə həm öz güclü tərəflərini kəşf etmək, həm də cəmiyyət üçün faydalı təşəbbüslərin bir hissəsi olmaq imkanı yaradır. Bu məqalə nümunə bloq yazısı olaraq təqdim edilir.',
    ],
    image: IMAGES.workshopTeamwork,
    isSample: true,
  },
  {
    slug: 'yaradici-komanda-islemeyinin-bes-esasi',
    title: 'Yaradıcı komandada səmərəli əməkdaşlığın beş əsas prinsipi',
    category: 'Yaradıcılıq',
    date: '06 Noyabr 2026',
    readTime: '5 dəq oxu',
    authorName: 'Redaksiya Heyəti (Nümunə müəllif)',
    authorRole: 'Layihə koordinasiyası bölməsi',
    summary:
      'İdeya mərhələsindən icraya qədər gənclər komandasında aydın məqsəd, dinləmə mədəniyyəti və rol bölgüsünün əhəmiyyəti haqqında qeydlər.',
    content: [
      'Hər bir uğurlu sosial və ya mədəni layihənin arxasında bir-birini tamamlayan komanda üzvləri dayanır. Lakin yaradıcı ideyaların çoxluğu bəzən istiqamətin dağılmasına səbəb ola bilər. Buna görə də əməkdaşlığın aydın prinsiplər üzərində qurulması vacibdir.',
      'Birinci prinsip ortaq məqsədin dəqiq ifadə edilməsidir: komandanın hər bir üzvü layihənin kimin üçün və hansı faydanı yaratdığını eyni cür anlamalıdır. İkinci prinsip isə açıq dinləmə və konstruktiv rəy mədəniyyətidir.',
      'Rol bölgüsü, realist zaman planlaması və kiçik mərhələlərlə yoxlama aparmaq komandanın motivasiyasını qoruyur və ideyanın praktik nəticəyə çevrilməsini asanlaşdırır. Qeyd: bu yazı nümunə bloq məzmunudur.',
    ],
    image: IMAGES.creativeStudio,
    isSample: true,
  },
  {
    slug: 'konulluluk-niye-sadece-bos-vaxt-fealiyyeti-deyil',
    title: 'Könüllülük niyə sadəcə boş vaxt fəaliyyəti deyil, ciddi təcrübə məktəbidir?',
    category: 'Könüllülük',
    date: '28 Oktyabr 2026',
    readTime: '4 dəq oxu',
    authorName: 'Redaksiya Heyəti (Nümunə müəllif)',
    authorRole: 'Könüllülük proqramları bölməsi',
    summary:
      'İctimai təşəbbüslərdə könüllü kimi iştirak etmək gənclərə məsuliyyət, sosial şəbəkələşmə və real layihə təcrübəsi baxımından nə qazandırır?',
    content: [
      'Könüllülük gənclərin cəmiyyətə təmənnasız töhfə verməsi ilə yanaşı, şəxsi və peşəkar inkişaf üçün güclü başlanğıc nöqtəsidir. Tədbirlərin təşkilində, icma aksiyalarında və ya kommunikasiya işlərində iştirak edən gənc real iş mühitinin dinamikasını öyrənir.',
      'Məsuliyyət bölgüsü, vaxtın idarə olunması, gözlənilməz situasiyalarda çevik qərar qəbul etmək kimi bacarıqlar məhz praktik fəaliyyət zamanı formalaşır. Eyni zamanda könüllülük mühiti oxşar dəyərləri bölüşən insanlarla tanışlıq və uzunmüddətli dostluqlar yaradır.',
      'Yaradıcı Gənclər İctimai Birliyinin könüllü proqramı da gənclərin təşəbbüslərini dəstəkləyən açıq öyrənmə platforması kimi nəzərdə tutulub. Bu mətn nümunə bloq məqaləsidir.',
    ],
    image: IMAGES.heroSummit,
    isSample: true,
  },
];

export const EVENTS_DATA: EventItem[] = [
  {
    slug: 'genc-teşebbuskarlar-vorksopu-dekabr',
    title: 'Gənc Təşəbbüskarlar üçün Layihə Dizaynı Vorkşopu (Nümunə Tədbir)',
    category: 'Vorkşop',
    date: '12 Dekabr 2026',
    time: '11:00 – 15:00',
    location: 'Bakı Gənclər Mərkəzi (nümunə məkan)',
    format: 'Əyani iştirak · Ödənişsiz',
    summary:
      'İdeyanın formalaşdırılması, hədəf qrupun müəyyənləşdirilməsi və layihə təqdimatının hazırlanması üzrə birgünlük praktiki məşğələ.',
    description: [
      'Bu praktiki vorkşop sosial və mədəni sahədə öz layihəsini həyata keçirmək istəyən gənclər üçün nəzərdə tutulub. İştirakçılar kiçik qruplarda çalışaraq real nümunələr üzərində işləyəcəklər.',
      'Qeyd: Bu tədbir nümunə təqvim elanıdır. Təşkilatın aktual tədbir cədvəlinə uyğun olaraq tarix və məkan asanlıqla yenilənə bilər.',
    ],
    agenda: [
      { time: '11:00 – 11:30', topic: 'Qeydiyyat və tanışlıq sessiyası' },
      { time: '11:30 – 12:45', topic: 'Problemin təhlili və yaradıcı ideya generasiyası' },
      { time: '12:45 – 13:15', topic: 'Fasilə və şəbəkələşmə' },
      { time: '13:15 – 14:30', topic: 'Komanda işi: layihə strukturunun qurulması' },
      { time: '14:30 – 15:00', topic: 'Qısa təqdimatlar və rəy mübadiləsi' },
    ],
    image: IMAGES.workshopTeamwork,
    registrationOpen: true,
    isSample: true,
  },
  {
    slug: 'texnologiya-ve-sosial-tesir-seminari',
    title: 'Texnologiya və Sosial Təsir: Rəqəmsal Həllər Seminarı (Nümunə Tədbir)',
    category: 'Seminar',
    date: '19 Dekabr 2026',
    time: '14:00 – 17:00',
    location: 'İnnovasiya Mərkəzi, Bakı (nümunə məkan)',
    format: 'Əyani iştirak · Qeydiyyat tələb olunur',
    summary:
      'Gənclərin rəqəmsal alətlərdən istifadə edərək təhsil və icma xidmətlərində necə faydalı layihələr qura biləcəyinə həsr olunmuş seminar.',
    description: [
      'Seminarda texnologiya sahəsində çalışan mütəxəssislər və gənc təşəbbüskarlar sosial məsələlərin həllində rəqəmsal məhsulların rolundan danışacaqlar.',
      'Tədbir çərçivəsində açıq sual-cavab sessiyası və gələcək hakaton proqramları haqqında məlumatlandırma da keçiriləcək. Nümunə tədbir elanıdır.',
    ],
    agenda: [
      { time: '14:00 – 14:20', topic: 'Açılış və proqramın təqdimatı' },
      { time: '14:20 – 15:30', topic: 'Panel müzakirəsi: Sosial innovasiyada gənclər' },
      { time: '15:30 – 16:30', topic: 'Praktiki nümunələrin təhlili və komanda müzakirəsi' },
      { time: '16:30 – 17:00', topic: 'Sual-cavab və şəbəkələşmə' },
    ],
    image: IMAGES.techInnovation,
    registrationOpen: true,
    isSample: true,
  },
  {
    slug: 'konullulerin-qis-gorusu-ve-tesekkur-gunu',
    title: 'Könüllülərin Qış Görüşü və Təcrübə Mübadiləsi (Nümunə Tədbir)',
    category: 'İcma görüşü',
    date: '26 Dekabr 2026',
    time: '15:00 – 18:00',
    location: 'Bakı (nümunə məkan)',
    format: 'Könüllülər və namizədlər üçün açıq',
    summary:
      'Mövsümün yekun müzakirəsi, yeni qoşulacaq könüllülər üçün orientasiya və birgə sosial fəaliyyətlərin planlaşdırılması.',
    description: [
      'İctimai Birliyin mövcud və yeni könüllülərini bir araya gətirən qeyri-formal görüşdə növbəti rübün fəaliyyət planı müzakirə olunacaq.',
      'İştirakçılar müxtəlif işçi qrupları ilə tanış olaraq maraq göstərdikləri istiqamətlər üzrə qeydiyyatdan keçə biləcəklər.',
    ],
    agenda: [
      { time: '15:00 – 15:45', topic: 'Tanışlıq və komanda oyunları' },
      { time: '15:45 – 16:45', topic: 'Mövsüm üzrə fəaliyyət istiqamətlərinin təqdimatı' },
      { time: '16:45 – 18:00', topic: 'Qrup müzakirələri və planlama' },
    ],
    image: IMAGES.volunteerAction,
    registrationOpen: true,
    isSample: true,
  },
  {
    slug: 'yaradici-genclik-konfransi-payiz',
    title: 'Gənclik, Təhsil və Yaradıcılıq Konfransı (Nümunə Arxiv)',
    category: 'Konfrans',
    date: '18 Noyabr 2026',
    time: '10:00 – 16:30',
    location: 'Bakı (nümunə məkan)',
    format: 'Baş tutmuş nümunə tədbir',
    summary:
      'Təhsil, mədəniyyət və ictimai fəallıq mövzularında spiker çıxışları və gənclərin panel müzakirələrini birləşdirən illik forum nümunəsi.',
    description: [
      'Konfrans gənclərin təhsil və yaradıcı sənayelərdə imkanlarını genişləndirmək məqsədilə keçirilən nümunə tədbir kimi sənədləşdirilib.',
    ],
    agenda: [
      { time: '10:00 – 12:00', topic: 'Açılış və əsas çıxışlar' },
      { time: '13:00 – 16:30', topic: 'Paralel panel sessiyaları və təqdimatlar' },
    ],
    image: IMAGES.conferenceHall,
    registrationOpen: false,
    isSample: true,
  },
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Gənclər Forumu — Qrup Müzakirəsi',
    category: 'Konfranslar',
    date: 'Noyabr 2026',
    caption: 'Gənclər forumu çərçivəsində komanda müzakirəsi və ideya mübadiləsi (Nümunə foto).',
    image: IMAGES.heroSummit,
    isSample: true,
  },
  {
    id: 'gal-2',
    title: 'Layihə Dizaynı Vorkşopu',
    category: 'Təlimlər',
    date: 'Noyabr 2026',
    caption: 'İştirakçılar icma layihəsi üzrə məqsəd və fəaliyyət planını hazırlayarkən (Nümunə foto).',
    image: IMAGES.workshopTeamwork,
    isSample: true,
  },
  {
    id: 'gal-3',
    title: 'Texnologiya və Sosial İnnovasiya Sessiyası',
    category: 'İnnovasiya',
    date: 'Oktyabr 2026',
    caption: 'Mentor dəstəyi ilə rəqəmsal prototip üzərində komanda işi (Nümunə foto).',
    image: IMAGES.techInnovation,
    isSample: true,
  },
  {
    id: 'gal-4',
    title: 'Könüllülərin Ekoloji və Kitab Aksiyası',
    category: 'Könüllülük',
    date: 'Oktyabr 2026',
    caption: 'Könüllülər kitab dəstlərinin hazırlanması və yaşıllaşdırma işlərində (Nümunə foto).',
    image: IMAGES.volunteerAction,
    isSample: true,
  },
  {
    id: 'gal-5',
    title: 'Gənclik və Təhsil Seminarı',
    category: 'Konfranslar',
    date: 'Sentyabr 2026',
    caption: 'Auditoriyada spiker çıxışı və tələbələrin interaktiv iştirakı (Nümunə foto).',
    image: IMAGES.conferenceHall,
    isSample: true,
  },
  {
    id: 'gal-6',
    title: 'Yaradıcı İncəsənət və Media Emalatxanası',
    category: 'Yaradıcılıq',
    date: 'Sentyabr 2026',
    caption: 'Gənc iştirakçılar vizual hekayəçilik və foto layihələr üzərində çalışarkən (Nümunə foto).',
    image: IMAGES.creativeStudio,
    isSample: true,
  },
];

export const VOLUNTEER_INFO = {
  title: 'Yaradıcı Gənclər icmasına könüllü kimi qoşulun',
  subtitle:
    'Sosial layihələrdə, təlimlərin təşkilində, media işlərində və icma təşəbbüslərində iştirak edərək həm cəmiyyətə fayda verin, həm də yeni təcrübə qazanın.',
  areas: [
    'Tədbir və təlimlərin təşkilatçılığı',
    'Media, fotoqrafiya və məzmun yaradıcılığı',
    'Layihə koordinasiyası və araşdırma',
    'Ekoloji və sosial icma aksiyaları',
    'Qrafik dizayn və rəqəmsal ünsiyyət',
  ],
  benefits: [
    {
      title: 'Praktiki Təşkilatçılıq Təcrübəsi',
      description: 'Real tədbirlərin, seminarların və sosial layihələrin hazırlanmasında bilavasitə iştirak.',
    },
    {
      title: 'Təlim və Mentorluq İmkanları',
      description: 'Təşkilatın daxili təlimlərinə, yaradıcı emalatxanalarına və mentor görüşlərinə çıxış.',
    },
    {
      title: 'Yeni Əlaqələr və Komanda Mühiti',
      description: 'Fərqli universitet və ixtisaslardan olan təşəbbüskar gənclərlə birgə fəaliyyət.',
    },
    {
      title: 'Könüllülük Təsdiqi',
      description: 'Fəal iştirak edən könüllülərə fəaliyyət dövrünü əks etdirən təsdiq sənədi (nümunə proqram şərti).',
    },
  ],
};
