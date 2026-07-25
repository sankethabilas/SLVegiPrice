import { Language } from '../types';

export const TRANSLATIONS: Record<Language, Record<string, string>> = {
  si: {
    app_title: 'අද එළවළු මිල',
    app_subtitle: 'ශ්‍රී ලංකාවේ ප්‍රධාන වෙළඳපොලවල දෛනික හා සජීවී එළවළු මිල ගණන්',
    nav_home: 'මුල් පිටුව',
    nav_all_prices: 'සියලු මිල ගණන්',
    nav_comparison: 'වෙළඳපොල සංසන්දනය',
    nav_trends: 'මිල ප්‍රවණතා',
    nav_shopping_list: 'සාප්පු ලැයිස්තුව',
    nav_alerts: 'මිල ඇඟවීම්',
    nav_report: 'මිල වාර්තා කරන්න',
    nav_about: 'අප ගැන',
    
    // Header & Ticker
    hourly_updated: 'පැයක් පාසා යාවත්කාලීන වේ',
    last_update: 'අවසන් යාවත්කාලීන කිරීම',
    next_update: 'ඊළඟ යාවත්කාලීන කිරීම',
    select_market: 'ඔබේ වෙළඳපොල',
    search_placeholder: 'එළවළු නමින් සොයන්න (උදා: කැරට්, තක්කාලි, බෝංචි)...',
    
    // Movers
    top_movers_title: 'අද වැඩිම / අඩුම මිල වෙනස්වීම්',
    price_dropped: 'මිල අඩු වූ',
    price_increased: 'මිල වැඩි වූ',

    // Table & Cards
    col_vegetable: 'එළවළු වර්ගය',
    col_market: 'වෙළඳපොල',
    col_wholesale_range: 'තොග මිල පරාසය (1kg)',
    col_avg_price: 'සාමාන්‍ය තොග මිල',
    col_retail_price: 'සැකසූ සില്ലර මිල',
    col_change: 'දින 1 වෙනස',
    col_action: 'ක්‍රියාමාර්ග',
    
    // Actions
    btn_add_list: 'ලැයිස්තුවට',
    btn_set_alert: 'ඇඟවීම්',
    btn_trend: 'ප්‍රවණතා',
    btn_compare: 'සංසන්දනය',
    btn_report_spot: 'මිල වාර්තා කරන්න',

    // Crowdsourced section
    user_reports_title: 'පරිශීලක සජීවී වාර්තා (Spot Reports)',
    user_reports_desc: 'ගැනුම්කරුවන් සහ වෙළෙන්දන් විසින් සජීවීව වාර්තා කරන ලද මිල ගණන්',
    report_btn: 'නව මිලක් වාර්තා කරන්න',
    verified_badge: 'තහවුරු කළ',
    unverified_badge: 'තහවුරු කරමින් පවතී',
    upvote: 'තහවුරුයි',
    
    // Calculator / Shopping List
    shopping_title: 'එළවළු සාප්පු ලැයිස්තු ගණකය',
    shopping_subtitle: 'තෝරාගත් එළවළු සහ ප්‍රමාණයන් අනුව ඇස්තමේන්තුගත මුළු පිරිවැය බලන්න',
    est_total: 'ඇස්තමේන්තුගත මුළු මුදල',
    empty_list: 'ඔබගේ සාප්පු ලැයිස්තුව හිස්ය. එළවළු එක් කිරීමට "+ එකතු කරන්න" ඔබන්න.',
    clear_list: 'ලැයිස්තුව හිස් කරන්න',
    print_list: 'ලැයිස්තුව මුද්‍රණය / සුරකින්න',

    // Alerts
    alerts_title: 'මිල ඇඟවීම් කළමනාකරණය',
    alerts_subtitle: 'එළවළු මිල ඔබ කැමති මට්ටමකට පැමිණි විට WhatsApp / SMS මගින් දැනුම්දීම් ලබාගන්න',
    create_alert: 'නව ඇඟවීමක් සකසන්න',
    target_price: 'ඉලක්කගත මිල (රු.)',
    channel: 'දැනුම්දීමේ මාර්ගය',
    active_alerts: 'සක්‍රීය ඇඟවීම්',

    // Footer
    footer_provenance: 'දත්ත මූලාශ්‍ර: HARTI, කෘෂිකර්ම දෙපාර්තමේන්තුව (SHEP), ජනලේඛන හා සංඛ්‍යාලේඛන දෙපාර්තමේන්තුව සහ ශ්‍රී ලංකා මහ බැංකුව.',
    footer_rights: 'සියලු හිමිකම් ඇවිරිණි. ශ්‍රී ලාංකික ජනතාවගේ පරිභෝජන පහසුව උදෙසා නිපදවන ලදී.'
  },
  en: {
    app_title: 'Ada Vegi Price',
    app_subtitle: "Today's Vegetable Prices & Trends Across Sri Lanka Markets",
    nav_home: 'Home',
    nav_all_prices: 'All Prices',
    nav_comparison: 'Market Comparison',
    nav_trends: 'Price Trends',
    nav_shopping_list: 'Shopping List',
    nav_alerts: 'Price Alerts',
    nav_report: 'Report Spot Price',
    nav_about: 'About Data',
    
    hourly_updated: 'Refreshed Hourly',
    last_update: 'Last Updated',
    next_update: 'Next Update In',
    select_market: 'Select Market',
    search_placeholder: 'Search by vegetable (e.g. Carrot, Tomato, Beans)...',
    
    top_movers_title: "Today's Top Price Movers",
    price_dropped: 'Price Dropped',
    price_increased: 'Price Increased',

    col_vegetable: 'Vegetable',
    col_market: 'Market Center',
    col_wholesale_range: 'Wholesale Range (1kg)',
    col_avg_price: 'Avg Wholesale',
    col_retail_price: 'Estimated Retail',
    col_change: '24h Change',
    col_action: 'Actions',

    btn_add_list: 'Add to List',
    btn_set_alert: 'Alert Me',
    btn_trend: 'Trend',
    btn_compare: 'Compare',
    btn_report_spot: 'Report Price',

    user_reports_title: 'Crowdsourced Live Reports',
    user_reports_desc: 'Near real-time prices submitted by shoppers and vendors at local markets',
    report_btn: 'Submit Spot Price',
    verified_badge: 'Verified',
    unverified_badge: 'Reviewing',
    upvote: 'Confirm',

    shopping_title: 'Vegetable Shopping List & Estimator',
    shopping_subtitle: 'Estimate total market expenditure based on selected items and quantities',
    est_total: 'Estimated Total',
    empty_list: 'Your shopping list is empty. Add items from the table.',
    clear_list: 'Clear List',
    print_list: 'Print / Export List',

    alerts_title: 'Price Alert Subscriptions',
    alerts_subtitle: 'Receive WhatsApp/SMS alerts when prices drop below target thresholds',
    create_alert: 'Create New Alert',
    target_price: 'Target Price (Rs.)',
    channel: 'Notification Channel',
    active_alerts: 'Active Subscriptions',

    footer_provenance: 'Data sources: HARTI, Dept. of Agriculture, Dept. of Census & Statistics, Central Bank of Sri Lanka.',
    footer_rights: 'All rights reserved. Built for Sri Lankan consumers and vendors.'
  },
  ta: {
    app_title: 'இன்றைய காய்கறி விலை',
    app_subtitle: 'இலங்கையின் பிரதான சந்தைகளில் காய்கறி விலைகள் மற்றும் போக்குகள்',
    nav_home: 'முகப்பு',
    nav_all_prices: 'அனைத்து விலைகளும்',
    nav_comparison: 'சந்தை ஒப்பீடு',
    nav_trends: 'விலைப் போக்குகள்',
    nav_shopping_list: 'கொள்முதல் பட்டியல்',
    nav_alerts: 'விலை எச்சரிக்கைகள்',
    nav_report: 'விலை அறிக்கை',
    nav_about: 'எங்களைப் பற்றி',
    
    hourly_updated: 'மணிநேர புதுப்பிப்பு',
    last_update: 'கடைசி புதுப்பிப்பு',
    next_update: 'அடுத்த புதுப்பிப்பு',
    select_market: 'சந்தையைத் தேர்ந்தெடுக்கவும்',
    search_placeholder: 'காய்கறி தேடுக (எ.கா. கேரட், தக்காளி)...',
    
    top_movers_title: 'இன்றைய முக்கிய விலை மாற்றங்கள்',
    price_dropped: 'விலை குறைந்தது',
    price_increased: 'விலை அதிகரித்தது',

    col_vegetable: 'காய்கறி வகை',
    col_market: 'சந்தை',
    col_wholesale_range: 'மொத்த விலை (1kg)',
    col_avg_price: 'சராசரி மொத்த விலை',
    col_retail_price: 'சில்லறை விலை',
    col_change: 'மாற்றம்',
    col_action: 'செயல்கள்',

    btn_add_list: 'பட்டியலில் சேர்க்க',
    btn_set_alert: 'எச்சரிக்கை',
    btn_trend: 'போக்குகள்',
    btn_compare: 'ஒப்பீடு',
    btn_report_spot: 'அறிக்கை செய்க',

    user_reports_title: 'பயனர் நேரடி அறிக்கைகள்',
    user_reports_desc: 'வாடிக்கையாளர்கள் மற்றும் வியாபாரிகளால் சமர்ப்பிக்கப்பட்ட விலைகள்',
    report_btn: 'புதிய விலை அறிக்கை',
    verified_badge: 'உறுதி செய்யப்பட்டது',
    unverified_badge: 'மதிப்பாய்வில்',
    upvote: 'உறுதி செய்',

    shopping_title: 'கொள்முதல் பட்டியல் கணக்கிடுவான்',
    shopping_subtitle: 'தேர்ந்தெடுக்கப்பட்ட உருப்படிகளுக்கான மதிப்பிடப்பட்ட மொத்த செலவு',
    est_total: 'மதிப்பிடப்பட்ட மொத்தம்',
    empty_list: 'உங்கள் பட்டியல் காலியாக உள்ளது.',
    clear_list: 'பட்டியலை அழிக்கவும்',
    print_list: 'அச்சிடுக / சேமிக்க',

    alerts_title: 'விலை எச்சரிக்கை அமைப்புகள்',
    alerts_subtitle: 'WhatsApp/SMS மூலம் விலை அறிவிப்புகளைப் பெறுங்கள்',
    create_alert: 'புதிய எச்சரிக்கை',
    target_price: 'இலக்கு விலை (ரூ.)',
    channel: 'அறிவிப்பு சேனல்',
    active_alerts: 'செயலில் உள்ளவை',

    footer_provenance: 'தரவு ஆதாரங்கள்: HARTI, விவசாயத் திணைக்களம், மத்திய வங்கி.',
    footer_rights: 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.'
  }
};

export function t(key: string, lang: Language): string {
  return TRANSLATIONS[lang]?.[key] || TRANSLATIONS['si']?.[key] || key;
}
