import { MenuItem, AyceTier, Review } from '../types';

export const RESTAURANT_INFO = {
  name: "Nikuya Shomin Steamboat & Grill",
  japaneseName: "肉屋庶民 すき焼き・焼肉",
  tagline: "An Exciting New Japanese Steamboat & Yakiniku Concept in Cyberjaya",
  subTagline: "Premium All-You-Can-Eat Shabu-Shabu Dual Broths & Tabletop Yakiniku Grill served in cozy, private Japanese wooden booths.",
  address: "Lot G-18, Street Mall Cyberjaya, Persiaran APEC, 63000 Cyberjaya, Selangor, Malaysia",
  phone: "+60 12-389 7120",
  whatsapp: "+60123897120",
  email: "hello@nikuyashomin.com",
  operatingHours: "Monday – Sunday: 11:30 AM – 11:00 PM (Last Call 9:30 PM)",
  socials: {
    instagram: "https://instagram.com/nikuyashomin",
    threads: "https://threads.net/@nikuyashomin",
    facebook: "https://facebook.com/nikuyashomin",
  },
  halalDisclaimer: "We will be commencing our official JAKIM Halal certification process 3 months after our grand opening. All ingredients used are strictly pork-free, lard-free, and sourced from certified Halal suppliers.",
};

export const AYCE_TIERS: AyceTier[] = [
  {
    id: "shomin-standard",
    name: "Shomin Standard Buffet",
    japaneseName: "庶民スタンダード",
    priceAdult: 49.90,
    priceChild: 24.90,
    timeLimitMinutes: 90,
    description: "Great value introduction to Japanese shabu-shabu & grill.",
    features: [
      "Choice of 2 Signature Dual Broth bases",
      "Unlimited Karubi Beef Slices & Tender Chicken Thigh",
      "Unlimited Fresh White Prawns & Fish Fillet",
      "Free-flow Fresh Farm Vegetable Bar & Mushrooms",
      "Free-flow Signature Dipping Sauce Counter",
      "Free-flow Iced Green Tea & Soda Bar"
    ]
  },
  {
    id: "nikujin-deluxe",
    name: "Nikujin Deluxe Grill & Hotpot",
    japaneseName: "肉人デラックス",
    priceAdult: 69.90,
    priceChild: 34.90,
    timeLimitMinutes: 100,
    isPopular: true,
    badge: "MOST POPULAR",
    description: "The ultimate meat lover's paradise with prime imported cuts.",
    features: [
      "Includes EVERYTHING in Shomin Standard",
      "Unlimited Australian Angus Beef Slices & Prime Short Ribs",
      "Unlimited Smoked Duck Breast & Teriyaki Lamb Slices",
      "Hokkaido Baby Scallops & Fresh Squid Rings",
      "Hot Appetizers: Takoyaki, Crispy Tempura & Karaage",
      "Unlimited Matcha & Vanilla Soft Serve Ice Cream"
    ]
  },
  {
    id: "wagyu-supreme",
    name: "Wagyu & Seafood Supreme",
    japaneseName: "和牛＆海鮮極上",
    priceAdult: 99.90,
    priceChild: 49.90,
    timeLimitMinutes: 120,
    badge: "PREMIUM EXPERIENCE",
    description: "Mouthwatering Japanese Wagyu melt-in-your-mouth experience.",
    features: [
      "Includes EVERYTHING in Deluxe Tier",
      "Unlimited Japanese A5 Wagyu Beef Slices (Melt-in-mouth marbling)",
      "Unlimited Giant Tiger Prawns & Fresh Oysters",
      "Premium Seafood Bucket (Crab, Scallops, Bamboo Clams)",
      "Complimentary Chef's Special Sashimi Platter (per table)",
      "Free-flow Craft Mocktails & Dessert Parfait Bar"
    ]
  }
];

