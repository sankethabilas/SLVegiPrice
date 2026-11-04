import { Market, Vegetable, UserReport, Category } from '../types';

export const MARKETS: Market[] = [
  {
    id: 'dambulla',
    name_si: 'දඹුල්ල විශේෂිත ආර්ථික මධ්‍යස්ථානය',
    name_en: 'Dambulla Economic Centre',
    name_ta: 'தம்புள்ள பொருளாதார மையம்',
    region: 'Matale',
    region_si: 'මාතලේ',
    isMajorHub: true,
    latitude: 7.874,
    longitude: 80.651
  },
  {
    id: 'peliyagoda',
    name_si: 'පෑලියගොඩ මැනිං වෙළඳපොල',
    name_en: 'Peliyagoda Manning Market',
    name_ta: 'பேலியகொடை மெனிங் சந்தை',
    region: 'Gampaha',
    region_si: 'ගම්පහ',
    isMajorHub: true,
    latitude: 6.963,
    longitude: 79.893
  },
  {
    id: 'kandy',
    name_si: 'මහනුවර වෙළඳපොල',
    name_en: 'Kandy Market',
    name_ta: 'கண்டி சந்தை',
    region: 'Kandy',
    region_si: 'මහනුවර',
    isMajorHub: true,
    latitude: 7.290,
    longitude: 80.633
  },
  {
    id: 'nuwaraeliya',
    name_si: 'නුවරඑළිය විශේෂිත ආර්ථික මධ්‍යස්ථානය',
    name_en: 'Nuwara Eliya Economic Centre',
    name_ta: 'நுவரெலியா பொருளாதார மையம்',
    region: 'Nuwara Eliya',
    region_si: 'නුවරඑළිය',
    isMajorHub: false,
    latitude: 6.970,
    longitude: 80.782
  },
  {
    id: 'meegoda',
    name_si: 'මීගොඩ ආර්ථික මධ්‍යස්ථානය',
    name_en: 'Meegoda Economic Centre',
    name_ta: 'மீகொட பொருளாதார மையம்',
    region: 'Colombo Suburb',
    region_si: 'හෝමාගම',
    isMajorHub: false,
    latitude: 6.848,
    longitude: 80.052
  },
  {
    id: 'thambuttegama',
    name_si: 'තඹුත්තේගම ආර්ථික මධ්‍යස්ථානය',
    name_en: 'Thambuttegama Economic Centre',
    name_ta: 'தம்புத்தேகம பொருளாதார மையம்',
    region: 'Anuradhapura',
    region_si: 'අනුරාධපුරය',
    isMajorHub: false,
    latitude: 8.152,
    longitude: 80.298
  },
  {
    id: 'bandarawela',
    name_si: 'බණ්ඩාරවෙල ආර්ථික මධ්‍යස්ථානය',
    name_en: 'Bandarawela Economic Centre',
    name_ta: 'பண்டாரவளை பொருளாதார மையம்',
    region: 'Badulla',
    region_si: 'බදුල්ල',
    isMajorHub: false,
    latitude: 6.833,
    longitude: 80.990
  },
  {
    id: 'veyangoda',
    name_si: 'වෑයන්ගොඩ ආර්ථික මධ්‍යස්ථානය',
    name_en: 'Veyangoda Economic Centre',
    name_ta: 'வேயங்கொடை பொருளாதார மையம்',
    region: 'Gampaha',
    region_si: 'ගම්පහ',
    isMajorHub: false,
    latitude: 7.155,
    longitude: 80.096
  },
  {
    id: 'keppetipola',
    name_si: 'කැප්පෙටිපොළ ආර්ථික මධ්‍යස්ථානය',
    name_en: 'Keppetipola Economic Centre',
    name_ta: 'கெப்பெட்டிபொல பொருளாதார மையம்',
    region: 'Badulla',
    region_si: 'බදුල්ල',
    isMajorHub: false,
    latitude: 6.938,
    longitude: 80.932
  },
  {
    id: 'norochcholai',
    name_si: 'නොරොච්චෝලේ ආර්ථික මධ්‍යස්ථානය',
    name_en: 'Norochcholai Economic Centre',
    name_ta: 'நுரைச்சோலை பொருளாதார மையம்',
    region: 'Puttalam',
    region_si: 'පුත්තලම',
    isMajorHub: false,
    latitude: 8.006,
    longitude: 79.718
  }
];

export const CATEGORIES: { id: Category; label_si: string; label_en: string; icon: string }[] = [
  { id: 'all', label_si: 'සියලු එළවළු', label_en: 'All Vegetables', icon: '🥗' },
  { id: 'upcountry', label_si: 'උඩරට එළවළු', label_en: 'Upcountry Produce', icon: '🥕' },
  { id: 'lowcountry', label_si: 'පහතරට එළවළු', label_en: 'Lowcountry Produce', icon: '🍆' },
  { id: 'roots_onions', label_si: 'අල සහ ළූණු', label_en: 'Roots & Onions', icon: '🥔' },
  { id: 'chillies_spices', label_si: 'මිරිස් සහ කුළුබඩු', label_en: 'Chillies & Spices', icon: '🌶️' },
  { id: 'leafy_greens', label_si: 'කොළ වර්ග', label_en: 'Leafy Greens', icon: '🥬' },
];

