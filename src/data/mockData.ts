import { Market, Vegetable, UserReport, Category } from '../types';

export const MARKETS: Market[] = [
  {
    id: 'pettah',
    name_si: 'පිටකොටුව (තොග හා සില്ലර)',
    name_en: 'Pettah Central Market',
    name_ta: 'பிட்டகோட்டை சந்தை',
    region: 'Colombo',
    region_si: 'කොළඹ',
    isMajorHub: true,
    latitude: 6.936,
    longitude: 79.853
  },
  {
    id: 'dambulla',
    name_si: 'දඹුල්ල ආර්ථික මධ්‍යස්ථානය',
    name_en: 'Dambulla Economic Centre',
    name_ta: 'தம்புள்ள பொருளாதார மையம்',
    region: 'Matale',
    region_si: 'මාතලේ',
    isMajorHub: true,
    latitude: 7.874,
    longitude: 80.651
  },
  {
    id: 'narahenpita',
    name_si: 'නාරාහේන්පිට ආර්ථික මධ්‍යස්ථානය',
    name_en: 'Narahenpita Economic Centre',
    name_ta: 'நாரஹேன்பிட்டி பொருளாதார மையம்',
    region: 'Colombo',
    region_si: 'කොළඹ',
    isMajorHub: true,
    latitude: 6.891,
    longitude: 79.878
  },
  {
    id: 'kandy',
    name_si: 'මහනුවර මධ්‍යම වෙළඳපොල',
    name_en: 'Kandy Central Market',
    name_ta: 'கண்டி மத்திய சந்தை',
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
    id: 'thambuttegama',
    name_si: 'තඹුත්තේගම ආර්ථික මධ්‍යස්ථානය',
    name_en: 'Thambuttegama Economic Centre',
    name_ta: 'தம்பாத்தேகம பொருளாதார மையம்',
    region: 'Anuradhapura',
    region_si: 'අනුරාධපුරය',
    isMajorHub: false,
    latitude: 8.152,
    longitude: 80.298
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
        "price_min": 240.0,
        "price_max": 250.0,
        "price_avg": 245.0,
        "price_retail_avg": 306.25,
        "prev_day_avg": 235,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "reported_at": "ඔක්තෝබර් 21"
      }
    ],
    "history": [
      {
        "date": "2026-10-15",
        "price": 250,
        "date_si": "ඔක්තෝබර් 15"
      },
      {
        "date": "2026-10-16",
        "price": 225,
        "date_si": "ඔක්තෝබර් 16"
      },
      {
        "date": "2026-10-17",
        "price": 210,
        "date_si": "ඔක්තෝබර් 17"
      },
      {
        "date": "2026-10-18",
        "price": 230,
        "date_si": "ඔක්තෝබර් 18"
      },
      {
        "date": "2026-10-19",
        "price": 210,
        "date_si": "ඔක්තෝබර් 19"
      },
      {
        "date": "2026-10-20",
        "price": 235,
        "date_si": "ඔක්තෝබර් 20"
      },
      {
        "date": "2026-10-21",
        "price": 245,
        "date_si": "ඔක්තෝබර් 21"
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
        "price_min": 350.0,
        "price_max": 420.0,
        "price_avg": 385.0,
        "price_retail_avg": 481.25,
        "prev_day_avg": 375,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "reported_at": "ඔක්තෝබර් 21"
      }
    ],
    "history": [
      {
        "date": "2026-10-15",
        "price": 325,
        "date_si": "ඔක්තෝබර් 15"
      },
      {
        "date": "2026-10-16",
        "price": 335,
        "date_si": "ඔක්තෝබර් 16"
      },
      {
        "date": "2026-10-17",
        "price": 365,
        "date_si": "ඔක්තෝබර් 17"
      },
      {
        "date": "2026-10-18",
        "price": 285,
        "date_si": "ඔක්තෝබර් 18"
      },
      {
        "date": "2026-10-19",
        "price": 400,
        "date_si": "ඔක්තෝබර් 19"
      },
      {
        "date": "2026-10-20",
        "price": 375,
        "date_si": "ඔක්තෝබර් 20"
      },
      {
        "date": "2026-10-21",
        "price": 385,
        "date_si": "ඔක්තෝබර් 21"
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
        "price_min": 130.0,
        "price_max": 150.0,
        "price_avg": 140.0,
        "price_retail_avg": 175.0,
        "prev_day_avg": 125,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "reported_at": "ඔක්තෝබර් 21"
      }
    ],
    "history": [
      {
        "date": "2026-10-15",
        "price": 95,
        "date_si": "ඔක්තෝබර් 15"
      },
      {
        "date": "2026-10-16",
        "price": 65,
        "date_si": "ඔක්තෝබර් 16"
      },
      {
        "date": "2026-10-17",
        "price": 110,
        "date_si": "ඔක්තෝබර් 17"
      },
      {
        "date": "2026-10-18",
        "price": 125,
        "date_si": "ඔක්තෝබර් 18"
      },
      {
        "date": "2026-10-19",
        "price": 110,
        "date_si": "ඔක්තෝබර් 19"
      },
      {
        "date": "2026-10-20",
        "price": 125,
        "date_si": "ඔක්තෝබර් 20"
      },
      {
        "date": "2026-10-21",
        "price": 140,
        "date_si": "ඔක්තෝබර් 21"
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
        "price_min": 280.0,
        "price_max": 300.0,
        "price_avg": 290.0,
        "price_retail_avg": 362.5,
        "prev_day_avg": 360,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "reported_at": "ඔක්තෝබර් 21"
      }
    ],
    "history": [
      {
        "date": "2026-10-15",
        "price": 255,
        "date_si": "ඔක්තෝබර් 15"
      },
      {
        "date": "2026-10-16",
        "price": 310,
        "date_si": "ඔක්තෝබර් 16"
      },
      {
        "date": "2026-10-17",
        "price": 325,
        "date_si": "ඔක්තෝබර් 17"
      },
      {
        "date": "2026-10-18",
        "price": 340,
        "date_si": "ඔක්තෝබර් 18"
      },
      {
        "date": "2026-10-19",
        "price": 355,
        "date_si": "ඔක්තෝබර් 19"
      },
      {
        "date": "2026-10-20",
        "price": 360,
        "date_si": "ඔක්තෝබර් 20"
      },
      {
        "date": "2026-10-21",
        "price": 290,
        "date_si": "ඔක්තෝබර් 21"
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
        "price_min": 220.0,
        "price_max": 350.0,
        "price_avg": 285.0,
        "price_retail_avg": 356.25,
        "prev_day_avg": 285,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "reported_at": "ඔක්තෝබර් 21"
      }
    ],
    "history": [
      {
        "date": "2026-10-15",
        "price": 275,
        "date_si": "ඔක්තෝබර් 15"
      },
      {
        "date": "2026-10-16",
        "price": 285,
        "date_si": "ඔක්තෝබර් 16"
      },
      {
        "date": "2026-10-17",
        "price": 335,
        "date_si": "ඔක්තෝබර් 17"
      },
      {
        "date": "2026-10-18",
        "price": 315,
        "date_si": "ඔක්තෝබර් 18"
      },
      {
        "date": "2026-10-19",
        "price": 300,
        "date_si": "ඔක්තෝබර් 19"
      },
      {
        "date": "2026-10-20",
        "price": 285,
        "date_si": "ඔක්තෝබර් 20"
      },
      {
        "date": "2026-10-21",
        "price": 285,
        "date_si": "ඔක්තෝබර් 21"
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
        "price_min": 100.0,
        "price_max": 130.0,
        "price_avg": 115.0,
        "price_retail_avg": 143.75,
        "prev_day_avg": 145,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "reported_at": "ඔක්තෝබර් 21"
      }
    ],
    "history": [
      {
        "date": "2026-10-15",
        "price": 115,
        "date_si": "ඔක්තෝබර් 15"
      },
      {
        "date": "2026-10-16",
        "price": 115,
        "date_si": "ඔක්තෝබර් 16"
      },
      {
        "date": "2026-10-17",
        "price": 115,
        "date_si": "ඔක්තෝබර් 17"
      },
      {
        "date": "2026-10-18",
        "price": 210,
        "date_si": "ඔක්තෝබර් 18"
      },
      {
        "date": "2026-10-19",
        "price": 120,
        "date_si": "ඔක්තෝබර් 19"
      },
      {
        "date": "2026-10-20",
        "price": 145,
        "date_si": "ඔක්තෝබර් 20"
      },
      {
        "date": "2026-10-21",
        "price": 115,
        "date_si": "ඔක්තෝබර් 21"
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
        "price_min": 480.0,
        "price_max": 550.0,
        "price_avg": 515.0,
        "price_retail_avg": 643.75,
        "prev_day_avg": 490,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "reported_at": "ඔක්තෝබර් 21"
      }
    ],
    "history": [
      {
        "date": "2026-10-15",
        "price": 435,
        "date_si": "ඔක්තෝබර් 15"
      },
      {
        "date": "2026-10-16",
        "price": 375,
        "date_si": "ඔක්තෝබර් 16"
      },
      {
        "date": "2026-10-17",
        "price": 525,
        "date_si": "ඔක්තෝබර් 17"
      },
      {
        "date": "2026-10-18",
        "price": 475,
        "date_si": "ඔක්තෝබර් 18"
      },
      {
        "date": "2026-10-19",
        "price": 525,
        "date_si": "ඔක්තෝබර් 19"
      },
      {
        "date": "2026-10-20",
        "price": 490,
        "date_si": "ඔක්තෝබර් 20"
      },
      {
        "date": "2026-10-21",
        "price": 515,
        "date_si": "ඔක්තෝබර් 21"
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
        "price_min": 200.0,
        "price_max": 210.0,
        "price_avg": 205.0,
        "price_retail_avg": 256.25,
        "prev_day_avg": 225,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "reported_at": "ඔක්තෝබර් 21"
      }
    ],
    "history": [
      {
        "date": "2026-10-15",
        "price": 215,
        "date_si": "ඔක්තෝබර් 15"
      },
      {
        "date": "2026-10-16",
        "price": 205,
        "date_si": "ඔක්තෝබර් 16"
      },
      {
        "date": "2026-10-17",
        "price": 175,
        "date_si": "ඔක්තෝබර් 17"
      },
      {
        "date": "2026-10-18",
        "price": 182,
        "date_si": "ඔක්තෝබර් 18"
      },
      {
        "date": "2026-10-19",
        "price": 245,
        "date_si": "ඔක්තෝබර් 19"
      },
      {
        "date": "2026-10-20",
        "price": 225,
        "date_si": "ඔක්තෝබර් 20"
      },
      {
        "date": "2026-10-21",
        "price": 205,
        "date_si": "ඔක්තෝබර් 21"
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
        "price_min": 380.0,
        "price_max": 400.0,
        "price_avg": 390.0,
        "price_retail_avg": 487.5,
        "prev_day_avg": 245,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "reported_at": "ඔක්තෝබර් 21"
      }
    ],
    "history": [
      {
        "date": "2026-10-15",
        "price": 250,
        "date_si": "ඔක්තෝබර් 15"
      },
      {
        "date": "2026-10-16",
        "price": 255,
        "date_si": "ඔක්තෝබර් 16"
      },
      {
        "date": "2026-10-17",
        "price": 238,
        "date_si": "ඔක්තෝබර් 17"
      },
      {
        "date": "2026-10-18",
        "price": 238,
        "date_si": "ඔක්තෝබර් 18"
      },
      {
        "date": "2026-10-19",
        "price": 245,
        "date_si": "ඔක්තෝබර් 19"
      },
      {
        "date": "2026-10-20",
        "price": 245,
        "date_si": "ඔක්තෝබර් 20"
      },
      {
        "date": "2026-10-21",
        "price": 390,
        "date_si": "ඔක්තෝබර් 21"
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
        "price_min": 180.0,
        "price_max": 200.0,
        "price_avg": 190.0,
        "price_retail_avg": 237.5,
        "prev_day_avg": 200,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "reported_at": "ඔක්තෝබර් 21"
      }
    ],
    "history": [
      {
        "date": "2026-10-15",
        "price": 260,
        "date_si": "ඔක්තෝබර් 15"
      },
      {
        "date": "2026-10-16",
        "price": 275,
        "date_si": "ඔක්තෝබර් 16"
      },
      {
        "date": "2026-10-17",
        "price": 285,
        "date_si": "ඔක්තෝබර් 17"
      },
      {
        "date": "2026-10-18",
        "price": 275,
        "date_si": "ඔක්තෝබර් 18"
      },
      {
        "date": "2026-10-19",
        "price": 225,
        "date_si": "ඔක්තෝබර් 19"
      },
      {
        "date": "2026-10-20",
        "price": 200,
        "date_si": "ඔක්තෝබර් 20"
      },
      {
        "date": "2026-10-21",
        "price": 190,
        "date_si": "ඔක්තෝබර් 21"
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
        "price_max": 1500.0,
        "price_avg": 1250.0,
        "price_retail_avg": 1562.5,
        "prev_day_avg": 1300,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "reported_at": "ඔක්තෝබර් 21"
      }
    ],
    "history": [
      {
        "date": "2026-10-15",
        "price": 1350,
        "date_si": "ඔක්තෝබර් 15"
      },
      {
        "date": "2026-10-16",
        "price": 1225,
        "date_si": "ඔක්තෝබර් 16"
      },
      {
        "date": "2026-10-17",
        "price": 1050,
        "date_si": "ඔක්තෝබර් 17"
      },
      {
        "date": "2026-10-18",
        "price": 1300,
        "date_si": "ඔක්තෝබර් 18"
      },
      {
        "date": "2026-10-19",
        "price": 1250,
        "date_si": "ඔක්තෝබර් 19"
      },
      {
        "date": "2026-10-20",
        "price": 1300,
        "date_si": "ඔක්තෝබර් 20"
      },
      {
        "date": "2026-10-21",
        "price": 1250,
        "date_si": "ඔක්තෝබර් 21"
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
        "price_min": 20.0,
        "price_max": 25.0,
        "price_avg": 22.5,
        "price_retail_avg": 28.12,
        "prev_day_avg": 28,
        "unit": "මිටිය",
        "source": "official",
        "source_name": "Dambulla DEC",
        "reported_at": "ඔක්තෝබර් 21"
      }
    ],
    "history": [
      {
        "date": "2026-10-15",
        "price": 28,
        "date_si": "ඔක්තෝබර් 15"
      },
      {
        "date": "2026-10-16",
        "price": 28,
        "date_si": "ඔක්තෝබර් 16"
      },
      {
        "date": "2026-10-17",
        "price": 28,
        "date_si": "ඔක්තෝබර් 17"
      },
      {
        "date": "2026-10-18",
        "price": 28,
        "date_si": "ඔක්තෝබර් 18"
      },
      {
        "date": "2026-10-19",
        "price": 28,
        "date_si": "ඔක්තෝබර් 19"
      },
      {
        "date": "2026-10-20",
        "price": 28,
        "date_si": "ඔක්තෝබර් 20"
      },
      {
        "date": "2026-10-21",
        "price": 22,
        "date_si": "ඔක්තෝබර් 21"
      }
    ]
  }
];