export const MENU_ITEMS: MenuItem[] = [
  // Signature Broths
  {
    id: "b1",
    name: "Tokyo Sukiyaki Sweet Soy",
    japaneseName: "東京すき焼き",
    category: "broths",
    price: 15.00,
    description: "Traditional sweet and savory soy-mirin broth crafted with kelp dashi. Best paired with fresh raw egg dip for thinly sliced beef.",
    imageUrl: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80",
    isPopular: true,
    tags: ["Signature", "Chef Recommendation"],
    dietaryInfo: "Pork-Free, Mirin Cooked"
  },
  {
    id: "b2",
    name: "Hokkaido Rich Miso Butter",
    japaneseName: "北海道味噌バター",
    category: "broths",
    price: 15.00,
    description: "Creamy white miso blended with roasted garlic and Hokkaido butter note. Rich, comforting, and packed with umami.",
    imageUrl: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80",
    isPopular: true,
    tags: ["Creamy", "Umami Rich"],
    dietaryInfo: "Vegetarian Base Available"
  },
  {
    id: "b3",
    name: "Rich Collagen Chicken Broth",
    japaneseName: "鶏コラーゲンスープ",
    category: "broths",
    price: 18.00,
    description: "Simmered for 12 hours with fresh whole chickens and root vegetables until golden and silky. Nourishing and velvety.",
    imageUrl: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=800&q=80",
    isPremium: true,
    tags: ["12-Hr Simmer", "Collagen Boost"],
    dietaryInfo: "Halal Poultry Sourced"
  },
  {
    id: "b4",
    name: "Spicy Mala Kimchi Fusion",
    japaneseName: "スパイシー麻辣キムチ",
    category: "broths",
    price: 16.00,
    description: "A zesty blend of Japanese fermented kimchi and Sichuan aromatic peppercorns for a satisfying warm kick.",
    imageUrl: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80",
    isSpicy: true,
    tags: ["Spicy Kick", "Popular"],
    dietaryInfo: "Medium Spicy"
  },
  {
    id: "b5",
    name: "Kyoto Tomato Garlic Umami",
    japaneseName: "京都トマトガーリック",
    category: "broths",
    price: 14.00,
    description: "Tangy sun-ripened tomatoes simmered with slow-roasted garlic cloves and kombu sea vegetables. Very refreshing.",
    imageUrl: "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=800&q=80",
    tags: ["Refreshing", "Tangy"],
    dietaryInfo: "100% Plant-Based Base"
  },

  // Premium Meats for Grill
  {
    id: "m1",
    name: "A5 Japanese Wagyu Rib Slices",
    japaneseName: "A5和牛リブロース",
    category: "grill-meats",
    price: 38.00,
    description: "Intricately marbled Grade A5 Wagyu slices that melt instantly on the hot yakiniku grill top.",
    imageUrl: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    isPremium: true,
    isPopular: true,
    tags: ["A5 Wagyu", "Melt In Mouth"],
    dietaryInfo: "Imported Certified"
  },
  {
    id: "m2",
    name: "Australian Prime Angus Karubi",
    japaneseName: "アンガス牛カルビ",
    category: "grill-meats",
    price: 24.00,
    description: "Juicy beef short plate slices lightly brushed with our sweet house Tare sauce before grilling.",
    imageUrl: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80",
    isPopular: true,
    tags: ["Best Seller", "Yakiniku Classic"],
    dietaryInfo: "Beef"
  },
  {
    id: "m3",
    name: "Garlic Butter Tenderloin Strip",
    japaneseName: "ガーリックバターヒレ",
    category: "grill-meats",
    price: 26.00,
    description: "Thick cut lean beef fillet steeped in crushed garlic, parsley, and golden butter marinade.",
    imageUrl: "https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&w=800&q=80",
    tags: ["Garlic Marinade", "Tender Cut"]
  },
  {
    id: "m4",
    name: "Smoked Duck Breast & Spring Onion",
    japaneseName: "鴨胸肉のスモーク",
    category: "grill-meats",
    price: 18.00,
    description: "Savory smoked duck slices served with char-grilled Japanese Tokyo negi onions.",
    imageUrl: "https://images.unsplash.com/photo-1514944288352-fffac99f0bdf?auto=format&fit=crop&w=800&q=80",
    tags: ["Smoked Flavor", "Delicacy"]
  },
  {
    id: "m5",
    name: "Honey Teriyaki Chicken Thigh",
    japaneseName: "照り焼きチキン",
    category: "grill-meats",
    price: 16.00,
    description: "Boneless succulent chicken leg cuts infused with sweet blossom honey teriyaki glaze.",
    imageUrl: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80",
    tags: ["Sweet Glaze", "Kid Friendly"]
  },

  // Fresh Seafood & Vegetables
  {
    id: "s1",
    name: "Hokkaido Giant Scallops",
    japaneseName: "北海道ホタテ",
    category: "seafood-veg",
    price: 28.00,
    description: "Plump, sweet Hokkaido scallops perfect for quick poaching in collagen broth or searing on the grill.",
    imageUrl: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=800&q=80",
    isPremium: true,
    tags: ["Air Flown", "Sweet & Plump"]
  },
  {
    id: "s2",
    name: "Ocean White Prawns Platter",
    japaneseName: "新鮮バナメイエビ",
    category: "seafood-veg",
    price: 22.00,
    description: "Succulent, sweet white prawns served on ice. Shells crisp up wonderfully on the grill.",
    imageUrl: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=800&q=80",
    isPopular: true,
    tags: ["Fresh Catch", "Sweet Flesh"]
  },
  {
    id: "s3",
    name: "Assorted Kinoko Mushroom Basket",
    japaneseName: "きのこ盛り合わせ",
    category: "seafood-veg",
    price: 14.00,
    description: "Enoki, Shiitake, Shimeji, and King Oyster mushrooms that soak up broth flavors beautifully.",
    imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    tags: ["Farm Fresh", "Healthy"]
  },
  {
    id: "s4",
    name: "Handmade Shrimp & Fish Paste Bamboo",
    japaneseName: "手作りえびつみれ",
    category: "seafood-veg",
    price: 16.00,
    description: "Springy homemade seafood paste presented in bamboo tubes. Scoop spoonfuls straight into hot soup.",
    imageUrl: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80",
    tags: ["Housemade", "Springy Texture"]
  },

  // Appetizers
  {
    id: "a1",
    name: "Osaka Takoyaki Balls (6pcs)",
    japaneseName: "たこ焼き",
    category: "appetizers",
    price: 12.00,
    description: "Crisp outside, gooey inside octopus batter balls drizzled with sweet mayo, tare, and dancing bonito flakes.",
    imageUrl: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80",
    isPopular: true,
    tags: ["Street Food favorite", "Crispy"]
  },
  {
    id: "a2",
    name: "Crispy Japanese Tori Karaage",
    japaneseName: "鶏の唐揚げ",
    category: "appetizers",
    price: 14.00,
    description: "Double-fried juicy chicken bites seasoned with ginger soy and served with spicy Kewpie mayo.",
    imageUrl: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80",
    tags: ["Double Fried", "Crispy & Juicy"]
  },
  {
    id: "a3",
    name: "Steamed Edamame with Sea Salt",
    japaneseName: "枝豆",
    category: "appetizers",
    price: 8.00,
    description: "Warm green soy beans sprinkled with coarse sea salt crystals. Perfect snack while soup boils.",
    imageUrl: "https://images.unsplash.com/photo-1567337710282-00832b415979?auto=format&fit=crop&w=800&q=80",
    tags: ["Vegan", "Gluten Free"]
  },

  // Drinks & Desserts
  {
    id: "d1",
    name: "Uji Matcha Soft Serve Parfait",
    japaneseName: "宇治抹茶パフェ",
    category: "drinks-desserts",
    price: 12.00,
    description: "Authentic Kyoto Uji matcha soft ice cream topped with sweet red bean paste and chewy shiratama dango.",
    imageUrl: "https://images.unsplash.com/photo-1505394033641-40c6ad1178d7?auto=format&fit=crop&w=800&q=80",
    isPopular: true,
    tags: ["Kyoto Import", "Sweet Finish"]
  },
  {
    id: "d2",
    name: "Sparkling Yuzu Citrus Soda",
    japaneseName: "柚子ソーダ",
    category: "drinks-desserts",
    price: 9.00,
    description: "Effervescent sparkling beverage made with genuine Kochi yuzu juice and fresh mint leaves.",
    imageUrl: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
    tags: ["Refreshing", "Citrus Boost"]
  }
];