export const MOCK_VEGETABLES: Vegetable[] = [
  {
    "id": "carrot",
    "name_si": "කැරට්",
    "name_en": "Carrot",
    "name_ta": "கேரட்",
    "category": "upcountry",
    "unit": "1 kg",
    "image": "/images/carrot.png",
    "description_si": "නුවරඑළිය සහ කැප්පෙටිපොළ ප්‍රදේශවලින් ප්‍රධාන වශයෙන් සපයනු ලැබේ.",
    "prices": [
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 380.0,
        "price_max": 400.0,
        "price_avg": 390.0,
        "price_retail_avg": 487.5,
        "prev_day_avg": 235,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "peliyagoda",
        "market_name_si": "පෑලියගොඩ (මැනිං වෙළඳපොල)",
        "market_name_en": "Peliyagoda",
        "price_min": 400.0,
        "price_max": 450.0,
        "price_avg": 425.0,
        "price_retail_avg": 531.25,
        "prev_day_avg": 410.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 400.0,
        "price_max": 420.0,
        "price_avg": 410.0,
        "price_retail_avg": 512.5,
        "prev_day_avg": 390.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "nuwaraeliya",
        "market_name_si": "නුවරඑළිය",
        "market_name_en": "Nuwara Eliya",
        "price_min": 370.0,
        "price_max": 390.0,
        "price_avg": 380.0,
        "price_retail_avg": 475.0,
        "prev_day_avg": 350.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 3"
      },
      {
        "market_id": "meegoda",
        "market_name_si": "මීගොඩ",
        "market_name_en": "Meegoda",
        "price_min": 420.0,
        "price_max": 450.0,
        "price_avg": 435.0,
        "price_retail_avg": 543.75,
        "prev_day_avg": 435.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 3"
      },
      {
        "market_id": "thambuttegama",
        "market_name_si": "තඹුත්තේගම",
        "market_name_en": "Thambuttegama",
        "price_min": 430.0,
        "price_max": 480.0,
        "price_avg": 455.0,
        "price_retail_avg": 568.75,
        "prev_day_avg": 400.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "bandarawela",
        "market_name_si": "බණ්ඩාරවෙල",
        "market_name_en": "Bandarawela",
        "price_min": 380.0,
        "price_max": 420.0,
        "price_avg": 400.0,
        "price_retail_avg": 500.0,
        "prev_day_avg": 360.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "veyangoda",
        "market_name_si": "වෑයන්ගොඩ",
        "market_name_en": "Veyangoda",
        "price_min": 420.0,
        "price_max": 450.0,
        "price_avg": 435.0,
        "price_retail_avg": 543.75,
        "prev_day_avg": 440.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 3"
      },
      {
        "market_id": "keppetipola",
        "market_name_si": "කැප්පෙටිපොළ",
        "market_name_en": "Keppetipola",
        "price_min": 350.0,
        "price_max": 400.0,
        "price_avg": 375.0,
        "price_retail_avg": 468.75,
        "prev_day_avg": 315.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      }
    ],
    "history": [
      {
        "date": "2026-10-26",
        "price": 285,
        "date_si": "ඔක්තෝබර් 26"
      },
      {
        "date": "2026-10-27",
        "price": 440,
        "date_si": "ඔක්තෝබර් 27"
      },
      {
        "date": "2026-10-28",
        "price": 355,
        "date_si": "ඔක්තෝබර් 28"
      },
      {
        "date": "2026-10-29",
        "price": 385,
        "date_si": "ඔක්තෝබර් 29"
      },
      {
        "date": "2026-10-30",
        "price": 390,
        "date_si": "ඔක්තෝබර් 30"
      },
      {
        "date": "2026-11-02",
        "price": 235,
        "date_si": "නොවැම්බර් 2"
      },
      {
        "date": "2026-11-04",
        "price": 390,
        "date_si": "නොවැම්බර් 4"
      }
    ]
  },
  {
    "id": "beans",
    "name_si": "බෝංචි",
    "name_en": "Green Beans",
    "name_ta": "பீன்ஸ்",
    "category": "upcountry",
    "unit": "1 kg",
    "image": "https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?w=400&q=80",
    "description_si": "බණ්ඩාරවෙල, වැලිමඩ සහ මහනුවර ප්‍රදේශවලින් පැමිණේ.",
    "prices": [
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 500.0,
        "price_max": 550.0,
        "price_avg": 525.0,
        "price_retail_avg": 656.25,
        "prev_day_avg": 475,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "peliyagoda",
        "market_name_si": "පෑලියගොඩ (මැනිං වෙළඳපොල)",
        "market_name_en": "Peliyagoda",
        "price_min": 450.0,
        "price_max": 550.0,
        "price_avg": 500.0,
        "price_retail_avg": 625.0,
        "prev_day_avg": 700.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 500.0,
        "price_max": 550.0,
        "price_avg": 525.0,
        "price_retail_avg": 656.25,
        "prev_day_avg": 665.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "nuwaraeliya",
        "market_name_si": "නුවරඑළිය",
        "market_name_en": "Nuwara Eliya",
        "price_min": 560.0,
        "price_max": 600.0,
        "price_avg": 580.0,
        "price_retail_avg": 725.0,
        "prev_day_avg": 580.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 3"
      },
      {
        "market_id": "meegoda",
        "market_name_si": "මීගොඩ",
        "market_name_en": "Meegoda",
        "price_min": 600.0,
        "price_max": 670.0,
        "price_avg": 635.0,
        "price_retail_avg": 793.75,
        "prev_day_avg": 650.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 3"
      },
      {
        "market_id": "thambuttegama",
        "market_name_si": "තඹුත්තේගම",
        "market_name_en": "Thambuttegama",
        "price_min": 550.0,
        "price_max": 620.0,
        "price_avg": 585.0,
        "price_retail_avg": 731.25,
        "prev_day_avg": 615.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "bandarawela",
        "market_name_si": "බණ්ඩාරවෙල",
        "market_name_en": "Bandarawela",
        "price_min": 500.0,
        "price_max": 530.0,
        "price_avg": 515.0,
        "price_retail_avg": 643.75,
        "prev_day_avg": 625.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "veyangoda",
        "market_name_si": "වෑයන්ගොඩ",
        "market_name_en": "Veyangoda",
        "price_min": 600.0,
        "price_max": 650.0,
        "price_avg": 625.0,
        "price_retail_avg": 781.25,
        "prev_day_avg": 685.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 3"
      },
      {
        "market_id": "keppetipola",
        "market_name_si": "කැප්පෙටිපොළ",
        "market_name_en": "Keppetipola",
        "price_min": 500.0,
        "price_max": 550.0,
        "price_avg": 525.0,
        "price_retail_avg": 656.25,
        "prev_day_avg": 575.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      }
    ],
    "history": [
      {
        "date": "2026-10-26",
        "price": 455,
        "date_si": "ඔක්තෝබර් 26"
      },
      {
        "date": "2026-10-27",
        "price": 440,
        "date_si": "ඔක්තෝබර් 27"
      },
      {
        "date": "2026-10-28",
        "price": 460,
        "date_si": "ඔක්තෝබර් 28"
      },
      {
        "date": "2026-10-29",
        "price": 440,
        "date_si": "ඔක්තෝබර් 29"
      },
      {
        "date": "2026-10-30",
        "price": 500,
        "date_si": "ඔක්තෝබර් 30"
      },
      {
        "date": "2026-11-02",
        "price": 475,
        "date_si": "නොවැම්බර් 2"
      },
      {
        "date": "2026-11-04",
        "price": 525,
        "date_si": "නොවැම්බර් 4"
      }
    ]
  },
  {
    "id": "leeks",
    "name_si": "ලීක්ස්",
    "name_en": "Leeks",
    "name_ta": "லீக்ஸ்",
    "category": "upcountry",
    "unit": "1 kg",
    "image": "https://images.unsplash.com/photo-1590779033100-9f60a05a013d?w=400&q=80",
    "description_si": "නුවරඑළිය එළවළු ප්‍රධාන වශයෙන් අඩංගු වේ.",
    "prices": [
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 300.0,
        "price_max": 350.0,
        "price_avg": 325.0,
        "price_retail_avg": 406.25,
        "prev_day_avg": 290,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "peliyagoda",
        "market_name_si": "පෑලියගොඩ (මැනිං වෙළඳපොල)",
        "market_name_en": "Peliyagoda",
        "price_min": 280.0,
        "price_max": 320.0,
        "price_avg": 300.0,
        "price_retail_avg": 375.0,
        "prev_day_avg": 265.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 260.0,
        "price_max": 280.0,
        "price_avg": 270.0,
        "price_retail_avg": 337.5,
        "prev_day_avg": 265.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "nuwaraeliya",
        "market_name_si": "නුවරඑළිය",
        "market_name_en": "Nuwara Eliya",
        "price_min": 300.0,
        "price_max": 320.0,
        "price_avg": 310.0,
        "price_retail_avg": 387.5,
        "prev_day_avg": 290.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 3"
      },
      {
        "market_id": "meegoda",
        "market_name_si": "මීගොඩ",
        "market_name_en": "Meegoda",
        "price_min": 320.0,
        "price_max": 350.0,
        "price_avg": 335.0,
        "price_retail_avg": 418.75,
        "prev_day_avg": 335.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 3"
      },
      {
        "market_id": "thambuttegama",
        "market_name_si": "තඹුත්තේගම",
        "market_name_en": "Thambuttegama",
        "price_min": 280.0,
        "price_max": 350.0,
        "price_avg": 315.0,
        "price_retail_avg": 393.75,
        "prev_day_avg": 285.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "bandarawela",
        "market_name_si": "බණ්ඩාරවෙල",
        "market_name_en": "Bandarawela",
        "price_min": 320.0,
        "price_max": 350.0,
        "price_avg": 335.0,
        "price_retail_avg": 418.75,
        "prev_day_avg": 290.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "veyangoda",
        "market_name_si": "වෑයන්ගොඩ",
        "market_name_en": "Veyangoda",
        "price_min": 330.0,
        "price_max": 350.0,
        "price_avg": 340.0,
        "price_retail_avg": 425.0,
        "prev_day_avg": 335.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 3"
      },
      {
        "market_id": "keppetipola",
        "market_name_si": "කැප්පෙටිපොළ",
        "market_name_en": "Keppetipola",
        "price_min": 230.0,
        "price_max": 300.0,
        "price_avg": 265.0,
        "price_retail_avg": 331.25,
        "prev_day_avg": 275.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      }
    ],
    "history": [
      {
        "date": "2026-10-26",
        "price": 190,
        "date_si": "ඔක්තෝබර් 26"
      },
      {
        "date": "2026-10-27",
        "price": 300,
        "date_si": "ඔක්තෝබර් 27"
      },
      {
        "date": "2026-10-28",
        "price": 225,
        "date_si": "ඔක්තෝබර් 28"
      },
      {
        "date": "2026-10-29",
        "price": 215,
        "date_si": "ඔක්තෝබර් 29"
      },
      {
        "date": "2026-10-30",
        "price": 155,
        "date_si": "ඔක්තෝබර් 30"
      },
      {
        "date": "2026-11-02",
        "price": 290,
        "date_si": "නොවැම්බර් 2"
      },
      {
        "date": "2026-11-04",
        "price": 325,
        "date_si": "නොවැම්බර් 4"
      }
    ]
  },
  {
    "id": "cabbage",
    "name_si": "ගෝවා",
    "name_en": "Cabbage",
    "name_ta": "முட்டைக்கோஸ்",
    "category": "upcountry",
    "unit": "1 kg",
    "image": "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=400&q=80",
    "description_si": "නුවරඑළිය සහ බණ්ඩාරවෙලින් මධ්‍යම වෙළඳපොල වෙත යවනු ලැබේ.",
    "prices": [
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 480.0,
        "price_max": 550.0,
        "price_avg": 515.0,
        "price_retail_avg": 643.75,
        "prev_day_avg": 525,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "peliyagoda",
        "market_name_si": "පෑලියගොඩ (මැනිං වෙළඳපොල)",
        "market_name_en": "Peliyagoda",
        "price_min": 500.0,
        "price_max": 550.0,
        "price_avg": 525.0,
        "price_retail_avg": 656.25,
        "prev_day_avg": 600.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 520.0,
        "price_max": 530.0,
        "price_avg": 525.0,
        "price_retail_avg": 656.25,
        "prev_day_avg": 540.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "nuwaraeliya",
        "market_name_si": "නුවරඑළිය",
        "market_name_en": "Nuwara Eliya",
        "price_min": 470.0,
        "price_max": 490.0,
        "price_avg": 480.0,
        "price_retail_avg": 600.0,
        "prev_day_avg": 450.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 3"
      },
      {
        "market_id": "meegoda",
        "market_name_si": "මීගොඩ",
        "market_name_en": "Meegoda",
        "price_min": 530.0,
        "price_max": 630.0,
        "price_avg": 580.0,
        "price_retail_avg": 725.0,
        "prev_day_avg": 385.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 3"
      },
      {
        "market_id": "thambuttegama",
        "market_name_si": "තඹුත්තේගම",
        "market_name_en": "Thambuttegama",
        "price_min": 560.0,
        "price_max": 600.0,
        "price_avg": 580.0,
        "price_retail_avg": 725.0,
        "prev_day_avg": 575.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "bandarawela",
        "market_name_si": "බණ්ඩාරවෙල",
        "market_name_en": "Bandarawela",
        "price_min": 500.0,
        "price_max": 560.0,
        "price_avg": 530.0,
        "price_retail_avg": 662.5,
        "prev_day_avg": 535.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "keppetipola",
        "market_name_si": "කැප්පෙටිපොළ",
        "market_name_en": "Keppetipola",
        "price_min": 500.0,
        "price_max": 600.0,
        "price_avg": 550.0,
        "price_retail_avg": 687.5,
        "prev_day_avg": 525.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      }
    ],
    "history": [
      {
        "date": "2026-10-26",
        "price": 390,
        "date_si": "ඔක්තෝබර් 26"
      },
      {
        "date": "2026-10-27",
        "price": 475,
        "date_si": "ඔක්තෝබර් 27"
      },
      {
        "date": "2026-10-28",
        "price": 500,
        "date_si": "ඔක්තෝබර් 28"
      },
      {
        "date": "2026-10-29",
        "price": 490,
        "date_si": "ඔක්තෝබර් 29"
      },
      {
        "date": "2026-10-30",
        "price": 495,
        "date_si": "ඔක්තෝබර් 30"
      },
      {
        "date": "2026-11-02",
        "price": 525,
        "date_si": "නොවැම්බර් 2"
      },
      {
        "date": "2026-11-04",
        "price": 515,
        "date_si": "නොවැම්බර් 4"
      }
    ]
  },
  {
    "id": "brinjal",
    "name_si": "වම්බටු",
    "name_en": "Brinjal / Eggplant",
    "name_ta": "கத்தரிக்காய்",
    "category": "lowcountry",
    "unit": "1 kg",
    "image": "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400&q=80",
    "description_si": "අනුරාධපුරය, කුරුණෑගල සහ මොණරාගල ප්‍රදේශවලින් නිෂ්පාදනය කෙරේ.",
    "prices": [
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 350.0,
        "price_max": 400.0,
        "price_avg": 375.0,
        "price_retail_avg": 468.75,
        "prev_day_avg": 400,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "peliyagoda",
        "market_name_si": "පෑලියගොඩ (මැනිං වෙළඳපොල)",
        "market_name_en": "Peliyagoda",
        "price_min": 450.0,
        "price_max": 550.0,
        "price_avg": 500.0,
        "price_retail_avg": 625.0,
        "prev_day_avg": 450.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 350.0,
        "price_max": 380.0,
        "price_avg": 365.0,
        "price_retail_avg": 456.25,
        "prev_day_avg": 335.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "meegoda",
        "market_name_si": "මීගොඩ",
        "market_name_en": "Meegoda",
        "price_min": 400.0,
        "price_max": 460.0,
        "price_avg": 430.0,
        "price_retail_avg": 537.5,
        "prev_day_avg": 405.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 3"
      },
      {
        "market_id": "thambuttegama",
        "market_name_si": "තඹුත්තේගම",
        "market_name_en": "Thambuttegama",
        "price_min": 380.0,
        "price_max": 430.0,
        "price_avg": 405.0,
        "price_retail_avg": 506.25,
        "prev_day_avg": 425.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "bandarawela",
        "market_name_si": "බණ්ඩාරවෙල",
        "market_name_en": "Bandarawela",
        "price_min": 380.0,
        "price_max": 420.0,
        "price_avg": 400.0,
        "price_retail_avg": 500.0,
        "prev_day_avg": 345.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "veyangoda",
        "market_name_si": "වෑයන්ගොඩ",
        "market_name_en": "Veyangoda",
        "price_min": 480.0,
        "price_max": 520.0,
        "price_avg": 500.0,
        "price_retail_avg": 625.0,
        "prev_day_avg": 405.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 3"
      },
      {
        "market_id": "keppetipola",
        "market_name_si": "කැප්පෙටිපොළ",
        "market_name_en": "Keppetipola",
        "price_min": 320.0,
        "price_max": 400.0,
        "price_avg": 360.0,
        "price_retail_avg": 450.0,
        "prev_day_avg": 360.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      }
    ],
    "history": [
      {
        "date": "2026-10-26",
        "price": 305,
        "date_si": "ඔක්තෝබර් 26"
      },
      {
        "date": "2026-10-27",
        "price": 355,
        "date_si": "ඔක්තෝබර් 27"
      },
      {
        "date": "2026-10-28",
        "price": 315,
        "date_si": "ඔක්තෝබර් 28"
      },
      {
        "date": "2026-10-29",
        "price": 305,
        "date_si": "ඔක්තෝබර් 29"
      },
      {
        "date": "2026-10-30",
        "price": 315,
        "date_si": "ඔක්තෝබර් 30"
      },
      {
        "date": "2026-11-02",
        "price": 400,
        "date_si": "නොවැම්බර් 2"
      },
      {
        "date": "2026-11-04",
        "price": 375,
        "date_si": "නොවැම්බර් 4"
      }
    ]
  },
  {
    "id": "ladies_finger",
    "name_si": "බණ්ඩක්කා",
    "name_en": "Ladies Fingers / Okra",
    "name_ta": "வெண்டி",
    "category": "lowcountry",
    "unit": "1 kg",
    "image": "https://images.unsplash.com/photo-1425543103986-22abb7d7e8d2?w=400&q=80",
    "description_si": "පහතරට වගා ප්‍රදේශවලින් ඉතා නැවුම්ව දිනපතා සැපයේ.",
    "prices": [
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 180.0,
        "price_max": 200.0,
        "price_avg": 190.0,
        "price_retail_avg": 237.5,
        "prev_day_avg": 155,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "peliyagoda",
        "market_name_si": "පෑලියගොඩ (මැනිං වෙළඳපොල)",
        "market_name_en": "Peliyagoda",
        "price_min": 130.0,
        "price_max": 200.0,
        "price_avg": 165.0,
        "price_retail_avg": 206.25,
        "prev_day_avg": 215.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 170.0,
        "price_max": 180.0,
        "price_avg": 175.0,
        "price_retail_avg": 218.75,
        "prev_day_avg": 175.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "meegoda",
        "market_name_si": "මීගොඩ",
        "market_name_en": "Meegoda",
        "price_min": 200.0,
        "price_max": 220.0,
        "price_avg": 210.0,
        "price_retail_avg": 262.5,
        "prev_day_avg": 210.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 3"
      },
      {
        "market_id": "thambuttegama",
        "market_name_si": "තඹුත්තේගම",
        "market_name_en": "Thambuttegama",
        "price_min": 90.0,
        "price_max": 130.0,
        "price_avg": 110.0,
        "price_retail_avg": 137.5,
        "prev_day_avg": 145.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "bandarawela",
        "market_name_si": "බණ්ඩාරවෙල",
        "market_name_en": "Bandarawela",
        "price_min": 200.0,
        "price_max": 220.0,
        "price_avg": 210.0,
        "price_retail_avg": 262.5,
        "prev_day_avg": 230.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "veyangoda",
        "market_name_si": "වෑයන්ගොඩ",
        "market_name_en": "Veyangoda",
        "price_min": 180.0,
        "price_max": 200.0,
        "price_avg": 190.0,
        "price_retail_avg": 237.5,
        "prev_day_avg": 210.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 3"
      }
    ],
    "history": [
      {
        "date": "2026-10-26",
        "price": 160,
        "date_si": "ඔක්තෝබර් 26"
      },
      {
        "date": "2026-10-27",
        "price": 155,
        "date_si": "ඔක්තෝබර් 27"
      },
      {
        "date": "2026-10-28",
        "price": 175,
        "date_si": "ඔක්තෝබර් 28"
      },
      {
        "date": "2026-10-29",
        "price": 140,
        "date_si": "ඔක්තෝබර් 29"
      },
      {
        "date": "2026-10-30",
        "price": 140,
        "date_si": "ඔක්තෝබර් 30"
      },
      {
        "date": "2026-11-02",
        "price": 155,
        "date_si": "නොවැම්බර් 2"
      },
      {
        "date": "2026-11-04",
        "price": 190,
        "date_si": "නොවැම්බර් 4"
      }
    ]
  },
  {
    "id": "tomato",
    "name_si": "තක්කාලි",
    "name_en": "Tomato",
    "name_ta": "தக்காளி",
    "category": "lowcountry",
    "unit": "1 kg",
    "image": "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&q=80",
    "description_si": "සූරියවැව, කප්පෙටිපොල සහ සූරියකන්ද ප්‍රදේශවලින් ලැබේ.",
    "prices": [
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 500.0,
        "price_max": 550.0,
        "price_avg": 525.0,
        "price_retail_avg": 656.25,
        "prev_day_avg": 450,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "peliyagoda",
        "market_name_si": "පෑලියගොඩ (මැනිං වෙළඳපොල)",
        "market_name_en": "Peliyagoda",
        "price_min": 550.0,
        "price_max": 600.0,
        "price_avg": 575.0,
        "price_retail_avg": 718.75,
        "prev_day_avg": 575.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 500.0,
        "price_max": 550.0,
        "price_avg": 525.0,
        "price_retail_avg": 656.25,
        "prev_day_avg": 475.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "nuwaraeliya",
        "market_name_si": "නුවරඑළිය",
        "market_name_en": "Nuwara Eliya",
        "price_min": 520.0,
        "price_max": 540.0,
        "price_avg": 530.0,
        "price_retail_avg": 662.5,
        "prev_day_avg": 535.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 3"
      },
      {
        "market_id": "meegoda",
        "market_name_si": "මීගොඩ",
        "market_name_en": "Meegoda",
        "price_min": 550.0,
        "price_max": 620.0,
        "price_avg": 585.0,
        "price_retail_avg": 731.25,
        "prev_day_avg": 575.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 3"
      },
      {
        "market_id": "thambuttegama",
        "market_name_si": "තඹුත්තේගම",
        "market_name_en": "Thambuttegama",
        "price_min": 500.0,
        "price_max": 550.0,
        "price_avg": 525.0,
        "price_retail_avg": 656.25,
        "prev_day_avg": 550.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "bandarawela",
        "market_name_si": "බණ්ඩාරවෙල",
        "market_name_en": "Bandarawela",
        "price_min": 500.0,
        "price_max": 550.0,
        "price_avg": 525.0,
        "price_retail_avg": 656.25,
        "prev_day_avg": 525.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "veyangoda",
        "market_name_si": "වෑයන්ගොඩ",
        "market_name_en": "Veyangoda",
        "price_min": 600.0,
        "price_max": 640.0,
        "price_avg": 620.0,
        "price_retail_avg": 775.0,
        "prev_day_avg": 575.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 3"
      },
      {
        "market_id": "keppetipola",
        "market_name_si": "කැප්පෙටිපොළ",
        "market_name_en": "Keppetipola",
        "price_min": 550.0,
        "price_max": 600.0,
        "price_avg": 575.0,
        "price_retail_avg": 718.75,
        "prev_day_avg": 525.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      }
    ],
    "history": [
      {
        "date": "2026-10-26",
        "price": 525,
        "date_si": "ඔක්තෝබර් 26"
      },
      {
        "date": "2026-10-27",
        "price": 485,
        "date_si": "ඔක්තෝබර් 27"
      },
      {
        "date": "2026-10-28",
        "price": 475,
        "date_si": "ඔක්තෝබර් 28"
      },
      {
        "date": "2026-10-29",
        "price": 525,
        "date_si": "ඔක්තෝබර් 29"
      },
      {
        "date": "2026-10-30",
        "price": 490,
        "date_si": "ඔක්තෝබර් 30"
      },
      {
        "date": "2026-11-02",
        "price": 450,
        "date_si": "නොවැම්බර් 2"
      },
      {
        "date": "2026-11-04",
        "price": 525,
        "date_si": "නොවැම්බර් 4"
      }
    ]
  },
  {
    "id": "potato_local",
    "name_si": "දේශීය අර්තාපල් (අල)",
    "name_en": "Local Potato",
    "name_ta": "உள்ளூர் உருளைக்கிழங்கு",
    "category": "roots_onions",
    "unit": "1 kg",
    "image": "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&q=80",
    "description_si": "නුවරඑළිය සහ වැලිමඩ අර්තාපල් අස්වැන්න.",
    "prices": [
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 230.0,
        "price_max": 250.0,
        "price_avg": 240.0,
        "price_retail_avg": 300.0,
        "prev_day_avg": 260,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "peliyagoda",
        "market_name_si": "පෑලියගොඩ (මැනිං වෙළඳපොල)",
        "market_name_en": "Peliyagoda",
        "price_min": 270.0,
        "price_max": 320.0,
        "price_avg": 295.0,
        "price_retail_avg": 368.75,
        "prev_day_avg": 295.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 280.0,
        "price_max": 290.0,
        "price_avg": 285.0,
        "price_retail_avg": 356.25,
        "prev_day_avg": 290.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "nuwaraeliya",
        "market_name_si": "නුවරඑළිය",
        "market_name_en": "Nuwara Eliya",
        "price_min": 250.0,
        "price_max": 260.0,
        "price_avg": 255.0,
        "price_retail_avg": 318.75,
        "prev_day_avg": 255.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 3"
      },
      {
        "market_id": "meegoda",
        "market_name_si": "මීගොඩ",
        "market_name_en": "Meegoda",
        "price_min": 280.0,
        "price_max": 300.0,
        "price_avg": 290.0,
        "price_retail_avg": 362.5,
        "prev_day_avg": 290.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 3"
      },
      {
        "market_id": "bandarawela",
        "market_name_si": "බණ්ඩාරවෙල",
        "market_name_en": "Bandarawela",
        "price_min": 230.0,
        "price_max": 245.0,
        "price_avg": 237.5,
        "price_retail_avg": 296.88,
        "prev_day_avg": 245.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "veyangoda",
        "market_name_si": "වෑයන්ගොඩ",
        "market_name_en": "Veyangoda",
        "price_min": 290.0,
        "price_max": 300.0,
        "price_avg": 295.0,
        "price_retail_avg": 368.75,
        "prev_day_avg": 305.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 3"
      },
      {
        "market_id": "keppetipola",
        "market_name_si": "කැප්පෙටිපොළ",
        "market_name_en": "Keppetipola",
        "price_min": 180.0,
        "price_max": 220.0,
        "price_avg": 200.0,
        "price_retail_avg": 250.0,
        "prev_day_avg": 225.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      }
    ],
    "history": [
      {
        "date": "2026-10-26",
        "price": 210,
        "date_si": "ඔක්තෝබර් 26"
      },
      {
        "date": "2026-10-27",
        "price": 235,
        "date_si": "ඔක්තෝබර් 27"
      },
      {
        "date": "2026-10-28",
        "price": 235,
        "date_si": "ඔක්තෝබර් 28"
      },
      {
        "date": "2026-10-29",
        "price": 245,
        "date_si": "ඔක්තෝබර් 29"
      },
      {
        "date": "2026-10-30",
        "price": 240,
        "date_si": "ඔක්තෝබර් 30"
      },
      {
        "date": "2026-11-02",
        "price": 260,
        "date_si": "නොවැම්බර් 2"
      },
      {
        "date": "2026-11-04",
        "price": 240,
        "date_si": "නොවැම්බර් 4"
      }
    ]
  },
  {
    "id": "big_onion",
    "name_si": "ලොකු ළූණු",
    "name_en": "Big Onion (Imported/Local)",
    "name_ta": "பெரிய வெங்காயம்",
    "category": "roots_onions",
    "unit": "1 kg",
    "image": "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400&q=80",
    "description_si": "දඹුල්ල සහ ඉන්දියාවෙන්/පාකිස්තානයෙන් ආනයනික ළූණු.",
    "prices": [
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 280.0,
        "price_max": 320.0,
        "price_avg": 300.0,
        "price_retail_avg": 375.0,
        "prev_day_avg": 290,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "peliyagoda",
        "market_name_si": "පෑලියගොඩ (මැනිං වෙළඳපොල)",
        "market_name_en": "Peliyagoda",
        "price_min": 280.0,
        "price_max": 300.0,
        "price_avg": 290.0,
        "price_retail_avg": 362.5,
        "prev_day_avg": 305.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 320.0,
        "price_max": 330.0,
        "price_avg": 325.0,
        "price_retail_avg": 406.25,
        "prev_day_avg": 325.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "meegoda",
        "market_name_si": "මීගොඩ",
        "market_name_en": "Meegoda",
        "price_min": 315.0,
        "price_max": 330.0,
        "price_avg": 322.5,
        "price_retail_avg": 403.12,
        "prev_day_avg": 320.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 3"
      },
      {
        "market_id": "thambuttegama",
        "market_name_si": "තඹුත්තේගම",
        "market_name_en": "Thambuttegama",
        "price_min": 270.0,
        "price_max": 290.0,
        "price_avg": 280.0,
        "price_retail_avg": 350.0,
        "prev_day_avg": 280.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "bandarawela",
        "market_name_si": "බණ්ඩාරවෙල",
        "market_name_en": "Bandarawela",
        "price_min": 315.0,
        "price_max": 320.0,
        "price_avg": 317.5,
        "price_retail_avg": 396.88,
        "prev_day_avg": 312.5,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "veyangoda",
        "market_name_si": "වෑයන්ගොඩ",
        "market_name_en": "Veyangoda",
        "price_min": 315.0,
        "price_max": 320.0,
        "price_avg": 317.5,
        "price_retail_avg": 396.88,
        "prev_day_avg": 322.5,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 3"
      },
      {
        "market_id": "keppetipola",
        "market_name_si": "කැප්පෙටිපොළ",
        "market_name_en": "Keppetipola",
        "price_min": 250.0,
        "price_max": 330.0,
        "price_avg": 290.0,
        "price_retail_avg": 362.5,
        "prev_day_avg": 325.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      }
    ],
    "history": [
      {
        "date": "2026-10-26",
        "price": 290,
        "date_si": "ඔක්තෝබර් 26"
      },
      {
        "date": "2026-10-27",
        "price": 265,
        "date_si": "ඔක්තෝබර් 27"
      },
      {
        "date": "2026-10-28",
        "price": 265,
        "date_si": "ඔක්තෝබර් 28"
      },
      {
        "date": "2026-10-29",
        "price": 335,
        "date_si": "ඔක්තෝබර් 29"
      },
      {
        "date": "2026-10-30",
        "price": 350,
        "date_si": "ඔක්තෝබර් 30"
      },
      {
        "date": "2026-11-02",
        "price": 290,
        "date_si": "නොවැම්බර් 2"
      },
      {
        "date": "2026-11-04",
        "price": 300,
        "date_si": "නොවැම්බර් 4"
      }
    ]
  },
  {
    "id": "green_chilli",
    "name_si": "අමු මිරිස්",
    "name_en": "Green Chilli",
    "name_ta": "பச்சை மிளகாய்",
    "category": "chillies_spices",
    "unit": "1 kg",
    "image": "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?w=400&q=80",
    "description_si": "පුත්තලම, තඹුත්තේගම සහ යාපනයෙන් පැමිණෙන උසස් මිරිස්.",
    "prices": [
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 280.0,
        "price_max": 350.0,
        "price_avg": 315.0,
        "price_retail_avg": 393.75,
        "prev_day_avg": 305,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "peliyagoda",
        "market_name_si": "පෑලියගොඩ (මැනිං වෙළඳපොල)",
        "market_name_en": "Peliyagoda",
        "price_min": 250.0,
        "price_max": 300.0,
        "price_avg": 275.0,
        "price_retail_avg": 343.75,
        "prev_day_avg": 275.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 250.0,
        "price_max": 350.0,
        "price_avg": 300.0,
        "price_retail_avg": 375.0,
        "prev_day_avg": 335.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "meegoda",
        "market_name_si": "මීගොඩ",
        "market_name_en": "Meegoda",
        "price_min": 380.0,
        "price_max": 420.0,
        "price_avg": 400.0,
        "price_retail_avg": 500.0,
        "prev_day_avg": 400.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 3"
      },
      {
        "market_id": "thambuttegama",
        "market_name_si": "තඹුත්තේගම",
        "market_name_en": "Thambuttegama",
        "price_min": 280.0,
        "price_max": 320.0,
        "price_avg": 300.0,
        "price_retail_avg": 375.0,
        "prev_day_avg": 315.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "bandarawela",
        "market_name_si": "බණ්ඩාරවෙල",
        "market_name_en": "Bandarawela",
        "price_min": 380.0,
        "price_max": 400.0,
        "price_avg": 390.0,
        "price_retail_avg": 487.5,
        "prev_day_avg": 390.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "veyangoda",
        "market_name_si": "වෑයන්ගොඩ",
        "market_name_en": "Veyangoda",
        "price_min": 380.0,
        "price_max": 400.0,
        "price_avg": 390.0,
        "price_retail_avg": 487.5,
        "prev_day_avg": 400.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 3"
      },
      {
        "market_id": "keppetipola",
        "market_name_si": "කැප්පෙටිපොළ",
        "market_name_en": "Keppetipola",
        "price_min": 350.0,
        "price_max": 450.0,
        "price_avg": 400.0,
        "price_retail_avg": 500.0,
        "prev_day_avg": 375.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      }
    ],
    "history": [
      {
        "date": "2026-10-26",
        "price": 325,
        "date_si": "ඔක්තෝබර් 26"
      },
      {
        "date": "2026-10-27",
        "price": 550,
        "date_si": "ඔක්තෝබර් 27"
      },
      {
        "date": "2026-10-28",
        "price": 550,
        "date_si": "ඔක්තෝබර් 28"
      },
      {
        "date": "2026-10-29",
        "price": 200,
        "date_si": "ඔක්තෝබර් 29"
      },
      {
        "date": "2026-10-30",
        "price": 175,
        "date_si": "ඔක්තෝබර් 30"
      },
      {
        "date": "2026-11-02",
        "price": 305,
        "date_si": "නොවැම්බර් 2"
      },
      {
        "date": "2026-11-04",
        "price": 315,
        "date_si": "නොවැම්බර් 4"
      }
    ]
  },
  {
    "id": "lime",
    "name_si": "දෙහි",
    "name_en": "Lime",
    "name_ta": "எலுமிச்சை",
    "category": "chillies_spices",
    "unit": "1 kg",
    "image": "https://images.unsplash.com/photo-1534531173927-aeb928d54385?w=400&q=80",
    "description_si": "මොණරාගල, බිබිල සහ හම්බන්තොටින් සැපයේ.",
    "prices": [
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 1000.0,
        "price_max": 1100.0,
        "price_avg": 1050.0,
        "price_retail_avg": 1312.5,
        "prev_day_avg": 1050,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "peliyagoda",
        "market_name_si": "පෑලියගොඩ (මැනිං වෙළඳපොල)",
        "market_name_en": "Peliyagoda",
        "price_min": 1000.0,
        "price_max": 1100.0,
        "price_avg": 1050.0,
        "price_retail_avg": 1312.5,
        "prev_day_avg": 1050.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 1000.0,
        "price_max": 1200.0,
        "price_avg": 1100.0,
        "price_retail_avg": 1375.0,
        "prev_day_avg": 950.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "meegoda",
        "market_name_si": "මීගොඩ",
        "market_name_en": "Meegoda",
        "price_min": 1100.0,
        "price_max": 1450.0,
        "price_avg": 1275.0,
        "price_retail_avg": 1593.75,
        "prev_day_avg": 1300.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 3"
      },
      {
        "market_id": "thambuttegama",
        "market_name_si": "තඹුත්තේගම",
        "market_name_en": "Thambuttegama",
        "price_min": 1100.0,
        "price_max": 1200.0,
        "price_avg": 1150.0,
        "price_retail_avg": 1437.5,
        "prev_day_avg": 1150.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "bandarawela",
        "market_name_si": "බණ්ඩාරවෙල",
        "market_name_en": "Bandarawela",
        "price_min": 1100.0,
        "price_max": 1200.0,
        "price_avg": 1150.0,
        "price_retail_avg": 1437.5,
        "prev_day_avg": 1250.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 4"
      },
      {
        "market_id": "veyangoda",
        "market_name_si": "වෑයන්ගොඩ",
        "market_name_en": "Veyangoda",
        "price_min": 1200.0,
        "price_max": 1300.0,
        "price_avg": 1250.0,
        "price_retail_avg": 1562.5,
        "prev_day_avg": 1250.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "නොවැම්බර් 3"
      }
    ],
    "history": [
      {
        "date": "2026-10-26",
        "price": 1200,
        "date_si": "ඔක්තෝබර් 26"
      },
      {
        "date": "2026-10-27",
        "price": 1450,
        "date_si": "ඔක්තෝබර් 27"
      },
      {
        "date": "2026-10-28",
        "price": 1100,
        "date_si": "ඔක්තෝබර් 28"
      },
      {
        "date": "2026-10-29",
        "price": 1150,
        "date_si": "ඔක්තෝබර් 29"
      },
      {
        "date": "2026-10-30",
        "price": 1050,
        "date_si": "ඔක්තෝබර් 30"
      },
      {
        "date": "2026-11-02",
        "price": 1050,
        "date_si": "නොවැම්බර් 2"
      },
      {
        "date": "2026-11-04",
        "price": 1050,
        "date_si": "නොවැම්බර් 4"
      }
    ]
  },
  {
    "id": "gotukola",
    "name_si": "ගොටුකොළ",
    "name_en": "Gotukola",
    "name_ta": "வல்லாரை",
    "category": "leafy_greens",
    "unit": "1 මිටිය (bundle)",
    "image": "/images/gotukola.png",
    "description_si": "ගම්පහ සහ කළුතර ප්‍රදේශවල නැවුම් පළා.",
    "prices": [
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 25.0,
        "price_max": 30.0,
        "price_avg": 27.5,
        "price_retail_avg": 34.38,
        "prev_day_avg": 28,
        "unit": "මිටිය",
        "source": "official",
        "source_name": "Dambulla DEC",
        "reported_at": "නොවැම්බර් 4"
      }
    ],
    "history": [
      {
        "date": "2026-10-23",
        "price": 28,
        "date_si": "ඔක්තෝබර් 23"
      },
      {
        "date": "2026-10-24",
        "price": 28,
        "date_si": "ඔක්තෝබර් 24"
      },
      {
        "date": "2026-10-26",
        "price": 28,
        "date_si": "ඔක්තෝබර් 26"
      },
      {
        "date": "2026-10-29",
        "price": 28,
        "date_si": "ඔක්තෝබර් 29"
      },
      {
        "date": "2026-10-30",
        "price": 28,
        "date_si": "ඔක්තෝබර් 30"
      },
      {
        "date": "2026-11-02",
        "price": 28,
        "date_si": "නොවැම්බර් 2"
      },
      {
        "date": "2026-11-04",
        "price": 28,
        "date_si": "නොවැම්බර් 4"
      }
    ]
  }
];

