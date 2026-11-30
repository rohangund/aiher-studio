'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  AuditLogItem,
  BusinessProfile,
  CampaignDraft,
  CartItem,
  ContentDraft,
  Language,
  LedgerEntry,
  NotificationItem,
  OrderRecord,
  ProductListing,
  WhatsAppTemplate,
} from '@/lib/types';
import { getSupabaseClient, isSupabaseConfigured } from '@/lib/supabase';

const DEFAULT_BUSINESS: BusinessProfile = {
  slug: 'my-aiher-business',
  businessName: '',
  ownerName: '',
  businessType: 'food_business',
  strata: 'home_based',
  category: 'Homemade Masala & Diwali Faral',
  description: '',
  city: 'Pune / PCMC',
  serviceArea: 'Pune, Pimpri-Chinchwad & Online',
  businessHours: '9:00 AM – 8:00 PM',
  preferredContact: 'whatsapp',
  whatsappNumber: '',
  showWhatsAppPublicly: true,
  email: '',
  paymentMethods: ['UPI / GPay / PhonePe', 'Cash on Delivery'],
  deliveryOptions: ['Local Pickup', 'Home Delivery'],
  instagramUrl: '',
  facebookUrl: '',
  youtubeUrl: '',
  brandColor: '#5B2146',
  customerPolicies: 'Freshly prepared on order. 24-hour advance notice for bulk orders.',
  complianceInfo: '',
  status: 'draft',
};

// Clearly labeled community demo listings so the Buy marketplace is browsable out of the box
const COMMUNITY_DEMO_LISTINGS: ProductListing[] = [
  {
    id: 'community-1',
    itemKind: 'product',
    listingType: 'sell',
    category: 'masala',
    title: 'Homemade Kala Masala (500g)',
    description: 'Sun-dried spices, zero preservatives, freshly stone-ground by women SHG members.',
    price: 200,
    unit: '500g',
    stock: 25,
    variants: '250g (₹110), 500g (₹200), 1kg (₹380)',
    deliveryOrServiceOptions: 'Pune/PCMC delivery & courier',
    ingredients: 'Coriander, Red Chilli, Cloves, Cinnamon, Stone Flower, Zero Preservatives',
    allergens: 'None',
    shelfLife: '6 months in airtight jar',
    storageInfo: 'Store in a cool, dry place',
    images: [],
    status: 'published',
    sellerName: 'Laxmi Mahila Bachat Gat (Demo)',
    city: 'Akurdi, Pune',
    whatsappNumber: '919800000000',
    instagramUrl: 'https://instagram.com/laxmi.masala.shg',
    isCommunityDemo: true,
    createdAt: '2026-11-20T10:00:00Z',
  },
  {
    id: 'community-2',
    itemKind: 'product',
    listingType: 'sell',
    category: 'diwali_faral',
    title: 'Authentic Diwali Faral Box (Chakli, Besan Ladoo, Karanji)',
    description: 'Crispy Bhajani Chakli, pure ghee Besan Ladoo, and coconut Karanji made fresh to order.',
    price: 550,
    unit: '1kg combo',
    stock: 15,
    variants: '500g Trial Box (₹290), 1kg Family Box (₹550)',
    deliveryOrServiceOptions: 'Same-day local delivery / Pan-India shipping',
    ingredients: 'Pure Desi Ghee, Roasted Besan, Bhajani Flour, Cardamom, Dry Fruits',
    allergens: 'Dairy (Ghee), Tree Nuts',
    shelfLife: '30 days',
    storageInfo: 'Keep in airtight container',
    images: [],
    status: 'published',
    sellerName: 'Annapurna Home Kitchen (Demo)',
    city: 'Pimpri-Chinchwad',
    whatsappNumber: '919800000000',
    instagramUrl: 'https://instagram.com/annapurna.faral',
    isCommunityDemo: true,
    createdAt: '2026-11-22T10:00:00Z',
  },
  {
    id: 'community-3',
    itemKind: 'service',
    listingType: 'sell',
    category: 'tailoring',
    title: 'Custom Blouse, Kurti & Saree Fall-Pico Stitching',
    description: '48-hour express stitching with doorstep measurement pickup in Akurdi & Pimpri.',
    price: 350,
    unit: 'per piece',
    stock: 99,
    deliveryOrServiceOptions: 'Home pickup & drop within 5 km',
    serviceArea: 'Akurdi, Nigdi, Pimpri',
    duration: '48 hours',
    bookingRequirements: 'Share design photo on WhatsApp before pickup',
    images: [],
    status: 'published',
    sellerName: 'Sunita Tailoring Studio (Demo)',
    city: 'Pimpri, Pune',
    whatsappNumber: '919800000000',
    instagramUrl: 'https://instagram.com/sunita.boutique',
    isCommunityDemo: true,
    createdAt: '2026-11-24T10:00:00Z',
  },
  {
    id: 'community-4',
    itemKind: 'product',
    listingType: 'sell',
    category: 'handicrafts',
    title: 'Handwoven Cotton Tote Bags & Festive Toran',
    description: 'Eco-friendly hand-stitched cotton bags and traditional door torans crafted by local artisans.',
    price: 280,
    unit: 'piece',
    stock: 18,
    ingredients: '100% Cotton, Washable Natural Dyes',
    shelfLife: 'Reusable / Durable',
    images: [],
    status: 'published',
    sellerName: 'Kalaangan Artisan Group (Demo)',
    city: 'Kothrud, Pune',
    whatsappNumber: '919800000000',
    instagramUrl: 'https://instagram.com/kalaangan.craft',
    isCommunityDemo: true,
    createdAt: '2026-11-25T10:00:00Z',
  },
];

