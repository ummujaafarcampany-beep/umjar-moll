import { createContext, useContext, useState, type ReactNode } from 'react'

export type Language = 'en' | 'fr' | 'ar'

export const translations = {
  en: {
    siteName: 'UMJAR MOLL',
    tagline: 'Luxury Redefined',
    heroTitle: 'Exquisite Luxury',
    heroSubtitle: 'A curated collection of the world\'s finest luxury goods, crafted for the discerning few.',
    shopNow: 'Explore Collection',
    addToCart: 'Add to Cart',
    buyNow: 'Buy Now',
    cart: 'Cart',
    cartEmpty: 'Your cart is empty',
    total: 'Total',
    checkout: 'Checkout with Card',
    checkoutCrypto: 'Pay with Crypto',
    backToProducts: '← Back to Collection',
    featured: 'Featured Collection',
    processing: 'Processing...',
    checkoutUnavailable: 'Checkout Unavailable',
    paymentSuccess: 'Payment Successful',
    thankYou: 'Thank you for your purchase. Your order is being prepared with the utmost care.',
    backHome: 'Return to Collection',
    paymentCancelled: 'Payment Cancelled',
    noCost: 'No charges were made to your account.',
    cryptoPayment: 'Cryptocurrency Payment',
    cryptoInstructions: 'Send the exact amount to the wallet address below. Your order will be processed after network confirmation.',
    copyAddress: 'Copy Address',
    copied: 'Copied!',
    quantity: 'Qty',
    remove: 'Remove',
    subtotal: 'Subtotal',
    freeShipping: 'Free Worldwide Shipping',
    language: 'Language',
    close: 'Close',
    viewDetails: 'View Details',
    items: 'items',
    item: 'item',
    continueShoping: 'Continue Shopping',
    from: 'From',
    selectQty: 'Select Quantity',
    scanQR: 'Scan QR or copy address',
    cryptoNote: 'Exchange rates are indicative. Exact amount in crypto will be confirmed via email.',
  },
  fr: {
    siteName: 'UMJAR MOLL',
    tagline: 'Le Luxe Redéfini',
    heroTitle: 'Luxe Exquis',
    heroSubtitle: 'Une collection triée sur le volet des produits de luxe les plus raffinés au monde, conçue pour les rares connaisseurs.',
    shopNow: 'Explorer la Collection',
    addToCart: 'Ajouter au Panier',
    buyNow: 'Acheter',
    cart: 'Panier',
    cartEmpty: 'Votre panier est vide',
    total: 'Total',
    checkout: 'Payer par Carte',
    checkoutCrypto: 'Payer en Crypto',
    backToProducts: '← Retour à la Collection',
    featured: 'Collection Vedette',
    processing: 'Traitement...',
    checkoutUnavailable: 'Paiement Indisponible',
    paymentSuccess: 'Paiement Réussi',
    thankYou: 'Merci pour votre achat. Votre commande est préparée avec le plus grand soin.',
    backHome: 'Retour à la Collection',
    paymentCancelled: 'Paiement Annulé',
    noCost: 'Aucun frais n\'a été prélevé sur votre compte.',
    cryptoPayment: 'Paiement en Cryptomonnaie',
    cryptoInstructions: 'Envoyez le montant exact à l\'adresse du portefeuille ci-dessous. Votre commande sera traitée après confirmation.',
    copyAddress: 'Copier l\'Adresse',
    copied: 'Copié!',
    quantity: 'Qté',
    remove: 'Supprimer',
    subtotal: 'Sous-total',
    freeShipping: 'Livraison Mondiale Gratuite',
    language: 'Langue',
    close: 'Fermer',
    viewDetails: 'Voir les Détails',
    items: 'articles',
    item: 'article',
    continueShoping: 'Continuer les Achats',
    from: 'À partir de',
    selectQty: 'Sélectionner la Quantité',
    scanQR: 'Scanner le QR ou copier l\'adresse',
    cryptoNote: 'Les taux de change sont indicatifs. Le montant exact en crypto sera confirmé par e-mail.',
  },
  ar: {
    siteName: 'أمجار مول',
    tagline: 'الفخامة المُعاد تعريفها',
    heroTitle: 'فخامة استثنائية',
    heroSubtitle: 'مجموعة منتقاة بعناية من أرقى البضائع الفاخرة في العالم، مصممة للقلة المميزة.',
    shopNow: 'استكشاف المجموعة',
    addToCart: 'أضف إلى السلة',
    buyNow: 'اشتر الآن',
    cart: 'السلة',
    cartEmpty: 'سلتك فارغة',
    total: 'الإجمالي',
    checkout: 'الدفع بالبطاقة',
    checkoutCrypto: 'الدفع بالعملة المشفرة',
    backToProducts: '← العودة للمجموعة',
    featured: 'المجموعة المميزة',
    processing: 'جارٍ المعالجة...',
    checkoutUnavailable: 'الدفع غير متاح',
    paymentSuccess: 'تمّت عملية الدفع بنجاح',
    thankYou: 'شكراً لشرائك. يتم تجهيز طلبك بأقصى درجات العناية.',
    backHome: 'العودة للمجموعة',
    paymentCancelled: 'تم إلغاء الدفع',
    noCost: 'لم يتم خصم أي رسوم من حسابك.',
    cryptoPayment: 'الدفع بالعملة المشفرة',
    cryptoInstructions: 'أرسل المبلغ الدقيق إلى عنوان المحفظة أدناه. سيتم معالجة طلبك بعد تأكيد الشبكة.',
    copyAddress: 'نسخ العنوان',
    copied: 'تم النسخ!',
    quantity: 'الكمية',
    remove: 'إزالة',
    subtotal: 'المجموع الفرعي',
    freeShipping: 'شحن مجاني حول العالم',
    language: 'اللغة',
    close: 'إغلاق',
    viewDetails: 'عرض التفاصيل',
    items: 'عناصر',
    item: 'عنصر',
    continueShoping: 'مواصلة التسوق',
    from: 'ابتداءً من',
    selectQty: 'اختر الكمية',
    scanQR: 'امسح رمز QR أو انسخ العنوان',
    cryptoNote: 'أسعار الصرف استرشادية. سيتم تأكيد المبلغ الدقيق بالعملة المشفرة عبر البريد الإلكتروني.',
  },
} as const

export type TranslationKey = keyof typeof translations.en

interface LanguageContextType {
  lang: Language
  setLang: (lang: Language) => void
  t: (key: TranslationKey) => string
  dir: 'ltr' | 'rtl'
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  setLang: () => {},
  t: (key) => translations.en[key],
  dir: 'ltr',
})

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>('en')
  const dir = lang === 'ar' ? 'rtl' : 'ltr'
  const t = (key: TranslationKey) => translations[lang][key]

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, dir }}>
      <div dir={dir} lang={lang} className={lang === 'ar' ? 'font-arabic' : ''}>
        {children}
      </div>
    </LanguageContext.Provider>
  )
}

export function useLang() {
  return useContext(LanguageContext)
}
