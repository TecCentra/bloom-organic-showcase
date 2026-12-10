import { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Leaf, Shield, Heart, Sparkles, ArrowRight, ArrowLeft, Instagram } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import CategoryCard from "@/components/CategoryCard";
import heroImage from "@/assets/orghero.png";
import heroImagemobile from "@/assets/orgheromb.png";
import allProducts from "@/assets/vcvc.jpg";
import allProductsMobile from "@/assets/vcvc.jpg";
import mens from "@/assets/mens.jpeg";
import natural from "@/assets/natural.jpeg";
import HomeBlogSection from "@/components/BlogHome";
import nutritional from "@/assets/nutritional.jpeg";
import organicherbs from "@/assets/trdfx.jpeg";
import weight from "@/assets/weight.jpeg";
import Herbaloil from "@/assets/herbal oil.jpeg";
import Yoni from "@/assets/yoni.jpeg";
import slider2web from "@/assets/web2slider.png";
import slider2mob from "@/assets/mob2slider.png";
import Honey from "@/assets/Honey.jpeg";
import { buildApiUrl, API_CONFIG } from "@/lib/config";
import { fetchProducts, isCatalogProductVisible, type Product } from "@/lib/productsCache";
import InstagramFeed from "@/components/InstagramFeed";

// ── Types ─────────────────────────────────────────────────────────────────────

interface HeroSlide {
  desktop: string;
  mobile: string;
  alt: string;
  label: string;
  to: string;
  badge: string;
  title: string;
  subtitle: string;
  oldPrice?: string;
  newPrice?: string;
}

// ── Constants ─────────────────────────────────────────────────────────────────

const BEST_SELLER_CATEGORY_ID = "d31bcff6-34c8-48d9-a6c4-621d3867436d";

const ORGANIC_HERBS_CATEGORY_ID = "c424a6ed-d2bf-496c-bac9-e1b7ec189233";

// Auto-moving "all products" slider: speed in pixels per second
const MARQUEE_SPEED = 45;

// TODO: change if your product detail page uses a different route
const getProductPath = (id: string | number) => `/product/${id}`;

// Exclusive Offers tab shows the gummies on sale (gummies category)
const EXCLUSIVE_OFFERS_CATEGORY_ID = "7c095542-a466-4305-a9b0-eec89d30dd65";

const categoryMap: Record<string, string> = {
  "fc0ef0fa-db5d-4a32-b051-c90d0cabf525": "Nutritional Supplements",
  "7c095542-a466-4305-a9b0-eec89d30dd65": "Gummies",
  "261b45ec-a4c0-4e44-92b9-9ad4c2ca1515": "Natural Skin Care",
  "6ec176fc-cac4-40ee-b1d1-249e396632a8": "Mens Boosters & Fertility Support",
  "f9d5401f-a4f8-46f0-a0f0-2f409287d44a": "Yoni & Female Fertility Care",
  "fa289cf9-629d-43fd-ad24-16dc5d5dc363": "Weight Management Products",
  "400c5c7c-13dc-4fa8-88ca-96f71f45d2e5": "Herbal Medicated Oils",
  "c424a6ed-d2bf-496c-bac9-e1b7ec189233": "Organic Herbs",
  "360c510f-8b36-43c0-89bf-81c96a0ea885": "Pure Honey & Honey Products",
  [BEST_SELLER_CATEGORY_ID]: "Best Seller",
};

// Tabs shown above the product grid
const PRODUCT_TABS = [
  { id: "best-sellers", label: "Best Sellers", categoryId: BEST_SELLER_CATEGORY_ID },
  { id: "exclusive-offers", label: "Exclusive Offers", categoryId: EXCLUSIVE_OFFERS_CATEGORY_ID },
] as const;

type ProductTabId = (typeof PRODUCT_TABS)[number]["id"];

