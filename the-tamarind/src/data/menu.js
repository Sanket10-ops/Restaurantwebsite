export const categories = [
  "Biriyanis",
  "Meals",
  "Fish",
  "Fried Rice",
  "Noodles",
  "Starters",
  "Kebabs",
  "Main Course",
];

/**
 * type: "veg" | "nonveg"
 */
export const menuItems = [
  {
    id: "biri-1",
    category: "Biriyanis",
    name: "Chicken Dum Biryani",
    price: 219,
    description: "Aromatic basmati rice layered with tender chicken and spices.",
    image:
      "https://images.unsplash.com/photo-1642821373181-696a54913e93?auto=format&fit=crop&w=1600&q=80",
    type: "nonveg",
  },
  {
    id: "biri-2",
    category: "Biriyanis",
    name: "Mutton Biryani",
    price: 289,
    description: "Slow-cooked mutton with fragrant rice and whole spices.",
    image:
      "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=1600&q=80",
    type: "nonveg",
  },
  {
    id: "biri-3",
    category: "Biriyanis",
    name: "Veg Biryani",
    price: 179,
    description: "Garden vegetables, basmati rice, and a gentle spice finish.",
    image:
      "https://images.unsplash.com/photo-1599043513900-ed6fe01d3833?auto=format&fit=crop&w=1600&q=80",
    type: "veg",
  },

  {
    id: "meals-1",
    category: "Meals",
    name: "South Indian Meals",
    price: 169,
    description: "Rice, sambar, rasam, veg sides, curd, and pickle.",
    image:
      "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=1600&q=80",
    type: "veg",
  },
  {
    id: "meals-2",
    category: "Meals",
    name: "Fish Curry Meals",
    price: 199,
    description: "Steamed rice with coastal fish curry and sides.",
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1600&q=80",
    type: "nonveg",
  },
  {
    id: "meals-3",
    category: "Meals",
    name: "Chicken Curry Meals",
    price: 209,
    description: "Comforting chicken curry served with rice and sides.",
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1600&q=80",
    type: "nonveg",
  },

  {
    id: "fish-1",
    category: "Fish",
    name: "Fish Fry (Coastal Masala)",
    price: 249,
    description: "Crisp exterior, juicy inside, finished with a lemon bite.",
    image:
      "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=1600&q=80",
    type: "nonveg",
  },
  {
    id: "fish-2",
    category: "Fish",
    name: "Fish Curry (Mangalorean Style)",
    price: 219,
    description: "Tangy coastal curry with coconut and select spices.",
    image:
      "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=1600&q=80",
    type: "nonveg",
  },
  {
    id: "fish-3",
    category: "Fish",
    name: "Prawn Ghee Roast",
    price: 319,
    description: "Rich, spicy, and aromatic — a local favorite.",
    image:
      "https://images.unsplash.com/photo-1625943553852-781c6dd46faa?auto=format&fit=crop&w=1600&q=80",
    type: "nonveg",
  },

  {
    id: "fr-1",
    category: "Fried Rice",
    name: "Veg Fried Rice",
    price: 169,
    description: "Wok-tossed rice with vegetables and light soy seasoning.",
    image:
      "https://images.unsplash.com/photo-1606756790138-261d2b21cd75?auto=format&fit=crop&w=1600&q=80",
    type: "veg",
  },
  {
    id: "fr-2",
    category: "Fried Rice",
    name: "Egg Fried Rice",
    price: 179,
    description: "Classic fried rice with fluffy scrambled egg.",
    image:
      "https://images.unsplash.com/photo-1606756790138-261d2b21cd75?auto=format&fit=crop&w=1600&q=80",
    type: "nonveg",
  },
  {
    id: "fr-3",
    category: "Fried Rice",
    name: "Chicken Fried Rice",
    price: 199,
    description: "Wok-fried rice with chicken, spring onion, and aromatics.",
    image:
      "https://images.unsplash.com/photo-1604908554025-6a2b8b1b8453?auto=format&fit=crop&w=1600&q=80",
    type: "nonveg",
  },

  {
    id: "nood-1",
    category: "Noodles",
    name: "Veg Hakka Noodles",
    price: 169,
    description: "Smoky wok-tossed noodles with veggies.",
    image:
      "https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=1600&q=80",
    type: "veg",
  },
  {
    id: "nood-2",
    category: "Noodles",
    name: "Egg Noodles",
    price: 179,
    description: "Hakka-style noodles with egg and crunchy veg.",
    image:
      "https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=1600&q=80",
    type: "nonveg",
  },
  {
    id: "nood-3",
    category: "Noodles",
    name: "Chicken Noodles",
    price: 199,
    description: "Wok-tossed noodles with chicken and house sauce.",
    image:
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1600&q=80",
    type: "nonveg",
  },

  {
    id: "st-1",
    category: "Starters",
    name: "Gobi Manchurian",
    price: 179,
    description: "Crispy cauliflower in a tangy Indo-Chinese sauce.",
    image:
      "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=1600&q=80",
    type: "veg",
  },
  {
    id: "st-2",
    category: "Starters",
    name: "Chicken 65",
    price: 229,
    description: "Spicy, crisp chicken bites with curry leaf tempering.",
    image:
      "https://images.unsplash.com/photo-1642821373181-696a54913e93?auto=format&fit=crop&w=1600&q=80",
    type: "nonveg",
  },
  {
    id: "st-3",
    category: "Starters",
    name: "Paneer Tikka",
    price: 219,
    description: "Charred paneer cubes with capsicum and onion.",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1600&q=80",
    type: "veg",
  },

  {
    id: "kebab-1",
    category: "Kebabs",
    name: "Chicken Tikka Kebab",
    price: 259,
    description: "Juicy chicken tikka grilled with aromatic spices.",
    image:
      "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=1600&q=80",
    type: "nonveg",
  },
  {
    id: "kebab-2",
    category: "Kebabs",
    name: "Seekh Kebab",
    price: 279,
    description: "Minced kebab skewers with a smoky char.",
    image:
      "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=1600&q=80",
    type: "nonveg",
  },
  {
    id: "kebab-3",
    category: "Kebabs",
    name: "Veg Sheekh Kebab",
    price: 219,
    description: "Grilled veg seekh with mint and lemon.",
    image:
      "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=1600&q=80",
    type: "veg",
  },

  {
    id: "mc-1",
    category: "Main Course",
    name: "Paneer Butter Masala",
    price: 239,
    description: "Creamy tomato gravy with soft paneer cubes.",
    image:
      "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=1600&q=80",
    type: "veg",
  },
  {
    id: "mc-2",
    category: "Main Course",
    name: "Chicken Curry",
    price: 249,
    description: "Home-style chicken curry with coastal spice notes.",
    image:
      "https://images.unsplash.com/photo-1604908554025-6a2b8b1b8453?auto=format&fit=crop&w=1600&q=80",
    type: "nonveg",
  },
  {
    id: "mc-3",
    category: "Main Course",
    name: "Kadai Veg",
    price: 219,
    description: "Capsicum, onion, and veg in a roasted kadai masala.",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1600&q=80",
    type: "veg",
  },
];