export const INITIAL_USER_REPORTS: UserReport[] = [
  {
    id: 'rep-1',
    vegetable_id: 'tomato',
    vegetable_name_si: 'තක්කාලි',
    market_id: 'meegoda',
    market_name_si: 'මීගොඩ ආර්ථික මධ්‍යස්ථානය',
    price: 310,
    unit: '1 kg',
    reporter_type: 'shopper',
    reporter_name: 'සුනිල් ප්‍රනාන්දු',
    timestamp: 'මිනිත්තු 18 කට පෙර',
    verified: true,
    upvotes: 14
  },
  {
    id: 'rep-2',
    vegetable_id: 'carrot',
    vegetable_name_si: 'කැරට්',
    market_id: 'peliyagoda',
    market_name_si: 'පෑලියගොඩ මැනිං වෙළඳපොල',
    price: 275,
    unit: '1 kg',
    reporter_type: 'vendor',
    reporter_name: 'සරත් වෙළඳසැල (පිටකොටුව)',
    timestamp: 'මිනිත්තු 42 කට පෙර',
    verified: true,
    upvotes: 29
  },
  {
    id: 'rep-3',
    vegetable_id: 'green_chilli',
    vegetable_name_si: 'අමු මිරිස්',
    market_id: 'dambulla',
    market_name_si: 'දඹුල්ල ආර්ථික මධ්‍යස්ථානය',
    price: 510,
    unit: '1 kg',
    reporter_type: 'farmer',
    reporter_name: 'කරුණාරත්න (ගොවි)',
    timestamp: 'පැයකට පෙර',
    verified: true,
    upvotes: 8
  },
  {
    id: 'rep-4',
    vegetable_id: 'beans',
    vegetable_name_si: 'බෝංචි',
    market_id: 'kandy',
    market_name_si: 'මහනුවර මධ්‍යම වෙළඳපොල',
    price: 330,
    unit: '1 kg',
    reporter_type: 'shopper',
    reporter_name: 'නිමාලි පෙරේරා',
    timestamp: 'පැය 2 කට පෙර',
    verified: true,
    upvotes: 5
  }
];