// Hero slides — each pairs a desktop/mobile image with its own text, CTA label + link.
const heroSlides: HeroSlide[] = [
  {
    desktop: heroImage,
    mobile: heroImagemobile,
    alt: "Organic Bloom natural wellness products",
    label: "SHOP NOW",
    to: "/products",
    badge: "Organic Bloom · Kenya",
    title: "Nurture Life Naturally",
    subtitle:
      "Discover premium organic products that bring the pure essence of nature to your daily life. Handpicked, packaged with care, and delivered to your door.",
  },
  {
    desktop: slider2web,
    mobile: slider2mob,
    alt: "Organic Bloom natural wellness products",
    label: "SHOP NOW",
    to: "/products",
    badge: "Organic Bloom · Kenya",
    title: "Nurture Life Naturally",
    subtitle:
      "Discover premium organic products that bring the pure essence of nature to your daily life. Handpicked, packaged with care, and delivered to your door.",
  },
];

// ── Helpers ───────────────────────────────────────────────────────────────────

const getPlaceholderImage = (name: string) => {
  const encodedName = encodeURIComponent(name.replace(/\s+/g, "-").toLowerCase());
  return `https://via.placeholder.com/300x300/4F46E5/white?text=${encodedName}`;
};

// Forces every product image on the landing page into the 1122 x 1402 portrait
// ratio, whatever fixed heights ProductCard sets internally, so nothing is cropped.
const PRODUCT_IMAGE_FIX = [
  // the frame that wraps the <img>
  "[&_div:has(>img)]:!relative",
  "[&_div:has(>img)]:!h-auto",
  "[&_div:has(>img)]:!max-h-none",
  "[&_div:has(>img)]:!w-full",
  "[&_div:has(>img)]:!aspect-[1122/1402]",
  "[&_div:has(>img)]:!overflow-hidden",
  "[&_a:has(>img)]:!block",
  "[&_a:has(>img)]:!aspect-[1122/1402]",
  // the image itself
  "[&_img]:!h-full",
  "[&_img]:!w-full",
  "[&_img]:!max-h-none",
  "[&_img]:!object-cover",
  "[&_img]:!object-center",
].join(" ");

// ── Page ──────────────────────────────────────────────────────────────────────

