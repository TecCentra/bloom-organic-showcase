// // // import { useEffect, useState } from "react";
// // // import { Button } from "@/components/ui/button";
// // // import { ArrowRight, Calendar } from "lucide-react";
// // // import { useNavigate } from "react-router-dom";
// // // import Header from "@/components/Header";
// // // import Footer from "@/components/Footer";
// // // import organicImage from "@/assets/organic.jpg";
// // // import { buildApiUrl, API_CONFIG } from "@/lib/config";
// // // import { blogContentToText } from "@/lib/blogContent";

// // // const FeaturedBlogs = () => {
// // //   const navigate = useNavigate();
// // //   const [blogs, setBlogs] = useState<any[]>([]);
// // //   const [loading, setLoading] = useState(true);

// // //   useEffect(() => {
// // //     const fetchBlogs = async () => {
// // //       try {
// // //         const res = await fetch(`${buildApiUrl(API_CONFIG.ENDPOINTS.BLOGS.LIST)}?page=1&limit=9&status=published`);
// // //         const data = await res.json().catch(() => ({}));
// // //         if (res.ok && data?.success) {
// // //           setBlogs(data.data?.posts || []);
// // //         } else {
// // //           setBlogs([]);
// // //         }
// // //       } catch {
// // //         setBlogs([]);
// // //       } finally {
// // //         setLoading(false);
// // //       }
// // //     };
// // //     fetchBlogs();
// // //   }, []);

// // //   return (
// // //     <div className="min-h-screen bg-background">
// // //       <Header />

// // //       {/* Hero Section */}
// // //       <section className="relative h-[600px] overflow-hidden">
// // //         <div className="absolute inset-0">
// // //           {/* Background image */}
// // //           <img
// // //             src={organicImage}
// // //             alt="Organic products and fresh vegetables"
// // //             className="w-full h-full object-cover"
// // //           />
// // //           {/* Organic gradient overlay */}
// // //           <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-secondary/30 to-primary/20"></div>
// // //           {/* Subtle pattern overlay */}
// // //           <div className="absolute inset-0 opacity-20">
// // //             <div className="absolute top-20 left-20 w-32 h-32 rounded-full bg-primary/30 blur-3xl"></div>
// // //             <div className="absolute bottom-20 right-20 w-40 h-40 rounded-full bg-secondary/40 blur-3xl"></div>
// // //           </div>
// // //         </div>
        
// // //         <div className="relative container mx-auto px-4 h-full flex items-center justify-center">
// // //           <div className="text-center text-white">
// // //             <h1 className="text-6xl md:text-7xl font-heading font-bold mb-6 tracking-tight drop-shadow-lg">
// // //               FEATURED BLOGS
// // //             </h1>
// // //             <p className="text-xl text-white/90 max-w-2xl mx-auto drop-shadow-md">
// // //               Insights, trends, and expert knowledge from the world of organic living and wellness
// // //             </p>
// // //           </div>
// // //         </div>
// // //       </section>

// // //       {/* Mission Statement */}
// // //       <section className="py-16 bg-secondary/20">
// // //         <div className="container mx-auto px-4">
// // //           <div className="max-w-4xl mx-auto text-center">
// // //             <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-border">
// // //               <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-4">
// // //                 OUR MISSION
// // //               </h2>
// // //               <p className="text-2xl md:text-3xl font-heading font-medium text-foreground italic leading-relaxed">
// // //                 "Inspire natural wellness and sustainable living through pure, organic products that nurture balance, enhance vitality, and celebrate the beauty of a healthy lifestyle."
// // //               </p>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </section>

// // //       {/* Featured Blogs Grid */}
// // //       <section className="py-20 bg-background">
// // //         <div className="container mx-auto px-4">
// // //           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
// // //             {loading ? (
// // //               <div className="col-span-full text-center text-muted-foreground">Loading blogs…</div>
// // //             ) : blogs.length === 0 ? (
// // //               <div className="col-span-full text-center text-muted-foreground">No blog posts found.</div>
// // //             ) : blogs.map((blog: any, index: number) => (
// // //               <article
// // //                 key={blog.id}
// // //                 className="group bg-card rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10"
// // //                 style={{ animationDelay: `${index * 100}ms` }}
// // //               >
// // //                 {/* Blog Image */}
// // //                 <div className="relative overflow-hidden aspect-video">
// // //                   <img
// // //                     src={blog.featured_image || organicImage}
// // //                     alt={blog.title}
// // //                     className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
// // //                   />
// // //                   <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
// // //                 </div>

