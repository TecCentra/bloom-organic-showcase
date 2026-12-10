// // // // // import { useEffect, useState } from "react";
// // // // // import { Button } from "@/components/ui/button";
// // // // // import { ArrowLeft, Calendar, Share2, Heart } from "lucide-react";
// // // // // import { useParams, useNavigate } from "react-router-dom";
// // // // // import Header from "@/components/Header";
// // // // // import Footer from "@/components/Footer";
// // // // // import { buildApiUrl, API_CONFIG } from "@/lib/config";
// // // // // import { sanitizeBlogHtml } from "@/lib/blogContent";

// // // // // const BlogDetail = () => {
// // // // //   const { id } = useParams();
// // // // //   const navigate = useNavigate();
// // // // //   const [apiBlog, setApiBlog] = useState<any | null>(null);
// // // // //   const [loading, setLoading] = useState(true);

// // // // //   // Mock blog data - in a real app, this would come from an API
// // // // //   const blogData = {
// // // // //     "organic-gardening-tips": {
// // // // //       id: "organic-gardening-tips",
// // // // //       title: "Organic Gardening Tips",
// // // // //       category: "GARDENING",
// // // // //       description: "Learn essential techniques for growing your own organic vegetables and herbs at home.",
// // // // //       date: "March 15, 2024",
// // // // //       readTime: "5 min read",
// // // // //       author: "Sarah Green",
// // // // //       image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&h=600&fit=crop&crop=center",
// // // // //       content: `
// // // // //         <p>Organic gardening is more than just avoiding synthetic pesticides and fertilizers. It's about creating a sustainable ecosystem in your own backyard that works in harmony with nature.</p>
        
// // // // //         <h2>Getting Started with Organic Gardening</h2>
// // // // //         <p>Before you plant your first seed, it's important to understand your soil. Healthy soil is the foundation of any successful organic garden. Start by testing your soil's pH levels and nutrient content. Most vegetables prefer a slightly acidic soil with a pH between 6.0 and 7.0.</p>
        
// // // // //         <h2>Essential Organic Techniques</h2>
// // // // //         <p>Composting is one of the most important practices in organic gardening. Create your own compost using kitchen scraps, yard waste, and other organic materials. This not only reduces waste but also provides your plants with rich, nutrient-dense soil.</p>
        
// // // // //         <p>Companion planting is another key technique. Certain plants grow better together, helping each other by repelling pests, improving soil nutrients, or providing shade. For example, planting marigolds near tomatoes can help deter harmful insects.</p>
        
// // // // //         <h2>Natural Pest Control</h2>
// // // // //         <p>Instead of reaching for chemical pesticides, try natural alternatives. Neem oil, diatomaceous earth, and beneficial insects like ladybugs can help control pest populations without harming your plants or the environment.</p>
        
// // // // //         <h2>Water Conservation</h2>
// // // // //         <p>Efficient watering is crucial for organic gardens. Use drip irrigation systems or soaker hoses to deliver water directly to plant roots, reducing waste and preventing fungal diseases.</p>
// // // // //       `,
// // // // //       tags: ["gardening", "organic", "sustainability", "vegetables", "composting"]
// // // // //     },
// // // // //     "superfood-nutrition": {
// // // // //       id: "superfood-nutrition",
// // // // //       title: "Superfood Nutrition Guide",
// // // // //       category: "NUTRITION",
// // // // //       description: "Discover the power of superfoods and how to incorporate them into your daily diet.",
// // // // //       date: "March 12, 2024",
// // // // //       readTime: "7 min read",
// // // // //       author: "Dr. Michael Chen",
// // // // //       image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1200&h=600&fit=crop&crop=center",
// // // // //       content: `
// // // // //         <p>Superfoods are nutrient-dense foods that offer exceptional health benefits. They're packed with vitamins, minerals, antioxidants, and other compounds that can boost your overall well-being.</p>
        
// // // // //         <h2>What Makes a Food "Super"?</h2>
// // // // //         <p>Superfoods are characterized by their high nutrient density relative to their caloric content. They typically contain high levels of antioxidants, healthy fats, fiber, and phytochemicals that support various bodily functions.</p>
        
// // // // //         <h2>Top Superfoods to Include</h2>
// // // // //         <p>Berries, especially blueberries and acai berries, are rich in antioxidants that fight free radicals. Leafy greens like kale and spinach provide essential vitamins and minerals. Nuts and seeds offer healthy fats and protein.</p>
        
// // // // //         <h2>Incorporating Superfoods Daily</h2>
// // // // //         <p>Start your day with a smoothie bowl topped with berries and chia seeds. Add leafy greens to your salads and sandwiches. Snack on nuts and seeds throughout the day for sustained energy.</p>
// // // // //       `,
// // // // //       tags: ["nutrition", "superfoods", "health", "antioxidants", "wellness"]
// // // // //     },
// // // // //     "sustainable-farming": {
// // // // //       id: "sustainable-farming",
// // // // //       title: "Sustainable Farming Practices",
// // // // //       category: "SUSTAINABILITY",
// // // // //       description: "Explore eco-friendly farming methods that protect our planet while producing quality food.",
// // // // //       date: "March 10, 2024",
// // // // //       readTime: "6 min read",
// // // // //       author: "Emma Rodriguez",
// // // // //       image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1200&h=600&fit=crop&crop=center",
// // // // //       content: `
// // // // //         <p>Sustainable farming is about meeting today's food needs without compromising the ability of future generations to meet their own needs. It's a holistic approach that considers environmental, social, and economic factors.</p>
        
// // // // //         <h2>Key Principles of Sustainable Farming</h2>
// // // // //         <p>Soil health is paramount in sustainable farming. Practices like crop rotation, cover cropping, and reduced tillage help maintain soil structure and fertility while preventing erosion.</p>
        
// // // // //         <h2>Water Management</h2>
// // // // //         <p>Efficient water use through drip irrigation, rainwater harvesting, and proper drainage systems helps conserve this precious resource while ensuring crops get the water they need.</p>
        
// // // // //         <h2>Biodiversity and Ecosystem Health</h2>
// // // // //         <p>Maintaining diverse ecosystems on farms supports beneficial insects, birds, and other wildlife while naturally controlling pests and diseases.</p>
// // // // //       `,
// // // // //       tags: ["farming", "sustainability", "environment", "biodiversity", "conservation"]
// // // // //     },
// // // // //     "organic-cooking-basics": {
// // // // //       id: "organic-cooking-basics",
// // // // //       title: "Organic Cooking Basics",
// // // // //       category: "COOKING",
// // // // //       description: "Master the fundamentals of cooking with organic ingredients for maximum flavor and nutrition.",
// // // // //       date: "March 8, 2024",
// // // // //       readTime: "8 min read",
// // // // //       author: "Chef Maria Santos",
// // // // //       image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=600&fit=crop&crop=center",
// // // // //       content: `
// // // // //         <p>Cooking with organic ingredients isn't just about health benefits—it's about experiencing the true flavors of food as nature intended. Organic produce often has more intense, complex flavors than conventionally grown alternatives.</p>
        
// // // // //         <h2>Selecting Quality Organic Ingredients</h2>
// // // // //         <p>Look for vibrant colors, firm textures, and fresh aromas when selecting organic produce. Seasonal ingredients typically offer the best flavor and nutritional value.</p>
        
// // // // //         <h2>Cooking Techniques for Organic Foods</h2>
// // // // //         <p>Gentle cooking methods like steaming, roasting, and sautéing help preserve the nutrients and natural flavors of organic ingredients. Avoid overcooking to maintain texture and taste.</p>
        
// // // // //         <h2>Building Flavor Profiles</h2>
// // // // //         <p>Use fresh herbs, spices, and aromatics to enhance the natural flavors of organic ingredients. Simple preparations often highlight the quality of organic produce best.</p>
// // // // //       `,
// // // // //       tags: ["cooking", "organic", "flavor", "nutrition", "techniques"]
// // // // //     },
// // // // //     "wellness-trends": {
// // // // //       id: "wellness-trends",
// // // // //       title: "Organic Wellness Trends",
// // // // //       category: "WELLNESS",
// // // // //       description: "Exploring the latest trends in organic living and sustainable wellness practices.",
// // // // //       date: "March 5, 2024",
// // // // //       readTime: "4 min read",
// // // // //       author: "Dr. Lisa Thompson",
// // // // //       image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&h=600&fit=crop&crop=center",
// // // // //       content: `
// // // // //         <p>The wellness industry is evolving rapidly, with more people embracing organic and sustainable approaches to health and well-being. These trends reflect a growing awareness of the connection between personal health and environmental health.</p>
        
// // // // //         <h2>Plant-Based Nutrition</h2>
// // // // //         <p>More people are adopting plant-based diets, recognizing the health and environmental benefits of reducing animal product consumption.</p>
        
// // // // //         <h2>Mindful Eating</h2>
// // // // //         <p>The practice of mindful eating encourages people to slow down, savor their food, and develop a deeper connection with what they consume.</p>
        
// // // // //         <h2>Natural Skincare and Beauty</h2>
// // // // //         <p>Consumers are increasingly choosing organic and natural beauty products, avoiding harsh chemicals and synthetic ingredients.</p>
// // // // //       `,
// // // // //       tags: ["wellness", "trends", "health", "sustainability", "lifestyle"]
// // // // //     },
// // // // //     "sustainable-living-guide": {
// // // // //       id: "sustainable-living-guide",
// // // // //       title: "Sustainable Living Guide",
// // // // //       category: "LIFESTYLE",
// // // // //       description: "A comprehensive guide to adopting sustainable practices in your daily life.",
// // // // //       date: "March 3, 2024",
// // // // //       readTime: "9 min read",
// // // // //       author: "Alex Johnson",
// // // // //       image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&h=600&fit=crop&crop=center",
// // // // //       content: `
// // // // //         <p>Sustainable living is about making conscious choices that reduce your environmental impact while improving your quality of life. It's not about perfection, but about progress and making better choices every day.</p>
        
// // // // //         <h2>Reduce, Reuse, Recycle</h2>
// // // // //         <p>The classic three R's are still the foundation of sustainable living. Focus on reducing consumption, reusing items whenever possible, and recycling properly.</p>
        
// // // // //         <h2>Energy Conservation</h2>
// // // // //         <p>Simple changes like switching to LED bulbs, using programmable thermostats, and unplugging electronics can significantly reduce your energy consumption.</p>
        
// // // // //         <h2>Waste Reduction</h2>
// // // // //         <p>Composting food scraps, using reusable containers, and buying in bulk can help minimize waste in your daily life.</p>
        
// // // // //         <h2>Transportation Choices</h2>
// // // // //         <p>Walking, biking, carpooling, or using public transportation reduces your carbon footprint while often saving money and improving your health.</p>
// // // // //       `,
// // // // //       tags: ["sustainability", "lifestyle", "environment", "conservation", "green-living"]
// // // // //     }
// // // // //   };

// // // // //   useEffect(() => {
// // // // //     const fetchBlog = async () => {
// // // // //       if (!id) return setLoading(false);
// // // // //       try {
// // // // //         const res = await fetch(`${buildApiUrl(API_CONFIG.ENDPOINTS.BLOGS.DETAIL)}/${id}`);
// // // // //         const data = await res.json().catch(() => ({}));
// // // // //         if (res.ok && data?.success) {
// // // // //           setApiBlog(data.data);
// // // // //         } else {
// // // // //           setApiBlog(null);
// // // // //         }
// // // // //       } catch {
// // // // //         setApiBlog(null);
// // // // //       } finally {
// // // // //         setLoading(false);
// // // // //       }
// // // // //     };
// // // // //     fetchBlog();
// // // // //   }, [id]);

// // // // //   const blogFromMock = blogData[id as keyof typeof blogData];
// // // // //   const blog = apiBlog || blogFromMock;

// // // // //   if (loading) {
// // // // //     return (
// // // // //       <div className="min-h-screen bg-background">
// // // // //         <Header />
// // // // //         <div className="container mx-auto px-4 py-20 text-center">
// // // // //           <h1 className="text-4xl font-heading font-bold text-foreground mb-4">Loading…</h1>
// // // // //         </div>
// // // // //         <Footer />
// // // // //       </div>
// // // // //     );
// // // // //   }

// // // // //   if (!blog) {
// // // // //     return (
// // // // //       <div className="min-h-screen bg-background">
// // // // //         <Header />
// // // // //         <div className="container mx-auto px-4 py-20 text-center">
// // // // //           <h1 className="text-4xl font-heading font-bold text-foreground mb-4">Blog Not Found</h1>
// // // // //           <p className="text-muted-foreground mb-8">The blog post you're looking for doesn't exist.</p>
// // // // //           <Button onClick={() => navigate('/blogs')} className="bg-primary hover:bg-primary/90">
// // // // //             <ArrowLeft className="w-4 h-4 mr-2" />
// // // // //             Back to Blogs
// // // // //           </Button>
// // // // //         </div>
// // // // //         <Footer />
// // // // //       </div>
// // // // //     );
// // // // //   }

// // // // //   return (
// // // // //     <div className="min-h-screen bg-background">
// // // // //       <Header />

// // // // //       {/* Hero Section */}
// // // // //       <section className="relative h-[500px] overflow-hidden">
// // // // //         <div className="absolute inset-0">
// // // // //           <img
// // // // //             src={(blog as any)?.featured_image || (blog as any)?.image || "https://via.placeholder.com/1200x600"}
// // // // //             alt={blog.title}
// // // // //             className="w-full h-full object-cover"
// // // // //           />
// // // // //           <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent"></div>
// // // // //         </div>
        
// // // // //         <div className="relative container mx-auto px-4 h-full flex items-end pb-12">
// // // // //           <div className="max-w-4xl">
// // // // //             <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4 drop-shadow-lg">
// // // // //               {blog.title}
// // // // //             </h1>
// // // // //             <div className="flex items-center gap-6 text-sm text-muted-foreground">
// // // // //               <div className="flex items-center gap-2">
// // // // //                 <Calendar className="w-4 h-4" />
// // // // //                 <span>{(blog as any)?.published_at ? new Date((blog as any).published_at).toLocaleDateString() : '-'}</span>
// // // // //               </div>
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>
// // // // //       </section>

// // // // //       {/* Article Content */}
// // // // //       <article className="py-16">
// // // // //         <div className="container mx-auto px-4">
// // // // //           <div className="max-w-4xl mx-auto">
// // // // //             <div className="mx-auto max-w-3xl text-lg leading-8 text-foreground [&_blockquote]:my-6 [&_blockquote]:border-l-4 [&_blockquote]:border-primary [&_blockquote]:pl-5 [&_h1]:mb-6 [&_h1]:mt-10 [&_h1]:text-4xl [&_h1]:font-bold [&_h2]:mb-4 [&_h2]:mt-10 [&_h2]:text-3xl [&_h2]:font-bold [&_h3]:mb-3 [&_h3]:mt-8 [&_h3]:text-2xl [&_h3]:font-semibold [&_li]:my-2 [&_ol]:my-6 [&_ol]:list-decimal [&_ol]:pl-8 [&_p]:mb-6 [&_b]:font-bold [&_strong]:font-bold [&_ul]:my-6 [&_ul]:list-disc [&_ul]:pl-8">
// // // // //               <div dangerouslySetInnerHTML={{ __html: sanitizeBlogHtml((blog as any)?.content || (blog as any)?.structured_content?.content || '') }} />
// // // // //             </div>

// // // // //             {/* Tags */}
// // // // //             {(Array.isArray((blog as any)?.tags) && (blog as any).tags.length > 0) && (
// // // // //               <div className="mt-12 pt-8 border-t border-border">
// // // // //                 <h3 className="text-lg font-semibold text-foreground mb-4">Tags</h3>
// // // // //                 <div className="flex flex-wrap gap-2">
// // // // //                   {(blog as any).tags.map((tag: string) => (
// // // // //                     <span
// // // // //                       key={tag}
// // // // //                       className="px-3 py-1 bg-secondary text-secondary-foreground text-sm rounded-full"
// // // // //                     >
// // // // //                       #{tag}
// // // // //                     </span>
// // // // //                   ))}
// // // // //                 </div>
// // // // //               </div>
// // // // //             )}

// // // // //             {/* Action Buttons */}
// // // // //             <div className="mt-12 flex flex-col sm:flex-row gap-4">
// // // // //               <Button
// // // // //                 onClick={() => navigate('/blogs')}
// // // // //                 variant="outline"
// // // // //                 className="flex items-center gap-2"
// // // // //               >
// // // // //                 <ArrowLeft className="w-4 h-4" />
// // // // //                 Back to Blogs
// // // // //               </Button>
// // // // //               <Button
// // // // //                 variant="outline"
// // // // //                 className="flex items-center gap-2"
// // // // //               >
// // // // //                 <Share2 className="w-4 h-4" />
// // // // //                 Share Article
// // // // //               </Button>
// // // // //               <Button
// // // // //                 variant="outline"
// // // // //                 className="flex items-center gap-2"
// // // // //               >
// // // // //                 <Heart className="w-4 h-4" />
// // // // //                 Save for Later
// // // // //               </Button>
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>
// // // // //       </article>

// // // // //       <Footer />
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default BlogDetail;
// // // // import { useEffect, useRef, useState } from "react";
// // // // import { Button } from "@/components/ui/button";
// // // // import { ArrowLeft, Calendar, Share2, Heart } from "lucide-react";
// // // // import { useParams, useNavigate, useLocation } from "react-router-dom";
// // // // import Header from "@/components/Header";
// // // // import Footer from "@/components/Footer";
// // // // import { buildApiUrl, API_CONFIG } from "@/lib/config";
// // // // import { sanitizeBlogHtml } from "@/lib/blogContent";
// // // // import { blogUrlName, matchesBlog } from "@/lib/slug";
// // // // import shilajit from "@/assets/blog.jpeg";

