import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { buildApiUrl, API_CONFIG } from "@/lib/config";
import { blogContentToText } from "@/lib/blogContent";
import { blogUrlName } from "@/lib/slug";
import Blog from "@/assets/blog.jpeg";
import BlogHero from "@/assets/bloghome.png";

/* ---------------- helpers ---------------- */

const formatDate = (blog: any) => {
  if (!blog?.published_at) return null;
  const d = new Date(blog.published_at);
  if (isNaN(d.getTime())) return null;
  return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
};

const getExcerpt = (blog: any) => blogContentToText(blog?.excerpt || blog?.content || "");

const getReadTime = (blog: any) => {
  if (blog?.read_time) return `${blog.read_time} min read`;
  const words = blogContentToText(blog?.content || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return words ? `${Math.max(1, Math.round(words / 220))} min read` : null;
};

const getCategory = (blog: any): string | null => {
  if (typeof blog?.category === "string") return blog.category;
  return blog?.category?.name || null;
};

/* Full-width horizontal padding used by every section */
const PAGE_X = "px-4 sm:px-6 lg:px-10 xl:px-16";

/* ---------------- skeleton ---------------- */

const CardSkeleton = () => (
  <div className="overflow-hidden rounded-xl border border-[#EFE7DC] bg-[#FBF8F3]">
    <div className="aspect-[16/9] animate-pulse bg-[#F1EAE0]" />
    <div className="space-y-3 p-5 sm:p-6">
      <div className="h-3 w-24 animate-pulse rounded bg-[#F1EAE0]" />
      <div className="h-5 w-4/5 animate-pulse rounded bg-[#F1EAE0]" />
      <div className="h-4 w-full animate-pulse rounded bg-[#F1EAE0]" />
      <div className="h-4 w-2/3 animate-pulse rounded bg-[#F1EAE0]" />
      <div className="mt-4 h-9 w-full animate-pulse rounded-md bg-[#F1EAE0]" />
    </div>
  </div>
);

/* ---------------- page ---------------- */

const FeaturedBlogs = () => {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch(
          `${buildApiUrl(API_CONFIG.ENDPOINTS.BLOGS.LIST)}?page=1&limit=9&status=published`
        );
        const data = await res.json().catch(() => ({}));
        setBlogs(res.ok && data?.success ? data.data?.posts || [] : []);
      } catch {
        setBlogs([]);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  const categories = useMemo(() => {
    const set = new Set<string>();
    blogs.forEach((b) => {
      const c = getCategory(b);
      if (c) set.add(c);
    });
    return ["All", ...Array.from(set)];
  }, [blogs]);

  const visibleBlogs =
    activeCategory === "All" ? blogs : blogs.filter((b) => getCategory(b) === activeCategory);

  const openBlog = (blog: any) =>
    navigate(`/blog/${blogUrlName(blog)}`, { state: { id: blog.id } });

  const scrollToArticles = () =>
    document.getElementById("articles")?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-background">
      <Header />

      {/* ---------- Hero ---------- */}
      <section className="relative flex min-h-[460px] w-full items-center overflow-hidden bg-[#E9E2D6] sm:min-h-[560px] lg:min-h-[680px]">
        <img
          src={BlogHero}
          alt="Organic products and fresh vegetables"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Left-side gradient so the text reads well, fading out toward the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-transparent sm:via-black/20 lg:w-3/4" />

        <div className={`relative w-full py-20 sm:py-24 ${PAGE_X}`}>
          <div className="max-w-xl text-left">
            <span className="mb-4 inline-block rounded-full bg-black/40 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm sm:text-xs">
              Organic Bloom · Blog
            </span>
            <h1 className="mb-4 font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Featured Blogs
            </h1>
            <p className="mb-7 text-sm leading-relaxed text-white/90 sm:text-base">
              Insights, trends, and expert knowledge from the world of organic living and wellness.
              Wellness tips, guides and stories from Organic Bloom.
            </p>
            <button
              type="button"
              onClick={scrollToArticles}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-primary shadow-sm transition-colors hover:bg-[#FBF8F3]"
            >
              Read articles
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ---------- Mission (full-width band, right after hero) ---------- */}
      <section className={`w-full bg-[#F1EAE0] py-12 text-center sm:py-16 ${PAGE_X}`}>
        <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-primary sm:text-sm">
          Our Mission
        </h2>
        <p className="mx-auto max-w-4xl font-heading text-lg italic leading-relaxed text-foreground sm:text-xl lg:text-2xl">
          “Inspire natural wellness and sustainable living through pure, organic products that nurture
          balance, enhance vitality, and celebrate the beauty of a healthy lifestyle.”
        </p>
        <p className="mt-4 text-xs uppercase tracking-[0.14em] text-muted-foreground">Organic Bloom</p>
      </section>

      {/* ---------- Articles ---------- */}
      <section id="articles" className={`w-full scroll-mt-24 py-12 sm:py-16 ${PAGE_X}`}>
        {/* Section header – same pattern as homepage */}
        <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">Latest Articles</h2>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              Wellness tips, guides and stories from Organic Bloom
            </p>
          </div>
          {!loading && blogs.length > 0 && (
            <span className="text-xs text-muted-foreground sm:text-sm">
              {visibleBlogs.length} {visibleBlogs.length === 1 ? "article" : "articles"}
            </span>
          )}
        </div>

        {/* Category pills – same style as Best Sellers / Exclusive Offers */}
        {categories.length > 1 && (
          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-md border px-4 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-[#E3D9CB] bg-white text-foreground hover:border-primary/50"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            {[0, 1].map((i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        ) : visibleBlogs.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#E3D9CB] bg-[#FBF8F3] px-6 py-16 text-center">
            <h3 className="mb-2 font-heading text-xl font-semibold text-foreground">No articles yet</h3>
            <p className="text-sm text-muted-foreground">We're working on new stories. Check back soon.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            {visibleBlogs.map((blog: any) => {
              const category = getCategory(blog);
              const date = formatDate(blog);
              const readTime = getReadTime(blog);

              return (
                <article
                  key={blog.id}
                  role="link"
                  tabIndex={0}
                  aria-label={blog.title}
                  onClick={() => openBlog(blog)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openBlog(blog);
                    }
                  }}
                  className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-[#EFE7DC] bg-[#FBF8F3] transition-shadow duration-300 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {/* Image */}
                  <div className="aspect-[16/9] overflow-hidden bg-[#F1EAE0]">
                    <img
                      src={blog.featured_image || Blog}
                      alt={blog.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.7rem] uppercase tracking-wide text-muted-foreground">
                      {date && (
                        <span className="flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" />
                          {date}
                        </span>
                      )}
                      {readTime && (
                        <span className="flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5" />
                          {readTime}
                        </span>
                      )}
                      {category && (
                        <span className="font-semibold tracking-[0.14em] text-primary">{category}</span>
                      )}
                    </div>

                    <h3 className="mb-3 font-heading text-base font-bold uppercase leading-snug text-foreground transition-colors group-hover:text-primary sm:text-lg">
                      {blog.title}
                    </h3>

                    <p className="mb-6 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                      {getExcerpt(blog)}
                    </p>

                    <span className="mt-auto flex w-full items-center justify-center gap-1.5 rounded-md bg-[#F1EAE0] py-2.5 text-xs font-medium text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground sm:text-sm">
                      Read article
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
};

export default FeaturedBlogs;