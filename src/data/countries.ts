export interface Clinic {
  id: string;
  name: string;
  distance: string;
  address: string;
  phone: string;
  availableServices: string[];
  latVal: number; // For rendering on map relative grid (0 - 100)
  lngVal: number; // For rendering on map relative grid (0 - 60)
}

export interface CountryData {
  code: string;
  name: string;
  flag: string;
  voiceName: string; // Text to speak when selected
  supportedLanguages: string[]; // Language codes relevant to this country
  mapTheme: string; // Tailwind bg color for vector map
  clinics: Clinic[];
}

export const COUNTRIES: CountryData[] = [
  {
    code: "US",
    name: "United States",
    flag: "🇺🇸",
    voiceName: "United States of America",
    supportedLanguages: ["en", "es"],
    mapTheme: "fill-blue-500/10 stroke-blue-600/30",
    clinics: [
      {
        id: "us_jhu",
        name: "Johns Hopkins Maternal-Fetal Medicine Specialists",
        distance: "1.1 miles",
        address: "1800 Orleans St, Baltimore, MD 21287",
        phone: "+1 410-955-5000",
        availableServices: ["High-Risk Obstetric Triage", "Fetal Ultrasound Scan", "Preeclampsia Defense Unit"],
        latVal: 48,
        lngVal: 22
      },
      {
        id: "us_mayo",
        name: "Mayo Clinic Obstetric Emergency Service",
        distance: "2.4 miles",
        address: "200 First St SW, Rochester, MN 55905",
        phone: "+1 507-284-2511",
        availableServices: ["24/7 Delivery Suites", "Neonatal Critical Care", "Severe Swelling Assay"],
        latVal: 26,
        lngVal: 34
      },
      {
        id: "us_texas",
        name: "Texas Children's Pavilion for Women",
        distance: "3.5 miles",
        address: "6651 Main St, Houston, TX 77030",
        phone: "+1 832-826-3000",
        availableServices: ["Postpartum Care", "Eclampsia Recovery Room", "Language Translation Hub"],
        latVal: 74,
        lngVal: 46
      }
    ]
  },
  {
    code: "BZ",
    name: "Belize",
    flag: "🇧🇿",
    voiceName: "Belize",
    supportedLanguages: ["en", "es"],
    mapTheme: "fill-cyan-500/10 stroke-cyan-600/30",
    clinics: [
      {
        id: "bz_kkh",
        name: "Karl Heusner Memorial Maternal Care",
        distance: "0.9 km",
        address: "Princess Margaret Drive, Belize City",
        phone: "+501 223-1548",
        availableServices: ["Obstetric Triage Center", "Preeclampsia Control", "Neonatal Stabilization Unit"],
        latVal: 35,
        lngVal: 28
      },
      {
        id: "bz_western",
        name: "Western Regional Maternity Ward",
        distance: "2.5 km",
        address: "Constitution Drive, Belmopan",
        phone: "+501 822-2263",
        availableServices: ["Active Midwifery Hub", "Blood Loss Triage Room", "Immediate Postpartum Relief"],
        latVal: 68,
        lngVal: 42
      }
    ]
  },
  {
    code: "TZ",
    name: "Tanzania",
    flag: "🇹🇿",
    voiceName: "Tanzania",
    supportedLanguages: ["sw", "en"],
    mapTheme: "fill-amber-500/15 stroke-amber-600/40",
    clinics: [
      {
        id: "tz_muhimbili",
        name: "Muhimbili National Hospital Mother & Child Wing",
        distance: "1.5 km",
        address: "Kalenga St, Upanga West, Dar es Salaam",
        phone: "+255 22-2151351",
        availableServices: ["Obstetric ICU Support", "High-Resolution Fetal Ultrasound", "Hydration Unit"],
        latVal: 48,
        lngVal: 38
      },
      {
        id: "tz_ccbrt",
        name: "CCBRT Maternal Health Center",
        distance: "3.2 km",
        address: "Kijitonyama Road, Dar es Salaam",
        phone: "+255 22-2601543",
        availableServices: ["Vaginal Bleeding Check", "Routine Antenatal Care", "Midwife Direct Line"],
        latVal: 82,
        lngVal: 18
      }
    ]
  },
  {
    code: "SS",
    name: "South Sudan",
    flag: "🇸🇸",
    voiceName: "South Sudan",
    supportedLanguages: ["en", "ar"],
    mapTheme: "fill-red-500/10 stroke-red-600/30",
    clinics: [
      {
        id: "ss_juba",
        name: "Juba Teaching Hospital Obstetric Block",
        distance: "0.5 km",
        address: "Juba Central, Juba",
        phone: "+211 92 111111",
        availableServices: ["Emergency Bleeding Intervention", "24/7 Midwife Support Unit", "Severe Fevers Ward"],
        latVal: 30,
        lngVal: 20
      },
      {
        id: "ss_alshaba",
        name: "Al-Shaba Women's Emergency Center",
        distance: "1.8 km",
        address: "Munuki Quarter, Juba",
        phone: "+211 91 222222",
        availableServices: ["Eclampsia Fluid Treatment", "Membrane Break Management", "Lactation Aid"],
        latVal: 65,
        lngVal: 45
      }
    ]
  },
  {
    code: "TD",
    name: "Chad",
    flag: "🇹🇩",
    voiceName: "Chad",
    supportedLanguages: ["fr", "ar", "en"],
    mapTheme: "fill-orange-500/10 stroke-orange-600/30",
    clinics: [
      {
        id: "td_ndj",
        name: "Hôpital de la Mère et de l'Enfant",
        distance: "0.7 km",
        address: "Avenue Mobutu, N'Djamena",
        phone: "+235 22 523535",
        availableServices: ["Soins Obstétricaux d'Urgence", "Triage Éclampsie", "Unités d'Accouchement"],
        latVal: 42,
        lngVal: 15
      },
      {
        id: "td_abe",
        name: "Pavillon de Maternité de Abéché",
        distance: "3.4 km",
        address: "Quartier Administratif, Abéché",
        phone: "+235 66 212121",
        availableServices: ["Clinique De Sage-femme", "Gestion d'Hémorragies", "Soins Néonataux de Base"],
        latVal: 78,
        lngVal: 35
      }
    ]
  },
  {
    code: "CF",
    name: "Central African Republic",
    flag: "🇨🇫",
    voiceName: "Central African Republic",
    supportedLanguages: ["fr", "en"],
    mapTheme: "fill-yellow-500/10 stroke-yellow-600/30",
    clinics: [
      {
        id: "cf_complexe",
        name: "Complexe Pédiatrique et Maternité de Bangui",
        distance: "1.2 km",
        address: "Avenue des Martyrs, Bangui",
        phone: "+236 21 612111",
        availableServices: ["Chirurgie Obstétricale Rapide", "Transfusion d'Urgence", "Triage Pression Artérielle"],
        latVal: 50,
        lngVal: 32
      },
      {
        id: "cf_castors",
        name: "Centre de Santé Maternelle des Castors",
        distance: "2.1 km",
        address: "Quartier Castors, Bangui",
        phone: "+236 75 505050",
        availableServices: ["Soins Prénatals Recommandés", "Évaluation de la fièvre", "Assistance Audio Directe"],
        latVal: 22,
        lngVal: 48
      }
    ]
  },
  {
    code: "SO",
    name: "Somalia",
    flag: "🇸🇴",
    voiceName: "Somalia",
    supportedLanguages: ["ar", "en"],
    mapTheme: "fill-blue-500/10 stroke-blue-600/30",
    clinics: [
      {
        id: "so_banadir",
        name: "Banadir Hospital Maternal Emergency Wing",
        distance: "1.0 km",
        address: "Wadada Maka al-Mukarama, Mogadishu",
        phone: "+252 1-858888",
        availableServices: ["Eclampsia Rapid Protocol", "Blood Loss Counter-Measures", "Maternal Obstetric Ward"],
        latVal: 45,
        lngVal: 28
      },
      {
        id: "so_keysaney",
        name: "Keysaney Specialist Delivery Post",
        distance: "2.9 km",
        address: "Karan District, Mogadishu",
        phone: "+252 61-555555",
        availableServices: ["Emergency C-Section Suite", "Fetal Beat Monitoring", "Postpartum Fluid Hub"],
        latVal: 78,
        lngVal: 12
      }
    ]
  },
  {
    code: "SL",
    name: "Sierra Leone",
    flag: "🇸🇱",
    voiceName: "Sierra Leone",
    supportedLanguages: ["en"],
    mapTheme: "fill-emerald-500/10 stroke-emerald-600/30",
    clinics: [
      {
        id: "sl_pcuh",
        name: "Princess Christian Maternity Hospital",
        distance: "0.6 km",
        address: "Fourah Bay Road, Cline Town, Freetown",
        phone: "+232 22-226999",
        availableServices: ["Advanced Obstetric Triage", "Eclampsia Care Center", "Active Blood Replenishment"],
        latVal: 35,
        lngVal: 22
      },
      {
        id: "sl_bo",
        name: "Bo Regional Maternal Health Center",
        distance: "4.1 km",
        address: "Hospital Road, Bo District",
        phone: "+232 76-606060",
        availableServices: ["Midwife-Led Delivery Rooms", "Neonatal Triage", "Severe Pain Evaluation"],
        latVal: 80,
        lngVal: 45
      }
    ]
  },
  {
    code: "NG",
    name: "Nigeria",
    flag: "🇳🇬",
    voiceName: "Nigeria",
    supportedLanguages: ["ha", "en"],
    mapTheme: "fill-teal-500/10 stroke-teal-600/30",
    clinics: [
      {
        id: "ng_abuja",
        name: "Garki Maternal Hospital",
        distance: "0.5 km",
        address: "Area 11, Garki, Abuja",
        phone: "+234 9-2917390",
        availableServices: ["Emergency Caesarean", "Eclampsia Antidote Triage", "Nutritional Therapy"],
        latVal: 40,
        lngVal: 30
      },
      {
        id: "ng_lagos",
        name: "Lagos Island Maternity Clinic",
        distance: "2.1 km",
        address: "Campbell Street, Lagos Island, Lagos",
        phone: "+234 1-2630113",
        availableServices: ["Fetal Heart Monitoring", "Vaginal Bleeding Containment", "Midwifery"],
        latVal: 22,
        lngVal: 48
      },
      {
        id: "ng_kano",
        name: "Kano Mothercare Pavilion",
        distance: "3.5 km",
        address: "Zaria Road, gyadi-gyadi, Kano",
        phone: "+234 64-884422",
        availableServices: ["High Fever Recovery", "Post-date Ultrasound", "Lactation Education"],
        latVal: 78,
        lngVal: 18
      }
    ]
  },
  {
    code: "GW",
    name: "Guinea-Bissau",
    flag: "🇬🇼",
    voiceName: "Guinea-Bissau",
    supportedLanguages: ["pt", "en"],
    mapTheme: "fill-rose-500/10 stroke-rose-600/30",
    clinics: [
      {
        id: "gw_simao",
        name: "Hospital Nacional Simão Mendes Maternidade",
        distance: "0.8 km",
        address: "Avenida Combatentes da Liberdade, Bissau",
        phone: "+245 95 600600",
        availableServices: ["Obstetrícia de Emergência 24/7", "Canalização de Fluidos IV", "Suporte Obstétrico de Crise"],
        latVal: 48,
        lngVal: 34
      },
      {
        id: "gw_cumura",
        name: "Maternidade de Cumura",
        distance: "2.7 km",
        address: "Setor de Cumura, Biombo",
        phone: "+245 96 700700",
        availableServices: ["Assistência de Matronas", "Triage de Hemorragia", "Consulta de Amamentação"],
        latVal: 75,
        lngVal: 20
      }
    ]
  },
  {
    code: "LR",
    name: "Liberia",
    flag: "🇱🇷",
    voiceName: "Liberia",
    supportedLanguages: ["en"],
    mapTheme: "fill-blue-500/10 stroke-blue-600/30",
    clinics: [
      {
        id: "lr_jfks",
        name: "JFK Memorial Hospital Maternity Block",
        distance: "1.1 km",
        address: "Tubman Boulevard, Sinkor, Monrovia",
        phone: "+231 88 6444000",
        availableServices: ["Emergency Neonatal Unit", "Eclampsia Infusion Core", "High Fever Response Clinicians"],
        latVal: 52,
        lngVal: 26
      },
      {
        id: "lr_redemption",
        name: "Redemption Women & Children Hospital",
        distance: "2.3 km",
        address: "Caldwell Road, New Kru Town, Monrovia",
        phone: "+231 77 0555000",
        availableServices: ["Midwife Consulting Service", "Uterine Stability Assay", "Language Translation Desk"],
        latVal: 32,
        lngVal: 48
      }
    ]
  },
  {
    code: "AF",
    name: "Afghanistan",
    flag: "🇦🇫",
    voiceName: "Afghanistan",
    supportedLanguages: ["ur", "en", "ar"],
    mapTheme: "fill-amber-500/10 stroke-amber-600/30",
    clinics: [
      {
        id: "af_malalai",
        name: "Malalai Maternal Specialty Hospital",
        distance: "1.4 km",
        address: "Shar-e Naw, Kabul",
        phone: "+93 20 220 1373",
        availableServices: ["24/7 Neonatal Intensive Unit", "Preeclampsia Control Wing", "Obstetric Ultrasound"],
        latVal: 44,
        lngVal: 25
      },
      {
        id: "af_rabia",
        name: "Rabia-i-Balkhi Women's Hospital",
        distance: "3.2 km",
        address: "Kabul Downtown, Kabul",
        phone: "+93 79 933 0044",
        availableServices: ["Emergency Bleeding Ward", "Physician Assisted Hydration", "Postnatal Consultation"],
        latVal: 76,
        lngVal: 38
      }
    ]
  },
  {
    code: "YE",
    name: "Yemen",
    flag: "🇾🇪",
    voiceName: "Yemen",
    supportedLanguages: ["ar", "en"],
    mapTheme: "fill-red-500/10 stroke-red-600/30",
    clinics: [
      {
        id: "ye_sabeen",
        name: "Al-Sabeen Hospital for Mother and Child",
        distance: "1.3 km",
        address: "Al-Sabeen District, Sana'a",
        phone: "+967 1 249610",
        availableServices: ["Acute Hemorrhage Triage Room", "Intravenous Fluid Replenishment", "Fetal Heart Assay"],
        latVal: 55,
        lngVal: 24
      },
      {
        id: "ye_sadaqa",
        name: "Al-Sadaqa Neonatal & Maternal Hub",
        distance: "2.9 km",
        address: "Al-Mansoura, Aden",
        phone: "+967 2 355022",
        availableServices: ["24/7 Midwifery Staff", "Postpartum Severe Fevers Bay", "Transport Links"],
        latVal: 25,
        lngVal: 45
      }
    ]
  },
  {
    code: "CD",
    name: "Democratic Republic of the Congo",
    flag: "🇨🇩",
    voiceName: "Democratic Republic of the Congo",
    supportedLanguages: ["fr", "en", "sw"],
    mapTheme: "fill-blue-500/15 stroke-blue-600/30",
    clinics: [
      {
        id: "cd_ngaliema",
        name: "Maternité de la Clinique Ngaliema",
        distance: "1.5 km",
        address: "Avenue de la Clinique, Kinshasa Gombe",
        phone: "+243 81 9999001",
        availableServices: ["Réanimation Obstétricale de Pointe", "Césarienne de Sauvetage", "Soins de l'Éclampsie"],
        latVal: 48,
        lngVal: 18
      },
      {
        id: "cd_cbca",
        name: "Maternité CBCA Virunga",
        distance: "3.1 km",
        address: "Quartier Virunga, Goma",
        phone: "+243 99 8887002",
        availableServices: ["Accouchement Assisté par Sages-Femmes", "Hydratation Rapide", "Triage de Fièvre Grave"],
        latVal: 76,
        lngVal: 40
      }
    ]
  },
  {
    code: "LS",
    name: "Lesotho",
    flag: "🇱🇸",
    voiceName: "Lesotho",
    supportedLanguages: ["en"],
    mapTheme: "fill-blue-500/10 stroke-blue-600/30",
    clinics: [
      {
        id: "ls_queen",
        name: "Queen 'Mamohato Memorial Obstetrics",
        distance: "1.2 km",
        address: "Maseru Bypass Road, Maseru",
        phone: "+266 22 223000",
        availableServices: ["Active Maternal ICU", "High-Risk Antenatal Care", "Anemia Crisis Containment"],
        latVal: 52,
        lngVal: 24
      },
      {
        id: "ls_motebang",
        name: "Motebang Referral Maternal Pavilion",
        distance: "2.8 km",
        address: "Leribe Road, Hlotse",
        phone: "+266 22 400311",
        availableServices: ["Emergency Spoken Nurse Link", "Ultra-efficient Swelling Assay", "Postnatal Station"],
        latVal: 30,
        lngVal: 42
      }
    ]
  },
  {
    code: "AT",
    name: "Austria",
    flag: "🇦🇹",
    voiceName: "Austria",
    supportedLanguages: ["en", "es", "fr"],
    mapTheme: "fill-stone-500/10 stroke-stone-600/30",
    clinics: [
      {
        id: "at_akh",
        name: "AKH Wien Universitätsklinik für Frauenheilkunde",
        distance: "0.7 km",
        address: "Währinger Gürtel 18-20, 1090 Wien",
        phone: "+43 1-404000",
        availableServices: ["24/7 Obstetric Intensive Care", "Ultrasonography Diagnostics", "Fetal Heart Assessment"],
        latVal: 38,
        lngVal: 18
      },
      {
        id: "at_ottakring",
        name: "Klinik Ottakring Geburtsklinik",
        distance: "1.9 km",
        address: "Montleartstraße 37, 1160 Wien",
        phone: "+43 1-491500",
        availableServices: ["Midwife Consultation", "Water broken Triage Room", "High Fever Safety Care"],
        latVal: 62,
        lngVal: 38
      },
      {
        id: "at_salzburg",
        name: "Salzburger Landesklinik Frauenmedizin",
        distance: "4.2 km",
        address: "Müllner Hauptstraße 48, 5020 Salzburg",
        phone: "+43 5-72550",
        availableServices: ["Neonatal High Care", "Preeclampsia Diagnostics", "Emergency Ambulance"],
        latVal: 24,
        lngVal: 48
      }
    ]
  },
  {
    code: "IN",
    name: "India",
    flag: "🇮🇳",
    voiceName: "India",
    supportedLanguages: ["hi", "te", "mr", "ta", "en"],
    mapTheme: "fill-emerald-500/10 stroke-emerald-600/30",
    clinics: [
      {
        id: "in_delhi",
        name: "AIIMS Maternal Emergency Wing",
        distance: "0.8 km",
        address: "Ansari Nagar, New Delhi, 110029",
        phone: "+91 11-26588500",
        availableServices: ["24/7 Obstetric Triage", "Eclampsia Care Unit", "Ultrasound Scanning"],
        latVal: 45,
        lngVal: 20
      },
      {
        id: "in_mumbai",
        name: "Seva Mother & Child Center",
        distance: "1.5 km",
        address: "Parel East, Mumbai, Maharashtra 400012",
        phone: "+91 22-24107000",
        availableServices: ["Midwife Consulting", "High-Risk Monitoring", "Anaemia Therapy"],
        latVal: 25,
        lngVal: 42
      }
    ]
  },
  {
    code: "KE",
    name: "Kenya",
    flag: "🇰🇪",
    voiceName: "Kenya",
    supportedLanguages: ["sw", "en"],
    mapTheme: "fill-amber-500/10 stroke-amber-600/30",
    clinics: [
      {
        id: "ke_nairobi",
        name: "Mbagathi Community Maternal Health",
        distance: "1.2 km",
        address: "Mbagathi Way, Langata, Nairobi",
        phone: "+254 20-2724730",
        availableServices: ["Emergency Transport", "Hypertension Screening", "Standard Delivery Suites"],
        latVal: 50,
        lngVal: 28
      }
    ]
  },
  {
    code: "BD",
    name: "Bangladesh",
    flag: "🇧🇩",
    voiceName: "Bangladesh",
    supportedLanguages: ["bn", "en"],
    mapTheme: "fill-blue-500/10 stroke-blue-600/30",
    clinics: [
      {
        id: "bd_dhaka",
        name: "Dhaka Mother & Child Foundation",
        distance: "1.1 km",
        address: "Mirpur Road, Shyamoli, Dhaka 1207",
        phone: "+880 2-9118000",
        availableServices: ["Preeclampsia Screening", "Urgent Fluid Replenishment", "Ambulance Link"],
        latVal: 48,
        lngVal: 32
      }
    ]
  },
  {
    code: "VN",
    name: "Vietnam",
    flag: "🇻🇳",
    voiceName: "Vietnam",
    supportedLanguages: ["vi", "en"],
    mapTheme: "fill-rose-500/10 stroke-rose-600/30",
    clinics: [
      {
        id: "vn_hcm",
        name: "Từ Dũ Maternity Hospital",
        distance: "1.0 km",
        address: "284 Cong Quynh Street, District 1, Ho Chi Minh City",
        phone: "+84 28-5404 2829",
        availableServices: ["Hi-Tech Obstetric Inpatient", "Pre-Natal Scanning", "Ruptured Membranes Unit"],
        latVal: 52,
        lngVal: 46
      }
    ]
  },
  {
    code: "TR",
    name: "Turkey",
    flag: "🇹🇷",
    voiceName: "Turkey",
    supportedLanguages: ["tr", "en"],
    mapTheme: "fill-red-500/10 stroke-red-600/30",
    clinics: [
      {
        id: "tr_ankara",
        name: "Ankara Dr. Zekai Tahir Burak Hospital",
        distance: "1.4 km",
        address: "Talatpasa Bulvari, Altindag, Ankara",
        phone: "+90 312-306 5000",
        availableServices: ["24-Hour Obstetric ICU", "Preeclampsia Diagnostics", "Fetal Assessment"],
        latVal: 50,
        lngVal: 25
      }
    ]
  },
  {
    code: "BR",
    name: "Brazil",
    flag: "🇧🇷",
    voiceName: "Brazil",
    supportedLanguages: ["pt", "en"],
    mapTheme: "fill-cyan-500/10 stroke-cyan-600/30",
    clinics: [
      {
        id: "br_sp",
        name: "Maternidade Santa Joana",
        distance: "0.9 km",
        address: "Rua Paraíso, 432, Paraíso, São Paulo",
        phone: "+55 11-5080-6000",
        availableServices: ["Pronto Atendimento Obstétrico", "Fetal Biometry Unit", "High-Risk ICU"],
        latVal: 55,
        lngVal: 42
      }
    ]
  },
  {
    code: "ES",
    name: "Spain",
    flag: "🇪🇸",
    voiceName: "Spain",
    supportedLanguages: ["es", "en"],
    mapTheme: "fill-orange-500/10 stroke-orange-600/30",
    clinics: [
      {
        id: "es_madrid",
        name: "Clínica Materno-Infantil San Carlos",
        distance: "1.3 km",
        address: "Calle del Profesor Martín Almagro, Madrid",
        phone: "+34 913 30 30 00",
        availableServices: ["Obstetricia Urgente 24/7", "Ecografía Fetal de Alta Resolución", "Triage de Sangrado"],
        latVal: 52,
        lngVal: 26
      }
    ]
  },
  {
    code: "ET",
    name: "Ethiopia",
    flag: "🇪🇹",
    voiceName: "Ethiopia",
    supportedLanguages: ["en", "sw", "ar"],
    mapTheme: "fill-yellow-500/10 stroke-yellow-600/30",
    clinics: [
      {
        id: "et_black_lion",
        name: "Black Lion (Anbessa) Maternal Specialist Center",
        distance: "0.6 km",
        address: "Tikur Anbessa Hospital Road, Addis Ababa",
        phone: "+251 11-5511211",
        availableServices: ["Emergency C-Section", "Pre-Eclampsia Hydration", "Postnatal Care Clinics"],
        latVal: 42,
        lngVal: 32
      }
    ]
  },
  {
    code: "UG",
    name: "Uganda",
    flag: "🇺🇬",
    voiceName: "Uganda",
    supportedLanguages: ["sw", "en"],
    mapTheme: "fill-sky-500/10 stroke-sky-600/30",
    clinics: [
      {
        id: "ug_mulago",
        name: "Mulago National Maternal Specialty Hub",
        distance: "1.4 km",
        address: "Mulago Hill Road, Kampala",
        phone: "+256 41-4554008",
        availableServices: ["Advanced Obstetric Care", "Emergency Transport Link", "24/7 Midwife Ward"],
        latVal: 35,
        lngVal: 45
      }
    ]
  },
  {
    code: "PK",
    name: "Pakistan",
    flag: "🇵🇰",
    voiceName: "Pakistan",
    supportedLanguages: ["ur", "en"],
    mapTheme: "fill-emerald-500/10 stroke-emerald-600/30",
    clinics: [
      {
        id: "pk_jinnah",
        name: "Jinnah Postgraduate Maternal Outpost",
        distance: "0.9 km",
        address: "Rafiqui Shaheed Road, Karachi, 75510",
        phone: "+92 21-99201300",
        availableServices: ["24/7 Triage Emergency Centre", "Preeclampsia Stabilisation", "Neonatal Critical Care"],
        latVal: 32,
        lngVal: 35
      }
    ]
  }
];