// // // // // Mock blog data - used as a fallback when the API has no matching post
// // // // const blogData = {
// // // //   "organic-gardening-tips": {
// // // //     id: "organic-gardening-tips",
// // // //     slug: "organic-gardening-tips",
// // // //     title: "Organic Gardening Tips",
// // // //     category: "GARDENING",
// // // //     description: "Learn essential techniques for growing your own organic vegetables and herbs at home.",
// // // //     date: "March 15, 2024",
// // // //     readTime: "5 min read",
// // // //     author: "Sarah Green",
// // // //     image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&h=600&fit=crop&crop=center",
// // // //     content: `
// // // //       <p>Organic gardening is more than just avoiding synthetic pesticides and fertilizers. It's about creating a sustainable ecosystem in your own backyard that works in harmony with nature.</p>
// // // //       <h2>Getting Started with Organic Gardening</h2>
// // // //       <p>Before you plant your first seed, it's important to understand your soil. Healthy soil is the foundation of any successful organic garden. Start by testing your soil's pH levels and nutrient content. Most vegetables prefer a slightly acidic soil with a pH between 6.0 and 7.0.</p>
// // // //       <h2>Essential Organic Techniques</h2>
// // // //       <p>Composting is one of the most important practices in organic gardening. Create your own compost using kitchen scraps, yard waste, and other organic materials. This not only reduces waste but also provides your plants with rich, nutrient-dense soil.</p>
// // // //       <p>Companion planting is another key technique. Certain plants grow better together, helping each other by repelling pests, improving soil nutrients, or providing shade. For example, planting marigolds near tomatoes can help deter harmful insects.</p>
// // // //       <h2>Natural Pest Control</h2>
// // // //       <p>Instead of reaching for chemical pesticides, try natural alternatives. Neem oil, diatomaceous earth, and beneficial insects like ladybugs can help control pest populations without harming your plants or the environment.</p>
// // // //       <h2>Water Conservation</h2>
// // // //       <p>Efficient watering is crucial for organic gardens. Use drip irrigation systems or soaker hoses to deliver water directly to plant roots, reducing waste and preventing fungal diseases.</p>
// // // //     `,
// // // //     tags: ["gardening", "organic", "sustainability", "vegetables", "composting"]
// // // //   },
// // // //   "superfood-nutrition": {
// // // //     id: "superfood-nutrition",
// // // //     slug: "superfood-nutrition",
// // // //     title: "Superfood Nutrition Guide",
// // // //     category: "NUTRITION",
// // // //     description: "Discover the power of superfoods and how to incorporate them into your daily diet.",
// // // //     date: "March 12, 2024",
// // // //     readTime: "7 min read",
// // // //     author: "Dr. Michael Chen",
// // // //     image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1200&h=600&fit=crop&crop=center",
// // // //     content: `
// // // //       <p>Superfoods are nutrient-dense foods that offer exceptional health benefits. They're packed with vitamins, minerals, antioxidants, and other compounds that can boost your overall well-being.</p>
// // // //       <h2>What Makes a Food "Super"?</h2>
// // // //       <p>Superfoods are characterized by their high nutrient density relative to their caloric content. They typically contain high levels of antioxidants, healthy fats, fiber, and phytochemicals that support various bodily functions.</p>
// // // //       <h2>Top Superfoods to Include</h2>
// // // //       <p>Berries, especially blueberries and acai berries, are rich in antioxidants that fight free radicals. Leafy greens like kale and spinach provide essential vitamins and minerals. Nuts and seeds offer healthy fats and protein.</p>
// // // //       <h2>Incorporating Superfoods Daily</h2>
// // // //       <p>Start your day with a smoothie bowl topped with berries and chia seeds. Add leafy greens to your salads and sandwiches. Snack on nuts and seeds throughout the day for sustained energy.</p>
// // // //     `,
// // // //     tags: ["nutrition", "superfoods", "health", "antioxidants", "wellness"]
// // // //   },
// // // //   "sustainable-farming": {
// // // //     id: "sustainable-farming",
// // // //     slug: "sustainable-farming",
// // // //     title: "Sustainable Farming Practices",
// // // //     category: "SUSTAINABILITY",
// // // //     description: "Explore eco-friendly farming methods that protect our planet while producing quality food.",
// // // //     date: "March 10, 2024",
// // // //     readTime: "6 min read",
// // // //     author: "Emma Rodriguez",
// // // //     image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1200&h=600&fit=crop&crop=center",
// // // //     content: `
// // // //       <p>Sustainable farming is about meeting today's food needs without compromising the ability of future generations to meet their own needs. It's a holistic approach that considers environmental, social, and economic factors.</p>
// // // //       <h2>Key Principles of Sustainable Farming</h2>
// // // //       <p>Soil health is paramount in sustainable farming. Practices like crop rotation, cover cropping, and reduced tillage help maintain soil structure and fertility while preventing erosion.</p>
// // // //       <h2>Water Management</h2>
// // // //       <p>Efficient water use through drip irrigation, rainwater harvesting, and proper drainage systems helps conserve this precious resource while ensuring crops get the water they need.</p>
// // // //       <h2>Biodiversity and Ecosystem Health</h2>
// // // //       <p>Maintaining diverse ecosystems on farms supports beneficial insects, birds, and other wildlife while naturally controlling pests and diseases.</p>
// // // //     `,
// // // //     tags: ["farming", "sustainability", "environment", "biodiversity", "conservation"]
// // // //   },
// // // //   "organic-cooking-basics": {
// // // //     id: "organic-cooking-basics",
// // // //     slug: "organic-cooking-basics",
// // // //     title: "Organic Cooking Basics",
// // // //     category: "COOKING",
// // // //     description: "Master the fundamentals of cooking with organic ingredients for maximum flavor and nutrition.",
// // // //     date: "March 8, 2024",
// // // //     readTime: "8 min read",
// // // //     author: "Chef Maria Santos",
// // // //     image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=600&fit=crop&crop=center",
// // // //     content: `
// // // //       <p>Cooking with organic ingredients isn't just about health benefits—it's about experiencing the true flavors of food as nature intended. Organic produce often has more intense, complex flavors than conventionally grown alternatives.</p>
// // // //       <h2>Selecting Quality Organic Ingredients</h2>
// // // //       <p>Look for vibrant colors, firm textures, and fresh aromas when selecting organic produce. Seasonal ingredients typically offer the best flavor and nutritional value.</p>
// // // //       <h2>Cooking Techniques for Organic Foods</h2>
// // // //       <p>Gentle cooking methods like steaming, roasting, and sautéing help preserve the nutrients and natural flavors of organic ingredients. Avoid overcooking to maintain texture and taste.</p>
// // // //       <h2>Building Flavor Profiles</h2>
// // // //       <p>Use fresh herbs, spices, and aromatics to enhance the natural flavors of organic ingredients. Simple preparations often highlight the quality of organic produce best.</p>
// // // //     `,
// // // //     tags: ["cooking", "organic", "flavor", "nutrition", "techniques"]
// // // //   },
// // // //   "wellness-trends": {
// // // //     id: "wellness-trends",
// // // //     slug: "wellness-trends",
// // // //     title: "Organic Wellness Trends",
// // // //     category: "WELLNESS",
// // // //     description: "Exploring the latest trends in organic living and sustainable wellness practices.",
// // // //     date: "March 5, 2024",
// // // //     readTime: "4 min read",
// // // //     author: "Dr. Lisa Thompson",
// // // //     image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&h=600&fit=crop&crop=center",
// // // //     content: `
// // // //       <p>The wellness industry is evolving rapidly, with more people embracing organic and sustainable approaches to health and well-being. These trends reflect a growing awareness of the connection between personal health and environmental health.</p>
// // // //       <h2>Plant-Based Nutrition</h2>
// // // //       <p>More people are adopting plant-based diets, recognizing the health and environmental benefits of reducing animal product consumption.</p>
// // // //       <h2>Mindful Eating</h2>
// // // //       <p>The practice of mindful eating encourages people to slow down, savor their food, and develop a deeper connection with what they consume.</p>
// // // //       <h2>Natural Skincare and Beauty</h2>
// // // //       <p>Consumers are increasingly choosing organic and natural beauty products, avoiding harsh chemicals and synthetic ingredients.</p>
// // // //     `,
// // // //     tags: ["wellness", "trends", "health", "sustainability", "lifestyle"]
// // // //   },
// // // //   "sustainable-living-guide": {
// // // //     id: "sustainable-living-guide",
// // // //     slug: "sustainable-living-guide",
// // // //     title: "Sustainable Living Guide",
// // // //     category: "LIFESTYLE",
// // // //     description: "A comprehensive guide to adopting sustainable practices in your daily life.",
// // // //     date: "March 3, 2024",
// // // //     readTime: "9 min read",
// // // //     author: "Alex Johnson",
// // // //     image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&h=600&fit=crop&crop=center",
// // // //     content: `
// // // //       <p>Sustainable living is about making conscious choices that reduce your environmental impact while improving your quality of life. It's not about perfection, but about progress and making better choices every day.</p>
// // // //       <h2>Reduce, Reuse, Recycle</h2>
// // // //       <p>The classic three R's are still the foundation of sustainable living. Focus on reducing consumption, reusing items whenever possible, and recycling properly.</p>
// // // //       <h2>Energy Conservation</h2>
// // // //       <p>Simple changes like switching to LED bulbs, using programmable thermostats, and unplugging electronics can significantly reduce your energy consumption.</p>
// // // //       <h2>Waste Reduction</h2>
// // // //       <p>Composting food scraps, using reusable containers, and buying in bulk can help minimize waste in your daily life.</p>
// // // //       <h2>Transportation Choices</h2>
// // // //       <p>Walking, biking, carpooling, or using public transportation reduces your carbon footprint while often saving money and improving your health.</p>
// // // //     `,
// // // //     tags: ["sustainability", "lifestyle", "environment", "conservation", "green-living"]
// // // //   }
// // // // };

// // // // const formatDate = (blog: any) => {
// // // //   if (blog?.published_at) {
// // // //     const d = new Date(blog.published_at);
// // // //     if (!isNaN(d.getTime())) {
// // // //       return d.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
// // // //     }
// // // //   }
// // // //   return blog?.date || "-";
// // // // };

// // // // // Fetch one post by id (or exact slug) from the existing detail endpoint
// // // // const fetchById = async (idOrSlug: string) => {
// // // //   try {
// // // //     const res = await fetch(
// // // //       `${buildApiUrl(API_CONFIG.ENDPOINTS.BLOGS.DETAIL)}/${encodeURIComponent(idOrSlug)}`
// // // //     );
// // // //     const data = await res.json().catch(() => ({}));
// // // //     if (res.ok && data?.success && data?.data && !Array.isArray(data.data)) {
// // // //       return data.data;
// // // //     }
// // // //   } catch {
// // // //     /* ignore */
// // // //   }
// // // //   return null;
// // // // };

// // // // // Refresh / shared link: find the post in the published list by its URL name
// // // // const findInList = async (urlName: string) => {
// // // //   try {
// // // //     const res = await fetch(
// // // //       `${buildApiUrl(API_CONFIG.ENDPOINTS.BLOGS.LIST)}?page=1&limit=100&status=published`
// // // //     );
// // // //     const data = await res.json().catch(() => ({}));
// // // //     if (res.ok && data?.success) {
// // // //       const posts: any[] = data.data?.posts || [];
// // // //       return posts.find((p) => matchesBlog(p, urlName)) || null;
// // // //     }
// // // //   } catch {
// // // //     /* ignore */
// // // //   }
// // // //   return null;
// // // // };

// // // // const BlogDetail = () => {
// // // //   const { slug } = useParams<{ slug: string }>();
// // // //   const navigate = useNavigate();
// // // //   const location = useLocation();
// // // //   const stateId: string | undefined = (location.state as any)?.id;

// // // //   const [apiBlog, setApiBlog] = useState<any | null>(null);
// // // //   const [loading, setLoading] = useState(true);
// // // //   const currentBlog = useRef<any | null>(null);

// // // //   useEffect(() => {
// // // //     let cancelled = false;

// // // //     const load = async () => {
// // // //       if (!slug) {
// // // //         setLoading(false);
// // // //         return;
// // // //       }

// // // //       // Mock posts don't need the API
// // // //       if (slug in blogData) {
// // // //         setApiBlog(null);
// // // //         setLoading(false);
// // // //         return;
// // // //       }

// // // //       // Already showing this post (e.g. after the URL was tidied) — skip refetch
// // // //       if (currentBlog.current && matchesBlog(currentBlog.current, slug)) {
// // // //         setLoading(false);
// // // //         return;
// // // //       }

// // // //       setLoading(true);

// // // //       // 1) Came from READ MORE: we have the id
// // // //       let post = stateId ? await fetchById(stateId) : null;

// // // //       // 2) Old id link or exact slug in the URL
// // // //       if (!post) {
// // // //         const direct = await fetchById(slug);
// // // //         if (matchesBlog(direct, slug)) post = direct;
// // // //       }

// // // //       // 3) Refresh / shared link with the clean name
// // // //       if (!post) post = await findInList(slug);

// // // //       if (cancelled) return;

// // // //       currentBlog.current = post;
// // // //       setApiBlog(post);
// // // //       setLoading(false);

// // // //       // Always show the readable name in the address bar
// // // //       if (post) {
// // // //         const name = blogUrlName(post);
// // // //         if (name && slug !== name) {
// // // //           navigate(`/blog/${name}`, { replace: true, state: { id: post.id } });
// // // //         }
// // // //       }
// // // //     };

// // // //     load();
// // // //     return () => {
// // // //       cancelled = true;
// // // //     };
// // // //   }, [slug, stateId, navigate]);

// // // //   const blogFromMock = slug ? blogData[slug as keyof typeof blogData] : undefined;
// // // //   const blog: any = apiBlog || blogFromMock;

// // // //   const handleShare = async () => {
// // // //     const url = window.location.href;
// // // //     try {
// // // //       if (navigator.share) {
// // // //         await navigator.share({ title: blog?.title, url });
// // // //       } else {
// // // //         await navigator.clipboard.writeText(url);
// // // //         alert("Link copied to clipboard");
// // // //       }
// // // //     } catch {
// // // //       // user cancelled share
// // // //     }
// // // //   };

// // // //   if (loading) {
// // // //     return (
// // // //       <div className="min-h-screen bg-background">
// // // //         <Header />
// // // //         <div className="container mx-auto px-4 py-20 text-center">
// // // //           <h1 className="text-4xl font-heading font-bold text-foreground mb-4">Loading…</h1>
// // // //         </div>
// // // //         <Footer />
// // // //       </div>
// // // //     );
// // // //   }

// // // //   if (!blog) {
// // // //     return (
// // // //       <div className="min-h-screen bg-background">
// // // //         <Header />
// // // //         <div className="container mx-auto px-4 py-20 text-center">
// // // //           <h1 className="text-4xl font-heading font-bold text-foreground mb-4">Blog Not Found</h1>
// // // //           <p className="text-muted-foreground mb-8">The blog post you're looking for doesn't exist.</p>
// // // //           <Button onClick={() => navigate("/blogs")} className="bg-primary hover:bg-primary/90">
// // // //             <ArrowLeft className="w-4 h-4 mr-2" />
// // // //             Back to Blogs
// // // //           </Button>
// // // //         </div>
// // // //         <Footer />
// // // //       </div>
// // // //     );
// // // //   }

// // // //   return (
// // // //     <div className="min-h-screen bg-background">
// // // //       <Header />

// // // //       {/* Hero Section */}
// // // //       <section className="relative h-[500px] overflow-hidden">
// // // //         <div className="absolute inset-0">
// // // //           <img
// // // //             src={blog.featured_image || blog.image || "https://via.placeholder.com/1200x600"}
// // // //             alt={blog.title}
// // // //             className="w-full h-full object-cover"
// // // //           />
// // // //           <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent"></div>
// // // //         </div>

// // // //         <div className="relative container mx-auto px-4 h-full flex items-end pb-12">
// // // //           <div className="max-w-4xl">
// // // //             <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4 drop-shadow-lg">
// // // //               {blog.title}
// // // //             </h1>
// // // //             <div className="flex items-center gap-6 text-sm text-muted-foreground">
// // // //               <div className="flex items-center gap-2">
// // // //                 <Calendar className="w-4 h-4" />
// // // //                 <span>{formatDate(blog)}</span>
// // // //               </div>
// // // //             </div>
// // // //           </div>
// // // //         </div>
// // // //       </section>

// // // //       {/* Article Content */}
// // // //       <article className="py-16">
// // // //         <div className="container mx-auto px-4">
// // // //           <div className="max-w-4xl mx-auto">
// // // //             <div className="mx-auto max-w-3xl text-lg leading-8 text-foreground [&_blockquote]:my-6 [&_blockquote]:border-l-4 [&_blockquote]:border-primary [&_blockquote]:pl-5 [&_h1]:mb-6 [&_h1]:mt-10 [&_h1]:text-4xl [&_h1]:font-bold [&_h2]:mb-4 [&_h2]:mt-10 [&_h2]:text-3xl [&_h2]:font-bold [&_h3]:mb-3 [&_h3]:mt-8 [&_h3]:text-2xl [&_h3]:font-semibold [&_li]:my-2 [&_ol]:my-6 [&_ol]:list-decimal [&_ol]:pl-8 [&_p]:mb-6 [&_b]:font-bold [&_strong]:font-bold [&_ul]:my-6 [&_ul]:list-disc [&_ul]:pl-8">
// // // //               <div
// // // //                 dangerouslySetInnerHTML={{
// // // //                   __html: sanitizeBlogHtml(blog.content || blog.structured_content?.content || ""),
// // // //                 }}
// // // //               />
// // // //             </div>

// // // //             {/* Tags */}
// // // //             {Array.isArray(blog.tags) && blog.tags.length > 0 && (
// // // //               <div className="mt-12 pt-8 border-t border-border">
// // // //                 <h3 className="text-lg font-semibold text-foreground mb-4">Tags</h3>
// // // //                 <div className="flex flex-wrap gap-2">
// // // //                   {blog.tags.map((tag: string) => (
// // // //                     <span
// // // //                       key={tag}
// // // //                       className="px-3 py-1 bg-secondary text-secondary-foreground text-sm rounded-full"
// // // //                     >
// // // //                       #{tag}
// // // //                     </span>
// // // //                   ))}
// // // //                 </div>
// // // //               </div>
// // // //             )}

// // // //             {/* Action Buttons */}
// // // //             <div className="mt-12 flex flex-col sm:flex-row gap-4">
// // // //               <Button
// // // //                 onClick={() => navigate("/blogs")}
// // // //                 variant="outline"
// // // //                 className="flex items-center gap-2"
// // // //               >
// // // //                 <ArrowLeft className="w-4 h-4" />
// // // //                 Back to Blogs
// // // //               </Button>
// // // //               <Button onClick={handleShare} variant="outline" className="flex items-center gap-2">
// // // //                 <Share2 className="w-4 h-4" />
// // // //                 Share Article
// // // //               </Button>
// // // //               <Button variant="outline" className="flex items-center gap-2">
// // // //                 <Heart className="w-4 h-4" />
// // // //                 Save for Later
// // // //               </Button>
// // // //             </div>
// // // //           </div>
// // // //         </div>
// // // //       </article>

// // // //       <Footer />
// // // //     </div>
// // // //   );
// // // // };

// // // // export default BlogDetail;

// // // import { useEffect, useRef, useState } from "react";
// // // import { Button } from "@/components/ui/button";
// // // import { ArrowLeft, Calendar, Share2, Heart } from "lucide-react";
// // // import { useParams, useNavigate, useLocation } from "react-router-dom";
// // // import Header from "@/components/Header";
// // // import Footer from "@/components/Footer";
// // // import { buildApiUrl, API_CONFIG } from "@/lib/config";
// // // import { sanitizeBlogHtml } from "@/lib/blogContent";
// // // import { blogUrlName, matchesBlog } from "@/lib/slug";
// // // import shilajit from "@/assets/blog.jpeg";

// // // // Blog id -> imported image (used when featured_image is null in the database)
// // // const blogImages: Record<string, string> = {
// // //   "17b626ab-af6b-455d-b12d-e1a35cdeb547": shilajit,
// // // };