export const INITIAL_USER_REPORTS: UserReport[] = [
  {
    id: 'rep-1',
    vegetable_id: 'tomato',
    vegetable_name_si: 'තක්කාලි',
    market_id: 'narahenpita',
    market_name_si: 'නාරාහේන්පිට ආර්ථික මධ්‍යස්ථානය',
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
    market_id: 'pettah',
    market_name_si: 'පිටකොටුව මැද වීදිය',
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
    name_si: 'HARTI - හෙක්ටර් කොබ්බෑකඩුව කෘෂිකාර්මික පර්යේෂණ හා පුහුණු කිරීමේ ආයතනය',
    name_en: 'Hector Kobbekaduwa Agrarian Research and Training Institute (HARTI)',
    description_si: 'පිටකොටුව, දඹුල්ල, මහනුවර, නාරාහේන්පිට ආදී ප්‍රධාන වෙළඳපොලවල දෛනික තොග හා සില്ലර මිල නිකුත් කරයි.',
    update_frequency: 'දිනපතා පෙ.ව. 10:00 - 11:30',
    website: 'http://www.harti.gov.lk'
  },
  {
    name_si: 'කෘෂිකර්ම දෙපාර්තමේන්තුව - SHEP InfoHub',
    name_en: 'Department of Agriculture (DOA SHEP InfoHub)',
    description_si: 'එළවළු සහ කෘෂිකාර්මික නිපැයුම්වල දිස්ත්‍රික් මට්ටමේ මිල ගණන් සහ ප්‍රවණතා දත්ත.',
    update_frequency: 'දිනපතා',
    website: 'http://infohub.doa.gov.lk/vegetable-prices'
  },
  {
    name_si: 'ජනලේඛන හා සංඛ්‍යාලේඛන දෙපාර්තමේන්තුව (DCS)',
    name_en: 'Department of Census & Statistics (DCS)',
    description_si: 'සතිපතා හා මාසික සില്ലර මිල දර්ශක සහ පාරිභෝගික භාණ්ඩ මිල ගණන්.',
    update_frequency: 'සතිපතා',
    website: 'http://www.statistics.gov.lk/DashBoard/Prices'
  },
  {
    name_si: 'ශ්‍රී ලංකා මහ බැංකුව (CBSL)',
    name_en: 'Central Bank of Sri Lanka (CBSL Daily Price Report)',
    description_si: 'ප්‍රධාන පාරිභෝගික ද්‍රව්‍යවල දෛනික මිල වාර්තා.',
    update_frequency: 'දිනපතා',
    website: 'https://www.cbsl.gov.lk'
  }
];
