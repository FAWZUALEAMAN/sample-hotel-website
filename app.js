/**
 * Royal Spice Restaurant - Luxury Interactive JS Engine
 * Core logic for Cart, Booking, Seating Plan, AI Concierge, Multi-Language, Countdowns & Carousels
 */

// --- Dynamic Dish Database ---
const dishesDatabase = [
  {
    id: "d1",
    name: "Royal Chicken Biryani",
    category: "mains",
    price: 399,
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=600&auto=format&fit=crop",
    description: "Long-grain basmati rice cooked with succulent chicken, premium saffron, cardamoms, and rare royal herbs in a sealed clay handi.",
    isVeg: false,
    isBestSeller: true
  },
  {
    id: "d2",
    name: "Garlic Butter Naan",
    category: "breads",
    price: 120,
    image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?q=80&w=600&auto=format&fit=crop",
    description: "Traditional leavened flatbread topped with fine minced garlic and brushed with premium melted butter, baked in our clay tandoor.",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: "d3",
    name: "Paneer Butter Masala",
    category: "mains",
    price: 299,
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?q=80&w=600&auto=format&fit=crop",
    description: "Cubes of fresh artisanal cottage cheese simmered in an rich, velvety gravy of ripe tomatoes, cashews, and rich country butter.",
    isVeg: true,
    isBestSeller: true
  },
  {
    id: "d4",
    name: "Crispy Masala Dosa",
    category: "starters",
    price: 180,
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=600&auto=format&fit=crop",
    description: "Thin golden crepe of fermented rice-lentil batter filled with a lightly spiced mashed potato stuffing, served with fresh coconut chutney.",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: "d5",
    name: "Tandoori Murgh (Half)",
    category: "starters",
    price: 350,
    image: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?q=80&w=600&auto=format&fit=crop",
    description: "Tender chicken marinated overnight in organic hung yogurt, ground Kashmiri chilies, and our custom spice blend, roasted to perfection.",
    isVeg: false,
    isBestSeller: true
  },
  {
    id: "d6",
    name: "Saffron Gulab Jamun",
    category: "desserts",
    price: 150,
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=600&auto=format&fit=crop",
    description: "Warm golden milk-solid dumplings soaked in an aromatic organic sugar syrup flavored with green cardamom and pure Himalayan saffron.",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: "d7",
    name: "Mutton Seekh Kebab",
    category: "starters",
    price: 340,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600&auto=format&fit=crop",
    description: "Skewered spiced lamb mince, infused with ginger-garlic paste and fresh mint, grilled elegantly over charcoal.",
    isVeg: false,
    isBestSeller: false
  },
  {
    id: "d8",
    name: "Dal Makhani",
    category: "mains",
    price: 260,
    image: "https://images.unsplash.com/photo-1585938338392-50a59970d8ee?q=80&w=600&auto=format&fit=crop",
    description: "Whole black lentils and kidney beans slow-simmered for 24 hours with tomato puree, garlic, butter, and heavy fresh cream.",
    isVeg: true,
    isBestSeller: false
  }
];

// --- State Management ---
let shoppingCart = [];
let checkoutMode = "delivery"; // delivery or pickup
let selectedSeatingTable = null;
let currentReviewIndex = 0;
let currentLanguage = "en";