// // // // Mock blog data - used as a fallback when the API has no matching post
// // // const blogData = {
// // //   "organic-gardening-tips": {
// // //     id: "organic-gardening-tips",
// // //     slug: "organic-gardening-tips",
// // //     title: "Organic Gardening Tips",
// // //     category: "GARDENING",
// // //     description: "Learn essential techniques for growing your own organic vegetables and herbs at home.",
// // //     date: "March 15, 2024",
// // //     readTime: "5 min read",
// // //     author: "Sarah Green",
// // //     image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&h=600&fit=crop&crop=center",
// // //     content: `
// // //       <p>Organic gardening is more than just avoiding synthetic pesticides and fertilizers. It's about creating a sustainable ecosystem in your own backyard that works in harmony with nature.</p>
// // //       <h2>Getting Started with Organic Gardening</h2>
// // //       <p>Before you plant your first seed, it's important to understand your soil. Healthy soil is the foundation of any successful organic garden. Start by testing your soil's pH levels and nutrient content. Most vegetables prefer a slightly acidic soil with a pH between 6.0 and 7.0.</p>
// // //       <h2>Essential Organic Techniques</h2>
// // //       <p>Composting is one of the most important practices in organic gardening. Create your own compost using kitchen scraps, yard waste, and other organic materials. This not only reduces waste but also provides your plants with rich, nutrient-dense soil.</p>
// // //       <p>Companion planting is another key technique. Certain plants grow better together, helping each other by repelling pests, improving soil nutrients, or providing shade. For example, planting marigolds near tomatoes can help deter harmful insects.</p>
// // //       <h2>Natural Pest Control</h2>
// // //       <p>Instead of reaching for chemical pesticides, try natural alternatives. Neem oil, diatomaceous earth, and beneficial insects like ladybugs can help control pest populations without harming your plants or the environment.</p>
// // //       <h2>Water Conservation</h2>
// // //       <p>Efficient watering is crucial for organic gardens. Use drip irrigation systems or soaker hoses to deliver water directly to plant roots, reducing waste and preventing fungal diseases.</p>
// // //     `,
// // //     tags: ["gardening", "organic", "sustainability", "vegetables", "composting"]
// // //   },
// // //   "superfood-nutrition": {
// // //     id: "superfood-nutrition",
// // //     slug: "superfood-nutrition",
// // //     title: "Superfood Nutrition Guide",
// // //     category: "NUTRITION",
// // //     description: "Discover the power of superfoods and how to incorporate them into your daily diet.",
// // //     date: "March 12, 2024",
// // //     readTime: "7 min read",
// // //     author: "Dr. Michael Chen",
// // //     image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1200&h=600&fit=crop&crop=center",
// // //     content: `
// // //       <p>Superfoods are nutrient-dense foods that offer exceptional health benefits. They're packed with vitamins, minerals, antioxidants, and other compounds that can boost your overall well-being.</p>
// // //       <h2>What Makes a Food "Super"?</h2>
// // //       <p>Superfoods are characterized by their high nutrient density relative to their caloric content. They typically contain high levels of antioxidants, healthy fats, fiber, and phytochemicals that support various bodily functions.</p>
// // //       <h2>Top Superfoods to Include</h2>
// // //       <p>Berries, especially blueberries and acai berries, are rich in antioxidants that fight free radicals. Leafy greens like kale and spinach provide essential vitamins and minerals. Nuts and seeds offer healthy fats and protein.</p>
// // //       <h2>Incorporating Superfoods Daily</h2>
// // //       <p>Start your day with a smoothie bowl topped with berries and chia seeds. Add leafy greens to your salads and sandwiches. Snack on nuts and seeds throughout the day for sustained energy.</p>
// // //     `,
// // //     tags: ["nutrition", "superfoods", "health", "antioxidants", "wellness"]
// // //   },
// // //   "sustainable-farming": {
// // //     id: "sustainable-farming",
// // //     slug: "sustainable-farming",
// // //     title: "Sustainable Farming Practices",
// // //     category: "SUSTAINABILITY",
// // //     description: "Explore eco-friendly farming methods that protect our planet while producing quality food.",
// // //     date: "March 10, 2024",
// // //     readTime: "6 min read",
// // //     author: "Emma Rodriguez",
// // //     image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1200&h=600&fit=crop&crop=center",
// // //     content: `
// // //       <p>Sustainable farming is about meeting today's food needs without compromising the ability of future generations to meet their own needs. It's a holistic approach that considers environmental, social, and economic factors.</p>
// // //       <h2>Key Principles of Sustainable Farming</h2>
// // //       <p>Soil health is paramount in sustainable farming. Practices like crop rotation, cover cropping, and reduced tillage help maintain soil structure and fertility while preventing erosion.</p>
// // //       <h2>Water Management</h2>
// // //       <p>Efficient water use through drip irrigation, rainwater harvesting, and proper drainage systems helps conserve this precious resource while ensuring crops get the water they need.</p>
// // //       <h2>Biodiversity and Ecosystem Health</h2>
// // //       <p>Maintaining diverse ecosystems on farms supports beneficial insects, birds, and other wildlife while naturally controlling pests and diseases.</p>
// // //     `,
// // //     tags: ["farming", "sustainability", "environment", "biodiversity", "conservation"]
// // //   },
// // //   "organic-cooking-basics": {
// // //     id: "organic-cooking-basics",
// // //     slug: "organic-cooking-basics",
// // //     title: "Organic Cooking Basics",
// // //     category: "COOKING",
// // //     description: "Master the fundamentals of cooking with organic ingredients for maximum flavor and nutrition.",
// // //     date: "March 8, 2024",
// // //     readTime: "8 min read",
// // //     author: "Chef Maria Santos",
// // //     image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=600&fit=crop&crop=center",
// // //     content: `
// // //       <p>Cooking with organic ingredients isn't just about health benefits—it's about experiencing the true flavors of food as nature intended. Organic produce often has more intense, complex flavors than conventionally grown alternatives.</p>
// // //       <h2>Selecting Quality Organic Ingredients</h2>
// // //       <p>Look for vibrant colors, firm textures, and fresh aromas when selecting organic produce. Seasonal ingredients typically offer the best flavor and nutritional value.</p>
// // //       <h2>Cooking Techniques for Organic Foods</h2>
// // //       <p>Gentle cooking methods like steaming, roasting, and sautéing help preserve the nutrients and natural flavors of organic ingredients. Avoid overcooking to maintain texture and taste.</p>
// // //       <h2>Building Flavor Profiles</h2>
// // //       <p>Use fresh herbs, spices, and aromatics to enhance the natural flavors of organic ingredients. Simple preparations often highlight the quality of organic produce best.</p>
// // //     `,
// // //     tags: ["cooking", "organic", "flavor", "nutrition", "techniques"]
// // //   },
// // //   "wellness-trends": {
// // //     id: "wellness-trends",
// // //     slug: "wellness-trends",
// // //     title: "Organic Wellness Trends",
// // //     category: "WELLNESS",
// // //     description: "Exploring the latest trends in organic living and sustainable wellness practices.",
// // //     date: "March 5, 2024",
// // //     readTime: "4 min read",
// // //     author: "Dr. Lisa Thompson",
// // //     image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&h=600&fit=crop&crop=center",
// // //     content: `
// // //       <p>The wellness industry is evolving rapidly, with more people embracing organic and sustainable approaches to health and well-being. These trends reflect a growing awareness of the connection between personal health and environmental health.</p>
// // //       <h2>Plant-Based Nutrition</h2>
// // //       <p>More people are adopting plant-based diets, recognizing the health and environmental benefits of reducing animal product consumption.</p>
// // //       <h2>Mindful Eating</h2>
// // //       <p>The practice of mindful eating encourages people to slow down, savor their food, and develop a deeper connection with what they consume.</p>
// // //       <h2>Natural Skincare and Beauty</h2>
// // //       <p>Consumers are increasingly choosing organic and natural beauty products, avoiding harsh chemicals and synthetic ingredients.</p>
// // //     `,
// // //     tags: ["wellness", "trends", "health", "sustainability", "lifestyle"]
// // //   },
// // //   "sustainable-living-guide": {
// // //     id: "sustainable-living-guide",
// // //     slug: "sustainable-living-guide",
// // //     title: "Sustainable Living Guide",
// // //     category: "LIFESTYLE",
// // //     description: "A comprehensive guide to adopting sustainable practices in your daily life.",
// // //     date: "March 3, 2024",
// // //     readTime: "9 min read",
// // //     author: "Alex Johnson",
// // //     image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&h=600&fit=crop&crop=center",
// // //     content: `
// // //       <p>Sustainable living is about making conscious choices that reduce your environmental impact while improving your quality of life. It's not about perfection, but about progress and making better choices every day.</p>
// // //       <h2>Reduce, Reuse, Recycle</h2>
// // //       <p>The classic three R's are still the foundation of sustainable living. Focus on reducing consumption, reusing items whenever possible, and recycling properly.</p>
// // //       <h2>Energy Conservation</h2>
// // //       <p>Simple changes like switching to LED bulbs, using programmable thermostats, and unplugging electronics can significantly reduce your energy consumption.</p>
// // //       <h2>Waste Reduction</h2>
// // //       <p>Composting food scraps, using reusable containers, and buying in bulk can help minimize waste in your daily life.</p>
// // //       <h2>Transportation Choices</h2>
// // //       <p>Walking, biking, carpooling, or using public transportation reduces your carbon footprint while often saving money and improving your health.</p>
// // //     `,
// // //     tags: ["sustainability", "lifestyle", "environment", "conservation", "green-living"]
// // //   }
// // // };

// // // const formatDate = (blog: any) => {
// // //   if (blog?.published_at) {
// // //     const d = new Date(blog.published_at);
// // //     if (!isNaN(d.getTime())) {
// // //       return d.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
// // //     }
// // //   }
// // //   return blog?.date || "-";
// // // };

// // // // Fetch one post by id (or exact slug) from the existing detail endpoint
// // // const fetchById = async (idOrSlug: string) => {
// // //   try {
// // //     const res = await fetch(
// // //       `${buildApiUrl(API_CONFIG.ENDPOINTS.BLOGS.DETAIL)}/${encodeURIComponent(idOrSlug)}`
// // //     );
// // //     const data = await res.json().catch(() => ({}));
// // //     if (res.ok && data?.success && data?.data && !Array.isArray(data.data)) {
// // //       return data.data;
// // //     }
// // //   } catch {
// // //     /* ignore */
// // //   }
// // //   return null;
// // // };

// // // // Refresh / shared link: find the post in the published list by its URL name
// // // const findInList = async (urlName: string) => {
// // //   try {
// // //     const res = await fetch(
// // //       `${buildApiUrl(API_CONFIG.ENDPOINTS.BLOGS.LIST)}?page=1&limit=100&status=published`
// // //     );
// // //     const data = await res.json().catch(() => ({}));
// // //     if (res.ok && data?.success) {
// // //       const posts: any[] = data.data?.posts || [];
// // //       return posts.find((p) => matchesBlog(p, urlName)) || null;
// // //     }
// // //   } catch {
// // //     /* ignore */
// // //   }
// // //   return null;
// // // };

// // // const BlogDetail = () => {
// // //   const { slug } = useParams<{ slug: string }>();
// // //   const navigate = useNavigate();
// // //   const location = useLocation();
// // //   const stateId: string | undefined = (location.state as any)?.id;

// // //   const [apiBlog, setApiBlog] = useState<any | null>(null);
// // //   const [loading, setLoading] = useState(true);
// // //   const currentBlog = useRef<any | null>(null);

// // //   useEffect(() => {
// // //     let cancelled = false;

// // //     const load = async () => {
// // //       if (!slug) {
// // //         setLoading(false);
// // //         return;
// // //       }

// // //       // Mock posts don't need the API
// // //       if (slug in blogData) {
// // //         setApiBlog(null);
// // //         setLoading(false);
// // //         return;
// // //       }

// // //       // Already showing this post (e.g. after the URL was tidied) — skip refetch
// // //       if (currentBlog.current && matchesBlog(currentBlog.current, slug)) {
// // //         setLoading(false);
// // //         return;
// // //       }

// // //       setLoading(true);

// // //       // 1) Came from READ MORE: we have the id
// // //       let post = stateId ? await fetchById(stateId) : null;

// // //       // 2) Old id link or exact slug in the URL
// // //       if (!post) {
// // //         const direct = await fetchById(slug);
// // //         if (matchesBlog(direct, slug)) post = direct;
// // //       }

// // //       // 3) Refresh / shared link with the clean name
// // //       if (!post) post = await findInList(slug);

// // //       if (cancelled) return;

// // //       currentBlog.current = post;
// // //       setApiBlog(post);
// // //       setLoading(false);

// // //       // Always show the readable name in the address bar
// // //       if (post) {
// // //         const name = blogUrlName(post);
// // //         if (name && slug !== name) {
// // //           navigate(`/blog/${name}`, { replace: true, state: { id: post.id } });
// // //         }
// // //       }
// // //     };

// // //     load();
// // //     return () => {
// // //       cancelled = true;
// // //     };
// // //   }, [slug, stateId, navigate]);

// // //   const blogFromMock = slug ? blogData[slug as keyof typeof blogData] : undefined;
// // //   const blog: any = apiBlog || blogFromMock;

// // //   const heroImage =
// // //     blog?.featured_image || blogImages[blog?.id] || blog?.image || shilajit;

// // //   const handleShare = async () => {
// // //     const url = window.location.href;
// // //     try {
// // //       if (navigator.share) {
// // //         await navigator.share({ title: blog?.title, url });
// // //       } else {
// // //         await navigator.clipboard.writeText(url);
// // //         alert("Link copied to clipboard");
// // //       }
// // //     } catch {
// // //       // user cancelled share
// // //     }
// // //   };

// // //   if (loading) {
// // //     return (
// // //       <div className="min-h-screen bg-background">
// // //         <Header />
// // //         <div className="container mx-auto px-4 py-20 text-center">
// // //           <h1 className="text-4xl font-heading font-bold text-foreground mb-4">Loading…</h1>
// // //         </div>
// // //         <Footer />
// // //       </div>
// // //     );
// // //   }

// // //   if (!blog) {
// // //     return (
// // //       <div className="min-h-screen bg-background">
// // //         <Header />
// // //         <div className="container mx-auto px-4 py-20 text-center">
// // //           <h1 className="text-4xl font-heading font-bold text-foreground mb-4">Blog Not Found</h1>
// // //           <p className="text-muted-foreground mb-8">The blog post you're looking for doesn't exist.</p>
// // //           <Button onClick={() => navigate("/blogs")} className="bg-primary hover:bg-primary/90">
// // //             <ArrowLeft className="w-4 h-4 mr-2" />
// // //             Back to Blogs
// // //           </Button>
// // //         </div>
// // //         <Footer />
// // //       </div>
// // //     );
// // //   }

// // //   return (
// // //     <div className="min-h-screen bg-background">
// // //       <Header />

// // //       {/* Hero Section */}
// // //       <section className="relative h-[500px] overflow-hidden">
// // //         <div className="absolute inset-0">
// // //           <img
// // //             src={heroImage}
// // //             alt={blog.title}
// // //             className="w-full h-full object-cover object-center"
// // //           />
// // //           {/* Dark gradient only at the bottom, behind the title */}
// // //           <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"></div>
// // //         </div>

// // //         <div className="relative container mx-auto px-4 h-full flex items-end pb-12">
// // //           <div className="max-w-4xl">
// // //             <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4 drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
// // //               {blog.title}
// // //             </h1>
// // //             <div className="flex items-center gap-6 text-sm text-white/85">
// // //               <div className="flex items-center gap-2">
// // //                 <Calendar className="w-4 h-4" />
// // //                 <span>{formatDate(blog)}</span>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </section>

// // //       {/* Article Content */}
// // //       <article className="py-16">
// // //         <div className="container mx-auto px-4">
// // //           <div className="max-w-4xl mx-auto">
// // //             <div className="mx-auto max-w-3xl text-lg leading-8 text-foreground [&_blockquote]:my-6 [&_blockquote]:border-l-4 [&_blockquote]:border-primary [&_blockquote]:pl-5 [&_h1]:mb-6 [&_h1]:mt-10 [&_h1]:text-4xl [&_h1]:font-bold [&_h2]:mb-4 [&_h2]:mt-10 [&_h2]:text-3xl [&_h2]:font-bold [&_h3]:mb-3 [&_h3]:mt-8 [&_h3]:text-2xl [&_h3]:font-semibold [&_li]:my-2 [&_ol]:my-6 [&_ol]:list-decimal [&_ol]:pl-8 [&_p]:mb-6 [&_b]:font-bold [&_strong]:font-bold [&_ul]:my-6 [&_ul]:list-disc [&_ul]:pl-8">
// // //               <div
// // //                 dangerouslySetInnerHTML={{
// // //                   __html: sanitizeBlogHtml(blog.content || blog.structured_content?.content || ""),
// // //                 }}
// // //               />
// // //             </div>

// // //             {/* Tags */}
// // //             {Array.isArray(blog.tags) && blog.tags.length > 0 && (
// // //               <div className="mt-12 pt-8 border-t border-border">
// // //                 <h3 className="text-lg font-semibold text-foreground mb-4">Tags</h3>
// // //                 <div className="flex flex-wrap gap-2">
// // //                   {blog.tags.map((tag: string) => (
// // //                     <span
// // //                       key={tag}
// // //                       className="px-3 py-1 bg-secondary text-secondary-foreground text-sm rounded-full"
// // //                     >
// // //                       #{tag}
// // //                     </span>
// // //                   ))}
// // //                 </div>
// // //               </div>
// // //             )}

// // //             {/* Action Buttons */}
// // //             <div className="mt-12 flex flex-col sm:flex-row gap-4">
// // //               <Button
// // //                 onClick={() => navigate("/blogs")}
// // //                 variant="outline"
// // //                 className="flex items-center gap-2"
// // //               >
// // //                 <ArrowLeft className="w-4 h-4" />
// // //                 Back to Blogs
// // //               </Button>
// // //               <Button onClick={handleShare} variant="outline" className="flex items-center gap-2">
// // //                 <Share2 className="w-4 h-4" />
// // //                 Share Article
// // //               </Button>
// // //               <Button variant="outline" className="flex items-center gap-2">
// // //                 <Heart className="w-4 h-4" />
// // //                 Save for Later
// // //               </Button>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </article>

// // //       <Footer />
// // //     </div>
// // //   );
// // // };

// // // export default BlogDetail;
// // import { useEffect, useRef, useState } from "react";
// // import { Button } from "@/components/ui/button";
// // import {
// //   ArrowLeft,
// //   Calendar,
// //   Clock,
// //   Share2,
// //   Heart,
// //   Link2,
// //   Check,
// // } from "lucide-react";
// // import { useParams, useNavigate, useLocation } from "react-router-dom";
// // import Header from "@/components/Header";
// // import Footer from "@/components/Footer";
// // import { buildApiUrl, API_CONFIG } from "@/lib/config";
// // import { sanitizeBlogHtml } from "@/lib/blogContent";
// // import { blogUrlName, matchesBlog } from "@/lib/slug";
// // import shilajit from "@/assets/blog.jpeg";

// // // Blog id -> imported image (used when featured_image is null in the database)
// // const blogImages: Record<string, string> = {
// //   "17b626ab-af6b-455d-b12d-e1a35cdeb547": shilajit,
// // };

