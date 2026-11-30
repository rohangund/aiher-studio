export type Language = 'mr' | 'hi' | 'en';

export type BusinessType =
  | 'product_selling'
  | 'services'
  | 'food_business'
  | 'handmade_artisan'
  | 'freelancing'
  | 'retail'
  | 'other';

export type ProductCategory =
  | 'masala'
  | 'diwali_faral'
  | 'pickles_snacks'
  | 'tailoring'
  | 'handicrafts'
  | 'beauty_services'
  | 'tutoring_freelance'
  | 'other';

export interface BusinessProfile {
  id?: string;
  slug: string;
  businessName: string;
  ownerName: string;
  businessType: BusinessType;
  strata: 'shg' | 'home_based' | 'artisan' | 'retail_service' | 'student_faculty';
  category: string;
  description: string;
  city: string;
  serviceArea: string;
  businessHours: string;
  preferredContact: 'whatsapp' | 'phone' | 'instagram' | 'email';
  whatsappNumber: string;
  showWhatsAppPublicly: boolean;
  email: string;
  paymentMethods: string[];
  deliveryOptions: string[];
  instagramUrl: string;
  facebookUrl: string;
  youtubeUrl: string;
  brandColor: string;
  customerPolicies: string;
  complianceInfo: string;
  status: 'draft' | 'published' | 'disabled';
  logoText?: string;
}

export interface ProductListing {
  id: string;
  itemKind: 'product' | 'service';
  listingType: 'sell' | 'buy';
  category: ProductCategory;
  title: string;
  description: string;
  price: number;
  unit: string;
  stock: number;
  variants?: string;
  deliveryOrServiceOptions?: string;
  // Food-specific fields
  ingredients?: string;
  allergens?: string;
  shelfLife?: string;
  storageInfo?: string;
  foodCompliance?: string;
  // Service-specific fields
  serviceArea?: string;
  duration?: string;
  bookingRequirements?: string;
  // Media & Seller info
  images: string[];
  status: 'draft' | 'published' | 'unpublished';
  sellerName: string;
  city: string;
  whatsappNumber: string;
  instagramUrl?: string;
  isCommunityDemo?: boolean;
  createdAt: string;
}

// Keep MarketplaceListing alias for compatibility
export type MarketplaceListing = ProductListing;

export interface CartItem {
  productId: string;
  title: string;
  price: number;
  unit: string;
  quantity: number;
  sellerName: string;
  whatsappNumber: string;
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  buyerName: string;
  buyerPhone: string;
  sellerName: string;
  items: CartItem[];
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'completed' | 'cancelled';
  notes?: string;
  createdAt: string;
}

export interface CampaignDraft {
  id: string;
  title: string;
  goal: string;
  productOrOffer: string;
  targetAudience: string;
  language: Language;
  headline: string;
  description: string;
  cta: string;
  channel: 'organic_whatsapp' | 'organic_instagram' | 'festival_local';
  createdAt: string;
}

export interface ContentDraft {
  id: string;
  contentType: string;
  subject: string;
  language: Language;
  tone: string;
  output: string;
  createdAt: string;
}

export interface WhatsAppTemplate {
  id: string;
  title: string;
  category: 'promo' | 'festival' | 'order_confirm' | 'follow_up' | 'payment_reminder';
  language: Language;
  message: string;
}

export interface LedgerEntry {
  id: string;
  entryDate: string;
  voucherType: 'Sales' | 'Purchase' | 'Expense';
  particulars: string;
  category?: string;
  partyName?: string;
  quantity: number;
  incomeAmount: number;
  expenseAmount: number;
  taxAmount?: number;
  rawVoiceText?: string;
}

export interface AuditLogItem {
  id: string;
  action: string;
  details: string;
  timestamp: string;
}

export interface NotificationItem {
  id: string;
  type: 'alert' | 'info' | 'task';
  title: string;
  message: string;
  href: string;
  read: boolean;
  createdAt: string;
}