// --- Translations Dictionary ---
const translations = {
  en: {
    "experience-tag": "Royal Culinary Excellence",
    "hero-headline-1": "Experience Authentic",
    "hero-headline-2": "Indian Cuisine",
    "hero-subheadline": "Fresh Ingredients • Traditional Recipes • Memorable Dining",
    "reserve-table-btn": "Reserve a Table",
    "view-menu-btn": "View Menu",
    "dish-biryani": "Biryani",
    "dish-butter-chicken": "Butter Chicken",
    "dish-dosa": "Masala Dosa",
    "dish-paneer-tikka": "Paneer Tikka",
    "card-price-biryani": "From ₹399",
    "card-price-butter": "From ₹380",
    "card-price-dosa": "From ₹180",
    "card-price-paneer": "From ₹280",
    "featured-title": "Signature Masterpieces",
    "featured-sub": "Hand-selected culinary treasures prepared by our master chefs, showcasing the rich culinary heritage of India.",
    "menu-title": "Royal Taste, Ordered Easily",
    "menu-sub": "Browse our exquisite multi-cuisine selection, customize spices, and enjoy direct-to-home luxury delivery.",
    "cart-title": "Your Order Basket",
    "empty-cart": "Your food basket is empty.",
    "cart-subtotal": "Subtotal",
    "cart-tax": "VAT / Service Tax (10%)",
    "cart-delivery": "Estimated Delivery Fee",
    "cart-total": "Total Amount",
    "checkout-btn": "Secure Checkout",
    "whatsapp-order-btn": "Order via WhatsApp",
    "delivery-time-text": "Estimated Delivery Time: 35-45 Mins",
    "ai-rec-title": "AI Culinary Concierge",
    "ai-rec-prompt": "Looking for the perfect pairing? Select preference:",
    "about-badge": "Our Legacy Since 2016",
    "about-title": "Crafting Imperial Indian Feasts",
    "about-p1": "At Royal Spice Restaurant, we believe that dining is an art form. Inspired by the rich culinary traditions of Mughal and Royal Indian households, our dishes are slowly simmered, heavily infused with hand-ground spices, and served with a luxurious warmth.",
    "about-p2": "Led by Master Chef Ranveer Kapoor, who brings over 20 years of Michelin-starred hospitality experience, our kitchen carefully prepares every masala, selects pristine farm-fresh produce, and crafts traditional dishes with modern presentations that have wowed gourmands worldwide.",
    "stat-lbl-customers": "Happy Diners Served",
    "stat-lbl-dishes": "Signature Dishes",
    "stat-lbl-years": "Years Culinary Experience",
    "stat-lbl-rating": "Google Dining Rating",
    "res-title": "Secure An Imperial Table",
    "res-sub": "Avoid waiting queues. Choose your ideal table visually, select your favorite corner, and reserve in seconds.",
    "lbl-name": "Full Name",
    "lbl-phone": "Mobile Number",
    "lbl-email": "Email Address",
    "lbl-guests": "Number of Guests",
    "lbl-date": "Reservation Date",
    "lbl-time": "Dining Time",
    "lbl-requests": "Special Requests / Preferred Table Location",
    "res-btn-reserve": "Reserve Table Now",
    "res-btn-call": "Call Restaurant",
    "seating-title": "Interactive Luxury Floor Plan",
    "seating-sub": "Tap on any available green table below to instantly secure it.",
    "legend-avail": "Available",
    "legend-bkd": "Booked",
    "legend-sel": "Your Choice",
    "qr-menu-title": "Digital Contactless QR Menu",
    "qr-menu-desc": "Dining in? Scan our luxury digital QR code menu directly on your mobile device.",
    "qr-menu-btn": "View Live QR Code",
    "gallery-title": "The Culinary Gallery",
    "gallery-sub": "A feast for the eyes. Capture the atmosphere, grand celebrations, chef specials, and luxury dining spaces.",
    "gal-tandoori": "Royal Tandoori Kebab",
    "gal-lounge": "The Maharaja Lounge",
    "gal-gulab": "Saffron Gulab Jamun",
    "gal-wedding": "Grand Wedding Buffet",
    "gal-dosa": "Crispy South Indian Dosa",
    "gal-table": "Candlelit Archways",
    "gal-food-tag": "Food",
    "gal-interior-tag": "Interior",
    "gal-events-tag": "Events",
    "offers-title": "Royal Feasts, Exclusive Offers",
    "offers-sub": "Limited-time seasonal experiences crafted to pamper your palate and elevate family celebrations.",
    "reviews-title": "Praise From The Nobles",
    "reviews-sub": "Read authentic reviews from food critics and families who have savored our royal preparations.",
    "rev-google": "Google Business Rating",
    "rev-total": "Verified Customer Reviews",
    "rev-satisfaction": "Culinary Satisfaction Rate",
    "cat-badge": "Imperial Catering",
    "cat-title": "Bespoke Catering & Events",
    "cat-desc": "Transform your special milestones into imperial banquets. We offer customized luxury catering for weddings, high-profile corporate galas, birthday parties, and warm family functions, complete with custom spice levels and visual food theater counters.",
    "cat-btn": "Send Catering Inquiry",
    "contact-title": "Visit The Palace",
    "contact-sub": "Conveniently situated in the city heart. Book direct, navigate easily, or contact our support team.",
    "con-lbl-address": "Our Address",
    "con-lbl-phone": "Reservations & Delivery Line",
    "con-lbl-whatsapp": "Order/Support via WhatsApp",
    "con-lbl-hours": "Opening Dining Hours",
    "foot-col-links": "Quick Links",
    "foot-col-cuisines": "Popular Offerings",
    "foot-col-news": "Royal Gazette",
    "foot-news-desc": "Subscribe to receive exclusive royal invitations, weekend buffet discount codes, and seasonal festival offers.",
    "foot-privacy": "Privacy Policy",
    "foot-terms": "Terms of Service",
    "footer-desc": "Savor fine Mughlai, South Indian, and multi-cuisine signature creations prepared with the freshest ingredients, premium farm butter, and love."
  },
  hi: {
    "experience-tag": "शाही पाक उत्कृष्टता",
    "hero-headline-1": "अनुभव करें असली",
    "hero-headline-2": "भारतीय व्यंजन",
    "hero-subheadline": "ताजा सामग्री • पारंपरिक रेसिपी • यादगार भोजन",
    "reserve-table-btn": "टेबल बुक करें",
    "view-menu-btn": "मेन्यू देखें",
    "dish-biryani": "बिरयानी",
    "dish-butter-chicken": "बटर चिकन",
    "dish-dosa": "मसाला डोसा",
    "dish-paneer-tikka": "पनीर टिक्का",
    "card-price-biryani": "₹399 से",
    "card-price-butter": "₹380 से",
    "card-price-dosa": "₹180 से",
    "card-price-paneer": "₹280 से",
    "featured-title": "हमारे खास व्यंजन",
    "featured-sub": "हमारे मास्टर शेफ द्वारा तैयार की गई पाक कला की चुनिंदा कृतियां, जो भारत की समृद्ध विरासत को दर्शाती हैं।",
    "menu-title": "शाही स्वाद, आसान ऑर्डर",
    "menu-sub": "हमारी उत्कृष्ट मल्टी-क्यूजीन चयन ब्राउज़ करें, मसालों को अनुकूलित करें, और सीधे घर पर शाही डिलीवरी का आनंद लें।",
    "cart-title": "आपकी ऑर्डर बास्केट",
    "empty-cart": "आपकी बास्केट खाली है।",
    "cart-subtotal": "उप-योग",
    "cart-tax": "वैट / सेवा कर (10%)",
    "cart-delivery": "अनुमानित डिलीवरी शुल्क",
    "cart-total": "कुल राशि",
    "checkout-btn": "सुरक्षित भुगतान",
    "whatsapp-order-btn": "व्हाट्सएप द्वारा ऑर्डर करें",
    "delivery-time-text": "अनुमानित डिलीवरी समय: 35-45 मिनट",
    "ai-rec-title": "एआई पाक सहायक",
    "ai-rec-prompt": "बेहतरीन तालमेल की तलाश है? अपनी पसंद चुनें:",
    "about-badge": "हमारी विरासत 2016 से",
    "about-title": "शाही भारतीय भोज का निर्माण",
    "about-p1": "रॉयल स्पाइस रेस्तरां में, हमारा मानना है कि भोजन करना एक कला है। मुगलई और शाही भारतीय परिवारों की समृद्ध पाक परंपराओं से प्रेरित होकर, हमारे व्यंजन धीरे-धीरे पकाए जाते हैं।",
    "about-p2": "मास्टर शेफ रणवीर कपूर के नेतृत्व में, हमारी रसोई हर मसाले को ध्यान से तैयार करती है और बेहतरीन खेत-ताजा उत्पाद चुनती है।",
    "stat-lbl-customers": "संतुष्ट भोजन प्रेमी",
    "stat-lbl-dishes": "विशेष हस्ताक्षर व्यंजन",
    "stat-lbl-years": "वर्षों का पाक अनुभव",
    "stat-lbl-rating": "गूगल डाइनिंग रेटिंग",
    "res-title": "एक शाही टेबल सुरक्षित करें",
    "res-sub": "कतारों में इंतजार से बचें। अपनी आदर्श टेबल को विजुअली चुनें और कुछ सेकंड में बुक करें।",
    "lbl-name": "पूरा नाम",
    "lbl-phone": "मोबाइल नंबर",
    "lbl-email": "ईमेल पता",
    "lbl-guests": "मेहमानों की संख्या",
    "lbl-date": "बुकिंग की तारीख",
    "lbl-time": "भोजन का समय",
    "lbl-requests": "विशेष अनुरोध / पसंदीदा टेबल स्थान",
    "res-btn-reserve": "अभी टेबल बुक करें",
    "res-btn-call": "रेस्तरां में फोन करें",
    "seating-title": "इंटरैक्टिव लग्जरी फ्लोर प्लान",
    "seating-sub": "टेबल चुनने के लिए नीचे दिए गए किसी भी हरे टेबल पर टैप करें।",
    "legend-avail": "उपलब्ध",
    "legend-bkd": "आरक्षित",
    "legend-sel": "आपकी पसंद",
    "qr-menu-title": "डिजिटल संपर्क रहित क्यूआर मेन्यू",
    "qr-menu-desc": "रेस्तरां में भोजन कर रहे हैं? सीधे अपने मोबाइल पर हमारे डिजिटल क्यूआर मेनू को स्कैन करें।",
    "qr-menu-btn": "लाइव क्यूआर कोड देखें",
    "gallery-title": "भोजन की गैलरी",
    "gallery-sub": "आँखों के लिए एक दावत। हमारे शाही डाइनिंग स्पेस, शेफ स्पेशल और खास पलों को देखें।",
    "gal-tandoori": "शाही तंदूरी कबाब",
    "gal-lounge": "द महाराजा लाउंज",
    "gal-gulab": "केसरिया गुलाब जामुन",
    "gal-wedding": "भव्य विवाह बुफे",
    "gal-dosa": "क्रिस्पी दक्षिण भारतीय डोसा",
    "gal-table": "मोमबत्ती की रोशनी वाले मार्ग",
    "gal-food-tag": "भोजन",
    "gal-interior-tag": "भीतरी साज-सज्जा",
    "gal-events-tag": "आयोजन",
    "offers-title": "शाही दावत, विशेष ऑफर",
    "offers-sub": "आपके स्वाद को लाड़-प्यार देने और पारिवारिक समारोहों को बेहतर बनाने के लिए सीमित समय के ऑफर।",
    "reviews-title": "समीक्षकों की प्रशंसा",
    "reviews-sub": "उन परिवारों और खाद्य आलोचकों की वास्तविक समीक्षाएं पढ़ें जिन्होंने हमारी शाही तैयारियों का स्वाद चखा है।",
    "rev-google": "गूगल बिजनेस रेटिंग",
    "rev-total": "सत्यापित ग्राहक समीक्षाएं",
    "rev-satisfaction": "पाक कला संतुष्टि दर",
    "cat-badge": "शाही कैटरिंग",
    "cat-title": "विशेष कैटरिंग और कार्यक्रम",
    "cat-desc": "अपने विशेष मील के पत्थर को शाही भोज में बदलें। हम शादियों, कॉर्पोरेट कार्यक्रमों और जन्मदिन पार्टियों के लिए अनुकूलित कैटरिंग प्रदान करते हैं।",
    "cat-btn": "कैटरिंग पूछताछ भेजें",
    "contact-title": "महल पधारें",
    "contact-sub": "शहर के केंद्र में स्थित। सीधे बुक करें, आसानी से नेविगेट करें, या सहायता टीम से संपर्क करें।",
    "con-lbl-address": "हमारा पता",
    "con-lbl-phone": "बुकिंग और डिलीवरी लाइन",
    "con-lbl-whatsapp": "व्हाट्सएप द्वारा सहायता/ऑर्डर",
    "con-lbl-hours": "भोजन का समय",
    "foot-col-links": "त्वरित लिंक",
    "foot-col-cuisines": "लोकप्रिय व्यंजन",
    "foot-col-news": "शाही समाचार",
    "foot-news-desc": "अनन्य शाही निमंत्रण, वीकेंड बफर डिस्काउंट कोड और विशेष त्योहारों के ऑफर प्राप्त करने के लिए सदस्यता लें।",
    "foot-privacy": "गोपनीयता नीति",
    "foot-terms": "सेवा की शर्तें",
    "footer-desc": "ताजी सामग्री, प्रीमियम मक्खन और प्यार से तैयार किए गए उत्तम मुगलई, दक्षिण भारतीय और मल्टी-क्यूजीन व्यंजनों का स्वाद लें।"
  },
  ta: {
    "experience-tag": "அரச சமையல் சிறப்பு",
    "hero-headline-1": "உண்மையான இந்திய",
    "hero-headline-2": "உணவை அனுபவியுங்கள்",
    "hero-subheadline": "புதிய பொருட்கள் • பாரம்பரிய ரெசிபிகள் • மறக்க முடியாத உணவு",
    "reserve-table-btn": "மேஜை முன்பதிவு செய்யவும்",
    "view-menu-btn": "மெனுவை பார்க்கவும்",
    "dish-biryani": "பிரியாணி",
    "dish-butter-chicken": "பட்டர் சிக்கன்",
    "dish-dosa": "மசாலா தோசை",
    "dish-paneer-tikka": "பனீர் டிக்கா",
    "card-price-biryani": "₹399 இலிருந்து",
    "card-price-butter": "₹380 இலிருந்து",
    "card-price-dosa": "₹180 இலிருந்து",
    "card-price-paneer": "₹280 இலிருந்து",
    "featured-title": "எங்கள் சிக்னேச்சர் உணவுகள்",
    "featured-sub": "எங்கள் முதன்மை சமையல் கலைஞர்களால் தயாரிக்கப்பட்ட சுவையான பாரம்பரிய இந்திய உணவு வகைகள்.",
    "menu-title": "அரச சுவை, எளிய ஆர்டர்",
    "menu-sub": "எங்கள் பிரத்யேக மல்டி-குசின் உணவுகளைத் தேர்ந்தெடுத்து, உங்கள் வீட்டு வாசலில் விரைவான டெலிவரியை அனுபவியுங்கள்.",
    "cart-title": "உங்கள் கூடை",
    "empty-cart": "உங்கள் கூடை காலியாக உள்ளது.",
    "cart-subtotal": "உப-மொத்தம்",
    "cart-tax": "VAT / சேவை வரி (10%)",
    "cart-delivery": "மதிப்பிடப்பட்ட டெலிவரி கட்டணம்",
    "cart-total": "மொத்த தொகை",
    "checkout-btn": "பாதுகாப்பான செக்அவுட்",
    "whatsapp-order-btn": "வாட்ஸ்அப் மூலம் ஆர்டர் செய்க",
    "delivery-time-text": "மதிப்பிடப்பட்ட டெலிவரி நேரம்: 35-45 நிமிடங்கள்",
    "ai-rec-title": "AI சமையல் வழிகாட்டி",
    "ai-rec-prompt": "சிறந்த உணவைத் தேர்ந்தெடுக்க விருப்பத்தை கிளிக் செய்க:",
    "about-badge": "2016 முதல் எங்கள் பாரம்பரியம்",
    "about-title": "அரச இந்திய விருந்துகளை உருவாக்குதல்",
    "about-p1": "ராயல் ஸ்பைஸ் உணவகத்தில், உணவு உண்பதை ஒரு கலையாக நாங்கள் கருதுகிறோம். முகலாய மற்றும் அரச குடும்பங்களின் சமையல் பாரம்பரியத்தால் ஈர்க்கப்பட்டு எமது உணவுகள் தயாரிக்கப்படுகின்றன.",
    "about-p2": "மாஸ்டர் செஃப் ரன்வீர் கபூர் அவர்களின் தலைமையில், உயர்தர புதிய பொருட்கள் கொண்டு சுவையான பாரம்பரிய உணவுகள் நவீன பாணியில் உருவாக்கப்படுகின்றன.",
    "stat-lbl-customers": "மகிழ்ச்சியான வாடிக்கையாளர்கள்",
    "stat-lbl-dishes": "சிக்னேச்சர் உணவுகள்",
    "stat-lbl-years": "ஆண்டுகள் சமையல் அனுபவம்",
    "stat-lbl-rating": "கூகிள் மதிப்பீடு",
    "res-title": "அரச மேஜையை முன்பதிவு செய்க",
    "res-sub": "வரிசையில் காத்திருப்பதை தவிர்க்கவும். உங்கள் மேஜையை விசுவலாக தேர்ந்தெடுத்து நொடிகளில் முன்பதிவு செய்யுங்கள்.",
    "lbl-name": "முழு பெயர்",
    "lbl-phone": "அலைபேசி எண்",
    "lbl-email": "மின்னஞ்சல் முகவரி",
    "lbl-guests": "விருந்தினர்கள் எண்ணிக்கை",
    "lbl-date": "முன்பதிவு தேதி",
    "lbl-time": "உணவு நேரம்",
    "lbl-requests": "சிறப்பு கோரிக்கைகள் / விருப்பமான மேஜை இடம்",
    "res-btn-reserve": "இப்போது முன்பதிவு செய்க",
    "res-btn-call": "உணவகத்தை அழைக்கவும்",
    "seating-title": "லக்ஸரி மேஜை வரைபடம்",
    "seating-sub": "கீழே உள்ள ஏதேனும் ஒரு பச்சை மேஜையை கிளிக் செய்து முன்பதிவு செய்யவும்.",
    "legend-avail": "கிடைக்கக்கூடியது",
    "legend-bkd": "முன்பதிவு செய்யப்பட்டது",
    "legend-sel": "உங்கள் தேர்வு",
    "qr-menu-title": "டிஜிட்டல் QR மெனு",
    "qr-menu-desc": "உள்ளே அமர்ந்து உண்கிறீர்களா? எங்களின் டிஜிட்டல் QR மெனுவை உங்கள் மொபைலில் ஸ்கேன் செய்யுங்கள்.",
    "qr-menu-btn": "லைவ் QR குறியீட்டை பார்க்கவும்",
    "gallery-title": "சுவையான கேலரி",
    "gallery-sub": "எங்கள் உணவகத்தின் சூழல், அரச உணவு வகைகள் மற்றும் முக்கிய நிகழ்வுகளின் புகைப்படங்கள்.",
    "gal-tandoori": "அரச தந்தூரி கபாப்",
    "gal-lounge": "மஹாராஜா லவுஞ்ச்",
    "gal-gulab": "குங்குமப்பூ குலாப் ஜாமுன்",
    "gal-wedding": "திருமண உணவு விருந்து",
    "gal-dosa": "மொறுமொறுப்பான மசாலா தோசை",
    "gal-table": "மெழுகுவர்த்தி வெளிச்ச மேஜைகள்",
    "gal-food-tag": "உணவு",
    "gal-interior-tag": "உள் வடிவமைப்பு",
    "gal-events-tag": "நிகழ்வுகள்",
    "offers-title": "அரச விருந்து, பிரத்யேக சலுகைகள்",
    "offers-sub": "குறிப்பிட்ட காலத்திற்கு மட்டுமே கிடைக்கும் சுவையான உணவு சலுகைகள்.",
    "reviews-title": "வாடிக்கையாளர் பாராட்டுக்கள்",
    "reviews-sub": "எங்கள் அரச தயாரிப்புகளை சுவைத்த வாடிக்கையாளர்களின் உண்மையான மதிப்புரைகள்.",
    "rev-google": "கூகிள் மதிப்பீடு",
    "rev-total": "மதிப்புரைகள் எண்ணிக்கை",
    "rev-satisfaction": "வாடிக்கையாளர் திருப்தி விகிதம்",
    "cat-badge": "அரச கேட்டரிங்",
    "cat-title": "கேட்டரிங் & விழாக்கள்",
    "cat-desc": "திருமணம், கார்ப்பரேட் விழாக்கள் மற்றும் பிறந்தநாள் கொண்டாட்டங்களுக்கு மிகச்சிறந்த அரச கேட்டரிங் சேவைகளை வழங்குகிறோம்.",
    "cat-btn": "கேட்டரிங் விசாரணை அனுப்பவும்",
    "contact-title": "அரண்மனைக்கு வாருங்கள்",
    "contact-sub": "நகரத்தின் மையப்பகுதியில் அமைந்துள்ளது. எளிதாக வழியறியவும் அல்லது எங்களை தொடர்பு கொள்ளவும்.",
    "con-lbl-address": "எங்கள் முகவரி",
    "con-lbl-phone": "முன்பதிவு & டெலிவரி எண்",
    "con-lbl-whatsapp": "வாட்ஸ்அப் ஆதரவு/ஆர்டர்",
    "con-lbl-hours": "உணவக நேரங்கள்",
    "foot-col-links": "விரைவு இணைப்புகள்",
    "foot-col-cuisines": "பிரபலமான உணவுகள்",
    "foot-col-news": "அரச செய்திகள்",
    "foot-news-desc": "பிரத்யேக சலுகைகள் மற்றும் தள்ளுபடி குறியீடுகளைப் பெற குழுசேரவும்.",
    "foot-privacy": "தனியுரிமைக் கொள்கை",
    "foot-terms": "சேவை விதிமுறைகள்",
    "footer-desc": "புதிய பொருட்கள், உயர்தர வெண்ணெய் மற்றும் அன்போடு தயாரிக்கப்பட்ட முகலாய, தென்னிந்திய உணவுகளை சுவையுங்கள்."
  }
};