// // // Mock blog data - used as a fallback when the API has no matching post
// // const blogData = {
// //   "organic-gardening-tips": {
// //     id: "organic-gardening-tips",
// //     slug: "organic-gardening-tips",
// //     title: "Organic Gardening Tips",
// //     category: "GARDENING",
// //     description: "Learn essential techniques for growing your own organic vegetables and herbs at home.",
// //     date: "March 15, 2024",
// //     readTime: "5 min read",
// //     author: "Sarah Green",
// //     image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&h=600&fit=crop&crop=center",
// //     content: `
// //       <p>Organic gardening is more than just avoiding synthetic pesticides and fertilizers. It's about creating a sustainable ecosystem in your own backyard that works in harmony with nature.</p>
// //       <h2>Getting Started with Organic Gardening</h2>
// //       <p>Before you plant your first seed, it's important to understand your soil. Healthy soil is the foundation of any successful organic garden. Start by testing your soil's pH levels and nutrient content. Most vegetables prefer a slightly acidic soil with a pH between 6.0 and 7.0.</p>
// //       <h2>Essential Organic Techniques</h2>
// //       <p>Composting is one of the most important practices in organic gardening. Create your own compost using kitchen scraps, yard waste, and other organic materials. This not only reduces waste but also provides your plants with rich, nutrient-dense soil.</p>
// //       <p>Companion planting is another key technique. Certain plants grow better together, helping each other by repelling pests, improving soil nutrients, or providing shade. For example, planting marigolds near tomatoes can help deter harmful insects.</p>
// //       <h2>Natural Pest Control</h2>
// //       <p>Instead of reaching for chemical pesticides, try natural alternatives. Neem oil, diatomaceous earth, and beneficial insects like ladybugs can help control pest populations without harming your plants or the environment.</p>
// //       <h2>Water Conservation</h2>
// //       <p>Efficient watering is crucial for organic gardens. Use drip irrigation systems or soaker hoses to deliver water directly to plant roots, reducing waste and preventing fungal diseases.</p>
// //     `,
// //     tags: ["gardening", "organic", "sustainability", "vegetables", "composting"]
// //   },
// //   "superfood-nutrition": {
// //     id: "superfood-nutrition",
// //     slug: "superfood-nutrition",
// //     title: "Superfood Nutrition Guide",
// //     category: "NUTRITION",
// //     description: "Discover the power of superfoods and how to incorporate them into your daily diet.",
// //     date: "March 12, 2024",
// //     readTime: "7 min read",
// //     author: "Dr. Michael Chen",
// //     image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1200&h=600&fit=crop&crop=center",
// //     content: `
// //       <p>Superfoods are nutrient-dense foods that offer exceptional health benefits. They're packed with vitamins, minerals, antioxidants, and other compounds that can boost your overall well-being.</p>
// //       <h2>What Makes a Food "Super"?</h2>
// //       <p>Superfoods are characterized by their high nutrient density relative to their caloric content. They typically contain high levels of antioxidants, healthy fats, fiber, and phytochemicals that support various bodily functions.</p>
// //       <h2>Top Superfoods to Include</h2>
// //       <p>Berries, especially blueberries and acai berries, are rich in antioxidants that fight free radicals. Leafy greens like kale and spinach provide essential vitamins and minerals. Nuts and seeds offer healthy fats and protein.</p>
// //       <h2>Incorporating Superfoods Daily</h2>
// //       <p>Start your day with a smoothie bowl topped with berries and chia seeds. Add leafy greens to your salads and sandwiches. Snack on nuts and seeds throughout the day for sustained energy.</p>
// //     `,
// //     tags: ["nutrition", "superfoods", "health", "antioxidants", "wellness"]
// //   },
// //   "sustainable-farming": {
// //     id: "sustainable-farming",
// //     slug: "sustainable-farming",
// //     title: "Sustainable Farming Practices",
// //     category: "SUSTAINABILITY",
// //     description: "Explore eco-friendly farming methods that protect our planet while producing quality food.",
// //     date: "March 10, 2024",
// //     readTime: "6 min read",
// //     author: "Emma Rodriguez",
// //     image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1200&h=600&fit=crop&crop=center",
// //     content: `
// //       <p>Sustainable farming is about meeting today's food needs without compromising the ability of future generations to meet their own needs. It's a holistic approach that considers environmental, social, and economic factors.</p>
// //       <h2>Key Principles of Sustainable Farming</h2>
// //       <p>Soil health is paramount in sustainable farming. Practices like crop rotation, cover cropping, and reduced tillage help maintain soil structure and fertility while preventing erosion.</p>
// //       <h2>Water Management</h2>
// //       <p>Efficient water use through drip irrigation, rainwater harvesting, and proper drainage systems helps conserve this precious resource while ensuring crops get the water they need.</p>
// //       <h2>Biodiversity and Ecosystem Health</h2>
// //       <p>Maintaining diverse ecosystems on farms supports beneficial insects, birds, and other wildlife while naturally controlling pests and diseases.</p>
// //     `,
// //     tags: ["farming", "sustainability", "environment", "biodiversity", "conservation"]
// //   },
// //   "organic-cooking-basics": {
// //     id: "organic-cooking-basics",
// //     slug: "organic-cooking-basics",
// //     title: "Organic Cooking Basics",
// //     category: "COOKING",
// //     description: "Master the fundamentals of cooking with organic ingredients for maximum flavor and nutrition.",
// //     date: "March 8, 2024",
// //     readTime: "8 min read",
// //     author: "Chef Maria Santos",
// //     image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=600&fit=crop&crop=center",
// //     content: `
// //       <p>Cooking with organic ingredients isn't just about health benefits—it's about experiencing the true flavors of food as nature intended. Organic produce often has more intense, complex flavors than conventionally grown alternatives.</p>
// //       <h2>Selecting Quality Organic Ingredients</h2>
// //       <p>Look for vibrant colors, firm textures, and fresh aromas when selecting organic produce. Seasonal ingredients typically offer the best flavor and nutritional value.</p>
// //       <h2>Cooking Techniques for Organic Foods</h2>
// //       <p>Gentle cooking methods like steaming, roasting, and sautéing help preserve the nutrients and natural flavors of organic ingredients. Avoid overcooking to maintain texture and taste.</p>
// //       <h2>Building Flavor Profiles</h2>
// //       <p>Use fresh herbs, spices, and aromatics to enhance the natural flavors of organic ingredients. Simple preparations often highlight the quality of organic produce best.</p>
// //     `,
// //     tags: ["cooking", "organic", "flavor", "nutrition", "techniques"]
// //   },
// //   "wellness-trends": {
// //     id: "wellness-trends",
// //     slug: "wellness-trends",
// //     title: "Organic Wellness Trends",
// //     category: "WELLNESS",
// //     description: "Exploring the latest trends in organic living and sustainable wellness practices.",
// //     date: "March 5, 2024",
// //     readTime: "4 min read",
// //     author: "Dr. Lisa Thompson",
// //     image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&h=600&fit=crop&crop=center",
// //     content: `
// //       <p>The wellness industry is evolving rapidly, with more people embracing organic and sustainable approaches to health and well-being. These trends reflect a growing awareness of the connection between personal health and environmental health.</p>
// //       <h2>Plant-Based Nutrition</h2>
// //       <p>More people are adopting plant-based diets, recognizing the health and environmental benefits of reducing animal product consumption.</p>
// //       <h2>Mindful Eating</h2>
// //       <p>The practice of mindful eating encourages people to slow down, savor their food, and develop a deeper connection with what they consume.</p>
// //       <h2>Natural Skincare and Beauty</h2>
// //       <p>Consumers are increasingly choosing organic and natural beauty products, avoiding harsh chemicals and synthetic ingredients.</p>
// //     `,
// //     tags: ["wellness", "trends", "health", "sustainability", "lifestyle"]
// //   },
// //   "sustainable-living-guide": {
// //     id: "sustainable-living-guide",
// //     slug: "sustainable-living-guide",
// //     title: "Sustainable Living Guide",
// //     category: "LIFESTYLE",
// //     description: "A comprehensive guide to adopting sustainable practices in your daily life.",
// //     date: "March 3, 2024",
// //     readTime: "9 min read",
// //     author: "Alex Johnson",
// //     image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&h=600&fit=crop&crop=center",
// //     content: `
// //       <p>Sustainable living is about making conscious choices that reduce your environmental impact while improving your quality of life. It's not about perfection, but about progress and making better choices every day.</p>
// //       <h2>Reduce, Reuse, Recycle</h2>
// //       <p>The classic three R's are still the foundation of sustainable living. Focus on reducing consumption, reusing items whenever possible, and recycling properly.</p>
// //       <h2>Energy Conservation</h2>
// //       <p>Simple changes like switching to LED bulbs, using programmable thermostats, and unplugging electronics can significantly reduce your energy consumption.</p>
// //       <h2>Waste Reduction</h2>
// //       <p>Composting food scraps, using reusable containers, and buying in bulk can help minimize waste in your daily life.</p>
// //       <h2>Transportation Choices</h2>
// //       <p>Walking, biking, carpooling, or using public transportation reduces your carbon footprint while often saving money and improving your health.</p>
// //     `,
// //     tags: ["sustainability", "lifestyle", "environment", "conservation", "green-living"]
// //   }
// // };

// // /* ---------------- helpers ---------------- */

// // const formatDate = (blog: any) => {
// //   if (blog?.published_at) {
// //     const d = new Date(blog.published_at);
// //     if (!isNaN(d.getTime())) {
// //       return d.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
// //     }
// //   }
// //   return blog?.date || "-";
// // };

// // const getContent = (blog: any) => blog?.content || blog?.structured_content?.content || "";

// // const getReadTime = (blog: any) => {
// //   if (blog?.readTime) return blog.readTime;
// //   if (blog?.read_time) return `${blog.read_time} min read`;
// //   const words = getContent(blog)
// //     .replace(/<[^>]+>/g, " ")
// //     .trim()
// //     .split(/\s+/)
// //     .filter(Boolean).length;
// //   return `${Math.max(1, Math.round(words / 220))} min read`;
// // };

// // const getAuthor = (blog: any): string | null => {
// //   if (typeof blog?.author === "string") return blog.author;
// //   return blog?.author?.name || blog?.author_name || null;
// // };

// // const getCategory = (blog: any): string | null => {
// //   if (typeof blog?.category === "string") return blog.category;
// //   return blog?.category?.name || null;
// // };

// // const initials = (name: string) =>
// //   name
// //     .split(" ")
// //     .map((p) => p[0])
// //     .filter(Boolean)
// //     .slice(0, 2)
// //     .join("")
// //     .toUpperCase();

// // const SAVED_KEY = "saved-blogs";
// // const readSaved = (): string[] => {
// //   try {
// //     return JSON.parse(localStorage.getItem(SAVED_KEY) || "[]");
// //   } catch {
// //     return [];
// //   }
// // };

// // // Fetch one post by id (or exact slug) from the existing detail endpoint
// // const fetchById = async (idOrSlug: string) => {
// //   try {
// //     const res = await fetch(
// //       `${buildApiUrl(API_CONFIG.ENDPOINTS.BLOGS.DETAIL)}/${encodeURIComponent(idOrSlug)}`
// //     );
// //     const data = await res.json().catch(() => ({}));
// //     if (res.ok && data?.success && data?.data && !Array.isArray(data.data)) {
// //       return data.data;
// //     }
// //   } catch {
// //     /* ignore */
// //   }
// //   return null;
// // };

// // // Refresh / shared link: find the post in the published list by its URL name
// // const findInList = async (urlName: string) => {
// //   try {
// //     const res = await fetch(
// //       `${buildApiUrl(API_CONFIG.ENDPOINTS.BLOGS.LIST)}?page=1&limit=100&status=published`
// //     );
// //     const data = await res.json().catch(() => ({}));
// //     if (res.ok && data?.success) {
// //       const posts: any[] = data.data?.posts || [];
// //       return posts.find((p) => matchesBlog(p, urlName)) || null;
// //     }
// //   } catch {
// //     /* ignore */
// //   }
// //   return null;
// // };

// // /* ---------------- article typography (mobile-first) ---------------- */

// // const proseClasses = [
// //   "break-words text-[1.0625rem] leading-[1.75] text-foreground/90 sm:text-[1.125rem] sm:leading-[1.85]",
// //   // paragraphs + drop cap on the first one
// //   "[&_p]:mb-6 sm:[&_p]:mb-7",
// //   "[&>p:first-of-type]:first-letter:float-left [&>p:first-of-type]:first-letter:mr-2.5 [&>p:first-of-type]:first-letter:mt-1",
// //   "[&>p:first-of-type]:first-letter:text-5xl sm:[&>p:first-of-type]:first-letter:text-6xl",
// //   "[&>p:first-of-type]:first-letter:font-heading [&>p:first-of-type]:first-letter:font-bold",
// //   "[&>p:first-of-type]:first-letter:leading-[0.85] [&>p:first-of-type]:first-letter:text-primary",
// //   // headings
// //   "[&_h1]:mt-10 [&_h1]:mb-5 [&_h1]:text-[1.75rem] [&_h1]:leading-tight sm:[&_h1]:mt-14 sm:[&_h1]:mb-6 sm:[&_h1]:text-4xl",
// //   "[&_h1]:font-heading [&_h1]:font-bold [&_h1]:tracking-tight [&_h1]:text-foreground",
// //   "[&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:leading-tight sm:[&_h2]:mt-14 sm:[&_h2]:mb-5 sm:[&_h2]:text-3xl",
// //   "[&_h2]:font-heading [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:text-foreground",
// //   "[&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:text-xl sm:[&_h3]:mt-10 sm:[&_h3]:mb-4 sm:[&_h3]:text-2xl",
// //   "[&_h3]:font-heading [&_h3]:font-semibold [&_h3]:text-foreground",
// //   // emphasis + links
// //   "[&_b]:font-semibold [&_strong]:font-semibold [&_b]:text-foreground [&_strong]:text-foreground",
// //   "[&_a]:break-words [&_a]:text-primary [&_a]:font-medium [&_a]:underline [&_a]:decoration-primary/30 [&_a]:underline-offset-4 hover:[&_a]:decoration-primary",
// //   // lists
// //   "[&_ul]:my-6 [&_ul]:list-disc [&_ul]:pl-5 sm:[&_ul]:my-7 sm:[&_ul]:pl-7",
// //   "[&_ol]:my-6 [&_ol]:list-decimal [&_ol]:pl-5 sm:[&_ol]:my-7 sm:[&_ol]:pl-7",
// //   "[&_li]:my-2 [&_li]:pl-1 sm:[&_li]:my-2.5 [&_li::marker]:text-primary",
// //   // quotes
// //   "[&_blockquote]:my-8 [&_blockquote]:rounded-r-xl [&_blockquote]:border-l-4 [&_blockquote]:border-primary [&_blockquote]:bg-primary/5",
// //   "[&_blockquote]:px-4 [&_blockquote]:py-4 [&_blockquote]:text-lg [&_blockquote]:italic [&_blockquote]:text-foreground",
// //   "sm:[&_blockquote]:my-10 sm:[&_blockquote]:rounded-r-2xl sm:[&_blockquote]:px-6 sm:[&_blockquote]:py-5 sm:[&_blockquote]:text-xl",
// //   // media
// //   "[&_img]:my-8 [&_img]:h-auto [&_img]:w-full [&_img]:rounded-xl [&_img]:shadow-md sm:[&_img]:my-10 sm:[&_img]:rounded-2xl sm:[&_img]:shadow-lg",
// //   "[&_iframe]:w-full [&_iframe]:max-w-full [&_video]:w-full [&_video]:rounded-xl",
// //   "[&_figcaption]:-mt-5 [&_figcaption]:mb-8 [&_figcaption]:text-center [&_figcaption]:text-sm [&_figcaption]:text-muted-foreground",
// //   "[&_hr]:my-10 sm:[&_hr]:my-14 [&_hr]:border-border",
// //   // tables scroll sideways instead of breaking the layout
// //   "[&_table]:my-8 [&_table]:block [&_table]:max-w-full [&_table]:overflow-x-auto [&_table]:text-base",
// //   "[&_th]:border [&_th]:border-border [&_th]:bg-muted [&_th]:px-3 [&_th]:py-2 [&_th]:text-left",
// //   "[&_td]:border [&_td]:border-border [&_td]:px-3 [&_td]:py-2",
// //   // code
// //   "[&_code]:break-words [&_code]:rounded-md [&_code]:bg-muted [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-[0.9em]",
// //   "[&_pre]:my-8 [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:bg-muted [&_pre]:p-4 [&_pre]:text-sm sm:[&_pre]:rounded-2xl sm:[&_pre]:p-5",
// //   "[&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:break-normal",
// // ].join(" ");

// // /* ---------------- small UI pieces ---------------- */

// // const ActionButton = ({
// //   onClick,
// //   label,
// //   active,
// //   children,
// // }: {
// //   onClick: () => void;
// //   label: string;
// //   active?: boolean;
// //   children: React.ReactNode;
// // }) => (
// //   <button
// //     type="button"
// //     onClick={onClick}
// //     aria-label={label}
// //     title={label}
// //     className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:h-11 sm:w-11 ${
// //       active
// //         ? "border-primary bg-primary text-primary-foreground"
// //         : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-primary"
// //     }`}
// //   >
// //     {children}
// //   </button>
// // );

// // /* ---------------- page ---------------- */

// // const BlogDetail = () => {
// //   const { slug } = useParams<{ slug: string }>();
// //   const navigate = useNavigate();
// //   const location = useLocation();
// //   const stateId: string | undefined = (location.state as any)?.id;

// //   const [apiBlog, setApiBlog] = useState<any | null>(null);
// //   const [loading, setLoading] = useState(true);
// //   const [imgLoaded, setImgLoaded] = useState(false);
// //   const [progress, setProgress] = useState(0);
// //   const [copied, setCopied] = useState(false);
// //   const [saved, setSaved] = useState(false);
// //   const currentBlog = useRef<any | null>(null);
// //   const articleRef = useRef<HTMLElement | null>(null);

// //   useEffect(() => {
// //     let cancelled = false;

// //     const load = async () => {
// //       if (!slug) {
// //         setLoading(false);
// //         return;
// //       }

// //       // Mock posts don't need the API
// //       if (slug in blogData) {
// //         setApiBlog(null);
// //         setLoading(false);
// //         return;
// //       }

// //       // Already showing this post (e.g. after the URL was tidied) — skip refetch
// //       if (currentBlog.current && matchesBlog(currentBlog.current, slug)) {
// //         setLoading(false);
// //         return;
// //       }

// //       setLoading(true);

// //       // 1) Came from READ MORE: we have the id
// //       let post = stateId ? await fetchById(stateId) : null;

// //       // 2) Old id link or exact slug in the URL
// //       if (!post) {
// //         const direct = await fetchById(slug);
// //         if (matchesBlog(direct, slug)) post = direct;
// //       }

// //       // 3) Refresh / shared link with the clean name
// //       if (!post) post = await findInList(slug);

// //       if (cancelled) return;

// //       currentBlog.current = post;
// //       setApiBlog(post);
// //       setLoading(false);

// //       // Always show the readable name in the address bar
// //       if (post) {
// //         const name = blogUrlName(post);
// //         if (name && slug !== name) {
// //           navigate(`/blog/${name}`, { replace: true, state: { id: post.id } });
// //         }
// //       }
// //     };

// //     load();
// //     return () => {
// //       cancelled = true;
// //     };
// //   }, [slug, stateId, navigate]);

// //   const blogFromMock = slug ? blogData[slug as keyof typeof blogData] : undefined;
// //   const blog: any = apiBlog || blogFromMock;

// //   const heroImage = blog?.featured_image || blogImages[blog?.id] || blog?.image || shilajit;

// //   // Reading progress bar
// //   useEffect(() => {
// //     const onScroll = () => {
// //       const el = articleRef.current;
// //       if (!el) return;
// //       const rect = el.getBoundingClientRect();
// //       const total = el.offsetHeight - window.innerHeight;
// //       const scrolled = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
// //       setProgress(total > 0 ? (scrolled / total) * 100 : 0);
// //     };
// //     onScroll();
// //     window.addEventListener("scroll", onScroll, { passive: true });
// //     window.addEventListener("resize", onScroll);
// //     return () => {
// //       window.removeEventListener("scroll", onScroll);
// //       window.removeEventListener("resize", onScroll);
// //     };
// //   }, [blog]);

// //   // Saved state + reset hero animation per post
// //   useEffect(() => {
// //     setImgLoaded(false);
// //     if (blog?.id) setSaved(readSaved().includes(blog.id));
// //   }, [blog?.id]);