export const TIME_SLOTS = [
  "11:30 AM", "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM",
  "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM"
];

export const REVIEWS: Review[] = [
  {
    id: "r1",
    author: "Farhan A.",
    rating: 5,
    date: "2 days ago",
    comment: "The Japanese booth seats give so much privacy! Dual broth with Sukiyaki + Collagen soup is unmatched in Cyberjaya. Wagyu beef melted on the grill!",
    favoriteDish: "A5 Wagyu & Sukiyaki Broth"
  },
  {
    id: "r2",
    author: "Mei Ling Tan",
    rating: 5,
    date: "1 week ago",
    comment: "Shaftsbury Square needed a spot like Nikuya Shomin! Outstanding meat quality, clean tabletop grill exhaust system, and super polite staff.",
    favoriteDish: "Angus Karubi & Takoyaki"
  },
  {
    id: "r3",
    author: "Suresh K.",
    rating: 5,
    date: "3 weeks ago",
    comment: "Brought my team of 8 for dinner. The 90 min buffet speed was top notch and the matcha soft serve at the end was delicious!",
    favoriteDish: "Miso Butter Broth & Scallops"
  }
];

export const FAQS = [
  {
    q: "What is your Halal certification status?",
    a: "We are commencing our official JAKIM Halal certification application 3 months after our grand opening (standard regulatory waiting period). All meats, poultry, sauces, and broths are strictly sourced from certified Halal suppliers with 100% pork-free and alcohol-free recipes."
  },
  {
    q: "How does the Steamboat & Yakiniku Grill work together?",
    a: "Every table booth is fitted with a built-in dual-cavity induction steamboat pot AND a smokeless tabletop yakiniku grill, so you can enjoy bubbling hotpot broth and sizzling grilled meats simultaneously!"
  },
  {
    q: "What are the dining time limits for the All-You-Can-Eat Buffet?",
    a: "Our AYCE Buffet dining durations are 90 minutes for Shomin Standard, 100 minutes for Nikujin Deluxe, and 120 minutes for Wagyu Supreme. Food orders can be placed up until 20 minutes before time expires."
  },
  {
    q: "Where in Shaftsbury Square are you located and is parking easy?",
    a: "We are at Lot G-18, Street Mall in Shaftsbury Square Cyberjaya (Ground floor near the main fountain Courtyard). Ample covered multi-storey parking is available right inside Shaftsbury Square."
  },
  {
    q: "Do kids get a discount?",
    a: "Yes! Children below 110cm eat FREE, while children between 110cm – 135cm enjoy 50% OFF adult pricing across all buffet tiers."
  }
];
