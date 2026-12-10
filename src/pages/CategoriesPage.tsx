import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { isCatalogProductVisible } from "@/lib/productsCache";

interface ProductImage {
  image_id: string;
  image_url: string;
  alt_text: string;
  is_primary: number | boolean;
}

interface Product {
  product_id: string;
  name: string;
  description: string;
  price: number | string;
  stock_quantity: number;
  sku: string;
  category_id: string;
  is_active: number | boolean;
  created_at: string;
  updated_at: string;
  images?: ProductImage[];
}

interface ApiResponse {
  success: boolean;
  data: { products: Product[] };
}

interface CategoryGroup {
  id: string;
  name: string;
  slug: string;
  products: Product[];
}

// Hardcoded so slugs are always stable and match your router paths exactly
const CATEGORY_SLUG_MAP: Record<string, string> = {
  "fc0ef0fa-db5d-4a32-b051-c90d0cabf525": "supplements",
  "261b45ec-a4c0-4e44-92b9-9ad4c2ca1515": "skin-care",
  "6ec176fc-cac4-40ee-b1d1-249e396632a8": "mens-health",
  "f9d5401f-a4f8-46f0-a0f0-2f409287d44a": "female-care",
  "fa289cf9-629d-43fd-ad24-16dc5d5dc363": "weight-management",
  "c424a6ed-d2bf-496c-bac9-e1b7ec189233": "organic-herbs",
  "360c510f-8b36-43c0-89bf-81c96a0ea885": "pure-honey",
  "d31bcff6-34c8-48d9-a6c4-621d3867436d": "best-seller",
};

const getPlaceholderImage = (name: string) =>
  `https://via.placeholder.com/300x300/4F46E5/white?text=${encodeURIComponent(
    name.replace(/\s+/g, "-").toLowerCase()
  )}`;

// ── Shimmer ───────────────────────────────────────────────────────────────────
const ShimmerCard = () => (
  <div className="rounded-xl overflow-hidden border border-border bg-card animate-pulse">
    <div className="w-full aspect-[1122/1402] bg-muted" />
    <div className="p-4 space-y-3">
      <div className="h-4 bg-muted rounded w-3/4" />
      <div className="h-3 bg-muted rounded w-1/2" />
      <div className="h-5 bg-muted rounded w-1/3 mt-2" />
      <div className="h-9 bg-muted rounded w-full mt-2" />
    </div>
  </div>
);

const ShimmerSection = () => (
  <div className="animate-pulse">
    {/* Category title shimmer */}
    <div className="flex items-center justify-between mb-8">
      <div className="space-y-2">
        <div className="h-8 bg-muted rounded w-64" />
        <div className="h-4 bg-muted rounded w-32" />
      </div>
      <div className="h-9 bg-muted rounded w-24" />
    </div>
    {/* Cards shimmer */}
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-3 gap-6">
      {Array.from({ length: 4 }).map((_, i) => (
        <ShimmerCard key={i} />
      ))}
    </div>
  </div>
);
// ─────────────────────────────────────────────────────────────────────────────