// //   const toggleSave = () => {
// //     if (!blog?.id) return;
// //     const list = readSaved();
// //     const next = list.includes(blog.id) ? list.filter((x) => x !== blog.id) : [...list, blog.id];
// //     try {
// //       localStorage.setItem(SAVED_KEY, JSON.stringify(next));
// //     } catch {
// //       /* storage unavailable */
// //     }
// //     setSaved(next.includes(blog.id));
// //   };

// //   const copyLink = async () => {
// //     try {
// //       await navigator.clipboard.writeText(window.location.href);
// //       setCopied(true);
// //       setTimeout(() => setCopied(false), 2000);
// //     } catch {
// //       /* ignore */
// //     }
// //   };

// //   const handleShare = async () => {
// //     const url = window.location.href;
// //     try {
// //       if (navigator.share) {
// //         await navigator.share({ title: blog?.title, url });
// //       } else {
// //         await copyLink();
// //       }
// //     } catch {
// //       // user cancelled share
// //     }
// //   };

// //   /* ---------- loading skeleton ---------- */
// //   if (loading) {
// //     return (
// //       <div className="min-h-screen overflow-x-hidden bg-background">
// //         <Header />
// //         <div className="h-[55vh] min-h-[380px] max-h-[640px] w-full animate-pulse bg-muted sm:min-h-[460px]" />
// //         <div className="mx-auto max-w-3xl space-y-4 px-4 py-10 sm:py-16">
// //           {[100, 92, 96, 70, 100, 85].map((w, i) => (
// //             <div key={i} className="h-4 animate-pulse rounded bg-muted" style={{ width: `${w}%` }} />
// //           ))}
// //         </div>
// //         <Footer />
// //       </div>
// //     );
// //   }

// //   /* ---------- not found ---------- */
// //   if (!blog) {
// //     return (
// //       <div className="min-h-screen overflow-x-hidden bg-background">
// //         <Header />
// //         <div className="container mx-auto flex flex-col items-center px-4 py-20 text-center sm:py-32">
// //           <span className="mb-4 rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary">404</span>
// //           <h1 className="mb-4 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
// //             We couldn't find that story
// //           </h1>
// //           <p className="mb-8 max-w-md text-muted-foreground sm:mb-10">
// //             The article may have moved or been unpublished. Browse the latest posts instead.
// //           </p>
// //           <Button onClick={() => navigate("/blogs")} size="lg" className="rounded-full px-6">
// //             <ArrowLeft className="mr-2 h-4 w-4" />
// //             Back to Blogs
// //           </Button>
// //         </div>
// //         <Footer />
// //       </div>
// //     );
// //   }

// //   const author = getAuthor(blog);
// //   const category = getCategory(blog);
// //   const description = blog.description || blog.excerpt;
// //   const readTime = getReadTime(blog);

// //   return (
// //     <div className="min-h-screen overflow-x-hidden bg-background">
// //       {/* Reading progress */}
// //       <div className="fixed inset-x-0 top-0 z-50 h-1 bg-transparent">
// //         <div
// //           className="h-full bg-primary transition-[width] duration-150 ease-out"
// //           style={{ width: `${progress}%` }}
// //         />
// //       </div>

// //       <Header />

// //       {/* ---------- Hero (grows with its content, never clips) ---------- */}
// //       <section className="relative flex min-h-[420px] flex-col overflow-hidden bg-muted sm:min-h-[500px] md:min-h-[600px] lg:min-h-[640px]">
// //         <img
// //           src={heroImage}
// //           alt={blog.title}
// //           onLoad={() => setImgLoaded(true)}
// //           className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-[1400ms] ease-out ${
// //             imgLoaded ? "scale-100 opacity-100" : "scale-110 opacity-0"
// //           }`}
// //         />

// //         {/* Phones & tablets: bottom-up gradient (text spans full width) */}
// //         <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/20 sm:from-black/90 sm:via-black/40 sm:to-black/10 lg:hidden" />
// //         <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/40 to-transparent sm:h-32 lg:hidden" />

// //         {/* Large screens: gradient only on the left behind the text; right side stays clear */}
// //         <div className="absolute inset-0 hidden bg-gradient-to-r from-black/85 from-0% via-black/50 via-35% to-transparent to-60% lg:block" />

// //         {/* Back button */}
// //         <div className="relative">
// //           <div className="container mx-auto px-4 pt-4 sm:pt-6">
// //             <button
// //               type="button"
// //               onClick={() => navigate("/blogs")}
// //               className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md transition hover:bg-white/20 sm:px-4 sm:py-2 sm:text-sm"
// //             >
// //               <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
// //               All articles
// //             </button>
// //           </div>
// //         </div>

// //         {/* Title block: sits at the bottom, pushes the hero taller if needed */}
// //         <div className="relative mt-auto">
// //           <div className="container mx-auto px-4 pb-8 pt-16 sm:pb-12 sm:pt-20 md:pb-16">
// //             <div
// //               className={`max-w-4xl lg:max-w-[55%] transition-all duration-700 delay-150 ease-out ${
// //                 imgLoaded ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
// //               }`}
// //             >
// //               {category && (
// //                 <span className="mb-4 inline-block rounded-full bg-primary px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-primary-foreground shadow-lg sm:mb-5 sm:px-3.5 sm:text-xs">
// //                   {category}
// //                 </span>
// //               )}

// //               <h1 className="mb-4 break-words font-heading text-3xl font-bold leading-[1.15] tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)] sm:mb-5 sm:text-4xl md:text-5xl md:leading-[1.1] lg:text-6xl">
// //                 {blog.title}
// //               </h1>

// //               {description && (
// //                 <p className="mb-6 line-clamp-3 max-w-2xl text-base leading-relaxed text-white/80 sm:mb-7 sm:line-clamp-none sm:text-lg md:text-xl">
// //                   {description}
// //                 </p>
// //               )}

// //               <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-white/85 sm:gap-x-5 sm:gap-y-3 sm:text-sm">
// //                 {author && (
// //                   <div className="flex w-full items-center gap-2.5 sm:w-auto">
// //                     <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-[0.65rem] font-semibold text-white ring-2 ring-white/30 backdrop-blur sm:h-9 sm:w-9 sm:text-xs">
// //                       {initials(author)}
// //                     </span>
// //                     <span className="truncate font-medium text-white">{author}</span>
// //                   </div>
// //                 )}
// //                 {author && <span className="hidden h-1 w-1 rounded-full bg-white/50 sm:block" />}
// //                 <div className="flex items-center gap-1.5">
// //                   <Calendar className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
// //                   <span>{formatDate(blog)}</span>
// //                 </div>
// //                 <span className="h-1 w-1 rounded-full bg-white/50" />
// //                 <div className="flex items-center gap-1.5">
// //                   <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
// //                   <span>{readTime}</span>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* ---------- Article ---------- */}
// //       <article ref={articleRef} className="relative py-8 sm:py-14 md:py-20">
// //         <div className="container mx-auto px-4">
// //           <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[64px_minmax(0,1fr)]">
// //             {/* Sticky share rail (desktop only) */}
// //             <aside className="hidden lg:block">
// //               <div className="sticky top-28 flex flex-col items-center gap-3">
// //                 <ActionButton onClick={handleShare} label="Share article">
// //                   <Share2 className="h-4 w-4" />
// //                 </ActionButton>
// //                 <ActionButton onClick={copyLink} label={copied ? "Link copied" : "Copy link"} active={copied}>
// //                   {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
// //                 </ActionButton>
// //                 <ActionButton onClick={toggleSave} label={saved ? "Saved" : "Save for later"} active={saved}>
// //                   <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
// //                 </ActionButton>
// //               </div>
// //             </aside>

// //             <div className="mx-auto w-full min-w-0 max-w-3xl">
// //               {/* Compact action row (phones & tablets) */}
// //               <div className="mb-8 flex items-center justify-between gap-4 border-b border-border pb-5 lg:hidden">
// //                 <span className="text-sm text-muted-foreground">{readTime}</span>
// //                 <div className="flex items-center gap-2">
// //                   <ActionButton onClick={handleShare} label="Share article">
// //                     <Share2 className="h-4 w-4" />
// //                   </ActionButton>
// //                   <ActionButton onClick={copyLink} label={copied ? "Link copied" : "Copy link"} active={copied}>
// //                     {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
// //                   </ActionButton>
// //                   <ActionButton onClick={toggleSave} label={saved ? "Saved" : "Save for later"} active={saved}>
// //                     <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
// //                   </ActionButton>
// //                 </div>
// //               </div>

// //               <div
// //                 className={proseClasses}
// //                 dangerouslySetInnerHTML={{ __html: sanitizeBlogHtml(getContent(blog)) }}
// //               />

// //               {/* Tags */}
// //               {Array.isArray(blog.tags) && blog.tags.length > 0 && (
// //                 <div className="mt-12 flex flex-wrap gap-2 sm:mt-16">
// //                   {blog.tags.map((tag: string) => (
// //                     <span
// //                       key={tag}
// //                       className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs text-secondary-foreground transition hover:border-primary/40 hover:bg-primary/10 hover:text-primary sm:px-4 sm:py-1.5 sm:text-sm"
// //                     >
// //                       #{tag}
// //                     </span>
// //                   ))}
// //                 </div>
// //               )}

// //               {/* Closing card */}
// //               <div className="mt-10 rounded-2xl border border-border bg-gradient-to-br from-secondary/60 to-background p-5 sm:mt-12 sm:rounded-3xl sm:p-8">
// //                 <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
// //                   <div className="flex min-w-0 items-center gap-3 sm:gap-4">
// //                     {author ? (
// //                       <>
// //                         <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-base font-semibold text-primary-foreground sm:h-14 sm:w-14 sm:text-lg">
// //                           {initials(author)}
// //                         </span>
// //                         <div className="min-w-0">
// //                           <p className="text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground sm:text-xs">
// //                             Written by
// //                           </p>
// //                           <p className="truncate font-heading text-base font-semibold text-foreground sm:text-lg">
// //                             {author}
// //                           </p>
// //                         </div>
// //                       </>
// //                     ) : (
// //                       <div>
// //                         <p className="font-heading text-base font-semibold text-foreground sm:text-lg">
// //                           Enjoyed this article?
// //                         </p>
// //                         <p className="text-sm text-muted-foreground">Share it with someone who'd find it useful.</p>
// //                       </div>
// //                     )}
// //                   </div>

// //                   <div className="grid grid-cols-2 gap-2 sm:flex sm:shrink-0">
// //                     <Button onClick={handleShare} variant="outline" className="w-full rounded-full sm:w-auto">
// //                       {copied ? <Check className="mr-2 h-4 w-4" /> : <Share2 className="mr-2 h-4 w-4" />}
// //                       {copied ? "Copied" : "Share"}
// //                     </Button>
// //                     <Button
// //                       onClick={toggleSave}
// //                       variant={saved ? "default" : "outline"}
// //                       className="w-full rounded-full sm:w-auto"
// //                     >
// //                       <Heart className={`mr-2 h-4 w-4 ${saved ? "fill-current" : ""}`} />
// //                       {saved ? "Saved" : "Save"}
// //                     </Button>
// //                   </div>
// //                 </div>
// //               </div>

// //               <div className="mt-8 flex justify-center sm:mt-10">
// //                 <Button
// //                   onClick={() => navigate("/blogs")}
// //                   variant="ghost"
// //                   className="group rounded-full text-muted-foreground hover:text-foreground"
// //                 >
// //                   <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
// //                   Back to all articles
// //                 </Button>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </article>

// //       <Footer />
// //     </div>
// //   );
// // };

// // export default BlogDetail;
// import { useEffect, useRef, useState } from "react";
// import { ArrowLeft, ArrowRight, Calendar, Clock, Share2, Heart, Link2, Check } from "lucide-react";
// import { useParams, useNavigate, useLocation } from "react-router-dom";
// import Header from "@/components/Header";
// import Footer from "@/components/Footer";
// import { buildApiUrl, API_CONFIG } from "@/lib/config";
// import { sanitizeBlogHtml, blogContentToText } from "@/lib/blogContent";
// import { blogUrlName, matchesBlog } from "@/lib/slug";
// import shilajit from "@/assets/blog.jpeg";

// // Blog id -> imported image (used when featured_image is null in the database)
// const blogImages: Record<string, string> = {
//   "17b626ab-af6b-455d-b12d-e1a35cdeb547": shilajit,
// };

// // Mock blog data - used as a fallback when the API has no matching post
// const blogData = {
//   "organic-gardening-tips": {
//     id: "organic-gardening-tips",
//     slug: "organic-gardening-tips",
//     title: "Organic Gardening Tips",
//     category: "GARDENING",
//     description: "Learn essential techniques for growing your own organic vegetables and herbs at home.",
//     date: "March 15, 2024",
//     readTime: "5 min read",
//     author: "Sarah Green",
//     image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&h=600&fit=crop&crop=center",
//     content: `
//       <p>Organic gardening is more than just avoiding synthetic pesticides and fertilizers. It's about creating a sustainable ecosystem in your own backyard that works in harmony with nature.</p>
//       <h2>Getting Started with Organic Gardening</h2>
//       <p>Before you plant your first seed, it's important to understand your soil. Healthy soil is the foundation of any successful organic garden. Start by testing your soil's pH levels and nutrient content. Most vegetables prefer a slightly acidic soil with a pH between 6.0 and 7.0.</p>
//       <h2>Essential Organic Techniques</h2>
//       <p>Composting is one of the most important practices in organic gardening. Create your own compost using kitchen scraps, yard waste, and other organic materials. This not only reduces waste but also provides your plants with rich, nutrient-dense soil.</p>
//       <p>Companion planting is another key technique. Certain plants grow better together, helping each other by repelling pests, improving soil nutrients, or providing shade. For example, planting marigolds near tomatoes can help deter harmful insects.</p>
//       <h2>Natural Pest Control</h2>
//       <p>Instead of reaching for chemical pesticides, try natural alternatives. Neem oil, diatomaceous earth, and beneficial insects like ladybugs can help control pest populations without harming your plants or the environment.</p>
//       <h2>Water Conservation</h2>
//       <p>Efficient watering is crucial for organic gardens. Use drip irrigation systems or soaker hoses to deliver water directly to plant roots, reducing waste and preventing fungal diseases.</p>
//     `,
//     tags: ["gardening", "organic", "sustainability", "vegetables", "composting"]
//   },
//   "superfood-nutrition": {
//     id: "superfood-nutrition",
//     slug: "superfood-nutrition",
//     title: "Superfood Nutrition Guide",
//     category: "NUTRITION",
//     description: "Discover the power of superfoods and how to incorporate them into your daily diet.",
//     date: "March 12, 2024",
//     readTime: "7 min read",
//     author: "Dr. Michael Chen",
//     image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1200&h=600&fit=crop&crop=center",
//     content: `
//       <p>Superfoods are nutrient-dense foods that offer exceptional health benefits. They're packed with vitamins, minerals, antioxidants, and other compounds that can boost your overall well-being.</p>
//       <h2>What Makes a Food "Super"?</h2>
//       <p>Superfoods are characterized by their high nutrient density relative to their caloric content. They typically contain high levels of antioxidants, healthy fats, fiber, and phytochemicals that support various bodily functions.</p>
//       <h2>Top Superfoods to Include</h2>
//       <p>Berries, especially blueberries and acai berries, are rich in antioxidants that fight free radicals. Leafy greens like kale and spinach provide essential vitamins and minerals. Nuts and seeds offer healthy fats and protein.</p>
//       <h2>Incorporating Superfoods Daily</h2>
//       <p>Start your day with a smoothie bowl topped with berries and chia seeds. Add leafy greens to your salads and sandwiches. Snack on nuts and seeds throughout the day for sustained energy.</p>
//     `,
//     tags: ["nutrition", "superfoods", "health", "antioxidants", "wellness"]
//   },
//   "sustainable-farming": {
//     id: "sustainable-farming",
//     slug: "sustainable-farming",
//     title: "Sustainable Farming Practices",
//     category: "SUSTAINABILITY",
//     description: "Explore eco-friendly farming methods that protect our planet while producing quality food.",
//     date: "March 10, 2024",
//     readTime: "6 min read",
//     author: "Emma Rodriguez",
//     image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1200&h=600&fit=crop&crop=center",
//     content: `
//       <p>Sustainable farming is about meeting today's food needs without compromising the ability of future generations to meet their own needs. It's a holistic approach that considers environmental, social, and economic factors.</p>
//       <h2>Key Principles of Sustainable Farming</h2>
//       <p>Soil health is paramount in sustainable farming. Practices like crop rotation, cover cropping, and reduced tillage help maintain soil structure and fertility while preventing erosion.</p>
//       <h2>Water Management</h2>
//       <p>Efficient water use through drip irrigation, rainwater harvesting, and proper drainage systems helps conserve this precious resource while ensuring crops get the water they need.</p>
//       <h2>Biodiversity and Ecosystem Health</h2>
//       <p>Maintaining diverse ecosystems on farms supports beneficial insects, birds, and other wildlife while naturally controlling pests and diseases.</p>
//     `,
//     tags: ["farming", "sustainability", "environment", "biodiversity", "conservation"]
//   },
//   "organic-cooking-basics": {
//     id: "organic-cooking-basics",
//     slug: "organic-cooking-basics",
//     title: "Organic Cooking Basics",
//     category: "COOKING",
//     description: "Master the fundamentals of cooking with organic ingredients for maximum flavor and nutrition.",
//     date: "March 8, 2024",
//     readTime: "8 min read",
//     author: "Chef Maria Santos",
//     image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=600&fit=crop&crop=center",
//     content: `
//       <p>Cooking with organic ingredients isn't just about health benefits—it's about experiencing the true flavors of food as nature intended. Organic produce often has more intense, complex flavors than conventionally grown alternatives.</p>
//       <h2>Selecting Quality Organic Ingredients</h2>
//       <p>Look for vibrant colors, firm textures, and fresh aromas when selecting organic produce. Seasonal ingredients typically offer the best flavor and nutritional value.</p>
//       <h2>Cooking Techniques for Organic Foods</h2>
//       <p>Gentle cooking methods like steaming, roasting, and sautéing help preserve the nutrients and natural flavors of organic ingredients. Avoid overcooking to maintain texture and taste.</p>
//       <h2>Building Flavor Profiles</h2>
//       <p>Use fresh herbs, spices, and aromatics to enhance the natural flavors of organic ingredients. Simple preparations often highlight the quality of organic produce best.</p>
//     `,
//     tags: ["cooking", "organic", "flavor", "nutrition", "techniques"]
//   },
//   "wellness-trends": {
//     id: "wellness-trends",
//     slug: "wellness-trends",
//     title: "Organic Wellness Trends",
//     category: "WELLNESS",
//     description: "Exploring the latest trends in organic living and sustainable wellness practices.",
//     date: "March 5, 2024",
//     readTime: "4 min read",
//     author: "Dr. Lisa Thompson",
//     image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&h=600&fit=crop&crop=center",
//     content: `
//       <p>The wellness industry is evolving rapidly, with more people embracing organic and sustainable approaches to health and well-being. These trends reflect a growing awareness of the connection between personal health and environmental health.</p>
//       <h2>Plant-Based Nutrition</h2>
//       <p>More people are adopting plant-based diets, recognizing the health and environmental benefits of reducing animal product consumption.</p>
//       <h2>Mindful Eating</h2>
//       <p>The practice of mindful eating encourages people to slow down, savor their food, and develop a deeper connection with what they consume.</p>
//       <h2>Natural Skincare and Beauty</h2>
//       <p>Consumers are increasingly choosing organic and natural beauty products, avoiding harsh chemicals and synthetic ingredients.</p>
//     `,
//     tags: ["wellness", "trends", "health", "sustainability", "lifestyle"]
//   },
//   "sustainable-living-guide": {
//     id: "sustainable-living-guide",
//     slug: "sustainable-living-guide",
//     title: "Sustainable Living Guide",
//     category: "LIFESTYLE",
//     description: "A comprehensive guide to adopting sustainable practices in your daily life.",
//     date: "March 3, 2024",
//     readTime: "9 min read",
//     author: "Alex Johnson",
//     image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&h=600&fit=crop&crop=center",
//     content: `
//       <p>Sustainable living is about making conscious choices that reduce your environmental impact while improving your quality of life. It's not about perfection, but about progress and making better choices every day.</p>
//       <h2>Reduce, Reuse, Recycle</h2>
//       <p>The classic three R's are still the foundation of sustainable living. Focus on reducing consumption, reusing items whenever possible, and recycling properly.</p>
//       <h2>Energy Conservation</h2>
//       <p>Simple changes like switching to LED bulbs, using programmable thermostats, and unplugging electronics can significantly reduce your energy consumption.</p>
//       <h2>Waste Reduction</h2>
//       <p>Composting food scraps, using reusable containers, and buying in bulk can help minimize waste in your daily life.</p>
//       <h2>Transportation Choices</h2>
//       <p>Walking, biking, carpooling, or using public transportation reduces your carbon footprint while often saving money and improving your health.</p>
//     `,
//     tags: ["sustainability", "lifestyle", "environment", "conservation", "green-living"]
//   }
// };

