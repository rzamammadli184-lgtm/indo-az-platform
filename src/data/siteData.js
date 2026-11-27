export const siteConfig = {
  name: "indo.az",
  legalName: "«İnkişafa doğru imkansız ailələrə sosial yardım və hüquqi maarifləndirmə» İctimai Birliyi",
  shortDescription: "Ehtiyacı olan insanlara dəstək olmaq və həyatlarına ümid qatmaq üçün fəaliyyət göstərən şəffaf xeyriyyə platforması.",
  phone: "+994 50 541 80 49",
  phones: ["+994 50 541 80 49", "+994 51 541 80 49"],
  email: "info@indo.az",
  supportEmail: "support@indo.az",
  address: "Bakı şəhəri, Mehdi Mehdizadə küç. 27, AZ1025",
  secondAddress: "Nizami küçəsi 203, AZ1010",
  workHours: "B.e. - Cümə: 10:00 - 18:00",
  instagramUrl: "https://www.instagram.com/indo.aze",
  voen: "1405629141",
  bankDetails: {
    bankName: "Kapital Bank ASC",
    accountName: "İnkişafa Doğru İB",
    ibanAzn: "AZ21NABZ01350100000000123456",
    swift: "KAPBAZ2X",
  }
};

export const stats = [
  { value: "100+", label: "Ailəyə Ərzaq Yardımı", sub: "Hər ay müntəzəm dəstək", icon: "Gift" },
  { value: "4", label: "Tələbəyə Tam Təqaüd", sub: "Təhsil və yaşam xərcləri", icon: "GraduationCap" },
  { value: "15+", label: "Region Layihəsi", sub: "Şamaxı və digər bölgələr", icon: "MapPin" },
  { value: "100%", label: "Şəffaf Hesabatlılıq", sub: "Hər qəpiyin açıq hesabatı", icon: "ShieldCheck" },
];

export const campaigns = [
  {
    id: "bir-ailenin-sevinci",
    title: "Bir Ailənin Sevinci",
    tag: "Ərzaq və Məişət Dəstəyi",
    category: "Ərzaq yardımı",
    desc: "Aztəminatlı ailələrin qapısını döyərək ərzaq təminatı yaratmaq və onların bir günlük sevincinə birbaşa ortaq olmaq.",
    raised: 4250,
    goal: 5000,
    donorsCount: 142,
    daysLeft: 12,
    image: "/assets/camp-trend-1.jpg",
    featured: true,
    badge: "Aktiv Layihə",
  },
  {
    id: "elm-ummandir-tehsil",
    title: "Elm Ümmandır • Təhsil Təqaüdü",
    tag: "Gənclərə Dəstək",
    category: "Təhsil",
    desc: "İstedadlı və sosial qayğıya ehtiyacı olan 4 tələbəmizin universitet təhsil haqqı və yaşam xərclərini qarşılayırıq.",
    raised: 7800,
    goal: 10000,
    donorsCount: 218,
    daysLeft: 25,
    image: "/assets/camp-trend-3.jpg",
    featured: true,
    badge: "Prioritet",
  },
  {
    id: "zefer-emaneti",
    title: "Zəfər Əmanəti",
    tag: "Şəhid və Qazi Ailələri",
    category: "Müharibə iştirakçılarına dəstək",
    desc: "Qəhrəmanlarımızın bizə əmanəti olan xanımlarımız və övladları üçün sosial reabilitasiya, bayram tədbirləri və mənəvi dəstək.",
    raised: 5600,
    goal: 6000,
    donorsCount: 189,
    daysLeft: 8,
    image: "/assets/camp-2.jpg",
    featured: true,
    badge: "Müqəddəs Borc",
  },
  {
    id: "shamaxi-qaygi-seferi",
    title: "Şamaxı Xeyriyyə və Qayğı Səfəri",
    tag: "Regionlara Dəstək",
    category: "Ümumi ianə",
    desc: "Regionlardakı ahıllar evi, fiziki imkanları məhdud sakinlər və xüsusi qayğıya ehtiyacı olan şəxslərlə birbaşa görüş və humanitar yardım.",
    raised: 3100,
    goal: 4000,
    donorsCount: 94,
    daysLeft: 18,
    image: "/assets/camp-4.jpg",
    featured: false,
    badge: "Region Layihəsi",
  },
  {
    id: "qarabag-qazisi-destek",
    title: "Qarabağ Qazisinə Sosial və Tibbi Dəstək",
    tag: "Qazi Dəstəyi",
    category: "Müharibə iştirakçılarına dəstək",
    desc: "Vətən uğrunda sağlamlığını itirmiş qazilərimizin müalicəsi və məişət şəraitinin yaxşılaşdırılması üçün həmrəylik.",
    raised: 2800,
    goal: 3000,
    donorsCount: 88,
    daysLeft: 5,
    image: "/assets/camp-trend-4.jpg",
    featured: false,
    badge: "Daimi",
  },
  {
    id: "regionlarda-maariflendirme",
    title: "Regionlarda Maarifləndirmə və Sosial Dəstək",
    tag: "Maarifləndirmə",
    category: "Sosial layihə",
    desc: "Həssas ailələr və gənclər üçün hüquqi maarifləndirmə və sosial inteqrasiya layihələri.",
    raised: 2200,
    goal: 2500,
    donorsCount: 76,
    daysLeft: 14,
    image: "/assets/camp-5.jpg",
    featured: false,
    badge: "Həmrəylik",
  }
];