// // //                 {/* Blog Content */}
// // //                 <div className="p-6">
// // //                   {/* Category Tag */}
// // //                   <div className="mb-4">
// // //                     <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-wider rounded-full">
// // //                       {blog.status?.toUpperCase() || 'PUBLISHED'}
// // //                     </span>
// // //                   </div>

// // //                   {/* Title */}
// // //                   <h3 className="text-xl font-heading font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
// // //                     {blog.title}
// // //                   </h3>

// // //                   {/* Description */}
// // //                   <p className="text-muted-foreground mb-4 leading-relaxed line-clamp-3">
// // //                     {blogContentToText(blog.excerpt || blog.content || "")}
// // //                   </p>

// // //                   {/* Meta Info */}
// // //                   <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
// // //                     <div className="flex items-center gap-1">
// // //                       <Calendar className="w-4 h-4" />
// // //                       <span>{blog.published_at ? new Date(blog.published_at).toLocaleDateString() : '-'}</span>
// // //                     </div>
// // //                   </div>

// // //                   {/* Read More Button */}
// // //                   <Button
// // //                     variant="outline"
// // //                     onClick={() => navigate(`/blog/${blog.id}`)}
// // //                     className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 group/btn"
// // //                   >
// // //                     <span className="relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-primary after:origin-bottom-right after:transition-transform after:duration-300 group-hover/btn:after:scale-x-100 group-hover/btn:after:origin-bottom-left">
// // //                       READ MORE
// // //                     </span>
// // //                     <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
// // //                   </Button>
// // //                 </div>
// // //               </article>
// // //             ))}
// // //           </div>
// // //         </div>
// // //       </section>

// // //       {/* Newsletter CTA */}
// // //       <section className="py-20 bg-secondary/10">
// // //         <div className="container mx-auto px-4">
// // //           <div className="max-w-4xl mx-auto text-center">
// // //             <h2 className="text-4xl font-heading font-bold text-foreground mb-4">
// // //               Stay Updated
// // //             </h2>
// // //             <p className="text-lg text-muted-foreground mb-8">
// // //               Get the latest organic living insights and wellness trends delivered to your inbox
// // //             </p>
// // //             <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
// // //               <input
// // //                 type="email"
// // //                 placeholder="Enter your email"
// // //                 className="flex-1 px-4 py-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
// // //               />
// // //               <Button className="px-8 py-3 bg-primary hover:bg-primary/90 text-primary-foreground">
// // //                 Subscribe
// // //               </Button>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </section>

// // //       <Footer />
// // //     </div>
// // //   );
// // // };

// // // export default FeaturedBlogs;

// // import { useEffect, useState } from "react";
// // import { Button } from "@/components/ui/button";
// // import { ArrowRight, Calendar } from "lucide-react";
// // import { useNavigate } from "react-router-dom";
// // import Header from "@/components/Header";
// // import Footer from "@/components/Footer";
// // import organicImage from "@/assets/organic.jpg";
// // import { buildApiUrl, API_CONFIG } from "@/lib/config";
// // import { blogContentToText } from "@/lib/blogContent";
// // import { blogUrlName } from "@/lib/slug";
// // import Blog from "@/assets/blog.jpeg";

// // const FeaturedBlogs = () => {
// //   const navigate = useNavigate();
// //   const [blogs, setBlogs] = useState<any[]>([]);
// //   const [loading, setLoading] = useState(true);

// //   useEffect(() => {
// //     const fetchBlogs = async () => {
// //       try {
// //         const res = await fetch(`${buildApiUrl(API_CONFIG.ENDPOINTS.BLOGS.LIST)}?page=1&limit=9&status=published`);
// //         const data = await res.json().catch(() => ({}));
// //         if (res.ok && data?.success) {
// //           setBlogs(data.data?.posts || []);
// //         } else {
// //           setBlogs([]);
// //         }
// //       } catch {
// //         setBlogs([]);
// //       } finally {
// //         setLoading(false);
// //       }
// //     };
// //     fetchBlogs();
// //   }, []);

