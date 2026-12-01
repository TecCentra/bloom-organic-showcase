// import { useEffect, useState } from "react";
// import { ArrowRight, Calendar } from "lucide-react";
// import { Link, useNavigate } from "react-router-dom";
// import { buildApiUrl, API_CONFIG } from "@/lib/config";
// import { blogContentToText } from "@/lib/blogContent";
// import { blogUrlName } from "@/lib/slug";
// import fallbackImage from "@/assets/blog.jpeg";

// const BLOG_COUNT = 2;

// const formatDate = (blog: any) => {
//   if (!blog?.published_at) return null;
//   const d = new Date(blog.published_at);
//   if (isNaN(d.getTime())) return null;
//   return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
// };

// const getCategory = (blog: any): string | null => {
//   if (typeof blog?.category === "string") return blog.category;
//   return blog?.category?.name || null;
// };

// const CardSkeleton = () => (
//   <div className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
//     <div className="aspect-[16/9] animate-pulse bg-muted" />
//     <div className="space-y-3 p-5 sm:p-6 lg:p-8">
//       <div className="h-2.5 w-24 animate-pulse rounded bg-muted" />
//       <div className="h-5 w-4/5 animate-pulse rounded bg-muted" />
//       <div className="h-3 w-full animate-pulse rounded bg-muted" />
//       <div className="h-3 w-2/3 animate-pulse rounded bg-muted" />
//       <div className="h-10 w-full animate-pulse rounded bg-muted" />
//     </div>
//   </div>
// );

// const HomeBlogSection = () => {
//   const navigate = useNavigate();
//   const [blogs, setBlogs] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     let cancelled = false;

//     const fetchLatest = async () => {
//       try {
//         const res = await fetch(
//           `${buildApiUrl(API_CONFIG.ENDPOINTS.BLOGS.LIST)}?page=1&limit=${BLOG_COUNT}&status=published`
//         );
//         const data = await res.json().catch(() => ({}));
//         if (!cancelled && res.ok && data?.success) {
//           const posts: any[] = data.data?.posts || [];
//           // Newest first, in case the API doesn't sort
//           const latest = [...posts]
//             .sort(
//               (a, b) =>
//                 new Date(b.published_at || 0).getTime() - new Date(a.published_at || 0).getTime()
//             )
//             .slice(0, BLOG_COUNT);
//           setBlogs(latest);
//         }
//       } catch {
//         /* leave empty — section hides itself */
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     };

//     fetchLatest();
//     return () => {
//       cancelled = true;
//     };
//   }, []);

//   const openBlog = (blog: any) =>
//     navigate(`/blog/${blogUrlName(blog)}`, { state: { id: blog.id } });

//   // Nothing to show on the homepage — hide the whole section
//   if (!loading && blogs.length === 0) return null;

//   return (
//     <section className="w-full py-12 sm:py-16">
//       <div className="w-full px-4 sm:px-6 lg:px-10">
//         {/* Section header */}
//         <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
//           <div>
//             <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
//               From Our Blog
//             </h2>
//             <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
//               Wellness tips, guides and stories from Organic Bloom
//             </p>
//           </div>
//           <Link
//             to="/blogs"
//             className="shrink-0 text-xs text-foreground underline underline-offset-4 transition-colors hover:text-primary sm:text-sm"
//           >
//             View all
//           </Link>
//         </div>

//         {/* 1 column on phones, 2 side by side from tablet up */}
//         <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 lg:gap-8">
//           {loading
//             ? Array.from({ length: BLOG_COUNT }).map((_, i) => <CardSkeleton key={i} />)
//             : blogs.map((blog) => {
//                 const category = getCategory(blog);
//                 const date = formatDate(blog);
//                 const excerpt = blogContentToText(blog.excerpt || blog.content || "");

//                 return (
//                   <article
//                     key={blog.id}
//                     className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow duration-300 hover:shadow-lg"
//                   >
//                     {/* Image on top */}
//                     <button
//                       type="button"
//                       onClick={() => openBlog(blog)}
//                       aria-label={blog.title}
//                       className="block aspect-[16/9] w-full overflow-hidden bg-muted"
//                     >
//                       <img
//                         src={blog.featured_image || fallbackImage}
//                         alt={blog.title}
//                         loading="lazy"
//                         className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
//                       />
//                     </button>

//                     {/* Text below */}
//                     <div className="flex flex-1 flex-col p-5 sm:p-6 lg:p-8">
//                       <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground sm:text-xs">
//                         {category && <span className="font-semibold text-primary">{category}</span>}
//                         {date && (
//                           <span className="flex items-center gap-1">
//                             <Calendar className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
//                             {date}
//                           </span>
//                         )}
//                       </div>

//                       <h3
//                         onClick={() => openBlog(blog)}
//                         className="mb-3 line-clamp-2 cursor-pointer font-heading text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-primary sm:text-xl lg:text-2xl"
//                       >
//                         {blog.title}
//                       </h3>

//                       {excerpt && (
//                         <p className="mb-5 line-clamp-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
//                           {excerpt}
//                         </p>
//                       )}