// /* ---------------- shared layout ---------------- */

// // Same full-width horizontal padding as the blog listing page
// const PAGE_X = "px-4 sm:px-6 lg:px-10 xl:px-16";

// /* ---------------- helpers ---------------- */

// const formatDate = (blog: any, month: "long" | "short" = "long") => {
//   if (blog?.published_at) {
//     const d = new Date(blog.published_at);
//     if (!isNaN(d.getTime())) {
//       return d.toLocaleDateString(undefined, { year: "numeric", month, day: "numeric" });
//     }
//   }
//   return blog?.date || null;
// };

// const getContent = (blog: any) => blog?.content || blog?.structured_content?.content || "";

// const getReadTime = (blog: any) => {
//   if (blog?.readTime) return blog.readTime;
//   if (blog?.read_time) return `${blog.read_time} min read`;
//   const words = getContent(blog)
//     .replace(/<[^>]+>/g, " ")
//     .trim()
//     .split(/\s+/)
//     .filter(Boolean).length;
//   return `${Math.max(1, Math.round(words / 220))} min read`;
// };

// const getAuthor = (blog: any): string | null => {
//   if (typeof blog?.author === "string") return blog.author;
//   return blog?.author?.name || blog?.author_name || null;
// };

// const getCategory = (blog: any): string | null => {
//   if (typeof blog?.category === "string") return blog.category;
//   return blog?.category?.name || null;
// };

// const initials = (name: string) =>
//   name
//     .split(" ")
//     .map((p) => p[0])
//     .filter(Boolean)
//     .slice(0, 2)
//     .join("")
//     .toUpperCase();

// const SAVED_KEY = "saved-blogs";
// const readSaved = (): string[] => {
//   try {
//     return JSON.parse(localStorage.getItem(SAVED_KEY) || "[]");
//   } catch {
//     return [];
//   }
// };

// // Fetch one post by id (or exact slug) from the existing detail endpoint
// const fetchById = async (idOrSlug: string) => {
//   try {
//     const res = await fetch(
//       `${buildApiUrl(API_CONFIG.ENDPOINTS.BLOGS.DETAIL)}/${encodeURIComponent(idOrSlug)}`
//     );
//     const data = await res.json().catch(() => ({}));
//     if (res.ok && data?.success && data?.data && !Array.isArray(data.data)) {
//       return data.data;
//     }
//   } catch {
//     /* ignore */
//   }
//   return null;
// };

// // Published posts list (used for refresh/shared links and "More from our blog")
// const fetchPublished = async (limit = 100): Promise<any[]> => {
//   try {
//     const res = await fetch(
//       `${buildApiUrl(API_CONFIG.ENDPOINTS.BLOGS.LIST)}?page=1&limit=${limit}&status=published`
//     );
//     const data = await res.json().catch(() => ({}));
//     if (res.ok && data?.success) return data.data?.posts || [];
//   } catch {
//     /* ignore */
//   }
//   return [];
// };

// const findInList = async (urlName: string) => {
//   const posts = await fetchPublished(100);
//   return posts.find((p) => matchesBlog(p, urlName)) || null;
// };

// /* ---------------- article typography ---------------- */

// const proseClasses = [
//   "break-words text-[1.0625rem] leading-[1.75] text-foreground/90 sm:text-[1.125rem] sm:leading-[1.85]",
//   // paragraphs + drop cap on the first one
//   "[&_p]:mb-6 sm:[&_p]:mb-7",
//   "[&>p:first-of-type]:first-letter:float-left [&>p:first-of-type]:first-letter:mr-2.5 [&>p:first-of-type]:first-letter:mt-1",
//   "[&>p:first-of-type]:first-letter:text-5xl sm:[&>p:first-of-type]:first-letter:text-6xl",
//   "[&>p:first-of-type]:first-letter:font-heading [&>p:first-of-type]:first-letter:font-bold",
//   "[&>p:first-of-type]:first-letter:leading-[0.85] [&>p:first-of-type]:first-letter:text-primary",
//   // headings
//   "[&_h1]:mt-10 [&_h1]:mb-5 [&_h1]:text-[1.75rem] [&_h1]:leading-tight sm:[&_h1]:mt-14 sm:[&_h1]:mb-6 sm:[&_h1]:text-4xl",
//   "[&_h1]:font-heading [&_h1]:font-bold [&_h1]:text-foreground",
//   "[&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:leading-tight sm:[&_h2]:mt-14 sm:[&_h2]:mb-5 sm:[&_h2]:text-3xl",
//   "[&_h2]:font-heading [&_h2]:font-bold [&_h2]:text-foreground",
//   "[&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:text-xl sm:[&_h3]:mt-10 sm:[&_h3]:mb-4 sm:[&_h3]:text-2xl",
//   "[&_h3]:font-heading [&_h3]:font-semibold [&_h3]:text-foreground",
//   // emphasis + links
//   "[&_b]:font-semibold [&_strong]:font-semibold [&_b]:text-foreground [&_strong]:text-foreground",
//   "[&_a]:break-words [&_a]:text-primary [&_a]:font-medium [&_a]:underline [&_a]:decoration-primary/30 [&_a]:underline-offset-4 hover:[&_a]:decoration-primary",
//   // lists
//   "[&_ul]:my-6 [&_ul]:list-disc [&_ul]:pl-5 sm:[&_ul]:my-7 sm:[&_ul]:pl-7",
//   "[&_ol]:my-6 [&_ol]:list-decimal [&_ol]:pl-5 sm:[&_ol]:my-7 sm:[&_ol]:pl-7",
//   "[&_li]:my-2 [&_li]:pl-1 sm:[&_li]:my-2.5 [&_li::marker]:text-primary",
//   // quotes – beige band like the Testimonials / Mission sections
//   "[&_blockquote]:my-8 [&_blockquote]:rounded-xl [&_blockquote]:border-l-4 [&_blockquote]:border-primary [&_blockquote]:bg-[#F1EAE0]",
//   "[&_blockquote]:px-5 [&_blockquote]:py-5 [&_blockquote]:font-heading [&_blockquote]:text-lg [&_blockquote]:italic [&_blockquote]:text-foreground",
//   "sm:[&_blockquote]:my-10 sm:[&_blockquote]:px-7 sm:[&_blockquote]:py-6 sm:[&_blockquote]:text-xl",
//   // media
//   "[&_img]:my-8 [&_img]:h-auto [&_img]:w-full [&_img]:rounded-xl [&_img]:border [&_img]:border-[#EFE7DC] sm:[&_img]:my-10",
//   "[&_iframe]:w-full [&_iframe]:max-w-full [&_video]:w-full [&_video]:rounded-xl",
//   "[&_figcaption]:-mt-5 [&_figcaption]:mb-8 [&_figcaption]:text-center [&_figcaption]:text-sm [&_figcaption]:text-muted-foreground",
//   "[&_hr]:my-10 sm:[&_hr]:my-14 [&_hr]:border-[#EFE7DC]",
//   // tables scroll sideways instead of breaking the layout
//   "[&_table]:my-8 [&_table]:block [&_table]:max-w-full [&_table]:overflow-x-auto [&_table]:text-base",
//   "[&_th]:border [&_th]:border-[#E3D9CB] [&_th]:bg-[#F1EAE0] [&_th]:px-3 [&_th]:py-2 [&_th]:text-left",
//   "[&_td]:border [&_td]:border-[#E3D9CB] [&_td]:px-3 [&_td]:py-2",
//   // code
//   "[&_code]:break-words [&_code]:rounded-md [&_code]:bg-[#F1EAE0] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-[0.9em]",
//   "[&_pre]:my-8 [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:bg-[#F1EAE0] [&_pre]:p-4 [&_pre]:text-sm sm:[&_pre]:p-5",
//   "[&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:break-normal",
// ].join(" ");

// /* ---------------- small UI pieces ---------------- */

// const ActionButton = ({
//   onClick,
//   label,
//   active,
//   children,
// }: {
//   onClick: () => void;
//   label: string;
//   active?: boolean;
//   children: React.ReactNode;
// }) => (
//   <button
//     type="button"
//     onClick={onClick}
//     aria-label={label}
//     title={label}
//     className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-200 sm:h-11 sm:w-11 ${
//       active
//         ? "border-primary bg-primary text-primary-foreground"
//         : "border-[#E3D9CB] bg-white text-muted-foreground hover:border-primary/50 hover:text-primary"
//     }`}
//   >
//     {children}
//   </button>
// );

// // Same card as the blog listing page
// const RelatedCard = ({ blog, onOpen }: { blog: any; onOpen: () => void }) => {
//   const date = formatDate(blog, "short");
//   const category = getCategory(blog);
//   const excerpt = blogContentToText(blog?.excerpt || blog?.content || "");

//   return (
//     <article
//       role="link"
//       tabIndex={0}
//       aria-label={blog.title}
//       onClick={onOpen}
//       onKeyDown={(e) => {
//         if (e.key === "Enter" || e.key === " ") {
//           e.preventDefault();
//           onOpen();
//         }
//       }}
//       className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-[#EFE7DC] bg-[#FBF8F3] transition-shadow duration-300 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
//     >
//       <div className="aspect-[16/9] overflow-hidden bg-[#F1EAE0]">
//         <img
//           src={blog.featured_image || blogImages[blog.id] || shilajit}
//           alt={blog.title}
//           loading="lazy"
//           className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
//         />
//       </div>
//       <div className="flex flex-1 flex-col p-5 sm:p-6">
//         <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.7rem] uppercase tracking-wide text-muted-foreground">
//           {date && (
//             <span className="flex items-center gap-1.5">
//               <Calendar className="h-3.5 w-3.5" />
//               {date}
//             </span>
//           )}
//           {category && <span className="font-semibold tracking-[0.14em] text-primary">{category}</span>}
//         </div>
//         <h3 className="mb-3 font-heading text-base font-bold uppercase leading-snug text-foreground transition-colors group-hover:text-primary sm:text-lg">
//           {blog.title}
//         </h3>
//         {excerpt && (
//           <p className="mb-6 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{excerpt}</p>
//         )}
//         <span className="mt-auto flex w-full items-center justify-center gap-1.5 rounded-md bg-[#F1EAE0] py-2.5 text-xs font-medium text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground sm:text-sm">
//           Read article
//           <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
//         </span>
//       </div>
//     </article>
//   );
// };

// /* ---------------- page ---------------- */

// const BlogDetail = () => {
//   const { slug } = useParams<{ slug: string }>();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const stateId: string | undefined = (location.state as any)?.id;

//   const [apiBlog, setApiBlog] = useState<any | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [imgLoaded, setImgLoaded] = useState(false);
//   const [progress, setProgress] = useState(0);
//   const [copied, setCopied] = useState(false);
//   const [saved, setSaved] = useState(false);
//   const [related, setRelated] = useState<any[]>([]);
//   const currentBlog = useRef<any | null>(null);
//   const articleRef = useRef<HTMLElement | null>(null);

//   useEffect(() => {
//     let cancelled = false;

//     const load = async () => {
//       if (!slug) {
//         setLoading(false);
//         return;
//       }

//       // Mock posts don't need the API
//       if (slug in blogData) {
//         setApiBlog(null);
//         setLoading(false);
//         return;
//       }

//       // Already showing this post (e.g. after the URL was tidied) — skip refetch
//       if (currentBlog.current && matchesBlog(currentBlog.current, slug)) {
//         setLoading(false);
//         return;
//       }

//       setLoading(true);

//       // 1) Came from "Read article": we have the id
//       let post = stateId ? await fetchById(stateId) : null;

//       // 2) Old id link or exact slug in the URL
//       if (!post) {
//         const direct = await fetchById(slug);
//         if (matchesBlog(direct, slug)) post = direct;
//       }

//       // 3) Refresh / shared link with the clean name
//       if (!post) post = await findInList(slug);

//       if (cancelled) return;

//       currentBlog.current = post;
//       setApiBlog(post);
//       setLoading(false);

//       // Always show the readable name in the address bar
//       if (post) {
//         const name = blogUrlName(post);
//         if (name && slug !== name) {
//           navigate(`/blog/${name}`, { replace: true, state: { id: post.id } });
//         }
//       }
//     };

//     load();
//     return () => {
//       cancelled = true;
//     };
//   }, [slug, stateId, navigate]);

//   const blogFromMock = slug ? blogData[slug as keyof typeof blogData] : undefined;
//   const blog: any = apiBlog || blogFromMock;

//   const heroImage = blog?.featured_image || blogImages[blog?.id] || blog?.image || shilajit;

//   // "More from our blog"
//   useEffect(() => {
//     if (!blog?.id) return;
//     let cancelled = false;
//     fetchPublished(6).then((posts) => {
//       if (!cancelled) setRelated(posts.filter((p) => p.id !== blog.id).slice(0, 2));
//     });
//     return () => {
//       cancelled = true;
//     };
//   }, [blog?.id]);

//   // Reading progress bar
//   useEffect(() => {
//     const onScroll = () => {
//       const el = articleRef.current;
//       if (!el) return;
//       const rect = el.getBoundingClientRect();
//       const total = el.offsetHeight - window.innerHeight;
//       const scrolled = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
//       setProgress(total > 0 ? (scrolled / total) * 100 : 0);
//     };
//     onScroll();
//     window.addEventListener("scroll", onScroll, { passive: true });
//     window.addEventListener("resize", onScroll);
//     return () => {
//       window.removeEventListener("scroll", onScroll);
//       window.removeEventListener("resize", onScroll);
//     };
//   }, [blog]);

//   // Saved state + reset hero animation per post
//   useEffect(() => {
//     setImgLoaded(false);
//     if (blog?.id) setSaved(readSaved().includes(blog.id));
//   }, [blog?.id]);

//   const toggleSave = () => {
//     if (!blog?.id) return;
//     const list = readSaved();
//     const next = list.includes(blog.id) ? list.filter((x) => x !== blog.id) : [...list, blog.id];
//     try {
//       localStorage.setItem(SAVED_KEY, JSON.stringify(next));
//     } catch {
//       /* storage unavailable */
//     }
//     setSaved(next.includes(blog.id));
//   };

//   const copyLink = async () => {
//     try {
//       await navigator.clipboard.writeText(window.location.href);
//       setCopied(true);
//       setTimeout(() => setCopied(false), 2000);
//     } catch {
//       /* ignore */
//     }
//   };

//   const handleShare = async () => {
//     const url = window.location.href;
//     try {
//       if (navigator.share) {
//         await navigator.share({ title: blog?.title, url });
//       } else {
//         await copyLink();
//       }
//     } catch {
//       // user cancelled share
//     }
//   };

//   const scrollToArticle = () => articleRef.current?.scrollIntoView({ behavior: "smooth" });

//   /* ---------- loading skeleton ---------- */
//   if (loading) {
//     return (
//       <div className="min-h-screen w-full overflow-x-hidden bg-background">
//         <Header />
//         <div className="min-h-[460px] w-full animate-pulse bg-[#E9E2D6] sm:min-h-[560px] lg:min-h-[680px]" />
//         <div className="h-28 w-full animate-pulse bg-[#F1EAE0]" />
//         <div className={`mx-auto max-w-3xl space-y-4 py-12 sm:py-16 ${PAGE_X}`}>
//           {[100, 92, 96, 70, 100, 85].map((w, i) => (
//             <div key={i} className="h-4 animate-pulse rounded bg-[#F1EAE0]" style={{ width: `${w}%` }} />
//           ))}
//         </div>
//         <Footer />
//       </div>
//     );
//   }

//   /* ---------- not found ---------- */
//   if (!blog) {
//     return (
//       <div className="min-h-screen w-full overflow-x-hidden bg-background">
//         <Header />
//         <section className={`w-full bg-[#F1EAE0] py-20 text-center sm:py-32 ${PAGE_X}`}>
//           <span className="mb-4 inline-block rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground">
//             404
//           </span>
//           <h1 className="mb-4 font-heading text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
//             We couldn't find that story
//           </h1>
//           <p className="mx-auto mb-8 max-w-md text-sm text-muted-foreground sm:mb-10 sm:text-base">
//             The article may have moved or been unpublished. Browse the latest posts instead.
//           </p>
//           <button
//             type="button"
//             onClick={() => navigate("/blogs")}
//             className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-primary-foreground transition-opacity hover:opacity-90"
//           >
//             <ArrowLeft className="h-4 w-4" />
//             Back to blogs
//           </button>
//         </section>
//         <Footer />
//       </div>
//     );
//   }

//   const author = getAuthor(blog);
//   const category = getCategory(blog);
//   const description = blog.description || blog.excerpt;
//   const readTime = getReadTime(blog);
//   const date = formatDate(blog);

//   return (
//     <div className="min-h-screen w-full overflow-x-hidden bg-background">
//       {/* Reading progress */}
//       <div className="fixed inset-x-0 top-0 z-50 h-1 bg-transparent">
//         <div
//           className="h-full bg-primary transition-[width] duration-150 ease-out"
//           style={{ width: `${progress}%` }}
//         />
//       </div>

//       <Header />

//       {/* ---------- Hero (same style as blog listing / homepage) ---------- */}
//       <section className="relative flex min-h-[460px] w-full flex-col overflow-hidden bg-[#E9E2D6] sm:min-h-[560px] lg:min-h-[680px]">
//         <img
//           src={heroImage}
//           alt={blog.title}
//           onLoad={() => setImgLoaded(true)}
//           className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-[1400ms] ease-out ${
//             imgLoaded ? "scale-100 opacity-100" : "scale-110 opacity-0"
//           }`}
//         />

//         {/* Left-side gradient; stronger on phones where the text spans the width */}
//         <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/20 sm:from-black/70 sm:via-black/35 sm:to-transparent lg:w-3/4" />

