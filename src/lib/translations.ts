import { Language, ProductCategory } from './types';

export const LANGUAGE_LABELS: Record<Language, string> = {
  mr: 'मराठी',
  hi: 'हिंदी',
  en: 'English',
};

export interface NavItemConfig {
  href: string;
  key:
    | 'home'
    | 'business'
    | 'sell'
    | 'buy'
    | 'advertise'
    | 'content'
    | 'learn'
    | 'aiTools'
    | 'social'
    | 'whatsapp'
    | 'accounting'
    | 'schemes'
    | 'notifications'
    | 'settings';
}

export const NAV_ITEMS: NavItemConfig[] = [
  { href: '/', key: 'home' },
  { href: '/business', key: 'business' },
  { href: '/sell', key: 'sell' },
  { href: '/buy', key: 'buy' },
  { href: '/advertise', key: 'advertise' },
  { href: '/content', key: 'content' },
  { href: '/learn', key: 'learn' },
  { href: '/ai-tools', key: 'aiTools' },
  { href: '/social', key: 'social' },
  { href: '/whatsapp', key: 'whatsapp' },
  { href: '/accounting', key: 'accounting' },
  { href: '/schemes', key: 'schemes' },
  { href: '/notifications', key: 'notifications' },
  { href: '/settings', key: 'settings' },
];

export const CATEGORY_LABELS: Record<Language, Record<ProductCategory | 'all', string>> = {
  mr: {
    all: 'सर्व उत्पादने',
    masala: 'घरगुती मसाले',
    diwali_faral: 'दिवाळी फराळ',
    pickles_snacks: 'लोणचे व खाऊ',
    tailoring: 'टेलरिंग व बुटीक',
    handicrafts: 'हस्तकला व दागिने',
    beauty_services: 'ब्युटी व सेवा',
    tutoring_freelance: 'शिकवणी व फ्रीलान्सिंग',
    other: 'इतर',
  },
  hi: {
    all: 'सभी उत्पाद',
    masala: 'घरगुती मसाले',
    diwali_faral: 'दिवाली फराळ',
    pickles_snacks: 'अचार व नाश्ता',
    tailoring: 'टेलरिंग व बुटीक',
    handicrafts: 'हस्तशिल्प व गहने',
    beauty_services: 'ब्यूटी व सेवाएं',
    tutoring_freelance: 'ट्यूशन व फ्रीलांसिंग',
    other: 'अन्य',
  },
  en: {
    all: 'All Categories',
    masala: 'Homemade Masala',
    diwali_faral: 'Diwali Faral',
    pickles_snacks: 'Pickles & Snacks',
    tailoring: 'Tailoring & Boutique',
    handicrafts: 'Handicrafts',
    beauty_services: 'Beauty & Services',
    tutoring_freelance: 'Tutoring & Freelance',
    other: 'Other',
  },
};

export const UI_TEXT: Record<
  Language,
  {
    appTitle: string;
    appSubtitle: string;
    demoBanner: string;
    nav: Record<NavItemConfig['key'], string>;
    saveSuccess: string;
    voiceStart: string;
    voiceListening: string;
    copyPrompt: string;
    copied: string;
    exportExcel: string;
    exportTallyCsv: string;
    sendWhatsApp: string;
    askAssistant: string;
    freeBadge: string;
    dashboard: {
      welcome: string;
      subtitle: string;
      startBusinessCta: string;
      profileCompletion: string;
      onboardingTitle: string;
      quickActions: string;
      salesOverview: string;
      noSalesYet: string;
      inventoryAlerts: string;
      aiRecommendations: string;
      schemeHighlight: string;
      freeToolsTitle: string;
    };
  }
