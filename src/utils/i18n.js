import { useState, useEffect } from "react";

export const TRANSLATIONS = {
  en: {
    // Nav & Header
    shop: "Shop",
    newArrivals: "New Arrivals",
    flashSale: "Flash Sale",
    search: "Search products, brands, categories...",
    cart: "Cart",
    account: "Account",
    logout: "Log Out",
    adminPanel: "Admin Panel",
    profile: "Profile",
    viewAll: "View All",

    // Common Buttons & Actions
    addToCart: "Add to Cart",
    buyNow: "Buy Now",
    checkout: "Checkout",
    apply: "Apply",
    applyCoupon: "Apply Coupon",
    placeOrder: "Place Order",
    continue: "Continue",
    back: "Back",
    save: "Save",
    savePreferences: "Save Preferences",
    cancel: "Cancel",
    delete: "Delete",
    edit: "Edit",
    loading: "Loading...",

    // Homepage & Products UI
    featuredProducts: "Featured Products",
    bestSellers: "Best Sellers",
    topCategories: "Top Categories",
    handpickedItems: "Hand-picked flagship items from top brands",
    customerReviews: "Customer Reviews",
    outOfStock: "Out of Stock",
    inStock: "In Stock",

    // Checkout & Cart UI
    orderSummary: "Order Summary",
    subtotal: "Subtotal",
    discount: "Discount",
    coupon: "Coupon",
    shipping: "Shipping",
    tax: "Tax (18% GST)",
    totalAmount: "Final Amount Payable",
    useWalletBalance: "Use Monolith E-Wallet Balance",
    paymentMethod: "Payment Method",
    deliveryAddress: "Delivery Address",
    shippingMethod: "Shipping Speed",
    freeShipping: "FREE",

    // Settings & Tabs
    accountSettings: "Account Settings",
    preferences: "Preferences",
    orderPreferences: "Order Preferences",
    security: "Security & Login",
    privacy: "Privacy & Data",
    paymentMethods: "Payment Methods",
    rewards: "Rewards & Wallet",
    addresses: "Saved Addresses",
    notifications: "Notifications",
    userManagement: "User Management",
    storeSettings: "Store Settings",

    // Preferences Section Headers
    appearanceTheme: "Appearance & Visual Theme",
    languageCurrency: "Language & Currency",
    dateTimePref: "Date & Time Preferences",
    shoppingPref: "Shopping & Express Checkout Preferences",
    accessibility: "Accessibility Controls",
    privacyControls: "Privacy & Data Controls",
    selectLanguage: "Select Language",
    selectCurrency: "Select Currency",
  },
  hi: {
    // Nav & Header
    shop: "दुकान (Shop)",
    newArrivals: "नये प्रॉडक्ट्स",
    flashSale: "धमाका सेल",
    search: "सामान, ब्रांड, कैटेगरी खोजें...",
    cart: "कार्ट",
    account: "खाता (Account)",
    logout: "लॉग आउट",
    adminPanel: "एडमिन पैनल",
    profile: "प्रोफाइल",
    viewAll: "सभी देखें →",

    // Common Buttons & Actions
    addToCart: "कार्ट में जोड़ें",
    buyNow: "अभी खरीदें",
    checkout: "चेकआउट करें",
    apply: "लागू करें",
    applyCoupon: "कूपन लागू करें",
    placeOrder: "ऑर्डर सबमिट करें",
    continue: "आगे बढ़ें",
    back: "पीछे जाएं",
    save: "सुरक्षित करें",
    savePreferences: "सेटिंग्स सेव करें",
    cancel: "रद्द करें",
    delete: "हटाएं",
    edit: "बदलें",
    loading: "लोड हो रहा है...",

    // Homepage & Products UI
    featuredProducts: "खास प्रॉडक्ट्स (Featured)",
    bestSellers: "सबसे ज्यादा बिकने वाले",
    topCategories: "मुख्य श्रेणियां (Categories)",
    handpickedItems: "टॉप ब्रांड्स के चुनिंदा प्रीमियम प्रॉडक्ट्स",
    customerReviews: "ग्राहकों की राय",
    outOfStock: "स्टॉक खत्म",
    inStock: "स्टॉक में उपलब्ध",

    // Checkout & Cart UI
    orderSummary: "ऑर्डर का विवरण",
    subtotal: "कुल मूल्य (Subtotal)",
    discount: "छूट (Discount)",
    coupon: "कूपन डिस्काउंट",
    shipping: "डिलीवरी शुल्क",
    tax: "जीएसटी (18% Tax)",
    totalAmount: "अंतिम भुगतान राशि",
    useWalletBalance: "ई-वॉलेट बैलेंस का उपयोग करें",
    paymentMethod: "भुगतान का तरीका",
    deliveryAddress: "डिलीवरी का पता",
    shippingMethod: "डिलीवरी की गति",
    freeShipping: "मुफ्त (FREE)",

    // Settings & Tabs
    accountSettings: "खाता सेटिंग्स",
    preferences: "प्राथमिकताएं (Preferences)",
    orderPreferences: "ऑर्डर सेटिंग्स",
    security: "सुरक्षा एवं पासवर्ड",
    privacy: "गोपनीयता (Privacy)",
    paymentMethods: "पेमेंट के तरीके",
    rewards: "रिवॉर्ड्स एवं वॉलेट",
    addresses: "सहेजे गए पते",
    notifications: "सूचनाएं (Notifications)",
    userManagement: "उपयोगकर्ता प्रबंधन",
    storeSettings: "स्टोर सेटिंग्स",

    // Preferences Section Headers
    appearanceTheme: "दिखावट एवं थीम (Appearance)",
    languageCurrency: "भाषा एवं मुद्रा (Language & Currency)",
    dateTimePref: "दिनांक एवं समय सेटिंग्स",
    shoppingPref: "खरीदारी सेटिंग्स",
    accessibility: "पहुंच नियंत्रण (Accessibility)",
    privacyControls: "डेटा गोपनीयता नियंत्रण",
    selectLanguage: "भाषा चुनें",
    selectCurrency: "मुद्रा (Currency) चुनें",
  },
  es: {
    // Nav & Header
    shop: "Tienda",
    newArrivals: "Novedades",
    flashSale: "Venta Flash",
    search: "Buscar productos, marcas...",
    cart: "Carrito",
    account: "Cuenta",
    logout: "Cerrar sesión",
    adminPanel: "Panel de Admin",
    profile: "Perfil",
    viewAll: "Ver todo →",

    // Common Buttons & Actions
    addToCart: "Añadir al Carrito",
    buyNow: "Comprar Ahora",
    checkout: "Pagar",
    apply: "Aplicar",
    applyCoupon: "Aplicar Cupón",
    placeOrder: "Realizar Pedido",
    continue: "Continuar",
    back: "Atrás",
    save: "Guardar",
    savePreferences: "Guardar Preferencias",
    cancel: "Cancelar",
    delete: "Eliminar",
    edit: "Editar",
    loading: "Cargando...",

    // Homepage & Products UI
    featuredProducts: "Productos Destacados",
    bestSellers: "Más Vendidos",
    topCategories: "Categorías Principales",
    handpickedItems: "Artículos seleccionados de las mejores marcas",
    customerReviews: "Opiniones de Clientes",
    outOfStock: "Agotado",
    inStock: "En Stock",

    // Checkout & Cart UI
    orderSummary: "Resumen del Pedido",
    subtotal: "Subtotal",
    discount: "Descuento",
    coupon: "Cupón",
    shipping: "Envío",
    tax: "Impuesto (18% GST)",
    totalAmount: "Monto Total a Pagar",
    useWalletBalance: "Usar saldo de Monolith E-Wallet",
    paymentMethod: "Método de Pago",
    deliveryAddress: "Dirección de Entrega",
    shippingMethod: "Velocidad de Envío",
    freeShipping: "GRATIS",

    // Settings & Tabs
    accountSettings: "Configuración de Cuenta",
    preferences: "Preferencias",
    orderPreferences: "Preferencias de Pedido",
    security: "Seguridad e Inicio de Sesión",
    privacy: "Privacidad y Datos",
    paymentMethods: "Métodos de Pago",
    rewards: "Recompensas y Billetera",
    addresses: "Direcciones Guardadas",
    notifications: "Notificaciones",
    userManagement: "Gestión de Usuarios",
    storeSettings: "Configuración de Tienda",

    // Preferences Section Headers
    appearanceTheme: "Apariencia y Tema Visual",
    languageCurrency: "Idioma y Moneda",
    dateTimePref: "Preferencias de Fecha y Hora",
    shoppingPref: "Preferencias de Compra",
    accessibility: "Controles de Accesibilidad",
    privacyControls: "Controles de Privacidad",
    selectLanguage: "Seleccionar Idioma",
    selectCurrency: "Seleccionar Moneda",
  },
  fr: {
    // Nav & Header
    shop: "Boutique",
    newArrivals: "Nouveautés",
    flashSale: "Vente Flash",
    search: "Rechercher des produits...",
    cart: "Panier",
    account: "Compte",
    logout: "Se déconnecter",
    adminPanel: "Panneau d'administration",
    profile: "Profil",
    viewAll: "Voir tout →",

    // Common Buttons & Actions
    addToCart: "Ajouter au panier",
    buyNow: "Acheter maintenant",
    checkout: "Commander",
    apply: "Appliquer",
    applyCoupon: "Appliquer le coupon",
    placeOrder: "Passer la commande",
    continue: "Continuer",
    back: "Retour",
    save: "Enregistrer",
    savePreferences: "Enregistrer les préférences",
    cancel: "Annuler",
    delete: "Supprimer",
    edit: "Modifier",
    loading: "Chargement...",

    // Homepage & Products UI
    featuredProducts: "Produits en vedette",
    bestSellers: "Meilleures ventes",
    topCategories: "Meilleures catégories",
    handpickedItems: "Articles sélectionnés des meilleures marques",
    customerReviews: "Avis clients",
    outOfStock: "Rupture de stock",
    inStock: "En stock",

    // Checkout & Cart UI
    orderSummary: "Récapitulatif de commande",
    subtotal: "Sous-total",
    discount: "Remise",
    coupon: "Coupon",
    shipping: "Livraison",
    tax: "Taxe (18% GST)",
    totalAmount: "Montant total à payer",
    useWalletBalance: "Utiliser le solde Monolith E-Wallet",
    paymentMethod: "Mode de paiement",
    deliveryAddress: "Adresse de livraison",
    shippingMethod: "Vitesse de livraison",
    freeShipping: "GRATUIT",

    // Settings & Tabs
    accountSettings: "Paramètres du compte",
    preferences: "Préférences",
    orderPreferences: "Commandes préférées",
    security: "Sécurité et connexion",
    privacy: "Confidentialité",
    paymentMethods: "Moyens de paiement",
    rewards: "Récompenses & Portefeuille",
    addresses: "Adresses enregistrées",
    notifications: "Notifications",
    userManagement: "Gestion des utilisateurs",
    storeSettings: "Paramètres du magasin",

    // Preferences Section Headers
    appearanceTheme: "Apparence et thème visuel",
    languageCurrency: "Langue et devise",
    dateTimePref: "Préférences date et heure",
    shoppingPref: "Préférences d'achat",
    accessibility: "Controles d'accessibilité",
    privacyControls: "Contrôles de confidentialité",
    selectLanguage: "Choisir la langue",
    selectCurrency: "Choisir la devise",
  },
};

export const useTranslation = () => {
  const [lang, setLang] = useState(() => localStorage.getItem("user_language") || "en");

  useEffect(() => {
    const handleLangChange = () => {
      const currentLang = localStorage.getItem("user_language") || "en";
      setLang(currentLang);
    };

    window.addEventListener("language_changed", handleLangChange);
    return () => window.removeEventListener("language_changed", handleLangChange);
  }, []);

  const t = (key, fallback = "") => {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    return dict[key] || TRANSLATIONS.en[key] || fallback || key;
  };

  return { t, lang };
};
