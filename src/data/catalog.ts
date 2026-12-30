import type { ImageProps } from "expo-image";

export type BreakfastGroup = "porridge-drinks" | "bread" | "eggs-sausages";

export type BreakfastProduct = {
  id: string;
  name: string;
  description: string;
  group: BreakfastGroup;
  image: ImageProps["source"];
  popular?: boolean;
  customizationType: "porridge" | "drink" | "bread" | "egg-combo" | "simple";
  price?: number;
  cupNote?: string;
};

export type SaladIngredient = {
  id: string;
  name: string;
  note: string;
  image: ImageProps["source"];
};

export const FOOD_IMAGES = {
  appLogo: require("../../assets/images/cici-icon.png"),
  appLogoTransparent: require("../../assets/images/cici-icon-transparent.png"),
  wordmark: require("../../assets/images/food/wordmark-transparent.png"),
  authHero: require("../../assets/images/food/breakfast.jpeg"),
  heroBreakfast: require("../../assets/images/food/hero-breakfast.jpg"),
  catSalad: require("../../assets/images/food/cat-salad.jpg"),
  tomBrown: require("../../assets/images/food/tom-brown.jpg"),
  wheat: require("../../assets/images/food/wheat-porridge.jpg"),
  oats: require("../../assets/images/food/oats.jpg"),
  tea: require("../../assets/images/food/tea.jpg"),
  breadEggs: require("../../assets/images/food/bread-eggs.jpg"),
  veg: require("../../assets/images/food/veg.jpeg"),
  carrots: require("../../assets/images/food/carrorts.jpeg"),
  bakedBeans: require("../../assets/images/food/baked beans.jpeg"),
  eggs: require("../../assets/images/food/eggs.jpeg"),
  beef: require("../../assets/images/food/beef.jpeg"),
} as const;

export const PRICING = {
  porridgeCup: 10,
  extraMilk: 4,
  eggSingle: 5,
  eggPair: 8,
  sausage: 4,
} as const;

export const VENDOR_PAYMENT = {
  momoNumber: "024 000 0000", // Update with vendor's real MoMo number
  momoName: "Cici's Hub",
  network: "MTN MoMo",
} as const;

export function calcEggPrice(count: number): number {
  if (count <= 0) return 0;
  return Math.floor(count / 2) * PRICING.eggPair + (count % 2) * PRICING.eggSingle;
}

export function calcSausagePrice(count: number): number {
  if (count <= 0) return 0;
  return count * PRICING.sausage;
}

export function calcPorridgePrice(milkOption: string): number {
  return PRICING.porridgeCup + (milkOption === "Extra milk" ? PRICING.extraMilk : 0);
}

