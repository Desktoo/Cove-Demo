export type MenuCategoryId =
  | "all"
  | "coffee"
  | "shakes"
  | "toasts-pasta"
  | "bowls-bites"
  | "desserts";

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
}

export interface MenuItem {
  id: string;
  name: string;
  note: string;
  price: number;
  category: Exclude<MenuCategoryId, "all">;
  image?: string;
  bestseller?: boolean;
  tag?: string;
  temp?: "Hot" | "Iced" | "Fresh";
}

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: "all", label: "All" },
  { id: "coffee", label: "Specialty Coffee" },
  { id: "shakes", label: "Shakes & Matcha" },
  { id: "toasts-pasta", label: "Toasts & Pasta" },
  { id: "bowls-bites", label: "Burgers & Bowls" },
  { id: "desserts", label: "Desserts" },
];

export const MENU_ITEMS: MenuItem[] = [
  // SPECIALTY COFFEE
  {
    id: "classic-18h-cold-brew",
    name: "Classic 18-Hour Cold Brew",
    note: "Small-batch, slow-brewed 18 hrs. Bottled smooth with zero shortcuts.",
    price: 210,
    category: "coffee",
    image: "/images/cove-cold-brew.jpg",
    bestseller: true,
    tag: "#1 Signature",
    temp: "Iced",
  },
  {
    id: "mango-orange-cold-brew",
    name: "Mango Orange Cold Brew",
    note: "18-hour house cold brew lifted with bright citrus & mango notes.",
    price: 230,
    category: "coffee",
    image: "/images/cove-avocado-toast.jpg",
    tag: "House Bottle",
    temp: "Iced",
  },
  {
    id: "artisan-cappuccino",
    name: "Brewed-With-Care Cappuccino",
    note: "Specialty espresso, velvety steamed microfoam, served with butter cookie.",
    price: 175,
    category: "coffee",
    image: "/images/cove-latte.jpg",
    bestseller: true,
    tag: "Most Loved",
    temp: "Hot",
  },
  {
    id: "citrus-espresso-tonic",
    name: "Citrus Mint Espresso Tonic",
    note: "Sparkling chilled tonic layered under bold espresso, lemon & fresh mint.",
    price: 220,
    category: "coffee",
    image: "/images/cove-citrus-laptop.jpg",
    tag: "Work Fuel",
    temp: "Iced",
  },
  {
    id: "pour-over-manual",
    name: "Specialty Pour-Over",
    note: "Hand-poured light/medium single-origin Indian roast carafe.",
    price: 190,
    category: "coffee",
    temp: "Hot",
  },

  // SHAKES & MATCHA
  {
    id: "biscoff-choco-shakes",
    name: "Biscoff & Dark Choco Thick Shakes",
    note: "Caramelized Lotus Biscoff crumb or rich KitKat fudge swirl in ribbed glass.",
    price: 250,
    category: "shakes",
    image: "/images/cove-shakes.jpg",
    bestseller: true,
    tag: "Crowd Fav",
    temp: "Iced",
  },
  {
    id: "iced-matcha-latte",
    name: "Honey Iced Matcha Latte",
    note: "Ceremonial-style earthy matcha whisked over chilled milk & golden honey.",
    price: 240,
    category: "shakes",
    image: "/images/cove-matcha.jpg",
    tag: "Calm Boost",
    temp: "Iced",
  },
  {
    id: "cocoa-cold-coffee",
    name: "The Cove Cocoa Cold Coffee",
    note: "Thick house blended cold coffee topped with rich cocoa dusting.",
    price: 195,
    category: "shakes",
    temp: "Iced",
  },

  // TOASTS & PASTA
  {
    id: "avocado-sourdough-toast",
    name: "Avocado Sourdough Toast",
    note: "Freshly sliced avocado fan, sesame, chili bits & lime on toasted sourdough.",
    price: 295,
    category: "toasts-pasta",
    image: "/images/cove-avocado-toast.jpg",
    bestseller: true,
    tag: "Most Ordered",
    temp: "Fresh",
  },
  {
    id: "creamy-pesto-penne",
    name: "Creamy Basil Pesto Penne",
    note: "Velvety herb pesto pasta topped with melted cheese, olives & garlic toast.",
    price: 310,
    category: "toasts-pasta",
    image: "/images/cove-pesto-pasta.jpg",
    bestseller: true,
    tag: "Top Pick",
    temp: "Fresh",
  },
  {
    id: "roasted-pepper-bruschetta",
    name: "Roasted Pepper & Whipped Toast",
    note: "Creamy whipped base loaded with charred bell peppers & pickled onions.",
    price: 255,
    category: "toasts-pasta",
    image: "/images/cove-bruschetta.jpg",
    temp: "Fresh",
  },

  // BURGERS & BOWLS
  {
    id: "rooftop-crunch-burger",
    name: "Cove Crunch Veg Burger & Fries",
    note: "Sesame brioche, crisp veg patty, fresh lettuce & golden salted fries.",
    price: 240,
    category: "bowls-bites",
    image: "/images/cove-rooftop-burger.jpg",
    bestseller: true,
    tag: "Rooftop Classic",
    temp: "Fresh",
  },
  {
    id: "protein-garden-bowl",
    name: "Paneer & Sprout Garden Bowl",
    note: "Fresh paneer cubes, sprouted moong, broccoli, bell peppers & zesty lime.",
    price: 260,
    category: "bowls-bites",
    image: "/images/cove-salad-bowl.jpg",
    tag: "Clean Eat",
    temp: "Fresh",
  },
  {
    id: "grilled-cafe-sandwich",
    name: "Herb Grilled Club Sandwich",
    note: "Crisp golden grill stuffed with spiced veggies & melted cheese.",
    price: 210,
    category: "bowls-bites",
    temp: "Fresh",
  },

  // DESSERTS
  {
    id: "house-tiramisu",
    name: "House Espresso Tiramisu",
    note: "Soft espresso-soaked layers folded in mascarpone whip & dark cocoa dust.",
    price: 245,
    category: "desserts",
    image: "/images/cove-tiramisu.jpg",
    tag: "Fresh Daily",
    temp: "Iced",
  },
  {
    id: "butter-croissant",
    name: "Flaky Butter Croissant",
    note: "Warm golden baked pastry — pairs best with a hot cappuccino.",
    price: 160,
    category: "desserts",
    temp: "Hot",
  },
];

export const BESTSELLERS = [
  MENU_ITEMS.find((i) => i.id === "classic-18h-cold-brew")!,
  MENU_ITEMS.find((i) => i.id === "avocado-sourdough-toast")!,
  MENU_ITEMS.find((i) => i.id === "creamy-pesto-penne")!,
  MENU_ITEMS.find((i) => i.id === "biscoff-choco-shakes")!,
];