//         {/* Back button */}
//         <div className={`relative w-full pt-5 sm:pt-7 ${PAGE_X}`}>
//           <button
//             type="button"
//             onClick={() => navigate("/blogs")}
//             className="group inline-flex items-center gap-2 rounded-full bg-black/40 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition hover:bg-black/55 sm:text-sm"
//           >
//             <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
//             All articles
//           </button>
//         </div>

//         {/* Title block – vertically centred, left aligned */}
//         <div className={`relative flex w-full flex-1 items-center py-12 sm:py-16 ${PAGE_X}`}>
//           <div
//             className={`max-w-2xl text-left transition-all delay-150 duration-700 ease-out ${
//               imgLoaded ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
//             }`}
//           >
//             <span className="mb-4 inline-block rounded-full bg-black/40 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm sm:text-xs">
//               Organic Bloom · {category || "Blog"}
//             </span>

//             <h1 className="mb-5 break-words font-heading text-3xl font-bold leading-[1.15] text-white sm:text-4xl md:text-5xl lg:text-6xl">
//               {blog.title}
//             </h1>

//             <div className="mb-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-white/90 sm:gap-x-5 sm:text-sm">
//               {author && (
//                 <span className="flex items-center gap-2">
//                   <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-[0.65rem] font-semibold text-white ring-1 ring-white/40 sm:h-9 sm:w-9 sm:text-xs">
//                     {initials(author)}
//                   </span>
//                   <span className="font-medium text-white">{author}</span>
//                 </span>
//               )}
//               {date && (
//                 <span className="flex items-center gap-1.5">
//                   <Calendar className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
//                   {date}
//                 </span>
//               )}
//               <span className="flex items-center gap-1.5">
//                 <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
//                 {readTime}
//               </span>
//             </div>

//             <button
//               type="button"
//               onClick={scrollToArticle}
//               className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-primary shadow-sm transition-colors hover:bg-[#FBF8F3]"
//             >
//               Start reading
//               <ArrowRight className="h-4 w-4" />
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* ---------- Summary band (same position/style as Mission on the listing) ---------- */}
//       {description && (
//         <section className={`w-full bg-[#F1EAE0] py-10 text-center sm:py-14 ${PAGE_X}`}>
//           <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-primary sm:text-sm">
//             In this article
//           </h2>
//           <p className="mx-auto max-w-4xl font-heading text-lg italic leading-relaxed text-foreground sm:text-xl lg:text-2xl">
//             “{description}”
//           </p>
//         </section>
//       )}

//       {/* ---------- Article ---------- */}
//       <article ref={articleRef} className={`relative w-full scroll-mt-20 py-10 sm:py-14 md:py-20 ${PAGE_X}`}>
//         <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[64px_minmax(0,1fr)]">
//           {/* Sticky share rail (desktop only) */}
//           <aside className="hidden lg:block">
//             <div className="sticky top-28 flex flex-col items-center gap-3">
//               <ActionButton onClick={handleShare} label="Share article">
//                 <Share2 className="h-4 w-4" />
//               </ActionButton>
//               <ActionButton onClick={copyLink} label={copied ? "Link copied" : "Copy link"} active={copied}>
//                 {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
//               </ActionButton>
//               <ActionButton onClick={toggleSave} label={saved ? "Saved" : "Save for later"} active={saved}>
//                 <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
//               </ActionButton>
//             </div>
//           </aside>

//           <div className="mx-auto w-full min-w-0 max-w-3xl">
//             {/* Compact action row (phones & tablets) */}
//             <div className="mb-8 flex items-center justify-between gap-4 border-b border-[#EFE7DC] pb-5 lg:hidden">
//               <span className="flex items-center gap-1.5 text-xs uppercase tracking-wide text-muted-foreground">
//                 <Clock className="h-3.5 w-3.5" />
//                 {readTime}
//               </span>
//               <div className="flex items-center gap-2">
//                 <ActionButton onClick={handleShare} label="Share article">
//                   <Share2 className="h-4 w-4" />
//                 </ActionButton>
//                 <ActionButton onClick={copyLink} label={copied ? "Link copied" : "Copy link"} active={copied}>
//                   {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
//                 </ActionButton>
//                 <ActionButton onClick={toggleSave} label={saved ? "Saved" : "Save for later"} active={saved}>
//                   <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
//                 </ActionButton>
//               </div>
//             </div>

//             <div
//               className={proseClasses}
//               dangerouslySetInnerHTML={{ __html: sanitizeBlogHtml(getContent(blog)) }}
//             />

//             {/* Tags – same pill style as the category filters */}
//             {Array.isArray(blog.tags) && blog.tags.length > 0 && (
//               <div className="mt-12 flex flex-wrap gap-2 sm:mt-16">
//                 {blog.tags.map((tag: string) => (
//                   <span
//                     key={tag}
//                     className="rounded-md border border-[#E3D9CB] bg-white px-3 py-1 text-xs font-medium text-foreground sm:px-4 sm:py-1.5 sm:text-sm"
//                   >
//                     #{tag}
//                   </span>
//                 ))}
//               </div>
//             )}

//             {/* Closing card – cream card like the product/blog cards */}
//             <div className="mt-10 rounded-xl border border-[#EFE7DC] bg-[#FBF8F3] p-5 sm:mt-12 sm:p-8">
//               <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
//                 <div className="flex min-w-0 items-center gap-3 sm:gap-4">
//                   {author ? (
//                     <>
//                       <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-base font-semibold text-primary-foreground sm:h-14 sm:w-14 sm:text-lg">
//                         {initials(author)}
//                       </span>
//                       <div className="min-w-0">
//                         <p className="text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground sm:text-xs">
//                           Written by
//                         </p>
//                         <p className="truncate font-heading text-base font-semibold text-foreground sm:text-lg">
//                           {author}
//                         </p>
//                       </div>
//                     </>
//                   ) : (
//                     <div>
//                       <p className="font-heading text-base font-semibold text-foreground sm:text-lg">
//                         Enjoyed this article?
//                       </p>
//                       <p className="text-sm text-muted-foreground">Share it with someone who'd find it useful.</p>
//                     </div>
//                   )}
//                 </div>

//                 <div className="grid grid-cols-2 gap-2 sm:flex sm:shrink-0">
//                   <button
//                     type="button"
//                     onClick={handleShare}
//                     className="inline-flex items-center justify-center gap-2 rounded-md border border-[#E3D9CB] bg-white px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/50"
//                   >
//                     {copied ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
//                     {copied ? "Copied" : "Share"}
//                   </button>
//                   <button
//                     type="button"
//                     onClick={toggleSave}
//                     className={`inline-flex items-center justify-center gap-2 rounded-md border px-4 py-2 text-sm font-medium transition-colors ${
//                       saved
//                         ? "border-primary bg-primary text-primary-foreground"
//                         : "border-[#E3D9CB] bg-white text-foreground hover:border-primary/50"
//                     }`}
//                   >
//                     <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
//                     {saved ? "Saved" : "Save"}
//                   </button>
//                 </div>
//               </div>
//             </div>

//             <button
//               type="button"
//               onClick={() => navigate("/blogs")}
//               className="group mt-8 flex w-full items-center justify-center gap-1.5 rounded-md bg-[#F1EAE0] py-3 text-sm font-medium text-foreground transition-colors hover:bg-primary hover:text-primary-foreground sm:mt-10"
//             >
//               <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
//               Back to all articles
//             </button>
//           </div>
//         </div>
//       </article>

//       {/* ---------- More from our blog (same cards as the listing) ---------- */}
//       {related.length > 0 && (
//         <section className={`w-full border-t border-[#EFE7DC] py-12 sm:py-16 ${PAGE_X}`}>
//           <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
//             <div>
//               <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">More From Our Blog</h2>
//               <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
//                 Wellness tips, guides and stories from Organic Bloom
//               </p>
//             </div>
//             <button
//               type="button"
//               onClick={() => navigate("/blogs")}
//               className="shrink-0 text-xs text-foreground underline underline-offset-4 hover:text-primary sm:text-sm"
//             >
//               View all
//             </button>
//           </div>

//           <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
//             {related.map((post) => (
//               <RelatedCard
//                 key={post.id}
//                 blog={post}
//                 onOpen={() => {
//                   window.scrollTo({ top: 0 });
//                   navigate(`/blog/${blogUrlName(post)}`, { state: { id: post.id } });
//                 }}
//               />
//             ))}
//           </div>
//         </section>
//       )}

//       <Footer />
//     </div>
//   );
// };

// export default BlogDetail;
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Calendar, Clock, Share2, Heart, Link2, Check } from "lucide-react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { buildApiUrl, API_CONFIG } from "@/lib/config";
import { sanitizeBlogHtml, blogContentToText } from "@/lib/blogContent";
import { blogUrlName, matchesBlog } from "@/lib/slug";
import shilajit from "@/assets/blog.jpeg";

// Blog id -> imported image (used when featured_image is null in the database)
const blogImages: Record<string, string> = {
  "17b626ab-af6b-455d-b12d-e1a35cdeb547": shilajit,
};

// Mock blog data - used as a fallback when the API has no matching post
const blogData = {
  "organic-gardening-tips": {
    id: "organic-gardening-tips",
    slug: "organic-gardening-tips",
    title: "Organic Gardening Tips",
    category: "GARDENING",
    description: "Learn essential techniques for growing your own organic vegetables and herbs at home.",
    date: "March 15, 2024",
    readTime: "5 min read",
    author: "Samuel Okoth",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&h=600&fit=crop&crop=center",
    content: `
      <p>Organic gardening is more than just avoiding synthetic pesticides and fertilizers. It's about creating a sustainable ecosystem in your own backyard that works in harmony with nature.</p>
      <h2>Getting Started with Organic Gardening</h2>
      <p>Before you plant your first seed, it's important to understand your soil. Healthy soil is the foundation of any successful organic garden. Start by testing your soil's pH levels and nutrient content. Most vegetables prefer a slightly acidic soil with a pH between 6.0 and 7.0.</p>
      <h2>Essential Organic Techniques</h2>
      <p>Composting is one of the most important practices in organic gardening. Create your own compost using kitchen scraps, yard waste, and other organic materials. This not only reduces waste but also provides your plants with rich, nutrient-dense soil.</p>
      <p>Companion planting is another key technique. Certain plants grow better together, helping each other by repelling pests, improving soil nutrients, or providing shade. For example, planting marigolds near tomatoes can help deter harmful insects.</p>
      <h2>Natural Pest Control</h2>
      <p>Instead of reaching for chemical pesticides, try natural alternatives. Neem oil, diatomaceous earth, and beneficial insects like ladybugs can help control pest populations without harming your plants or the environment.</p>
      <h2>Water Conservation</h2>
      <p>Efficient watering is crucial for organic gardens. Use drip irrigation systems or soaker hoses to deliver water directly to plant roots, reducing waste and preventing fungal diseases.</p>
    `,
    tags: ["gardening", "organic", "sustainability", "vegetables", "composting"]
  },
  "superfood-nutrition": {
    id: "superfood-nutrition",
    slug: "superfood-nutrition",
    title: "Superfood Nutrition Guide",
    category: "NUTRITION",
    description: "Discover the power of superfoods and how to incorporate them into your daily diet.",
    date: "March 12, 2024",
    readTime: "7 min read",
    author: "Samuel Okoth",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1200&h=600&fit=crop&crop=center",
    content: `
      <p>Superfoods are nutrient-dense foods that offer exceptional health benefits. They're packed with vitamins, minerals, antioxidants, and other compounds that can boost your overall well-being.</p>
      <h2>What Makes a Food "Super"?</h2>
      <p>Superfoods are characterized by their high nutrient density relative to their caloric content. They typically contain high levels of antioxidants, healthy fats, fiber, and phytochemicals that support various bodily functions.</p>
      <h2>Top Superfoods to Include</h2>
      <p>Berries, especially blueberries and acai berries, are rich in antioxidants that fight free radicals. Leafy greens like kale and spinach provide essential vitamins and minerals. Nuts and seeds offer healthy fats and protein.</p>
      <h2>Incorporating Superfoods Daily</h2>
      <p>Start your day with a smoothie bowl topped with berries and chia seeds. Add leafy greens to your salads and sandwiches. Snack on nuts and seeds throughout the day for sustained energy.</p>
    `,
    tags: ["nutrition", "superfoods", "health", "antioxidants", "wellness"]
  },
  "sustainable-farming": {
    id: "sustainable-farming",
    slug: "sustainable-farming",
    title: "Sustainable Farming Practices",
    category: "SUSTAINABILITY",
    description: "Explore eco-friendly farming methods that protect our planet while producing quality food.",
    date: "March 10, 2024",
    readTime: "6 min read",
    author: "Samuel Okoth",
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1200&h=600&fit=crop&crop=center",
    content: `
      <p>Sustainable farming is about meeting today's food needs without compromising the ability of future generations to meet their own needs. It's a holistic approach that considers environmental, social, and economic factors.</p>
      <h2>Key Principles of Sustainable Farming</h2>
      <p>Soil health is paramount in sustainable farming. Practices like crop rotation, cover cropping, and reduced tillage help maintain soil structure and fertility while preventing erosion.</p>
      <h2>Water Management</h2>
      <p>Efficient water use through drip irrigation, rainwater harvesting, and proper drainage systems helps conserve this precious resource while ensuring crops get the water they need.</p>
      <h2>Biodiversity and Ecosystem Health</h2>
      <p>Maintaining diverse ecosystems on farms supports beneficial insects, birds, and other wildlife while naturally controlling pests and diseases.</p>
    `,
    tags: ["farming", "sustainability", "environment", "biodiversity", "conservation"]
  },
  "organic-cooking-basics": {
    id: "organic-cooking-basics",
    slug: "organic-cooking-basics",
    title: "Organic Cooking Basics",
    category: "COOKING",
    description: "Master the fundamentals of cooking with organic ingredients for maximum flavor and nutrition.",
    date: "March 8, 2024",
    readTime: "8 min read",
    author: "Samuel Okoth",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=600&fit=crop&crop=center",
    content: `
      <p>Cooking with organic ingredients isn't just about health benefits—it's about experiencing the true flavors of food as nature intended. Organic produce often has more intense, complex flavors than conventionally grown alternatives.</p>
      <h2>Selecting Quality Organic Ingredients</h2>
      <p>Look for vibrant colors, firm textures, and fresh aromas when selecting organic produce. Seasonal ingredients typically offer the best flavor and nutritional value.</p>
      <h2>Cooking Techniques for Organic Foods</h2>
      <p>Gentle cooking methods like steaming, roasting, and sautéing help preserve the nutrients and natural flavors of organic ingredients. Avoid overcooking to maintain texture and taste.</p>
      <h2>Building Flavor Profiles</h2>
      <p>Use fresh herbs, spices, and aromatics to enhance the natural flavors of organic ingredients. Simple preparations often highlight the quality of organic produce best.</p>
    `,
    tags: ["cooking", "organic", "flavor", "nutrition", "techniques"]
  },
  "wellness-trends": {
    id: "wellness-trends",
    slug: "wellness-trends",
    title: "Organic Wellness Trends",
    category: "WELLNESS",
    description: "Exploring the latest trends in organic living and sustainable wellness practices.",
    date: "March 5, 2024",
    readTime: "4 min read",
    author: "Samuel Okoth",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&h=600&fit=crop&crop=center",
    content: `
      <p>The wellness industry is evolving rapidly, with more people embracing organic and sustainable approaches to health and well-being. These trends reflect a growing awareness of the connection between personal health and environmental health.</p>
      <h2>Plant-Based Nutrition</h2>
      <p>More people are adopting plant-based diets, recognizing the health and environmental benefits of reducing animal product consumption.</p>
      <h2>Mindful Eating</h2>
      <p>The practice of mindful eating encourages people to slow down, savor their food, and develop a deeper connection with what they consume.</p>
      <h2>Natural Skincare and Beauty</h2>
      <p>Consumers are increasingly choosing organic and natural beauty products, avoiding harsh chemicals and synthetic ingredients.</p>
    `,
    tags: ["wellness", "trends", "health", "sustainability", "lifestyle"]
  },
  "sustainable-living-guide": {
    id: "sustainable-living-guide",
    slug: "sustainable-living-guide",
    title: "Sustainable Living Guide",
    category: "LIFESTYLE",
    description: "A comprehensive guide to adopting sustainable practices in your daily life.",
    date: "March 3, 2024",
    readTime: "9 min read",
    author: "Samuel Okoth",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&h=600&fit=crop&crop=center",
    content: `
      <p>Sustainable living is about making conscious choices that reduce your environmental impact while improving your quality of life. It's not about perfection, but about progress and making better choices every day.</p>
      <h2>Reduce, Reuse, Recycle</h2>
      <p>The classic three R's are still the foundation of sustainable living. Focus on reducing consumption, reusing items whenever possible, and recycling properly.</p>
      <h2>Energy Conservation</h2>
      <p>Simple changes like switching to LED bulbs, using programmable thermostats, and unplugging electronics can significantly reduce your energy consumption.</p>
      <h2>Waste Reduction</h2>
      <p>Composting food scraps, using reusable containers, and buying in bulk can help minimize waste in your daily life.</p>
      <h2>Transportation Choices</h2>
      <p>Walking, biking, carpooling, or using public transportation reduces your carbon footprint while often saving money and improving your health.</p>
    `,
    tags: ["sustainability", "lifestyle", "environment", "conservation", "green-living"]
  }
};

/* ---------------- shared layout ---------------- */

// Same full-width horizontal padding as the blog listing page
const PAGE_X = "px-4 sm:px-6 lg:px-10 xl:px-16";

// Author shown on every blog post
const AUTHOR_NAME = "Samuel Okoth";
const AUTHOR_ROLE = "Nutritionist";

/* ---------------- helpers ---------------- */

const formatDate = (blog: any, month: "long" | "short" = "long") => {
  if (blog?.published_at) {
    const d = new Date(blog.published_at);
    if (!isNaN(d.getTime())) {
      return d.toLocaleDateString(undefined, { year: "numeric", month, day: "numeric" });
    }
  }
  return blog?.date || null;
};

const getContent = (blog: any) => blog?.content || blog?.structured_content?.content || "";