export const valuePillars = [
  {
    icon: "HeartHandshake",
    title: "İanələr və Dəstək",
    desc: "Hər bir töhfəniz ehtiyac sahibi bir ailənin süfrəsinə bərəkət, bir tələbənin yoluna işıq saçır.",
    action: "İanə Et",
    type: "donate"
  },
  {
    icon: "Users",
    title: "Könüllü Ol",
    desc: "Zamanınızı və biliklərinizi xeyirxahlıq yolunda bölüşərək humanist komandamızın ayrılmaz üzvünə çevrilin.",
    action: "Qoşul",
    type: "volunteer"
  },
  {
    icon: "FileCheck",
    title: "Yardım Müraciəti",
    desc: "Maddi və ya sosial çətinlik yaşayan ailələr üçün qapımız hər zaman açıqdır. Şəffaf müraciət qaydası.",
    action: "Müraciət Et",
    type: "apply"
  }
];

export const howItWorksSteps = [
  {
    step: "01",
    title: "İanə və ya Layihəni Seçin",
    desc: "Ümumi fonda və ya birbaşa təhsil, ərzaq və qazi ailələrinə aid xüsusi kampaniyalara töhfə vermək istədiyinizi müəyyənləşdirin."
  },
  {
    step: "02",
    title: "Təhlükəsiz Ödəniş Edin",
    desc: "256-bit SSL ilə qorunan bank kartı, Apple Pay və ya birbaşa bank köçürməsi (IBAN) ilə istədiyiniz məbləği asanlıqla yönləndirin."
  },
  {
    step: "03",
    title: "Nəticəni və Hesabatı İzləyin",
    desc: "Toplanan hər qəpiyin hansı ailəyə və ya tələbəyə çatdığını aylıq foto və video hesabatlarımızda şəffaf şəkildə görün."
  }
];

export const teamMembers = [
  {
    name: "Zöhrə Həsənova",
    role: "Həmtəsisçi, Birliyin Sədri",
    category: "Rəhbərlik",
    bio: "Sosial layihələrin rəhbəri və İNDO təşəbbüslərinin ideya müəllifi.",
    image: "/assets/person-1.jpg"
  },
  {
    name: "Akifə Mövsümova",
    role: "Həmtəsisçi, Nəzarət-Təftiş Komissiyasının Sədri",
    category: "Rəhbərlik",
    bio: "Şəffaflıq, audit və maliyyə nəzarətinin təminatçısı.",
    image: "/assets/person-3.jpeg"
  },
  {
    name: "Cahangir Qasımov",
    role: "İcraçı Direktor",
    category: "İcra",
    bio: "Əməliyyatların idarə edilməsi, tərəfdaşlıqlar və təşkilati idarəetmə.",
    image: "/assets/person-4.png"
  },
  {
    name: "Bəhriyyə Qasımova",
    role: "Təhsil və Maarifləndirmə Rəhbəri",
    category: "Maarif & Təhsil",
    bio: "Tələbə təqaüdləri və hüquqi maarifləndirmə proqramlarının kuratoru.",
    image: "/assets/person-5.jpg"
  },
  {
    name: "Sevinc Abdullayeva",
    role: "Sosial Layihələr Koordinatoru",
    category: "Sosial İşlər",
    bio: "Aztəminatlı ailələrlə yerində görüşlər və yardım logistikası.",
    image: "/assets/person-6.jpg"
  },
  {
    name: "Züleyxa Cəfərova",
    role: "Sosial İşlər üzrə Mütəxəssis",
    category: "Sosial İşlər",
    bio: "Regionlarda ehtiyac sahibi ailələrin qeydiyyatı və dəstək prosesi.",
    image: "/assets/person-7.jpg"
  }
];