interface StudioContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  userEmail: string | null;
  signInWithOtp: (email: string) => Promise<{ ok: boolean; message: string }>;
  signOut: () => Promise<void>;
  isSupabaseReady: boolean;

  business: BusinessProfile;
  saveBusiness: (next: BusinessProfile) => void;
  profileCompletion: number;

  myListings: ProductListing[];
  communityListings: ProductListing[];
  addListing: (item: Omit<ProductListing, 'id' | 'createdAt'>) => ProductListing;
  updateListing: (id: string, patch: Partial<ProductListing>) => void;
  deleteListing: (id: string) => void;

  wishlist: string[];
  toggleWishlist: (id: string) => void;
  cart: CartItem[];
  addToCart: (item: ProductListing) => void;
  updateCartQty: (productId: string, qty: number) => void;
  clearCart: () => void;

  orders: OrderRecord[];
  placeOrder: (buyerName: string, buyerPhone: string, notes?: string) => OrderRecord;
  updateOrderStatus: (orderId: string, status: OrderRecord['status']) => void;

  campaigns: CampaignDraft[];
  saveCampaign: (c: Omit<CampaignDraft, 'id' | 'createdAt'>) => void;

  contentDrafts: ContentDraft[];
  saveContentDraft: (d: Omit<ContentDraft, 'id' | 'createdAt'>) => void;

  whatsappTemplates: WhatsAppTemplate[];
  saveWhatsAppTemplate: (t: Omit<WhatsAppTemplate, 'id'>) => void;

  ledger: LedgerEntry[];
  addLedgerEntry: (e: Omit<LedgerEntry, 'id'>) => void;
  importLedgerEntries: (entries: Omit<LedgerEntry, 'id'>[]) => number;
  deleteLedgerEntry: (id: string) => void;

  savedSchemes: string[];
  toggleSavedScheme: (schemeId: string) => void;

  auditLogs: AuditLogItem[];
  addAuditLog: (action: string, details: string) => void;

  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;

  aiUsageCount: number;
  aiMonthlyFreeLimit: number;
  incrementAiUsage: () => void;

  resetAllLocalData: () => void;
}

const StudioContext = createContext<StudioContextValue | null>(null);

function computeProfileCompletion(b: BusinessProfile): number {
  const checks = [
    Boolean(b.businessName.trim()),
    Boolean(b.ownerName.trim()),
    Boolean(b.category.trim()),
    Boolean(b.description.trim()),
    Boolean(b.city.trim()),
    Boolean(b.whatsappNumber.trim()),
    Boolean(b.instagramUrl.trim() || b.facebookUrl.trim() || b.youtubeUrl.trim()),
    b.paymentMethods.length > 0,
  ];
  return Math.round((checks.filter(Boolean).length / checks.length) * 100);
}