// --- Testimonials Database ---
const reviewsDatabase = [
  {
    name: "Lord Christopher Thorne",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop",
    stars: 5,
    text: "The Chicken Biryani here is absolutely regal. The saffron aroma and slow-cooked tenderness transported me back to Lucknow. Easily the finest luxury dining in New York!"
  },
  {
    name: "Aishwarya Krishnan",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop",
    stars: 5,
    text: "An outstanding experience. The Masala Dosa is perfectly crisp, and the Saffron Gulab Jamuns melted in my mouth. Excellent hospitality and stunning royal atmosphere."
  },
  {
    name: "Chef Marcus Vane",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop",
    stars: 5,
    text: "As a culinary critic, I am extremely critical of spices. Royal Spice strikes a perfect, harmonious balance. The Dal Makhani cooked for 24 hours is a masterclass in slow cooking."
  }
];

// --- Special Offers Database ---
const offersDatabase = [
  {
    id: "o1",
    title: "Weekend Grand Buffet",
    desc: "Access 40+ imperial dishes, unlimited visual live-theater counters, and saffron dessert platters.",
    badge: "20% OFF",
    hoursLeft: 36
  },
  {
    id: "o2",
    title: "Royal Family Combo",
    desc: "Order 2 Biryanis, 1 Butter Chicken, 4 Butter Naans, and a double serving of Gulab Jamun at a special pricing.",
    badge: "BEST VALUE",
    hoursLeft: 12
  },
  {
    id: "o3",
    title: "Mughlai Festival Special",
    desc: "Complimentary Chef's special Saffron Kheer on all orders above ₹1000. Dine in style.",
    badge: "LIMITED",
    hoursLeft: 24
  }
];

