import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Lang = "en" | "ar";

type Dict = Record<string, { en: string; ar: string }>;

// Central dictionary. Keep keys flat & descriptive.
export const dict: Dict = {
  "nav.new": { en: "New In", ar: "وصل حديثاً" },
  "nav.women": { en: "Women", ar: "نساء" },
  "nav.girls": { en: "Girls", ar: "بنات" },
  "nav.men": { en: "Men", ar: "رجال" },
  "nav.beach": { en: "Beach Wear", ar: "ملابس البحر" },
  "nav.offers": { en: "Offers", ar: "العروض" },
  "nav.search": { en: "Search for dresses, tops, sets...", ar: "ابحث عن فساتين، بلوزات، أطقم..." },
  "nav.account": { en: "Account", ar: "حسابي" },
  "nav.wishlist": { en: "Wishlist", ar: "المفضلة" },
  "nav.cart": { en: "Cart", ar: "السلة" },

  "marquee.shipping": { en: "Free shipping on orders over 1500 EGP", ar: "شحن مجاني للطلبات فوق 1500 جنيه" },
  "marquee.spin": { en: "Spin the wheel & win exclusive discounts", ar: "أدر العجلة واربح خصومات حصرية" },
  "marquee.new": { en: "New Summer Collection just dropped", ar: "تشكيلة الصيف الجديدة وصلت" },

  "hero.kicker": { en: "Women · Girls · Men · Beach", ar: "نساء · بنات · رجال · بحر" },
  "hero.title1": { en: "Dress your", ar: "البسي" },
  "hero.title2": { en: "MOOD", ar: "مزاجك" },
  "hero.title3": { en: "Live in color", ar: "وعيشي بالألوان" },
  "hero.sub": { en: "Playful prints, happy vibes and styles that speak you.", ar: "طبعات مرحة، أجواء سعيدة، وستايل يعبّر عنك." },
  "hero.cta1": { en: "Shop Now", ar: "تسوّقي الآن" },
  "hero.cta2": { en: "Explore Collection", ar: "اكتشفي التشكيلة" },
  "hero.badge": { en: "New Collection", ar: "تشكيلة جديدة" },

  "cat.title": { en: "Shop by Category", ar: "تسوّق حسب القسم" },
  "cat.sub": { en: "Find your vibe", ar: "اعثري على ستايلك" },

  "wheel.tag": { en: "Spin & Win", ar: "أدر واربح" },
  "wheel.title": { en: "Try your luck", ar: "جرّب حظك" },
  "wheel.sub": { en: "Sign up, spin the wheel and unlock an exclusive discount on your next order.", ar: "سجّل، أدر العجلة، واحصل على خصم حصري على طلبك القادم." },
  "wheel.btn": { en: "Spin Now", ar: "أدر الآن" },
  "wheel.note": { en: "Login required · Min. order applies", ar: "يتطلب تسجيل دخول · حد أدنى للطلب" },
  "wheel.won": { en: "You won", ar: "لقد ربحت" },
  "wheel.signup": { en: "Sign up to claim", ar: "سجّل لتحصل عليه" },
  "wheel.again": { en: "Spin again", ar: "أدر مرة أخرى" },

  "perks.fast": { en: "Fast Delivery", ar: "توصيل سريع" },
  "perks.fastSub": { en: "Get your order quickly", ar: "استلم طلبك بسرعة" },
  "perks.secure": { en: "Secure Payment", ar: "دفع آمن" },
  "perks.secureSub": { en: "100% secure checkout", ar: "دفع آمن 100%" },
  "perks.quality": { en: "Premium Quality", ar: "جودة عالية" },
  "perks.qualitySub": { en: "Quality you can trust", ar: "جودة تثق بها" },
  "perks.support": { en: "24/7 Support", ar: "دعم 24/7" },
  "perks.supportSub": { en: "We're here to help", ar: "نحن هنا لمساعدتك" },

  "new.title": { en: "New Arrivals", ar: "أحدث المنتجات" },
  "new.all": { en: "View all", ar: "عرض الكل" },
  "new.add": { en: "Add to cart", ar: "أضف للسلة" },

  "offers.tag": { en: "Limited Time", ar: "لفترة محدودة" },
  "offers.title": { en: "Up to 50% Off", ar: "خصم حتى 50%" },
  "offers.sub": { en: "On selected styles across all collections.", ar: "على تشكيلات مختارة من كل المجموعات." },
  "offers.btn": { en: "Shop Sale", ar: "تسوّق العروض" },

  "club.title": { en: "Join the Club", ar: "انضم للنادي" },
  "club.sub": { en: "Be first to know about new drops, offers & once-in-a-while deals.", ar: "كن أول من يعرف عن الجديد والعروض والصفقات الخاصة." },
  "club.ph": { en: "Enter your email", ar: "أدخل بريدك الإلكتروني" },
  "club.btn": { en: "Subscribe", ar: "اشترك" },

  "footer.tagline": { en: "Colorful. Playful. You. Made for women who live in full color.", ar: "ملون. مرح. أنتِ. لكل امرأة تعيش بكامل الألوان." },
  "footer.shop": { en: "Shop", ar: "تسوّق" },
  "footer.care": { en: "Customer Service", ar: "خدمة العملاء" },
  "footer.account": { en: "My Account", ar: "حسابي" },
  "footer.connect": { en: "Stay in Touch", ar: "ابقَ على تواصل" },
  "footer.rights": { en: "All rights reserved.", ar: "جميع الحقوق محفوظة." },

  "common.shopNow": { en: "Shop Now", ar: "تسوّق الآن" },
  "common.discover": { en: "Discover", ar: "اكتشف" },
  "common.from": { en: "From", ar: "يبدأ من" },

  // 3-up promo cards
  "promo.spin.tag": { en: "Spin & Win", ar: "أدر واربح" },
  "promo.spin.title": { en: "Spin to win up to 25% OFF", ar: "أدر واربح حتى 25% خصم" },
  "promo.spin.btn": { en: "Try your luck", ar: "جرّب حظك" },
  "promo.offer.tag": { en: "Hot Deals", ar: "عروض ساخنة" },
  "promo.offer.title": { en: "Mid-Season Sale is live", ar: "تخفيضات منتصف الموسم" },
  "promo.offer.btn": { en: "Shop offers", ar: "تسوّق العروض" },
  "promo.ship.tag": { en: "Free Shipping", ar: "شحن مجاني" },
  "promo.ship.title": { en: "On all orders over 1500 EGP", ar: "على كل الطلبات فوق 1500 ج" },
  "promo.ship.btn": { en: "Start shopping", ar: "ابدأ التسوّق" },

  // perks ribbon
  "ribbon.title": { en: "Why shop with us", ar: "ليه تتسوّق معانا" },

  // matchy
  "matchy.tag": { en: "Matchy Matchy", ar: "إطلالة متناسقة" },
  "matchy.title": { en: "Match with your mini", ar: "تناسقي مع طفلتك" },
  "matchy.sub": { en: "Mommy & me sets, sibling looks and family color stories — coordinate the whole crew.", ar: "أطقم الأم وطفلتها وإطلالات الإخوة وألوان العائلة — نسّقي العيلة كلها." },
  "matchy.btn": { en: "Shop matching sets", ar: "تسوّق الأطقم المتناسقة" },

  // customer love
  "love.tag": { en: "Customer Love", ar: "آراء عملائنا" },
  "love.title": { en: "Loved by thousands", ar: "محبوب من الآلاف" },

  // instagram
  "ig.tag": { en: "@gouldianfinch", ar: "@gouldianfinch" },
  "ig.title": { en: "Tag us to get featured", ar: "اعملنا تاج علشان نعرضك" },
  "ig.btn": { en: "Follow on Instagram", ar: "تابعنا على إنستجرام" },

  // wheel extras
  "wheel.use": { en: "Use this code at checkout", ar: "استخدم هذا الكود عند الدفع" },
  "wheel.tryAgain": { en: "Better luck next time!", ar: "حظ أوفر المرة الجاية!" },
  "nav.spin": { en: "Spin & Win", ar: "أدر واربح" },

  // currency
  "cur": { en: "EGP", ar: "ج.م" },

  // generic
  "g.loading": { en: "Loading...", ar: "جاري التحميل..." },
  "g.empty": { en: "Nothing here yet", ar: "لا يوجد شيء هنا بعد" },
  "g.back": { en: "Back", ar: "رجوع" },
  "g.home": { en: "Home", ar: "الرئيسية" },
  "g.continue": { en: "Continue shopping", ar: "أكمل التسوّق" },
  "g.required": { en: "Required", ar: "مطلوب" },

  // product page
  "pd.size": { en: "Size", ar: "المقاس" },
  "pd.color": { en: "Color", ar: "اللون" },
  "pd.qty": { en: "Quantity", ar: "الكمية" },
  "pd.add": { en: "Add to Cart", ar: "أضف للسلة" },
  "pd.buy": { en: "Buy Now", ar: "اشترِ الآن" },
  "pd.added": { en: "Added to cart", ar: "أُضيف للسلة" },
  "pd.pickSize": { en: "Please pick a size", ar: "اختر المقاس من فضلك" },
  "pd.desc": { en: "Description", ar: "الوصف" },
  "pd.related": { en: "You may also like", ar: "قد يعجبك أيضاً" },
  "pd.save": { en: "Save", ar: "وفّر" },
  "pd.inStock": { en: "In stock", ar: "متوفر" },
  "pd.share": { en: "Share", ar: "مشاركة" },

  // category
  "cat.all": { en: "All Products", ar: "كل المنتجات" },
  "cat.count": { en: "products", ar: "منتج" },
  "cat.sortBy": { en: "Sort by", ar: "ترتيب حسب" },
  "cat.sort.new": { en: "Newest", ar: "الأحدث" },
  "cat.sort.priceLow": { en: "Price: Low to High", ar: "السعر: من الأقل" },
  "cat.sort.priceHigh": { en: "Price: High to Low", ar: "السعر: من الأعلى" },

  // cart
  "cart.title": { en: "Shopping Cart", ar: "سلة التسوّق" },
  "cart.empty": { en: "Your cart is empty", ar: "سلتك فارغة" },
  "cart.emptySub": { en: "Add some color to your day", ar: "أضف بعض الألوان ليومك" },
  "cart.subtotal": { en: "Subtotal", ar: "المجموع الفرعي" },
  "cart.shipping": { en: "Shipping", ar: "الشحن" },
  "cart.discount": { en: "Discount", ar: "الخصم" },
  "cart.free": { en: "Free", ar: "مجاني" },
  "cart.total": { en: "Total", ar: "الإجمالي" },
  "cart.checkout": { en: "Proceed to Checkout", ar: "إتمام الطلب" },
  "cart.remove": { en: "Remove", ar: "إزالة" },
  "cart.coupon": { en: "Coupon code", ar: "كود الخصم" },
  "cart.apply": { en: "Apply", ar: "تطبيق" },
  "cart.applied": { en: "Coupon applied", ar: "تم تطبيق الكود" },
  "cart.invalid": { en: "Invalid coupon", ar: "كود غير صحيح" },

  // checkout
  "co.title": { en: "Checkout", ar: "إتمام الطلب" },
  "co.contact": { en: "Contact details", ar: "بيانات التواصل" },
  "co.name": { en: "Full name", ar: "الاسم بالكامل" },
  "co.phone": { en: "Phone number", ar: "رقم الهاتف" },
  "co.email": { en: "Email (optional)", ar: "البريد الإلكتروني (اختياري)" },
  "co.shipTo": { en: "Shipping address", ar: "عنوان الشحن" },
  "co.gov": { en: "Governorate", ar: "المحافظة" },
  "co.city": { en: "City / Area", ar: "المدينة / المنطقة" },
  "co.address": { en: "Street address", ar: "العنوان بالتفصيل" },
  "co.notes": { en: "Order notes (optional)", ar: "ملاحظات الطلب (اختياري)" },
  "co.payment": { en: "Payment method", ar: "طريقة الدفع" },
  "co.cod": { en: "Cash on Delivery", ar: "الدفع عند الاستلام" },
  "co.codSub": { en: "Pay when your order arrives", ar: "ادفع عند وصول طلبك" },
  "co.place": { en: "Place Order", ar: "تأكيد الطلب" },
  "co.summary": { en: "Order summary", ar: "ملخص الطلب" },
  "co.success": { en: "Order placed!", ar: "تم تأكيد الطلب!" },
  "co.successSub": { en: "Thank you. We'll call you shortly to confirm.", ar: "شكراً لك. سنتصل بك قريباً للتأكيد." },
  "co.orderNo": { en: "Order number", ar: "رقم الطلب" },

  // auth
  "au.login": { en: "Log in", ar: "تسجيل الدخول" },
  "au.register": { en: "Create account", ar: "إنشاء حساب" },
  "au.email": { en: "Email", ar: "البريد الإلكتروني" },
  "au.password": { en: "Password", ar: "كلمة المرور" },
  "au.name": { en: "Full name", ar: "الاسم بالكامل" },
  "au.phone": { en: "Phone number", ar: "رقم الهاتف" },
  "au.phoneReq": { en: "Phone number is required", ar: "رقم الهاتف مطلوب" },
  "au.fromWheel": { en: "Sign up to claim your wheel prize 🎉", ar: "سجّل لتحصل على جائزة العجلة 🎉" },
  "au.haveAccount": { en: "Already have an account?", ar: "لديك حساب بالفعل؟" },
  "au.noAccount": { en: "Don't have an account?", ar: "ليس لديك حساب؟" },
  "au.loginCta": { en: "Log in", ar: "سجّل الدخول" },
  "au.google": { en: "Continue with Google", ar: "المتابعة عبر جوجل" },
  "au.or": { en: "or", ar: "أو" },
  "social.unavailable": { en: "Social login isn't set up yet. Please sign up with email.", ar: "تسجيل الدخول عبر السوشيال غير مفعّل بعد. سجّل بالبريد الإلكتروني." },
  "social.failed": { en: "Social login failed. Please try again.", ar: "فشل تسجيل الدخول عبر السوشيال. حاول مرة أخرى." },
  "social.ok": { en: "Signed in! Welcome 🎉", ar: "تم تسجيل الدخول! أهلاً بك 🎉" },
  "wheel.gateTitle": { en: "You won! 🎉", ar: "لقد ربحت! 🎉" },
  "wheel.gateSub": { en: "Create a free account to save your coupon and use it at checkout.", ar: "أنشئ حساباً مجانياً لحفظ الكوبون واستخدامه عند الدفع." },
  "wheel.gateCta": { en: "Create account & claim", ar: "سجّل حساب واحصل عليه" },
  "wheel.phoneNote": { en: "Phone number required to receive your offers via WhatsApp.", ar: "رقم الهاتف مطلوب لاستلام عروضك عبر واتساب." },
  "wheel.gateHave": { en: "Already have an account? Log in", ar: "لديك حساب؟ سجّل الدخول" },
  "wheel.claimed": { en: "Coupon saved to your account!", ar: "تم حفظ الكوبون في حسابك!" },
  "au.registerCta": { en: "Sign up", ar: "سجّل الآن" },
  "au.welcome": { en: "Welcome back", ar: "أهلاً بعودتك" },
  "au.welcomeSub": { en: "Log in to your colorful world", ar: "ادخل إلى عالمك الملوّن" },
  "au.joinSub": { en: "Join the Gouldian Finch family", ar: "انضم لعائلة جولديان فينش" },

  // account
  "ac.title": { en: "My Account", ar: "حسابي" },
  "ac.hi": { en: "Hi", ar: "أهلاً" },
  "ac.orders": { en: "My Orders", ar: "طلباتي" },
  "ac.noOrders": { en: "No orders yet", ar: "لا توجد طلبات بعد" },
  "ac.logout": { en: "Log out", ar: "تسجيل الخروج" },
  "ac.status.pending": { en: "Pending", ar: "قيد المعالجة" },
  "ac.status.shipped": { en: "Shipped", ar: "تم الشحن" },
  "ac.status.delivered": { en: "Delivered", ar: "تم التوصيل" },

  // wishlist
  "wl.title": { en: "My Wishlist", ar: "المفضلة" },
  "wl.empty": { en: "Your wishlist is empty", ar: "قائمة مفضلتك فارغة" },
  "wl.emptySub": { en: "Tap the heart on any product to save it here", ar: "اضغط القلب على أي منتج لحفظه هنا" },

  // contact
  "ct.title": { en: "Get in Touch", ar: "تواصل معنا" },
  "ct.sub": { en: "Questions, orders, or just to say hi — we'd love to hear from you.", ar: "أسئلة، طلبات، أو مجرد سلام — يسعدنا تواصلك." },
  "ct.name": { en: "Your name", ar: "اسمك" },
  "ct.email": { en: "Your email", ar: "بريدك الإلكتروني" },
  "ct.msg": { en: "Your message", ar: "رسالتك" },
  "ct.send": { en: "Send message", ar: "إرسال الرسالة" },
  "ct.sent": { en: "Message sent! We'll reply soon.", ar: "تم الإرسال! سنرد قريباً." },
  "ct.whatsapp": { en: "Chat on WhatsApp", ar: "تواصل واتساب" },
  "ct.callUs": { en: "Call us", ar: "اتصل بنا" },
  "ct.emailUs": { en: "Email us", ar: "راسلنا" },
  "ct.visit": { en: "Visit us", ar: "زورنا" },

  // offers page
  "op.title": { en: "Big Color Sale", ar: "تخفيضات الألوان الكبرى" },
  "op.sub": { en: "Up to 50% off — for a limited time only", ar: "خصم حتى 50% — لفترة محدودة فقط" },
  "op.ends": { en: "Sale ends in", ar: "ينتهي العرض خلال" },
  "op.days": { en: "Days", ar: "يوم" },
  "op.hours": { en: "Hours", ar: "ساعة" },
  "op.mins": { en: "Mins", ar: "دقيقة" },
  "op.secs": { en: "Secs", ar: "ثانية" },
  "op.shopAll": { en: "Shop all deals", ar: "تسوّق كل العروض" },
  "op.heroKicker": { en: "Deal of the day", ar: "صفقة اليوم" },
  "op.save": { en: "You save", ar: "وفّرت" },
  "op.grab": { en: "Grab the deal", ar: "اطلب العرض الآن" },
  "op.off": { en: "OFF", ar: "خصم" },
  "op.limited": { en: "Limited stock", ar: "كمية محدودة" },
  "op.moreDeals": { en: "More deals you'll love", ar: "عروض تانية هتعجبك" },
  "op.moreSub": { en: "Hand-picked discounts from every collection", ar: "خصومات مختارة من كل المجموعات" },
  "op.why1": { en: "Free shipping over 1500 EGP", ar: "شحن مجاني فوق 1500 ج.م" },
  "op.why2": { en: "Easy returns within 14 days", ar: "إرجاع سهل خلال 14 يوم" },
  "op.why3": { en: "Authentic premium fabrics", ar: "خامات أصلية فاخرة" },
  "op.spin": { en: "Spin to win an extra discount", ar: "أدر العجلة واربح خصم إضافي" },
};

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
  t: (key: string) => string;
  dir: "ltr" | "rtl";
};

const LangContext = createContext<Ctx | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === "undefined") return "en";
    return (localStorage.getItem("gf-lang") as Lang) || "en";
  });

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("gf-lang", l);
  };

  useEffect(() => {
    const dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (key: string) => dict[key]?.[lang] ?? key;
  const toggle = () => setLang(lang === "en" ? "ar" : "en");

  return (
    <LangContext.Provider
      value={{ lang, setLang, toggle, t, dir: lang === "ar" ? "rtl" : "ltr" }}
    >
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
}