export const BREAKFAST_ITEMS: BreakfastProduct[] = [
  // 1. Porridge & Hot Drinks
  {
    id: "tom-brown",
    name: "Tom Brown",
    description: "Warm roasted corn porridge, smooth and comforting.",
    group: "porridge-drinks",
    image: FOOD_IMAGES.tomBrown,
    popular: true,
    customizationType: "porridge",
    price: 10,
    cupNote: "Disposable cup with black lid",
  },
  {
    id: "oats",
    name: "Oats",
    description: "Creamy rolled oats prepared fresh every morning.",
    group: "porridge-drinks",
    image: FOOD_IMAGES.oats,
    popular: true,
    customizationType: "porridge",
    price: 10,
    cupNote: "Disposable cup with black lid",
  },
  {
    id: "wheat",
    name: "Wheat",
    description: "Slow-simmered wheat porridge with a silky finish.",
    group: "porridge-drinks",
    image: FOOD_IMAGES.wheat,
    popular: true,
    customizationType: "porridge",
    price: 10,
    cupNote: "Disposable cup with black lid",
  },
  {
    id: "rice-water",
    name: "Rice Water",
    description: "Light, soothing Ghanaian rice porridge served hot.",
    group: "porridge-drinks",
    image: FOOD_IMAGES.oats,
    customizationType: "porridge",
    price: 10,
    cupNote: "Disposable cup with black lid",
  },
  {
    id: "tea",
    name: "Tea",
    description: "Rich, hot breakfast cocoa tea brewed fresh.",
    group: "porridge-drinks",
    image: FOOD_IMAGES.tea,
    popular: true,
    customizationType: "drink",
    price: 10,
    cupNote: "Disposable cup with black lid",
  },
  {
    id: "lipton",
    name: "Lipton",
    description: "Warm classic black tea prepared to your taste.",
    group: "porridge-drinks",
    image: FOOD_IMAGES.tea,
    customizationType: "drink",
    price: 10,
    cupNote: "Disposable cup with black lid",
  },

  // 2. Bread
  {
    id: "bread-eggs",
    name: "Bread & Eggs",
    description: "Butter, sugar or tea bread (GH₵5, GH₵7, GH₵10) with eggs & sausage.",
    group: "bread",
    image: FOOD_IMAGES.breadEggs,
    popular: true,
    customizationType: "bread",
  },
  {
    id: "bread",
    name: "Bread Only",
    description: "Fresh butter, sugar or tea bread — GH₵5, GH₵7, or GH₵10.",
    group: "bread",
    image: FOOD_IMAGES.breadEggs,
    customizationType: "bread",
  },

  // 3. Eggs & Sausages
  {
    id: "egg-sausage-combo",
    name: "Eggs & Sausage",
    description: "1 egg GH₵5 · 2 eggs GH₵8 · Sausage GH₵4 each.",
    group: "eggs-sausages",
    image: FOOD_IMAGES.breadEggs,
    customizationType: "egg-combo",
  },
  {
    id: "fried-eggs",
    name: "Fried Eggs",
    description: "1 egg GH₵5 · 2 eggs GH₵8 (pair discount).",
    group: "eggs-sausages",
    image: FOOD_IMAGES.breadEggs,
    customizationType: "simple",
    price: 5,
  },
  {
    id: "sausages",
    name: "Sausages",
    description: "Savory browned breakfast sausages — GH₵4 each.",
    group: "eggs-sausages",
    image: FOOD_IMAGES.breadEggs,
    customizationType: "simple",
    price: 4,
  },
];

export const POPULAR_CHOICES = BREAKFAST_ITEMS.filter((item) => item.popular);

export const MILK_OPTIONS = ["With milk", "No milk", "Extra milk"] as const;
export const SUGAR_OPTIONS = [
  "More sugar",
  "Normal",
  "Less sugar",
  "No sugar",
] as const;

export const BREAD_TYPE_OPTIONS = [
  "Butter bread",
  "Sugar bread",
  "Tea bread",
] as const;

export const BREAD_PRICE_OPTIONS = [5, 7, 10] as const;

export const BREAD_PREP_OPTIONS = [
  "Inside bread & toasted",
  "Inside bread (not toasted)",
  "Packed separately",
] as const;

export const SALAD_BUDGET_PRESETS = [20, 25, 30, 40, 50] as const;
export const SALAD_MIN_BUDGET = 20;

export const SALAD_INGREDIENTS: SaladIngredient[] = [
  {
    id: "vegetables",
    name: "Fresh vegetables",
    note: "Crisp lettuce, cucumber, tomato & onion",
    image: FOOD_IMAGES.veg,
  },
  {
    id: "carrots",
    name: "Carrots",
    note: "Freshly grated sweet carrots",
    image: FOOD_IMAGES.carrots,
  },
  {
    id: "baked-beans",
    name: "Baked beans",
    note: "Rich tomato-sauced baked beans",
    image: FOOD_IMAGES.bakedBeans,
  },
  {
    id: "eggs",
    name: "Eggs",
    note: "Sliced boiled eggs",
    image: FOOD_IMAGES.eggs,
  },
  {
    id: "corned-beef",
    name: "Corned beef",
    note: "Savory shredded corned beef",
    image: FOOD_IMAGES.beef,
  },
];

export const CATEGORY_HIGHLIGHTS = {
  breakfast: [
    "Porridge",
    "Bread",
    "Eggs",
    "Sausages",
    "Tea",
  ],
  salad: [
    "Fresh vegetables",
    "Carrots",
    "Baked beans",
    "Eggs",
    "Corned beef",
  ],
} as const;
