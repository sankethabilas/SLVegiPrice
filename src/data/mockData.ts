import { Market, Vegetable, Category } from '../types';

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

export const CATEGORIES: { id: Category; label_si: string; label_en: string; label_ta: string; icon: string }[] = [
  { id: 'all', label_si: 'සියලු එළවළු', label_en: 'All Vegetables', label_ta: 'அனைத்து காய்கறிகள்', icon: '🥗' },
  { id: 'upcountry', label_si: 'උඩරට එළවළු', label_en: 'Upcountry Produce', label_ta: 'மலைநாட்டு காய்கறிகள்', icon: '🥕' },
  { id: 'lowcountry', label_si: 'පහතරට එළවළු', label_en: 'Lowcountry Produce', label_ta: 'தாழ்நில காய்கறிகள்', icon: '🍆' },
  { id: 'roots_onions', label_si: 'අල සහ ළූණු', label_en: 'Roots & Onions', label_ta: 'கிழங்கு மற்றும் வெங்காயம்', icon: '🥔' },
  { id: 'chillies_spices', label_si: 'මිරිස් සහ කුළුබඩු', label_en: 'Chillies & Spices', label_ta: 'மிளகாய் மற்றும் மசாலா', icon: '🌶️' },
  { id: 'leafy_greens', label_si: 'කොළ වර්ග', label_en: 'Leafy Greens', label_ta: 'கீரை வகைகள்', icon: '🥬' },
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
    "description_en": "Mainly supplied from the Nuwara Eliya and Keppetipola areas.",
    "description_ta": "முக்கியமாக நுவரெலியா மற்றும் கெப்பெட்டிபொல பகுதிகளிலிருந்து வழங்கப்படுகிறது.",
    "prices": [
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 700.0,
        "price_max": 900.0,
        "price_avg": 800.0,
        "price_retail_avg": 1000.0,
        "prev_day_avg": 950,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "product_name": "Nuwaraeliya Carrot",
        "reported_at": "අද (දෙසැම්බර් 29)",
        "reported_date": "2026-12-29",
        "history": [
          {
            "date": "2026-12-05",
            "price": 655
          },
          {
            "date": "2026-12-07",
            "price": 575
          },
          {
            "date": "2026-12-08",
            "price": 600
          },
          {
            "date": "2026-12-10",
            "price": 640
          },
          {
            "date": "2026-12-11",
            "price": 600
          },
          {
            "date": "2026-12-15",
            "price": 475
          },
          {
            "date": "2026-12-16",
            "price": 585
          },
          {
            "date": "2026-12-17",
            "price": 615
          },
          {
            "date": "2026-12-18",
            "price": 550
          },
          {
            "date": "2026-12-21",
            "price": 550
          },
          {
            "date": "2026-12-22",
            "price": 625
          },
          {
            "date": "2026-12-23",
            "price": 625
          },
          {
            "date": "2026-12-28",
            "price": 950
          },
          {
            "date": "2026-12-29",
            "price": 800
          }
        ]
      },
      {
        "market_id": "peliyagoda",
        "market_name_si": "පෑලියගොඩ (මැනිං වෙළඳපොල)",
        "market_name_en": "Peliyagoda",
        "price_min": 600.0,
        "price_max": 650.0,
        "price_avg": 625.0,
        "price_retail_avg": 781.25,
        "prev_day_avg": 625.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 625
          },
          {
            "date": "2026-12-10",
            "price": 625
          },
          {
            "date": "2026-12-11",
            "price": 675
          },
          {
            "date": "2026-12-12",
            "price": 625
          },
          {
            "date": "2026-12-13",
            "price": 625
          },
          {
            "date": "2026-12-14",
            "price": 575
          },
          {
            "date": "2026-12-15",
            "price": 615
          },
          {
            "date": "2026-12-16",
            "price": 525
          },
          {
            "date": "2026-12-17",
            "price": 550
          },
          {
            "date": "2026-12-18",
            "price": 525
          },
          {
            "date": "2026-12-19",
            "price": 525
          },
          {
            "date": "2026-12-20",
            "price": 575
          },
          {
            "date": "2026-12-21",
            "price": 625
          },
          {
            "date": "2026-12-22",
            "price": 625
          }
        ]
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 620.0,
        "price_max": 650.0,
        "price_avg": 635.0,
        "price_retail_avg": 793.75,
        "prev_day_avg": 600.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 575
          },
          {
            "date": "2026-12-10",
            "price": 625
          },
          {
            "date": "2026-12-11",
            "price": 575
          },
          {
            "date": "2026-12-12",
            "price": 615
          },
          {
            "date": "2026-12-13",
            "price": 600
          },
          {
            "date": "2026-12-14",
            "price": 615
          },
          {
            "date": "2026-12-15",
            "price": 640
          },
          {
            "date": "2026-12-16",
            "price": 635
          },
          {
            "date": "2026-12-17",
            "price": 635
          },
          {
            "date": "2026-12-18",
            "price": 590
          },
          {
            "date": "2026-12-19",
            "price": 560
          },
          {
            "date": "2026-12-20",
            "price": 535
          },
          {
            "date": "2026-12-21",
            "price": 600
          },
          {
            "date": "2026-12-22",
            "price": 635
          }
        ]
      },
      {
        "market_id": "nuwaraeliya",
        "market_name_si": "නුවරඑළිය",
        "market_name_en": "Nuwara Eliya",
        "price_min": 660.0,
        "price_max": 680.0,
        "price_avg": 670.0,
        "price_retail_avg": 837.5,
        "prev_day_avg": 620.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 630
          },
          {
            "date": "2026-12-10",
            "price": 650
          },
          {
            "date": "2026-12-11",
            "price": 650
          },
          {
            "date": "2026-12-12",
            "price": 655
          },
          {
            "date": "2026-12-13",
            "price": 655
          },
          {
            "date": "2026-12-14",
            "price": 655
          },
          {
            "date": "2026-12-15",
            "price": 650
          },
          {
            "date": "2026-12-16",
            "price": 620
          },
          {
            "date": "2026-12-17",
            "price": 600
          },
          {
            "date": "2026-12-18",
            "price": 600
          },
          {
            "date": "2026-12-19",
            "price": 590
          },
          {
            "date": "2026-12-20",
            "price": 600
          },
          {
            "date": "2026-12-21",
            "price": 620
          },
          {
            "date": "2026-12-22",
            "price": 670
          }
        ]
      },
      {
        "market_id": "meegoda",
        "market_name_si": "මීගොඩ",
        "market_name_en": "Meegoda",
        "price_min": 650.0,
        "price_max": 700.0,
        "price_avg": 675.0,
        "price_retail_avg": 843.75,
        "prev_day_avg": 655.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 21",
        "reported_date": "2026-12-21",
        "history": [
          {
            "date": "2026-12-08",
            "price": 675
          },
          {
            "date": "2026-12-09",
            "price": 705
          },
          {
            "date": "2026-12-10",
            "price": 730
          },
          {
            "date": "2026-12-11",
            "price": 700
          },
          {
            "date": "2026-12-12",
            "price": 690
          },
          {
            "date": "2026-12-13",
            "price": 710
          },
          {
            "date": "2026-12-14",
            "price": 685
          },
          {
            "date": "2026-12-15",
            "price": 660
          },
          {
            "date": "2026-12-16",
            "price": 675
          },
          {
            "date": "2026-12-17",
            "price": 630
          },
          {
            "date": "2026-12-18",
            "price": 635
          },
          {
            "date": "2026-12-19",
            "price": 655
          },
          {
            "date": "2026-12-20",
            "price": 655
          },
          {
            "date": "2026-12-21",
            "price": 675
          }
        ]
      },
      {
        "market_id": "thambuttegama",
        "market_name_si": "තඹුත්තේගම",
        "market_name_en": "Thambuttegama",
        "price_min": 630.0,
        "price_max": 680.0,
        "price_avg": 655.0,
        "price_retail_avg": 818.75,
        "prev_day_avg": 625.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 675
          },
          {
            "date": "2026-12-10",
            "price": 700
          },
          {
            "date": "2026-12-11",
            "price": 675
          },
          {
            "date": "2026-12-12",
            "price": 685
          },
          {
            "date": "2026-12-13",
            "price": 665
          },
          {
            "date": "2026-12-14",
            "price": 650
          },
          {
            "date": "2026-12-15",
            "price": 675
          },
          {
            "date": "2026-12-16",
            "price": 655
          },
          {
            "date": "2026-12-17",
            "price": 675
          },
          {
            "date": "2026-12-18",
            "price": 650
          },
          {
            "date": "2026-12-19",
            "price": 640
          },
          {
            "date": "2026-12-20",
            "price": 600
          },
          {
            "date": "2026-12-21",
            "price": 625
          },
          {
            "date": "2026-12-22",
            "price": 655
          }
        ]
      },
      {
        "market_id": "bandarawela",
        "market_name_si": "බණ්ඩාරවෙල",
        "market_name_en": "Bandarawela",
        "price_min": 570.0,
        "price_max": 650.0,
        "price_avg": 610.0,
        "price_retail_avg": 762.5,
        "prev_day_avg": 565.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-06",
            "price": 595
          },
          {
            "date": "2026-12-08",
            "price": 625
          },
          {
            "date": "2026-12-09",
            "price": 625
          },
          {
            "date": "2026-12-10",
            "price": 635
          },
          {
            "date": "2026-12-11",
            "price": 615
          },
          {
            "date": "2026-12-12",
            "price": 620
          },
          {
            "date": "2026-12-13",
            "price": 605
          },
          {
            "date": "2026-12-15",
            "price": 600
          },
          {
            "date": "2026-12-16",
            "price": 585
          },
          {
            "date": "2026-12-17",
            "price": 555
          },
          {
            "date": "2026-12-18",
            "price": 515
          },
          {
            "date": "2026-12-19",
            "price": 560
          },
          {
            "date": "2026-12-20",
            "price": 565
          },
          {
            "date": "2026-12-22",
            "price": 610
          }
        ]
      },
      {
        "market_id": "veyangoda",
        "market_name_si": "වෑයන්ගොඩ",
        "market_name_en": "Veyangoda",
        "price_min": 660.0,
        "price_max": 700.0,
        "price_avg": 680.0,
        "price_retail_avg": 850.0,
        "prev_day_avg": 670.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 21",
        "reported_date": "2026-12-21",
        "history": [
          {
            "date": "2026-12-08",
            "price": 700
          },
          {
            "date": "2026-12-09",
            "price": 680
          },
          {
            "date": "2026-12-10",
            "price": 745
          },
          {
            "date": "2026-12-11",
            "price": 715
          },
          {
            "date": "2026-12-12",
            "price": 700
          },
          {
            "date": "2026-12-13",
            "price": 700
          },
          {
            "date": "2026-12-14",
            "price": 710
          },
          {
            "date": "2026-12-15",
            "price": 700
          },
          {
            "date": "2026-12-16",
            "price": 680
          },
          {
            "date": "2026-12-17",
            "price": 680
          },
          {
            "date": "2026-12-18",
            "price": 650
          },
          {
            "date": "2026-12-19",
            "price": 665
          },
          {
            "date": "2026-12-20",
            "price": 670
          },
          {
            "date": "2026-12-21",
            "price": 680
          }
        ]
      },
      {
        "market_id": "keppetipola",
        "market_name_si": "කැප්පෙටිපොළ",
        "market_name_en": "Keppetipola",
        "price_min": 550.0,
        "price_max": 650.0,
        "price_avg": 600.0,
        "price_retail_avg": 750.0,
        "prev_day_avg": 625.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 600
          },
          {
            "date": "2026-12-10",
            "price": 575
          },
          {
            "date": "2026-12-11",
            "price": 575
          },
          {
            "date": "2026-12-12",
            "price": 590
          },
          {
            "date": "2026-12-13",
            "price": 525
          },
          {
            "date": "2026-12-14",
            "price": 575
          },
          {
            "date": "2026-12-15",
            "price": 625
          },
          {
            "date": "2026-12-16",
            "price": 575
          },
          {
            "date": "2026-12-17",
            "price": 550
          },
          {
            "date": "2026-12-18",
            "price": 575
          },
          {
            "date": "2026-12-19",
            "price": 525
          },
          {
            "date": "2026-12-20",
            "price": 575
          },
          {
            "date": "2026-12-21",
            "price": 625
          },
          {
            "date": "2026-12-22",
            "price": 600
          }
        ]
      }
    ],
    "history": [
      {
        "date": "2026-12-17",
        "price": 615,
        "date_si": "දෙසැම්බර් 17"
      },
      {
        "date": "2026-12-18",
        "price": 550,
        "date_si": "දෙසැම්බර් 18"
      },
      {
        "date": "2026-12-21",
        "price": 550,
        "date_si": "දෙසැම්බර් 21"
      },
      {
        "date": "2026-12-22",
        "price": 625,
        "date_si": "දෙසැම්බර් 22"
      },
      {
        "date": "2026-12-23",
        "price": 625,
        "date_si": "දෙසැම්බර් 23"
      },
      {
        "date": "2026-12-28",
        "price": 950,
        "date_si": "දෙසැම්බර් 28"
      },
      {
        "date": "2026-12-29",
        "price": 800,
        "date_si": "අද (දෙසැම්බර් 29)"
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
    "description_en": "Comes from the Bandarawela, Welimada and Kandy areas.",
    "description_ta": "பண்டாரவளை, வெலிமடை மற்றும் கண்டி பகுதிகளிலிருந்து வருகிறது.",
    "prices": [
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 480.0,
        "price_max": 750.0,
        "price_avg": 615.0,
        "price_retail_avg": 768.75,
        "prev_day_avg": 675,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "product_name": "Beans",
        "reported_at": "අද (දෙසැම්බර් 29)",
        "reported_date": "2026-12-29",
        "history": [
          {
            "date": "2026-12-05",
            "price": 290
          },
          {
            "date": "2026-12-07",
            "price": 300
          },
          {
            "date": "2026-12-08",
            "price": 375
          },
          {
            "date": "2026-12-10",
            "price": 575
          },
          {
            "date": "2026-12-11",
            "price": 575
          },
          {
            "date": "2026-12-15",
            "price": 675
          },
          {
            "date": "2026-12-16",
            "price": 600
          },
          {
            "date": "2026-12-17",
            "price": 705
          },
          {
            "date": "2026-12-18",
            "price": 675
          },
          {
            "date": "2026-12-21",
            "price": 1025
          },
          {
            "date": "2026-12-22",
            "price": 1000
          },
          {
            "date": "2026-12-23",
            "price": 950
          },
          {
            "date": "2026-12-28",
            "price": 675
          },
          {
            "date": "2026-12-29",
            "price": 615
          }
        ]
      },
      {
        "market_id": "peliyagoda",
        "market_name_si": "පෑලියගොඩ (මැනිං වෙළඳපොල)",
        "market_name_en": "Peliyagoda",
        "price_min": 1000.0,
        "price_max": 1100.0,
        "price_avg": 1050.0,
        "price_retail_avg": 1312.5,
        "prev_day_avg": 1100.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 600
          },
          {
            "date": "2026-12-10",
            "price": 650
          },
          {
            "date": "2026-12-11",
            "price": 750
          },
          {
            "date": "2026-12-12",
            "price": 950
          },
          {
            "date": "2026-12-13",
            "price": 950
          },
          {
            "date": "2026-12-14",
            "price": 750
          },
          {
            "date": "2026-12-15",
            "price": 700
          },
          {
            "date": "2026-12-16",
            "price": 850
          },
          {
            "date": "2026-12-17",
            "price": 850
          },
          {
            "date": "2026-12-18",
            "price": 750
          },
          {
            "date": "2026-12-19",
            "price": 1150
          },
          {
            "date": "2026-12-20",
            "price": 1150
          },
          {
            "date": "2026-12-21",
            "price": 1100
          },
          {
            "date": "2026-12-22",
            "price": 1050
          }
        ]
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 1100.0,
        "price_max": 1200.0,
        "price_avg": 1150.0,
        "price_retail_avg": 1437.5,
        "prev_day_avg": 950.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 475
          },
          {
            "date": "2026-12-10",
            "price": 525
          },
          {
            "date": "2026-12-11",
            "price": 525
          },
          {
            "date": "2026-12-12",
            "price": 725
          },
          {
            "date": "2026-12-13",
            "price": 825
          },
          {
            "date": "2026-12-14",
            "price": 875
          },
          {
            "date": "2026-12-15",
            "price": 800
          },
          {
            "date": "2026-12-16",
            "price": 900
          },
          {
            "date": "2026-12-17",
            "price": 925
          },
          {
            "date": "2026-12-18",
            "price": 925
          },
          {
            "date": "2026-12-19",
            "price": 900
          },
          {
            "date": "2026-12-20",
            "price": 1050
          },
          {
            "date": "2026-12-21",
            "price": 950
          },
          {
            "date": "2026-12-22",
            "price": 1150
          }
        ]
      },
      {
        "market_id": "nuwaraeliya",
        "market_name_si": "නුවරඑළිය",
        "market_name_en": "Nuwara Eliya",
        "price_min": 1100.0,
        "price_max": 1200.0,
        "price_avg": 1150.0,
        "price_retail_avg": 1437.5,
        "prev_day_avg": 1050.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 480
          },
          {
            "date": "2026-12-10",
            "price": 560
          },
          {
            "date": "2026-12-11",
            "price": 665
          },
          {
            "date": "2026-12-12",
            "price": 680
          },
          {
            "date": "2026-12-13",
            "price": 775
          },
          {
            "date": "2026-12-14",
            "price": 775
          },
          {
            "date": "2026-12-15",
            "price": 780
          },
          {
            "date": "2026-12-16",
            "price": 800
          },
          {
            "date": "2026-12-17",
            "price": 780
          },
          {
            "date": "2026-12-18",
            "price": 775
          },
          {
            "date": "2026-12-19",
            "price": 875
          },
          {
            "date": "2026-12-20",
            "price": 860
          },
          {
            "date": "2026-12-21",
            "price": 1050
          },
          {
            "date": "2026-12-22",
            "price": 1150
          }
        ]
      },
      {
        "market_id": "meegoda",
        "market_name_si": "මීගොඩ",
        "market_name_en": "Meegoda",
        "price_min": 1400.0,
        "price_max": 1550.0,
        "price_avg": 1475.0,
        "price_retail_avg": 1843.75,
        "prev_day_avg": 1225.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 21",
        "reported_date": "2026-12-21",
        "history": [
          {
            "date": "2026-12-08",
            "price": 480
          },
          {
            "date": "2026-12-09",
            "price": 605
          },
          {
            "date": "2026-12-10",
            "price": 650
          },
          {
            "date": "2026-12-11",
            "price": 775
          },
          {
            "date": "2026-12-12",
            "price": 925
          },
          {
            "date": "2026-12-13",
            "price": 1050
          },
          {
            "date": "2026-12-14",
            "price": 925
          },
          {
            "date": "2026-12-15",
            "price": 850
          },
          {
            "date": "2026-12-16",
            "price": 900
          },
          {
            "date": "2026-12-17",
            "price": 950
          },
          {
            "date": "2026-12-18",
            "price": 925
          },
          {
            "date": "2026-12-19",
            "price": 975
          },
          {
            "date": "2026-12-20",
            "price": 1225
          },
          {
            "date": "2026-12-21",
            "price": 1475
          }
        ]
      },
      {
        "market_id": "thambuttegama",
        "market_name_si": "තඹුත්තේගම",
        "market_name_en": "Thambuttegama",
        "price_min": 800.0,
        "price_max": 850.0,
        "price_avg": 825.0,
        "price_retail_avg": 1031.25,
        "prev_day_avg": 840.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 325
          },
          {
            "date": "2026-12-10",
            "price": 390
          },
          {
            "date": "2026-12-11",
            "price": 425
          },
          {
            "date": "2026-12-12",
            "price": 725
          },
          {
            "date": "2026-12-13",
            "price": 685
          },
          {
            "date": "2026-12-14",
            "price": 700
          },
          {
            "date": "2026-12-15",
            "price": 590
          },
          {
            "date": "2026-12-16",
            "price": 575
          },
          {
            "date": "2026-12-17",
            "price": 665
          },
          {
            "date": "2026-12-18",
            "price": 655
          },
          {
            "date": "2026-12-19",
            "price": 625
          },
          {
            "date": "2026-12-20",
            "price": 895
          },
          {
            "date": "2026-12-21",
            "price": 840
          },
          {
            "date": "2026-12-22",
            "price": 825
          }
        ]
      },
      {
        "market_id": "bandarawela",
        "market_name_si": "බණ්ඩාරවෙල",
        "market_name_en": "Bandarawela",
        "price_min": 900.0,
        "price_max": 1000.0,
        "price_avg": 950.0,
        "price_retail_avg": 1187.5,
        "prev_day_avg": 1015.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-06",
            "price": 305
          },
          {
            "date": "2026-12-08",
            "price": 405
          },
          {
            "date": "2026-12-09",
            "price": 475
          },
          {
            "date": "2026-12-10",
            "price": 595
          },
          {
            "date": "2026-12-11",
            "price": 625
          },
          {
            "date": "2026-12-12",
            "price": 950
          },
          {
            "date": "2026-12-13",
            "price": 900
          },
          {
            "date": "2026-12-15",
            "price": 740
          },
          {
            "date": "2026-12-16",
            "price": 750
          },
          {
            "date": "2026-12-17",
            "price": 825
          },
          {
            "date": "2026-12-18",
            "price": 790
          },
          {
            "date": "2026-12-19",
            "price": 925
          },
          {
            "date": "2026-12-20",
            "price": 1015
          },
          {
            "date": "2026-12-22",
            "price": 950
          }
        ]
      },
      {
        "market_id": "veyangoda",
        "market_name_si": "වෑයන්ගොඩ",
        "market_name_en": "Veyangoda",
        "price_min": 1150.0,
        "price_max": 1300.0,
        "price_avg": 1225.0,
        "price_retail_avg": 1531.25,
        "prev_day_avg": 1150.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 21",
        "reported_date": "2026-12-21",
        "history": [
          {
            "date": "2026-12-08",
            "price": 455
          },
          {
            "date": "2026-12-09",
            "price": 575
          },
          {
            "date": "2026-12-10",
            "price": 675
          },
          {
            "date": "2026-12-11",
            "price": 745
          },
          {
            "date": "2026-12-12",
            "price": 950
          },
          {
            "date": "2026-12-13",
            "price": 1025
          },
          {
            "date": "2026-12-14",
            "price": 950
          },
          {
            "date": "2026-12-15",
            "price": 900
          },
          {
            "date": "2026-12-16",
            "price": 925
          },
          {
            "date": "2026-12-17",
            "price": 925
          },
          {
            "date": "2026-12-18",
            "price": 905
          },
          {
            "date": "2026-12-19",
            "price": 1000
          },
          {
            "date": "2026-12-20",
            "price": 1150
          },
          {
            "date": "2026-12-21",
            "price": 1225
          }
        ]
      },
      {
        "market_id": "keppetipola",
        "market_name_si": "කැප්පෙටිපොළ",
        "market_name_en": "Keppetipola",
        "price_min": 1000.0,
        "price_max": 1100.0,
        "price_avg": 1050.0,
        "price_retail_avg": 1312.5,
        "prev_day_avg": 1050.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 462
          },
          {
            "date": "2026-12-10",
            "price": 575
          },
          {
            "date": "2026-12-11",
            "price": 675
          },
          {
            "date": "2026-12-12",
            "price": 675
          },
          {
            "date": "2026-12-13",
            "price": 875
          },
          {
            "date": "2026-12-14",
            "price": 750
          },
          {
            "date": "2026-12-15",
            "price": 750
          },
          {
            "date": "2026-12-16",
            "price": 725
          },
          {
            "date": "2026-12-17",
            "price": 725
          },
          {
            "date": "2026-12-18",
            "price": 725
          },
          {
            "date": "2026-12-19",
            "price": 850
          },
          {
            "date": "2026-12-20",
            "price": 1050
          },
          {
            "date": "2026-12-21",
            "price": 1050
          },
          {
            "date": "2026-12-22",
            "price": 1050
          }
        ]
      }
    ],
    "history": [
      {
        "date": "2026-12-17",
        "price": 705,
        "date_si": "දෙසැම්බර් 17"
      },
      {
        "date": "2026-12-18",
        "price": 675,
        "date_si": "දෙසැම්බර් 18"
      },
      {
        "date": "2026-12-21",
        "price": 1025,
        "date_si": "දෙසැම්බර් 21"
      },
      {
        "date": "2026-12-22",
        "price": 1000,
        "date_si": "දෙසැම්බර් 22"
      },
      {
        "date": "2026-12-23",
        "price": 950,
        "date_si": "දෙසැම්බර් 23"
      },
      {
        "date": "2026-12-28",
        "price": 675,
        "date_si": "දෙසැම්බර් 28"
      },
      {
        "date": "2026-12-29",
        "price": 615,
        "date_si": "අද (දෙසැම්බර් 29)"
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
    "description_en": "Mostly Nuwara Eliya produce.",
    "description_ta": "பெரும்பாலும் நுவரெலியா விளைபொருள்.",
    "prices": [
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 450.0,
        "price_max": 500.0,
        "price_avg": 475.0,
        "price_retail_avg": 593.75,
        "prev_day_avg": 615,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "product_name": "Leeks",
        "reported_at": "අද (දෙසැම්බර් 29)",
        "reported_date": "2026-12-29",
        "history": [
          {
            "date": "2026-12-05",
            "price": 335
          },
          {
            "date": "2026-12-07",
            "price": 315
          },
          {
            "date": "2026-12-08",
            "price": 315
          },
          {
            "date": "2026-12-10",
            "price": 415
          },
          {
            "date": "2026-12-11",
            "price": 350
          },
          {
            "date": "2026-12-15",
            "price": 425
          },
          {
            "date": "2026-12-16",
            "price": 405
          },
          {
            "date": "2026-12-17",
            "price": 465
          },
          {
            "date": "2026-12-18",
            "price": 325
          },
          {
            "date": "2026-12-21",
            "price": 375
          },
          {
            "date": "2026-12-22",
            "price": 410
          },
          {
            "date": "2026-12-23",
            "price": 605
          },
          {
            "date": "2026-12-28",
            "price": 615
          },
          {
            "date": "2026-12-29",
            "price": 475
          }
        ]
      },
      {
        "market_id": "peliyagoda",
        "market_name_si": "පෑලියගොඩ (මැනිං වෙළඳපොල)",
        "market_name_en": "Peliyagoda",
        "price_min": 450.0,
        "price_max": 500.0,
        "price_avg": 475.0,
        "price_retail_avg": 593.75,
        "prev_day_avg": 365.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 235
          },
          {
            "date": "2026-12-10",
            "price": 325
          },
          {
            "date": "2026-12-11",
            "price": 375
          },
          {
            "date": "2026-12-12",
            "price": 375
          },
          {
            "date": "2026-12-13",
            "price": 375
          },
          {
            "date": "2026-12-14",
            "price": 325
          },
          {
            "date": "2026-12-15",
            "price": 375
          },
          {
            "date": "2026-12-16",
            "price": 325
          },
          {
            "date": "2026-12-17",
            "price": 325
          },
          {
            "date": "2026-12-18",
            "price": 325
          },
          {
            "date": "2026-12-19",
            "price": 310
          },
          {
            "date": "2026-12-20",
            "price": 375
          },
          {
            "date": "2026-12-21",
            "price": 365
          },
          {
            "date": "2026-12-22",
            "price": 475
          }
        ]
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 430.0,
        "price_max": 450.0,
        "price_avg": 440.0,
        "price_retail_avg": 550.0,
        "prev_day_avg": 410.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 375
          },
          {
            "date": "2026-12-10",
            "price": 365
          },
          {
            "date": "2026-12-11",
            "price": 425
          },
          {
            "date": "2026-12-12",
            "price": 375
          },
          {
            "date": "2026-12-13",
            "price": 365
          },
          {
            "date": "2026-12-14",
            "price": 390
          },
          {
            "date": "2026-12-15",
            "price": 340
          },
          {
            "date": "2026-12-16",
            "price": 365
          },
          {
            "date": "2026-12-17",
            "price": 390
          },
          {
            "date": "2026-12-18",
            "price": 365
          },
          {
            "date": "2026-12-19",
            "price": 340
          },
          {
            "date": "2026-12-20",
            "price": 425
          },
          {
            "date": "2026-12-21",
            "price": 410
          },
          {
            "date": "2026-12-22",
            "price": 440
          }
        ]
      },
      {
        "market_id": "nuwaraeliya",
        "market_name_si": "නුවරඑළිය",
        "market_name_en": "Nuwara Eliya",
        "price_min": 360.0,
        "price_max": 380.0,
        "price_avg": 370.0,
        "price_retail_avg": 462.5,
        "prev_day_avg": 340.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 295
          },
          {
            "date": "2026-12-10",
            "price": 320
          },
          {
            "date": "2026-12-11",
            "price": 320
          },
          {
            "date": "2026-12-12",
            "price": 325
          },
          {
            "date": "2026-12-13",
            "price": 325
          },
          {
            "date": "2026-12-14",
            "price": 325
          },
          {
            "date": "2026-12-15",
            "price": 320
          },
          {
            "date": "2026-12-16",
            "price": 320
          },
          {
            "date": "2026-12-17",
            "price": 300
          },
          {
            "date": "2026-12-18",
            "price": 300
          },
          {
            "date": "2026-12-19",
            "price": 295
          },
          {
            "date": "2026-12-20",
            "price": 320
          },
          {
            "date": "2026-12-21",
            "price": 340
          },
          {
            "date": "2026-12-22",
            "price": 370
          }
        ]
      },
      {
        "market_id": "meegoda",
        "market_name_si": "මීගොඩ",
        "market_name_en": "Meegoda",
        "price_min": 350.0,
        "price_max": 400.0,
        "price_avg": 375.0,
        "price_retail_avg": 468.75,
        "prev_day_avg": 350.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 21",
        "reported_date": "2026-12-21",
        "history": [
          {
            "date": "2026-12-08",
            "price": 340
          },
          {
            "date": "2026-12-09",
            "price": 360
          },
          {
            "date": "2026-12-10",
            "price": 385
          },
          {
            "date": "2026-12-11",
            "price": 355
          },
          {
            "date": "2026-12-12",
            "price": 365
          },
          {
            "date": "2026-12-13",
            "price": 365
          },
          {
            "date": "2026-12-14",
            "price": 345
          },
          {
            "date": "2026-12-15",
            "price": 335
          },
          {
            "date": "2026-12-16",
            "price": 365
          },
          {
            "date": "2026-12-17",
            "price": 335
          },
          {
            "date": "2026-12-18",
            "price": 330
          },
          {
            "date": "2026-12-19",
            "price": 355
          },
          {
            "date": "2026-12-20",
            "price": 350
          },
          {
            "date": "2026-12-21",
            "price": 375
          }
        ]
      },
      {
        "market_id": "thambuttegama",
        "market_name_si": "තඹුත්තේගම",
        "market_name_en": "Thambuttegama",
        "price_min": 320.0,
        "price_max": 380.0,
        "price_avg": 350.0,
        "price_retail_avg": 437.5,
        "prev_day_avg": 330.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 350
          },
          {
            "date": "2026-12-10",
            "price": 355
          },
          {
            "date": "2026-12-11",
            "price": 345
          },
          {
            "date": "2026-12-12",
            "price": 355
          },
          {
            "date": "2026-12-13",
            "price": 340
          },
          {
            "date": "2026-12-14",
            "price": 355
          },
          {
            "date": "2026-12-15",
            "price": 330
          },
          {
            "date": "2026-12-16",
            "price": 350
          },
          {
            "date": "2026-12-17",
            "price": 350
          },
          {
            "date": "2026-12-18",
            "price": 330
          },
          {
            "date": "2026-12-19",
            "price": 330
          },
          {
            "date": "2026-12-20",
            "price": 325
          },
          {
            "date": "2026-12-21",
            "price": 330
          },
          {
            "date": "2026-12-22",
            "price": 350
          }
        ]
      },
      {
        "market_id": "bandarawela",
        "market_name_si": "බණ්ඩාරවෙල",
        "market_name_en": "Bandarawela",
        "price_min": 360.0,
        "price_max": 380.0,
        "price_avg": 370.0,
        "price_retail_avg": 462.5,
        "prev_day_avg": 330.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-06",
            "price": 290
          },
          {
            "date": "2026-12-08",
            "price": 310
          },
          {
            "date": "2026-12-09",
            "price": 290
          },
          {
            "date": "2026-12-10",
            "price": 310
          },
          {
            "date": "2026-12-11",
            "price": 315
          },
          {
            "date": "2026-12-12",
            "price": 320
          },
          {
            "date": "2026-12-13",
            "price": 325
          },
          {
            "date": "2026-12-15",
            "price": 325
          },
          {
            "date": "2026-12-16",
            "price": 310
          },
          {
            "date": "2026-12-17",
            "price": 290
          },
          {
            "date": "2026-12-18",
            "price": 300
          },
          {
            "date": "2026-12-19",
            "price": 305
          },
          {
            "date": "2026-12-20",
            "price": 330
          },
          {
            "date": "2026-12-22",
            "price": 370
          }
        ]
      },
      {
        "market_id": "veyangoda",
        "market_name_si": "වෑයන්ගොඩ",
        "market_name_en": "Veyangoda",
        "price_min": 360.0,
        "price_max": 380.0,
        "price_avg": 370.0,
        "price_retail_avg": 462.5,
        "prev_day_avg": 360.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 21",
        "reported_date": "2026-12-21",
        "history": [
          {
            "date": "2026-12-08",
            "price": 355
          },
          {
            "date": "2026-12-09",
            "price": 365
          },
          {
            "date": "2026-12-10",
            "price": 380
          },
          {
            "date": "2026-12-11",
            "price": 370
          },
          {
            "date": "2026-12-12",
            "price": 370
          },
          {
            "date": "2026-12-13",
            "price": 365
          },
          {
            "date": "2026-12-14",
            "price": 370
          },
          {
            "date": "2026-12-15",
            "price": 350
          },
          {
            "date": "2026-12-16",
            "price": 370
          },
          {
            "date": "2026-12-17",
            "price": 360
          },
          {
            "date": "2026-12-18",
            "price": 340
          },
          {
            "date": "2026-12-19",
            "price": 360
          },
          {
            "date": "2026-12-20",
            "price": 360
          },
          {
            "date": "2026-12-21",
            "price": 370
          }
        ]
      },
      {
        "market_id": "keppetipola",
        "market_name_si": "කැප්පෙටිපොළ",
        "market_name_en": "Keppetipola",
        "price_min": 350.0,
        "price_max": 420.0,
        "price_avg": 385.0,
        "price_retail_avg": 481.25,
        "prev_day_avg": 325.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 305
          },
          {
            "date": "2026-12-10",
            "price": 315
          },
          {
            "date": "2026-12-11",
            "price": 282
          },
          {
            "date": "2026-12-12",
            "price": 282
          },
          {
            "date": "2026-12-13",
            "price": 275
          },
          {
            "date": "2026-12-14",
            "price": 282
          },
          {
            "date": "2026-12-15",
            "price": 275
          },
          {
            "date": "2026-12-16",
            "price": 325
          },
          {
            "date": "2026-12-17",
            "price": 275
          },
          {
            "date": "2026-12-18",
            "price": 292
          },
          {
            "date": "2026-12-19",
            "price": 325
          },
          {
            "date": "2026-12-20",
            "price": 325
          },
          {
            "date": "2026-12-21",
            "price": 325
          },
          {
            "date": "2026-12-22",
            "price": 385
          }
        ]
      }
    ],
    "history": [
      {
        "date": "2026-12-17",
        "price": 465,
        "date_si": "දෙසැම්බර් 17"
      },
      {
        "date": "2026-12-18",
        "price": 325,
        "date_si": "දෙසැම්බර් 18"
      },
      {
        "date": "2026-12-21",
        "price": 375,
        "date_si": "දෙසැම්බර් 21"
      },
      {
        "date": "2026-12-22",
        "price": 410,
        "date_si": "දෙසැම්බර් 22"
      },
      {
        "date": "2026-12-23",
        "price": 605,
        "date_si": "දෙසැම්බර් 23"
      },
      {
        "date": "2026-12-28",
        "price": 615,
        "date_si": "දෙසැම්බර් 28"
      },
      {
        "date": "2026-12-29",
        "price": 475,
        "date_si": "අද (දෙසැම්බර් 29)"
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
    "description_en": "Sent to the central markets from Nuwara Eliya and Bandarawela.",
    "description_ta": "நுவரெலியா மற்றும் பண்டாரவளையிலிருந்து மத்திய சந்தைகளுக்கு அனுப்பப்படுகிறது.",
    "prices": [
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 180.0,
        "price_max": 250.0,
        "price_avg": 215.0,
        "price_retail_avg": 268.75,
        "prev_day_avg": 275,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "product_name": "Cabbage",
        "reported_at": "අද (දෙසැම්බර් 29)",
        "reported_date": "2026-12-29",
        "history": [
          {
            "date": "2026-12-05",
            "price": 475
          },
          {
            "date": "2026-12-07",
            "price": 400
          },
          {
            "date": "2026-12-08",
            "price": 350
          },
          {
            "date": "2026-12-10",
            "price": 450
          },
          {
            "date": "2026-12-11",
            "price": 425
          },
          {
            "date": "2026-12-15",
            "price": 475
          },
          {
            "date": "2026-12-16",
            "price": 475
          },
          {
            "date": "2026-12-17",
            "price": 450
          },
          {
            "date": "2026-12-18",
            "price": 450
          },
          {
            "date": "2026-12-21",
            "price": 525
          },
          {
            "date": "2026-12-22",
            "price": 525
          },
          {
            "date": "2026-12-23",
            "price": 425
          },
          {
            "date": "2026-12-28",
            "price": 275
          },
          {
            "date": "2026-12-29",
            "price": 215
          }
        ]
      },
      {
        "market_id": "peliyagoda",
        "market_name_si": "පෑලියගොඩ (මැනිං වෙළඳපොල)",
        "market_name_en": "Peliyagoda",
        "price_min": 550.0,
        "price_max": 600.0,
        "price_avg": 575.0,
        "price_retail_avg": 718.75,
        "prev_day_avg": 525.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 425
          },
          {
            "date": "2026-12-10",
            "price": 475
          },
          {
            "date": "2026-12-11",
            "price": 425
          },
          {
            "date": "2026-12-12",
            "price": 380
          },
          {
            "date": "2026-12-13",
            "price": 475
          },
          {
            "date": "2026-12-14",
            "price": 380
          },
          {
            "date": "2026-12-15",
            "price": 465
          },
          {
            "date": "2026-12-16",
            "price": 525
          },
          {
            "date": "2026-12-17",
            "price": 475
          },
          {
            "date": "2026-12-18",
            "price": 525
          },
          {
            "date": "2026-12-19",
            "price": 475
          },
          {
            "date": "2026-12-20",
            "price": 525
          },
          {
            "date": "2026-12-21",
            "price": 525
          },
          {
            "date": "2026-12-22",
            "price": 575
          }
        ]
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 570.0,
        "price_max": 580.0,
        "price_avg": 575.0,
        "price_retail_avg": 718.75,
        "prev_day_avg": 545.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 545
          },
          {
            "date": "2026-12-10",
            "price": 545
          },
          {
            "date": "2026-12-11",
            "price": 510
          },
          {
            "date": "2026-12-12",
            "price": 475
          },
          {
            "date": "2026-12-13",
            "price": 410
          },
          {
            "date": "2026-12-14",
            "price": 425
          },
          {
            "date": "2026-12-15",
            "price": 425
          },
          {
            "date": "2026-12-16",
            "price": 445
          },
          {
            "date": "2026-12-17",
            "price": 515
          },
          {
            "date": "2026-12-18",
            "price": 525
          },
          {
            "date": "2026-12-19",
            "price": 525
          },
          {
            "date": "2026-12-20",
            "price": 525
          },
          {
            "date": "2026-12-21",
            "price": 545
          },
          {
            "date": "2026-12-22",
            "price": 575
          }
        ]
      },
      {
        "market_id": "nuwaraeliya",
        "market_name_si": "නුවරඑළිය",
        "market_name_en": "Nuwara Eliya",
        "price_min": 520.0,
        "price_max": 540.0,
        "price_avg": 530.0,
        "price_retail_avg": 662.5,
        "prev_day_avg": 530.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 440
          },
          {
            "date": "2026-12-10",
            "price": 470
          },
          {
            "date": "2026-12-11",
            "price": 470
          },
          {
            "date": "2026-12-12",
            "price": 470
          },
          {
            "date": "2026-12-13",
            "price": 470
          },
          {
            "date": "2026-12-14",
            "price": 470
          },
          {
            "date": "2026-12-15",
            "price": 470
          },
          {
            "date": "2026-12-16",
            "price": 470
          },
          {
            "date": "2026-12-17",
            "price": 470
          },
          {
            "date": "2026-12-18",
            "price": 470
          },
          {
            "date": "2026-12-19",
            "price": 455
          },
          {
            "date": "2026-12-20",
            "price": 490
          },
          {
            "date": "2026-12-21",
            "price": 530
          },
          {
            "date": "2026-12-22",
            "price": 530
          }
        ]
      },
      {
        "market_id": "meegoda",
        "market_name_si": "මීගොඩ",
        "market_name_en": "Meegoda",
        "price_min": 550.0,
        "price_max": 620.0,
        "price_avg": 585.0,
        "price_retail_avg": 731.25,
        "prev_day_avg": 580.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 21",
        "reported_date": "2026-12-21",
        "history": [
          {
            "date": "2026-12-08",
            "price": 495
          },
          {
            "date": "2026-12-09",
            "price": 525
          },
          {
            "date": "2026-12-10",
            "price": 560
          },
          {
            "date": "2026-12-11",
            "price": 485
          },
          {
            "date": "2026-12-12",
            "price": 540
          },
          {
            "date": "2026-12-13",
            "price": 535
          },
          {
            "date": "2026-12-14",
            "price": 545
          },
          {
            "date": "2026-12-15",
            "price": 540
          },
          {
            "date": "2026-12-16",
            "price": 485
          },
          {
            "date": "2026-12-17",
            "price": 485
          },
          {
            "date": "2026-12-18",
            "price": 500
          },
          {
            "date": "2026-12-19",
            "price": 535
          },
          {
            "date": "2026-12-20",
            "price": 580
          },
          {
            "date": "2026-12-21",
            "price": 585
          }
        ]
      },
      {
        "market_id": "thambuttegama",
        "market_name_si": "තඹුත්තේගම",
        "market_name_en": "Thambuttegama",
        "price_min": 450.0,
        "price_max": 500.0,
        "price_avg": 475.0,
        "price_retail_avg": 593.75,
        "prev_day_avg": 495.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 430
          },
          {
            "date": "2026-12-10",
            "price": 425
          },
          {
            "date": "2026-12-11",
            "price": 430
          },
          {
            "date": "2026-12-12",
            "price": 425
          },
          {
            "date": "2026-12-13",
            "price": 440
          },
          {
            "date": "2026-12-14",
            "price": 470
          },
          {
            "date": "2026-12-15",
            "price": 515
          },
          {
            "date": "2026-12-16",
            "price": 490
          },
          {
            "date": "2026-12-17",
            "price": 505
          },
          {
            "date": "2026-12-18",
            "price": 485
          },
          {
            "date": "2026-12-19",
            "price": 520
          },
          {
            "date": "2026-12-20",
            "price": 475
          },
          {
            "date": "2026-12-21",
            "price": 495
          },
          {
            "date": "2026-12-22",
            "price": 475
          }
        ]
      },
      {
        "market_id": "bandarawela",
        "market_name_si": "බණ්ඩාරවෙල",
        "market_name_en": "Bandarawela",
        "price_min": 450.0,
        "price_max": 500.0,
        "price_avg": 475.0,
        "price_retail_avg": 593.75,
        "prev_day_avg": 450.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-06",
            "price": 310
          },
          {
            "date": "2026-12-08",
            "price": 390
          },
          {
            "date": "2026-12-09",
            "price": 415
          },
          {
            "date": "2026-12-10",
            "price": 440
          },
          {
            "date": "2026-12-11",
            "price": 400
          },
          {
            "date": "2026-12-12",
            "price": 405
          },
          {
            "date": "2026-12-13",
            "price": 375
          },
          {
            "date": "2026-12-15",
            "price": 375
          },
          {
            "date": "2026-12-16",
            "price": 375
          },
          {
            "date": "2026-12-17",
            "price": 410
          },
          {
            "date": "2026-12-18",
            "price": 395
          },
          {
            "date": "2026-12-19",
            "price": 420
          },
          {
            "date": "2026-12-20",
            "price": 450
          },
          {
            "date": "2026-12-22",
            "price": 475
          }
        ]
      },
      {
        "market_id": "veyangoda",
        "market_name_si": "වෑයන්ගොඩ",
        "market_name_en": "Veyangoda",
        "price_min": 480.0,
        "price_max": 550.0,
        "price_avg": 515.0,
        "price_retail_avg": 643.75,
        "prev_day_avg": 555.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 21",
        "reported_date": "2026-12-21",
        "history": [
          {
            "date": "2026-12-08",
            "price": 465
          },
          {
            "date": "2026-12-09",
            "price": 505
          },
          {
            "date": "2026-12-10",
            "price": 550
          },
          {
            "date": "2026-12-11",
            "price": 520
          },
          {
            "date": "2026-12-12",
            "price": 545
          },
          {
            "date": "2026-12-13",
            "price": 510
          },
          {
            "date": "2026-12-14",
            "price": 505
          },
          {
            "date": "2026-12-15",
            "price": 505
          },
          {
            "date": "2026-12-16",
            "price": 500
          },
          {
            "date": "2026-12-17",
            "price": 510
          },
          {
            "date": "2026-12-18",
            "price": 485
          },
          {
            "date": "2026-12-19",
            "price": 500
          },
          {
            "date": "2026-12-20",
            "price": 555
          },
          {
            "date": "2026-12-21",
            "price": 515
          }
        ]
      },
      {
        "market_id": "keppetipola",
        "market_name_si": "කැප්පෙටිපොළ",
        "market_name_en": "Keppetipola",
        "price_min": 450.0,
        "price_max": 500.0,
        "price_avg": 475.0,
        "price_retail_avg": 593.75,
        "prev_day_avg": 445.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 425
          },
          {
            "date": "2026-12-10",
            "price": 425
          },
          {
            "date": "2026-12-11",
            "price": 335
          },
          {
            "date": "2026-12-12",
            "price": 375
          },
          {
            "date": "2026-12-13",
            "price": 400
          },
          {
            "date": "2026-12-14",
            "price": 375
          },
          {
            "date": "2026-12-15",
            "price": 375
          },
          {
            "date": "2026-12-16",
            "price": 425
          },
          {
            "date": "2026-12-17",
            "price": 385
          },
          {
            "date": "2026-12-18",
            "price": 425
          },
          {
            "date": "2026-12-19",
            "price": 410
          },
          {
            "date": "2026-12-20",
            "price": 450
          },
          {
            "date": "2026-12-21",
            "price": 445
          },
          {
            "date": "2026-12-22",
            "price": 475
          }
        ]
      }
    ],
    "history": [
      {
        "date": "2026-12-17",
        "price": 450,
        "date_si": "දෙසැම්බර් 17"
      },
      {
        "date": "2026-12-18",
        "price": 450,
        "date_si": "දෙසැම්බර් 18"
      },
      {
        "date": "2026-12-21",
        "price": 525,
        "date_si": "දෙසැම්බර් 21"
      },
      {
        "date": "2026-12-22",
        "price": 525,
        "date_si": "දෙසැම්බර් 22"
      },
      {
        "date": "2026-12-23",
        "price": 425,
        "date_si": "දෙසැම්බර් 23"
      },
      {
        "date": "2026-12-28",
        "price": 275,
        "date_si": "දෙසැම්බර් 28"
      },
      {
        "date": "2026-12-29",
        "price": 215,
        "date_si": "අද (දෙසැම්බර් 29)"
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
    "description_en": "Grown in the Anuradhapura, Kurunegala and Monaragala areas.",
    "description_ta": "அனுராதபுரம், குருநாகல் மற்றும் மொனராகலை பகுதிகளில் விளைவிக்கப்படுகிறது.",
    "prices": [
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 550.0,
        "price_max": 600.0,
        "price_avg": 575.0,
        "price_retail_avg": 718.75,
        "prev_day_avg": 725,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "product_name": "Brinjal",
        "reported_at": "අද (දෙසැම්බර් 29)",
        "reported_date": "2026-12-29",
        "history": [
          {
            "date": "2026-12-05",
            "price": 255
          },
          {
            "date": "2026-12-07",
            "price": 285
          },
          {
            "date": "2026-12-08",
            "price": 240
          },
          {
            "date": "2026-12-10",
            "price": 380
          },
          {
            "date": "2026-12-11",
            "price": 375
          },
          {
            "date": "2026-12-15",
            "price": 395
          },
          {
            "date": "2026-12-16",
            "price": 500
          },
          {
            "date": "2026-12-17",
            "price": 575
          },
          {
            "date": "2026-12-18",
            "price": 425
          },
          {
            "date": "2026-12-21",
            "price": 550
          },
          {
            "date": "2026-12-22",
            "price": 575
          },
          {
            "date": "2026-12-23",
            "price": 550
          },
          {
            "date": "2026-12-28",
            "price": 725
          },
          {
            "date": "2026-12-29",
            "price": 575
          }
        ]
      },
      {
        "market_id": "peliyagoda",
        "market_name_si": "පෑලියගොඩ (මැනිං වෙළඳපොල)",
        "market_name_en": "Peliyagoda",
        "price_min": 600.0,
        "price_max": 700.0,
        "price_avg": 650.0,
        "price_retail_avg": 812.5,
        "prev_day_avg": 525.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 250
          },
          {
            "date": "2026-12-10",
            "price": 250
          },
          {
            "date": "2026-12-11",
            "price": 250
          },
          {
            "date": "2026-12-12",
            "price": 400
          },
          {
            "date": "2026-12-13",
            "price": 450
          },
          {
            "date": "2026-12-14",
            "price": 450
          },
          {
            "date": "2026-12-15",
            "price": 450
          },
          {
            "date": "2026-12-16",
            "price": 500
          },
          {
            "date": "2026-12-17",
            "price": 500
          },
          {
            "date": "2026-12-18",
            "price": 550
          },
          {
            "date": "2026-12-19",
            "price": 550
          },
          {
            "date": "2026-12-20",
            "price": 550
          },
          {
            "date": "2026-12-21",
            "price": 525
          },
          {
            "date": "2026-12-22",
            "price": 650
          }
        ]
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 520.0,
        "price_max": 550.0,
        "price_avg": 535.0,
        "price_retail_avg": 668.75,
        "prev_day_avg": 525.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 265
          },
          {
            "date": "2026-12-10",
            "price": 265
          },
          {
            "date": "2026-12-11",
            "price": 285
          },
          {
            "date": "2026-12-12",
            "price": 325
          },
          {
            "date": "2026-12-13",
            "price": 335
          },
          {
            "date": "2026-12-14",
            "price": 335
          },
          {
            "date": "2026-12-15",
            "price": 415
          },
          {
            "date": "2026-12-16",
            "price": 460
          },
          {
            "date": "2026-12-17",
            "price": 515
          },
          {
            "date": "2026-12-18",
            "price": 475
          },
          {
            "date": "2026-12-19",
            "price": 515
          },
          {
            "date": "2026-12-20",
            "price": 515
          },
          {
            "date": "2026-12-21",
            "price": 525
          },
          {
            "date": "2026-12-22",
            "price": 535
          }
        ]
      },
      {
        "market_id": "meegoda",
        "market_name_si": "මීගොඩ",
        "market_name_en": "Meegoda",
        "price_min": 500.0,
        "price_max": 620.0,
        "price_avg": 560.0,
        "price_retail_avg": 700.0,
        "prev_day_avg": 550.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 21",
        "reported_date": "2026-12-21",
        "history": [
          {
            "date": "2026-12-08",
            "price": 225
          },
          {
            "date": "2026-12-09",
            "price": 260
          },
          {
            "date": "2026-12-10",
            "price": 280
          },
          {
            "date": "2026-12-11",
            "price": 335
          },
          {
            "date": "2026-12-12",
            "price": 340
          },
          {
            "date": "2026-12-13",
            "price": 425
          },
          {
            "date": "2026-12-14",
            "price": 440
          },
          {
            "date": "2026-12-15",
            "price": 530
          },
          {
            "date": "2026-12-16",
            "price": 525
          },
          {
            "date": "2026-12-17",
            "price": 530
          },
          {
            "date": "2026-12-18",
            "price": 515
          },
          {
            "date": "2026-12-19",
            "price": 535
          },
          {
            "date": "2026-12-20",
            "price": 550
          },
          {
            "date": "2026-12-21",
            "price": 560
          }
        ]
      },
      {
        "market_id": "thambuttegama",
        "market_name_si": "තඹුත්තේගම",
        "market_name_en": "Thambuttegama",
        "price_min": 550.0,
        "price_max": 600.0,
        "price_avg": 575.0,
        "price_retail_avg": 718.75,
        "prev_day_avg": 525.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 265
          },
          {
            "date": "2026-12-10",
            "price": 325
          },
          {
            "date": "2026-12-11",
            "price": 355
          },
          {
            "date": "2026-12-12",
            "price": 430
          },
          {
            "date": "2026-12-13",
            "price": 475
          },
          {
            "date": "2026-12-14",
            "price": 475
          },
          {
            "date": "2026-12-15",
            "price": 525
          },
          {
            "date": "2026-12-16",
            "price": 525
          },
          {
            "date": "2026-12-17",
            "price": 490
          },
          {
            "date": "2026-12-18",
            "price": 525
          },
          {
            "date": "2026-12-19",
            "price": 530
          },
          {
            "date": "2026-12-20",
            "price": 540
          },
          {
            "date": "2026-12-21",
            "price": 525
          },
          {
            "date": "2026-12-22",
            "price": 575
          }
        ]
      },
      {
        "market_id": "bandarawela",
        "market_name_si": "බණ්ඩාරවෙල",
        "market_name_en": "Bandarawela",
        "price_min": 480.0,
        "price_max": 530.0,
        "price_avg": 505.0,
        "price_retail_avg": 631.25,
        "prev_day_avg": 500.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-06",
            "price": 225
          },
          {
            "date": "2026-12-08",
            "price": 195
          },
          {
            "date": "2026-12-09",
            "price": 220
          },
          {
            "date": "2026-12-10",
            "price": 260
          },
          {
            "date": "2026-12-11",
            "price": 255
          },
          {
            "date": "2026-12-12",
            "price": 325
          },
          {
            "date": "2026-12-13",
            "price": 350
          },
          {
            "date": "2026-12-15",
            "price": 405
          },
          {
            "date": "2026-12-16",
            "price": 475
          },
          {
            "date": "2026-12-17",
            "price": 440
          },
          {
            "date": "2026-12-18",
            "price": 445
          },
          {
            "date": "2026-12-19",
            "price": 475
          },
          {
            "date": "2026-12-20",
            "price": 500
          },
          {
            "date": "2026-12-22",
            "price": 505
          }
        ]
      },
      {
        "market_id": "veyangoda",
        "market_name_si": "වෑයන්ගොඩ",
        "market_name_en": "Veyangoda",
        "price_min": 550.0,
        "price_max": 580.0,
        "price_avg": 565.0,
        "price_retail_avg": 706.25,
        "prev_day_avg": 575.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 21",
        "reported_date": "2026-12-21",
        "history": [
          {
            "date": "2026-12-08",
            "price": 300
          },
          {
            "date": "2026-12-09",
            "price": 275
          },
          {
            "date": "2026-12-10",
            "price": 305
          },
          {
            "date": "2026-12-11",
            "price": 330
          },
          {
            "date": "2026-12-12",
            "price": 365
          },
          {
            "date": "2026-12-13",
            "price": 425
          },
          {
            "date": "2026-12-14",
            "price": 480
          },
          {
            "date": "2026-12-15",
            "price": 515
          },
          {
            "date": "2026-12-16",
            "price": 475
          },
          {
            "date": "2026-12-17",
            "price": 550
          },
          {
            "date": "2026-12-18",
            "price": 545
          },
          {
            "date": "2026-12-19",
            "price": 565
          },
          {
            "date": "2026-12-20",
            "price": 575
          },
          {
            "date": "2026-12-21",
            "price": 565
          }
        ]
      },
      {
        "market_id": "keppetipola",
        "market_name_si": "කැප්පෙටිපොළ",
        "market_name_en": "Keppetipola",
        "price_min": 450.0,
        "price_max": 500.0,
        "price_avg": 475.0,
        "price_retail_avg": 593.75,
        "prev_day_avg": 475.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-06",
            "price": 190
          },
          {
            "date": "2026-12-10",
            "price": 225
          },
          {
            "date": "2026-12-11",
            "price": 225
          },
          {
            "date": "2026-12-12",
            "price": 225
          },
          {
            "date": "2026-12-13",
            "price": 275
          },
          {
            "date": "2026-12-14",
            "price": 310
          },
          {
            "date": "2026-12-15",
            "price": 425
          },
          {
            "date": "2026-12-16",
            "price": 400
          },
          {
            "date": "2026-12-17",
            "price": 425
          },
          {
            "date": "2026-12-18",
            "price": 425
          },
          {
            "date": "2026-12-19",
            "price": 425
          },
          {
            "date": "2026-12-20",
            "price": 475
          },
          {
            "date": "2026-12-21",
            "price": 475
          },
          {
            "date": "2026-12-22",
            "price": 475
          }
        ]
      }
    ],
    "history": [
      {
        "date": "2026-12-17",
        "price": 575,
        "date_si": "දෙසැම්බර් 17"
      },
      {
        "date": "2026-12-18",
        "price": 425,
        "date_si": "දෙසැම්බර් 18"
      },
      {
        "date": "2026-12-21",
        "price": 550,
        "date_si": "දෙසැම්බර් 21"
      },
      {
        "date": "2026-12-22",
        "price": 575,
        "date_si": "දෙසැම්බර් 22"
      },
      {
        "date": "2026-12-23",
        "price": 550,
        "date_si": "දෙසැම්බර් 23"
      },
      {
        "date": "2026-12-28",
        "price": 725,
        "date_si": "දෙසැම්බර් 28"
      },
      {
        "date": "2026-12-29",
        "price": 575,
        "date_si": "අද (දෙසැම්බර් 29)"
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
    "description_en": "Supplied fresh every day from low-country farming areas.",
    "description_ta": "தாழ்நில விவசாயப் பகுதிகளிலிருந்து தினமும் புதிதாக வழங்கப்படுகிறது.",
    "prices": [
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 120.0,
        "price_max": 150.0,
        "price_avg": 135.0,
        "price_retail_avg": 168.75,
        "prev_day_avg": 175,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "product_name": "Lady's Fingers",
        "reported_at": "අද (දෙසැම්බර් 29)",
        "reported_date": "2026-12-29",
        "history": [
          {
            "date": "2026-12-05",
            "price": 32
          },
          {
            "date": "2026-12-07",
            "price": 38
          },
          {
            "date": "2026-12-08",
            "price": 38
          },
          {
            "date": "2026-12-10",
            "price": 110
          },
          {
            "date": "2026-12-11",
            "price": 58
          },
          {
            "date": "2026-12-15",
            "price": 90
          },
          {
            "date": "2026-12-16",
            "price": 155
          },
          {
            "date": "2026-12-17",
            "price": 160
          },
          {
            "date": "2026-12-18",
            "price": 165
          },
          {
            "date": "2026-12-21",
            "price": 225
          },
          {
            "date": "2026-12-22",
            "price": 155
          },
          {
            "date": "2026-12-23",
            "price": 165
          },
          {
            "date": "2026-12-28",
            "price": 175
          },
          {
            "date": "2026-12-29",
            "price": 135
          }
        ]
      },
      {
        "market_id": "peliyagoda",
        "market_name_si": "පෑලියගොඩ (මැනිං වෙළඳපොල)",
        "market_name_en": "Peliyagoda",
        "price_min": 200.0,
        "price_max": 250.0,
        "price_avg": 225.0,
        "price_retail_avg": 281.25,
        "prev_day_avg": 205.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 60
          },
          {
            "date": "2026-12-10",
            "price": 85
          },
          {
            "date": "2026-12-11",
            "price": 110
          },
          {
            "date": "2026-12-12",
            "price": 125
          },
          {
            "date": "2026-12-13",
            "price": 200
          },
          {
            "date": "2026-12-14",
            "price": 140
          },
          {
            "date": "2026-12-15",
            "price": 140
          },
          {
            "date": "2026-12-16",
            "price": 140
          },
          {
            "date": "2026-12-17",
            "price": 135
          },
          {
            "date": "2026-12-18",
            "price": 125
          },
          {
            "date": "2026-12-19",
            "price": 135
          },
          {
            "date": "2026-12-20",
            "price": 200
          },
          {
            "date": "2026-12-21",
            "price": 205
          },
          {
            "date": "2026-12-22",
            "price": 225
          }
        ]
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 180.0,
        "price_max": 200.0,
        "price_avg": 190.0,
        "price_retail_avg": 237.5,
        "prev_day_avg": 190.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 90
          },
          {
            "date": "2026-12-10",
            "price": 85
          },
          {
            "date": "2026-12-11",
            "price": 130
          },
          {
            "date": "2026-12-12",
            "price": 190
          },
          {
            "date": "2026-12-13",
            "price": 190
          },
          {
            "date": "2026-12-14",
            "price": 190
          },
          {
            "date": "2026-12-15",
            "price": 165
          },
          {
            "date": "2026-12-16",
            "price": 175
          },
          {
            "date": "2026-12-17",
            "price": 170
          },
          {
            "date": "2026-12-18",
            "price": 170
          },
          {
            "date": "2026-12-19",
            "price": 160
          },
          {
            "date": "2026-12-20",
            "price": 165
          },
          {
            "date": "2026-12-21",
            "price": 190
          },
          {
            "date": "2026-12-22",
            "price": 190
          }
        ]
      },
      {
        "market_id": "meegoda",
        "market_name_si": "මීගොඩ",
        "market_name_en": "Meegoda",
        "price_min": 220.0,
        "price_max": 250.0,
        "price_avg": 235.0,
        "price_retail_avg": 293.75,
        "prev_day_avg": 220.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 21",
        "reported_date": "2026-12-21",
        "history": [
          {
            "date": "2026-12-08",
            "price": 90
          },
          {
            "date": "2026-12-09",
            "price": 125
          },
          {
            "date": "2026-12-10",
            "price": 135
          },
          {
            "date": "2026-12-11",
            "price": 155
          },
          {
            "date": "2026-12-12",
            "price": 145
          },
          {
            "date": "2026-12-13",
            "price": 205
          },
          {
            "date": "2026-12-14",
            "price": 215
          },
          {
            "date": "2026-12-15",
            "price": 215
          },
          {
            "date": "2026-12-16",
            "price": 220
          },
          {
            "date": "2026-12-17",
            "price": 215
          },
          {
            "date": "2026-12-18",
            "price": 230
          },
          {
            "date": "2026-12-19",
            "price": 230
          },
          {
            "date": "2026-12-20",
            "price": 220
          },
          {
            "date": "2026-12-21",
            "price": 235
          }
        ]
      },
      {
        "market_id": "thambuttegama",
        "market_name_si": "තඹුත්තේගම",
        "market_name_en": "Thambuttegama",
        "price_min": 180.0,
        "price_max": 220.0,
        "price_avg": 200.0,
        "price_retail_avg": 250.0,
        "prev_day_avg": 185.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 70
          },
          {
            "date": "2026-12-10",
            "price": 95
          },
          {
            "date": "2026-12-11",
            "price": 165
          },
          {
            "date": "2026-12-12",
            "price": 160
          },
          {
            "date": "2026-12-13",
            "price": 175
          },
          {
            "date": "2026-12-14",
            "price": 140
          },
          {
            "date": "2026-12-15",
            "price": 180
          },
          {
            "date": "2026-12-16",
            "price": 145
          },
          {
            "date": "2026-12-17",
            "price": 135
          },
          {
            "date": "2026-12-18",
            "price": 145
          },
          {
            "date": "2026-12-19",
            "price": 170
          },
          {
            "date": "2026-12-20",
            "price": 180
          },
          {
            "date": "2026-12-21",
            "price": 185
          },
          {
            "date": "2026-12-22",
            "price": 200
          }
        ]
      },
      {
        "market_id": "bandarawela",
        "market_name_si": "බණ්ඩාරවෙල",
        "market_name_en": "Bandarawela",
        "price_min": 190.0,
        "price_max": 210.0,
        "price_avg": 200.0,
        "price_retail_avg": 250.0,
        "prev_day_avg": 195.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-06",
            "price": 95
          },
          {
            "date": "2026-12-08",
            "price": 95
          },
          {
            "date": "2026-12-09",
            "price": 95
          },
          {
            "date": "2026-12-10",
            "price": 95
          },
          {
            "date": "2026-12-11",
            "price": 105
          },
          {
            "date": "2026-12-12",
            "price": 125
          },
          {
            "date": "2026-12-13",
            "price": 140
          },
          {
            "date": "2026-12-15",
            "price": 185
          },
          {
            "date": "2026-12-16",
            "price": 180
          },
          {
            "date": "2026-12-17",
            "price": 175
          },
          {
            "date": "2026-12-18",
            "price": 165
          },
          {
            "date": "2026-12-19",
            "price": 165
          },
          {
            "date": "2026-12-20",
            "price": 195
          },
          {
            "date": "2026-12-22",
            "price": 200
          }
        ]
      },
      {
        "market_id": "veyangoda",
        "market_name_si": "වෑයන්ගොඩ",
        "market_name_en": "Veyangoda",
        "price_min": 220.0,
        "price_max": 240.0,
        "price_avg": 230.0,
        "price_retail_avg": 287.5,
        "prev_day_avg": 230.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 21",
        "reported_date": "2026-12-21",
        "history": [
          {
            "date": "2026-12-08",
            "price": 100
          },
          {
            "date": "2026-12-09",
            "price": 105
          },
          {
            "date": "2026-12-10",
            "price": 140
          },
          {
            "date": "2026-12-11",
            "price": 170
          },
          {
            "date": "2026-12-12",
            "price": 165
          },
          {
            "date": "2026-12-13",
            "price": 200
          },
          {
            "date": "2026-12-14",
            "price": 220
          },
          {
            "date": "2026-12-15",
            "price": 230
          },
          {
            "date": "2026-12-16",
            "price": 215
          },
          {
            "date": "2026-12-17",
            "price": 210
          },
          {
            "date": "2026-12-18",
            "price": 215
          },
          {
            "date": "2026-12-19",
            "price": 215
          },
          {
            "date": "2026-12-20",
            "price": 230
          },
          {
            "date": "2026-12-21",
            "price": 230
          }
        ]
      }
    ],
    "history": [
      {
        "date": "2026-12-17",
        "price": 160,
        "date_si": "දෙසැම්බර් 17"
      },
      {
        "date": "2026-12-18",
        "price": 165,
        "date_si": "දෙසැම්බර් 18"
      },
      {
        "date": "2026-12-21",
        "price": 225,
        "date_si": "දෙසැම්බර් 21"
      },
      {
        "date": "2026-12-22",
        "price": 155,
        "date_si": "දෙසැම්බර් 22"
      },
      {
        "date": "2026-12-23",
        "price": 165,
        "date_si": "දෙසැම්බර් 23"
      },
      {
        "date": "2026-12-28",
        "price": 175,
        "date_si": "දෙසැම්බර් 28"
      },
      {
        "date": "2026-12-29",
        "price": 135,
        "date_si": "අද (දෙසැම්බර් 29)"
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
    "description_en": "Comes from the Suriyawewa, Keppetipola and Suriyakanda areas.",
    "description_ta": "சூரியவெவ, கெப்பெட்டிபொல மற்றும் சூரியகந்த பகுதிகளிலிருந்து வருகிறது.",
    "prices": [
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 180.0,
        "price_max": 230.0,
        "price_avg": 205.0,
        "price_retail_avg": 256.25,
        "prev_day_avg": 190,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "product_name": "Tomato",
        "reported_at": "අද (දෙසැම්බර් 29)",
        "reported_date": "2026-12-29",
        "history": [
          {
            "date": "2026-12-05",
            "price": 525
          },
          {
            "date": "2026-12-07",
            "price": 390
          },
          {
            "date": "2026-12-08",
            "price": 500
          },
          {
            "date": "2026-12-10",
            "price": 610
          },
          {
            "date": "2026-12-11",
            "price": 600
          },
          {
            "date": "2026-12-15",
            "price": 275
          },
          {
            "date": "2026-12-16",
            "price": 275
          },
          {
            "date": "2026-12-17",
            "price": 195
          },
          {
            "date": "2026-12-18",
            "price": 190
          },
          {
            "date": "2026-12-21",
            "price": 265
          },
          {
            "date": "2026-12-22",
            "price": 260
          },
          {
            "date": "2026-12-23",
            "price": 290
          },
          {
            "date": "2026-12-28",
            "price": 190
          },
          {
            "date": "2026-12-29",
            "price": 205
          }
        ]
      },
      {
        "market_id": "peliyagoda",
        "market_name_si": "පෑලියගොඩ (මැනිං වෙළඳපොල)",
        "market_name_en": "Peliyagoda",
        "price_min": 380.0,
        "price_max": 400.0,
        "price_avg": 390.0,
        "price_retail_avg": 487.5,
        "prev_day_avg": 275.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 625
          },
          {
            "date": "2026-12-10",
            "price": 600
          },
          {
            "date": "2026-12-11",
            "price": 725
          },
          {
            "date": "2026-12-12",
            "price": 750
          },
          {
            "date": "2026-12-13",
            "price": 500
          },
          {
            "date": "2026-12-14",
            "price": 350
          },
          {
            "date": "2026-12-15",
            "price": 325
          },
          {
            "date": "2026-12-16",
            "price": 325
          },
          {
            "date": "2026-12-17",
            "price": 275
          },
          {
            "date": "2026-12-18",
            "price": 275
          },
          {
            "date": "2026-12-19",
            "price": 225
          },
          {
            "date": "2026-12-20",
            "price": 225
          },
          {
            "date": "2026-12-21",
            "price": 275
          },
          {
            "date": "2026-12-22",
            "price": 390
          }
        ]
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 300.0,
        "price_max": 350.0,
        "price_avg": 325.0,
        "price_retail_avg": 406.25,
        "prev_day_avg": 290.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 540
          },
          {
            "date": "2026-12-10",
            "price": 625
          },
          {
            "date": "2026-12-11",
            "price": 675
          },
          {
            "date": "2026-12-12",
            "price": 750
          },
          {
            "date": "2026-12-13",
            "price": 625
          },
          {
            "date": "2026-12-14",
            "price": 425
          },
          {
            "date": "2026-12-15",
            "price": 335
          },
          {
            "date": "2026-12-16",
            "price": 275
          },
          {
            "date": "2026-12-17",
            "price": 290
          },
          {
            "date": "2026-12-18",
            "price": 215
          },
          {
            "date": "2026-12-19",
            "price": 215
          },
          {
            "date": "2026-12-20",
            "price": 210
          },
          {
            "date": "2026-12-21",
            "price": 290
          },
          {
            "date": "2026-12-22",
            "price": 325
          }
        ]
      },
      {
        "market_id": "nuwaraeliya",
        "market_name_si": "නුවරඑළිය",
        "market_name_en": "Nuwara Eliya",
        "price_min": 260.0,
        "price_max": 300.0,
        "price_avg": 280.0,
        "price_retail_avg": 350.0,
        "prev_day_avg": 300.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 435
          },
          {
            "date": "2026-12-10",
            "price": 665
          },
          {
            "date": "2026-12-11",
            "price": 680
          },
          {
            "date": "2026-12-12",
            "price": 665
          },
          {
            "date": "2026-12-13",
            "price": 765
          },
          {
            "date": "2026-12-14",
            "price": 300
          },
          {
            "date": "2026-12-15",
            "price": 200
          },
          {
            "date": "2026-12-16",
            "price": 180
          },
          {
            "date": "2026-12-17",
            "price": 200
          },
          {
            "date": "2026-12-18",
            "price": 180
          },
          {
            "date": "2026-12-19",
            "price": 175
          },
          {
            "date": "2026-12-20",
            "price": 165
          },
          {
            "date": "2026-12-21",
            "price": 300
          },
          {
            "date": "2026-12-22",
            "price": 280
          }
        ]
      },
      {
        "market_id": "meegoda",
        "market_name_si": "මීගොඩ",
        "market_name_en": "Meegoda",
        "price_min": 280.0,
        "price_max": 320.0,
        "price_avg": 300.0,
        "price_retail_avg": 375.0,
        "prev_day_avg": 280.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 21",
        "reported_date": "2026-12-21",
        "history": [
          {
            "date": "2026-12-08",
            "price": 565
          },
          {
            "date": "2026-12-09",
            "price": 560
          },
          {
            "date": "2026-12-10",
            "price": 615
          },
          {
            "date": "2026-12-11",
            "price": 695
          },
          {
            "date": "2026-12-12",
            "price": 695
          },
          {
            "date": "2026-12-13",
            "price": 665
          },
          {
            "date": "2026-12-14",
            "price": 465
          },
          {
            "date": "2026-12-15",
            "price": 335
          },
          {
            "date": "2026-12-16",
            "price": 305
          },
          {
            "date": "2026-12-17",
            "price": 305
          },
          {
            "date": "2026-12-18",
            "price": 265
          },
          {
            "date": "2026-12-19",
            "price": 250
          },
          {
            "date": "2026-12-20",
            "price": 280
          },
          {
            "date": "2026-12-21",
            "price": 300
          }
        ]
      },
      {
        "market_id": "thambuttegama",
        "market_name_si": "තඹුත්තේගම",
        "market_name_en": "Thambuttegama",
        "price_min": 300.0,
        "price_max": 350.0,
        "price_avg": 325.0,
        "price_retail_avg": 406.25,
        "prev_day_avg": 285.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 525
          },
          {
            "date": "2026-12-10",
            "price": 525
          },
          {
            "date": "2026-12-11",
            "price": 615
          },
          {
            "date": "2026-12-12",
            "price": 625
          },
          {
            "date": "2026-12-13",
            "price": 625
          },
          {
            "date": "2026-12-14",
            "price": 500
          },
          {
            "date": "2026-12-15",
            "price": 315
          },
          {
            "date": "2026-12-16",
            "price": 285
          },
          {
            "date": "2026-12-17",
            "price": 290
          },
          {
            "date": "2026-12-18",
            "price": 275
          },
          {
            "date": "2026-12-19",
            "price": 265
          },
          {
            "date": "2026-12-20",
            "price": 280
          },
          {
            "date": "2026-12-21",
            "price": 285
          },
          {
            "date": "2026-12-22",
            "price": 325
          }
        ]
      },
      {
        "market_id": "bandarawela",
        "market_name_si": "බණ්ඩාරවෙල",
        "market_name_en": "Bandarawela",
        "price_min": 240.0,
        "price_max": 260.0,
        "price_avg": 250.0,
        "price_retail_avg": 312.5,
        "prev_day_avg": 200.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-06",
            "price": 400
          },
          {
            "date": "2026-12-08",
            "price": 460
          },
          {
            "date": "2026-12-09",
            "price": 500
          },
          {
            "date": "2026-12-10",
            "price": 600
          },
          {
            "date": "2026-12-11",
            "price": 675
          },
          {
            "date": "2026-12-12",
            "price": 675
          },
          {
            "date": "2026-12-13",
            "price": 415
          },
          {
            "date": "2026-12-15",
            "price": 215
          },
          {
            "date": "2026-12-16",
            "price": 225
          },
          {
            "date": "2026-12-17",
            "price": 195
          },
          {
            "date": "2026-12-18",
            "price": 135
          },
          {
            "date": "2026-12-19",
            "price": 135
          },
          {
            "date": "2026-12-20",
            "price": 200
          },
          {
            "date": "2026-12-22",
            "price": 250
          }
        ]
      },
      {
        "market_id": "veyangoda",
        "market_name_si": "වෑයන්ගොඩ",
        "market_name_en": "Veyangoda",
        "price_min": 280.0,
        "price_max": 320.0,
        "price_avg": 300.0,
        "price_retail_avg": 375.0,
        "prev_day_avg": 290.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 21",
        "reported_date": "2026-12-21",
        "history": [
          {
            "date": "2026-12-08",
            "price": 590
          },
          {
            "date": "2026-12-09",
            "price": 575
          },
          {
            "date": "2026-12-10",
            "price": 625
          },
          {
            "date": "2026-12-11",
            "price": 675
          },
          {
            "date": "2026-12-12",
            "price": 700
          },
          {
            "date": "2026-12-13",
            "price": 715
          },
          {
            "date": "2026-12-14",
            "price": 575
          },
          {
            "date": "2026-12-15",
            "price": 375
          },
          {
            "date": "2026-12-16",
            "price": 300
          },
          {
            "date": "2026-12-17",
            "price": 310
          },
          {
            "date": "2026-12-18",
            "price": 275
          },
          {
            "date": "2026-12-19",
            "price": 275
          },
          {
            "date": "2026-12-20",
            "price": 290
          },
          {
            "date": "2026-12-21",
            "price": 300
          }
        ]
      },
      {
        "market_id": "keppetipola",
        "market_name_si": "කැප්පෙටිපොළ",
        "market_name_en": "Keppetipola",
        "price_min": 250.0,
        "price_max": 320.0,
        "price_avg": 285.0,
        "price_retail_avg": 356.25,
        "prev_day_avg": 285.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 575
          },
          {
            "date": "2026-12-10",
            "price": 575
          },
          {
            "date": "2026-12-11",
            "price": 675
          },
          {
            "date": "2026-12-12",
            "price": 675
          },
          {
            "date": "2026-12-13",
            "price": 425
          },
          {
            "date": "2026-12-14",
            "price": 265
          },
          {
            "date": "2026-12-15",
            "price": 245
          },
          {
            "date": "2026-12-16",
            "price": 190
          },
          {
            "date": "2026-12-17",
            "price": 175
          },
          {
            "date": "2026-12-18",
            "price": 190
          },
          {
            "date": "2026-12-19",
            "price": 150
          },
          {
            "date": "2026-12-20",
            "price": 225
          },
          {
            "date": "2026-12-21",
            "price": 285
          },
          {
            "date": "2026-12-22",
            "price": 285
          }
        ]
      }
    ],
    "history": [
      {
        "date": "2026-12-17",
        "price": 195,
        "date_si": "දෙසැම්බර් 17"
      },
      {
        "date": "2026-12-18",
        "price": 190,
        "date_si": "දෙසැම්බර් 18"
      },
      {
        "date": "2026-12-21",
        "price": 265,
        "date_si": "දෙසැම්බර් 21"
      },
      {
        "date": "2026-12-22",
        "price": 260,
        "date_si": "දෙසැම්බර් 22"
      },
      {
        "date": "2026-12-23",
        "price": 290,
        "date_si": "දෙසැම්බර් 23"
      },
      {
        "date": "2026-12-28",
        "price": 190,
        "date_si": "දෙසැම්බර් 28"
      },
      {
        "date": "2026-12-29",
        "price": 205,
        "date_si": "අද (දෙසැම්බර් 29)"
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
    "description_en": "Potato harvest from Nuwara Eliya and Welimada.",
    "description_ta": "நுவரெலியா மற்றும் வெலிமடை உருளைக்கிழங்கு அறுவடை.",
    "prices": [
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 420.0,
        "price_max": 430.0,
        "price_avg": 425.0,
        "price_retail_avg": 531.25,
        "prev_day_avg": 445,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "product_name": "Potatoes - Nuwaraeliya",
        "reported_at": "අද (දෙසැම්බර් 29)",
        "reported_date": "2026-12-29",
        "history": [
          {
            "date": "2026-12-02",
            "price": 340
          },
          {
            "date": "2026-12-03",
            "price": 325
          },
          {
            "date": "2026-12-04",
            "price": 325
          },
          {
            "date": "2026-12-05",
            "price": 355
          },
          {
            "date": "2026-12-07",
            "price": 340
          },
          {
            "date": "2026-12-08",
            "price": 385
          },
          {
            "date": "2026-12-11",
            "price": 365
          },
          {
            "date": "2026-12-16",
            "price": 410
          },
          {
            "date": "2026-12-17",
            "price": 385
          },
          {
            "date": "2026-12-18",
            "price": 395
          },
          {
            "date": "2026-12-21",
            "price": 410
          },
          {
            "date": "2026-12-22",
            "price": 390
          },
          {
            "date": "2026-12-28",
            "price": 445
          },
          {
            "date": "2026-12-29",
            "price": 425
          }
        ]
      },
      {
        "market_id": "peliyagoda",
        "market_name_si": "පෑලියගොඩ (මැනිං වෙළඳපොල)",
        "market_name_en": "Peliyagoda",
        "price_min": 400.0,
        "price_max": 430.0,
        "price_avg": 415.0,
        "price_retail_avg": 518.75,
        "prev_day_avg": 405.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 445
          },
          {
            "date": "2026-12-10",
            "price": 440
          },
          {
            "date": "2026-12-11",
            "price": 455
          },
          {
            "date": "2026-12-12",
            "price": 470
          },
          {
            "date": "2026-12-13",
            "price": 470
          },
          {
            "date": "2026-12-14",
            "price": 420
          },
          {
            "date": "2026-12-15",
            "price": 445
          },
          {
            "date": "2026-12-16",
            "price": 410
          },
          {
            "date": "2026-12-17",
            "price": 405
          },
          {
            "date": "2026-12-18",
            "price": 385
          },
          {
            "date": "2026-12-19",
            "price": 380
          },
          {
            "date": "2026-12-20",
            "price": 400
          },
          {
            "date": "2026-12-21",
            "price": 405
          },
          {
            "date": "2026-12-22",
            "price": 415
          }
        ]
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 410.0,
        "price_max": 420.0,
        "price_avg": 415.0,
        "price_retail_avg": 518.75,
        "prev_day_avg": 405.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 460
          },
          {
            "date": "2026-12-10",
            "price": 445
          },
          {
            "date": "2026-12-11",
            "price": 440
          },
          {
            "date": "2026-12-12",
            "price": 460
          },
          {
            "date": "2026-12-13",
            "price": 435
          },
          {
            "date": "2026-12-14",
            "price": 425
          },
          {
            "date": "2026-12-15",
            "price": 410
          },
          {
            "date": "2026-12-16",
            "price": 405
          },
          {
            "date": "2026-12-17",
            "price": 405
          },
          {
            "date": "2026-12-18",
            "price": 400
          },
          {
            "date": "2026-12-19",
            "price": 395
          },
          {
            "date": "2026-12-20",
            "price": 415
          },
          {
            "date": "2026-12-21",
            "price": 405
          },
          {
            "date": "2026-12-22",
            "price": 415
          }
        ]
      },
      {
        "market_id": "nuwaraeliya",
        "market_name_si": "නුවරඑළිය",
        "market_name_en": "Nuwara Eliya",
        "price_min": 380.0,
        "price_max": 390.0,
        "price_avg": 385.0,
        "price_retail_avg": 481.25,
        "prev_day_avg": 375.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 385
          },
          {
            "date": "2026-12-10",
            "price": 385
          },
          {
            "date": "2026-12-11",
            "price": 385
          },
          {
            "date": "2026-12-12",
            "price": 385
          },
          {
            "date": "2026-12-13",
            "price": 385
          },
          {
            "date": "2026-12-14",
            "price": 375
          },
          {
            "date": "2026-12-15",
            "price": 375
          },
          {
            "date": "2026-12-16",
            "price": 375
          },
          {
            "date": "2026-12-17",
            "price": 375
          },
          {
            "date": "2026-12-18",
            "price": 375
          },
          {
            "date": "2026-12-19",
            "price": 375
          },
          {
            "date": "2026-12-20",
            "price": 375
          },
          {
            "date": "2026-12-21",
            "price": 375
          },
          {
            "date": "2026-12-22",
            "price": 385
          }
        ]
      },
      {
        "market_id": "meegoda",
        "market_name_si": "මීගොඩ",
        "market_name_en": "Meegoda",
        "price_min": 420.0,
        "price_max": 430.0,
        "price_avg": 425.0,
        "price_retail_avg": 531.25,
        "prev_day_avg": 430.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 21",
        "reported_date": "2026-12-21",
        "history": [
          {
            "date": "2026-12-05",
            "price": 425
          },
          {
            "date": "2026-12-06",
            "price": 465
          },
          {
            "date": "2026-12-10",
            "price": 475
          },
          {
            "date": "2026-12-11",
            "price": 425
          },
          {
            "date": "2026-12-12",
            "price": 465
          },
          {
            "date": "2026-12-13",
            "price": 450
          },
          {
            "date": "2026-12-14",
            "price": 435
          },
          {
            "date": "2026-12-15",
            "price": 415
          },
          {
            "date": "2026-12-16",
            "price": 410
          },
          {
            "date": "2026-12-17",
            "price": 430
          },
          {
            "date": "2026-12-18",
            "price": 410
          },
          {
            "date": "2026-12-19",
            "price": 420
          },
          {
            "date": "2026-12-20",
            "price": 430
          },
          {
            "date": "2026-12-21",
            "price": 425
          }
        ]
      },
      {
        "market_id": "bandarawela",
        "market_name_si": "බණ්ඩාරවෙල",
        "market_name_en": "Bandarawela",
        "price_min": 370.0,
        "price_max": 400.0,
        "price_avg": 385.0,
        "price_retail_avg": 481.25,
        "prev_day_avg": 360.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-06",
            "price": 375
          },
          {
            "date": "2026-12-08",
            "price": 390
          },
          {
            "date": "2026-12-09",
            "price": 410
          },
          {
            "date": "2026-12-10",
            "price": 410
          },
          {
            "date": "2026-12-11",
            "price": 410
          },
          {
            "date": "2026-12-12",
            "price": 420
          },
          {
            "date": "2026-12-13",
            "price": 420
          },
          {
            "date": "2026-12-15",
            "price": 415
          },
          {
            "date": "2026-12-16",
            "price": 385
          },
          {
            "date": "2026-12-17",
            "price": 360
          },
          {
            "date": "2026-12-18",
            "price": 350
          },
          {
            "date": "2026-12-19",
            "price": 355
          },
          {
            "date": "2026-12-20",
            "price": 360
          },
          {
            "date": "2026-12-22",
            "price": 385
          }
        ]
      },
      {
        "market_id": "veyangoda",
        "market_name_si": "වෑයන්ගොඩ",
        "market_name_en": "Veyangoda",
        "price_min": 420.0,
        "price_max": 430.0,
        "price_avg": 425.0,
        "price_retail_avg": 531.25,
        "prev_day_avg": 425.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 21",
        "reported_date": "2026-12-21",
        "history": [
          {
            "date": "2026-12-06",
            "price": 420
          },
          {
            "date": "2026-12-07",
            "price": 455
          },
          {
            "date": "2026-12-10",
            "price": 470
          },
          {
            "date": "2026-12-11",
            "price": 420
          },
          {
            "date": "2026-12-12",
            "price": 465
          },
          {
            "date": "2026-12-13",
            "price": 460
          },
          {
            "date": "2026-12-14",
            "price": 475
          },
          {
            "date": "2026-12-15",
            "price": 455
          },
          {
            "date": "2026-12-16",
            "price": 425
          },
          {
            "date": "2026-12-17",
            "price": 440
          },
          {
            "date": "2026-12-18",
            "price": 405
          },
          {
            "date": "2026-12-19",
            "price": 410
          },
          {
            "date": "2026-12-20",
            "price": 425
          },
          {
            "date": "2026-12-21",
            "price": 425
          }
        ]
      },
      {
        "market_id": "keppetipola",
        "market_name_si": "කැප්පෙටිපොළ",
        "market_name_en": "Keppetipola",
        "price_min": 350.0,
        "price_max": 400.0,
        "price_avg": 375.0,
        "price_retail_avg": 468.75,
        "prev_day_avg": 400.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 375
          },
          {
            "date": "2026-12-10",
            "price": 400
          },
          {
            "date": "2026-12-11",
            "price": 400
          },
          {
            "date": "2026-12-12",
            "price": 400
          },
          {
            "date": "2026-12-13",
            "price": 410
          },
          {
            "date": "2026-12-14",
            "price": 400
          },
          {
            "date": "2026-12-15",
            "price": 385
          },
          {
            "date": "2026-12-16",
            "price": 325
          },
          {
            "date": "2026-12-17",
            "price": 325
          },
          {
            "date": "2026-12-18",
            "price": 360
          },
          {
            "date": "2026-12-19",
            "price": 325
          },
          {
            "date": "2026-12-20",
            "price": 365
          },
          {
            "date": "2026-12-21",
            "price": 400
          },
          {
            "date": "2026-12-22",
            "price": 375
          }
        ]
      }
    ],
    "history": [
      {
        "date": "2026-12-16",
        "price": 410,
        "date_si": "දෙසැම්බර් 16"
      },
      {
        "date": "2026-12-17",
        "price": 385,
        "date_si": "දෙසැම්බර් 17"
      },
      {
        "date": "2026-12-18",
        "price": 395,
        "date_si": "දෙසැම්බර් 18"
      },
      {
        "date": "2026-12-21",
        "price": 410,
        "date_si": "දෙසැම්බර් 21"
      },
      {
        "date": "2026-12-22",
        "price": 390,
        "date_si": "දෙසැම්බර් 22"
      },
      {
        "date": "2026-12-28",
        "price": 445,
        "date_si": "දෙසැම්බර් 28"
      },
      {
        "date": "2026-12-29",
        "price": 425,
        "date_si": "අද (දෙසැම්බර් 29)"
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
    "description_en": "From Dambulla, plus onions imported from India/Pakistan.",
    "description_ta": "தம்புள்ள மற்றும் இந்தியா/பாகிஸ்தானிலிருந்து இறக்குமதி செய்யப்பட்ட வெங்காயம்.",
    "prices": [
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 160.0,
        "price_max": 170.0,
        "price_avg": 165.0,
        "price_retail_avg": 206.25,
        "prev_day_avg": 170,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "product_name": "Big Onion Import",
        "reported_at": "අද (දෙසැම්බර් 29)",
        "reported_date": "2026-12-29",
        "history": [
          {
            "date": "2026-12-05",
            "price": 275
          },
          {
            "date": "2026-12-07",
            "price": 205
          },
          {
            "date": "2026-12-08",
            "price": 220
          },
          {
            "date": "2026-12-10",
            "price": 178
          },
          {
            "date": "2026-12-11",
            "price": 188
          },
          {
            "date": "2026-12-15",
            "price": 212
          },
          {
            "date": "2026-12-16",
            "price": 225
          },
          {
            "date": "2026-12-17",
            "price": 218
          },
          {
            "date": "2026-12-18",
            "price": 185
          },
          {
            "date": "2026-12-21",
            "price": 190
          },
          {
            "date": "2026-12-22",
            "price": 175
          },
          {
            "date": "2026-12-23",
            "price": 190
          },
          {
            "date": "2026-12-28",
            "price": 170
          },
          {
            "date": "2026-12-29",
            "price": 165
          }
        ]
      },
      {
        "market_id": "peliyagoda",
        "market_name_si": "පෑලියගොඩ (මැනිං වෙළඳපොල)",
        "market_name_en": "Peliyagoda",
        "price_min": 140.0,
        "price_max": 180.0,
        "price_avg": 160.0,
        "price_retail_avg": 200.0,
        "prev_day_avg": 165.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-03",
            "price": 270
          },
          {
            "date": "2026-12-04",
            "price": 268
          },
          {
            "date": "2026-12-07",
            "price": 220
          },
          {
            "date": "2026-12-08",
            "price": 195
          },
          {
            "date": "2026-12-09",
            "price": 220
          },
          {
            "date": "2026-12-10",
            "price": 172
          },
          {
            "date": "2026-12-11",
            "price": 185
          },
          {
            "date": "2026-12-14",
            "price": 185
          },
          {
            "date": "2026-12-15",
            "price": 200
          },
          {
            "date": "2026-12-16",
            "price": 200
          },
          {
            "date": "2026-12-17",
            "price": 205
          },
          {
            "date": "2026-12-18",
            "price": 195
          },
          {
            "date": "2026-12-21",
            "price": 165
          },
          {
            "date": "2026-12-22",
            "price": 160
          }
        ]
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 170.0,
        "price_max": 190.0,
        "price_avg": 180.0,
        "price_retail_avg": 225.0,
        "prev_day_avg": 187.5,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 222
          },
          {
            "date": "2026-12-10",
            "price": 200
          },
          {
            "date": "2026-12-11",
            "price": 192
          },
          {
            "date": "2026-12-12",
            "price": 188
          },
          {
            "date": "2026-12-13",
            "price": 190
          },
          {
            "date": "2026-12-14",
            "price": 212
          },
          {
            "date": "2026-12-15",
            "price": 225
          },
          {
            "date": "2026-12-16",
            "price": 225
          },
          {
            "date": "2026-12-17",
            "price": 222
          },
          {
            "date": "2026-12-18",
            "price": 222
          },
          {
            "date": "2026-12-19",
            "price": 218
          },
          {
            "date": "2026-12-20",
            "price": 185
          },
          {
            "date": "2026-12-21",
            "price": 188
          },
          {
            "date": "2026-12-22",
            "price": 180
          }
        ]
      },
      {
        "market_id": "meegoda",
        "market_name_si": "මීගොඩ",
        "market_name_en": "Meegoda",
        "price_min": 175.0,
        "price_max": 180.0,
        "price_avg": 177.5,
        "price_retail_avg": 221.88,
        "prev_day_avg": 187.5,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 21",
        "reported_date": "2026-12-21",
        "history": [
          {
            "date": "2026-12-08",
            "price": 200
          },
          {
            "date": "2026-12-09",
            "price": 198
          },
          {
            "date": "2026-12-10",
            "price": 185
          },
          {
            "date": "2026-12-11",
            "price": 182
          },
          {
            "date": "2026-12-12",
            "price": 195
          },
          {
            "date": "2026-12-13",
            "price": 200
          },
          {
            "date": "2026-12-14",
            "price": 205
          },
          {
            "date": "2026-12-15",
            "price": 205
          },
          {
            "date": "2026-12-16",
            "price": 215
          },
          {
            "date": "2026-12-17",
            "price": 212
          },
          {
            "date": "2026-12-18",
            "price": 205
          },
          {
            "date": "2026-12-19",
            "price": 190
          },
          {
            "date": "2026-12-20",
            "price": 188
          },
          {
            "date": "2026-12-21",
            "price": 178
          }
        ]
      },
      {
        "market_id": "thambuttegama",
        "market_name_si": "තඹුත්තේගම",
        "market_name_en": "Thambuttegama",
        "price_min": 180.0,
        "price_max": 190.0,
        "price_avg": 185.0,
        "price_retail_avg": 231.25,
        "prev_day_avg": 185.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 198
          },
          {
            "date": "2026-12-10",
            "price": 190
          },
          {
            "date": "2026-12-11",
            "price": 185
          },
          {
            "date": "2026-12-12",
            "price": 175
          },
          {
            "date": "2026-12-13",
            "price": 195
          },
          {
            "date": "2026-12-14",
            "price": 190
          },
          {
            "date": "2026-12-15",
            "price": 208
          },
          {
            "date": "2026-12-16",
            "price": 200
          },
          {
            "date": "2026-12-17",
            "price": 202
          },
          {
            "date": "2026-12-18",
            "price": 202
          },
          {
            "date": "2026-12-19",
            "price": 190
          },
          {
            "date": "2026-12-20",
            "price": 188
          },
          {
            "date": "2026-12-21",
            "price": 185
          },
          {
            "date": "2026-12-22",
            "price": 185
          }
        ]
      },
      {
        "market_id": "bandarawela",
        "market_name_si": "බණ්ඩාරවෙල",
        "market_name_en": "Bandarawela",
        "price_min": 200.0,
        "price_max": 210.0,
        "price_avg": 205.0,
        "price_retail_avg": 256.25,
        "prev_day_avg": 207.5,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-06",
            "price": 312
          },
          {
            "date": "2026-12-08",
            "price": 245
          },
          {
            "date": "2026-12-09",
            "price": 235
          },
          {
            "date": "2026-12-10",
            "price": 205
          },
          {
            "date": "2026-12-11",
            "price": 195
          },
          {
            "date": "2026-12-12",
            "price": 195
          },
          {
            "date": "2026-12-13",
            "price": 192
          },
          {
            "date": "2026-12-15",
            "price": 202
          },
          {
            "date": "2026-12-16",
            "price": 218
          },
          {
            "date": "2026-12-17",
            "price": 222
          },
          {
            "date": "2026-12-18",
            "price": 222
          },
          {
            "date": "2026-12-19",
            "price": 212
          },
          {
            "date": "2026-12-20",
            "price": 208
          },
          {
            "date": "2026-12-22",
            "price": 205
          }
        ]
      },
      {
        "market_id": "veyangoda",
        "market_name_si": "වෑයන්ගොඩ",
        "market_name_en": "Veyangoda",
        "price_min": 180.0,
        "price_max": 190.0,
        "price_avg": 185.0,
        "price_retail_avg": 231.25,
        "prev_day_avg": 195.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 21",
        "reported_date": "2026-12-21",
        "history": [
          {
            "date": "2026-12-08",
            "price": 215
          },
          {
            "date": "2026-12-09",
            "price": 215
          },
          {
            "date": "2026-12-10",
            "price": 198
          },
          {
            "date": "2026-12-11",
            "price": 198
          },
          {
            "date": "2026-12-12",
            "price": 198
          },
          {
            "date": "2026-12-13",
            "price": 198
          },
          {
            "date": "2026-12-14",
            "price": 205
          },
          {
            "date": "2026-12-15",
            "price": 205
          },
          {
            "date": "2026-12-16",
            "price": 218
          },
          {
            "date": "2026-12-17",
            "price": 218
          },
          {
            "date": "2026-12-18",
            "price": 212
          },
          {
            "date": "2026-12-19",
            "price": 205
          },
          {
            "date": "2026-12-20",
            "price": 195
          },
          {
            "date": "2026-12-21",
            "price": 185
          }
        ]
      }
    ],
    "history": [
      {
        "date": "2026-12-17",
        "price": 218,
        "date_si": "දෙසැම්බර් 17"
      },
      {
        "date": "2026-12-18",
        "price": 185,
        "date_si": "දෙසැම්බර් 18"
      },
      {
        "date": "2026-12-21",
        "price": 190,
        "date_si": "දෙසැම්බර් 21"
      },
      {
        "date": "2026-12-22",
        "price": 175,
        "date_si": "දෙසැම්බර් 22"
      },
      {
        "date": "2026-12-23",
        "price": 190,
        "date_si": "දෙසැම්බර් 23"
      },
      {
        "date": "2026-12-28",
        "price": 170,
        "date_si": "දෙසැම්බර් 28"
      },
      {
        "date": "2026-12-29",
        "price": 165,
        "date_si": "අද (දෙසැම්බර් 29)"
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
    "description_en": "Quality chillies from Puttalam, Thambuttegama and Jaffna.",
    "description_ta": "புத்தளம், தம்புத்தேகம மற்றும் யாழ்ப்பாணத்திலிருந்து வரும் தரமான மிளகாய்.",
    "prices": [
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 450.0,
        "price_max": 520.0,
        "price_avg": 485.0,
        "price_retail_avg": 606.25,
        "prev_day_avg": 700,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "product_name": "Green Chili",
        "reported_at": "අද (දෙසැම්බර් 29)",
        "reported_date": "2026-12-29",
        "history": [
          {
            "date": "2026-12-05",
            "price": 755
          },
          {
            "date": "2026-12-07",
            "price": 725
          },
          {
            "date": "2026-12-08",
            "price": 525
          },
          {
            "date": "2026-12-10",
            "price": 875
          },
          {
            "date": "2026-12-11",
            "price": 675
          },
          {
            "date": "2026-12-15",
            "price": 775
          },
          {
            "date": "2026-12-16",
            "price": 825
          },
          {
            "date": "2026-12-17",
            "price": 825
          },
          {
            "date": "2026-12-18",
            "price": 765
          },
          {
            "date": "2026-12-21",
            "price": 850
          },
          {
            "date": "2026-12-22",
            "price": 825
          },
          {
            "date": "2026-12-23",
            "price": 800
          },
          {
            "date": "2026-12-28",
            "price": 700
          },
          {
            "date": "2026-12-29",
            "price": 485
          }
        ]
      },
      {
        "market_id": "peliyagoda",
        "market_name_si": "පෑලියගොඩ (මැනිං වෙළඳපොල)",
        "market_name_en": "Peliyagoda",
        "price_min": 600.0,
        "price_max": 700.0,
        "price_avg": 650.0,
        "price_retail_avg": 812.5,
        "prev_day_avg": 750.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 550
          },
          {
            "date": "2026-12-10",
            "price": 850
          },
          {
            "date": "2026-12-11",
            "price": 700
          },
          {
            "date": "2026-12-12",
            "price": 700
          },
          {
            "date": "2026-12-13",
            "price": 550
          },
          {
            "date": "2026-12-14",
            "price": 475
          },
          {
            "date": "2026-12-15",
            "price": 750
          },
          {
            "date": "2026-12-16",
            "price": 850
          },
          {
            "date": "2026-12-17",
            "price": 750
          },
          {
            "date": "2026-12-18",
            "price": 500
          },
          {
            "date": "2026-12-19",
            "price": 750
          },
          {
            "date": "2026-12-20",
            "price": 750
          },
          {
            "date": "2026-12-21",
            "price": 750
          },
          {
            "date": "2026-12-22",
            "price": 650
          }
        ]
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 800.0,
        "price_max": 850.0,
        "price_avg": 825.0,
        "price_retail_avg": 1031.25,
        "prev_day_avg": 850.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 825
          },
          {
            "date": "2026-12-10",
            "price": 1050
          },
          {
            "date": "2026-12-11",
            "price": 900
          },
          {
            "date": "2026-12-12",
            "price": 775
          },
          {
            "date": "2026-12-13",
            "price": 625
          },
          {
            "date": "2026-12-14",
            "price": 625
          },
          {
            "date": "2026-12-15",
            "price": 825
          },
          {
            "date": "2026-12-16",
            "price": 925
          },
          {
            "date": "2026-12-17",
            "price": 825
          },
          {
            "date": "2026-12-18",
            "price": 825
          },
          {
            "date": "2026-12-19",
            "price": 750
          },
          {
            "date": "2026-12-20",
            "price": 875
          },
          {
            "date": "2026-12-21",
            "price": 850
          },
          {
            "date": "2026-12-22",
            "price": 825
          }
        ]
      },
      {
        "market_id": "meegoda",
        "market_name_si": "මීගොඩ",
        "market_name_en": "Meegoda",
        "price_min": 870.0,
        "price_max": 900.0,
        "price_avg": 885.0,
        "price_retail_avg": 1106.25,
        "prev_day_avg": 900.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 21",
        "reported_date": "2026-12-21",
        "history": [
          {
            "date": "2026-12-08",
            "price": 800
          },
          {
            "date": "2026-12-09",
            "price": 1050
          },
          {
            "date": "2026-12-10",
            "price": 975
          },
          {
            "date": "2026-12-11",
            "price": 1025
          },
          {
            "date": "2026-12-12",
            "price": 750
          },
          {
            "date": "2026-12-13",
            "price": 825
          },
          {
            "date": "2026-12-14",
            "price": 825
          },
          {
            "date": "2026-12-15",
            "price": 840
          },
          {
            "date": "2026-12-16",
            "price": 940
          },
          {
            "date": "2026-12-17",
            "price": 975
          },
          {
            "date": "2026-12-18",
            "price": 975
          },
          {
            "date": "2026-12-19",
            "price": 900
          },
          {
            "date": "2026-12-20",
            "price": 900
          },
          {
            "date": "2026-12-21",
            "price": 885
          }
        ]
      },
      {
        "market_id": "thambuttegama",
        "market_name_si": "තඹුත්තේගම",
        "market_name_en": "Thambuttegama",
        "price_min": 650.0,
        "price_max": 780.0,
        "price_avg": 715.0,
        "price_retail_avg": 893.75,
        "prev_day_avg": 700.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 825
          },
          {
            "date": "2026-12-10",
            "price": 850
          },
          {
            "date": "2026-12-11",
            "price": 750
          },
          {
            "date": "2026-12-12",
            "price": 600
          },
          {
            "date": "2026-12-13",
            "price": 750
          },
          {
            "date": "2026-12-14",
            "price": 650
          },
          {
            "date": "2026-12-15",
            "price": 675
          },
          {
            "date": "2026-12-16",
            "price": 775
          },
          {
            "date": "2026-12-17",
            "price": 850
          },
          {
            "date": "2026-12-18",
            "price": 750
          },
          {
            "date": "2026-12-19",
            "price": 740
          },
          {
            "date": "2026-12-20",
            "price": 750
          },
          {
            "date": "2026-12-21",
            "price": 700
          },
          {
            "date": "2026-12-22",
            "price": 715
          }
        ]
      },
      {
        "market_id": "bandarawela",
        "market_name_si": "බණ්ඩාරවෙල",
        "market_name_en": "Bandarawela",
        "price_min": 750.0,
        "price_max": 800.0,
        "price_avg": 775.0,
        "price_retail_avg": 968.75,
        "prev_day_avg": 875.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-06",
            "price": 715
          },
          {
            "date": "2026-12-08",
            "price": 740
          },
          {
            "date": "2026-12-09",
            "price": 765
          },
          {
            "date": "2026-12-10",
            "price": 1000
          },
          {
            "date": "2026-12-11",
            "price": 850
          },
          {
            "date": "2026-12-12",
            "price": 775
          },
          {
            "date": "2026-12-13",
            "price": 605
          },
          {
            "date": "2026-12-15",
            "price": 850
          },
          {
            "date": "2026-12-16",
            "price": 925
          },
          {
            "date": "2026-12-17",
            "price": 875
          },
          {
            "date": "2026-12-18",
            "price": 850
          },
          {
            "date": "2026-12-19",
            "price": 875
          },
          {
            "date": "2026-12-20",
            "price": 875
          },
          {
            "date": "2026-12-22",
            "price": 775
          }
        ]
      },
      {
        "market_id": "veyangoda",
        "market_name_si": "වෑයන්ගොඩ",
        "market_name_en": "Veyangoda",
        "price_min": 850.0,
        "price_max": 900.0,
        "price_avg": 875.0,
        "price_retail_avg": 1093.75,
        "prev_day_avg": 900.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 21",
        "reported_date": "2026-12-21",
        "history": [
          {
            "date": "2026-12-08",
            "price": 835
          },
          {
            "date": "2026-12-09",
            "price": 1000
          },
          {
            "date": "2026-12-10",
            "price": 1000
          },
          {
            "date": "2026-12-11",
            "price": 975
          },
          {
            "date": "2026-12-12",
            "price": 750
          },
          {
            "date": "2026-12-13",
            "price": 825
          },
          {
            "date": "2026-12-14",
            "price": 925
          },
          {
            "date": "2026-12-15",
            "price": 875
          },
          {
            "date": "2026-12-16",
            "price": 930
          },
          {
            "date": "2026-12-17",
            "price": 980
          },
          {
            "date": "2026-12-18",
            "price": 950
          },
          {
            "date": "2026-12-19",
            "price": 925
          },
          {
            "date": "2026-12-20",
            "price": 900
          },
          {
            "date": "2026-12-21",
            "price": 875
          }
        ]
      },
      {
        "market_id": "keppetipola",
        "market_name_si": "කැප්පෙටිපොළ",
        "market_name_en": "Keppetipola",
        "price_min": 650.0,
        "price_max": 750.0,
        "price_avg": 700.0,
        "price_retail_avg": 875.0,
        "prev_day_avg": 750.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 850
          },
          {
            "date": "2026-12-10",
            "price": 950
          },
          {
            "date": "2026-12-11",
            "price": 750
          },
          {
            "date": "2026-12-12",
            "price": 800
          },
          {
            "date": "2026-12-13",
            "price": 575
          },
          {
            "date": "2026-12-14",
            "price": 625
          },
          {
            "date": "2026-12-15",
            "price": 850
          },
          {
            "date": "2026-12-16",
            "price": 850
          },
          {
            "date": "2026-12-17",
            "price": 850
          },
          {
            "date": "2026-12-18",
            "price": 825
          },
          {
            "date": "2026-12-19",
            "price": 825
          },
          {
            "date": "2026-12-20",
            "price": 825
          },
          {
            "date": "2026-12-21",
            "price": 750
          },
          {
            "date": "2026-12-22",
            "price": 700
          }
        ]
      }
    ],
    "history": [
      {
        "date": "2026-12-17",
        "price": 825,
        "date_si": "දෙසැම්බර් 17"
      },
      {
        "date": "2026-12-18",
        "price": 765,
        "date_si": "දෙසැම්බර් 18"
      },
      {
        "date": "2026-12-21",
        "price": 850,
        "date_si": "දෙසැම්බර් 21"
      },
      {
        "date": "2026-12-22",
        "price": 825,
        "date_si": "දෙසැම්බර් 22"
      },
      {
        "date": "2026-12-23",
        "price": 800,
        "date_si": "දෙසැම්බර් 23"
      },
      {
        "date": "2026-12-28",
        "price": 700,
        "date_si": "දෙසැම්බර් 28"
      },
      {
        "date": "2026-12-29",
        "price": 485,
        "date_si": "අද (දෙසැම්බර් 29)"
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
    "description_en": "Supplied from Monaragala, Bibile and Hambantota.",
    "description_ta": "மொனராகலை, பிபிலை மற்றும் அம்பாந்தோட்டையிலிருந்து வழங்கப்படுகிறது.",
    "prices": [
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 180.0,
        "price_max": 200.0,
        "price_avg": 190.0,
        "price_retail_avg": 237.5,
        "prev_day_avg": 225,
        "unit": "kg",
        "source": "official",
        "source_name": "Dambulla DEC",
        "product_name": "Lime",
        "reported_at": "අද (දෙසැම්බර් 29)",
        "reported_date": "2026-12-29",
        "history": [
          {
            "date": "2026-12-05",
            "price": 775
          },
          {
            "date": "2026-12-07",
            "price": 675
          },
          {
            "date": "2026-12-08",
            "price": 575
          },
          {
            "date": "2026-12-10",
            "price": 625
          },
          {
            "date": "2026-12-11",
            "price": 675
          },
          {
            "date": "2026-12-15",
            "price": 275
          },
          {
            "date": "2026-12-16",
            "price": 255
          },
          {
            "date": "2026-12-17",
            "price": 190
          },
          {
            "date": "2026-12-18",
            "price": 225
          },
          {
            "date": "2026-12-21",
            "price": 300
          },
          {
            "date": "2026-12-22",
            "price": 210
          },
          {
            "date": "2026-12-23",
            "price": 210
          },
          {
            "date": "2026-12-28",
            "price": 225
          },
          {
            "date": "2026-12-29",
            "price": 190
          }
        ]
      },
      {
        "market_id": "peliyagoda",
        "market_name_si": "පෑලියගොඩ (මැනිං වෙළඳපොල)",
        "market_name_en": "Peliyagoda",
        "price_min": 350.0,
        "price_max": 400.0,
        "price_avg": 375.0,
        "price_retail_avg": 468.75,
        "prev_day_avg": 375.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 850
          },
          {
            "date": "2026-12-10",
            "price": 950
          },
          {
            "date": "2026-12-11",
            "price": 850
          },
          {
            "date": "2026-12-12",
            "price": 550
          },
          {
            "date": "2026-12-13",
            "price": 450
          },
          {
            "date": "2026-12-14",
            "price": 350
          },
          {
            "date": "2026-12-15",
            "price": 350
          },
          {
            "date": "2026-12-16",
            "price": 350
          },
          {
            "date": "2026-12-17",
            "price": 275
          },
          {
            "date": "2026-12-18",
            "price": 275
          },
          {
            "date": "2026-12-19",
            "price": 275
          },
          {
            "date": "2026-12-20",
            "price": 275
          },
          {
            "date": "2026-12-21",
            "price": 375
          },
          {
            "date": "2026-12-22",
            "price": 375
          }
        ]
      },
      {
        "market_id": "kandy",
        "market_name_si": "මහනුවර",
        "market_name_en": "Kandy",
        "price_min": 400.0,
        "price_max": 450.0,
        "price_avg": 425.0,
        "price_retail_avg": 531.25,
        "prev_day_avg": 365.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 775
          },
          {
            "date": "2026-12-10",
            "price": 850
          },
          {
            "date": "2026-12-11",
            "price": 725
          },
          {
            "date": "2026-12-12",
            "price": 575
          },
          {
            "date": "2026-12-13",
            "price": 525
          },
          {
            "date": "2026-12-14",
            "price": 475
          },
          {
            "date": "2026-12-15",
            "price": 325
          },
          {
            "date": "2026-12-16",
            "price": 275
          },
          {
            "date": "2026-12-17",
            "price": 275
          },
          {
            "date": "2026-12-18",
            "price": 275
          },
          {
            "date": "2026-12-19",
            "price": 275
          },
          {
            "date": "2026-12-20",
            "price": 375
          },
          {
            "date": "2026-12-21",
            "price": 365
          },
          {
            "date": "2026-12-22",
            "price": 425
          }
        ]
      },
      {
        "market_id": "meegoda",
        "market_name_si": "මීගොඩ",
        "market_name_en": "Meegoda",
        "price_min": 330.0,
        "price_max": 380.0,
        "price_avg": 355.0,
        "price_retail_avg": 443.75,
        "prev_day_avg": 355.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 21",
        "reported_date": "2026-12-21",
        "history": [
          {
            "date": "2026-12-08",
            "price": 750
          },
          {
            "date": "2026-12-09",
            "price": 815
          },
          {
            "date": "2026-12-10",
            "price": 775
          },
          {
            "date": "2026-12-11",
            "price": 800
          },
          {
            "date": "2026-12-12",
            "price": 675
          },
          {
            "date": "2026-12-13",
            "price": 425
          },
          {
            "date": "2026-12-14",
            "price": 425
          },
          {
            "date": "2026-12-15",
            "price": 375
          },
          {
            "date": "2026-12-16",
            "price": 325
          },
          {
            "date": "2026-12-17",
            "price": 325
          },
          {
            "date": "2026-12-18",
            "price": 330
          },
          {
            "date": "2026-12-19",
            "price": 315
          },
          {
            "date": "2026-12-20",
            "price": 355
          },
          {
            "date": "2026-12-21",
            "price": 355
          }
        ]
      },
      {
        "market_id": "thambuttegama",
        "market_name_si": "තඹුත්තේගම",
        "market_name_en": "Thambuttegama",
        "price_min": 220.0,
        "price_max": 250.0,
        "price_avg": 235.0,
        "price_retail_avg": 293.75,
        "prev_day_avg": 215.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-09",
            "price": 700
          },
          {
            "date": "2026-12-10",
            "price": 650
          },
          {
            "date": "2026-12-11",
            "price": 425
          },
          {
            "date": "2026-12-12",
            "price": 475
          },
          {
            "date": "2026-12-13",
            "price": 465
          },
          {
            "date": "2026-12-14",
            "price": 430
          },
          {
            "date": "2026-12-15",
            "price": 350
          },
          {
            "date": "2026-12-16",
            "price": 285
          },
          {
            "date": "2026-12-17",
            "price": 275
          },
          {
            "date": "2026-12-18",
            "price": 245
          },
          {
            "date": "2026-12-19",
            "price": 225
          },
          {
            "date": "2026-12-20",
            "price": 235
          },
          {
            "date": "2026-12-21",
            "price": 215
          },
          {
            "date": "2026-12-22",
            "price": 235
          }
        ]
      },
      {
        "market_id": "bandarawela",
        "market_name_si": "බණ්ඩාරවෙල",
        "market_name_en": "Bandarawela",
        "price_min": 350.0,
        "price_max": 400.0,
        "price_avg": 375.0,
        "price_retail_avg": 468.75,
        "prev_day_avg": 375.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 22",
        "reported_date": "2026-12-22",
        "history": [
          {
            "date": "2026-12-06",
            "price": 850
          },
          {
            "date": "2026-12-08",
            "price": 850
          },
          {
            "date": "2026-12-09",
            "price": 850
          },
          {
            "date": "2026-12-10",
            "price": 925
          },
          {
            "date": "2026-12-11",
            "price": 925
          },
          {
            "date": "2026-12-12",
            "price": 650
          },
          {
            "date": "2026-12-13",
            "price": 575
          },
          {
            "date": "2026-12-15",
            "price": 400
          },
          {
            "date": "2026-12-16",
            "price": 375
          },
          {
            "date": "2026-12-17",
            "price": 325
          },
          {
            "date": "2026-12-18",
            "price": 310
          },
          {
            "date": "2026-12-19",
            "price": 325
          },
          {
            "date": "2026-12-20",
            "price": 375
          },
          {
            "date": "2026-12-22",
            "price": 375
          }
        ]
      },
      {
        "market_id": "veyangoda",
        "market_name_si": "වෑයන්ගොඩ",
        "market_name_en": "Veyangoda",
        "price_min": 340.0,
        "price_max": 370.0,
        "price_avg": 355.0,
        "price_retail_avg": 443.75,
        "prev_day_avg": 355.0,
        "unit": "kg",
        "source": "official",
        "source_name": "HARTI via GoviSaviya",
        "reported_at": "දෙසැම්බර් 21",
        "reported_date": "2026-12-21",
        "history": [
          {
            "date": "2026-12-08",
            "price": 825
          },
          {
            "date": "2026-12-09",
            "price": 800
          },
          {
            "date": "2026-12-10",
            "price": 775
          },
          {
            "date": "2026-12-11",
            "price": 800
          },
          {
            "date": "2026-12-12",
            "price": 675
          },
          {
            "date": "2026-12-13",
            "price": 475
          },
          {
            "date": "2026-12-14",
            "price": 425
          },
          {
            "date": "2026-12-15",
            "price": 405
          },
          {
            "date": "2026-12-16",
            "price": 325
          },
          {
            "date": "2026-12-17",
            "price": 325
          },
          {
            "date": "2026-12-18",
            "price": 325
          },
          {
            "date": "2026-12-19",
            "price": 340
          },
          {
            "date": "2026-12-20",
            "price": 355
          },
          {
            "date": "2026-12-21",
            "price": 355
          }
        ]
      }
    ],
    "history": [
      {
        "date": "2026-12-17",
        "price": 190,
        "date_si": "දෙසැම්බර් 17"
      },
      {
        "date": "2026-12-18",
        "price": 225,
        "date_si": "දෙසැම්බර් 18"
      },
      {
        "date": "2026-12-21",
        "price": 300,
        "date_si": "දෙසැම්බර් 21"
      },
      {
        "date": "2026-12-22",
        "price": 210,
        "date_si": "දෙසැම්බර් 22"
      },
      {
        "date": "2026-12-23",
        "price": 210,
        "date_si": "දෙසැම්බර් 23"
      },
      {
        "date": "2026-12-28",
        "price": 225,
        "date_si": "දෙසැම්බර් 28"
      },
      {
        "date": "2026-12-29",
        "price": 190,
        "date_si": "අද (දෙසැම්බර් 29)"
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
    "description_en": "Fresh greens from the Gampaha and Kalutara areas.",
    "description_ta": "கம்பஹா மற்றும் களுத்துறை பகுதிகளின் புதிய கீரை.",
    "prices": [
      {
        "market_id": "dambulla",
        "market_name_si": "දඹුල්ල",
        "market_name_en": "Dambulla",
        "price_min": 50.0,
        "price_max": 60.0,
        "price_avg": 55.0,
        "price_retail_avg": 68.75,
        "prev_day_avg": 32,
        "unit": "මිටිය",
        "source": "official",
        "source_name": "Dambulla DEC",
        "product_name": "Gotukola",
        "reported_at": "අද (දෙසැම්බර් 29)",
        "reported_date": "2026-12-29",
        "history": [
          {
            "date": "2026-12-05",
            "price": 38
          },
          {
            "date": "2026-12-07",
            "price": 28
          },
          {
            "date": "2026-12-08",
            "price": 38
          },
          {
            "date": "2026-12-10",
            "price": 32
          },
          {
            "date": "2026-12-11",
            "price": 32
          },
          {
            "date": "2026-12-15",
            "price": 32
          },
          {
            "date": "2026-12-16",
            "price": 32
          },
          {
            "date": "2026-12-17",
            "price": 32
          },
          {
            "date": "2026-12-18",
            "price": 32
          },
          {
            "date": "2026-12-21",
            "price": 32
          },
          {
            "date": "2026-12-22",
            "price": 32
          },
          {
            "date": "2026-12-23",
            "price": 35
          },
          {
            "date": "2026-12-28",
            "price": 32
          },
          {
            "date": "2026-12-29",
            "price": 55
          }
        ]
      }
    ],
    "history": [
      {
        "date": "2026-12-17",
        "price": 32,
        "date_si": "දෙසැම්බර් 17"
      },
      {
        "date": "2026-12-18",
        "price": 32,
        "date_si": "දෙසැම්බර් 18"
      },
      {
        "date": "2026-12-21",
        "price": 32,
        "date_si": "දෙසැම්බර් 21"
      },
      {
        "date": "2026-12-22",
        "price": 32,
        "date_si": "දෙසැම්බර් 22"
      },
      {
        "date": "2026-12-23",
        "price": 35,
        "date_si": "දෙසැම්බර් 23"
      },
      {
        "date": "2026-12-28",
        "price": 32,
        "date_si": "දෙසැම්බර් 28"
      },
      {
        "date": "2026-12-29",
        "price": 55,
        "date_si": "අද (දෙසැම්බර් 29)"
      }
    ]
  }
];