const getReadTime = (blog: any) => {
  if (blog?.readTime) return blog.readTime;
  if (blog?.read_time) return `${blog.read_time} min read`;
  const words = getContent(blog)
    .replace(/<[^>]+>/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 220))} min read`;
};

// Every post is credited to the same author
const getAuthor = (_blog: any): string => AUTHOR_NAME;

const getCategory = (blog: any): string | null => {
  if (typeof blog?.category === "string") return blog.category;
  return blog?.category?.name || null;
};

const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

const SAVED_KEY = "saved-blogs";
const readSaved = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(SAVED_KEY) || "[]");
  } catch {
    return [];
  }
};

// Fetch one post by id (or exact slug) from the existing detail endpoint
const fetchById = async (idOrSlug: string) => {
  try {
    const res = await fetch(
      `${buildApiUrl(API_CONFIG.ENDPOINTS.BLOGS.DETAIL)}/${encodeURIComponent(idOrSlug)}`
    );
    const data = await res.json().catch(() => ({}));
    if (res.ok && data?.success && data?.data && !Array.isArray(data.data)) {
      return data.data;
    }
  } catch {
    /* ignore */
  }
  return null;
};

// Published posts list (used for refresh/shared links and "More from our blog")
const fetchPublished = async (limit = 100): Promise<any[]> => {
  try {
    const res = await fetch(
      `${buildApiUrl(API_CONFIG.ENDPOINTS.BLOGS.LIST)}?page=1&limit=${limit}&status=published`
    );
    const data = await res.json().catch(() => ({}));
    if (res.ok && data?.success) return data.data?.posts || [];
  } catch {
    /* ignore */
  }
  return [];
};

const findInList = async (urlName: string) => {
  const posts = await fetchPublished(100);
  return posts.find((p) => matchesBlog(p, urlName)) || null;
};

/* ---------------- article typography ---------------- */

const proseClasses = [
  "flow-root break-words text-[1rem] leading-[1.7] text-foreground/90 sm:text-[1.0625rem] sm:leading-[1.75]",
  // paragraphs + drop cap on the first one
  "[&_p]:mb-4 sm:[&_p]:mb-5",
  "[&>p:first-of-type]:first-letter:float-left [&>p:first-of-type]:first-letter:mr-2.5 [&>p:first-of-type]:first-letter:mt-1",
  "[&>p:first-of-type]:first-letter:text-5xl sm:[&>p:first-of-type]:first-letter:text-6xl",
  "[&>p:first-of-type]:first-letter:font-heading [&>p:first-of-type]:first-letter:font-bold",
  "[&>p:first-of-type]:first-letter:leading-[0.85] [&>p:first-of-type]:first-letter:text-primary",
  // headings (tighter margins)
  "[&_h1]:mt-8 [&_h1]:mb-3 [&_h1]:text-2xl [&_h1]:leading-tight sm:[&_h1]:mt-10 sm:[&_h1]:mb-4 sm:[&_h1]:text-3xl",
  "[&_h1]:font-heading [&_h1]:font-bold [&_h1]:text-foreground",
  "[&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:leading-tight sm:[&_h2]:mt-10 sm:[&_h2]:mb-4 sm:[&_h2]:text-2xl",
  "[&_h2]:font-heading [&_h2]:font-bold [&_h2]:text-foreground",
  "[&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-lg sm:[&_h3]:mt-8 sm:[&_h3]:mb-3 sm:[&_h3]:text-xl",
  "[&_h3]:font-heading [&_h3]:font-semibold [&_h3]:text-foreground",
  // emphasis + links
  "[&_b]:font-semibold [&_strong]:font-semibold [&_b]:text-foreground [&_strong]:text-foreground",
  "[&_a]:break-words [&_a]:text-primary [&_a]:font-medium [&_a]:underline [&_a]:decoration-primary/30 [&_a]:underline-offset-4 hover:[&_a]:decoration-primary",
  // lists
  "[&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-5 sm:[&_ul]:my-5 sm:[&_ul]:pl-6",
  "[&_ol]:my-4 [&_ol]:list-decimal [&_ol]:pl-5 sm:[&_ol]:my-5 sm:[&_ol]:pl-6",
  "[&_li]:my-1 [&_li]:pl-1 sm:[&_li]:my-1.5 [&_li::marker]:text-primary",
  // quotes – beige band like the Testimonials / Mission sections
  "[&_blockquote]:my-6 [&_blockquote]:rounded-xl [&_blockquote]:border-l-4 [&_blockquote]:border-primary [&_blockquote]:bg-[#F1EAE0]",
  "[&_blockquote]:px-5 [&_blockquote]:py-4 [&_blockquote]:font-heading [&_blockquote]:text-lg [&_blockquote]:italic [&_blockquote]:text-foreground",
  "sm:[&_blockquote]:my-8 sm:[&_blockquote]:px-6 sm:[&_blockquote]:py-5",
  // images: height-capped on mobile, floated beside the text on desktop
  "[&_img]:mx-auto [&_img]:my-6 [&_img]:h-auto [&_img]:max-h-[60vh] [&_img]:w-auto [&_img]:max-w-full [&_img]:rounded-xl [&_img]:border [&_img]:border-[#EFE7DC]",
  "lg:[&_img]:float-right lg:[&_img]:ml-8 lg:[&_img]:mt-1 lg:[&_img]:mb-4 lg:[&_img]:w-[45%] lg:[&_img]:max-h-none",
  "lg:[&_figure]:float-right lg:[&_figure]:ml-8 lg:[&_figure]:mb-4 lg:[&_figure]:w-[45%]",
  "lg:[&_figure_img]:float-none lg:[&_figure_img]:m-0 lg:[&_figure_img]:w-full",
  "[&_figcaption]:-mt-4 [&_figcaption]:mb-6 [&_figcaption]:text-center [&_figcaption]:text-sm [&_figcaption]:text-muted-foreground lg:[&_figcaption]:mt-2 lg:[&_figcaption]:mb-0",
  // block elements always start below a floated image
  "[&_h1]:clear-both [&_h2]:clear-both [&_hr]:clear-both [&_table]:clear-both [&_pre]:clear-both [&_iframe]:clear-both [&_video]:clear-both",
  // other media
  "[&_iframe]:w-full [&_iframe]:max-w-full [&_video]:w-full [&_video]:rounded-xl",
  "[&_hr]:my-8 sm:[&_hr]:my-10 [&_hr]:border-[#EFE7DC]",
  // tables scroll sideways instead of breaking the layout
  "[&_table]:my-6 [&_table]:block [&_table]:max-w-full [&_table]:overflow-x-auto [&_table]:text-base",
  "[&_th]:border [&_th]:border-[#E3D9CB] [&_th]:bg-[#F1EAE0] [&_th]:px-3 [&_th]:py-2 [&_th]:text-left",
  "[&_td]:border [&_td]:border-[#E3D9CB] [&_td]:px-3 [&_td]:py-2",
  // code
  "[&_code]:break-words [&_code]:rounded-md [&_code]:bg-[#F1EAE0] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-[0.9em]",
  "[&_pre]:my-6 [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:bg-[#F1EAE0] [&_pre]:p-4 [&_pre]:text-sm sm:[&_pre]:p-5",
  "[&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:break-normal",
].join(" ");

/* ---------------- small UI pieces ---------------- */

const ActionButton = ({
  onClick,
  label,
  active,
  children,
}: {
  onClick: () => void;
  label: string;
  active?: boolean;
  children: React.ReactNode;
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    title={label}
    className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-200 sm:h-11 sm:w-11 ${
      active
        ? "border-primary bg-primary text-primary-foreground"
        : "border-[#E3D9CB] bg-white text-muted-foreground hover:border-primary/50 hover:text-primary"
    }`}
  >
    {children}
  </button>
);

// Same card as the blog listing page
const RelatedCard = ({ blog, onOpen }: { blog: any; onOpen: () => void }) => {
  const date = formatDate(blog, "short");
  const category = getCategory(blog);
  const excerpt = blogContentToText(blog?.excerpt || blog?.content || "");

  return (
    <article
      role="link"
      tabIndex={0}
      aria-label={blog.title}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-[#EFE7DC] bg-[#FBF8F3] transition-shadow duration-300 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <div className="aspect-[16/9] overflow-hidden bg-[#F1EAE0]">
        <img
          src={blog.featured_image || blogImages[blog.id] || shilajit}
          alt={blog.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.7rem] uppercase tracking-wide text-muted-foreground">
          {date && (
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {date}
            </span>
          )}
          {category && <span className="font-semibold tracking-[0.14em] text-primary">{category}</span>}
        </div>
        <h3 className="mb-3 font-heading text-base font-bold uppercase leading-snug text-foreground transition-colors group-hover:text-primary sm:text-lg">
          {blog.title}
        </h3>
        {excerpt && (
          <p className="mb-6 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{excerpt}</p>
        )}
        <span className="mt-auto flex w-full items-center justify-center gap-1.5 rounded-md bg-[#F1EAE0] py-2.5 text-xs font-medium text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground sm:text-sm">
          Read article
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
};

/* ---------------- page ---------------- */

const BlogDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const stateId: string | undefined = (location.state as any)?.id;

  const [apiBlog, setApiBlog] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [related, setRelated] = useState<any[]>([]);
  const currentBlog = useRef<any | null>(null);
  const articleRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      if (!slug) {
        setLoading(false);
        return;
      }

      // Mock posts don't need the API
      if (slug in blogData) {
        setApiBlog(null);
        setLoading(false);
        return;
      }

      // Already showing this post (e.g. after the URL was tidied) — skip refetch
      if (currentBlog.current && matchesBlog(currentBlog.current, slug)) {
        setLoading(false);
        return;
      }

      setLoading(true);

      // 1) Came from "Read article": we have the id
      let post = stateId ? await fetchById(stateId) : null;

      // 2) Old id link or exact slug in the URL
      if (!post) {
        const direct = await fetchById(slug);
        if (matchesBlog(direct, slug)) post = direct;
      }

      // 3) Refresh / shared link with the clean name
      if (!post) post = await findInList(slug);

      if (cancelled) return;

      currentBlog.current = post;
      setApiBlog(post);
      setLoading(false);

      // Always show the readable name in the address bar
      if (post) {
        const name = blogUrlName(post);
        if (name && slug !== name) {
          navigate(`/blog/${name}`, { replace: true, state: { id: post.id } });
        }
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [slug, stateId, navigate]);

  const blogFromMock = slug ? blogData[slug as keyof typeof blogData] : undefined;
  const blog: any = apiBlog || blogFromMock;

  const heroImage = blog?.featured_image || blogImages[blog?.id] || blog?.image || shilajit;

  // "More from our blog"
  useEffect(() => {
    if (!blog?.id) return;
    let cancelled = false;
    fetchPublished(6).then((posts) => {
      if (!cancelled) setRelated(posts.filter((p) => p.id !== blog.id).slice(0, 2));
    });
    return () => {
      cancelled = true;
    };
  }, [blog?.id]);

  // Reading progress bar
  useEffect(() => {
    const onScroll = () => {
      const el = articleRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const scrolled = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
      setProgress(total > 0 ? (scrolled / total) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [blog]);

  // Saved state + reset hero animation per post
  useEffect(() => {
    setImgLoaded(false);
    if (blog?.id) setSaved(readSaved().includes(blog.id));
  }, [blog?.id]);

  const toggleSave = () => {
    if (!blog?.id) return;
    const list = readSaved();
    const next = list.includes(blog.id) ? list.filter((x) => x !== blog.id) : [...list, blog.id];
    try {
      localStorage.setItem(SAVED_KEY, JSON.stringify(next));
    } catch {
      /* storage unavailable */
    }
    setSaved(next.includes(blog.id));
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: blog?.title, url });
      } else {
        await copyLink();
      }
    } catch {
      // user cancelled share
    }
  };

  const scrollToArticle = () => articleRef.current?.scrollIntoView({ behavior: "smooth" });

  /* ---------- loading skeleton ---------- */
  if (loading) {
    return (
      <div className="min-h-screen w-full overflow-x-hidden bg-background">
        <Header />
        <div className="min-h-[460px] w-full animate-pulse bg-[#E9E2D6] sm:min-h-[560px] lg:min-h-[680px]" />
        <div className="h-28 w-full animate-pulse bg-[#F1EAE0]" />
        <div className={`mx-auto max-w-4xl space-y-4 py-12 sm:py-16 xl:max-w-5xl ${PAGE_X}`}>
          {[100, 92, 96, 70, 100, 85].map((w, i) => (
            <div key={i} className="h-4 animate-pulse rounded bg-[#F1EAE0]" style={{ width: `${w}%` }} />
          ))}
        </div>
        <Footer />
      </div>
    );
  }

  /* ---------- not found ---------- */
  if (!blog) {
    return (
      <div className="min-h-screen w-full overflow-x-hidden bg-background">
        <Header />
        <section className={`w-full bg-[#F1EAE0] py-20 text-center sm:py-32 ${PAGE_X}`}>
          <span className="mb-4 inline-block rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground">
            404
          </span>
          <h1 className="mb-4 font-heading text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
            We couldn't find that story
          </h1>
          <p className="mx-auto mb-8 max-w-md text-sm text-muted-foreground sm:mb-10 sm:text-base">
            The article may have moved or been unpublished. Browse the latest posts instead.
          </p>
          <button
            type="button"
            onClick={() => navigate("/blogs")}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-primary-foreground transition-opacity hover:opacity-90"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to blogs
          </button>
        </section>
        <Footer />
      </div>
    );
  }

  const author = getAuthor(blog);
  const category = getCategory(blog);
  const description = blog.description || blog.excerpt;
  const readTime = getReadTime(blog);
  const date = formatDate(blog);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-background">
      {/* Reading progress */}
      <div className="fixed inset-x-0 top-0 z-50 h-1 bg-transparent">
        <div
          className="h-full bg-primary transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <Header />

      {/* ---------- Hero (same style as blog listing / homepage) ---------- */}
      <section className="relative flex min-h-[460px] w-full flex-col overflow-hidden bg-[#E9E2D6] sm:min-h-[560px] lg:min-h-[680px]">
        <img
          src={heroImage}
          alt={blog.title}
          onLoad={() => setImgLoaded(true)}
          className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-[1400ms] ease-out ${
            imgLoaded ? "scale-100 opacity-100" : "scale-110 opacity-0"
          }`}
        />

        {/* Left-side gradient; stronger on phones where the text spans the width */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/20 sm:from-black/70 sm:via-black/35 sm:to-transparent lg:w-3/4" />

        {/* Back button */}
        <div className={`relative w-full pt-5 sm:pt-7 ${PAGE_X}`}>
          <button
            type="button"
            onClick={() => navigate("/blogs")}
            className="group inline-flex items-center gap-2 rounded-full bg-black/40 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition hover:bg-black/55 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            All articles
          </button>
        </div>

        {/* Title block – vertically centred, left aligned */}
        <div className={`relative flex w-full flex-1 items-center py-12 sm:py-16 ${PAGE_X}`}>
          <div
            className={`max-w-2xl text-left transition-all delay-150 duration-700 ease-out ${
              imgLoaded ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            <span className="mb-4 inline-block rounded-full bg-black/40 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm sm:text-xs">
              Organic Bloom · {category || "Blog"}
            </span>

            <h1 className="mb-5 break-words font-heading text-3xl font-bold leading-[1.15] text-white sm:text-4xl md:text-5xl lg:text-6xl">
              {blog.title}
            </h1>

            <div className="mb-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-white/90 sm:gap-x-5 sm:text-sm">
              <span className="flex items-center gap-2">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-[0.65rem] font-semibold text-white ring-1 ring-white/40 sm:h-9 sm:w-9 sm:text-xs">
                  {initials(author)}
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="font-medium text-white">{author}</span>
                  <span className="text-[0.65rem] text-white/75 sm:text-xs">{AUTHOR_ROLE}</span>
                </span>
              </span>
              {date && (
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  {date}
                </span>
              )}
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                {readTime}
              </span>
            </div>

            <button
              type="button"
              onClick={scrollToArticle}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-primary shadow-sm transition-colors hover:bg-[#FBF8F3]"
            >
              Start reading
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ---------- Summary band (same position/style as Mission on the listing) ---------- */}
      {description && (
        <section className={`w-full bg-[#F1EAE0] py-10 text-center sm:py-14 ${PAGE_X}`}>
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-primary sm:text-sm">
            In this article
          </h2>
          <p className="mx-auto max-w-4xl font-heading text-lg italic leading-relaxed text-foreground sm:text-xl lg:text-2xl">
            “{description}”
          </p>
        </section>
      )}

      {/* ---------- Article (wider column so content runs less vertically) ---------- */}
      <article ref={articleRef} className={`relative w-full scroll-mt-20 py-10 sm:py-12 md:py-14 ${PAGE_X}`}>
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[56px_minmax(0,1fr)] lg:gap-10">
          {/* Sticky share rail (desktop only) */}
          <aside className="hidden lg:block">
            <div className="sticky top-28 flex flex-col items-center gap-3">
              <ActionButton onClick={handleShare} label="Share article">
                <Share2 className="h-4 w-4" />
              </ActionButton>
              <ActionButton onClick={copyLink} label={copied ? "Link copied" : "Copy link"} active={copied}>
                {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
              </ActionButton>
              <ActionButton onClick={toggleSave} label={saved ? "Saved" : "Save for later"} active={saved}>
                <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
              </ActionButton>
            </div>
          </aside>

          <div className="mx-auto w-full min-w-0 max-w-4xl xl:max-w-5xl">
            {/* Compact action row (phones & tablets) */}
            <div className="mb-6 flex items-center justify-between gap-4 border-b border-[#EFE7DC] pb-4 lg:hidden">
              <span className="flex items-center gap-1.5 text-xs uppercase tracking-wide text-muted-foreground">
                <Clock className="h-3.5 w-3.5" />
                {readTime}
              </span>
              <div className="flex items-center gap-2">
                <ActionButton onClick={handleShare} label="Share article">
                  <Share2 className="h-4 w-4" />
                </ActionButton>
                <ActionButton onClick={copyLink} label={copied ? "Link copied" : "Copy link"} active={copied}>
                  {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
                </ActionButton>
                <ActionButton onClick={toggleSave} label={saved ? "Saved" : "Save for later"} active={saved}>
                  <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
                </ActionButton>
              </div>
            </div>

            <div
              className={proseClasses}
              dangerouslySetInnerHTML={{ __html: sanitizeBlogHtml(getContent(blog)) }}
            />

            {/* Tags – same pill style as the category filters */}
            {Array.isArray(blog.tags) && blog.tags.length > 0 && (
              <div className="mt-10 flex flex-wrap gap-2">
                {blog.tags.map((tag: string) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#E3D9CB] bg-white px-3 py-1 text-xs font-medium text-foreground sm:px-4 sm:py-1.5 sm:text-sm"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Closing card – cream card like the product/blog cards */}
            <div className="mt-8 rounded-xl border border-[#EFE7DC] bg-[#FBF8F3] p-5 sm:mt-10 sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-base font-semibold text-primary-foreground sm:h-14 sm:w-14 sm:text-lg">
                    {initials(author)}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground sm:text-xs">
                      Written by
                    </p>
                    <p className="truncate font-heading text-base font-semibold text-foreground sm:text-lg">
                      {author}
                    </p>
                    <p className="text-xs text-muted-foreground sm:text-sm">{AUTHOR_ROLE}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 sm:flex sm:shrink-0">
                  <button
                    type="button"
                    onClick={handleShare}
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-[#E3D9CB] bg-white px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/50"
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
                    {copied ? "Copied" : "Share"}
                  </button>
                  <button
                    type="button"
                    onClick={toggleSave}
                    className={`inline-flex items-center justify-center gap-2 rounded-md border px-4 py-2 text-sm font-medium transition-colors ${
                      saved
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-[#E3D9CB] bg-white text-foreground hover:border-primary/50"
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
                    {saved ? "Saved" : "Save"}
                  </button>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate("/blogs")}
              className="group mt-6 flex w-full items-center justify-center gap-1.5 rounded-md bg-[#F1EAE0] py-3 text-sm font-medium text-foreground transition-colors hover:bg-primary hover:text-primary-foreground sm:mt-8"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to all articles
            </button>
          </div>
        </div>
      </article>

      {/* ---------- More from our blog (same cards as the listing) ---------- */}
      {related.length > 0 && (
        <section className={`w-full border-t border-[#EFE7DC] py-12 sm:py-16 ${PAGE_X}`}>
          <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">More From Our Blog</h2>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                Wellness tips, guides and stories from Organic Bloom
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate("/blogs")}
              className="shrink-0 text-xs text-foreground underline underline-offset-4 hover:text-primary sm:text-sm"
            >
              View all
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            {related.map((post) => (
              <RelatedCard
                key={post.id}
                blog={post}
                onOpen={() => {
                  window.scrollTo({ top: 0 });
                  navigate(`/blog/${blogUrlName(post)}`, { state: { id: post.id } });
                }}
              />
            ))}
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default BlogDetail;