// //   return (
// //     <div className="min-h-screen bg-background">
// //       <Header />

// //       {/* Hero Section */}
// //       <section className="relative h-[600px] overflow-hidden">
// //         <div className="absolute inset-0">
// //           {/* Background image */}
// //           <img
// //             src={organicImage}
// //             alt="Organic products and fresh vegetables"
// //             className="w-full h-full object-cover"
// //           />
// //           {/* Organic gradient overlay */}
// //           <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-secondary/30 to-primary/20"></div>
// //           {/* Subtle pattern overlay */}
// //           <div className="absolute inset-0 opacity-20">
// //             <div className="absolute top-20 left-20 w-32 h-32 rounded-full bg-primary/30 blur-3xl"></div>
// //             <div className="absolute bottom-20 right-20 w-40 h-40 rounded-full bg-secondary/40 blur-3xl"></div>
// //           </div>
// //         </div>
        
// //         <div className="relative container mx-auto px-4 h-full flex items-center justify-center">
// //           <div className="text-center text-white">
// //             <h1 className="text-6xl md:text-7xl font-heading font-bold mb-6 tracking-tight drop-shadow-lg">
// //               FEATURED BLOGS
// //             </h1>
// //             <p className="text-xl text-white/90 max-w-2xl mx-auto drop-shadow-md">
// //               Insights, trends, and expert knowledge from the world of organic living and wellness
// //             </p>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Mission Statement */}
// //       <section className="py-16 bg-secondary/20">
// //         <div className="container mx-auto px-4">
// //           <div className="max-w-4xl mx-auto text-center">
// //             <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-border">
// //               <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-4">
// //                 OUR MISSION
// //               </h2>
// //               <p className="text-2xl md:text-3xl font-heading font-medium text-foreground italic leading-relaxed">
// //                 "Inspire natural wellness and sustainable living through pure, organic products that nurture balance, enhance vitality, and celebrate the beauty of a healthy lifestyle."
// //               </p>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Featured Blogs Grid */}
// //       <section className="py-20 bg-background">
// //         <div className="container mx-auto px-4">
// //           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
// //             {loading ? (
// //               <div className="col-span-full text-center text-muted-foreground">Loading blogs…</div>
// //             ) : blogs.length === 0 ? (
// //               <div className="col-span-full text-center text-muted-foreground">No blog posts found.</div>
// //             ) : blogs.map((blog: any, index: number) => (
// //               <article
// //                 key={blog.id}
// //                 className="group bg-card rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10"
// //                 style={{ animationDelay: `${index * 100}ms` }}
// //               >
// //                 {/* Blog Image */}
// //                 <div className="relative overflow-hidden aspect-video">
// //                   <img
// //                     src={blog.featured_image || Blog}
// //                     alt={blog.title}
// //                     className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
// //                   />
// //                   <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
// //                 </div>

// //                 {/* Blog Content */}
// //                 <div className="p-6">
// //                   {/* Category Tag */}
// //                   <div className="mb-4">
// //                     <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-wider rounded-full">
// //                       {blog.status?.toUpperCase() || 'PUBLISHED'}
// //                     </span>
// //                   </div>

// //                   {/* Title */}
// //                   <h3 className="text-xl font-heading font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
// //                     {blog.title}
// //                   </h3>

// //                   {/* Description */}
// //                   <p className="text-muted-foreground mb-4 leading-relaxed line-clamp-3">
// //                     {blogContentToText(blog.excerpt || blog.content || "")}
// //                   </p>

// //                   {/* Meta Info */}
// //                   <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
// //                     <div className="flex items-center gap-1">
// //                       <Calendar className="w-4 h-4" />
// //                       <span>{blog.published_at ? new Date(blog.published_at).toLocaleDateString() : '-'}</span>
// //                     </div>
// //                   </div>