export const OFFICIAL_SOURCES = [
  {
    name_si: 'දඹුල්ල විශේෂිත ආර්ථික මධ්‍යස්ථානය',
    name_en: 'Dambulla Dedicated Economic Centre (Dambulla DEC)',
    name_ta: 'தம்புள்ள சிறப்பு பொருளாதார மையம் (Dambulla DEC)',
    description_si: 'දඹුල්ල ආර්ථික මධ්‍යස්ථානයේ නිල දෛනික තොග මිල (අවම - උපරිම) සහ මිල ඉතිහාසය.',
    description_en: 'Official daily wholesale prices (min - max) and price history from the Dambulla Economic Centre.',
    description_ta: 'தம்புள்ள பொருளாதார மையத்தின் அதிகாரப்பூர்வ தினசரி மொத்த விலைகள் (குறைந்தது - அதிகபட்சம்) மற்றும் விலை வரலாறு.',
    website: 'https://dambulladec.com'
  },
  {
    name_si: 'HARTI - හෙක්ටර් කොබ්බෑකඩුව කෘෂිකාර්මික පර්යේෂණ හා පුහුණු කිරීමේ ආයතනය (GoviSaviya හරහා)',
    name_en: 'HARTI daily wholesale prices, via GoviSaviya',
    name_ta: 'HARTI தினசரி மொத்த விலைகள் (GoviSaviya வழியாக)',
    description_si: 'පෑලියගොඩ, මහනුවර, නුවරඑළිය, මීගොඩ, තඹුත්තේගම, බණ්ඩාරවෙල, වෑයන්ගොඩ ආදී ආර්ථික මධ්‍යස්ථානවල දෛනික තොග මිල. දත්ත GoviSaviya (govisaviya.lk) මගින් සපයයි.',
    description_en: 'Daily wholesale prices from economic centres such as Peliyagoda, Kandy, Nuwara Eliya, Meegoda, Thambuttegama, Bandarawela and Veyangoda. Data provided by GoviSaviya (govisaviya.lk).',
    description_ta: 'பேலியகொடை, கண்டி, நுவரெலியா, மீகொட, தம்புத்தேகம, பண்டாரவளை, வேயங்கொடை போன்ற பொருளாதார மையங்களின் தினசரி மொத்த விலைகள். தரவு GoviSaviya (govisaviya.lk) மூலம் வழங்கப்படுகிறது.',
    website: 'https://govisaviya.lk/daily-vegetable-prices'
  }
];