> = {
  mr: {
    appTitle: 'AIHer स्टुडिओ',
    appSubtitle: 'महिला उद्योजकांसाठी संपूर्ण डिजिटल व्यवसाय स्टुडिओ',
    demoBanner:
      'मोफत स्टुडिओ मोड (ब्राउझरमध्ये जतन) • क्लाउड सिंकसाठी Settings मधून साइन इन करा',
    nav: {
      home: 'मुख्य डॅशबोर्ड',
      business: 'माझा व्यवसाय',
      sell: 'विक्री (उत्पादने)',
      buy: 'खरेदी मार्केटप्लेस',
      advertise: 'जाहिरात स्टुडिओ',
      content: 'कंटेंट तयार करा',
      learn: 'व्यवसाय शिक्षण',
      aiTools: 'AI टूल्स व मदतनीस',
      social: 'सोशल मीडिया',
      whatsapp: 'WhatsApp स्टुडिओ',
      accounting: 'Excel व Tally हिशोब',
      schemes: 'शासकीय योजना',
      notifications: 'सूचना',
      settings: 'सेटिंग्ज व मदत',
    },
    saveSuccess: 'माहिती यशस्वीरित्या जतन केली!',
    voiceStart: 'मराठीत बोला (माईक दाबा)',
    voiceListening: 'ऐकत आहे... आता बोला',
    copyPrompt: 'कॉपी करा',
    copied: 'कॉपी केले!',
    exportExcel: 'Excel (.xlsx) डाउनलोड करा',
    exportTallyCsv: 'Tally CSV डाउनलोड करा',
    sendWhatsApp: 'WhatsApp वर पाठवा',
    askAssistant: 'AI सह-पायलट विचारा',
    freeBadge: '₹0 मोफत',
    dashboard: {
      welcome: 'नमस्कार, उद्योजिका!',
      subtitle: 'तुमचा संपूर्ण व्यवसाय — विक्री, खरेदी, जाहिरात, हिशोब आणि AI मदत एकाच ठिकाणी.',
      startBusinessCta: 'माझा व्यवसाय सुरू करा',
      profileCompletion: 'व्यवसाय प्रोफाइल पूर्णता',
      onboardingTitle: 'सुरुवातीची पावले (Onboarding Checklist)',
      quickActions: 'झटपट कृती',
      salesOverview: 'तुमच्या वास्तविक नोंदींचा आढावा',
      noSalesYet: 'अद्याप हिशोब नोंदी नाहीत. Excel व Tally विभागात पहिली विक्री किंवा खर्च नोंदवा.',
      inventoryAlerts: 'स्टॉक व ऑर्डर सूचना',
      aiRecommendations: 'AI व्यवसाय सूचना',
      schemeHighlight: 'महिला उद्योजकांसाठी शासकीय योजना',
      freeToolsTitle: 'तुमच्यासाठी उपलब्ध मोफत टूल्स',
    },
  },
  hi: {
    appTitle: 'AIHer स्टूडियो',
    appSubtitle: 'महिला उद्यमियों के लिए संपूर्ण डिजिटल बिज़नेस स्टूडियो',
    demoBanner:
      'फ्री स्टूडियो मोड (ब्राउज़र में सुरक्षित) • क्लाउड सिंक के लिए Settings से साइन इन करें',
    nav: {
      home: 'होम डैशबोर्ड',
      business: 'मेरा व्यवसाय',
      sell: 'बेचें (उत्पाद)',
      buy: 'खरीद बाज़ार',
      advertise: 'विज्ञापन स्टूडियो',
      content: 'कंटेंट बनाएँ',
      learn: 'सीखें व मार्गदर्शन',
      aiTools: 'AI टूल्स व असिस्टेंट',
      social: 'सोशल मीडिया',
      whatsapp: 'WhatsApp स्टूडियो',
      accounting: 'Excel व Tally हिसाब',
      schemes: 'सरकारी योजनाएँ',
      notifications: 'सूचनाएँ',
      settings: 'सेटिंग्स व मदद',
    },
    saveSuccess: 'जानकारी सफलतापूर्वक सहेजी गई!',
    voiceStart: 'हिंदी में बोलें (माइक दबाएँ)',
    voiceListening: 'सुन रहे हैं... अब बोलें',
    copyPrompt: 'कॉपी करें',
    copied: 'कॉपी हो गया!',
    exportExcel: 'Excel (.xlsx) डाउनलोड करें',
    exportTallyCsv: 'Tally CSV डाउनलोड करें',
    sendWhatsApp: 'WhatsApp पर भेजें',
    askAssistant: 'AI असिस्टेंट से पूछें',
    freeBadge: '₹0 मुफ़्त',
    dashboard: {
      welcome: 'नमस्ते, उद्यमी!',
      subtitle: 'आपका पूरा व्यवसाय — बिक्री, खरीद, विज्ञापन, हिसाब और AI सहायता एक ही जगह।',
      startBusinessCta: 'मेरा व्यवसाय शुरू करें',
      profileCompletion: 'व्यवसाय प्रोफ़ाइल पूर्णता',
      onboardingTitle: 'शुरुआती कदम (Onboarding Checklist)',
      quickActions: 'त्वरित कार्य',
      salesOverview: 'आपके वास्तविक लेन-देन का सारांश',
      noSalesYet: 'अभी तक कोई हिसाब दर्ज नहीं है। Excel व Tally में पहली बिक्री या खर्च जोड़ें।',
      inventoryAlerts: 'स्टॉक व ऑर्डर अलर्ट',
      aiRecommendations: 'AI बिज़नेस सुझाव',
      schemeHighlight: 'महिलाओं के लिए सरकारी योजनाएँ',
      freeToolsTitle: 'आपके लिए उपलब्ध मुफ़्त टूल्स',
    },
  },
  en: {
    appTitle: 'AIHer Studio',
    appSubtitle: 'Complete Digital Business Operating Studio for Women Entrepreneurs',
    demoBanner:
      'Free Studio Mode (saved in browser) • Sign in via Settings for Supabase cloud sync',
    nav: {
      home: 'Home Dashboard',
      business: 'My Business',
      sell: 'Sell Products',
      buy: 'Buy Marketplace',
      advertise: 'Advertise',
      content: 'Create Content',
      learn: 'Expertise & Learning',
      aiTools: 'AI Tools & Assistant',
      social: 'Social Media',
      whatsapp: 'WhatsApp Studio',
      accounting: 'Excel & Tally',
      schemes: 'Govt Schemes',
      notifications: 'Notifications',
      settings: 'Settings & Help',
    },
    saveSuccess: 'Saved successfully!',
    voiceStart: 'Speak Now (Tap Mic)',
    voiceListening: 'Listening... speak clearly',
    copyPrompt: 'Copy',
    copied: 'Copied!',
    exportExcel: 'Download Excel (.xlsx)',
    exportTallyCsv: 'Download Tally CSV',
    sendWhatsApp: 'Share on WhatsApp',
    askAssistant: 'Ask AI Assistant',
    freeBadge: '₹0 Free',
    dashboard: {
      welcome: 'Welcome to AIHer Studio',
      subtitle: 'Run your entire business — sell, buy, advertise, create content, track accounts, and grow with free AI tools.',
      startBusinessCta: 'Start My Business',
      profileCompletion: 'Business Profile Completion',
      onboardingTitle: 'Guided Onboarding Checklist',
      quickActions: 'Quick Actions',
      salesOverview: 'Your Recorded Sales & Expense Overview',
      noSalesYet: 'No real transactions recorded yet. Add your first sale or expense in Excel & Tally.',
      inventoryAlerts: 'Inventory & Order Alerts',
      aiRecommendations: 'AI Recommendations',
      schemeHighlight: 'Recommended Government Support',
      freeToolsTitle: 'Free Tools Available in Your Studio',
    },
  },
};