// //                   {/* Read More Button */}
// //                   <Button
// //                     variant="outline"
// //                     onClick={() => navigate(`/blog/${blogUrlName(blog)}`, { state: { id: blog.id } })}
// //                     className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 group/btn"
// //                   >
// //                     <span className="relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-primary after:origin-bottom-right after:transition-transform after:duration-300 group-hover/btn:after:scale-x-100 group-hover/btn:after:origin-bottom-left">
// //                       READ MORE
// //                     </span>
// //                     <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
// //                   </Button>
// //                 </div>
// //               </article>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Newsletter CTA */}
// //       <section className="py-20 bg-secondary/10">
// //         <div className="container mx-auto px-4">
// //           <div className="max-w-4xl mx-auto text-center">
// //             <h2 className="text-4xl font-heading font-bold text-foreground mb-4">
// //               Stay Updated
// //             </h2>
// //             <p className="text-lg text-muted-foreground mb-8">
// //               Get the latest organic living insights and wellness trends delivered to your inbox
// //             </p>
// //             <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
// //               <input
// //                 type="email"
// //                 placeholder="Enter your email"
// //                 className="flex-1 px-4 py-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
// //               />
// //               <Button className="px-8 py-3 bg-primary hover:bg-primary/90 text-primary-foreground">
// //                 Subscribe
// //               </Button>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       <Footer />
// //     </div>
// //   );
// // };

// // export default FeaturedBlogs;
// import { useEffect, useState } from "react";
// import { ArrowRight, Calendar, Clock } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import Header from "@/components/Header";
// import Footer from "@/components/Footer";
// import organicImage from "@/assets/organic.jpg";
// import { buildApiUrl, API_CONFIG } from "@/lib/config";
// import { blogContentToText } from "@/lib/blogContent";
// import { blogUrlName } from "@/lib/slug";
// import Blog from "@/assets/blog.jpeg";
// import BlogHero from "@/assets/bloghome.png";

// /* ---------------- helpers ---------------- */

// const formatDate = (blog: any) => {
//   if (!blog?.published_at) return null;
//   const d = new Date(blog.published_at);
//   if (isNaN(d.getTime())) return null;
//   return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
// };

// const getExcerpt = (blog: any) => blogContentToText(blog?.excerpt || blog?.content || "");

// const getReadTime = (blog: any) => {
//   if (blog?.read_time) return `${blog.read_time} min read`;
//   const words = blogContentToText(blog?.content || "")
//     .trim()
//     .split(/\s+/)
//     .filter(Boolean).length;
//   return words ? `${Math.max(1, Math.round(words / 220))} min read` : null;
// };

// const getCategory = (blog: any): string | null => {
//   if (typeof blog?.category === "string") return blog.category;
//   return blog?.category?.name || null;
// };

// /* ---------------- skeleton ---------------- */

// const CardSkeleton = () => (
//   <div className="overflow-hidden rounded-2xl border border-border bg-card">
//     <div className="aspect-[16/10] animate-pulse bg-muted" />
//     <div className="space-y-3 p-5 sm:p-6">
//       <div className="h-3 w-20 animate-pulse rounded bg-muted" />
//       <div className="h-5 w-4/5 animate-pulse rounded bg-muted" />
//       <div className="h-4 w-full animate-pulse rounded bg-muted" />
//       <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
//     </div>
//   </div>
// );

// /* ---------------- page ---------------- */

// const FeaturedBlogs = () => {
//   const navigate = useNavigate();
//   const [blogs, setBlogs] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchBlogs = async () => {
//       try {
//         const res = await fetch(
//           `${buildApiUrl(API_CONFIG.ENDPOINTS.BLOGS.LIST)}?page=1&limit=9&status=published`
//         );
//         const data = await res.json().catch(() => ({}));
//         if (res.ok && data?.success) {
//           setBlogs(data.data?.posts || []);
//         } else {
//           setBlogs([]);
//         }
//       } catch {
//         setBlogs([]);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchBlogs();
//   }, []);

//   const openBlog = (blog: any) =>
//     navigate(`/blog/${blogUrlName(blog)}`, { state: { id: blog.id } });

//   return (
//     <div className="min-h-screen overflow-x-hidden bg-background">
//       <Header />

//       {/* ---------- Hero (no gradients) ---------- */}
//       <section className="relative flex min-h-[340px] items-center overflow-hidden bg-muted sm:min-h-[420px] lg:min-h-[500px]">
//         <img
//           src={BlogHero}
//           alt="Organic products and fresh vegetables"
//           className="absolute inset-0 h-full w-full object-cover object-center"
//         />
//         {/* Flat, even tint so the white text stays readable */}
//         <div className="absolute inset-0 bg-black/45" />