export const OFFICIAL_SOURCES = [
  {
    name_si: 'දඹුල්ල විශේෂිත ආර්ථික මධ්‍යස්ථානය',
    name_en: 'Dambulla Dedicated Economic Centre (Dambulla DEC)',
    description_si: 'දඹුල්ල ආර්ථික මධ්‍යස්ථානයේ නිල දෛනික තොග මිල (අවම - උපරිම) සහ මිල ඉතිහාසය.',
    update_frequency: 'දිනපතා',
    website: 'https://dambulladec.com'
  },
  {
    name_si: 'HARTI - හෙක්ටර් කොබ්බෑකඩුව කෘෂිකාර්මික පර්යේෂණ හා පුහුණු කිරීමේ ආයතනය (GoviSaviya හරහා)',
    name_en: 'HARTI daily wholesale prices, via GoviSaviya',
    description_si: 'පෑලියගොඩ, මහනුවර, නුවරඑළිය, මීගොඩ, තඹුත්තේගම, බණ්ඩාරවෙල, වෑයන්ගොඩ ආදී ආර්ථික මධ්‍යස්ථානවල දෛනික තොග මිල. දත්ත GoviSaviya (govisaviya.lk) මගින් සපයයි.',
    update_frequency: 'දිනපතා',
    website: 'https://govisaviya.lk/daily-vegetable-prices'
  }
];