export function StudioProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('mr');
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [business, setBusiness] = useState<BusinessProfile>(DEFAULT_BUSINESS);
  const [myListings, setMyListings] = useState<ProductListing[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [campaigns, setCampaigns] = useState<CampaignDraft[]>([]);
  const [contentDrafts, setContentDrafts] = useState<ContentDraft[]>([]);
  const [whatsappTemplates, setWhatsappTemplates] = useState<WhatsAppTemplate[]>([]);
  const [ledger, setLedger] = useState<LedgerEntry[]>([]);
  const [savedSchemes, setSavedSchemes] = useState<string[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'notif-welcome',
      type: 'task',
      title: 'Complete your Business Profile',
      message: 'Add your business name, WhatsApp number, and Instagram link to unlock your shareable card.',
      href: '/business',
      read: false,
      createdAt: '2026-11-30T00:00:00Z',
    },
  ]);
  const [aiUsageCount, setAiUsageCount] = useState(0);
  const aiMonthlyFreeLimit = 50;

  useEffect(() => {
    try {
      const lang = localStorage.getItem('aiher_lang') as Language | null;
      if (lang === 'mr' || lang === 'hi' || lang === 'en') setLanguageState(lang);

      const load = <T,>(key: string, setter: (v: T) => void) => {
        const raw = localStorage.getItem(key);
        if (raw) setter(JSON.parse(raw));
      };
      load<BusinessProfile>('aiher_business_v2', setBusiness);
      load<ProductListing[]>('aiher_my_listings_v2', setMyListings);
      load<string[]>('aiher_wishlist_v2', setWishlist);
      load<CartItem[]>('aiher_cart_v2', setCart);
      load<OrderRecord[]>('aiher_orders_v2', setOrders);
      load<CampaignDraft[]>('aiher_campaigns_v2', setCampaigns);
      load<ContentDraft[]>('aiher_content_v2', setContentDrafts);
      load<WhatsAppTemplate[]>('aiher_wa_templates_v2', setWhatsappTemplates);
      load<LedgerEntry[]>('aiher_ledger_v2', setLedger);
      load<string[]>('aiher_saved_schemes_v2', setSavedSchemes);
      load<AuditLogItem[]>('aiher_audit_v2', setAuditLogs);
      load<NotificationItem[]>('aiher_notifications_v2', setNotifications);
      const usage = localStorage.getItem('aiher_ai_usage_v2');
      if (usage) setAiUsageCount(Number(usage) || 0);
    } catch {
      // Ignore malformed local storage
    }

    const supabase = getSupabaseClient();
    if (supabase) {
      supabase.auth.getUser().then(({ data }) => {
        if (data?.user?.email) setUserEmail(data.user.email);
      });
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('aiher_lang', lang);
  };

  const addAuditLog = (action: string, details: string) => {
    const entry: AuditLogItem = {
      id: `aud-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      action,
      details,
      timestamp: new Date().toISOString(),
    };
    setAuditLogs((prev) => {
      const next = [entry, ...prev].slice(0, 100);
      localStorage.setItem('aiher_audit_v2', JSON.stringify(next));
      return next;
    });
  };

  const saveBusiness = (next: BusinessProfile) => {
    const slug =
      next.slug?.trim() ||
      next.businessName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') ||
      'my-aiher-business';
    const updated = { ...next, slug };
    setBusiness(updated);
    localStorage.setItem('aiher_business_v2', JSON.stringify(updated));
    addAuditLog('Business Profile Updated', `${updated.businessName || 'Unnamed'} (${updated.status})`);
  };

  const addListing = (item: Omit<ProductListing, 'id' | 'createdAt'>): ProductListing => {
    const created: ProductListing = {
      ...item,
      id: `prod-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setMyListings((prev) => {
      const next = [created, ...prev];
      localStorage.setItem('aiher_my_listings_v2', JSON.stringify(next));
      return next;
    });
    addAuditLog('Listing Created', `${created.title} (${created.status})`);
    return created;
  };

  const updateListing = (id: string, patch: Partial<ProductListing>) => {
    setMyListings((prev) => {
      const next = prev.map((p) => (p.id === id ? { ...p, ...patch } : p));
      localStorage.setItem('aiher_my_listings_v2', JSON.stringify(next));
      return next;
    });
    addAuditLog('Listing Updated', `ID ${id}`);
  };

  const deleteListing = (id: string) => {
    setMyListings((prev) => {
      const next = prev.filter((p) => p.id !== id);
      localStorage.setItem('aiher_my_listings_v2', JSON.stringify(next));
      return next;
    });
    addAuditLog('Listing Deleted', `ID ${id}`);
  };

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      localStorage.setItem('aiher_wishlist_v2', JSON.stringify(next));
      return next;
    });
  };

  const addToCart = (item: ProductListing) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.productId === item.id);
      const next = existing
        ? prev.map((c) => (c.productId === item.id ? { ...c, quantity: c.quantity + 1 } : c))
        : [
            ...prev,
            {
              productId: item.id,
              title: item.title,
              price: item.price,
              unit: item.unit,
              quantity: 1,
              sellerName: item.sellerName,
              whatsappNumber: item.whatsappNumber,
            },
          ];
      localStorage.setItem('aiher_cart_v2', JSON.stringify(next));
      return next;
    });
  };

  const updateCartQty = (productId: string, qty: number) => {
    setCart((prev) => {
      const next =
        qty <= 0
          ? prev.filter((c) => c.productId !== productId)
          : prev.map((c) => (c.productId === productId ? { ...c, quantity: qty } : c));
      localStorage.setItem('aiher_cart_v2', JSON.stringify(next));
      return next;
    });
  };

  const clearCart = () => {
    setCart([]);
    localStorage.setItem('aiher_cart_v2', JSON.stringify([]));
  };

  const placeOrder = (buyerName: string, buyerPhone: string, notes?: string): OrderRecord => {
    const totalAmount = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const order: OrderRecord = {
      id: `ord-${Date.now()}`,
      orderNumber: `AH-${String(Date.now()).slice(-6)}`,
      buyerName,
      buyerPhone,
      sellerName: cart[0]?.sellerName || 'AIHer Seller',
      items: cart,
      totalAmount,
      status: 'pending',
      notes,
      createdAt: new Date().toISOString(),
    };
    setOrders((prev) => {
      const next = [order, ...prev];
      localStorage.setItem('aiher_orders_v2', JSON.stringify(next));
      return next;
    });
    clearCart();
    addAuditLog('Order Placed', `${order.orderNumber} • ₹${order.totalAmount}`);
    return order;
  };

  const updateOrderStatus = (orderId: string, status: OrderRecord['status']) => {
    setOrders((prev) => {
      const next = prev.map((o) => (o.id === orderId ? { ...o, status } : o));
      localStorage.setItem('aiher_orders_v2', JSON.stringify(next));
      return next;
    });
    addAuditLog('Order Status Changed', `${orderId} -> ${status}`);
  };

  const saveCampaign = (c: Omit<CampaignDraft, 'id' | 'createdAt'>) => {
    const item: CampaignDraft = {
      ...c,
      id: `camp-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setCampaigns((prev) => {
      const next = [item, ...prev];
      localStorage.setItem('aiher_campaigns_v2', JSON.stringify(next));
      return next;
    });
  };

  const saveContentDraft = (d: Omit<ContentDraft, 'id' | 'createdAt'>) => {
    const item: ContentDraft = {
      ...d,
      id: `cnt-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setContentDrafts((prev) => {
      const next = [item, ...prev];
      localStorage.setItem('aiher_content_v2', JSON.stringify(next));
      return next;
    });
  };

  const saveWhatsAppTemplate = (t: Omit<WhatsAppTemplate, 'id'>) => {
    const item: WhatsAppTemplate = { ...t, id: `wat-${Date.now()}` };
    setWhatsappTemplates((prev) => {
      const next = [item, ...prev];
      localStorage.setItem('aiher_wa_templates_v2', JSON.stringify(next));
      return next;
    });
  };

  const addLedgerEntry = (e: Omit<LedgerEntry, 'id'>) => {
    const item: LedgerEntry = { ...e, id: `led-${Date.now()}-${Math.random().toString(36).slice(2, 5)}` };
    setLedger((prev) => {
      const next = [item, ...prev];
      localStorage.setItem('aiher_ledger_v2', JSON.stringify(next));
      return next;
    });
    addAuditLog('Ledger Entry Added', `${item.voucherType}: ${item.particulars}`);
  };

  const importLedgerEntries = (entries: Omit<LedgerEntry, 'id'>[]): number => {
    let addedCount = 0;
    setLedger((prev) => {
      const existingKeys = new Set(
        prev.map((x) => `${x.entryDate}|${x.voucherType}|${x.particulars}|${x.incomeAmount}|${x.expenseAmount}`)
      );
      const uniqueNew: LedgerEntry[] = [];
      for (const e of entries) {
        const key = `${e.entryDate}|${e.voucherType}|${e.particulars}|${e.incomeAmount}|${e.expenseAmount}`;
        if (!existingKeys.has(key)) {
          existingKeys.add(key);
          uniqueNew.push({
            ...e,
            id: `led-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          });
        }
      }
      addedCount = uniqueNew.length;
      const next = [...uniqueNew, ...prev];
      localStorage.setItem('aiher_ledger_v2', JSON.stringify(next));
      return next;
    });
    addAuditLog('Spreadsheet Imported', `${entries.length} rows processed`);
    return addedCount;
  };

  const deleteLedgerEntry = (id: string) => {
    setLedger((prev) => {
      const next = prev.filter((x) => x.id !== id);
      localStorage.setItem('aiher_ledger_v2', JSON.stringify(next));
      return next;
    });
    addAuditLog('Ledger Entry Deleted', `ID ${id}`);
  };

  const toggleSavedScheme = (schemeId: string) => {
    setSavedSchemes((prev) => {
      const next = prev.includes(schemeId)
        ? prev.filter((s) => s !== schemeId)
        : [...prev, schemeId];
      localStorage.setItem('aiher_saved_schemes_v2', JSON.stringify(next));
      return next;
    });
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => {
      const next = prev.map((n) => (n.id === id ? { ...n, read: true } : n));
      localStorage.setItem('aiher_notifications_v2', JSON.stringify(next));
      return next;
    });
  };

  const incrementAiUsage = () => {
    setAiUsageCount((prev) => {
      const next = prev + 1;
      localStorage.setItem('aiher_ai_usage_v2', String(next));
      return next;
    });
  };

  const signInWithOtp = async (email: string): Promise<{ ok: boolean; message: string }> => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return { ok: false, message: 'Supabase is not configured in .env.local.' };
    }
    const { error } = await supabase.auth.signInWithOtp({ email });
    if (error) return { ok: false, message: error.message };
    return { ok: true, message: 'Check your email for the magic login link!' };
  };

  const signOut = async () => {
    const supabase = getSupabaseClient();
    if (supabase) await supabase.auth.signOut();
    setUserEmail(null);
  };

  const resetAllLocalData = () => {
    const keys = [
      'aiher_business_v2',
      'aiher_my_listings_v2',
      'aiher_wishlist_v2',
      'aiher_cart_v2',
      'aiher_orders_v2',
      'aiher_campaigns_v2',
      'aiher_content_v2',
      'aiher_wa_templates_v2',
      'aiher_ledger_v2',
      'aiher_saved_schemes_v2',
      'aiher_audit_v2',
      'aiher_notifications_v2',
      'aiher_ai_usage_v2',
    ];
    keys.forEach((k) => localStorage.removeItem(k));
    setBusiness(DEFAULT_BUSINESS);
    setMyListings([]);
    setWishlist([]);
    setCart([]);
    setOrders([]);
    setCampaigns([]);
    setContentDrafts([]);
    setWhatsappTemplates([]);
    setLedger([]);
    setSavedSchemes([]);
    setAuditLogs([]);
    setAiUsageCount(0);
  };

  // Combine published user listings with community demo listings for the Buy marketplace
  const communityListings = [
    ...myListings.filter((l) => l.status === 'published' && l.listingType === 'sell'),
    ...COMMUNITY_DEMO_LISTINGS,
  ];

  // Dynamic notifications (low stock + profile completion)
  const lowStockNotifications: NotificationItem[] = myListings
    .filter((l) => l.itemKind === 'product' && l.stock <= 5 && l.status === 'published')
    .map((l) => ({
      id: `low-stock-${l.id}`,
      type: 'alert',
      title: `Low Stock: ${l.title}`,
      message: `Only ${l.stock} left in inventory.`,
      href: '/sell',
      read: false,
      createdAt: l.createdAt,
    }));

  const allNotifications = [...lowStockNotifications, ...notifications];

  return (
    <StudioContext.Provider
      value={{
        language,
        setLanguage,
        userEmail,
        signInWithOtp,
        signOut,
        isSupabaseReady: isSupabaseConfigured,
        business,
        saveBusiness,
        profileCompletion: computeProfileCompletion(business),
        myListings,
        communityListings,
        addListing,
        updateListing,
        deleteListing,
        wishlist,
        toggleWishlist,
        cart,
        addToCart,
        updateCartQty,
        clearCart,
        orders,
        placeOrder,
        updateOrderStatus,
        campaigns,
        saveCampaign,
        contentDrafts,
        saveContentDraft,
        whatsappTemplates,
        saveWhatsAppTemplate,
        ledger,
        addLedgerEntry,
        importLedgerEntries,
        deleteLedgerEntry,
        savedSchemes,
        toggleSavedScheme,
        auditLogs,
        addAuditLog,
        notifications: allNotifications,
        markNotificationRead,
        aiUsageCount,
        aiMonthlyFreeLimit,
        incrementAiUsage,
        resetAllLocalData,
      }}
    >
      {children}
    </StudioContext.Provider>
  );
}

export function useStudio() {
  const ctx = useContext(StudioContext);
  if (!ctx) throw new Error('useStudio must be used inside StudioProvider');
  return ctx;
}