//         <div className="relative w-full">
//           <div className="container mx-auto px-4 py-16 text-center sm:py-20">
//             <h1 className="mb-4 font-heading text-4xl font-bold tracking-tight text-white sm:mb-5 sm:text-5xl lg:text-6xl">
//               Featured Blogs
//             </h1>
//             <p className="mx-auto max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg lg:text-xl">
//               Insights, trends, and expert knowledge from the world of organic living and wellness.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* ---------- Mission ---------- */}
//       <section className="border-b border-border py-12 sm:py-16">
//         <div className="container mx-auto px-4">
//           <div className="mx-auto max-w-3xl text-center">
//             <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-primary sm:text-sm">
//               Our Mission
//             </h2>
//             <p className="font-heading text-lg font-medium italic leading-relaxed text-foreground sm:text-2xl lg:text-[1.75rem]">
//               “Inspire natural wellness and sustainable living through pure, organic products that nurture
//               balance, enhance vitality, and celebrate the beauty of a healthy lifestyle.”
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* ---------- Blog grid ---------- */}
//       <section className="py-12 sm:py-16 lg:py-20">
//         <div className="container mx-auto px-4">
//           <div className="mb-8 text-center sm:mb-12">
//             <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
//               Latest Articles
//             </h2>
//             <p className="mt-2 text-sm text-muted-foreground sm:text-base">
//               Fresh reads on organic living, nutrition and wellness.
//             </p>
//           </div>

//           {loading ? (
//             <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
//               {[0, 1, 2].map((i) => (
//                 <CardSkeleton key={i} />
//               ))}
//             </div>
//           ) : blogs.length === 0 ? (
//             <div className="rounded-2xl border border-dashed border-border px-6 py-16 text-center">
//               <h3 className="mb-2 font-heading text-xl font-semibold text-foreground">No articles yet</h3>
//               <p className="text-sm text-muted-foreground">We're working on new stories. Check back soon.</p>
//             </div>
//           ) : (
//             <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
//               {blogs.map((blog: any) => {
//                 const category = getCategory(blog);
//                 const date = formatDate(blog);
//                 const readTime = getReadTime(blog);

//                 return (
//                   <article
//                     key={blog.id}
//                     role="link"
//                     tabIndex={0}
//                     aria-label={blog.title}
//                     onClick={() => openBlog(blog)}
//                     onKeyDown={(e) => {
//                       if (e.key === "Enter" || e.key === " ") {
//                         e.preventDefault();
//                         openBlog(blog);
//                       }
//                     }}
//                     className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
//                   >
//                     {/* Image */}
//                     <div className="aspect-[16/10] overflow-hidden bg-muted">
//                       <img
//                         src={blog.featured_image || Blog}
//                         alt={blog.title}
//                         loading="lazy"
//                         className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
//                       />
//                     </div>

//                     {/* Content */}
//                     <div className="flex flex-1 flex-col p-5 sm:p-6">
//                       {category && (
//                         <span className="mb-3 self-start rounded-full bg-primary/10 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-primary sm:text-xs">
//                           {category}
//                         </span>
//                       )}

//                       <h3 className="mb-2 line-clamp-2 font-heading text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-primary sm:text-xl">
//                         {blog.title}
//                       </h3>

//                       <p className="mb-5 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
//                         {getExcerpt(blog)}
//                       </p>

//                       {/* Footer */}
//                       <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-4">
//                         <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground sm:text-sm">
//                           {date && (
//                             <span className="flex items-center gap-1.5">
//                               <Calendar className="h-3.5 w-3.5" />
//                               {date}
//                             </span>
//                           )}
//                           {readTime && (
//                             <span className="flex items-center gap-1.5">
//                               <Clock className="h-3.5 w-3.5" />
//                               {readTime}
//                             </span>
//                           )}
//                         </div>
//                         <span className="flex shrink-0 items-center gap-1 text-sm font-semibold text-primary">
//                           Read
//                           <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
//                         </span>
//                       </div>
//                     </div>
//                   </article>
//                 );
//               })}
//             </div>
//           )}
//         </div>
//       </section>

//       <Footer />
//     </div>
//   );
// };

// export default FeaturedBlogs;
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