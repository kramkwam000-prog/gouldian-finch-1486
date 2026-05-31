export type Product = {
  id: string;
  name: { en: string; ar: string };
  price: number;
  oldPrice?: number;
  image: string;
  category: string;
  badge?: { en: string; ar: string };
  color: string; // signature color token
};

export const products: Product[] = [
  {
    id: "p1",
    name: { en: "Bloom Maxi Dress", ar: "فستان بلوم ماكسي" },
    price: 1290,
    oldPrice: 1650,
    image: "/assets/products/women-1.jpg",
    category: "women",
    badge: { en: "Bestseller", ar: "الأكثر مبيعاً" },
    color: "var(--color-finch-magenta)",
  },
  {
    id: "p2",
    name: { en: "Fruit Punch Dress", ar: "فستان فروت بانش" },
    price: 1450,
    image: "/assets/products/women-2.jpg",
    category: "women",
    badge: { en: "New", ar: "جديد" },
    color: "var(--color-finch-coral)",
  },
  {
    id: "p3",
    name: { en: "Tropic Pink Blouse", ar: "بلوزة تروبيك بينك" },
    price: 690,
    oldPrice: 890,
    image: "/assets/products/women-3.jpg",
    category: "women",
    color: "var(--color-finch-red)",
  },
  {
    id: "p4",
    name: { en: "Sunshine Blouse", ar: "بلوزة صن شاين" },
    price: 720,
    image: "/assets/products/women-4.jpg",
    category: "women",
    badge: { en: "New", ar: "جديد" },
    color: "var(--color-finch-yellow)",
  },
  {
    id: "p5",
    name: { en: "Colorblock Set", ar: "طقم كولور بلوك" },
    price: 1180,
    image: "/assets/products/set-1.jpg",
    category: "women",
    badge: { en: "Set", ar: "طقم" },
    color: "var(--color-finch-teal)",
  },
  {
    id: "p6",
    name: { en: "Sunset Short Set", ar: "طقم صن سيت" },
    price: 980,
    oldPrice: 1290,
    image: "/assets/products/set-2.jpg",
    category: "women",
    color: "var(--color-finch-blue)",
  },
  {
    id: "p7",
    name: { en: "Cuban Print Shirt", ar: "قميص كوبان برينت" },
    price: 850,
    image: "/assets/products/men-1.jpg",
    category: "men",
    badge: { en: "New", ar: "جديد" },
    color: "var(--color-finch-blue)",
  },
  {
    id: "p8",
    name: { en: "Crepe Art Shirt", ar: "قميص كريب آرت" },
    price: 990,
    image: "/assets/products/men-2.jpg",
    category: "men",
    color: "var(--color-finch-violet)",
  },
  {
    id: "p9",
    name: { en: "Watercolor Puffer", ar: "جاكيت ووتر كلر" },
    price: 1150,
    image: "/assets/products/girls-1.jpg",
    category: "girls",
    badge: { en: "Kids", ar: "أطفال" },
    color: "var(--color-finch-teal)",
  },
  {
    id: "p10",
    name: { en: "Rainbow Hoodie", ar: "هودي رينبو" },
    price: 640,
    oldPrice: 820,
    image: "/assets/products/girls-2.jpg",
    category: "girls",
    color: "var(--color-finch-lime)",
  },
  {
    id: "p11",
    name: { en: "Color Block Kaftan", ar: "قفطان كولور بلوك" },
    price: 890,
    image: "/assets/products/beach-1.jpg",
    category: "beach",
    badge: { en: "Beach", ar: "بحر" },
    color: "var(--color-finch-teal)",
  },
  {
    id: "p12",
    name: { en: "Rainbow Beach Robe", ar: "روب بحر رينبو" },
    price: 760,
    image: "/assets/products/beach-2.jpg",
    category: "beach",
    color: "var(--color-finch-coral)",
  },
];

export type SubGroup = {
  key: string;
  label: { en: string; ar: string };
  items: { key: string; label: { en: string; ar: string } }[];
};

export type Category = {
  key: string;
  label: { en: string; ar: string };
  desc: { en: string; ar: string };
  image: string;
  color: string;
  color2: string; // secondary token for 2-color blends
  groups: SubGroup[];
};

