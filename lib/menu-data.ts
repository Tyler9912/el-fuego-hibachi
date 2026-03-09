// ── Menu Data ────────────────────────────────────────────────────────────────
// Edit this file to update menu items, prices, descriptions, and categories.
// Each item can optionally have an image path (relative to /public/ or a URL).

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;          // Displayed as $X.XX
  spice?: 0 | 1 | 2 | 3; // 0 = none, 1 = mild, 2 = medium, 3 = hot
  vegetarian?: boolean;
  popular?: boolean;      // Shows a "Popular" badge
}

export interface MenuCategory {
  id: string;
  label: string;
  emoji: string;
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    id: 'appetizers',
    label: 'Appetizers',
    emoji: '🥢',
    items: [
      {
        id: 'spring-rolls-fresh',
        name: 'Fresh Spring Rolls',
        description:
          'Rice paper rolls with shrimp, vermicelli, fresh herbs, lettuce, and house peanut sauce.',
        price: 8.95,
        popular: true,
      },
      {
        id: 'spring-rolls-veg',
        name: 'Vegetable Spring Rolls',
        description:
          'Crispy fried rolls packed with glass noodles, cabbage, carrot, and mushroom. Served with sweet chili sauce.',
        price: 7.95,
        vegetarian: true,
      },
      {
        id: 'satay',
        name: 'Chicken Satay',
        description:
          'Marinated chicken skewers grilled to perfection. Served with cucumber relish and rich peanut sauce.',
        price: 10.95,
        popular: true,
      },
      {
        id: 'tod-man',
        name: 'Tod Mun Pla',
        description:
          'Thai fish cakes with red curry paste, kaffir lime leaves, and string beans. Served with cucumber sauce.',
        price: 11.95,
        spice: 1,
      },
      {
        id: 'edamame',
        name: 'Edamame with Sea Salt',
        description: 'Steamed young soybeans lightly salted with coarse sea salt.',
        price: 5.95,
        vegetarian: true,
      },
    ],
  },
  {
    id: 'soups-salads',
    label: 'Soups & Salads',
    emoji: '🍲',
    items: [
      {
        id: 'tom-yum',
        name: 'Tom Yum Goong',
        description:
          'Classic spicy-sour lemongrass soup with tiger shrimp, mushrooms, galangal, and kaffir lime leaves.',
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
          'Shredded green papaya tossed with tomatoes, green beans, peanuts, lime, fish sauce, and chilies.',
        price: 11.95,
        spice: 2,
      },
      {
        id: 'larb',
        name: 'Larb Gai',
        description:
          'Minced chicken salad with fresh mint, red onion, toasted rice powder, lime, and fish sauce dressing.',
        price: 12.95,
        spice: 2,
      },
    ],
  },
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
        name: 'Khao Pad Sapparot',
        description:
          'Fried rice in a fresh pineapple with cashews, raisins, curry powder, and a hint of sweetness.',
        price: 16.95,
        vegetarian: true,
        popular: true,
      },
    ],
  },
  {
    id: 'entrees',
    label: 'Entrées',
    emoji: '🍽️',
    items: [
      {
        id: 'pad-krapow',
        name: 'Pad Krapow Gai',
        description:
          'Stir-fried ground chicken with holy basil, chili, and garlic over jasmine rice. Topped with a fried egg.',
        price: 15.95,
        spice: 2,
        popular: true,
      },
      {
        id: 'whole-fish',
        name: 'Pla Rad Prik (Crispy Whole Fish)',
        description:
          'Crispy fried whole fish drizzled with a sweet, spicy, and tangy chili-tamarind sauce.',
        price: 28.95,
        spice: 2,
        popular: true,
      },
      {
        id: 'duck-red-curry',
        name: 'Ped Palo (Roasted Duck)',
        description:
          'Roasted duck in rich red curry with lychee, tomatoes, pineapple, and fresh basil.',
        price: 22.95,
        spice: 2,
      },
      {
        id: 'mango-shrimp',
        name: 'Goong Mangosteen',
        description:
          'Tiger shrimp stir-fried with fresh mango, cashews, and a tangy sweet-sour sauce.',
        price: 21.95,
        spice: 1,
      },
    ],
  },
  {
    id: 'desserts',
    label: 'Desserts',
    emoji: '🍮',
    items: [
      {
        id: 'mango-sticky-rice',
        name: 'Khao Niao Mamuang',
        description:
          'Sweet coconut sticky rice served with ripe fresh mango and drizzled with coconut cream.',
        price: 8.95,
        vegetarian: true,
        popular: true,
      },
      {
        id: 'coconut-ice-cream',
        name: 'Coconut Ice Cream',
        description:
          'Homemade coconut ice cream served in a fresh coconut shell with toasted peanuts and palm seeds.',
        price: 7.95,
        vegetarian: true,
      },
      {
        id: 'taro-pudding',
        name: 'Bua Loi Taro',
        description: 'Chewy taro and coconut milk balls in warm, sweet coconut broth.',
        price: 6.95,
        vegetarian: true,
      },
    ],
  },
  {
    id: 'drinks',
    label: 'Drinks',
    emoji: '🥤',
    items: [
      {
        id: 'thai-iced-tea',
        name: 'Thai Iced Tea',
        description: 'Strong-brewed Thai tea with condensed milk and cream over crushed ice.',
        price: 4.95,
        vegetarian: true,
        popular: true,
      },
      {
        id: 'thai-iced-coffee',
        name: 'Thai Iced Coffee',
        description:
          'Rich Thai coffee with condensed milk and cream — smooth, sweet, and refreshing.',
        price: 4.95,
        vegetarian: true,
      },
      {
        id: 'lemongrass-juice',
        name: 'Lemongrass Juice',
        description: 'Fresh-squeezed lemongrass with a touch of honey and ginger. Served cold.',
        price: 4.50,
        vegetarian: true,
      },
      {
        id: 'young-coconut',
        name: 'Young Coconut',
        description: 'Fresh young coconut water served in the shell with tender coconut meat.',
        price: 5.95,
        vegetarian: true,
      },
    ],
  },
];