const Index = () => {
  const navigate = useNavigate();
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterLoading, setNewsletterLoading] = useState(false);
  const [newsletterMessage, setNewsletterMessage] = useState<{
    text: string;
    type: "success" | "error";
  } | null>(null);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // Product tabs (Best Sellers / Exclusive Offers)
  const [catalog, setCatalog] = useState<Product[]>([]);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<ProductTabId>("best-sellers");

  // ── Hero slider ───────────────────────────────────────────────────────────
  const [currentSlide, setCurrentSlide] = useState(0);
  const activeSlide = heroSlides[currentSlide];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000); // change slide every 5s
    return () => clearInterval(timer);
  }, [currentSlide]); // restarts the timer after a manual dot click

  // ── Products (fetched once; tabs filter client-side) ──────────────────────
  useEffect(() => {
    let cancelled = false;

    const loadProducts = async () => {
      try {
        const products = await fetchProducts();
        if (!cancelled) {
          setCatalog(
            products.filter((product) => product.is_active && isCatalogProductVisible(product))
          );
        }
      } catch (error) {
        console.error("Error loading products:", error);
      } finally {
        if (!cancelled) setCatalogLoading(false);
      }
    };

    loadProducts();
    return () => {
      cancelled = true;
    };
  }, []);

  const activeTabConfig = PRODUCT_TABS.find((tab) => tab.id === activeTab)!;
  const visibleProducts = catalog
    .filter((product) => product.category_id === activeTabConfig.categoryId)
    .slice(0, 8);

  // ── Organic Herbs slider ──────────────────────────────────────────────────
  const herbsTrackRef = useRef<HTMLDivElement>(null);
  const [herbsCanPrev, setHerbsCanPrev] = useState(false);
  const [herbsCanNext, setHerbsCanNext] = useState(false);
  const herbProducts = catalog.filter(
    (product) => product.category_id === ORGANIC_HERBS_CATEGORY_ID
  );

  const updateHerbsArrows = () => {
    const el = herbsTrackRef.current;
    if (!el) return;
    setHerbsCanPrev(el.scrollLeft > 4);
    setHerbsCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  const scrollHerbs = (direction: 1 | -1) => {
    const el = herbsTrackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth, behavior: "smooth" });
  };

  useEffect(() => {
    updateHerbsArrows();
    window.addEventListener("resize", updateHerbsArrows);
    return () => window.removeEventListener("resize", updateHerbsArrows);
  }, [catalog]);

  // ── All products auto-moving slider ───────────────────────────────────────
  const marqueeTrackRef = useRef<HTMLDivElement>(null);
  const marqueeOffsetRef = useRef(0);
  const marqueePausedRef = useRef(false);

  // Repeat the list until one "half" is wide enough to fill any screen, then
  // render it twice so the loop is seamless.
  const marqueeBase =
    catalog.length === 0
      ? []
      : Array.from({ length: Math.ceil(14 / catalog.length) }, () => catalog).flat();
  const marqueeLoop = [...marqueeBase, ...marqueeBase];

  useEffect(() => {
    const track = marqueeTrackRef.current;
    if (!track || marqueeBase.length === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(now - last, 64); // ignore long gaps (e.g. background tab)
      last = now;
      if (!marqueePausedRef.current) {
        const half = track.scrollWidth / 2;
        marqueeOffsetRef.current += (MARQUEE_SPEED * dt) / 1000;
        if (marqueeOffsetRef.current >= half) marqueeOffsetRef.current -= half;
        track.style.transform = `translate3d(${-marqueeOffsetRef.current}px, 0, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [marqueeBase.length]);

  // ── Newsletter ──────────────────────────────────────────────────────────────

  const handleNewsletterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes("@")) {
      setNewsletterMessage({ text: "Please enter a valid email address", type: "error" });
      return;
    }
    setNewsletterLoading(true);
    setNewsletterMessage(null);
    try {
      const response = await fetch(
        buildApiUrl(API_CONFIG.ENDPOINTS.NEWSLETTER.SUBSCRIBE),
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: newsletterEmail }),
        }
      );
      const data = await response.json();
      if (response.ok) {
        setNewsletterMessage({ text: "Successfully subscribed to our newsletter!", type: "success" });
        setNewsletterEmail("");
      } else {
        setNewsletterMessage({
          text: data.message || "Failed to subscribe. Please try again.",
          type: "error",
        });
      }
    } catch {
      setNewsletterMessage({
        text: "Network error. Please check your connection and try again.",
        type: "error",
      });
    } finally {
      setNewsletterLoading(false);
    }
  };

  const handleUnsubscribe = async () => {
    const email = prompt("Please enter your email address to unsubscribe:");
    if (!email || !email.includes("@")) return;
    try {
      const response = await fetch(
        buildApiUrl(API_CONFIG.ENDPOINTS.NEWSLETTER.UNSUBSCRIBE),
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }
      );
      const data = await response.json();
      alert(
        response.ok
          ? "Successfully unsubscribed from our newsletter."
          : data.message || "Failed to unsubscribe. Please try again."
      );
    } catch {
      alert("Network error. Please check your connection and try again.");
    }
  };

  // ── Static data ─────────────────────────────────────────────────────────────

  const categories = [
    { title: "Weight Management Products", description: "Flat tummy, upper body fat, full weight loss packages.", image: weight, to: "/products/weight-management" },
    { title: "Yoni & Female Fertility Care", description: "Steam herbs, washes, tightening pearls & more.", image: Yoni, to: "/products/female-care" },
    { title: "Men's Boosters & Fertility Support", description: "Stamina, libido, and reproductive health.", image: mens, to: "/products/mens-health" },
    { title: "Natural Skin Care", description: "Healing soaps, oils, scrubs, and glow enhancers.", image: natural, to: "/products/skin-care" },
    { title: "Herbal Medicated Oils", description: "Natural support for pain relief, joint care, skin & overall wellness.", image: Herbaloil, to: "/products/herbal-medicated-oils" },
    { title: "Nutritional Supplements", description: "Essential micro & macro nutrients.", image: nutritional, to: "/products/supplements" },
    { title: "Organic Herbs", description: "Pure, sustainably sourced herbs for wellness and rituals.", image: organicherbs, to: "/products/organic-herbs" },
    { title: "Pure Honey & Honey Products", description: "Discover the natural goodness of pure, unprocessed honey and a curated selection of honey-based products.", image: Honey, to: "/products/pure-honey" },
  ];

  const testimonials = [
    { name: "Shirleen Kimani", role: "", content: "I'm really happy with the Hips & Butt Tea results so far! My curves are starting to show and I can already see positive changes. I'll definitely keep using it.", rating: 5 },
    { name: "Kathurima Simon", role: "", content: "Order received well and on time. I'm very impressed with the professionalism and customer care. Thank you so much!", rating: 4 },
    { name: "Kilavu Juliet", role: "Busy Mom of Three", content: "The Candies worked amazingly for me — everything felt more heightened and pleasurable. My partner even commented on the difference. Thank you for boosting our confidence and enjoyment.", rating: 5 },
    { name: "Joseph Kigo", role: "", content: "Thank you so much — I've received my order safely. It's not easy to find someone trustworthy online, but you proved to be genuine and reliable. I truly appreciate your honesty.", rating: 5 },
  ];

  const certifications = [
    { name: "USDA Organic", description: "Certified organic standards" },
    { name: "Non-GMO", description: "Verified non-GMO products" },
    { name: "Gluten-Free", description: "Certified gluten-free options" },
    { name: "Fair Trade", description: "Ethically sourced ingredients" },
  ];

  const benefits = [
    { icon: Leaf, title: "100% Organic", description: "Certified organic ingredients sourced from sustainable farms" },
    { icon: Shield, title: "Quality Assured", description: "Rigorous testing ensures premium quality in every product" },
    { icon: Heart, title: "Health First", description: "Nutritious products that support your wellness journey" },
    { icon: Sparkles, title: "Pure & Natural", description: "No artificial additives, preservatives, or chemicals" },
  ];

  // ── Render ──────────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero */}
      <section className="relative h-[calc(100vh-64px)] min-h-[560px] max-h-[700px] lg:max-h-[780px] overflow-hidden">
        {/* Sliding background images — desktop/mobile variant per slide */}
        <div className="absolute inset-0">
          {heroSlides.map((slide, index) => (
            <a
              key={index}
              href={slide.to}
              tabIndex={index === currentSlide ? 0 : -1}
              aria-hidden={index !== currentSlide}
              className={`absolute inset-0 block w-full h-full transition-opacity duration-1000 ease-in-out ${
                index === currentSlide
                  ? "opacity-100"
                  : "opacity-0 pointer-events-none"
              }`}
            >
              <picture>
                <source media="(max-width: 767px)" srcSet={slide.mobile} />
                <img
                  src={slide.desktop}
                  alt={slide.alt}
                  className="w-full h-full object-cover"
                />
              </picture>
            </a>
          ))}
        </div>

        {/* Text-area gradient: soft glow in the bottom-left only, fading to nothing */}
        <div
          className="absolute inset-0 pointer-events-none md:hidden"
          style={{
            background:
              "radial-gradient(ellipse 130% 65% at 50% 100%, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.4) 45%, rgba(0,0,0,0) 100%)",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none hidden md:block"
          style={{
            background:
              "radial-gradient(ellipse 65% 85% at 0% 100%, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.38) 45%, rgba(0,0,0,0) 100%)",
          }}
        />

        {/* Slide indicators */}
        {heroSlides.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                index === currentSlide ? "bg-white w-6" : "bg-white/50 w-2.5"
              }`}
            />
          ))}
        </div>
        )}

        {/* Content */}
        <div className="relative container mx-auto px-4 lg:mx-0 lg:max-w-none lg:px-12 xl:px-20 h-full flex items-end pb-14 md:pb-16 pointer-events-none">
          <div
            key={currentSlide}
            className="max-w-3xl text-white drop-shadow-lg animate-fade-in pointer-events-auto"
          >
            <span className="inline-block mb-3 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 px-5 py-1.5 text-sm md:text-base font-semibold uppercase tracking-wider">
              {activeSlide.badge}
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold leading-tight mb-4">
              {activeSlide.title}
            </h1>

            <p className="text-base md:text-lg lg:text-xl text-white/90 mb-5 max-w-2xl">
              {activeSlide.subtitle}
            </p>

            {activeSlide.newPrice && (
              <div className="flex items-baseline gap-3 mb-4">
                {activeSlide.oldPrice && (
                  <span className="text-xl md:text-2xl text-white/70 line-through">
                    {activeSlide.oldPrice}
                  </span>
                )}
                <span className="text-4xl md:text-5xl font-heading font-bold">
                  {activeSlide.newPrice}
                </span>
              </div>
            )}

            <Button
              size="lg"
              className="bg-white text-primary hover:bg-white/90 font-semibold text-lg lg:text-xl px-10 py-7 rounded-full hover-scale shadow-xl"
              onClick={() => navigate(activeSlide.to)}
            >
              {activeSlide.label.toUpperCase()}
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Best Sellers / Exclusive Offers — full width on large screens */}
      <section className="w-full px-4 md:px-8 lg:px-12 xl:px-20 py-16 md:py-20">
        <div className="flex items-start justify-between gap-4 mb-6">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
            {activeTabConfig.label}
          </h2>
          <button
            type="button"
            onClick={() => navigate("/products")}
            className="text-sm md:text-base text-foreground underline underline-offset-4 hover:text-primary transition-colors whitespace-nowrap"
          >
            View all products
          </button>
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          className="flex gap-3 mb-10 overflow-x-auto pb-1 -mx-4 px-4 md:mx-0 md:px-0"
        >
          {PRODUCT_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap rounded-md border px-6 py-3 text-sm md:text-base font-medium transition-colors ${
                activeTab === tab.id
                  ? "bg-foreground text-background border-foreground"
                  : "bg-transparent text-foreground border-foreground/70 hover:bg-foreground/5"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {catalogLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="rounded-xl border border-border bg-card animate-pulse"
              >
                <div className="aspect-[1122/1402] rounded-t-xl bg-muted" />
                <div className="p-5 space-y-3">
                  <div className="h-3 w-1/3 rounded bg-muted" />
                  <div className="h-4 w-3/4 rounded bg-muted" />
                  <div className="h-5 w-1/2 rounded bg-muted" />
                </div>
              </div>
            ))}
          </div>
        ) : visibleProducts.length > 0 ? (
          <div
            key={activeTab}
            className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 animate-fade-in ${PRODUCT_IMAGE_FIX}`}
          >
            {visibleProducts.map((product) => {
              const primaryImage =
                product.images?.find((image) => image.is_primary) ??
                product.images?.[0];

              return (
                <ProductCard
                  key={product.product_id}
                  id={product.product_id}
                  name={product.name}
                  price={`Ksh ${Number(product.price).toFixed(2)}`}
                  image={primaryImage?.image_url ?? getPlaceholderImage(product.name)}
                  category={categoryMap[product.category_id] ?? activeTabConfig.label}
                  stockQuantity={product.stock_quantity}
                />
              );
            })}
          </div>
        ) : (
          <p className="text-center text-muted-foreground py-12">
            {activeTab === "best-sellers"
              ? "Best sellers are coming soon. Browse our full collection in the meantime."
              : "No exclusive offers right now. Check back soon!"}
          </p>
        )}
      </section>

      {/* Shop By Lifestyle */}
      {/* <section className="container mx-auto px-4 py-20 bg-gradient-to-b from-transparent to-secondary/30">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
            Shop By Lifestyle
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Find the perfect organic solutions tailored to your unique wellness needs
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
              <CategoryCard {...category} />
            </div>
          ))}
        </div>
      </section> */}

      {/* Shop Organic Herbs — image left, product slider right */}
      <section className="w-full px-4 md:px-8 lg:px-12 xl:px-20 py-16 md:py-20">
        <div className="flex items-end justify-between gap-4 mb-6">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
            Shop Organic Herbs
          </h2>
          <button
            type="button"
            onClick={() => navigate("/products/organic-herbs")}
            className="text-sm md:text-base text-foreground underline underline-offset-4 hover:text-primary transition-colors whitespace-nowrap"
          >
            View all
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-xl border border-border">
          {/* Left: category image */}
          <a
            href="/products/organic-herbs"
            aria-label="Shop all organic herbs"
            className="relative block aspect-[4/3] lg:aspect-auto"
          >
            <img
              src={organicherbs}
              alt="Organic herbs"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </a>

          {/* Right: slider of Organic Herbs products */}
          <div className="relative bg-secondary/40 p-4 md:p-8 flex items-center min-w-0">
            {catalogLoading ? (
              <div className="grid w-full grid-cols-2 gap-4 animate-pulse">
                {Array.from({ length: 2 }).map((_, index) => (
                  <div key={index} className="bg-card">
                    <div className="aspect-[1122/1402] bg-muted" />
                    <div className="p-5 space-y-3">
                      <div className="h-3 w-1/3 rounded bg-muted" />
                      <div className="h-4 w-3/4 rounded bg-muted" />
                      <div className="h-10 w-full rounded bg-muted" />
                    </div>
                  </div>
                ))}
              </div>
            ) : herbProducts.length > 0 ? (
              <div className="relative w-full min-w-0">
                <div
                  ref={herbsTrackRef}
                  onScroll={updateHerbsArrows}
                  className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  {herbProducts.map((product) => {
                    const primaryImage =
                      product.images?.find((image) => image.is_primary) ??
                      product.images?.[0];

                    return (
                      <article
                        key={product.product_id}
                        className="snap-start shrink-0 basis-[85%] sm:basis-[calc((100%-1rem)/2)] flex flex-col bg-card"
                      >
                        <a
                          href={getProductPath(product.product_id)}
                          className="block aspect-[1122/1402] w-full overflow-hidden bg-muted"
                        >
                          <img
                            src={primaryImage?.image_url ?? getPlaceholderImage(product.name)}
                            alt={product.name}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </a>
                        <div className="flex flex-1 flex-col gap-1 p-5">
                          <p className="text-sm text-muted-foreground">
                            {`Ksh ${Number(product.price).toFixed(2)}`}
                          </p>
                          <h3 className="line-clamp-2 text-lg font-heading font-semibold text-foreground">
                            {product.name}
                          </h3>
                          <Button
                            variant="outline"
                            className="mt-auto w-full"
                            onClick={() => navigate(getProductPath(product.product_id))}
                          >
                            View product
                          </Button>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {herbsCanPrev && (
                  <button
                    type="button"
                    aria-label="Previous products"
                    onClick={() => scrollHerbs(-1)}
                    className="absolute left-2 top-1/3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background shadow-md transition-colors hover:bg-secondary"
                  >
                    <ArrowLeft className="h-5 w-5" />
                  </button>
                )}
                {herbsCanNext && (
                  <button
                    type="button"
                    aria-label="Next products"
                    onClick={() => scrollHerbs(1)}
                    className="absolute right-2 top-1/3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background shadow-md transition-colors hover:bg-secondary"
                  >
                    <ArrowRight className="h-5 w-5" />
                  </button>
                )}
              </div>
            ) : (
              <p className="w-full text-center text-muted-foreground py-12">
                Organic herbs are coming soon.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* All Products — auto-moving slider */}
      {catalog.length > 0 && (
        <section className="w-full py-16 md:py-20">
          <div className="flex items-end justify-between gap-4 mb-8 px-4 md:px-8 lg:px-12 xl:px-20">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
              Explore All Products
            </h2>
            <button
              type="button"
              onClick={() => navigate("/products")}
              className="text-sm md:text-base text-foreground underline underline-offset-4 hover:text-primary transition-colors whitespace-nowrap"
            >
              View all products
            </button>
          </div>

          <div
            className="overflow-hidden motion-reduce:overflow-x-auto [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]"
            onMouseEnter={() => { marqueePausedRef.current = true; }}
            onMouseLeave={() => { marqueePausedRef.current = false; }}
            onTouchStart={() => { marqueePausedRef.current = true; }}
            onTouchEnd={() => { marqueePausedRef.current = false; }}
          >
            <div ref={marqueeTrackRef} className="flex w-max will-change-transform">
              {marqueeLoop.map((product, index) => {
                const primaryImage =
                  product.images?.find((image) => image.is_primary) ??
                  product.images?.[0];
                const isDuplicate = index >= marqueeBase.length;

                return (
                  <Link
                    key={`${product.product_id}-${index}`}
                    to={getProductPath(product.product_id)}
                    aria-hidden={isDuplicate}
                    tabIndex={isDuplicate ? -1 : 0}
                    className="group mr-4 md:mr-6 block shrink-0 w-[calc((100vw_-_3rem)/2)] md:w-[calc((100vw_-_7rem)/3)] lg:w-[calc((100vw_-_10.5rem)/4)] xl:w-[calc((100vw_-_14.5rem)/4)]"
                  >
                    <div className="aspect-[1122/1402] w-full overflow-hidden rounded-xl bg-muted">
                      <img
                        src={primaryImage?.image_url ?? getPlaceholderImage(product.name)}
                        alt={isDuplicate ? "" : product.name}
                        loading="lazy"
                        draggable={false}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <h3 className="mt-4 line-clamp-1 text-lg font-heading font-semibold text-foreground">
                      {product.name}
                    </h3>
                    <p className="text-sm md:text-base text-muted-foreground">
                      {`Ksh ${Number(product.price).toFixed(2)}`}
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Why Choose Organic Bloom */}
      {/* <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
            Why Choose Organic Bloom
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We're committed to bringing you the finest organic products with unwavering quality and care
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center group animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary transition-all duration-300 hover-scale">
                <benefit.icon className="w-10 h-10 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-foreground mb-3">{benefit.title}</h3>
              <p className="text-muted-foreground">{benefit.description}</p>
            </div>
          ))}
        </div>
      </section> */}

      <HomeBlogSection/>

      {/* Testimonials */}
      <section className="w-full py-12 md:py-16">
        <div className="mb-8 px-4 md:px-8 lg:px-12">
          <h2 className="text-3xl md:text-4xl font-heading font-semibold text-foreground">
            Testimonials
          </h2>
          <p className="mt-1 text-lg text-foreground">What our clients say</p>
        </div>
        <div className="mx-4 flex min-h-[380px] flex-col items-center justify-center bg-muted/60 px-6 py-12 text-center md:mx-8 md:min-h-[480px] md:px-12">
          <div aria-live="polite" className="w-full max-w-5xl">
            <p className="mb-12 text-xl font-medium text-foreground md:text-2xl">
              {testimonials[currentTestimonial].name}
            </p>
            <blockquote className="font-serif text-lg italic leading-relaxed text-foreground md:text-2xl">
              {testimonials[currentTestimonial].content}
            </blockquote>
            <p className="mt-2 text-sm text-foreground">
              {testimonials[currentTestimonial].role || "Customer"}
            </p>
          </div>
          <div className="mt-10 flex items-center justify-center gap-3">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() => setCurrentTestimonial((currentTestimonial - 1 + testimonials.length) % testimonials.length)}
              className="rounded-full p-2 text-foreground transition-colors hover:bg-background/70"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2" aria-label="Choose testimonial">
              {testimonials.map((testimonial, index) => (
                <button
                  key={testimonial.name}
                  type="button"
                  aria-label={`Show testimonial ${index + 1}`}
                  aria-current={index === currentTestimonial ? "true" : undefined}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`h-2.5 rounded-full transition-all ${
                    index === currentTestimonial
                      ? "w-9 bg-foreground"
                      : "w-2.5 bg-foreground/30 hover:bg-foreground/50"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => setCurrentTestimonial((currentTestimonial + 1) % testimonials.length)}
              className="rounded-full p-2 text-foreground transition-colors hover:bg-background/70"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Certifications */}
      {/* <section className="container mx-auto px-4 py-20">
        <div className="bg-card border border-border rounded-2xl p-8 md:p-12">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Certified Excellence
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our commitment to quality is backed by industry-leading certifications
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="text-center group animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="w-16 h-16 mx-auto mb-3 rounded-full border-2 border-primary flex items-center justify-center group-hover:bg-primary transition-all duration-300 hover-scale">
                  <Leaf className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-heading font-semibold text-foreground mb-1">{cert.name}</h3>
                <p className="text-sm text-muted-foreground">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section> */}
      <InstagramFeed />

      {/* Newsletter */}
      {/* <section className="container mx-auto px-4 py-20">
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-primary to-primary/80 p-12 md:p-16 text-center animate-fade-in">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-white blur-3xl" />
            <div className="absolute bottom-10 right-10 w-40 h-40 rounded-full bg-white blur-3xl" />
          </div>
          <div className="relative z-10 max-w-2xl mx-auto">
            <Leaf className="w-12 h-12 mx-auto mb-6 text-white" />
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
              Join Our Organic Community
            </h2>
            <p className="text-lg text-white/90 mb-8">
              Get exclusive offers, wellness tips, and be the first to know about new organic arrivals
            </p>
            <form
              onSubmit={handleNewsletterSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <Input
                type="email"
                placeholder="Enter your email"
                value={newsletterEmail}
                onChange={(e) => { setNewsletterEmail(e.target.value); setNewsletterMessage(null); }}
                className="bg-white/95 border-white/50 text-foreground placeholder:text-muted-foreground"
                required
                disabled={newsletterLoading}
              />
              <Button
                type="submit"
                className="bg-white text-primary hover:bg-white/90 font-semibold whitespace-nowrap px-8"
                disabled={newsletterLoading}
              >
                {newsletterLoading ? "Subscribing..." : "Subscribe"}
              </Button>
            </form>
            {newsletterMessage && (
              <div className={`mt-4 px-4 py-2 rounded-lg max-w-md mx-auto ${
                newsletterMessage.type === "success"
                  ? "bg-green-500/20 text-green-100 border border-green-400/30"
                  : "bg-red-500/20 text-red-100 border border-red-400/30"
              }`}>
                <p className="text-sm">{newsletterMessage.text}</p>
              </div>
            )}
            <p className="text-sm text-white/70 mt-4">
              We respect your privacy.{" "}
              <button type="button" onClick={handleUnsubscribe} className="underline hover:text-white transition-colors">
                Unsubscribe anytime
              </button>
            </p>
          </div>
        </div>
      </section> */}

      <Footer />
    </div>
  );
};

export default Index;