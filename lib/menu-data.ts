// ── Menu Data ────────────────────────────────────────────────────────────────
// Edit this file to update menu items, prices, descriptions, and categories.

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;           // Used for sorting/display fallback
  priceDisplay?: string;   // If set, shown instead of $X.XX (e.g. "from $14")
  spice?: 0 | 1 | 2 | 3;  // 0 = none, 1 = mild, 2 = medium, 3 = hot
  vegetarian?: boolean;
  popular?: boolean;
}

export interface MenuCategory {
  id: string;
  label: string;
  emoji: string;
  note?: string;   // Optional note shown under the category header
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [

  // ── Appetizers ──────────────────────────────────────────────────────────────
  {
    id: 'appetizers',
    label: 'Appetizers',
    emoji: '🥢',
    items: [
      {
        id: 'chicken-satay',
        name: 'Chicken Satay',
        description:
          'Marinated chicken skewers grilled over charcoal. Served with cucumber relish and rich peanut sauce.',
        price: 12,
        popular: true,
      },
      {
        id: 'de-wings',
        name: 'DE Chicken Wings',
        description:
          'Our signature crispy chicken wings tossed in a Thai-style sauce. A house favorite.',
        price: 12,
        popular: true,
      },
      {
        id: 'coconut-shrimp',
        name: 'Coconut Shrimp',
        description:
          'Plump shrimp coated in a crispy coconut crust and lightly fried. Served with sweet chili dipping sauce.',
        price: 12,
      },
      {
        id: 'beef-jerky',
        name: 'Beef Jerky (8 oz)',
        description:
          'Traditional Thai-style sun-dried beef, marinated in soy and spices, then fried until perfectly crispy.',
        price: 12,
      },
      {
        id: 'calamari',
        name: 'Calamari',
        description:
          'Lightly battered and fried squid rings. Served with our house dipping sauce.',
        price: 12,
      },
      {
        id: 'crying-tiger',
        name: 'Crying Tiger',
        description:
          'Grilled marinated beef served with a bold Isaan-style tamarind chili dipping sauce. A northeastern Thai classic.',
        price: 20,
        spice: 2,
        popular: true,
      },
      {
        id: 'softshell-crab',
        name: 'Softshell Crab (2 crabs)',
        description:
          'Whole softshell crabs lightly battered and fried until golden. Served with garlic sauce.',
        price: 20,
        popular: true,
      },
    ],
  },

  // ── Soups & Salads ──────────────────────────────────────────────────────────
  {
    id: 'soups-salads',
    label: 'Soups & Salads',
    emoji: '🍲',
    items: [
      {
        id: 'tom-yum',
        name: 'Tom Yum Goong',
        description:
          'Classic spicy-sour lemongrass broth with tiger shrimp, mushrooms, galangal, and kaffir lime leaves.',
        price: 13.95,
        spice: 2,
        popular: true,
      },
      {
        id: 'tom-kha',
        name: 'Tom Kha Gai',
        description:
          'Creamy coconut milk soup with chicken, galangal, lemongrass, mushrooms, and a hint of lime.',
        price: 12.95,
        spice: 1,
        popular: true,
      },
      {
        id: 'papaya-salad',
        name: 'Som Tum (Papaya Salad)',
        description:
          'Shredded green papaya tossed with tomatoes, green beans, peanuts, lime, fish sauce, and fresh chilies.',
        price: 11.95,
        spice: 2,
      },
      {
        id: 'larb',
        name: 'Larb Gai',
        description:
          'Minced chicken salad with fresh mint, red onion, toasted rice powder, lime, and fish sauce. An Isaan specialty.',
        price: 12.95,
        spice: 2,
      },
    ],
  },

  // ── Stir-Fry Plates ─────────────────────────────────────────────────────────
  {
    id: 'stir-fry',
    label: 'Stir-Fry Plates',
    emoji: '🍽️',
    note: 'All stir-fry plates are available with your choice of protein:\nVegetable / Tofu $14  ·  Chicken / Pork $14  ·  Beef $15  ·  Shrimp / Squid $16  ·  Crispy Pork $17  ·  Combination $17  ·  Seafood $18',
    items: [
      {
        id: 'spicy-basil',
        name: 'Spicy Basil (Pad Gra Pow)',
        description:
          'Stir-fried with holy basil, garlic, and fresh chilies over jasmine rice. Topped with a fried egg.',
        price: 14,
        priceDisplay: 'from $14',
        spice: 2,
        popular: true,
      },
      {
        id: 'mixed-veg',
        name: 'Mixed Vegetables',
        description:
          'A colorful stir-fry of seasonal vegetables in a savory oyster and garlic sauce.',
        price: 14,
        priceDisplay: 'from $14',
        vegetarian: true,
      },
      {
        id: 'eggplant-stirfry',
        name: 'Eggplant Stir-Fry',
        description:
          'Thai eggplant stir-fried with basil, garlic, and a savory-sweet chili sauce.',
        price: 14,
        priceDisplay: 'from $14',
        spice: 1,
        vegetarian: true,
      },
      {
        id: 'garlic-pepper',
        name: 'Garlic Pepper',
        description:
          'Stir-fried with fresh garlic, cracked black pepper, and a light soy sauce. Simple, bold, and satisfying.',
        price: 14,
        priceDisplay: 'from $14',
        popular: true,
      },
      {
        id: 'ginger-garlic',
        name: 'Ginger Garlic',
        description:
          'A fragrant stir-fry with fresh ginger, garlic, mushrooms, and green onion in a light brown sauce.',
        price: 14,
        priceDisplay: 'from $14',
      },
      {
        id: 'pad-prik-king',
        name: 'Pad Prik King',
        description:
          'Dry red curry stir-fry with long beans and kaffir lime leaves — a southern Thai classic with bold flavors.',
        price: 14,
        priceDisplay: 'from $14',
        spice: 2,
      },
    ],
  },

  // ── Noodles & Rice ──────────────────────────────────────────────────────────
  {
    id: 'noodles-rice',
    label: 'Noodles & Rice',
    emoji: '🍜',
    items: [
      {
        id: 'pad-thai',
        name: 'Pad Thai',
        description:
          'The iconic stir-fried rice noodles with egg, bean sprouts, green onion, peanuts, and your choice of protein.',
        price: 15.95,
        spice: 1,
        popular: true,
      },
      {
        id: 'pad-see-ew',
        name: 'Pad See Ew',
        description:
          'Wide flat rice noodles stir-fried in sweet soy sauce with Chinese broccoli, egg, and your choice of protein.',
        price: 15.95,
        spice: 0,
      },
      {
        id: 'drunken-noodles',
        name: 'Pad Kee Mao (Drunken Noodles)',
        description:
          'Spicy stir-fried wide noodles with fresh basil, bell peppers, tomatoes, and chili.',
        price: 16.95,
        spice: 3,
        popular: true,
      },
      {
        id: 'khao-pad',
        name: 'Khao Pad (Thai Fried Rice)',
        description:
          'Wok-fried jasmine rice with egg, tomato, onion, and your choice of protein. Served with cucumber.',
        price: 14.95,
        spice: 0,
      },
      {
        id: 'pineapple-rice',
        name: 'Pineapple Fried Rice',
        description:
          'Fried rice served in a fresh pineapple with cashews, raisins, curry powder, and a hint of sweetness.',
        price: 16.95,
        vegetarian: true,
        popular: true,
      },
      {
        id: 'kao-soi',
        name: 'Kao Soi',
        description:
          'Northern Thai coconut curry noodle soup with crispy egg noodles on top. A Lampang & Chiang Mai specialty.',
        price: 16.95,
        spice: 1,
        popular: true,
      },
    ],
  },

  // ── Curries ─────────────────────────────────────────────────────────────────
  {
    id: 'curries',
    label: 'Curries',
    emoji: '🍛',
    items: [
      {
        id: 'green-curry',
        name: 'Gang Keow Wan (Green Curry)',
        description:
          'Fragrant green curry with coconut milk, Thai eggplant, bamboo shoots, kaffir lime leaves, and fresh basil.',
        price: 16.95,
        spice: 2,
        vegetarian: true,
        popular: true,
      },
      {
        id: 'red-curry',
        name: 'Gang Daeng (Red Curry)',
        description:
          'Rich red curry paste simmered in coconut milk with bell peppers, bamboo shoots, and fresh basil.',
        price: 16.95,
        spice: 2,
      },
      {
        id: 'massaman',
        name: 'Massaman Curry',
        description:
          'Slow-cooked mild curry with tender beef, potatoes, onions, roasted peanuts, and tamarind.',
        price: 18.95,
        spice: 1,
        popular: true,
      },
      {
        id: 'panang',
        name: 'Panang Curry',
        description:
          'Thick, rich Panang curry with creamy coconut milk, kaffir lime leaves, and your choice of protein.',
        price: 17.95,
        spice: 1,
      },
      {
        id: 'yellow-curry',
        name: 'Gang Kari (Yellow Curry)',
        description:
          'Mild Indian-influenced curry with potatoes, onions, and coconut milk. Perfect for curry newcomers.',
        price: 16.95,
        spice: 0,
        vegetarian: true,
      },
    ],
  },

  // ── Desserts ────────────────────────────────────────────────────────────────
  {
    id: 'desserts',
    label: 'Desserts',
    emoji: '🍮',
    items: [
      {
        id: 'cheesecake',
        name: 'Cheesecake',
        description:
          'Classic creamy cheesecake with a buttery graham cracker crust. A sweet finish to any meal.',
        price: 6,
        vegetarian: true,
      },
      {
        id: 'mango-sticky-rice',
        name: 'Mango Sticky Rice',
        description:
          'Sweet coconut sticky rice served with ripe fresh mango and drizzled with rich coconut cream.',
        price: 12,
        vegetarian: true,
        popular: true,
      },
      {
        id: 'coconut-ice-cream-roti',
        name: 'Coconut Ice Cream with Roti',
        description:
          'Homemade coconut ice cream served alongside warm, flaky Thai roti. A perfect pairing.',
        price: 12,
        vegetarian: true,
        popular: true,
      },
      {
        id: 'coconut-ice-cream-banana',
        name: 'Coconut Ice Cream with Banana Fritters',
        description:
          'Homemade coconut ice cream paired with crispy fried banana fritters dusted with coconut flakes.',
        price: 12,
        vegetarian: true,
      },
    ],
  },

  // ── Drinks ──────────────────────────────────────────────────────────────────
  {
    id: 'drinks',
    label: 'Drinks',
    emoji: '🥤',
    items: [
      {
        id: 'thai-tea',
        name: 'Thai Tea',
        description: 'Strong-brewed Thai tea with condensed milk and cream over crushed ice.',
        price: 6,
        vegetarian: true,
        popular: true,
      },
      {
        id: 'thai-coffee',
        name: 'Thai Coffee',
        description: 'Rich Thai coffee with condensed milk and cream — smooth, sweet, and refreshing.',
        price: 6,
        vegetarian: true,
      },
      {
        id: 'mango-smoothie',
        name: 'Mango Smoothie',
        description: 'Blended fresh mango with coconut milk. Thick, tropical, and satisfying.',
        price: 6,
        vegetarian: true,
      },
      {
        id: 'strawberry-smoothie',
        name: 'Strawberry Smoothie',
        description: 'Fresh strawberries blended smooth. Light, sweet, and refreshing.',
        price: 6,
        vegetarian: true,
      },
      {
        id: 'palm-juice',
        name: 'Palm Juice',
        description: 'Naturally sweet palm fruit juice — a unique Thai drink you won\'t find everywhere.',
        price: 5,
        vegetarian: true,
      },
      {
        id: 'coconut-water',
        name: 'Coconut Water',
        description: 'Fresh, chilled coconut water — light and naturally hydrating.',
        price: 5,
        vegetarian: true,
      },
      {
        id: 'lemonade',
        name: 'Lemonade',
        description: 'House-made fresh-squeezed lemonade.',
        price: 3,
        vegetarian: true,
      },
      {
        id: 'iced-tea',
        name: 'Iced Tea',
        description: 'Classic brewed iced tea served over ice.',
        price: 3,
        vegetarian: true,
      },
      {
        id: 'hot-tea',
        name: 'Hot Tea',
        description: 'Your choice of hot brewed tea.',
        price: 4,
        vegetarian: true,
      },
      {
        id: 'soda',
        name: 'Soda',
        description: 'Coke, Diet Coke, Sprite, or Dr. Pepper.',
        price: 2.50,
        vegetarian: true,
      },
      {
        id: 'bottled-water',
        name: 'Bottled Water',
        description: 'Still bottled water.',
        price: 2.50,
        vegetarian: true,
      },
    ],
  },

];