const CategoriesPage = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlSearch = searchParams.get("search") ?? "";
  const [searchTerm, setSearchTerm] = useState(urlSearch); // local input mirror
  const [categories, setCategories] = useState<CategoryGroup[]>([]);
  const [loading, setLoading] = useState(true);

  // Push the input into the URL ?search= param (debounced 300ms, replace) —
  // same pattern as the admin products search before hitting the server.
  useEffect(() => {
    const t = setTimeout(() => {
      const next = searchTerm.trim();
      if (next !== urlSearch) {
        setSearchParams(next ? { search: next } : {}, { replace: true });
      }
    }, 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm]);

  // Keep the input in sync when the URL changes (e.g. header search submit)
  useEffect(() => {
    if (urlSearch !== searchTerm) setSearchTerm(urlSearch);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlSearch]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch category names from API
        const nameMap: Record<string, string> = {};
        const catRes = await fetch(
          "https://bloom-backend-2.onrender.com/api/v1/categories"
        );
        if (catRes.ok) {
          const catData = await catRes.json();
          if (catData.success && catData.data?.categories) {
            catData.data.categories.forEach((cat: { category_id: string; name: string }) => {
              nameMap[cat.category_id] = cat.name;
            });
          }
        }

        // Fetch all products (server-side filtered by ?search= like the admin table)
        const prodRes = await fetch(
          `https://bloom-backend-2.onrender.com/api/v1/products?page=1&limit=200&search=${encodeURIComponent(urlSearch)}&category=`
        );
        if (!prodRes.ok) throw new Error("Failed to fetch products");
        const data: ApiResponse = await prodRes.json();

        if (data.success && data.data?.products) {
          // Group active products by category
          const grouped: Record<string, Product[]> = {};
          data.data.products
            .filter((p) => p.is_active && isCatalogProductVisible(p))
            .forEach((product) => {
              const catId = product.category_id;
              if (!grouped[catId]) grouped[catId] = [];
              grouped[catId].push(product);
            });

          // Sort products within each category newest first
          Object.values(grouped).forEach((prods) =>
            prods.sort(
              (a, b) =>
                new Date(b.created_at || 0).getTime() -
                new Date(a.created_at || 0).getTime()
            )
          );

          // Build CategoryGroup array
          const groups: CategoryGroup[] = Object.entries(grouped).map(
            ([id, products]) => ({
              id,
              name: nameMap[id] || "Other",
              slug: CATEGORY_SLUG_MAP[id] || id,
              products,
            })
          );

          // Sort: most products first. Include all categories (best-seller is now shown as a regular category).
          const catalog = groups.sort((a, b) => b.products.length - a.products.length);

          if (cancel) return;
        setCategories(catalog);
        }
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        if (!cancel) setLoading(false);
      }
    };

    // The URL ?search= param is the single source of truth — refetch on every
    // change; the 300ms debounce lives on the URL update above.
    let cancel = false;
    fetchData();
    return () => {
      cancel = true;
    };
  }, [urlSearch]);

  const filteredCategories = categories
    .map((cat) => ({
      ...cat,
      products: searchTerm
        ? cat.products.filter((p) =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase())
          )
        : cat.products,
    }))
    .filter((cat) => cat.products.length > 0);

  const transformProduct = (product: Product, categoryName: string) => {
    let imageUrl = getPlaceholderImage(product.name);
    if (product.images?.length) {
      const primary =
        product.images.find((img) => img.is_primary) || product.images[0];
      imageUrl = primary.image_url;
    }
    return {
      id: product.product_id,
      name: product.name,
      price: `Ksh ${parseFloat(String(product.price)).toFixed(2)}`,
      image: imageUrl,
      category: categoryName,
      stockQuantity: product.stock_quantity,
    };
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* ── Page heading ── */}
      <section className="container mx-auto px-4 pt-12 pb-6">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-foreground mb-4">
            Explore Our Categories
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover organic products tailored to your wellness needs
          </p>
        </div>

        {/* Search */}
        <div className="max-w-md mx-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              type="search"
              placeholder="Search products across categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4"
            />
          </div>
        </div>
      </section>

      {/* ── Category sections ── */}
      <section className="container mx-auto px-4 py-12">
        {loading ? (
          // Show 3 shimmer sections while loading
          <div className="space-y-16">
            {Array.from({ length: 3 }).map((_, i) => (
              <ShimmerSection key={i} />
            ))}
          </div>
        ) : filteredCategories.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <p className="text-lg text-muted-foreground">
              {searchTerm
                ? "No products found matching your search."
                : "No categories available at the moment."}
            </p>
            {searchTerm ? (
              <Button variant="outline" onClick={() => setSearchTerm("")}>
                Clear Search
              </Button>
            ) : (
              <Button onClick={() => navigate("/")}>Back to Home</Button>
            )}
          </div>
        ) : (
          <div className="space-y-16">
            {filteredCategories.map((category) => {
              const displayProducts = category.products.slice(0, 8);

              return (
                <div key={category.id} className="animate-fade-in">
                  {/* Section header */}
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h2 className="text-3xl font-heading font-bold text-foreground">
                        {category.name}
                      </h2>
                      <p className="text-muted-foreground mt-1">
                        {category.products.length}{" "}
                        {category.products.length === 1 ? "product" : "products"} available
                      </p>
                    </div>
                    {category.products.length > 4 && (
                      <Button
                        variant="outline"
                        onClick={() =>
                          navigate(`/products/${category.slug}`)
                        }
                      >
                        View All
                      </Button>
                    )}
                  </div>

                  {/* Product grid */}
                  <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-3 gap-6">
                    {displayProducts.map((product) => (
                      <div key={product.product_id} className="h-full animate-fade-in">
                        <ProductCard
                          {...transformProduct(product, category.name)}
                          imageAspectRatio="portrait"
                        />
                      </div>
                    ))}
                  </div>

                  {/* View more */}
                  {category.products.length > 8 && (
                    <div className="text-center mt-8">
                      <Button
                        variant="outline"
                        onClick={() => navigate(`/products/${category.slug}`)}
                      >
                        View All {category.products.length} in {category.name}
                      </Button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
};

export default CategoriesPage;