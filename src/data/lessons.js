// The lesson data. One object per lesson, three cards per lesson.
// German (de), Arabic meaning (ar), Arabic transliteration (tr).
// Lessons 1 to 17 come from the lessons already published on the channel.

const lessons = [
  {
    number: 1,
    title: "Greetings and your name",
    titleAr: "التحيات والتعريف بالنفس",
    cards: [
      {
        de: "Guten Morgen!",
        ar: "صباح الخير",
        tr: "النطق: جوتن مورجن",
      },
      {
        de: "Wie geht es dir?",
        ar: "إزيك؟",
        tr: "النطق: في جيت إس دير",
      },
      {
        de: "Ich heiße Abanoub. Freut mich!",
        ar: "اسمي أبانوب. تشرفنا",
        tr: "النطق: إش هايسه أبانوب. فرويت ميش",
      },
    ],
  },
  {
    number: 2,
    title: "Politeness",
    titleAr: "اللباقة",
    cards: [
      {
        de: "Danke schön!",
        ar: "شكراً جزيلاً",
        tr: "النطق: دانكه شون",
      },
      {
        de: "Bitte!",
        ar: "لو سمحت",
        tr: "النطق: بيته",
      },
      {
        de: "Auf Wiedersehen!",
        ar: "مع السلامة",
        tr: "النطق: أوف فيدرزيهن",
      },
    ],
  },
  {
    number: 3,
    title: "When you do not understand",
    titleAr: "لما مش فاهم",
    cards: [
      {
        de: "Ich verstehe nicht.",
        ar: "أنا مش فاهم",
        tr: "النطق: إش فيرشتيه نشت",
      },
      {
        de: "Sprechen Sie Englisch?",
        ar: "بتتكلم إنجليزي؟",
        tr: "النطق: شبريشن زي إنجليش",
      },
      {
        de: "Wie bitte?",
        ar: "تاني لو سمحت؟",
        tr: "النطق: في بيته",
      },
    ],
  },
  {
    number: 4,
    title: "Numbers 1 to 10",
    titleAr: "الأرقام من ١ إلى ١٠",
    cards: [
      {
        de: "eins, zwei, drei",
        ar: "واحد، اتنين، تلاتة",
        tr: "النطق: آينس، تسفاي، دراي",
      },
      {
        de: "vier, fünf, sechs",
        ar: "أربعة، خمسة، ستة",
        tr: "النطق: فير، فونف، زكس",
      },
      {
        de: "sieben, acht, neun, zehn",
        ar: "سبعة، تمانية، تسعة، عشرة",
        tr: "النطق: زيبن، أخت، نوين، تسين",
      },
    ],
  },
  {
    number: 5,
    title: "At a cafe: ordering and paying",
    titleAr: "في الكافيه بالألماني",
    cards: [
      {
        de: "Ich möchte einen Kaffee.",
        ar: "أنا عايز قهوة",
        tr: "النطق: إش موشته آينن كافيه",
      },
      {
        de: "Die Speisekarte, bitte.",
        ar: "المنيو لو سمحت",
        tr: "النطق: دي شبايزه كارته، بيته",
      },
      {
        de: "Zahlen, bitte.",
        ar: "الحساب لو سمحت",
        tr: "النطق: تسالن، بيته",
      },
    ],
  },
  {
    number: 6,
    title: "Asking for directions",
    titleAr: "السؤال عن الطريق",
    cards: [
      {
        de: "Wo ist der Bahnhof?",
        ar: "فين محطة القطر؟",
        tr: "النطق: فو إست دير بان هوف",
      },
      {
        de: "Ich suche ein Hotel.",
        ar: "أنا بدور على فندق",
        tr: "النطق: إش زوخه آين هوتيل",
      },
      {
        de: "Ist es weit?",
        ar: "هو بعيد؟",
        tr: "النطق: إست إس فايت",
      },
    ],
  },
  {
    number: 7,
    title: "Days of the week",
    titleAr: "أيام الأسبوع",
    cards: [
      {
        de: "Montag, Dienstag, Mittwoch.",
        ar: "الاتنين، التلات، الأربع",
        tr: "النطق: مونتاج، دينستاج، ميتفوخ",
      },
      {
        de: "Donnerstag, Freitag.",
        ar: "الخميس، الجمعة",
        tr: "النطق: دونرستاج، فرايتاج",
      },
      {
        de: "Samstag, Sonntag.",
        ar: "السبت، الحد",
        tr: "النطق: زامستاج، زونستاج",
      },
    ],
  },
  {
    number: 8,
    title: "Telling the time",
    titleAr: "الوقت والساعة بالألماني",
    cards: [
      {
        de: "Wie viel Uhr ist es?",
        ar: "الساعة كام؟",
        tr: "النطق: في فيل أور إست إس",
      },
      {
        de: "Es ist drei Uhr.",
        ar: "الساعة تلاتة",
        tr: "النطق: إس إست دراي أور",
      },
      {
        de: "Es ist halb vier.",
        ar: "الساعة تلاتة ونص",
        tr: "النطق: إس إست هالب فير",
      },
    ],
  },
  {
    number: 9,
    title: "Numbers and prices",
    titleAr: "الأرقام والأسعار",
    cards: [
      {
        de: "Wie viel kostet das?",
        ar: "ده بكام؟",
        tr: "النطق: في فيل كوستت داس",
      },
      {
        de: "Das kostet drei Euro fünfzig.",
        ar: "ده بـ ٣ يورو وخمسين",
        tr: "النطق: داس كوستت دراي أويرو فونفتسيش",
      },
      {
        de: "Das ist zu teuer.",
        ar: "ده غالي أوي",
        tr: "النطق: داس إست تسو توير",
      },
    ],
  },
  {
    number: 10,
    title: "Shopping and sizes",
    titleAr: "التسوق والملابس بالألماني",
    cards: [
      {
        de: "Haben Sie das in meiner Größe?",
        ar: "عندك ده في مقاسي؟",
        tr: "النطق: هابن زي داس إن ماينر جروسه",
      },
      {
        de: "Kann ich das anprobieren?",
        ar: "ممكن أجربه؟",
        tr: "النطق: كان إش داس أنبروبيرن",
      },
      {
        de: "Das ist zu klein.",
        ar: "ده صغير عليّا",
        tr: "النطق: داس إست تسو كلاين",
      },
    ],
  },
  {
    number: 11,
    title: "Train station and tickets",
    titleAr: "محطة القطار والتذاكر",
    cards: [
      {
        de: "Eine Fahrkarte nach Berlin, bitte.",
        ar: "تذكرة لبرلين لو سمحت",
        tr: "النطق: آينه فاركارته ناخ برلين، بيته",
      },
      {
        de: "Wann fährt der nächste Zug?",
        ar: "القطر الجاي بيقوم امتى؟",
        tr: "النطق: فان فيرت دير نيشسته تسوغ",
      },
      {
        de: "Muss ich umsteigen?",
        ar: "لازم أغير قطر؟",
        tr: "النطق: موس إش أومشتايغن",
      },
    ],
  },
  {
    number: 12,
    title: "Hotel and check-in",
    titleAr: "الفندق والحجز بالألماني",
    cards: [
      {
        de: "Ich habe eine Reservierung.",
        ar: "عندي حجز",
        tr: "النطق: إش هابه آينه ريزرفيرونج",
      },
      {
        de: "Haben Sie noch ein Zimmer frei?",
        ar: "عندكم أوضة فاضية؟",
        tr: "النطق: هابن زي نوخ آين تسيمر فراي",
      },
      {
        de: "Um wie viel Uhr ist das Frühstück?",
        ar: "الفطار الساعة كام؟",
        tr: "النطق: أوم في فيل أور إست داس فروشتوك",
      },
    ],
  },
  {
    number: 13,
    title: "Small talk: where are you from",
    titleAr: "إزاي تعرّف نفسك وتسأل عن بلد الناس",
    cards: [
      {
        de: "Woher kommst du?",
        ar: "إنت منين؟",
        tr: "النطق: فوهير كومست دو",
      },
      {
        de: "Ich komme aus Ägypten.",
        ar: "أنا من مصر",
        tr: "النطق: إش كومه أوس إجيبتن",
      },
      {
        de: "Ich wohne in Kairo.",
        ar: "أنا ساكن في القاهرة",
        tr: "النطق: إش فونه إن كايرو",
      },
    ],
  },
  {
    number: 14,
    title: "Doctor and pharmacy",
    titleAr: "الدكتور والصيدلية",
    cards: [
      {
        de: "Ich brauche einen Arzt.",
        ar: "أنا محتاج دكتور",
        tr: "النطق: إش براوخه آينن آرتست",
      },
      {
        de: "Ich habe Kopfschmerzen.",
        ar: "عندي صداع",
        tr: "النطق: إش هابه كوبفشميرتسن",
      },
      {
        de: "Wo ist die nächste Apotheke?",
        ar: "فين أقرب صيدلية؟",
        tr: "النطق: فو إست دي نيشسته أبوتيكه",
      },
    ],
  },
  {
    number: 15,
    title: "Supermarket and paying",
    titleAr: "السوبر ماركت والدفع",
    cards: [
      {
        de: "Wo ist der Supermarkt?",
        ar: "فين السوبر ماركت؟",
        tr: "النطق: فو إست دير زوبرماركت",
      },
      {
        de: "Wo finde ich die Milch?",
        ar: "فين ألاقي اللبن؟",
        tr: "النطق: فو فينده إش دي ميلش",
      },
      {
        de: "Kann ich mit Karte zahlen?",
        ar: "أقدر أدفع بالكارت؟",
        tr: "النطق: كان إش ميت كارته تسالن",
      },
    ],
  },
  {
    number: 16,
    title: "Work and professions",
    titleAr: "الشغل والمهن",
    cards: [
      {
        de: "Was bist du von Beruf?",
        ar: "بتشتغل إيه؟",
        tr: "النطق: فاس بيست دو فون بروف",
      },
      {
        de: "Ich arbeite als Koch.",
        ar: "أنا بشتغل شيف",
        tr: "النطق: إش أربايته آلس كوخ",
      },
      {
        de: "Wo arbeitest du?",
        ar: "بتشتغل فين؟",
        tr: "النطق: فو أربايتهست دو",
      },
    ],
  },
  {
    number: 17,
    title: "Renting a flat",
    titleAr: "الشقة والإيجار",
    cards: [
      {
        de: "Ich suche eine Wohnung.",
        ar: "أنا بدور على شقة",
        tr: "النطق: إش زوخه آينه فونونج",
      },
      {
        de: "Wie viel kostet die Miete?",
        ar: "الإيجار بكام؟",
        tr: "النطق: في فيل كوستت دي ميته",
      },
      {
        de: "Ist die Wohnung noch frei?",
        ar: "الشقة لسه فاضية؟",
        tr: "النطق: إست دي فونونج نوخ فراي",
      },
    ],
  },
]

export default lessons
