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
        "market_id": "pettah",
        "market_name_si": "පිටකොටුව",
        "market_name_en": "Pettah",
        "price_min": 210.0,
        "price_max": 260.0,
        "price_avg": 235.0,
        "price_retail_avg": 284.68,
        "prev_day_avg": 246.37,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI / DCS",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 220.0,
        "price_max": 270.0,
        "price_avg": 245.0,
        "price_retail_avg": 304.7,
        "prev_day_avg": 236.66,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "narahenpita",
        "market_name_si": "නාරාහේන්පිට",
        "market_name_en": "Narahenpita",
        "price_min": 230.0,
        "price_max": 280.0,
        "price_avg": 255.0,
        "price_retail_avg": 306.35,
        "prev_day_avg": 247.85,
        "unit": "kg",
        "source": "official",
        "source_name": "DCS",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 240.0,
        "price_max": 290.0,
        "price_avg": 265.0,
        "price_retail_avg": 337.34,
        "prev_day_avg": 266.77,
        "unit": "kg",
        "source": "official",
        "source_name": "DOA SHEP",
        "reported_at": "ප.ව. 04:10"
      }
    ],
    "history": [
      {
        "date": "2026-08-07",
        "date_si": "අගෝස්තු 7",
        "price": 218
      },
      {
        "date": "2026-08-08",
        "date_si": "අගෝස්තු 8",
        "price": 249
      },
      {
        "date": "2026-08-09",
        "date_si": "අගෝස්තු 9",
        "price": 224
      },
      {
        "date": "2026-08-10",
        "date_si": "අගෝස්තු 10",
        "price": 243
      },
      {
        "date": "2026-08-11",
        "date_si": "අගෝස්තු 11",
        "price": 229
      },
      {
        "date": "2026-08-12",
        "date_si": "අගෝස්තු 12",
        "price": 238
      },
      {
        "date": "2026-08-13",
        "date_si": "අද (අගෝස්තු 13)",
        "price": 235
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
        "market_id": "pettah",
        "market_name_si": "පිටකොටුව",
        "market_name_en": "Pettah",
        "price_min": 290.0,
        "price_max": 350.0,
        "price_avg": 320.0,
        "price_retail_avg": 421.46,
        "prev_day_avg": 339.04,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI / DCS",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 280.0,
        "price_max": 340.0,
        "price_avg": 310.0,
        "price_retail_avg": 374.86,
        "prev_day_avg": 297.45,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "narahenpita",
        "market_name_si": "නාරාහේන්පිට",
        "market_name_en": "Narahenpita",
        "price_min": 290.0,
        "price_max": 360.0,
        "price_avg": 325.0,
        "price_retail_avg": 424.26,
        "prev_day_avg": 339.69,
        "unit": "kg",
        "source": "official",
        "source_name": "DCS",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 260.0,
        "price_max": 320.0,
        "price_avg": 290.0,
        "price_retail_avg": 378.25,
        "prev_day_avg": 309.37,
        "unit": "kg",
        "source": "official",
        "source_name": "DOA SHEP",
        "reported_at": "ප.ව. 04:10"
      }
    ],
    "history": [
      {
        "date": "2026-08-07",
        "date_si": "අගෝස්තු 7",
        "price": 297
      },
      {
        "date": "2026-08-08",
        "date_si": "අගෝස්තු 8",
        "price": 339
      },
      {
        "date": "2026-08-09",
        "date_si": "අගෝස්තු 9",
        "price": 305
      },
      {
        "date": "2026-08-10",
        "date_si": "අගෝස්තු 10",
        "price": 332
      },
      {
        "date": "2026-08-11",
        "date_si": "අගෝස්තු 11",
        "price": 312
      },
      {
        "date": "2026-08-12",
        "date_si": "අගෝස්තු 12",
        "price": 324
      },
      {
        "date": "2026-08-13",
        "date_si": "අද (අගෝස්තු 13)",
        "price": 320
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
        "market_id": "pettah",
        "market_name_si": "පිටකොටුව",
        "market_name_en": "Pettah",
        "price_min": 170.0,
        "price_max": 200.0,
        "price_avg": 185.0,
        "price_retail_avg": 225.51,
        "prev_day_avg": 190.92,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI / DCS",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 200.0,
        "price_max": 240.0,
        "price_avg": 220.0,
        "price_retail_avg": 273.1,
        "prev_day_avg": 223.36,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "narahenpita",
        "market_name_si": "නාරාහේන්පිට",
        "market_name_en": "Narahenpita",
        "price_min": 170.0,
        "price_max": 210.0,
        "price_avg": 190.0,
        "price_retail_avg": 253.93,
        "prev_day_avg": 193.73,
        "unit": "kg",
        "source": "official",
        "source_name": "DCS",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 190.0,
        "price_max": 230.0,
        "price_avg": 210.0,
        "price_retail_avg": 266.46,
        "prev_day_avg": 214.27,
        "unit": "kg",
        "source": "official",
        "source_name": "DOA SHEP",
        "reported_at": "ප.ව. 04:10"
      }
    ],
    "history": [
      {
        "date": "2026-08-07",
        "date_si": "අගෝස්තු 7",
        "price": 172
      },
      {
        "date": "2026-08-08",
        "date_si": "අගෝස්තු 8",
        "price": 196
      },
      {
        "date": "2026-08-09",
        "date_si": "අගෝස්තු 9",
        "price": 176
      },
      {
        "date": "2026-08-10",
        "date_si": "අගෝස්තු 10",
        "price": 192
      },
      {
        "date": "2026-08-11",
        "date_si": "අගෝස්තු 11",
        "price": 181
      },
      {
        "date": "2026-08-12",
        "date_si": "අගෝස්තු 12",
        "price": 187
      },
      {
        "date": "2026-08-13",
        "date_si": "අද (අගෝස්තු 13)",
        "price": 185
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
        "market_id": "pettah",
        "market_name_si": "පිටකොටුව",
        "market_name_en": "Pettah",
        "price_min": 140.0,
        "price_max": 190.0,
        "price_avg": 165.0,
        "price_retail_avg": 216.54,
        "prev_day_avg": 177.18,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI / DCS",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 140.0,
        "price_max": 190.0,
        "price_avg": 165.0,
        "price_retail_avg": 200.79,
        "prev_day_avg": 175.21,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "narahenpita",
        "market_name_si": "නාරාහේන්පිට",
        "market_name_en": "Narahenpita",
        "price_min": 140.0,
        "price_max": 190.0,
        "price_avg": 165.0,
        "price_retail_avg": 215.21,
        "prev_day_avg": 154.13,
        "unit": "kg",
        "source": "official",
        "source_name": "DCS",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 150.0,
        "price_max": 200.0,
        "price_avg": 175.0,
        "price_retail_avg": 221.08,
        "prev_day_avg": 186.23,
        "unit": "kg",
        "source": "official",
        "source_name": "DOA SHEP",
        "reported_at": "ප.ව. 04:10"
      }
    ],
    "history": [
      {
        "date": "2026-08-07",
        "date_si": "අගෝස්තු 7",
        "price": 153
      },
      {
        "date": "2026-08-08",
        "date_si": "අගෝස්තු 8",
        "price": 175
      },
      {
        "date": "2026-08-09",
        "date_si": "අගෝස්තු 9",
        "price": 157
      },
      {
        "date": "2026-08-10",
        "date_si": "අගෝස්තු 10",
        "price": 171
      },
      {
        "date": "2026-08-11",
        "date_si": "අගෝස්තු 11",
        "price": 161
      },
      {
        "date": "2026-08-12",
        "date_si": "අගෝස්තු 12",
        "price": 167
      },
      {
        "date": "2026-08-13",
        "date_si": "අද (අගෝස්තු 13)",
        "price": 165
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
        "market_id": "pettah",
        "market_name_si": "පිටකොටුව",
        "market_name_en": "Pettah",
        "price_min": 170.0,
        "price_max": 230.0,
        "price_avg": 200.0,
        "price_retail_avg": 242.22,
        "prev_day_avg": 211.28,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI / DCS",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 170.0,
        "price_max": 230.0,
        "price_avg": 200.0,
        "price_retail_avg": 254.59,
        "prev_day_avg": 192.02,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "narahenpita",
        "market_name_si": "නාරාහේන්පිට",
        "market_name_en": "Narahenpita",
        "price_min": 180.0,
        "price_max": 240.0,
        "price_avg": 210.0,
        "price_retail_avg": 257.11,
        "prev_day_avg": 204.95,
        "unit": "kg",
        "source": "official",
        "source_name": "DCS",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 160.0,
        "price_max": 220.0,
        "price_avg": 190.0,
        "price_retail_avg": 252.04,
        "prev_day_avg": 203.08,
        "unit": "kg",
        "source": "official",
        "source_name": "DOA SHEP",
        "reported_at": "ප.ව. 04:10"
      }
    ],
    "history": [
      {
        "date": "2026-08-07",
        "date_si": "අගෝස්තු 7",
        "price": 186
      },
      {
        "date": "2026-08-08",
        "date_si": "අගෝස්තු 8",
        "price": 212
      },
      {
        "date": "2026-08-09",
        "date_si": "අගෝස්තු 9",
        "price": 190
      },
      {
        "date": "2026-08-10",
        "date_si": "අගෝස්තු 10",
        "price": 207
      },
      {
        "date": "2026-08-11",
        "date_si": "අගෝස්තු 11",
        "price": 195
      },
      {
        "date": "2026-08-12",
        "date_si": "අගෝස්තු 12",
        "price": 202
      },
      {
        "date": "2026-08-13",
        "date_si": "අද (අගෝස්තු 13)",
        "price": 200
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
        "market_id": "pettah",
        "market_name_si": "පිටකොටුව",
        "market_name_en": "Pettah",
        "price_min": 150.0,
        "price_max": 200.0,
        "price_avg": 175.0,
        "price_retail_avg": 221.35,
        "prev_day_avg": 177.98,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI / DCS",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 140.0,
        "price_max": 180.0,
        "price_avg": 160.0,
        "price_retail_avg": 213.3,
        "prev_day_avg": 170.73,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "narahenpita",
        "market_name_si": "නාරාහේන්පිට",
        "market_name_en": "Narahenpita",
        "price_min": 130.0,
        "price_max": 170.0,
        "price_avg": 150.0,
        "price_retail_avg": 187.59,
        "prev_day_avg": 148.65,
        "unit": "kg",
        "source": "official",
        "source_name": "DCS",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 150.0,
        "price_max": 190.0,
        "price_avg": 170.0,
        "price_retail_avg": 209.88,
        "prev_day_avg": 178.42,
        "unit": "kg",
        "source": "official",
        "source_name": "DOA SHEP",
        "reported_at": "ප.ව. 04:10"
      }
    ],
    "history": [
      {
        "date": "2026-08-07",
        "date_si": "අගෝස්තු 7",
        "price": 162
      },
      {
        "date": "2026-08-08",
        "date_si": "අගෝස්තු 8",
        "price": 186
      },
      {
        "date": "2026-08-09",
        "date_si": "අගෝස්තු 9",
        "price": 167
      },
      {
        "date": "2026-08-10",
        "date_si": "අගෝස්තු 10",
        "price": 181
      },
      {
        "date": "2026-08-11",
        "date_si": "අගෝස්තු 11",
        "price": 171
      },
      {
        "date": "2026-08-12",
        "date_si": "අගෝස්තු 12",
        "price": 177
      },
      {
        "date": "2026-08-13",
        "date_si": "අද (අගෝස්තු 13)",
        "price": 175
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
        "market_id": "pettah",
        "market_name_si": "පිටකොටුව",
        "market_name_en": "Pettah",
        "price_min": 190.0,
        "price_max": 250.0,
        "price_avg": 220.0,
        "price_retail_avg": 270.42,
        "prev_day_avg": 221.75,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI / DCS",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 210.0,
        "price_max": 270.0,
        "price_avg": 240.0,
        "price_retail_avg": 312.77,
        "prev_day_avg": 226.75,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "narahenpita",
        "market_name_si": "නාරාහේන්පිට",
        "market_name_en": "Narahenpita",
        "price_min": 220.0,
        "price_max": 280.0,
        "price_avg": 250.0,
        "price_retail_avg": 334.57,
        "prev_day_avg": 243.71,
        "unit": "kg",
        "source": "official",
        "source_name": "DCS",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 190.0,
        "price_max": 250.0,
        "price_avg": 220.0,
        "price_retail_avg": 270.82,
        "prev_day_avg": 224.41,
        "unit": "kg",
        "source": "official",
        "source_name": "DOA SHEP",
        "reported_at": "ප.ව. 04:10"
      }
    ],
    "history": [
      {
        "date": "2026-08-07",
        "date_si": "අගෝස්තු 7",
        "price": 204
      },
      {
        "date": "2026-08-08",
        "date_si": "අගෝස්තු 8",
        "price": 233
      },
      {
        "date": "2026-08-09",
        "date_si": "අගෝස්තු 9",
        "price": 209
      },
      {
        "date": "2026-08-10",
        "date_si": "අගෝස්තු 10",
        "price": 228
      },
      {
        "date": "2026-08-11",
        "date_si": "අගෝස්තු 11",
        "price": 215
      },
      {
        "date": "2026-08-12",
        "date_si": "අගෝස්තු 12",
        "price": 223
      },
      {
        "date": "2026-08-13",
        "date_si": "අද (අගෝස්තු 13)",
        "price": 220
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
        "market_id": "pettah",
        "market_name_si": "පිටකොටුව",
        "market_name_en": "Pettah",
        "price_min": 300.0,
        "price_max": 360.0,
        "price_avg": 330.0,
        "price_retail_avg": 426.27,
        "prev_day_avg": 335.42,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI / DCS",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 260.0,
        "price_max": 310.0,
        "price_avg": 285.0,
        "price_retail_avg": 344.3,
        "prev_day_avg": 274.63,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "narahenpita",
        "market_name_si": "නාරාහේන්පිට",
        "market_name_en": "Narahenpita",
        "price_min": 270.0,
        "price_max": 320.0,
        "price_avg": 295.0,
        "price_retail_avg": 375.97,
        "prev_day_avg": 306.14,
        "unit": "kg",
        "source": "official",
        "source_name": "DCS",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 260.0,
        "price_max": 310.0,
        "price_avg": 285.0,
        "price_retail_avg": 343.3,
        "prev_day_avg": 298.08,
        "unit": "kg",
        "source": "official",
        "source_name": "DOA SHEP",
        "reported_at": "ප.ව. 04:10"
      }
    ],
    "history": [
      {
        "date": "2026-08-07",
        "date_si": "අගෝස්තු 7",
        "price": 306
      },
      {
        "date": "2026-08-08",
        "date_si": "අගෝස්තු 8",
        "price": 350
      },
      {
        "date": "2026-08-09",
        "date_si": "අගෝස්තු 9",
        "price": 314
      },
      {
        "date": "2026-08-10",
        "date_si": "අගෝස්තු 10",
        "price": 342
      },
      {
        "date": "2026-08-11",
        "date_si": "අගෝස්තු 11",
        "price": 322
      },
      {
        "date": "2026-08-12",
        "date_si": "අගෝස්තු 12",
        "price": 334
      },
      {
        "date": "2026-08-13",
        "date_si": "අද (අගෝස්තු 13)",
        "price": 330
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
        "market_id": "pettah",
        "market_name_si": "පිටකොටුව",
        "market_name_en": "Pettah",
        "price_min": 230.0,
        "price_max": 280.0,
        "price_avg": 255.0,
        "price_retail_avg": 306.64,
        "prev_day_avg": 240.24,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI / DCS",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 230.0,
        "price_max": 280.0,
        "price_avg": 255.0,
        "price_retail_avg": 341.7,
        "prev_day_avg": 259.96,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "narahenpita",
        "market_name_si": "නාරාහේන්පිට",
        "market_name_en": "Narahenpita",
        "price_min": 230.0,
        "price_max": 280.0,
        "price_avg": 255.0,
        "price_retail_avg": 325.82,
        "prev_day_avg": 247.35,
        "unit": "kg",
        "source": "official",
        "source_name": "DCS",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 230.0,
        "price_max": 280.0,
        "price_avg": 255.0,
        "price_retail_avg": 318.34,
        "prev_day_avg": 262.87,
        "unit": "kg",
        "source": "official",
        "source_name": "DOA SHEP",
        "reported_at": "ප.ව. 04:10"
      }
    ],
    "history": [
      {
        "date": "2026-08-07",
        "date_si": "අගෝස්තු 7",
        "price": 237
      },
      {
        "date": "2026-08-08",
        "date_si": "අගෝස්තු 8",
        "price": 270
      },
      {
        "date": "2026-08-09",
        "date_si": "අගෝස්තු 9",
        "price": 243
      },
      {
        "date": "2026-08-10",
        "date_si": "අගෝස්තු 10",
        "price": 264
      },
      {
        "date": "2026-08-11",
        "date_si": "අගෝස්තු 11",
        "price": 249
      },
      {
        "date": "2026-08-12",
        "date_si": "අගෝස්තු 12",
        "price": 258
      },
      {
        "date": "2026-08-13",
        "date_si": "අද (අගෝස්තු 13)",
        "price": 255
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
        "market_id": "pettah",
        "market_name_si": "පිටකොටුව",
        "market_name_en": "Pettah",
        "price_min": 530.0,
        "price_max": 650.0,
        "price_avg": 590.0,
        "price_retail_avg": 715.88,
        "prev_day_avg": 628.54,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI / DCS",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 540.0,
        "price_max": 650.0,
        "price_avg": 595.0,
        "price_retail_avg": 742.07,
        "prev_day_avg": 594.2,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "narahenpita",
        "market_name_si": "නාරාහේන්පිට",
        "market_name_en": "Narahenpita",
        "price_min": 510.0,
        "price_max": 630.0,
        "price_avg": 570.0,
        "price_retail_avg": 701.85,
        "prev_day_avg": 596.5,
        "unit": "kg",
        "source": "official",
        "source_name": "DCS",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 530.0,
        "price_max": 650.0,
        "price_avg": 590.0,
        "price_retail_avg": 709.92,
        "prev_day_avg": 588.14,
        "unit": "kg",
        "source": "official",
        "source_name": "DOA SHEP",
        "reported_at": "ප.ව. 04:10"
      }
    ],
    "history": [
      {
        "date": "2026-08-07",
        "date_si": "අගෝස්තු 7",
        "price": 548
      },
      {
        "date": "2026-08-08",
        "date_si": "අගෝස්තු 8",
        "price": 625
      },
      {
        "date": "2026-08-09",
        "date_si": "අගෝස්තු 9",
        "price": 562
      },
      {
        "date": "2026-08-10",
        "date_si": "අගෝස්තු 10",
        "price": 611
      },
      {
        "date": "2026-08-11",
        "date_si": "අගෝස්තු 11",
        "price": 576
      },
      {
        "date": "2026-08-12",
        "date_si": "අගෝස්තු 12",
        "price": 597
      },
      {
        "date": "2026-08-13",
        "date_si": "අද (අගෝස්තු 13)",
        "price": 590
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
        "market_id": "pettah",
        "market_name_si": "පිටකොටුව",
        "market_name_en": "Pettah",
        "price_min": 400.0,
        "price_max": 500.0,
        "price_avg": 450.0,
        "price_retail_avg": 593.84,
        "prev_day_avg": 424.17,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI / DCS",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 420.0,
        "price_max": 520.0,
        "price_avg": 470.0,
        "price_retail_avg": 617.83,
        "prev_day_avg": 507.47,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "narahenpita",
        "market_name_si": "නාරාහේන්පිට",
        "market_name_en": "Narahenpita",
        "price_min": 440.0,
        "price_max": 550.0,
        "price_avg": 495.0,
        "price_retail_avg": 631.14,
        "prev_day_avg": 498.63,
        "unit": "kg",
        "source": "official",
        "source_name": "DCS",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 390.0,
        "price_max": 480.0,
        "price_avg": 435.0,
        "price_retail_avg": 549.7,
        "prev_day_avg": 409.1,
        "unit": "kg",
        "source": "official",
        "source_name": "DOA SHEP",
        "reported_at": "ප.ව. 04:10"
      }
    ],
    "history": [
      {
        "date": "2026-08-07",
        "date_si": "අගෝස්තු 7",
        "price": 418
      },
      {
        "date": "2026-08-08",
        "date_si": "අගෝස්තු 8",
        "price": 477
      },
      {
        "date": "2026-08-09",
        "date_si": "අගෝස්තු 9",
        "price": 428
      },
      {
        "date": "2026-08-10",
        "date_si": "අගෝස්තු 10",
        "price": 466
      },
      {
        "date": "2026-08-11",
        "date_si": "අගෝස්තු 11",
        "price": 439
      },
      {
        "date": "2026-08-12",
        "date_si": "අගෝස්තු 12",
        "price": 455
      },
      {
        "date": "2026-08-13",
        "date_si": "අද (අගෝස්තු 13)",
        "price": 450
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
        "market_id": "pettah",
        "market_name_si": "පිටකොටුව",
        "market_name_en": "Pettah",
        "price_min": 60.0,
        "price_max": 90.0,
        "price_avg": 75.0,
        "price_retail_avg": 90.71,
        "prev_day_avg": 79.74,
        "unit": "මිටිය",
        "source": "official",
        "source_name": "HARTI / DCS",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 60.0,
        "price_max": 90.0,
        "price_avg": 75.0,
        "price_retail_avg": 94.65,
        "prev_day_avg": 73.83,
        "unit": "මිටිය",
        "source": "official",
        "source_name": "HARTI",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "narahenpita",
        "market_name_si": "නාරාහේන්පිට",
        "market_name_en": "Narahenpita",
        "price_min": 60.0,
        "price_max": 80.0,
        "price_avg": 70.0,
        "price_retail_avg": 84.74,
        "prev_day_avg": 66.04,
        "unit": "මිටිය",
        "source": "official",
        "source_name": "DCS",
        "reported_at": "ප.ව. 04:10"
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 60.0,
        "price_max": 80.0,
        "price_avg": 70.0,
        "price_retail_avg": 93.09,
        "prev_day_avg": 74.24,
        "unit": "මිටිය",
        "source": "official",
        "source_name": "DOA SHEP",
        "reported_at": "ප.ව. 04:10"
      }
    ],
    "history": [
      {
        "date": "2026-08-07",
        "date_si": "අගෝස්තු 7",
        "price": 70
      },
      {
        "date": "2026-08-08",
        "date_si": "අගෝස්තු 8",
        "price": 80
      },
      {
        "date": "2026-08-09",
        "date_si": "අගෝස්තු 9",
        "price": 71
      },
      {
        "date": "2026-08-10",
        "date_si": "අගෝස්තු 10",
        "price": 78
      },
      {
        "date": "2026-08-11",
        "date_si": "අගෝස්තු 11",
        "price": 73
      },
      {
        "date": "2026-08-12",
        "date_si": "අගෝස්තු 12",
        "price": 76
      },
      {
        "date": "2026-08-13",
        "date_si": "අද (අගෝස්තු 13)",
        "price": 75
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