export const categories: Category[] = [
  {
    key: "women",
    label: { en: "Women", ar: "نساء" },
    desc: { en: "Summer & Winter", ar: "صيف وشتاء" },
    image: "/assets/products/women-1.jpg",
    color: "var(--color-finch-magenta)",
    color2: "var(--color-finch-coral)",
    groups: [
      {
        key: "summer",
        label: { en: "Summer Collection", ar: "تشكيلة الصيف" },
        items: [
          { key: "sets", label: { en: "Sets", ar: "أطقم" } },
          { key: "shirts", label: { en: "Shirts", ar: "قمصان" } },
          { key: "skirts", label: { en: "Skirts", ar: "تنانير" } },
          { key: "tshirts", label: { en: "T-shirts", ar: "تيشيرتات" } },
          { key: "tops", label: { en: "Tops", ar: "توبات" } },
          { key: "vests", label: { en: "Vests", ar: "صداري" } },
          { key: "blouses", label: { en: "Blouses", ar: "بلوزات" } },
          { key: "cardigans", label: { en: "Cardigans", ar: "كارديجان" } },
          { key: "dresses", label: { en: "Dresses", ar: "فساتين" } },
        ],
      },
      {
        key: "winter",
        label: { en: "Winter Collection", ar: "تشكيلة الشتاء" },
        items: [
          { key: "coats", label: { en: "Coats", ar: "معاطف" } },
          { key: "hoodies", label: { en: "Hoodies", ar: "هوديز" } },
          { key: "jackets", label: { en: "Jackets", ar: "جاكيتات" } },
          { key: "vests", label: { en: "Vests", ar: "صداري" } },
        ],
      },
    ],
  },
  {
    key: "girls",
    label: { en: "Girls", ar: "بنات" },
    desc: { en: "Playful & bright", ar: "مرح ومشرق" },
    image: "/assets/products/girls-1.jpg",
    color: "var(--color-finch-coral)",
    color2: "var(--color-finch-yellow)",
    groups: [
      {
        key: "all",
        label: { en: "Girls", ar: "بنات" },
        items: [
          { key: "jackets", label: { en: "Jackets", ar: "جاكيتات" } },
          { key: "jumpsuits", label: { en: "Jumpsuits", ar: "أوفرول" } },
          { key: "sets", label: { en: "Sets", ar: "أطقم" } },
          { key: "vests", label: { en: "Vests", ar: "صداري" } },
          { key: "hoodies", label: { en: "Hoodies", ar: "هوديز" } },
        ],
      },
    ],
  },
  {
    key: "men",
    label: { en: "Men", ar: "رجال" },
    desc: { en: "Bold prints", ar: "طبعات جريئة" },
    image: "/assets/products/men-1.jpg",
    color: "var(--color-finch-blue)",
    color2: "var(--color-finch-violet)",
    groups: [
      {
        key: "all",
        label: { en: "Men", ar: "رجال" },
        items: [
          { key: "tshirts", label: { en: "T-Shirts", ar: "تيشيرتات" } },
          { key: "jackets", label: { en: "Jackets", ar: "جاكيتات" } },
          { key: "hoodies", label: { en: "Hoodies", ar: "هوديز" } },
        ],
      },
    ],
  },
  {
    key: "beach",
    label: { en: "Beach Wear", ar: "ملابس البحر" },
    desc: { en: "Sun & sea ready", ar: "جاهز للشمس والبحر" },
    image: "/assets/products/beach-1.jpg",
    color: "var(--color-finch-teal)",
    color2: "var(--color-finch-blue)",
    groups: [
      {
        key: "all",
        label: { en: "Beach Wear", ar: "ملابس البحر" },
        items: [
          { key: "women", label: { en: "Women", ar: "نساء" } },
          { key: "kids", label: { en: "Kids", ar: "أطفال" } },
          { key: "men", label: { en: "Men", ar: "رجال" } },
          { key: "matching", label: { en: "Matching Sets", ar: "أطقم متناسقة" } },
        ],
      },
    ],
  },
];

export const testimonials = [
  {
    id: "t1",
    name: "Nour A.",
    city: { en: "Cairo", ar: "القاهرة" },
    rating: 5,
    text: {
      en: "The colors are even brighter in person. Fabric feels premium and the fit is perfect. Obsessed!",
      ar: "الألوان أزهى على الطبيعة. الخامة فخمة والمقاس مظبوط. مبسوطة جداً!",
    },
    color: "#FF3B6B",
  },
  {
    id: "t2",
    name: "Mariam K.",
    city: { en: "Alexandria", ar: "الإسكندرية" },
    rating: 5,
    text: {
      en: "Ordered matching sets for me and my daughter. The quality blew me away and delivery was fast.",
      ar: "طلبت أطقم متناسقة ليا ولبنتي. الجودة بهرتني والتوصيل كان سريع.",
    },
    color: "#19C5C5",
  },
  {
    id: "t3",
    name: "Salma H.",
    city: { en: "Giza", ar: "الجيزة" },
    rating: 5,
    text: {
      en: "Finally a brand that gets color right. Got so many compliments wearing the Bloom dress.",
      ar: "أخيراً براند بيفهم في الألوان. أخدت إعجاب كتير وأنا لابسة فستان بلوم.",
    },
    color: "#8B5CF6",
  },
];

export const instagramFeed = [
  "/assets/products/women-1.jpg",
  "/assets/products/set-1.jpg",
  "/assets/products/beach-1.jpg",
  "/assets/products/girls-1.jpg",
  "/assets/products/women-3.jpg",
  "/assets/products/men-1.jpg",
];

export const wheelPrizes = [
  { label: { en: "10% OFF", ar: "خصم 10%" }, color: "#FF3B6B", coupon: "FINCH10" },
  { label: { en: "Free Ship", ar: "شحن مجاني" }, color: "#FFC53D", coupon: "FREESHIP" },
  { label: { en: "15% OFF", ar: "خصم 15%" }, color: "#5FD068", coupon: "FINCH15" },
  { label: { en: "Try Again", ar: "حظ أوفر" }, color: "#19C5C5", coupon: null },
  { label: { en: "20% OFF", ar: "خصم 20%" }, color: "#3B6BFF", coupon: "FINCH20" },
  { label: { en: "5% OFF", ar: "خصم 5%" }, color: "#8B5CF6", coupon: "FINCH5" },
  { label: { en: "25% OFF", ar: "خصم 25%" }, color: "#C13BCB", coupon: "FINCH25" },
  { label: { en: "Try Again", ar: "حظ أوفر" }, color: "#FF6A4D", coupon: null },
];