//                       {/* Button styled like "View product" */}
//                       <button
//                         type="button"
//                         onClick={() => openBlog(blog)}
//                         className="mt-auto flex w-full items-center justify-center gap-1.5 rounded-md border border-border bg-secondary/40 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground sm:text-sm"
//                       >
//                         Read article
//                         <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
//                       </button>
//                     </div>
//                   </article>
//                 );
//               })}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HomeBlogSection;
import { useEffect, useState } from "react";
import { ArrowRight, Calendar } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { buildApiUrl, API_CONFIG } from "@/lib/config";
import { blogContentToText } from "@/lib/blogContent";
import { blogUrlName } from "@/lib/slug";
import fallbackImage from "@/assets/blog.jpeg";

const BLOG_COUNT = 2;

const formatDate = (blog: any) => {
  if (!blog?.published_at) return null;
  const d = new Date(blog.published_at);
  if (isNaN(d.getTime())) return null;
  return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
};

const getCategory = (blog: any): string | null => {
  if (typeof blog?.category === "string") return blog.category;
  return blog?.category?.name || null;
};

const CardSkeleton = () => (
  <div className="flex overflow-hidden rounded-md border border-border bg-card">
    <div className="w-2/5 shrink-0 animate-pulse bg-muted min-h-[140px] sm:min-h-[200px]" />
    <div className="flex-1 space-y-2.5 p-3 sm:p-5">
      <div className="h-2 w-20 animate-pulse rounded bg-muted" />
      <div className="h-4 w-4/5 animate-pulse rounded bg-muted" />
      <div className="h-3 w-full animate-pulse rounded bg-muted" />
      <div className="h-3 w-2/3 animate-pulse rounded bg-muted" />
    </div>
  </div>
);

const HomeBlogSection = () => {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const fetchLatest = async () => {
      try {
        const res = await fetch(
          `${buildApiUrl(API_CONFIG.ENDPOINTS.BLOGS.LIST)}?page=1&limit=${BLOG_COUNT}&status=published`
        );
        const data = await res.json().catch(() => ({}));
        if (!cancelled && res.ok && data?.success) {
          const posts: any[] = data.data?.posts || [];
          const latest = [...posts]
            .sort(
              (a, b) =>
                new Date(b.published_at || 0).getTime() - new Date(a.published_at || 0).getTime()
            )
            .slice(0, BLOG_COUNT);
          setBlogs(latest);
        }
      } catch {
        /* leave empty — section hides itself */
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchLatest();
    return () => {
      cancelled = true;
    };
  }, []);

  const openBlog = (blog: any) =>
    navigate(`/blog/${blogUrlName(blog)}`, { state: { id: blog.id } });

  if (!loading && blogs.length === 0) return null;

  return (
    <section className="w-full py-10 sm:py-14">
      <div className="w-full px-4 sm:px-6 lg:px-10">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
              From Our Blog
            </h2>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              Wellness tips, guides and stories from Organic Bloom
            </p>
          </div>
          <Link
            to="/blogs"
            className="shrink-0 text-xs text-foreground underline underline-offset-4 transition-colors hover:text-primary"
          >
            View all
          </Link>
        </div>

        {/* Stacked on phones, 2 side by side from md up */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          {loading
            ? Array.from({ length: BLOG_COUNT }).map((_, i) => <CardSkeleton key={i} />)
            : blogs.map((blog) => {
                const category = getCategory(blog);
                const date = formatDate(blog);
                const excerpt = blogContentToText(blog.excerpt || blog.content || "");

                return (
                  <article
                    key={blog.id}
                    onClick={() => openBlog(blog)}
                    className="group flex cursor-pointer overflow-hidden rounded-md border border-border bg-card transition-shadow duration-300 hover:shadow-md"
                  >
                    {/* Image left */}
                    <div className="relative w-2/5 shrink-0 overflow-hidden bg-muted min-h-[140px] sm:min-h-[200px]">
                      <img
                        src={blog.featured_image || fallbackImage}
                        alt={blog.title}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* Text right */}
                    <div className="flex flex-1 flex-col p-3 sm:p-5">
                      <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.6rem] uppercase tracking-[0.12em] text-muted-foreground sm:text-[0.65rem]">
                        {category && <span className="font-semibold text-primary">{category}</span>}
                        {date && (
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {date}
                          </span>
                        )}
                      </div>

                      <h3 className="mb-2 line-clamp-2 font-heading text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-primary sm:text-lg">
                        {blog.title}
                      </h3>

                      {excerpt && (
                        <p className="mb-3 hidden text-sm leading-relaxed text-muted-foreground sm:line-clamp-3">
                          {excerpt}
                        </p>
                      )}

                      {/* CTA turns primary when the card or the button is hovered */}
                      <span className="mt-auto inline-flex w-fit items-center gap-1.5 rounded-md border border-border bg-secondary px-4 py-2 text-xs font-medium text-foreground transition-colors duration-300 group-hover:!border-primary group-hover:!bg-primary group-hover:!text-primary-foreground">
                        Read article
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </article>
                );
              })}
        </div>
      </div>
    </section>
  );
};

export default HomeBlogSection;