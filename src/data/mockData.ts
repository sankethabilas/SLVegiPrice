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
    id: 'carrot',
    name_si: 'කැරට්',
    name_en: 'Carrot',
    name_ta: 'கேரட்',
    category: 'upcountry',
    unit: '1 kg',
    image: '/images/carrot.png',
    description_si: 'නුවරඑළිය සහ කැප්පෙටිපොළ ප්‍රදේශවලින් ප්‍රධාන වශයෙන් සපයනු ලැබේ.',
    prices: [
      { market_id: 'pettah', market_name_si: 'පිටකොටුව', market_name_en: 'Pettah', price_min: 240, price_max: 280, price_avg: 260, price_retail_avg: 310, prev_day_avg: 290, unit: 'kg', source: 'official', source_name: 'HARTI / DCS', reported_at: 'පෙ.ව. 10:30' },
      { market_id: 'dambulla', market_name_si: 'දඹුල්ල', market_name_en: 'Dambulla', price_min: 210, price_max: 250, price_avg: 230, price_retail_avg: 270, prev_day_avg: 255, unit: 'kg', source: 'official', source_name: 'HARTI', reported_at: 'පෙ.ව. 09:15' },
      { market_id: 'narahenpita', market_name_si: 'නාරාහේන්පිට', market_name_en: 'Narahenpita', price_min: 270, price_max: 320, price_avg: 295, price_retail_avg: 340, prev_day_avg: 320, unit: 'kg', source: 'official', source_name: 'DCS', reported_at: 'පෙ.ව. 11:00' },
      { market_id: 'kandy', market_name_si: 'මහනුවර', market_name_en: 'Kandy', price_min: 230, price_max: 270, price_avg: 250, price_retail_avg: 290, prev_day_avg: 265, unit: 'kg', source: 'official', source_name: 'DOA SHEP', reported_at: 'පෙ.ව. 10:00' },
    ],
    history: [
      { date: '2026-07-19', date_si: 'ජූලි 19', price: 310 },
      { date: '2026-07-20', date_si: 'ජූලි 20', price: 305 },
      { date: '2026-07-21', date_si: 'ජූලි 21', price: 295 },
      { date: '2026-07-22', date_si: 'ජූලි 22', price: 290 },
      { date: '2026-07-23', date_si: 'ජූලි 23', price: 280 },
      { date: '2026-07-24', date_si: 'ජූලි 24', price: 270 },
      { date: '2026-07-25', date_si: 'අද (ජූලි 25)', price: 260 },
    ]
  },
  {
    id: 'beans',
    name_si: 'බෝංචි',
    name_en: 'Green Beans',
    name_ta: 'பீன்ஸ்',
    category: 'upcountry',
    unit: '1 kg',
    image: 'https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?w=400&q=80',
    description_si: 'බණ්ඩාරවෙල, වැලිමඩ සහ මහනුවර ප්‍රදේශවලින් පැමිණේ.',
    prices: [
      { market_id: 'pettah', market_name_si: 'පිටකොටුව', market_name_en: 'Pettah', price_min: 280, price_max: 340, price_avg: 310, price_retail_avg: 360, prev_day_avg: 280, unit: 'kg', source: 'official', source_name: 'HARTI', reported_at: 'පෙ.ව. 10:30' },
      { market_id: 'dambulla', market_name_si: 'දඹුල්ල', market_name_en: 'Dambulla', price_min: 250, price_max: 300, price_avg: 275, price_retail_avg: 320, prev_day_avg: 245, unit: 'kg', source: 'official', source_name: 'HARTI', reported_at: 'පෙ.ව. 09:15' },
      { market_id: 'narahenpita', market_name_si: 'නාරාහේන්පිට', market_name_en: 'Narahenpita', price_min: 320, price_max: 380, price_avg: 350, price_retail_avg: 400, prev_day_avg: 310, unit: 'kg', source: 'official', source_name: 'DCS', reported_at: 'පෙ.ව. 11:00' },
      { market_id: 'kandy', market_name_si: 'මහනුවර', market_name_en: 'Kandy', price_min: 260, price_max: 310, price_avg: 285, price_retail_avg: 330, prev_day_avg: 260, unit: 'kg', source: 'official', source_name: 'DOA SHEP', reported_at: 'පෙ.ව. 10:00' },
    ],
    history: [
      { date: '2026-07-19', date_si: 'ජූලි 19', price: 250 },
      { date: '2026-07-20', date_si: 'ජූලි 20', price: 260 },
      { date: '2026-07-21', date_si: 'ජූලි 21', price: 270 },
      { date: '2026-07-22', date_si: 'ජූලි 22', price: 280 },
      { date: '2026-07-23', date_si: 'ජූලි 23', price: 290 },
      { date: '2026-07-24', date_si: 'ජූලි 24', price: 300 },
      { date: '2026-07-25', date_si: 'අද (ජූලි 25)', price: 310 },
    ]
  },
  {
    id: 'leeks',
    name_si: 'ලීක්ස්',
    name_en: 'Leeks',
    name_ta: 'லீக்ஸ்',
    category: 'upcountry',
    unit: '1 kg',
    image: 'https://images.unsplash.com/photo-1590779033100-9f60a05a013d?w=400&q=80',
    description_si: 'නුවරඑළිය එළවළු ප්‍රධාන වශයෙන් අඩංගු වේ.',
    prices: [
      { market_id: 'pettah', market_name_si: 'පිටකොටුව', market_name_en: 'Pettah', price_min: 190, price_max: 230, price_avg: 210, price_retail_avg: 250, prev_day_avg: 220, unit: 'kg', source: 'official', source_name: 'HARTI', reported_at: 'පෙ.ව. 10:30' },
      { market_id: 'dambulla', market_name_si: 'දඹුල්ල', market_name_en: 'Dambulla', price_min: 170, price_max: 210, price_avg: 190, price_retail_avg: 220, prev_day_avg: 200, unit: 'kg', source: 'official', source_name: 'HARTI', reported_at: 'පෙ.ව. 09:15' },
      { market_id: 'narahenpita', market_name_si: 'නාරාහේන්පිට', market_name_en: 'Narahenpita', price_min: 220, price_max: 260, price_avg: 240, price_retail_avg: 280, prev_day_avg: 250, unit: 'kg', source: 'official', source_name: 'DCS', reported_at: 'පෙ.ව. 11:00' }
    ],
    history: [
      { date: '2026-07-19', date_si: 'ජූලි 19', price: 230 },
      { date: '2026-07-20', date_si: 'ජූලි 20', price: 225 },
      { date: '2026-07-21', date_si: 'ජූලි 21', price: 220 },
      { date: '2026-07-22', date_si: 'ජූලි 22', price: 215 },
      { date: '2026-07-23', date_si: 'ජූලි 23', price: 210 },
      { date: '2026-07-24', date_si: 'ජූලි 24', price: 210 },
      { date: '2026-07-25', date_si: 'අද (ජූලි 25)', price: 210 },
    ]
  },
  {
    id: 'cabbage',
    name_si: 'ගෝවා',
    name_en: 'Cabbage',
    name_ta: 'முட்டைக்கோஸ்',
    category: 'upcountry',
    unit: '1 kg',
    image: 'https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=400&q=80',
    description_si: 'නුවරඑළිය සහ බණ්ඩාරවෙලින් මධ්‍යම වෙළඳපොල වෙත යවනු ලැබේ.',
    prices: [
      { market_id: 'pettah', market_name_si: 'පිටකොටුව', market_name_en: 'Pettah', price_min: 140, price_max: 180, price_avg: 160, price_retail_avg: 200, prev_day_avg: 185, unit: 'kg', source: 'official', source_name: 'HARTI', reported_at: 'පෙ.ව. 10:30' },
      { market_id: 'dambulla', market_name_si: 'දඹුල්ල', market_name_en: 'Dambulla', price_min: 120, price_max: 150, price_avg: 135, price_retail_avg: 170, prev_day_avg: 160, unit: 'kg', source: 'official', source_name: 'HARTI', reported_at: 'පෙ.ව. 09:15' },
      { market_id: 'narahenpita', market_name_si: 'නාරාහේන්පිට', market_name_en: 'Narahenpita', price_min: 170, price_max: 210, price_avg: 190, price_retail_avg: 230, prev_day_avg: 210, unit: 'kg', source: 'official', source_name: 'DCS', reported_at: 'පෙ.ව. 11:00' }
    ],
    history: [
      { date: '2026-07-19', date_si: 'ජූලි 19', price: 210 },
      { date: '2026-07-20', date_si: 'ජූලි 20', price: 200 },
      { date: '2026-07-21', date_si: 'ජූලි 21', price: 190 },
      { date: '2026-07-22', date_si: 'ජූලි 22', price: 180 },
      { date: '2026-07-23', date_si: 'ජූලි 23', price: 175 },
      { date: '2026-07-24', date_si: 'ජූලි 24', price: 165 },
      { date: '2026-07-25', date_si: 'අද (ජූලි 25)', price: 160 },
    ]
  },
  {
    id: 'brinjal',
    name_si: 'වම්බටු',
    name_en: 'Brinjal / Eggplant',
    name_ta: 'கத்தரிக்காய்',
    category: 'lowcountry',
    unit: '1 kg',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400&q=80',
    description_si: 'අනුරාධපුරය, කුරුණෑගල සහ මොණරාගල ප්‍රදේශවලින් නිෂ්පාදනය කෙරේ.',
    prices: [
      { market_id: 'pettah', market_name_si: 'පිටකොටුව', market_name_en: 'Pettah', price_min: 180, price_max: 240, price_avg: 210, price_retail_avg: 250, prev_day_avg: 240, unit: 'kg', source: 'official', source_name: 'HARTI', reported_at: 'පෙ.ව. 10:30' },
      { market_id: 'dambulla', market_name_si: 'දඹුල්ල', market_name_en: 'Dambulla', price_min: 150, price_max: 200, price_avg: 175, price_retail_avg: 210, prev_day_avg: 200, unit: 'kg', source: 'official', source_name: 'HARTI', reported_at: 'පෙ.ව. 09:15' },
      { market_id: 'narahenpita', market_name_si: 'නාරාහේන්පිට', market_name_en: 'Narahenpita', price_min: 220, price_max: 270, price_avg: 245, price_retail_avg: 280, prev_day_avg: 270, unit: 'kg', source: 'official', source_name: 'DCS', reported_at: 'පෙ.ව. 11:00' }
    ],
    history: [
      { date: '2026-07-19', date_si: 'ජූලි 19', price: 260 },
      { date: '2026-07-20', date_si: 'ජූලි 20', price: 250 },
      { date: '2026-07-21', date_si: 'ජූලි 21', price: 240 },
      { date: '2026-07-22', date_si: 'ජූලි 22', price: 230 },
      { date: '2026-07-23', date_si: 'ජූලි 23', price: 220 },
      { date: '2026-07-24', date_si: 'ජූලි 24', price: 215 },
      { date: '2026-07-25', date_si: 'අද (ජූලි 25)', price: 210 },
    ]
  },
  {
    id: 'ladies_finger',
    name_si: 'බණ්ඩක්කා',
    name_en: 'Ladies Fingers / Okra',
    name_ta: 'வெண்டி',
    category: 'lowcountry',
    unit: '1 kg',
    image: 'https://images.unsplash.com/photo-1425543103986-22abb7d7e8d2?w=400&q=80',
    description_si: 'පහතරට වගා ප්‍රදේශවලින් ඉතා නැවුම්ව දිනපතා සැපයේ.',
    prices: [
      { market_id: 'pettah', market_name_si: 'පිටකොටුව', market_name_en: 'Pettah', price_min: 150, price_max: 190, price_avg: 170, price_retail_avg: 210, prev_day_avg: 195, unit: 'kg', source: 'official', source_name: 'HARTI', reported_at: 'පෙ.ව. 10:30' },
      { market_id: 'dambulla', market_name_si: 'දඹුල්ල', market_name_en: 'Dambulla', price_min: 120, price_max: 160, price_avg: 140, price_retail_avg: 180, prev_day_avg: 165, unit: 'kg', source: 'official', source_name: 'HARTI', reported_at: 'පෙ.ව. 09:15' },
      { market_id: 'narahenpita', market_name_si: 'නාරාහේන්පිට', market_name_en: 'Narahenpita', price_min: 180, price_max: 220, price_avg: 200, price_retail_avg: 240, prev_day_avg: 220, unit: 'kg', source: 'official', source_name: 'DCS', reported_at: 'පෙ.ව. 11:00' }
    ],
    history: [
      { date: '2026-07-19', date_si: 'ජූලි 19', price: 220 },
      { date: '2026-07-20', date_si: 'ජූලි 20', price: 210 },
      { date: '2026-07-21', date_si: 'ජූලි 21', price: 200 },
      { date: '2026-07-22', date_si: 'ජූලි 22', price: 190 },
      { date: '2026-07-23', date_si: 'ජූලි 23', price: 185 },
      { date: '2026-07-24', date_si: 'ජූලි 24', price: 175 },
      { date: '2026-07-25', date_si: 'අද (ජූලි 25)', price: 170 },
    ]
  },
  {
    id: 'tomato',
    name_si: 'තක්කාලි',
    name_en: 'Tomato',
    name_ta: 'தக்காளி',
    category: 'lowcountry',
    unit: '1 kg',
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&q=80',
    description_si: 'සූරියවැව, කප්පෙටිපොල සහ සූරියකන්ද ප්‍රදේශවලින් ලැබේ.',
    prices: [
      { market_id: 'pettah', market_name_si: 'පිටකොටුව', market_name_en: 'Pettah', price_min: 220, price_max: 280, price_avg: 250, price_retail_avg: 290, prev_day_avg: 190, unit: 'kg', source: 'official', source_name: 'HARTI', reported_at: 'පෙ.ව. 10:30' },
      { market_id: 'dambulla', market_name_si: 'දඹුල්ල', market_name_en: 'Dambulla', price_min: 190, price_max: 240, price_avg: 215, price_retail_avg: 255, prev_day_avg: 160, unit: 'kg', source: 'official', source_name: 'HARTI', reported_at: 'පෙ.ව. 09:15' },
      { market_id: 'narahenpita', market_name_si: 'නාරාහේන්පිට', market_name_en: 'Narahenpita', price_min: 260, price_max: 320, price_avg: 290, price_retail_avg: 330, prev_day_avg: 220, unit: 'kg', source: 'official', source_name: 'DCS', reported_at: 'පෙ.ව. 11:00' }
    ],
    history: [
      { date: '2026-07-19', date_si: 'ජූලි 19', price: 170 },
      { date: '2026-07-20', date_si: 'ජූලි 20', price: 180 },
      { date: '2026-07-21', date_si: 'ජූලි 21', price: 195 },
      { date: '2026-07-22', date_si: 'ජූලි 22', price: 210 },
      { date: '2026-07-23', date_si: 'ජූලි 23', price: 230 },
      { date: '2026-07-24', date_si: 'ජූලි 24', price: 240 },
      { date: '2026-07-25', date_si: 'අද (ජූලි 25)', price: 250 },
    ]
  },
  {
    id: 'potato_local',
    name_si: 'දේශීය අර්තාපල් (අල)',
    name_en: 'Local Potato',
    name_ta: 'உள்ளூர் உருளைக்கிழங்கு',
    category: 'roots_onions',
    unit: '1 kg',
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&q=80',
    description_si: 'නුවරඑළිය සහ වැලිමඩ අර්තාපල් අස්වැන්න.',
    prices: [
      { market_id: 'pettah', market_name_si: 'පිටකොටුව', market_name_en: 'Pettah', price_min: 290, price_max: 340, price_avg: 315, price_retail_avg: 360, prev_day_avg: 325, unit: 'kg', source: 'official', source_name: 'HARTI', reported_at: 'පෙ.ව. 10:30' },
      { market_id: 'dambulla', market_name_si: 'දඹුල්ල', market_name_en: 'Dambulla', price_min: 270, price_max: 310, price_avg: 290, price_retail_avg: 330, prev_day_avg: 300, unit: 'kg', source: 'official', source_name: 'HARTI', reported_at: 'පෙ.ව. 09:15' },
      { market_id: 'narahenpita', market_name_si: 'නාරාහේන්පිට', market_name_en: 'Narahenpita', price_min: 320, price_max: 370, price_avg: 345, price_retail_avg: 390, prev_day_avg: 350, unit: 'kg', source: 'official', source_name: 'DCS', reported_at: 'පෙ.ව. 11:00' }
    ],
    history: [
      { date: '2026-07-19', date_si: 'ජූලි 19', price: 340 },
      { date: '2026-07-20', date_si: 'ජූලි 20', price: 335 },
      { date: '2026-07-21', date_si: 'ජූලි 21', price: 330 },
      { date: '2026-07-22', date_si: 'ජූලි 22', price: 325 },
      { date: '2026-07-23', date_si: 'ජූලි 23', price: 320 },
      { date: '2026-07-24', date_si: 'ජූලි 24', price: 318 },
      { date: '2026-07-25', date_si: 'අද (ජූලි 25)', price: 315 },
    ]
  },
  {
    id: 'big_onion',
    name_si: 'ලොකු ළූණු',
    name_en: 'Big Onion (Imported/Local)',
    name_ta: 'பெரிய வெங்காயம்',
    category: 'roots_onions',
    unit: '1 kg',
    image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400&q=80',
    description_si: 'දඹුල්ල සහ ඉන්දියාවෙන්/පාකිස්තානයෙන් ආනයනික ළූණු.',
    prices: [
      { market_id: 'pettah', market_name_si: 'පිටකොටුව', market_name_en: 'Pettah', price_min: 240, price_max: 290, price_avg: 265, price_retail_avg: 300, prev_day_avg: 250, unit: 'kg', source: 'official', source_name: 'HARTI / CBSL', reported_at: 'පෙ.ව. 10:30' },
      { market_id: 'dambulla', market_name_si: 'දඹුල්ල', market_name_en: 'Dambulla', price_min: 220, price_max: 260, price_avg: 240, price_retail_avg: 280, prev_day_avg: 230, unit: 'kg', source: 'official', source_name: 'HARTI', reported_at: 'පෙ.ව. 09:15' },
      { market_id: 'narahenpita', market_name_si: 'නාරාහේන්පිට', market_name_en: 'Narahenpita', price_min: 270, price_max: 310, price_avg: 290, price_retail_avg: 330, prev_day_avg: 275, unit: 'kg', source: 'official', source_name: 'DCS', reported_at: 'පෙ.ව. 11:00' }
    ],
    history: [
      { date: '2026-07-19', date_si: 'ජූලි 19', price: 235 },
      { date: '2026-07-20', date_si: 'ජූලි 20', price: 240 },
      { date: '2026-07-21', date_si: 'ජූලි 21', price: 245 },
      { date: '2026-07-22', date_si: 'ජූලි 22', price: 250 },
      { date: '2026-07-23', date_si: 'ජූලි 23', price: 255 },
      { date: '2026-07-24', date_si: 'ජූලි 24', price: 260 },
      { date: '2026-07-25', date_si: 'අද (ජූලි 25)', price: 265 },
    ]
  },
  {
    id: 'green_chilli',
    name_si: 'අමු මිරිස්',
    name_en: 'Green Chilli',
    name_ta: 'பச்சை மிளகாய்',
    category: 'chillies_spices',
    unit: '1 kg',
    image: 'https://images.unsplash.com/photo-1588252303782-cb80119abd6d?w=400&q=80',
    description_si: 'පුත්තලම, තඹුත්තේගම සහ යාපනයෙන් පැමිණෙන උසස් මිරිස්.',
    prices: [
      { market_id: 'pettah', market_name_si: 'පිටකොටුව', market_name_en: 'Pettah', price_min: 520, price_max: 620, price_avg: 570, price_retail_avg: 650, prev_day_avg: 680, unit: 'kg', source: 'official', source_name: 'HARTI', reported_at: 'පෙ.ව. 10:30' },
      { market_id: 'dambulla', market_name_si: 'දඹුල්ල', market_name_en: 'Dambulla', price_min: 480, price_max: 560, price_avg: 520, price_retail_avg: 600, prev_day_avg: 620, unit: 'kg', source: 'official', source_name: 'HARTI', reported_at: 'පෙ.ව. 09:15' },
      { market_id: 'narahenpita', market_name_si: 'නාරාහේන්පිට', market_name_en: 'Narahenpita', price_min: 580, price_max: 680, price_avg: 630, price_retail_avg: 720, prev_day_avg: 730, unit: 'kg', source: 'official', source_name: 'DCS', reported_at: 'පෙ.ව. 11:00' }
    ],
    history: [
      { date: '2026-07-19', date_si: 'ජූලි 19', price: 740 },
      { date: '2026-07-20', date_si: 'ජූලි 20', price: 710 },
      { date: '2026-07-21', date_si: 'ජූලි 21', price: 680 },
      { date: '2026-07-22', date_si: 'ජූලි 22', price: 640 },
      { date: '2026-07-23', date_si: 'ජූලි 23', price: 610 },
      { date: '2026-07-24', date_si: 'ජූලි 24', price: 590 },
      { date: '2026-07-25', date_si: 'අද (ජූලි 25)', price: 570 },
    ]
  },
  {
    id: 'lime',
    name_si: 'දෙහි',
    name_en: 'Lime',
    name_ta: 'எலுமிச்சை',
    category: 'chillies_spices',
    unit: '1 kg',
    image: 'https://images.unsplash.com/photo-1534531173927-aeb928d54385?w=400&q=80',
    description_si: 'මොණරාගල, බිබිල සහ හම්බන්තොටින් සැපයේ.',
    prices: [
      { market_id: 'pettah', market_name_si: 'පිටකොටුව', market_name_en: 'Pettah', price_min: 420, price_max: 520, price_avg: 470, price_retail_avg: 540, prev_day_avg: 410, unit: 'kg', source: 'official', source_name: 'HARTI', reported_at: 'පෙ.ව. 10:30' },
      { market_id: 'dambulla', market_name_si: 'දඹුල්ල', market_name_en: 'Dambulla', price_min: 380, price_max: 460, price_avg: 420, price_retail_avg: 480, prev_day_avg: 370, unit: 'kg', source: 'official', source_name: 'HARTI', reported_at: 'පෙ.ව. 09:15' },
      { market_id: 'narahenpita', market_name_si: 'නාරාහේන්පිට', market_name_en: 'Narahenpita', price_min: 480, price_max: 580, price_avg: 530, price_retail_avg: 600, prev_day_avg: 460, unit: 'kg', source: 'official', source_name: 'DCS', reported_at: 'පෙ.ව. 11:00' }
    ],
    history: [
      { date: '2026-07-19', date_si: 'ජූලි 19', price: 390 },
      { date: '2026-07-20', date_si: 'ජූලි 20', price: 400 },
      { date: '2026-07-21', date_si: 'ජූලි 21', price: 420 },
      { date: '2026-07-22', date_si: 'ජූලි 22', price: 435 },
      { date: '2026-07-23', date_si: 'ජූලි 23', price: 450 },
      { date: '2026-07-24', date_si: 'ජූලි 24', price: 460 },
      { date: '2026-07-25', date_si: 'අද (ජූලි 25)', price: 470 },
    ]
  },
  {
    id: 'mukunuwenna',
    name_si: 'මුකුණුවැන්න',
    name_en: 'Mukunuwenna',
    name_ta: 'பொன்னாங்கண்ணி',
    category: 'leafy_greens',
    unit: '1 මිටිය (bundle)',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&q=80',
    description_si: 'දේශීය ගොවිපලවලින් ලබාගන්නා අලුත් කොළ මිටි.',
    prices: [
      { market_id: 'pettah', market_name_si: 'පිටකොටුව', market_name_en: 'Pettah', price_min: 50, price_max: 70, price_avg: 60, price_retail_avg: 80, prev_day_avg: 60, unit: 'මිටිය', source: 'official', source_name: 'HARTI', reported_at: 'පෙ.ව. 10:30' },
      { market_id: 'dambulla', market_name_si: 'දඹුල්ල', market_name_en: 'Dambulla', price_min: 40, price_max: 60, price_avg: 50, price_retail_avg: 70, prev_day_avg: 50, unit: 'මිටිය', source: 'official', source_name: 'HARTI', reported_at: 'පෙ.ව. 09:15' },
      { market_id: 'narahenpita', market_name_si: 'නාරාහේන්පිට', market_name_en: 'Narahenpita', price_min: 60, price_max: 80, price_avg: 70, price_retail_avg: 90, prev_day_avg: 70, unit: 'මිටිය', source: 'official', source_name: 'DCS', reported_at: 'පෙ.ව. 11:00' }
    ],
    history: [
      { date: '2026-07-19', date_si: 'ජූලි 19', price: 60 },
      { date: '2026-07-20', date_si: 'ජූලි 20', price: 60 },
      { date: '2026-07-21', date_si: 'ජූලි 21', price: 60 },
      { date: '2026-07-22', date_si: 'ජූලි 22', price: 60 },
      { date: '2026-07-23', date_si: 'ජූලි 23', price: 60 },
      { date: '2026-07-24', date_si: 'ජූලි 24', price: 60 },
      { date: '2026-07-25', date_si: 'අද (ජූලි 25)', price: 60 },
    ]
  },
  {
    id: 'gotukola',
    name_si: 'ගොටුකොළ',
    name_en: 'Gotukola',
    name_ta: 'வல்லாரை',
    category: 'leafy_greens',
    unit: '1 මිටිය (bundle)',
    image: '/images/gotukola.png',
    description_si: 'ගම්පහ සහ කළුතර ප්‍රදේශවල නැවුම් පළා.',
    prices: [
      { market_id: 'pettah', market_name_si: 'පිටකොටුව', market_name_en: 'Pettah', price_min: 60, price_max: 90, price_avg: 75, price_retail_avg: 95, prev_day_avg: 80, unit: 'මිටිය', source: 'official', source_name: 'HARTI', reported_at: 'පෙ.ව. 10:30' },
      { market_id: 'narahenpita', market_name_si: 'නාරාහේන්පිට', market_name_en: 'Narahenpita', price_min: 70, price_max: 100, price_avg: 85, price_retail_avg: 110, prev_day_avg: 90, unit: 'මිටිය', source: 'official', source_name: 'DCS', reported_at: 'පෙ.ව. 11:00' }
    ],
    history: [
      { date: '2026-07-19', date_si: 'ජූලි 19', price: 85 },
      { date: '2026-07-20', date_si: 'ජූලි 20', price: 85 },
      { date: '2026-07-21', date_si: 'ජූලි 21', price: 80 },
      { date: '2026-07-22', date_si: 'ජූලි 22', price: 80 },
      { date: '2026-07-23', date_si: 'ජූලි 23', price: 75 },
      { date: '2026-07-24', date_si: 'ජූලි 24', price: 75 },
      { date: '2026-07-25', date_si: 'අද (ජූලි 25)', price: 75 },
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