// --- Initial Launch Setup ---
document.addEventListener("DOMContentLoaded", () => {
  renderFeaturedDishes();
  renderMenuDishes("all");
  renderSeatingGrid();
  renderReviews();
  renderSpecialOffers();
  startCountdowns();
  
  // Set date input to tomorrow by default
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dateInput = document.getElementById("res-date");
  if (dateInput) dateInput.value = tomorrow.toISOString().split("T")[0];

  // Header scroll action listener
  window.addEventListener("scroll", () => {
    const header = document.getElementById("main-header");
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
  
  // Initialize Stats Animate counters
  animateStats();
});

// --- Dynamic Rendering: Signature Masterpieces ---
function renderFeaturedDishes() {
  const container = document.getElementById("featured-grid-container");
  if (!container) return;
  
  // Showcase top 3 signature masterpieces
  const featured = dishesDatabase.filter(d => d.isBestSeller);
  
  container.innerHTML = featured.map(dish => `
    <div class="dish-card glass-panel">
      <div class="dish-image-wrapper">
        <img src="${dish.image}" alt="${dish.name}">
        <div class="dish-badges">
          <span class="badge ${dish.isVeg ? 'badge-veg' : 'badge-nonveg'}">${dish.isVeg ? 'Veg' : 'Non-Veg'}</span>
          <span class="badge badge-best"><i class="fa-solid fa-crown"></i> Chef Special</span>
        </div>
      </div>
      <div class="dish-content">
        <div class="dish-meta">
          <h3>${dish.name}</h3>
          <span class="dish-price">₹${dish.price}</span>
        </div>
        <p class="dish-desc">${dish.description}</p>
        <div class="dish-action">
          <span style="font-size: 0.8rem; color: var(--color-text-muted);"><i class="fa-solid fa-fire gold-text"></i> Premium Serving</span>
          <button class="card-add-btn" onclick="addToCart('${dish.id}')">
            <i class="fa-solid fa-plus"></i> Add to Basket
          </button>
        </div>
      </div>
    </div>
  `).join("");
}

// --- Dynamic Rendering: Interactive Menu Layout ---
function renderMenuDishes(category, searchFilter = "") {
  const container = document.getElementById("menu-items-container");
  if (!container) return;
  
  let items = dishesDatabase;
  if (category !== "all") {
    items = items.filter(d => d.category === category);
  }
  if (searchFilter) {
    items = items.filter(d => d.name.toLowerCase().includes(searchFilter.toLowerCase()) || d.description.toLowerCase().includes(searchFilter.toLowerCase()));
  }
  
  if (items.length === 0) {
    container.innerHTML = `
      <div style="grid-column: span 3; text-align: center; color: var(--color-text-muted); padding: 40px 0;">
        <i class="fa-solid fa-circle-question" style="font-size: 2.5rem; margin-bottom: 10px;"></i>
        <p>No dishes found matching your search.</p>
      </div>
    `;
    return;
  }
  
  container.innerHTML = items.map(dish => `
    <div class="dish-card glass-panel" style="border-radius: var(--border-radius-md);">
      <div class="dish-image-wrapper" style="height: 180px;">
        <img src="${dish.image}" alt="${dish.name}">
        <div class="dish-badges">
          <span class="badge ${dish.isVeg ? 'badge-veg' : 'badge-nonveg'}">${dish.isVeg ? 'Veg' : 'Non-Veg'}</span>
          ${dish.isBestSeller ? '<span class="badge badge-best">Best Seller</span>' : ''}
        </div>
      </div>
      <div class="dish-content" style="padding: 15px;">
        <div class="dish-meta" style="margin-bottom: 5px;">
          <h4 style="font-size: 1.15rem;">${dish.name}</h4>
          <span class="dish-price" style="font-size: 1.15rem;">₹${dish.price}</span>
        </div>
        <p class="dish-desc" style="font-size: 0.85rem; min-height: 38px; margin-bottom: 15px;">${dish.description.substring(0, 75)}...</p>
        <div class="dish-action">
          <span style="font-size: 0.75rem; color: var(--color-text-muted);"><i class="fa-solid fa-temperature-arrow-up gold-text"></i> Warm Delivery</span>
          <button class="card-add-btn" style="padding: 6px 12px; font-size: 0.75rem;" onclick="addToCart('${dish.id}')">
            <i class="fa-solid fa-plus"></i> Add
          </button>
        </div>
      </div>
    </div>
  `).join("");
}

// --- Menu Search & Category Filters ---
function filterMenu(category, btnElement) {
  // Reset active button state
  document.querySelectorAll("#menu-categories .cat-btn").forEach(btn => btn.classList.remove("active"));
  btnElement.classList.add("active");
  
  // Clear search bar
  document.getElementById("menu-search").value = "";
  
  renderMenuDishes(category);
}

function handleSearch(query) {
  // Reset categories to "all" active
  document.querySelectorAll("#menu-categories .cat-btn").forEach(btn => btn.classList.remove("active"));
  document.getElementById("cat-all").classList.add("active");
  
  renderMenuDishes("all", query);
}

// --- Shopping Cart Engine ---
function addToCart(dishId) {
  const dish = dishesDatabase.find(d => d.id === dishId);
  if (!dish) return;
  
  const existingItem = shoppingCart.find(item => item.id === dishId);
  if (existingItem) {
    existingItem.qty++;
  } else {
    shoppingCart.push({ ...dish, qty: 1 });
  }
  
  updateCartUI();
  showNotification(`${dish.name} added to your basket!`, "success");
}

function updateCartQty(dishId, action) {
  const item = shoppingCart.find(item => item.id === dishId);
  if (!item) return;
  
  if (action === "increase") {
    item.qty++;
  } else if (action === "decrease") {
    item.qty--;
    if (item.qty <= 0) {
      shoppingCart = shoppingCart.filter(item => item.id !== dishId);
    }
  }
  
  updateCartUI();
}

function toggleOrderMode(mode, btnElement) {
  document.querySelectorAll(".cart-toggle-modes .mode-btn").forEach(btn => btn.classList.remove("active"));
  btnElement.classList.add("active");
  
  checkoutMode = mode;
  
  const deliveryRow = document.getElementById("delivery-fee-row");
  if (checkoutMode === "pickup") {
    deliveryRow.style.display = "none";
  } else {
    deliveryRow.style.display = "flex";
  }
  
  updateCartUI();
}

function updateCartUI() {
  const basketContainer = document.getElementById("cart-items-container");
  const subtotalEl = document.getElementById("cart-subtotal");
  const taxEl = document.getElementById("cart-tax");
  const deliveryFeeEl = document.getElementById("cart-delivery-fee");
  const grandTotalEl = document.getElementById("cart-grand-total");
  const loyaltyPointsEl = document.getElementById("loyalty-points");
  const headerCountEl = document.getElementById("cart-header-count");
  const sideCountEl = document.getElementById("cart-item-count");
  
  const totalItems = shoppingCart.reduce((sum, item) => sum + item.qty, 0);
  headerCountEl.innerText = totalItems;
  sideCountEl.innerText = `${totalItems} Items`;
  
  if (shoppingCart.length === 0) {
    basketContainer.innerHTML = `
      <div style="text-align: center; color: var(--color-text-muted); padding: 40px 0;">
        <i class="fa-solid fa-utensils" style="font-size: 2.5rem; margin-bottom: 10px; display: block; opacity: 0.5;"></i>
        <p data-translate="empty-cart">Your food basket is empty.</p>
      </div>
    `;
    subtotalEl.innerText = "₹0";
    taxEl.innerText = "₹0";
    grandTotalEl.innerText = "₹0";
    loyaltyPointsEl.innerText = "0";
    return;
  }
  
  // Render Cart Items
  basketContainer.innerHTML = shoppingCart.map(item => `
    <div class="cart-item">
      <div class="cart-item-details">
        <strong style="display:block;">${item.name}</strong>
        <span style="font-size:0.8rem; color:var(--color-gold);">₹${(item.price * item.qty).toFixed(0)}</span>
      </div>
      <div class="cart-qty-ctrl">
        <button class="qty-btn" onclick="updateCartQty('${item.id}', 'decrease')">-</button>
        <span style="font-weight:600; font-size:0.85rem;">${item.qty}</span>
        <button class="qty-btn" onclick="updateCartQty('${item.id}', 'increase')">+</button>
      </div>
    </div>
  `).join("");
  
  // Calculations
  const subtotal = shoppingCart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const tax = subtotal * 0.1; // 10% VAT
  const deliveryFee = checkoutMode === "pickup" ? 0 : 60;
  const grandTotal = subtotal + tax + deliveryFee;
  
  subtotalEl.innerText = `₹${subtotal.toFixed(0)}`;
  taxEl.innerText = `₹${tax.toFixed(0)}`;
  deliveryFeeEl.innerText = `₹${deliveryFee.toFixed(0)}`;
  grandTotalEl.innerText = `₹${grandTotal.toFixed(0)}`;
  
  // Loyalty points: 1 point per ₹10 spent
  loyaltyPointsEl.innerText = Math.round(grandTotal / 10);
}

function scrollToOrder() {
  const orderSection = document.getElementById("menu");
  if (orderSection) {
    orderSection.scrollIntoView({ behavior: "smooth" });
  }
}

// --- Checkout Flows ---
function initiateCheckout() {
  if (shoppingCart.length === 0) {
    showNotification("Add some royal dishes to your basket first!", "warning");
    return;
  }
  
  showNotification("Processing secure imperial transaction...", "success");
  
  // Simulate complete checkout transition
  setTimeout(() => {
    showNotification("✨ Grand Feast Authorized! Check your inbox for delivery details.", "success");
    shoppingCart = [];
    updateCartUI();
  }, 2000);
}

function whatsappCheckout() {
  if (shoppingCart.length === 0) {
    showNotification("Add dishes to your basket first!", "warning");
    return;
  }
  
  let msg = `👑 *ROYAL SPICE RESTAURANT ORDER* 👑\n\n`;
  msg += `*Dining Mode:* ${checkoutMode.toUpperCase()}\n`;
  msg += `--------------------------------------\n`;
  
  shoppingCart.forEach(item => {
    msg += `• ${item.name} x${item.qty} - ₹${(item.price * item.qty).toFixed(0)}\n`;
  });
  
  const subtotal = shoppingCart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const tax = subtotal * 0.1;
  const delivery = checkoutMode === "pickup" ? 0 : 60;
  const grand = subtotal + tax + delivery;
  
  msg += `--------------------------------------\n`;
  msg += `*Subtotal:* ₹${subtotal.toFixed(0)}\n`;
  msg += `*Estimated Tax:* ₹${tax.toFixed(0)}\n`;
  if (checkoutMode === "delivery") msg += `*Delivery Fee:* ₹60\n`;
  msg += `*GRAND TOTAL:* ₹${grand.toFixed(0)}\n\n`;
  msg += `Please confirm my cooking priority. Warm greetings!`;
  
  const encodedMsg = encodeURIComponent(msg);
  window.open(`https://wa.me/15559998888?text=${encodedMsg}`, '_blank');
}

// --- Interactive Seating Plan ---
function renderSeatingGrid() {
  const grid = document.getElementById("floor-seating-grid");
  if (!grid) return;
  
  // Render 12 luxury banquet tables
  const tables = [
    { num: 1, type: "Maharaja Window", seats: 4, isBooked: false },
    { num: 2, type: "Cozy Couple Corner", seats: 2, isBooked: true },
    { num: 3, type: "VIP Gold Lounge", seats: 6, isBooked: false },
    { num: 4, type: "Palace Courtyard", seats: 4, isBooked: false },
    { num: 5, type: "Maharaja Window", seats: 4, isBooked: true },
    { num: 6, type: "Cozy Couple Corner", seats: 2, isBooked: false },
    { num: 7, type: "Royal Banquet Arch", seats: 8, isBooked: false },
    { num: 8, type: "VIP Gold Lounge", seats: 6, isBooked: true },
    { num: 9, type: "Palace Courtyard", seats: 4, isBooked: false },
    { num: 10, type: "Maharaja Window", seats: 4, isBooked: false },
    { num: 11, type: "Cozy Couple Corner", seats: 2, isBooked: true },
    { num: 12, type: "Royal Banquet Arch", seats: 8, isBooked: false }
  ];
  
  grid.innerHTML = tables.map(t => `
    <div class="seating-table ${t.isBooked ? 'booked' : 'available'}" 
         id="floor-table-${t.num}"
         onclick="selectFloorTable(${t.num}, ${t.isBooked}, '${t.type}', ${t.seats})">
      T${t.num}
    </div>
  `).join("");
}

function selectFloorTable(num, isBooked, type, seats) {
  if (isBooked) {
    showNotification("This luxury table is already secured by another noble family.", "warning");
    return;
  }
  
  // Deselect previous
  document.querySelectorAll(".seating-grid .seating-table").forEach(table => {
    table.classList.remove("selected");
  });
  
  // Select new
  const el = document.getElementById(`floor-table-${num}`);
  el.classList.add("selected");
  
  selectedSeatingTable = num;
  
  // Autofill form special requests
  const requestBox = document.getElementById("res-requests");
  if (requestBox) {
    requestBox.value = `I would highly prefer Table #${num} (${type} - Seating ${seats} guests).`;
  }
  
  showNotification(`Excellent choice! Table #${num} (${type}) selected.`, "success");
}

function handleReservationSubmit(e) {
  e.preventDefault();
  
  const name = document.getElementById("res-name").value;
  const phone = document.getElementById("res-phone").value;
  const guests = document.getElementById("res-guests").value;
  const date = document.getElementById("res-date").value;
  const time = document.getElementById("res-time").value;
  
  showNotification("Validating table alignment...", "success");
  
  setTimeout(() => {
    showNotification(`✨ Table Secured for ${name} (${guests} Guests) on ${date} at ${time}!`, "success");
    document.getElementById("table-booking-form").reset();
    
    // Reset table visual grid selections
    document.querySelectorAll(".seating-grid .seating-table").forEach(table => {
      table.classList.remove("selected");
    });
    selectedSeatingTable = null;
  }, 1500);
}

// --- AI Recommendation Engine ---
const aiPairings = {
  veg: "Paneer Butter Masala (Mild Spicy) + Hot Garlic Butter Naan + Sweet Saffron Lassi. Perfectly balanced creamy delight!",
  spicy: "Royal Chicken Biryani (Spicy) + Tandoori Murgh Appetizer + Cold Mint Raita. Authentic fire and rich spice combinations!",
  dessert: "Saffron Gulab Jamun (Warm) paired with custom Vanilla Bean Ice Cream. A rich, sweet ending fit for a king!"
};

function getAIRecommendation(chipType, btnElement) {
  // Set active chip
  document.querySelectorAll(".ai-chips .ai-chip").forEach(chip => chip.classList.remove("active"));
  btnElement.classList.add("active");
  
  const resultBox = document.getElementById("ai-rec-result");
  resultBox.style.opacity = 0;
  
  setTimeout(() => {
    resultBox.innerText = `Concierge recommends: ${aiPairings[chipType]}`;
    resultBox.style.opacity = 1;
    resultBox.style.transition = "opacity 0.3s ease";
  }, 200);
}

// --- Testimonials Carousel Slider ---
function renderReviews() {
  const container = document.getElementById("reviews-slider");
  if (!container) return;
  
  container.innerHTML = reviewsDatabase.map((rev, index) => `
    <div class="review-slide ${index === 0 ? 'active' : ''}">
      <img src="${rev.avatar}" alt="${rev.name}" class="review-avatar">
      <div class="review-rating">
        ${Array(rev.stars).fill('<i class="fa-solid fa-star"></i>').join("")}
      </div>
      <blockquote class="review-text">"${rev.text}"</blockquote>
      <cite class="review-author" style="color:var(--color-gold);">${rev.name}</cite>
    </div>
  `).join("");
}

function showReview(index) {
  const slides = document.querySelectorAll("#reviews-slider .review-slide");
  if (slides.length === 0) return;
  
  slides.forEach(s => s.classList.remove("active"));
  
  currentReviewIndex = (index + slides.length) % slides.length;
  slides[currentReviewIndex].classList.add("active");
}

function nextReview() {
  showReview(currentReviewIndex + 1);
}

function prevReview() {
  showReview(currentReviewIndex - 1);
}

// Auto scroll reviews carousel
setInterval(nextReview, 7000);

// --- Special Offers Countdown Engine ---
function renderSpecialOffers() {
  const container = document.getElementById("offers-container");
  if (!container) return;
  
  container.innerHTML = offersDatabase.map((offer, index) => `
    <div class="offer-card glass-panel" id="offer-card-${offer.id}">
      <div class="offer-ribbon">${offer.badge}</div>
      <h3 style="margin-top:15px;">${offer.title}</h3>
      <p class="offer-desc">${offer.desc}</p>
      
      <!-- Live countdown layout -->
      <div class="countdown-timer" id="timer-${offer.id}">
        <div class="timer-segment">
          <div class="timer-val hours" id="hr-${offer.id}">00</div>
          <div class="timer-lbl">Hrs</div>
        </div>
        <div class="timer-segment">
          <div class="timer-val mins" id="min-${offer.id}">00</div>
          <div class="timer-lbl">Mins</div>
        </div>
        <div class="timer-segment">
          <div class="timer-val secs" id="sec-${offer.id}">00</div>
          <div class="timer-lbl">Secs</div>
        </div>
      </div>
      
      <button class="btn-primary" style="padding: 10px 20px; font-size: 0.85rem;" onclick="scrollToOrder()">
        <span data-translate="reserve-table-btn">Claim Offer Now</span>
      </button>
    </div>
  `).join("");
}

function startCountdowns() {
  offersDatabase.forEach(offer => {
    let totalSeconds = offer.hoursLeft * 3600;
    
    const interval = setInterval(() => {
      if (totalSeconds <= 0) {
        clearInterval(interval);
        document.getElementById(`timer-${offer.id}`).innerText = "EXPIRED OFFER";
        return;
      }
      
      totalSeconds--;
      
      const hrs = Math.floor(totalSeconds / 3600);
      const mins = Math.floor((totalSeconds % 3600) / 60);
      const secs = totalSeconds % 60;
      
      const hrEl = document.getElementById(`hr-${offer.id}`);
      const minEl = document.getElementById(`min-${offer.id}`);
      const secEl = document.getElementById(`sec-${offer.id}`);
      
      if (hrEl) hrEl.innerText = hrs.toString().padStart(2, "0");
      if (minEl) minEl.innerText = mins.toString().padStart(2, "0");
      if (secEl) secEl.innerText = secs.toString().padStart(2, "0");
      
    }, 1000);
  });
}

// --- Multi-Language Switcher Engine ---
function switchLanguage(langCode) {
  if (!translations[langCode]) return;
  currentLanguage = langCode;
  
  const translatableElements = document.querySelectorAll("[data-translate]");
  
  translatableElements.forEach(el => {
    const key = el.getAttribute("data-translate");
    if (translations[currentLanguage][key]) {
      // Smooth fade transition for content
      el.style.opacity = 0;
      setTimeout(() => {
        el.innerText = translations[currentLanguage][key];
        el.style.opacity = 1;
      }, 150);
    }
  });
  
  // Custom update place holders inside form fields
  const namesField = document.getElementById("res-name");
  if (namesField) {
    namesField.placeholder = currentLanguage === "hi" ? "महानुभाव का नाम" : (currentLanguage === "ta" ? "உங்கள் பெயர்" : "Lord/Lady Name");
  }
  
  showNotification(`Language switched to ${langCode.toUpperCase()}`, "success");
}

// --- Theme Toggler (Dark / Light Mode) ---
function toggleTheme() {
  const body = document.body;
  const themeBtn = document.getElementById("theme-toggle-btn");
  
  body.classList.toggle("light-theme");
  
  const isLight = body.classList.contains("light-theme");
  themeBtn.innerHTML = isLight ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
  
  showNotification(`Luxury ${isLight ? 'Light' : 'Dark'} theme activated`, "success");
}

// --- Interactive Modals & Lightbox ---
function openLightbox(imgSrc) {
  const lightbox = document.getElementById("gallery-lightbox");
  const lightboxImg = document.getElementById("lightbox-image");
  
  lightboxImg.src = imgSrc;
  lightbox.style.display = "flex";
}

function closeLightbox() {
  document.getElementById("gallery-lightbox").style.display = "none";
}

// Gallery Filters
function filterGallery(category, btnElement) {
  // Set filter active button styles
  document.querySelectorAll("#gallery-filters .cat-btn").forEach(btn => btn.classList.remove("active"));
  btnElement.classList.add("active");
  
  const items = document.querySelectorAll("#masonry-gallery .gallery-item");
  
  items.forEach(item => {
    if (category === "all" || item.classList.contains(category)) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
}

// QR Modals
function showQrModal() {
  document.getElementById("qr-modal").style.display = "flex";
}
function closeQrModal() {
  document.getElementById("qr-modal").style.display = "none";
}

// Catering Modals
function showCateringModal() {
  document.getElementById("catering-modal").style.display = "flex";
}
function closeCateringModal() {
  document.getElementById("catering-modal").style.display = "none";
}

function handleCateringSubmit(e) {
  e.preventDefault();
  showNotification("Sending inquiry details to event banquet curators...", "success");
  
  setTimeout(() => {
    showNotification("✨ Grand feast inquiry registered. A curator will reach out shortly!", "success");
    closeCateringModal();
  }, 1500);
}

// Mobile Nav toggling
function toggleMobileNav() {
  const nav = document.getElementById("nav-menu");
  const hamburger = document.getElementById("hamburger-menu");
  
  nav.classList.toggle("active");
  hamburger.classList.toggle("active");
}

// --- Visual Counters Animation ---
function animateStats() {
  const targets = [
    { id: "stat-customers", val: 50, suffix: "k+" },
    { id: "stat-dishes", val: 25, suffix: "+" },
    { id: "stat-years", val: 10, suffix: "+" },
    { id: "stat-rating", val: 4.8, suffix: "★" }
  ];
  
  targets.forEach(t => {
    const el = document.getElementById(t.id);
    if (!el) return;
    
    let current = 0;
    const duration = 1500;
    const steps = 30;
    const increment = t.val / steps;
    const stepTime = duration / steps;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= t.val) {
        clearInterval(timer);
        el.innerText = `${t.val}${t.suffix}`;
      } else {
        el.innerText = `${current.toFixed(t.val % 1 !== 0 ? 1 : 0)}${t.suffix}`;
      }
    }, stepTime);
  });
}

// --- Notification Toast Engine ---
function showNotification(msg, type = "success") {
  const container = document.getElementById("toast-wrapper");
  if (!container) return;
  
  const toast = document.createElement("div");
  toast.className = `toast glass-panel`;
  toast.style.borderLeft = type === "success" ? "4px solid var(--color-gold)" : "4px solid var(--color-nonveg)";
  
  const icon = type === "success" ? "fa-circle-check" : "fa-triangle-exclamation";
  
  toast.innerHTML = `
    <i class="fa-solid ${icon}" style="color:${type === 'success' ? 'var(--color-gold)' : 'var(--color-nonveg)'};"></i>
    <span>${msg}</span>
  `;
  
  container.appendChild(toast);
  
  // Fade out and remove toast after 3.5s
  setTimeout(() => {
    toast.style.opacity = 0;
    toast.style.transition = "opacity 0.4s ease";
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 3500);
}