export const reportsData = [
  {
    month: "Oktyabr 2026",
    title: "Oktyabr 2026 Fəaliyyət və Xeyriyyə Hesabatı",
    summary: "100-dən çox ailəyə ərzaq təminatı, 4 tələbəyə təhsil təqaüdü, AFFA ilə futbol tədbiri, Şamaxı səfəri və Zəfər Əmanəti görüşləri.",
    familiesCount: "100+",
    studentsCount: "4 Tələbə",
    videoFile: "indo_az_oktyabr_2026_hesabat.mp4",
    totalAidAzn: "18,450 ₼",
    date: "Oktyabr 2026",
    status: "Tamamlandı"
  },
  {
    month: "Sentyabr 2026",
    title: "Məktəbə Dəstək və Yeni Dərs İli Hesabatı",
    summary: "Regionlardakı aztəminatlı ailələrin 150-dən çox övladına məktəb ləvazimatları, çantalar və geyim təminatı.",
    familiesCount: "150 Uşaq",
    studentsCount: "12 Şagird",
    totalAidAzn: "14,200 ₼",
    date: "Sentyabr 2026",
    status: "Tamamlandı"
  }
];

export const partners = [
  { name: "AFFA", category: "İdman və İnkişaf" },
  { name: "Sara Textile", category: "Tekstil və Geyim" },
  { name: "Başkent", category: "Restoran və Qonaqpərvərlik" },
  { name: "Faydalı İş Adamları Birliyi", category: "Biznes Assosiasiyası" },
  { name: "KOBİA", category: "Dövlət Agentliyi" },
  { name: "Marsol Group", category: "İşgüzar Tərəfdaşlıq" },
  { name: "İCMA", category: "İctimai Təşəbbüslər" },
];

export const faqList = [
  {
    q: "İanələrin hara xərcləndiyinə necə əmin ola bilərəm?",
    a: "İNDO hər ayın sonunda toplanan və xərclənən bütün vəsaitlərin detallı hesabatını foto, video və rəsmi sənədlərlə saytımızın «Hesabatlar» bölməsində ictimaiyyətə təqdim edir."
  },
  {
    q: "Könüllü kimi fəaliyyətinizə necə qoşula bilərəm?",
    a: "Saytımızdakı «Könüllü Ol» düyməsinə klikləyərək qısa anketimizi doldura bilərsiniz. Koordinatorlarımız sizinlə əlaqə saxlayaraq bacarıqlarınıza uyğun layihələrə cəlb edəcək."
  },
  {
    q: "İanə üçün hansı ödəniş üsulları mövcuddur?",
    a: "Bütün yerli və xarici bank kartları (Visa, Mastercard), Apple Pay, Google Pay, Birbank, ABB Mobile və birbaşa bank hesabımıza (IBAN köçürməsi) vasitəsilə ianə edə bilərsiniz."
  },
  {
    q: "Maddi çətinlik yaşayan ailələr kömək üçün necə müraciət edə bilər?",
    a: "«Yardım Müraciəti» bölməsindən və ya qaynar xəttimiz (+994 50 541 80 49) vasitəsilə müraciət qeydə alınır. Sosial işçilərimiz ailənin vəziyyətini yoxlayaraq ən qısa zamanda dəstək göstərir."
  }
];
