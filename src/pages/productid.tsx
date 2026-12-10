// // // import { useState, useEffect, useMemo } from "react";
// // // import { useParams, useNavigate, useLocation } from "react-router-dom";
// // // import { Button } from "@/components/ui/button";
// // // import { Badge } from "@/components/ui/badge";
// // // import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
// // // import { Input } from "@/components/ui/input";
// // // import { Label } from "@/components/ui/label";
// // // import { Separator } from "@/components/ui/separator";
// // // import { Leaf, Shield, Heart, Star, Truck, RotateCcw, Award, Plus, Minus, ShoppingCart, Check, ArrowLeft, XCircle, User, Eye, EyeOff, Loader2 } from "lucide-react";
// // // import Header from "@/components/Header";
// // // import Footer from "@/components/Footer";
// // // import { productsData } from "@/lib/products";
// // // import { buildApiUrl, API_CONFIG } from "@/lib/config";
// // // import { useCart } from "@/context/CartContext";
// // // import { useMaterialToast } from "@/hooks/useMaterialToast";
// // // import { useUserAuth } from "@/context/UserAuthContext";

// // // interface LoginFormData {
// // //   email: string;
// // //   password: string;
// // // }

// // // interface RegisterFormData {
// // //   firstName: string;
// // //   lastName: string;
// // //   email: string;
// // //   password: string;
// // //   confirmPassword: string;
// // //   phone: string;
// // // }

// // // const LoginForm = ({ onSuccess, onSwitchToSignup }: { onSuccess: () => void; onSwitchToSignup: () => void }) => {
// // //   const { setToken } = useUserAuth();
// // //   const navigate = useNavigate();
// // //   const [formData, setFormData] = useState<LoginFormData>({
// // //     email: '',
// // //     password: '',
// // //   });
// // //   const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
// // //   const [isLoading, setIsLoading] = useState(false);
// // //   const [showPassword, setShowPassword] = useState(false);

// // //   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// // //     const { name, value } = e.target;
// // //     setFormData((prev) => ({ ...prev, [name]: value }));
// // //   };

// // //   const togglePasswordVisibility = () => setShowPassword(!showPassword);

// // //   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
// // //     e.preventDefault();

// // //     if (formData.password.length < 6) {
// // //       setMessage({ text: 'Password must be at least 6 characters long.', type: 'error' });
// // //       return;
// // //     }

// // //     setIsLoading(true);
// // //     setMessage(null);

// // //     try {
// // //       const response = await fetch('https://bloom-backend-2.onrender.com/api/v1/auth/login', {
// // //         method: 'POST',
// // //         headers: { 'Content-Type': 'application/json' },
// // //         body: JSON.stringify(formData),
// // //       });

// // //       const data = await response.json();

// // //       if (response.ok && data.success) {
// // //         const accessToken = data.data?.accessToken;
// // //         const refreshToken = data.data?.refreshToken || data.refreshToken || data.refresh_token;
// // //         const accessTokenExpires = data.data?.accessTokenExpires;
// // //         const refreshTokenExpires = data.data?.refreshTokenExpires;
// // //         if (accessToken) {
// // //           setToken(accessToken, refreshToken, accessTokenExpires, refreshTokenExpires);
// // //         }
// // //         setMessage({ text: 'Login successful!', type: 'success' });
// // //         setTimeout(() => {
// // //           onSuccess();
// // //         }, 1500);
// // //       } else {
// // //         setMessage({ text: data.message || 'Login failed. Please check your credentials.', type: 'error' });
// // //       }
// // //     } catch (error) {
// // //       console.error('Login error:', error);
// // //       setMessage({ text: 'Network error. Please check your connection.', type: 'error' });
// // //     } finally {
// // //       setIsLoading(false);
// // //     }
// // //   };

// // //   return (
// // //     <>
// // //       <form className="space-y-6" onSubmit={handleSubmit}>
// // //         <div>
// // //           <Label htmlFor="email" className="text-sm font-medium text-foreground">
// // //             Email <span className="text-destructive">*</span>
// // //           </Label>
// // //           <Input
// // //             id="email"
// // //             name="email"
// // //             type="email"
// // //             required
// // //             value={formData.email}
// // //             onChange={handleChange}
// // //             className="mt-1 bg-background border-border focus:ring-primary focus:border-primary"
// // //             placeholder="Enter your email address"
// // //           />
// // //         </div>

// // //         <div>
// // //           <Label htmlFor="password" className="text-sm font-medium text-foreground">
// // //             Password <span className="text-destructive">*</span>
// // //           </Label>
// // //           <div className="relative">
// // //             <Input
// // //               id="password"
// // //               name="password"
// // //               type={showPassword ? "text" : "password"}
// // //               required
// // //               minLength={6}
// // //               value={formData.password}
// // //               onChange={handleChange}
// // //               className="mt-1 bg-background border-border focus:ring-primary focus:border-primary pr-10"
// // //               placeholder="Enter your password"
// // //             />
// // //             <Button
// // //               type="button"
// // //               variant="ghost"
// // //               size="sm"
// // //               className="absolute right-0 top-0 h-full px-3 py-1 hover:bg-transparent"
// // //               onClick={togglePasswordVisibility}
// // //             >
// // //               {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
// // //             </Button>
// // //           </div>
// // //           <div className="mt-2 flex items-center justify-between">
// // //             <Button 
// // //               type="button" 
// // //               variant="link" 
// // //               size="sm" 
// // //               className="h-auto p-0 text-primary hover:text-primary/80 underline text-xs font-medium" 
// // //               onClick={() => navigate('/forgot-password')}
// // //             >
// // //               Forgot password?
// // //             </Button>
// // //           </div>
// // //         </div>

// // //         {message && (
// // //           <div
// // //             className={`p-3 rounded-md text-sm text-center ${
// // //               message.type === 'success'
// // //                 ? 'bg-green-50 border border-green-200 text-green-800'
// // //                 : 'bg-destructive/10 border border-destructive/30 text-destructive'
// // //             }`}
// // //           >
// // //             {message.text}
// // //           </div>
// // //         )}

// // //         <Button
// // //           type="submit"
// // //           disabled={isLoading}
// // //           className="w-full h-12 text-base font-semibold"
// // //           size="lg"
// // //         >
// // //           {isLoading ? (
// // //             <>
// // //               <Loader2 className="w-4 h-4 mr-2 animate-spin" />
// // //               Signing In...
// // //             </>
// // //           ) : (
// // //             'Sign In'
// // //           )}
// // //         </Button>
// // //       </form>

// // //       <div className="text-center pt-6">
// // //         <Separator className="my-4" />
// // //         <p className="text-sm text-muted-foreground mb-4">Don't have an account?</p>
// // //         <Button
// // //           variant="outline"
// // //           onClick={onSwitchToSignup}
// // //           className="px-8"
// // //         >
// // //           Sign Up
// // //         </Button>
// // //       </div>
// // //     </>
// // //   );
// // // };

// // // const SignupForm = ({ onSuccess, onSwitchToLogin }: { onSuccess: () => void; onSwitchToLogin: () => void }) => {
// // //   const { setToken } = useUserAuth();
// // //   const [formData, setFormData] = useState<RegisterFormData>({
// // //     firstName: '',
// // //     lastName: '',
// // //     email: '',
// // //     password: '',
// // //     confirmPassword: '',
// // //     phone: '',
// // //   });
// // //   const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
// // //   const [isLoading, setIsLoading] = useState(false);
// // //   const [showPassword, setShowPassword] = useState(false);
// // //   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

// // //   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// // //     const { name, value } = e.target;
// // //     setFormData((prev) => ({ ...prev, [name]: value }));
// // //   };

// // //   const togglePasswordVisibility = (field: 'password' | 'confirmPassword') => {
// // //     if (field === 'password') setShowPassword(!showPassword);
// // //     else setShowConfirmPassword(!showConfirmPassword);
// // //   };

// // //   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
// // //     e.preventDefault();

// // //     if (formData.password !== formData.confirmPassword) {
// // //       setMessage({ text: 'Passwords do not match!', type: 'error' });
// // //       return;
// // //     }

// // //     if (formData.password.length < 6) {
// // //       setMessage({ text: 'Password must be at least 6 characters long.', type: 'error' });
// // //       return;
// // //     }

// // //     setIsLoading(true);
// // //     setMessage(null);

// // //     try {
// // //       const response = await fetch('https://bloom-backend-2.onrender.com/api/v1/auth/register', {
// // //         method: 'POST',
// // //         headers: { 'Content-Type': 'application/json' },
// // //         body: JSON.stringify({
// // //           firstName: formData.firstName,
// // //           lastName: formData.lastName,
// // //           email: formData.email,
// // //           password: formData.password,
// // //           phone: formData.phone,
// // //           confirmPassword: formData.confirmPassword,
// // //         }),
// // //       });

// // //       const data = await response.json();

// // //       if (response.ok && data.success) {
// // //         let accessToken = data.data?.accessToken;
// // //         let refreshToken = data.data?.refreshToken || data.refreshToken || data.refresh_token;
// // //         let accessTokenExpires = data.data?.accessTokenExpires;
// // //         let refreshTokenExpires = data.data?.refreshTokenExpires;
        
// // //         if (!accessToken) {
// // //           const loginRes = await fetch('https://bloom-backend-2.onrender.com/api/v1/auth/login', {
// // //             method: 'POST',
// // //             headers: { 'Content-Type': 'application/json' },
// // //             body: JSON.stringify({ email: formData.email, password: formData.password }),
// // //           });
// // //           const loginData = await loginRes.json();
// // //           if (loginRes.ok && loginData.success) {
// // //             accessToken = loginData.data.accessToken;
// // //             refreshToken = loginData.data.refreshToken || loginData.refreshToken || loginData.refresh_token;
// // //             accessTokenExpires = loginData.data?.accessTokenExpires;
// // //             refreshTokenExpires = loginData.data?.refreshTokenExpires;
// // //           }
// // //         }
// // //         if (accessToken) {
// // //           setToken(accessToken, refreshToken, accessTokenExpires, refreshTokenExpires);
// // //         }
// // //         setMessage({ text: 'Registration successful!', type: 'success' });
// // //         setTimeout(() => {
// // //           onSuccess();
// // //         }, 1500);
// // //       } else {
// // //         setMessage({ text: data.message || 'Registration failed. Please try again.', type: 'error' });
// // //       }
// // //     } catch (error) {
// // //       console.error('Register error:', error);
// // //       setMessage({ text: 'Network error. Please check your connection.', type: 'error' });
// // //     } finally {
// // //       setIsLoading(false);
// // //     }
// // //   };

// // //   return (
// // //     <>
// // //       <form className="space-y-6" onSubmit={handleSubmit}>
// // //         <div>
// // //           <Label htmlFor="firstName" className="text-sm font-medium text-foreground">
// // //             First Name <span className="text-destructive">*</span>
// // //           </Label>
// // //           <Input
// // //             id="firstName"
// // //             name="firstName"
// // //             type="text"
// // //             required
// // //             value={formData.firstName}
// // //             onChange={handleChange}
// // //             className="mt-1 bg-background border-border focus:ring-primary focus:border-primary"
// // //             placeholder="Enter your first name"
// // //           />
// // //         </div>

// // //         <div>
// // //           <Label htmlFor="lastName" className="text-sm font-medium text-foreground">
// // //             Last Name <span className="text-destructive">*</span>
// // //           </Label>
// // //           <Input
// // //             id="lastName"
// // //             name="lastName"
// // //             type="text"
// // //             required
// // //             value={formData.lastName}
// // //             onChange={handleChange}
// // //             className="mt-1 bg-background border-border focus:ring-primary focus:border-primary"
// // //             placeholder="Enter your last name"
// // //           />
// // //         </div>

// // //         <div>
// // //           <Label htmlFor="email" className="text-sm font-medium text-foreground">
// // //             Email <span className="text-destructive">*</span>
// // //           </Label>
// // //           <Input
// // //             id="email"
// // //             name="email"
// // //             type="email"
// // //             required
// // //             value={formData.email}
// // //             onChange={handleChange}
// // //             className="mt-1 bg-background border-border focus:ring-primary focus:border-primary"
// // //             placeholder="Enter your email address"
// // //           />
// // //         </div>

// // //         <div>
// // //           <Label htmlFor="phone" className="text-sm font-medium text-foreground">
// // //             Phone <span className="text-destructive">*</span>
// // //           </Label>
// // //           <Input
// // //             id="phone"
// // //             name="phone"
// // //             type="tel"
// // //             required
// // //             value={formData.phone}
// // //             onChange={handleChange}
// // //             className="mt-1 bg-background border-border focus:ring-primary focus:border-primary"
// // //             placeholder="e.g., 254114096574"
// // //           />
// // //           <p className="mt-1 text-xs text-muted-foreground">Enter your phone number without spaces</p>
// // //         </div>

// // //         <div>
// // //           <Label htmlFor="password" className="text-sm font-medium text-foreground">
// // //             Password <span className="text-destructive">*</span>
// // //           </Label>
// // //           <div className="relative">
// // //             <Input
// // //               id="password"
// // //               name="password"
// // //               type={showPassword ? "text" : "password"}
// // //               required
// // //               minLength={6}
// // //               value={formData.password}
// // //               onChange={handleChange}
// // //               className="mt-1 bg-background border-border focus:ring-primary focus:border-primary pr-10"
// // //               placeholder="Enter your password"
// // //             />
// // //             <Button
// // //               type="button"
// // //               variant="ghost"
// // //               size="sm"
// // //               className="absolute right-0 top-0 h-full px-3 py-1 hover:bg-transparent"
// // //               onClick={() => togglePasswordVisibility('password')}
// // //             >
// // //               {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
// // //             </Button>
// // //           </div>
// // //           <p className="mt-1 text-xs text-muted-foreground">Must be at least 6 characters</p>
// // //         </div>

// // //         <div>
// // //           <Label htmlFor="confirmPassword" className="text-sm font-medium text-foreground">
// // //             Confirm Password <span className="text-destructive">*</span>
// // //           </Label>
// // //           <div className="relative">
// // //             <Input
// // //               id="confirmPassword"
// // //               name="confirmPassword"
// // //               type={showConfirmPassword ? "text" : "password"}
// // //               required
// // //               minLength={6}
// // //               value={formData.confirmPassword}
// // //               onChange={handleChange}
// // //               className="mt-1 bg-background border-border focus:ring-primary focus:border-primary pr-10"
// // //               placeholder="Confirm your password"
// // //             />
// // //             <Button
// // //               type="button"
// // //               variant="ghost"
// // //               size="sm"
// // //               className="absolute right-0 top-0 h-full px-3 py-1 hover:bg-transparent"
// // //               onClick={() => togglePasswordVisibility('confirmPassword')}
// // //             >
// // //               {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
// // //             </Button>
// // //           </div>
// // //         </div>

// // //         {message && (
// // //           <div
// // //             className={`p-3 rounded-md text-sm text-center ${
// // //               message.type === 'success'
// // //                 ? 'bg-green-50 border border-green-200 text-green-800'
// // //                 : 'bg-destructive/10 border border-destructive/30 text-destructive'
// // //             }`}
// // //           >
// // //             {message.text}
// // //           </div>
// // //         )}

// // //         <Button
// // //           type="submit"
// // //           disabled={isLoading}
// // //           className="w-full h-12 text-base font-semibold"
// // //           size="lg"
// // //         >
// // //           {isLoading ? (
// // //             <>
// // //               <Loader2 className="w-4 h-4 mr-2 animate-spin" />
// // //               Registering...
// // //             </>
// // //           ) : (
// // //             'Register'
// // //           )}
// // //         </Button>

// // //         <p className="text-xs text-muted-foreground text-center">
// // //           By registering, you agree to our Terms of Service and Privacy Policy.
// // //         </p>
// // //       </form>

// // //       <div className="text-center pt-6">
// // //         <Separator className="my-4" />
// // //         <p className="text-sm text-muted-foreground mb-4">Already have an account?</p>
// // //         <Button
// // //           variant="outline"
// // //           onClick={onSwitchToLogin}
// // //           className="px-8"
// // //         >
// // //           Sign In
// // //         </Button>
// // //       </div>
// // //     </>
// // //   );
// // // };

// // // const AuthModalContent = ({ onSuccess }: { onSuccess: () => void }) => {
// // //   const [isLogin, setIsLogin] = useState(true);

// // //   return (
// // //     <div className="p-6">
// // //       <DialogHeader className="mb-6">
// // //         <DialogTitle className="text-2xl font-bold text-foreground flex items-center justify-center gap-2">
// // //           <User className="w-6 h-6 text-primary" />
// // //           {isLogin ? 'Sign In' : 'Sign Up'} to Write a Review
// // //         </DialogTitle>
// // //       </DialogHeader>
// // //       {isLogin ? (
// // //         <LoginForm onSuccess={onSuccess} onSwitchToSignup={() => setIsLogin(false)} />
// // //       ) : (
// // //         <SignupForm onSuccess={onSuccess} onSwitchToLogin={() => setIsLogin(true)} />
// // //       )}
// // //     </div>
// // //   );
// // // };

// // // const ProductDetail = () => {
// // //   const { id } = useParams();
// // //   const location = useLocation();
// // //   const navigate = useNavigate();
// // //   const [quantity, setQuantity] = useState(1);
// // //   const [selectedImage, setSelectedImage] = useState(0);
// // //   const [reviewRating, setReviewRating] = useState<number>(0);
// // //   const [isSubmittingReview, setIsSubmittingReview] = useState<boolean>(false);
// // //   const [averageRating, setAverageRating] = useState<number>(0);
// // //   const [totalReviews, setTotalReviews] = useState<number>(0);
// // //   const [hasReviewed, setHasReviewed] = useState<boolean>(false);
// // //   const [apiProduct, setApiProduct] = useState(null);
// // //   const [apiImages, setApiImages] = useState([]);
// // //   const [loading, setLoading] = useState(true);
// // //   const [showAuthModal, setShowAuthModal] = useState(false);
// // //   const { addToCart } = useCart();
// // //   const { toast } = useMaterialToast();

// // //   useEffect(() => {
// // //     const fetchProduct = async () => {
// // //       try {
// // //         const response = await fetch(`https://bloom-backend-2.onrender.com/api/v1/products/${id}`);
// // //         if (response.ok) {
// // //           const data = await response.json();
// // //           if (data.success && data.data) {
// // //             setApiProduct(data.data.product);
// // //             setApiImages(data.data.images || []);
// // //           }
// // //         }
// // //       } catch (error) {
// // //         console.error('Error fetching product:', error);
// // //       } finally {
// // //         setLoading(false);
// // //       }
// // //     };
// // //     fetchProduct();
// // //   }, [id]);

// // //   const product = apiProduct || (productsData as any)[id];

// // //   const initialImageFromState = location.state?.image;

// // //   const displayImages = useMemo(() => {
// // //     if (!product) return [];

// // //     if (apiImages.length > 0) {
// // //       const imageUrls = apiImages.map(img => img.image_url).filter(Boolean);
// // //       console.log('API Images:', imageUrls);
// // //       return imageUrls.slice(0, 4);
// // //     }

// // //     if (initialImageFromState) {
// // //       return Array(4).fill(initialImageFromState);
// // //     }

// // //     const base = (product.images || []).filter(Boolean);
// // //     const imageUrls = base.map(img => (typeof img === 'string' ? img : img?.image_url)).filter(Boolean);
// // //     console.log('Local Images:', imageUrls);
// // //     return imageUrls.slice(0, 4);
// // //   }, [product, apiProduct, apiImages, initialImageFromState]);

// // //   useEffect(() => {
// // //     window.scrollTo(0, 0);
// // //   }, [id]);

// // //   useEffect(() => {
// // //     if (displayImages.length > 0 && selectedImage >= displayImages.length) {
// // //       setSelectedImage(0);
// // //     }
// // //   }, [displayImages, selectedImage]);

// // //   // Fetch reviews stats for this product (must be before any early returns to keep hook order stable)
// // //   useEffect(() => {
// // //     const fetchReviews = async () => {
// // //       if (!id) return;
// // //       try {
// // //         const res = await fetch(buildApiUrl(`${API_CONFIG.ENDPOINTS.REVIEWS.BY_PRODUCT}/${id}`));
// // //         if (!res.ok) return;
// // //         const data = await res.json().catch(() => ({}));
// // //         if (data?.success && data?.data?.stats) {
// // //           setAverageRating(Number(data.data.stats.average_rating) || 0);
// // //           setTotalReviews(Number(data.data.stats.total_reviews) || 0);
// // //         }

// // //         // Determine if current user has already reviewed
// // //         if (typeof window !== 'undefined') {
// // //           const tokenLocal = localStorage.getItem('token');
// // //           if (tokenLocal && data?.data?.reviews?.length) {
// // //             try {
// // //               const meRes = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.AUTH.ME), {
// // //                 headers: { 'Authorization': `Bearer ${tokenLocal}` },
// // //               });
// // //               const meData = await meRes.json().catch(() => ({}));
// // //               const currentEmail = meData?.data?.email || meData?.email;
// // //               const currentUserId = meData?.data?.user_id || meData?.user_id || meData?.id;
// // //               const reviewed = data.data.reviews.some((r: any) =>
// // //                 (currentUserId && r.user_id === currentUserId) || (currentEmail && r.email === currentEmail)
// // //               );
// // //               setHasReviewed(!!reviewed);
// // //             } catch {}
// // //           } else {
// // //             setHasReviewed(false);
// // //           }
// // //         }
// // //       } catch (e) {
// // //         console.error('Failed to fetch reviews', e);
// // //       }
// // //     };
// // //     fetchReviews();
// // //   }, [id]);

// // //   const transformedProduct = useMemo(() => {
// // //     if (!product) return null;

// // //     if (apiProduct) {
// // //       const imageUrls = apiImages.map(img => img.image_url).filter(Boolean);
// // //       return {
// // //         ...product,
// // //         images: imageUrls.length > 0 ? imageUrls : [],
// // //         price: parseFloat(product.price) * 100,
// // //         originalPrice: parseFloat(product.price) * 100 * 1.2,
// // //         inStock: product.stock_quantity > 0,
// // //         stockQuantity: product.stock_quantity,
// // //         category: 'Category',
// // //         rating: 4.5,
// // //         reviews: 0,
// // //         shortDescription: product.description || '',
// // //         description: product.description || '',
// // //         advantages: [],
// // //         benefits: [],
// // //         nutritionInfo: [],
// // //         certifications: [],
// // //         usage: []
// // //       };
// // //     }

// // //     return product;
// // //   }, [product, apiProduct, apiImages]);

// // //   if (loading) {
// // //     return (
// // //       <div className="min-h-screen bg-background">
// // //         <Header />
// // //         <div className="container mx-auto px-4 py-20 text-center">
// // //           <h1 className="text-3xl font-bold mb-4">Loading...</h1>
// // //           <p className="text-muted-foreground">Loading product details...</p>
// // //         </div>
// // //         <Footer />
// // //       </div>
// // //     );
// // //   }

// // //   if (!transformedProduct) {
// // //     return (
// // //       <div className="min-h-screen bg-background">
// // //         <Header />
// // //         <div className="container mx-auto px-4 py-20 text-center">
// // //           <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
// // //           <p className="text-muted-foreground mb-8">The product you're looking for doesn't exist.</p>
// // //           <Button onClick={() => navigate("/")}>Return to Home</Button>
// // //         </div>
// // //         <Footer />
// // //       </div>
// // //     );
// // //   }

// // //   const handleQuantityChange = (action) => {
// // //     if (action === "increase") {
// // //       setQuantity(prev => prev + 1);
// // //     } else if (action === "decrease" && quantity > 1) {
// // //       setQuantity(prev => prev - 1);
// // //     }
// // //   };

// // //   const handleAddToCart = () => {
// // //     if (!id || !transformedProduct) return;
// // //     const imageForCart = displayImages[selectedImage] || displayImages[0] || '/fallback-image.jpg';
// // //     console.log('Adding to cart with image:', imageForCart);
// // //     addToCart({ id, name: transformedProduct.name, price: transformedProduct.price, image: imageForCart }, quantity);
// // //   };

// // //   const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;


// // //   const handleAuthSuccess = () => {
// // //     setShowAuthModal(false);
// // //     // User is now logged in, can continue with review
// // //   };

// // //   const submitReview = async () => {
// // //     if (!token) {
// // //       setShowAuthModal(true);
// // //       return;
// // //     }
// // //     if (!id || !reviewRating) return;
// // //     try {
// // //       setIsSubmittingReview(true);
// // //       const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.REVIEWS.CREATE), {
// // //         method: 'POST',
// // //         headers: {
// // //           'Authorization': `Bearer ${token}`,
// // //           'Content-Type': 'application/json',
// // //         },
// // //         body: JSON.stringify({
// // //           product_id: id,
// // //           rating: reviewRating,
// // //           // comment omitted for star-only reviews
// // //         }),
// // //       });
// // //       const data = await res.json().catch(() => ({}));
// // //       if (!res.ok || !data.success) {
// // //         throw new Error(data.message || 'Failed to submit review');
// // //       }
// // //       setReviewRating(0);
// // //       // Refresh reviews to update average
// // //       try {
// // //         const refresh = await fetch(buildApiUrl(`${API_CONFIG.ENDPOINTS.REVIEWS.BY_PRODUCT}/${id}`));
// // //         const refreshData = await refresh.json().catch(() => ({}));
// // //         if (refreshData?.success && refreshData?.data?.stats) {
// // //           setAverageRating(Number(refreshData.data.stats.average_rating) || 0);
// // //           setTotalReviews(Number(refreshData.data.stats.total_reviews) || 0);
// // //         }
// // //         setHasReviewed(true);
// // //       } catch {}
// // //       toast({ description: 'Review submitted successfully', variant: 'success', duration: 3000 });
// // //     } catch (e: any) {
// // //       console.error(e);
// // //       toast({ description: e?.message || 'Failed to submit review', variant: 'destructive', duration: 3000 });
// // //     } finally {
// // //       setIsSubmittingReview(false);
// // //     }
// // //   };

// // //   return (
// // //     <div className="min-h-screen bg-background">
// // //       <Header />
// // //       <div className="container mx-auto px-4 py-8 md:py-12">
// // //         <Button variant="ghost" className="mb-6" onClick={() => navigate("/")}>
// // //           <ArrowLeft className="w-4 h-4 mr-2" />
// // //           Back to Shop
// // //         </Button>
// // //         <div className="text-sm text-muted-foreground mb-6">
// // //           <span className="hover:text-primary cursor-pointer" onClick={() => navigate("/")}>Home</span>
// // //           <span className="mx-2">/</span>
// // //           <span className="hover:text-primary cursor-pointer">Shop</span>
// // //           <span className="mx-2">/</span>
// // //           <span className="hover:text-primary cursor-pointer">{transformedProduct.category}</span>
// // //           <span className="mx-2">/</span>
// // //           <span className="text-foreground">{transformedProduct.name}</span>
// // //         </div>
// // //         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
// // //           <div className="space-y-4 order-1">
// // //             <div className="relative aspect-square rounded-2xl overflow-hidden bg-secondary/30 border border-border">
// // //               {displayImages.length > 0 && displayImages[selectedImage] ? (
// // //                 <img
// // //                   src={displayImages[selectedImage]}
// // //                   alt={transformedProduct.name}
// // //                   className="w-full h-full object-cover"
// // //                   onError={(e) => {
// // //                     console.error('Image failed to load:', displayImages[selectedImage]);
// // //                     e.currentTarget.src = '/fallback-image.jpg';
// // //                   }}
// // //                 />
// // //               ) : (
// // //                 <div className="w-full h-full flex items-center justify-center bg-secondary">
// // //                   <span className="text-muted-foreground">No image available</span>
// // //                 </div>
// // //               )}
// // //               {!transformedProduct.inStock && (
// // //                 <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
// // //                   <Badge variant="destructive" className="text-lg px-4 py-2">Out of Stock</Badge>
// // //                 </div>
// // //               )}
// // //             </div>
// // //             {displayImages.length > 0 && (
// // //               <div className="grid grid-cols-4 gap-3">
// // //                 {displayImages.map((image, index) => (
// // //                   <button
// // //                     key={index}
// // //                     onClick={() => setSelectedImage(index)}
// // //                     className={`aspect-square rounded-lg overflow-hidden border-2 transition-all hover:opacity-100 ${
// // //                       selectedImage === index ? "border-primary opacity-100" : "border-border opacity-60"
// // //                     }`}
// // //                   >
// // //                     <img
// // //                       src={image}
// // //                       alt={`Product view ${index + 1}`}
// // //                       className="w-full h-full object-cover"
// // //                       onError={(e) => {
// // //                         console.error('Thumbnail failed to load:', image);
// // //                         e.currentTarget.src = '/fallback-image.jpg';
// // //                       }}
// // //                     />
// // //                   </button>
// // //                 ))}
// // //               </div>
// // //             )}
// // //           </div>
// // //           <div className="order-2">
// // //             <div className="flex items-start justify-between mb-3">
// // //               <Badge className="bg-primary/10 text-primary hover:bg-primary/20">
// // //                 {transformedProduct.category}
// // //               </Badge>
// // //               {transformedProduct.inStock ? (
// // //                 <Badge variant="outline" className="border-green-500 text-green-600">
// // //                   <Check className="w-3 h-3 mr-1" />
// // //                   In Stock
// // //                 </Badge>
// // //               ) : (
// // //                 <Badge variant="outline" className="border-red-500 text-red-600 bg-red-50">
// // //                   <XCircle className="w-3 h-3 mr-1" />
// // //                   Out of Stock
// // //                 </Badge>
// // //               )}
// // //             </div>
// // //             <h1 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-2">
// // //               {transformedProduct.name}
// // //             </h1>
// // //             <div className="flex items-center gap-2 mb-3">
// // //               <div className="flex items-center gap-1">
// // //                 {[...Array(5)].map((_, i) => {
// // //                   const fillPercent = Math.max(0, Math.min(100, (averageRating - i) * 100));
// // //                   return (
// // //                     <div key={i} className="relative w-5 h-5">
// // //                       <Star className="w-5 h-5 text-gray-300" />
// // //                       <div className="absolute inset-0 overflow-hidden" style={{ width: `${fillPercent}%` }}>
// // //                         <Star className="w-5 h-5 fill-primary text-primary" />
// // //                       </div>
// // //                     </div>
// // //                   );
// // //                 })}
// // //               </div>
// // //               <span className="text-xs text-muted-foreground">
// // //                 {averageRating.toFixed(1)} ({totalReviews} reviews)
// // //               </span>
// // //             </div>
// // //             <p className="text-sm md:text-base text-muted-foreground mb-4 leading-relaxed">
// // //               {transformedProduct.shortDescription}
// // //             </p>
// // //             <div className="flex items-baseline gap-2 mb-5">
// // //               <span className="text-3xl md:text-4xl font-bold text-foreground">
// // //                 Ksh {(transformedProduct.price / 100).toFixed(2)}
// // //               </span>
// // //               <span className="text-lg md:text-xl text-muted-foreground line-through">
// // //                 Ksh {(transformedProduct.originalPrice / 100).toFixed(2)}
// // //               </span>
// // //               <Badge variant="destructive" className="ml-2">
// // //                 Save {Math.round(((transformedProduct.originalPrice - transformedProduct.price) / transformedProduct.originalPrice) * 100)}%
// // //               </Badge>
// // //             </div>
// // //             <div className="flex flex-wrap gap-2 mb-5">
// // //               {transformedProduct.certifications.map((cert, index) => (
// // //                 <Badge key={index} variant="outline" className="border-primary/30 text-primary text-xs md:text-sm py-1">
// // //                   <Leaf className="w-3 h-3 mr-1" />
// // //                   {cert}
// // //                 </Badge>
// // //               ))}
// // //             </div>
// // //             <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-6">
// // //               <div className="flex items-center border border-border rounded-lg flex-shrink-0">
// // //                 <button
// // //                   onClick={() => handleQuantityChange("decrease")}
// // //                   className="p-3 hover:bg-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
// // //                   disabled={quantity <= 1 || !transformedProduct.inStock}
// // //                   aria-label="Decrease quantity"
// // //                 >
// // //                   <Minus className="w-4 h-4" />
// // //                 </button>
// // //                 <span className="px-6 py-3 font-semibold">{quantity}</span>
// // //                 <button
// // //                   onClick={() => handleQuantityChange("increase")}
// // //                   className="p-3 hover:bg-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
// // //                   disabled={!transformedProduct.inStock}
// // //                   aria-label="Increase quantity"
// // //                 >
// // //                   <Plus className="w-4 h-4" />
// // //                 </button>
// // //               </div>
// // //               <div className="flex flex-col sm:flex-row gap-3 flex-1 min-w-0">
// // //                 <Button
// // //                   size="lg"
// // //                   className="text-lg py-6 rounded-lg w-full sm:flex-1 sm:w-auto"
// // //                   disabled={!transformedProduct.inStock}
// // //                   onClick={handleAddToCart}
// // //                 >
// // //                   {transformedProduct.inStock ? (
// // //                     <>
// // //                       <ShoppingCart className="w-5 h-5 mr-2" />
// // //                       Add to Cart
// // //                     </>
// // //                   ) : (
// // //                     <>
// // //                       <XCircle className="w-5 h-5 mr-2" />
// // //                       Out of Stock
// // //                     </>
// // //                   )}
// // //                 </Button>
// // //                 <Button
// // //                   size="lg"
// // //                   variant="outline"
// // //                   className="text-lg py-6 rounded-lg w-full sm:w-auto whitespace-nowrap"
// // //                   onClick={() => navigate("/cart")}
// // //                 >
// // //                   <ShoppingCart className="w-5 h-5 mr-2" />
// // //                   View Cart
// // //                 </Button>
// // //               </div>
// // //             </div>
// // //             {/* Write a Review (only for logged-in users and not yet reviewed) */}
// // //             {!hasReviewed && (
// // //             <div className="mt-4 border-t border-border pt-4">
// // //               <h3 className="text-sm font-semibold text-foreground mb-2">Write a review</h3>
// // //               {token ? (
// // //                 <div className="space-y-3">
// // //                   <div className="flex items-center gap-2">
// // //                     <span className="text-xs text-muted-foreground">Your rating:</span>
// // //                     <div className="flex items-center gap-1">
// // //                       {[1,2,3,4,5].map(r => (
// // //                         <button
// // //                           key={r}
// // //                           onClick={() => setReviewRating(r)}
// // //                           aria-label={`Rate ${r} star${r>1?'s':''}`}
// // //                           className="p-1"
// // //                         >
// // //                           <Star className={`w-6 h-6 ${r <= reviewRating ? 'fill-primary text-primary' : 'text-gray-300'}`} />
// // //                         </button>
// // //                       ))}
// // //                     </div>
// // //                   </div>
// // //                   <Button
// // //                     size="sm"
// // //                     disabled={isSubmittingReview || reviewRating === 0}
// // //                     onClick={submitReview}
// // //                   >
// // //                     {isSubmittingReview ? 'Submitting...' : 'Submit Rating'}
// // //                   </Button>
// // //                 </div>
// // //               ) : (
// // //                 <div className="text-xs text-muted-foreground">
// // //                   Please <button className="text-primary underline" onClick={() => setShowAuthModal(true)}>log in</button> to write a review.
// // //                 </div>
// // //               )}
// // //             </div>
// // //             )}

// // //             <Dialog open={showAuthModal} onOpenChange={setShowAuthModal}>
// // //               <DialogContent className="sm:max-w-md bg-card border-border rounded-xl p-0 max-h-[90vh] overflow-y-auto">
// // //                 <AuthModalContent onSuccess={handleAuthSuccess} />
// // //               </DialogContent>
// // //             </Dialog>

// // //             <div className="grid grid-cols-3 gap-3 pt-6 border-t border-border">
// // //               <div className="flex flex-col items-center text-center p-3">
// // //                 <Truck className="w-6 h-6 text-primary mb-2" />
// // //                 <span className="text-xs font-medium">Zone-based Shipping</span>
// // //                 <span className="text-xs text-muted-foreground">Calculated at checkout</span>
// // //               </div>
// // //               <div className="flex flex-col items-center text-center p-3">
// // //                 <RotateCcw className="w-6 h-6 text-primary mb-2" />
// // //                 <span className="text-xs font-medium">Easy Returns</span>
// // //                 <span className="text-xs text-muted-foreground">30-day guarantee</span>
// // //               </div>
// // //               <div className="flex flex-col items-center text-center p-3">
// // //                 <Shield className="w-6 h-6 text-primary mb-2" />
// // //                 <span className="text-xs font-medium">Secure Payment</span>
// // //                 <span className="text-xs text-muted-foreground">100% protected</span>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         </div>
// // //         {/* <div className="space-y-12">
// // //           <section>
// // //             <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-6">
// // //               Product Description
// // //             </h2>
// // //             <p className="text-muted-foreground leading-relaxed text-lg">
// // //               {transformedProduct.description}
// // //             </p>
// // //           </section>
          
          
// // //         </div> */}
// // //       </div>
// // //       <Footer />
// // //     </div>
// // //   );
// // // };

// // // export default ProductDetail;
// // import { useState, useEffect, useMemo } from "react";
// // import { useParams, useNavigate, useLocation } from "react-router-dom";
// // import { Button } from "@/components/ui/button";
// // import { Badge } from "@/components/ui/badge";
// // import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
// // import { Input } from "@/components/ui/input";
// // import { Label } from "@/components/ui/label";
// // import { Separator } from "@/components/ui/separator";
// // import { Leaf, Shield, Star, Truck, RotateCcw, Plus, Minus, ShoppingCart, Check, ArrowLeft, XCircle, User, Eye, EyeOff, Loader2 } from "lucide-react";
// // import Header from "@/components/Header";
// // import Footer from "@/components/Footer";
// // import { productsData } from "@/lib/products";
// // import { buildApiUrl, API_CONFIG } from "@/lib/config";
// // import { useCart } from "@/context/CartContext";
// // import { useMaterialToast } from "@/hooks/useMaterialToast";
// // import { useUserAuth } from "@/context/UserAuthContext";

// // interface LoginFormData {
// //   email: string;
// //   password: string;
// // }

// // interface RegisterFormData {
// //   firstName: string;
// //   lastName: string;
// //   email: string;
// //   password: string;
// //   confirmPassword: string;
// //   phone: string;
// // }

// // // ============================================================
// // // LoginForm
// // // ============================================================
// // const LoginForm = ({ onSuccess, onSwitchToSignup }: { onSuccess: () => void; onSwitchToSignup: () => void }) => {
// //   const { setToken } = useUserAuth();
// //   const navigate = useNavigate();
// //   const [formData, setFormData] = useState<LoginFormData>({ email: '', password: '' });
// //   const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
// //   const [isLoading, setIsLoading] = useState(false);
// //   const [showPassword, setShowPassword] = useState(false);

// //   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// //     const { name, value } = e.target;
// //     setFormData((prev) => ({ ...prev, [name]: value }));
// //   };

// //   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
// //     e.preventDefault();
// //     if (formData.password.length < 6) {
// //       setMessage({ text: 'Password must be at least 6 characters long.', type: 'error' });
// //       return;
// //     }
// //     setIsLoading(true);
// //     setMessage(null);
// //     try {
// //       const response = await fetch('https://bloom-backend-2.onrender.com/api/v1/auth/login', {
// //         method: 'POST',
// //         headers: { 'Content-Type': 'application/json' },
// //         body: JSON.stringify(formData),
// //       });
// //       const data = await response.json();
// //       if (response.ok && data.success) {
// //         const accessToken = data.data?.accessToken;
// //         const refreshToken = data.data?.refreshToken || data.refreshToken || data.refresh_token;
// //         const accessTokenExpires = data.data?.accessTokenExpires;
// //         const refreshTokenExpires = data.data?.refreshTokenExpires;
// //         if (accessToken) setToken(accessToken, refreshToken, accessTokenExpires, refreshTokenExpires);
// //         setMessage({ text: 'Login successful!', type: 'success' });
// //         setTimeout(() => onSuccess(), 1500);
// //       } else {
// //         setMessage({ text: data.message || 'Login failed. Please check your credentials.', type: 'error' });
// //       }
// //     } catch {
// //       setMessage({ text: 'Network error. Please check your connection.', type: 'error' });
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   };

// //   return (
// //     <>
// //       <form className="space-y-6" onSubmit={handleSubmit}>
// //         <div>
// //           <Label htmlFor="email" className="text-sm font-medium text-foreground">
// //             Email <span className="text-destructive">*</span>
// //           </Label>
// //           <Input
// //             id="email" name="email" type="email" required
// //             value={formData.email} onChange={handleChange}
// //             className="mt-1 bg-background border-border"
// //             placeholder="Enter your email address"
// //           />
// //         </div>
// //         <div>
// //           <Label htmlFor="password" className="text-sm font-medium text-foreground">
// //             Password <span className="text-destructive">*</span>
// //           </Label>
// //           <div className="relative">
// //             <Input
// //               id="password" name="password"
// //               type={showPassword ? "text" : "password"}
// //               required minLength={6}
// //               value={formData.password} onChange={handleChange}
// //               className="mt-1 bg-background border-border pr-10"
// //               placeholder="Enter your password"
// //             />
// //             <Button type="button" variant="ghost" size="sm"
// //               className="absolute right-0 top-0 h-full px-3 py-1 hover:bg-transparent"
// //               onClick={() => setShowPassword(!showPassword)}
// //             >
// //               {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
// //             </Button>
// //           </div>
// //           <Button type="button" variant="link" size="sm"
// //             className="h-auto p-0 mt-2 text-primary underline text-xs font-medium"
// //             onClick={() => navigate('/forgot-password')}
// //           >
// //             Forgot password?
// //           </Button>
// //         </div>
// //         {message && (
// //           <div className={`p-3 rounded-md text-sm text-center ${
// //             message.type === 'success'
// //               ? 'bg-green-50 border border-green-200 text-green-800'
// //               : 'bg-destructive/10 border border-destructive/30 text-destructive'
// //           }`}>
// //             {message.text}
// //           </div>
// //         )}
// //         <Button type="submit" disabled={isLoading} className="w-full h-12 text-base font-semibold" size="lg">
// //           {isLoading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Signing In...</> : 'Sign In'}
// //         </Button>
// //       </form>
// //       <div className="text-center pt-6">
// //         <Separator className="my-4" />
// //         <p className="text-sm text-muted-foreground mb-4">Don't have an account?</p>
// //         <Button variant="outline" onClick={onSwitchToSignup} className="px-8">Sign Up</Button>
// //       </div>
// //     </>
// //   );
// // };

// // // ============================================================
// // // SignupForm
// // // ============================================================
// // const SignupForm = ({ onSuccess, onSwitchToLogin }: { onSuccess: () => void; onSwitchToLogin: () => void }) => {
// //   const { setToken } = useUserAuth();
// //   const [formData, setFormData] = useState<RegisterFormData>({
// //     firstName: '', lastName: '', email: '', password: '', confirmPassword: '', phone: '',
// //   });
// //   const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
// //   const [isLoading, setIsLoading] = useState(false);
// //   const [showPassword, setShowPassword] = useState(false);
// //   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

// //   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// //     const { name, value } = e.target;
// //     setFormData((prev) => ({ ...prev, [name]: value }));
// //   };

// //   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
// //     e.preventDefault();
// //     if (formData.password !== formData.confirmPassword) {
// //       setMessage({ text: 'Passwords do not match!', type: 'error' });
// //       return;
// //     }
// //     if (formData.password.length < 6) {
// //       setMessage({ text: 'Password must be at least 6 characters long.', type: 'error' });
// //       return;
// //     }
// //     setIsLoading(true);
// //     setMessage(null);
// //     try {
// //       const response = await fetch('https://bloom-backend-2.onrender.com/api/v1/auth/register', {
// //         method: 'POST',
// //         headers: { 'Content-Type': 'application/json' },
// //         body: JSON.stringify({
// //           firstName: formData.firstName, lastName: formData.lastName,
// //           email: formData.email, password: formData.password,
// //           phone: formData.phone, confirmPassword: formData.confirmPassword,
// //         }),
// //       });
// //       const data = await response.json();
// //       if (response.ok && data.success) {
// //         let accessToken = data.data?.accessToken;
// //         let refreshToken = data.data?.refreshToken || data.refreshToken || data.refresh_token;
// //         let accessTokenExpires = data.data?.accessTokenExpires;
// //         let refreshTokenExpires = data.data?.refreshTokenExpires;
// //         if (!accessToken) {
// //           const loginRes = await fetch('https://bloom-backend-2.onrender.com/api/v1/auth/login', {
// //             method: 'POST',
// //             headers: { 'Content-Type': 'application/json' },
// //             body: JSON.stringify({ email: formData.email, password: formData.password }),
// //           });
// //           const loginData = await loginRes.json();
// //           if (loginRes.ok && loginData.success) {
// //             accessToken = loginData.data.accessToken;
// //             refreshToken = loginData.data.refreshToken || loginData.refreshToken || loginData.refresh_token;
// //             accessTokenExpires = loginData.data?.accessTokenExpires;
// //             refreshTokenExpires = loginData.data?.refreshTokenExpires;
// //           }
// //         }
// //         if (accessToken) setToken(accessToken, refreshToken, accessTokenExpires, refreshTokenExpires);
// //         setMessage({ text: 'Registration successful!', type: 'success' });
// //         setTimeout(() => onSuccess(), 1500);
// //       } else {
// //         setMessage({ text: data.message || 'Registration failed. Please try again.', type: 'error' });
// //       }
// //     } catch {
// //       setMessage({ text: 'Network error. Please check your connection.', type: 'error' });
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   };

// //   return (
// //     <>
// //       <form className="space-y-6" onSubmit={handleSubmit}>
// //         {[
// //           { id: 'firstName', label: 'First Name', placeholder: 'Enter your first name' },
// //           { id: 'lastName', label: 'Last Name', placeholder: 'Enter your last name' },
// //           { id: 'email', label: 'Email', type: 'email', placeholder: 'Enter your email address' },
// //           { id: 'phone', label: 'Phone', type: 'tel', placeholder: 'e.g., 254114096574' },
// //         ].map(({ id, label, type = 'text', placeholder }) => (
// //           <div key={id}>
// //             <Label htmlFor={id} className="text-sm font-medium text-foreground">
// //               {label} <span className="text-destructive">*</span>
// //             </Label>
// //             <Input
// //               id={id} name={id} type={type} required
// //               value={(formData as any)[id]} onChange={handleChange}
// //               className="mt-1 bg-background border-border"
// //               placeholder={placeholder}
// //             />
// //           </div>
// //         ))}
// //         {[
// //           { id: 'password', show: showPassword, toggle: () => setShowPassword(!showPassword), label: 'Password' },
// //           { id: 'confirmPassword', show: showConfirmPassword, toggle: () => setShowConfirmPassword(!showConfirmPassword), label: 'Confirm Password' },
// //         ].map(({ id, show, toggle, label }) => (
// //           <div key={id}>
// //             <Label htmlFor={id} className="text-sm font-medium text-foreground">
// //               {label} <span className="text-destructive">*</span>
// //             </Label>
// //             <div className="relative">
// //               <Input
// //                 id={id} name={id} type={show ? "text" : "password"}
// //                 required minLength={6}
// //                 value={(formData as any)[id]} onChange={handleChange}
// //                 className="mt-1 bg-background border-border pr-10"
// //                 placeholder={`Enter your ${label.toLowerCase()}`}
// //               />
// //               <Button type="button" variant="ghost" size="sm"
// //                 className="absolute right-0 top-0 h-full px-3 py-1 hover:bg-transparent"
// //                 onClick={toggle}
// //               >
// //                 {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
// //               </Button>
// //             </div>
// //           </div>
// //         ))}
// //         {message && (
// //           <div className={`p-3 rounded-md text-sm text-center ${
// //             message.type === 'success'
// //               ? 'bg-green-50 border border-green-200 text-green-800'
// //               : 'bg-destructive/10 border border-destructive/30 text-destructive'
// //           }`}>
// //             {message.text}
// //           </div>
// //         )}
// //         <Button type="submit" disabled={isLoading} className="w-full h-12 text-base font-semibold" size="lg">
// //           {isLoading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Registering...</> : 'Register'}
// //         </Button>
// //         <p className="text-xs text-muted-foreground text-center">
// //           By registering, you agree to our Terms of Service and Privacy Policy.
// //         </p>
// //       </form>
// //       <div className="text-center pt-6">
// //         <Separator className="my-4" />
// //         <p className="text-sm text-muted-foreground mb-4">Already have an account?</p>
// //         <Button variant="outline" onClick={onSwitchToLogin} className="px-8">Sign In</Button>
// //       </div>
// //     </>
// //   );
// // };

// // // ============================================================
// // // AuthModalContent
// // // ============================================================
// // const AuthModalContent = ({ onSuccess }: { onSuccess: () => void }) => {
// //   const [isLogin, setIsLogin] = useState(true);
// //   return (
// //     <div className="p-6">
// //       <DialogHeader className="mb-6">
// //         <DialogTitle className="text-2xl font-bold text-foreground flex items-center justify-center gap-2">
// //           <User className="w-6 h-6 text-primary" />
// //           {isLogin ? 'Sign In' : 'Sign Up'} to Write a Review
// //         </DialogTitle>
// //       </DialogHeader>
// //       {isLogin
// //         ? <LoginForm onSuccess={onSuccess} onSwitchToSignup={() => setIsLogin(false)} />
// //         : <SignupForm onSuccess={onSuccess} onSwitchToLogin={() => setIsLogin(true)} />
// //       }
// //     </div>
// //   );
// // };

// // // ============================================================
// // // ProductDetail
// // // ============================================================
// // const ProductDetail = () => {
// //   const { id } = useParams();
// //   const location = useLocation();
// //   const navigate = useNavigate();
// //   const [quantity, setQuantity] = useState(1);
// //   const [selectedImage, setSelectedImage] = useState(0);
// //   const [reviewRating, setReviewRating] = useState<number>(0);
// //   const [isSubmittingReview, setIsSubmittingReview] = useState<boolean>(false);
// //   const [averageRating, setAverageRating] = useState<number>(0);
// //   const [totalReviews, setTotalReviews] = useState<number>(0);
// //   const [hasReviewed, setHasReviewed] = useState<boolean>(false);
// //   const [apiProduct, setApiProduct] = useState(null);
// //   const [apiImages, setApiImages] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [showAuthModal, setShowAuthModal] = useState(false);
// //   const { addToCart } = useCart();
// //   const { toast } = useMaterialToast();

// //   // Fetch product
// //   useEffect(() => {
// //     const fetchProduct = async () => {
// //       try {
// //         const response = await fetch(`https://bloom-backend-2.onrender.com/api/v1/products/${id}`);
// //         if (response.ok) {
// //           const data = await response.json();
// //           if (data.success && data.data) {
// //             setApiProduct(data.data.product);
// //             setApiImages(data.data.images || []);
// //           }
// //         }
// //       } catch (error) {
// //         console.error('Error fetching product:', error);
// //       } finally {
// //         setLoading(false);
// //       }
// //     };
// //     fetchProduct();
// //   }, [id]);

// //   // Fetch reviews
// //   useEffect(() => {
// //     const fetchReviews = async () => {
// //       if (!id) return;
// //       try {
// //         const res = await fetch(buildApiUrl(`${API_CONFIG.ENDPOINTS.REVIEWS.BY_PRODUCT}/${id}`));
// //         if (!res.ok) return;
// //         const data = await res.json().catch(() => ({}));
// //         if (data?.success && data?.data?.stats) {
// //           setAverageRating(Number(data.data.stats.average_rating) || 0);
// //           setTotalReviews(Number(data.data.stats.total_reviews) || 0);
// //         }
// //         if (typeof window !== 'undefined') {
// //           const tokenLocal = localStorage.getItem('token');
// //           if (tokenLocal && data?.data?.reviews?.length) {
// //             try {
// //               const meRes = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.AUTH.ME), {
// //                 headers: { 'Authorization': `Bearer ${tokenLocal}` },
// //               });
// //               const meData = await meRes.json().catch(() => ({}));
// //               const currentEmail = meData?.data?.email || meData?.email;
// //               const currentUserId = meData?.data?.user_id || meData?.user_id || meData?.id;
// //               const reviewed = data.data.reviews.some((r: any) =>
// //                 (currentUserId && r.user_id === currentUserId) || (currentEmail && r.email === currentEmail)
// //               );
// //               setHasReviewed(!!reviewed);
// //             } catch {}
// //           } else {
// //             setHasReviewed(false);
// //           }
// //         }
// //       } catch (e) {
// //         console.error('Failed to fetch reviews', e);
// //       }
// //     };
// //     fetchReviews();
// //   }, [id]);

// //   // Scroll to top on product change
// //   useEffect(() => {
// //     window.scrollTo(0, 0);
// //   }, [id]);

// //   const product = apiProduct || (productsData as any)[id];
// //   const initialImageFromState = location.state?.image;

// //   const displayImages = useMemo(() => {
// //     if (!product) return [];
// //     if (apiImages.length > 0) {
// //       return apiImages.map((img: any) => img.image_url).filter(Boolean).slice(0, 4);
// //     }
// //     if (initialImageFromState) return Array(4).fill(initialImageFromState);
// //     const base = (product.images || []).filter(Boolean);
// //     return base.map((img: any) => (typeof img === 'string' ? img : img?.image_url)).filter(Boolean).slice(0, 4);
// //   }, [product, apiProduct, apiImages, initialImageFromState]);

// //   const transformedProduct = useMemo(() => {
// //     if (!product) return null;
// //     if (apiProduct) {
// //       const imageUrls = apiImages.map((img: any) => img.image_url).filter(Boolean);
// //       return {
// //         ...product,
// //         images: imageUrls.length > 0 ? imageUrls : [],
// //         price: parseFloat(product.price) * 100,
// //         originalPrice: parseFloat(product.price) * 100 * 1.2,
// //         inStock: product.stock_quantity > 0,
// //         stockQuantity: product.stock_quantity,
// //         category: 'Category',
// //         rating: 4.5,
// //         reviews: 0,
// //         shortDescription: product.description || '',
// //         description: product.description || '',
// //         advantages: [],
// //         benefits: [],
// //         nutritionInfo: [],
// //         certifications: [],
// //         usage: [],
// //       };
// //     }
// //     return product;
// //   }, [product, apiProduct, apiImages]);

// //   // ✅ TikTok ViewContent — fires when product data is ready
// //   useEffect(() => {
// //     if (!transformedProduct) return;
// //     if (typeof window !== 'undefined' && (window as any).ttq) {
// //       (window as any).ttq.track('ViewContent', {
// //         content_id: id,
// //         content_name: transformedProduct.name,
// //         content_type: 'product',
// //         currency: 'KES',
// //         value: transformedProduct.price / 100,
// //       });
// //     }
// //   }, [transformedProduct?.name]);

// //   // Fix selected image index if images change
// //   useEffect(() => {
// //     if (displayImages.length > 0 && selectedImage >= displayImages.length) {
// //       setSelectedImage(0);
// //     }
// //   }, [displayImages, selectedImage]);

// //   // Loading / not found states
// //   if (loading) {
// //     return (
// //       <div className="min-h-screen bg-background">
// //         <Header />
// //         <div className="container mx-auto px-4 py-20 text-center">
// //           <h1 className="text-3xl font-bold mb-4">Loading...</h1>
// //           <p className="text-muted-foreground">Loading product details...</p>
// //         </div>
// //         <Footer />
// //       </div>
// //     );
// //   }

// //   if (!transformedProduct) {
// //     return (
// //       <div className="min-h-screen bg-background">
// //         <Header />
// //         <div className="container mx-auto px-4 py-20 text-center">
// //           <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
// //           <p className="text-muted-foreground mb-8">The product you're looking for doesn't exist.</p>
// //           <Button onClick={() => navigate("/")}>Return to Home</Button>
// //         </div>
// //         <Footer />
// //       </div>
// //     );
// //   }

// //   const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

// //   const handleQuantityChange = (action: "increase" | "decrease") => {
// //     if (action === "increase") setQuantity(prev => prev + 1);
// //     else if (action === "decrease" && quantity > 1) setQuantity(prev => prev - 1);
// //   };

// //   // ✅ TikTok AddToCart — fires when user clicks Add to Cart
// //   const handleAddToCart = () => {
// //     if (!id || !transformedProduct) return;
// //     const imageForCart = displayImages[selectedImage] || displayImages[0] || '/fallback-image.jpg';
// //     addToCart({ id, name: transformedProduct.name, price: transformedProduct.price, image: imageForCart }, quantity);
// //     if (typeof window !== 'undefined' && (window as any).ttq) {
// //       (window as any).ttq.track('AddToCart', {
// //         content_id: id,
// //         content_name: transformedProduct.name,
// //         content_type: 'product',
// //         currency: 'KES',
// //         value: (transformedProduct.price / 100) * quantity,
// //         quantity: quantity,
// //       });
// //     }
// //   };

// //   const handleAuthSuccess = () => {
// //     setShowAuthModal(false);
// //   };

// //   const submitReview = async () => {
// //     if (!token) { setShowAuthModal(true); return; }
// //     if (!id || !reviewRating) return;
// //     try {
// //       setIsSubmittingReview(true);
// //       const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.REVIEWS.CREATE), {
// //         method: 'POST',
// //         headers: {
// //           'Authorization': `Bearer ${token}`,
// //           'Content-Type': 'application/json',
// //         },
// //         body: JSON.stringify({ product_id: id, rating: reviewRating }),
// //       });
// //       const data = await res.json().catch(() => ({}));
// //       if (!res.ok || !data.success) throw new Error(data.message || 'Failed to submit review');
// //       setReviewRating(0);
// //       try {
// //         const refresh = await fetch(buildApiUrl(`${API_CONFIG.ENDPOINTS.REVIEWS.BY_PRODUCT}/${id}`));
// //         const refreshData = await refresh.json().catch(() => ({}));
// //         if (refreshData?.success && refreshData?.data?.stats) {
// //           setAverageRating(Number(refreshData.data.stats.average_rating) || 0);
// //           setTotalReviews(Number(refreshData.data.stats.total_reviews) || 0);
// //         }
// //         setHasReviewed(true);
// //       } catch {}
// //       toast({ description: 'Review submitted successfully', variant: 'success', duration: 3000 });
// //     } catch (e: any) {
// //       toast({ description: e?.message || 'Failed to submit review', variant: 'destructive', duration: 3000 });
// //     } finally {
// //       setIsSubmittingReview(false);
// //     }
// //   };

// //   return (
// //     <div className="min-h-screen bg-background">
// //       <Header />
// //       <div className="container mx-auto px-4 py-8 md:py-12">
// //         <Button variant="ghost" className="mb-6" onClick={() => navigate("/")}>
// //           <ArrowLeft className="w-4 h-4 mr-2" />
// //           Back to Shop
// //         </Button>

// //         {/* Breadcrumb */}
// //         <div className="text-sm text-muted-foreground mb-6">
// //           <span className="hover:text-primary cursor-pointer" onClick={() => navigate("/")}>Home</span>
// //           <span className="mx-2">/</span>
// //           <span className="hover:text-primary cursor-pointer">Shop</span>
// //           <span className="mx-2">/</span>
// //           <span className="hover:text-primary cursor-pointer">{transformedProduct.category}</span>
// //           <span className="mx-2">/</span>
// //           <span className="text-foreground">{transformedProduct.name}</span>
// //         </div>

// //         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
// //           {/* Images */}
// //           <div className="space-y-4 order-1">
// //             <div className="relative aspect-square rounded-2xl overflow-hidden bg-secondary/30 border border-border">
// //               {displayImages.length > 0 && displayImages[selectedImage] ? (
// //                 <img
// //                   src={displayImages[selectedImage]}
// //                   alt={transformedProduct.name}
// //                   className="w-full h-full object-cover"
// //                   onError={(e) => { e.currentTarget.src = '/fallback-image.jpg'; }}
// //                 />
// //               ) : (
// //                 <div className="w-full h-full flex items-center justify-center bg-secondary">
// //                   <span className="text-muted-foreground">No image available</span>
// //                 </div>
// //               )}
// //               {!transformedProduct.inStock && (
// //                 <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
// //                   <Badge variant="destructive" className="text-lg px-4 py-2">Out of Stock</Badge>
// //                 </div>
// //               )}
// //             </div>
// //             {displayImages.length > 0 && (
// //               <div className="grid grid-cols-4 gap-3">
// //                 {displayImages.map((image, index) => (
// //                   <button
// //                     key={index}
// //                     onClick={() => setSelectedImage(index)}
// //                     className={`aspect-square rounded-lg overflow-hidden border-2 transition-all hover:opacity-100 ${
// //                       selectedImage === index ? "border-primary opacity-100" : "border-border opacity-60"
// //                     }`}
// //                   >
// //                     <img
// //                       src={image}
// //                       alt={`Product view ${index + 1}`}
// //                       className="w-full h-full object-cover"
// //                       onError={(e) => { e.currentTarget.src = '/fallback-image.jpg'; }}
// //                     />
// //                   </button>
// //                 ))}
// //               </div>
// //             )}
// //           </div>

// //           {/* Product Info */}
// //           <div className="order-2">
// //             <div className="flex items-start justify-between mb-3">
// //               <Badge className="bg-primary/10 text-primary hover:bg-primary/20">
// //                 {transformedProduct.category}
// //               </Badge>
// //               {transformedProduct.inStock ? (
// //                 <Badge variant="outline" className="border-green-500 text-green-600">
// //                   <Check className="w-3 h-3 mr-1" />In Stock
// //                 </Badge>
// //               ) : (
// //                 <Badge variant="outline" className="border-red-500 text-red-600 bg-red-50">
// //                   <XCircle className="w-3 h-3 mr-1" />Out of Stock
// //                 </Badge>
// //               )}
// //             </div>

// //             <h1 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-2">
// //               {transformedProduct.name}
// //             </h1>

// //             {/* Stars */}
// //             <div className="flex items-center gap-2 mb-3">
// //               <div className="flex items-center gap-1">
// //                 {[...Array(5)].map((_, i) => {
// //                   const fillPercent = Math.max(0, Math.min(100, (averageRating - i) * 100));
// //                   return (
// //                     <div key={i} className="relative w-5 h-5">
// //                       <Star className="w-5 h-5 text-gray-300" />
// //                       <div className="absolute inset-0 overflow-hidden" style={{ width: `${fillPercent}%` }}>
// //                         <Star className="w-5 h-5 fill-primary text-primary" />
// //                       </div>
// //                     </div>
// //                   );
// //                 })}
// //               </div>
// //               <span className="text-xs text-muted-foreground">
// //                 {averageRating.toFixed(1)} ({totalReviews} reviews)
// //               </span>
// //             </div>

// //             <p className="text-sm md:text-base text-muted-foreground mb-4 leading-relaxed">
// //               {transformedProduct.shortDescription}
// //             </p>

// //             {/* Price */}
// //             <div className="flex items-baseline gap-2 mb-5">
// //               <span className="text-3xl md:text-4xl font-bold text-foreground">
// //                 Ksh {(transformedProduct.price / 100).toFixed(2)}
// //               </span>
// //               <span className="text-lg md:text-xl text-muted-foreground line-through">
// //                 Ksh {(transformedProduct.originalPrice / 100).toFixed(2)}
// //               </span>
// //               <Badge variant="destructive" className="ml-2">
// //                 Save {Math.round(((transformedProduct.originalPrice - transformedProduct.price) / transformedProduct.originalPrice) * 100)}%
// //               </Badge>
// //             </div>

// //             {/* Certifications */}
// //             {transformedProduct.certifications?.length > 0 && (
// //               <div className="flex flex-wrap gap-2 mb-5">
// //                 {transformedProduct.certifications.map((cert: string, index: number) => (
// //                   <Badge key={index} variant="outline" className="border-primary/30 text-primary text-xs md:text-sm py-1">
// //                     <Leaf className="w-3 h-3 mr-1" />{cert}
// //                   </Badge>
// //                 ))}
// //               </div>
// //             )}

// //             {/* Quantity + Add to Cart */}
// //             <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-6">
// //               <div className="flex items-center border border-border rounded-lg flex-shrink-0">
// //                 <button
// //                   onClick={() => handleQuantityChange("decrease")}
// //                   className="p-3 hover:bg-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
// //                   disabled={quantity <= 1 || !transformedProduct.inStock}
// //                   aria-label="Decrease quantity"
// //                 >
// //                   <Minus className="w-4 h-4" />
// //                 </button>
// //                 <span className="px-6 py-3 font-semibold">{quantity}</span>
// //                 <button
// //                   onClick={() => handleQuantityChange("increase")}
// //                   className="p-3 hover:bg-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
// //                   disabled={!transformedProduct.inStock}
// //                   aria-label="Increase quantity"
// //                 >
// //                   <Plus className="w-4 h-4" />
// //                 </button>
// //               </div>
// //               <div className="flex flex-col sm:flex-row gap-3 flex-1 min-w-0">
// //                 <Button
// //                   size="lg"
// //                   className="text-lg py-6 rounded-lg w-full sm:flex-1 sm:w-auto"
// //                   disabled={!transformedProduct.inStock}
// //                   onClick={handleAddToCart}
// //                 >
// //                   {transformedProduct.inStock ? (
// //                     <><ShoppingCart className="w-5 h-5 mr-2" />Add to Cart</>
// //                   ) : (
// //                     <><XCircle className="w-5 h-5 mr-2" />Out of Stock</>
// //                   )}
// //                 </Button>
// //                 <Button
// //                   size="lg" variant="outline"
// //                   className="text-lg py-6 rounded-lg w-full sm:w-auto whitespace-nowrap"
// //                   onClick={() => navigate("/cart")}
// //                 >
// //                   <ShoppingCart className="w-5 h-5 mr-2" />View Cart
// //                 </Button>
// //               </div>
// //             </div>

// //             {/* Review Section */}
// //             {!hasReviewed && (
// //               <div className="mt-4 border-t border-border pt-4">
// //                 <h3 className="text-sm font-semibold text-foreground mb-2">Write a review</h3>
// //                 {token ? (
// //                   <div className="space-y-3">
// //                     <div className="flex items-center gap-2">
// //                       <span className="text-xs text-muted-foreground">Your rating:</span>
// //                       <div className="flex items-center gap-1">
// //                         {[1, 2, 3, 4, 5].map(r => (
// //                           <button key={r} onClick={() => setReviewRating(r)}
// //                             aria-label={`Rate ${r} star${r > 1 ? 's' : ''}`} className="p-1"
// //                           >
// //                             <Star className={`w-6 h-6 ${r <= reviewRating ? 'fill-primary text-primary' : 'text-gray-300'}`} />
// //                           </button>
// //                         ))}
// //                       </div>
// //                     </div>
// //                     <Button size="sm" disabled={isSubmittingReview || reviewRating === 0} onClick={submitReview}>
// //                       {isSubmittingReview ? 'Submitting...' : 'Submit Rating'}
// //                     </Button>
// //                   </div>
// //                 ) : (
// //                   <div className="text-xs text-muted-foreground">
// //                     Please{' '}
// //                     <button className="text-primary underline" onClick={() => setShowAuthModal(true)}>
// //                       log in
// //                     </button>{' '}
// //                     to write a review.
// //                   </div>
// //                 )}
// //               </div>
// //             )}

// //             {/* Auth Modal */}
// //             <Dialog open={showAuthModal} onOpenChange={setShowAuthModal}>
// //               <DialogContent className="sm:max-w-md bg-card border-border rounded-xl p-0 max-h-[90vh] overflow-y-auto">
// //                 <AuthModalContent onSuccess={handleAuthSuccess} />
// //               </DialogContent>
// //             </Dialog>

// //             {/* Trust Badges */}
// //             <div className="grid grid-cols-3 gap-3 pt-6 border-t border-border">
// //               <div className="flex flex-col items-center text-center p-3">
// //                 <Truck className="w-6 h-6 text-primary mb-2" />
// //                 <span className="text-xs font-medium">Zone-based Shipping</span>
// //                 <span className="text-xs text-muted-foreground">Calculated at checkout</span>
// //               </div>
// //               <div className="flex flex-col items-center text-center p-3">
// //                 <RotateCcw className="w-6 h-6 text-primary mb-2" />
// //                 <span className="text-xs font-medium">Easy Returns</span>
// //                 <span className="text-xs text-muted-foreground">30-day guarantee</span>
// //               </div>
// //               <div className="flex flex-col items-center text-center p-3">
// //                 <Shield className="w-6 h-6 text-primary mb-2" />
// //                 <span className="text-xs font-medium">Secure Payment</span>
// //                 <span className="text-xs text-muted-foreground">100% protected</span>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //       <Footer />
// //     </div>
// //   );
// // };

// // export default ProductDetail;
// import { useState, useEffect, useMemo } from "react";
// import { useParams, useNavigate, useLocation } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Separator } from "@/components/ui/separator";
// import {
//   Leaf, Shield, Star, Truck, RotateCcw, Plus, Minus,
//   ShoppingCart, Check, ArrowLeft, XCircle, User, Eye, EyeOff, Loader2,
// } from "lucide-react";
// import Header from "@/components/Header";
// import Footer from "@/components/Footer";
// import ProductCard from "@/components/ProductCard";
// import { productsData } from "@/lib/products";
// import { fetchProducts, isCatalogProductVisible, type Product } from "@/lib/productsCache";
// import { buildApiUrl, API_CONFIG } from "@/lib/config";
// import { slugifyProductName } from "@/lib/utils";
// import { useCart } from "@/context/CartContext";
// import { useMaterialToast } from "@/hooks/useMaterialToast";
// import { useUserAuth } from "@/context/UserAuthContext";
// import InositolProductPage, { type InositolBundleProduct } from "@/components/InositolProductPage";
// import MetaPixelPageView from "@/components/MetaPixelPageView";
// import { trackMetaEvent } from "@/lib/metaPixel";

// interface LoginFormData { email: string; password: string; }
// interface RegisterFormData {
//   firstName: string; lastName: string; email: string;
//   password: string; confirmPassword: string; phone: string;
// }

// // ── Category slug map ─────────────────────────────────────────────────────────
// const CATEGORY_NAME_MAP: Record<string, string> = {
//   "fc0ef0fa-db5d-4a32-b051-c90d0cabf525": "Nutritional Supplements",
//   "261b45ec-a4c0-4e44-92b9-9ad4c2ca1515": "Natural Skin Care",
//   "6ec176fc-cac4-40ee-b1d1-249e396632a8": "Men's Boosters & Fertility Support",
//   "f9d5401f-a4f8-46f0-a0f0-2f409287d44a": "Yoni & Female Fertility Care",
//   "fa289cf9-629d-43fd-ad24-16dc5d5dc363": "Weight Management Products",
//   "c424a6ed-d2bf-496c-bac9-e1b7ec189233": "Organic Herbs",
//   "360c510f-8b36-43c0-89bf-81c96a0ea885": "Pure Honey & Honey Products",
//   "d31bcff6-34c8-48d9-a6c4-621d3867436d": "Best Sellers",
// };

// // ── Shimmer components ────────────────────────────────────────────────────────
// const ShimmerProductDetail = () => (
//   <div className="animate-pulse">
//     <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
//       {/* Image area */}
//       <div className="space-y-4">
//         <div className="aspect-[4/3] rounded-2xl bg-muted w-full" />
//         <div className="grid grid-cols-4 gap-3">
//           {Array.from({ length: 4 }).map((_, i) => (
//             <div key={i} className="aspect-square rounded-lg bg-muted" />
//           ))}
//         </div>
//       </div>
//       {/* Info area */}
//       <div className="space-y-4">
//         <div className="flex justify-between">
//           <div className="h-6 bg-muted rounded w-28" />
//           <div className="h-6 bg-muted rounded w-20" />
//         </div>
//         <div className="h-9 bg-muted rounded w-3/4" />
//         <div className="flex gap-1">
//           {Array.from({ length: 5 }).map((_, i) => (
//             <div key={i} className="w-5 h-5 bg-muted rounded" />
//           ))}
//           <div className="h-5 bg-muted rounded w-20 ml-2" />
//         </div>
//         <div className="space-y-2">
//           <div className="h-4 bg-muted rounded w-full" />
//           <div className="h-4 bg-muted rounded w-5/6" />
//           <div className="h-4 bg-muted rounded w-4/6" />
//         </div>
//         <div className="flex gap-3 items-baseline">
//           <div className="h-10 bg-muted rounded w-36" />
//           <div className="h-6 bg-muted rounded w-24" />
//         </div>
//         <div className="flex gap-3 mt-4">
//           <div className="h-14 bg-muted rounded w-32" />
//           <div className="h-14 bg-muted rounded flex-1" />
//           <div className="h-14 bg-muted rounded w-36" />
//         </div>
//         <div className="grid grid-cols-3 gap-3 pt-6 border-t border-border">
//           {Array.from({ length: 3 }).map((_, i) => (
//             <div key={i} className="flex flex-col items-center gap-2">
//               <div className="w-6 h-6 bg-muted rounded" />
//               <div className="h-3 bg-muted rounded w-20" />
//               <div className="h-3 bg-muted rounded w-16" />
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   </div>
// );

// const ShimmerCard = () => (
//   <div className="rounded-xl overflow-hidden border border-border bg-card animate-pulse">
//     <div className="w-full aspect-[4/3] bg-muted" />
//     <div className="p-4 space-y-3">
//       <div className="h-4 bg-muted rounded w-3/4" />
//       <div className="h-3 bg-muted rounded w-1/2" />
//       <div className="h-5 bg-muted rounded w-1/3 mt-2" />
//       <div className="h-9 bg-muted rounded w-full mt-2" />
//     </div>
//   </div>
// );
// // ─────────────────────────────────────────────────────────────────────────────

// // ============================================================
// // LoginForm
// // ============================================================
// const LoginForm = ({ onSuccess, onSwitchToSignup }: { onSuccess: () => void; onSwitchToSignup: () => void }) => {
//   const { setToken } = useUserAuth();
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState<LoginFormData>({ email: "", password: "" });
//   const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);
//   const [isLoading, setIsLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     if (formData.password.length < 6) {
//       setMessage({ text: "Password must be at least 6 characters long.", type: "error" });
//       return;
//     }
//     setIsLoading(true);
//     setMessage(null);
//     try {
//       const response = await fetch("https://bloom-backend-2.onrender.com/api/v1/auth/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(formData),
//       });
//       const data = await response.json();
//       if (response.ok && data.success) {
//         const { accessToken, refreshToken, accessTokenExpires, refreshTokenExpires } = data.data ?? {};
//         if (accessToken) setToken(accessToken, refreshToken, accessTokenExpires, refreshTokenExpires);
//         setMessage({ text: "Login successful!", type: "success" });
//         setTimeout(() => onSuccess(), 1500);
//       } else {
//         setMessage({ text: data.message || "Login failed. Please check your credentials.", type: "error" });
//       }
//     } catch {
//       setMessage({ text: "Network error. Please check your connection.", type: "error" });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <>
//       <form className="space-y-6" onSubmit={handleSubmit}>
//         <div>
//           <Label htmlFor="email" className="text-sm font-medium text-foreground">
//             Email <span className="text-destructive">*</span>
//           </Label>
//           <Input id="email" name="email" type="email" required value={formData.email}
//             onChange={handleChange} className="mt-1 bg-background border-border"
//             placeholder="Enter your email address" />
//         </div>
//         <div>
//           <Label htmlFor="password" className="text-sm font-medium text-foreground">
//             Password <span className="text-destructive">*</span>
//           </Label>
//           <div className="relative">
//             <Input id="password" name="password" type={showPassword ? "text" : "password"}
//               required minLength={6} value={formData.password} onChange={handleChange}
//               className="mt-1 bg-background border-border pr-10" placeholder="Enter your password" />
//             <Button type="button" variant="ghost" size="sm"
//               className="absolute right-0 top-0 h-full px-3 py-1 hover:bg-transparent"
//               onClick={() => setShowPassword(!showPassword)}>
//               {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
//             </Button>
//           </div>
//           <Button type="button" variant="link" size="sm"
//             className="h-auto p-0 mt-2 text-primary underline text-xs font-medium"
//             onClick={() => navigate("/forgot-password")}>
//             Forgot password?
//           </Button>
//         </div>
//         {message && (
//           <div className={`p-3 rounded-md text-sm text-center ${message.type === "success"
//             ? "bg-green-50 border border-green-200 text-green-800"
//             : "bg-destructive/10 border border-destructive/30 text-destructive"}`}>
//             {message.text}
//           </div>
//         )}
//         <Button type="submit" disabled={isLoading} className="w-full h-12 text-base font-semibold" size="lg">
//           {isLoading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Signing In...</> : "Sign In"}
//         </Button>
//       </form>
//       <div className="text-center pt-6">
//         <Separator className="my-4" />
//         <p className="text-sm text-muted-foreground mb-4">Don't have an account?</p>
//         <Button variant="outline" onClick={onSwitchToSignup} className="px-8">Sign Up</Button>
//       </div>
//     </>
//   );
// };

// // ============================================================
// // SignupForm
// // ============================================================
// const SignupForm = ({ onSuccess, onSwitchToLogin }: { onSuccess: () => void; onSwitchToLogin: () => void }) => {
//   const { setToken } = useUserAuth();
//   const [formData, setFormData] = useState<RegisterFormData>({
//     firstName: "", lastName: "", email: "", password: "", confirmPassword: "", phone: "",
//   });
//   const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);
//   const [isLoading, setIsLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     if (formData.password !== formData.confirmPassword) {
//       setMessage({ text: "Passwords do not match!", type: "error" });
//       return;
//     }
//     if (formData.password.length < 6) {
//       setMessage({ text: "Password must be at least 6 characters long.", type: "error" });
//       return;
//     }
//     setIsLoading(true);
//     setMessage(null);
//     try {
//       const response = await fetch("https://bloom-backend-2.onrender.com/api/v1/auth/register", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           firstName: formData.firstName, lastName: formData.lastName,
//           email: formData.email, password: formData.password,
//           phone: formData.phone, confirmPassword: formData.confirmPassword,
//         }),
//       });
//       const data = await response.json();
//       if (response.ok && data.success) {
//         let { accessToken, refreshToken, accessTokenExpires, refreshTokenExpires } = data.data ?? {};
//         if (!accessToken) {
//           const loginRes = await fetch("https://bloom-backend-2.onrender.com/api/v1/auth/login", {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({ email: formData.email, password: formData.password }),
//           });
//           const loginData = await loginRes.json();
//           if (loginRes.ok && loginData.success) {
//             accessToken = loginData.data.accessToken;
//             refreshToken = loginData.data.refreshToken;
//             accessTokenExpires = loginData.data?.accessTokenExpires;
//             refreshTokenExpires = loginData.data?.refreshTokenExpires;
//           }
//         }
//         if (accessToken) setToken(accessToken, refreshToken, accessTokenExpires, refreshTokenExpires);
//         setMessage({ text: "Registration successful!", type: "success" });
//         setTimeout(() => onSuccess(), 1500);
//       } else {
//         setMessage({ text: data.message || "Registration failed. Please try again.", type: "error" });
//       }
//     } catch {
//       setMessage({ text: "Network error. Please check your connection.", type: "error" });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <>
//       <form className="space-y-6" onSubmit={handleSubmit}>
//         {[
//           { id: "firstName", label: "First Name", placeholder: "Enter your first name" },
//           { id: "lastName", label: "Last Name", placeholder: "Enter your last name" },
//           { id: "email", label: "Email", type: "email", placeholder: "Enter your email address" },
//           { id: "phone", label: "Phone", type: "tel", placeholder: "e.g., 254114096574" },
//         ].map(({ id, label, type = "text", placeholder }) => (
//           <div key={id}>
//             <Label htmlFor={id} className="text-sm font-medium text-foreground">
//               {label} <span className="text-destructive">*</span>
//             </Label>
//             <Input id={id} name={id} type={type} required value={(formData as any)[id]}
//               onChange={handleChange} className="mt-1 bg-background border-border" placeholder={placeholder} />
//           </div>
//         ))}
//         {[
//           { id: "password", show: showPassword, toggle: () => setShowPassword(!showPassword), label: "Password" },
//           { id: "confirmPassword", show: showConfirmPassword, toggle: () => setShowConfirmPassword(!showConfirmPassword), label: "Confirm Password" },
//         ].map(({ id, show, toggle, label }) => (
//           <div key={id}>
//             <Label htmlFor={id} className="text-sm font-medium text-foreground">
//               {label} <span className="text-destructive">*</span>
//             </Label>
//             <div className="relative">
//               <Input id={id} name={id} type={show ? "text" : "password"} required minLength={6}
//                 value={(formData as any)[id]} onChange={handleChange}
//                 className="mt-1 bg-background border-border pr-10"
//                 placeholder={`Enter your ${label.toLowerCase()}`} />
//               <Button type="button" variant="ghost" size="sm"
//                 className="absolute right-0 top-0 h-full px-3 py-1 hover:bg-transparent" onClick={toggle}>
//                 {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
//               </Button>
//             </div>
//           </div>
//         ))}
//         {message && (
//           <div className={`p-3 rounded-md text-sm text-center ${message.type === "success"
//             ? "bg-green-50 border border-green-200 text-green-800"
//             : "bg-destructive/10 border border-destructive/30 text-destructive"}`}>
//             {message.text}
//           </div>
//         )}
//         <Button type="submit" disabled={isLoading} className="w-full h-12 text-base font-semibold" size="lg">
//           {isLoading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Registering...</> : "Register"}
//         </Button>
//         <p className="text-xs text-muted-foreground text-center">
//           By registering, you agree to our Terms of Service and Privacy Policy.
//         </p>
//       </form>
//       <div className="text-center pt-6">
//         <Separator className="my-4" />
//         <p className="text-sm text-muted-foreground mb-4">Already have an account?</p>
//         <Button variant="outline" onClick={onSwitchToLogin} className="px-8">Sign In</Button>
//       </div>
//     </>
//   );
// };

// // ============================================================
// // AuthModalContent
// // ============================================================
// const AuthModalContent = ({ onSuccess }: { onSuccess: () => void }) => {
//   const [isLogin, setIsLogin] = useState(true);
//   return (
//     <div className="p-6">
//       <DialogHeader className="mb-6">
//         <DialogTitle className="text-2xl font-bold text-foreground flex items-center justify-center gap-2">
//           <User className="w-6 h-6 text-primary" />
//           {isLogin ? "Sign In" : "Sign Up"} to Write a Review
//         </DialogTitle>
//       </DialogHeader>
//       {isLogin
//         ? <LoginForm onSuccess={onSuccess} onSwitchToSignup={() => setIsLogin(false)} />
//         : <SignupForm onSuccess={onSuccess} onSwitchToLogin={() => setIsLogin(true)} />}
//     </div>
//   );
// };

// // ============================================================
// // ProductDetail
// // ============================================================
// const ProductDetail = () => {
//   const { id } = useParams();
//   const location = useLocation();
//   const navigate = useNavigate();
//   const localProduct = Object.values(productsData).find(
//     (item) => item.id === id || slugifyProductName(item.name) === id
//   );
//   const [quantity, setQuantity] = useState(1);
//   const [selectedImage, setSelectedImage] = useState(0);
//   const [reviewRating, setReviewRating] = useState(0);
//   const [isSubmittingReview, setIsSubmittingReview] = useState(false);
//   const [averageRating, setAverageRating] = useState(0);
//   const [totalReviews, setTotalReviews] = useState(0);
//   const [hasReviewed, setHasReviewed] = useState(false);
//   const [apiProduct, setApiProduct] = useState<any>(null);
//   const [apiImages, setApiImages] = useState<any[]>([]);
//   const [catalogProducts, setCatalogProducts] = useState<Product[]>([]);
//   const [bundleProductsLoading, setBundleProductsLoading] = useState(false);
//   const [bundleProductsError, setBundleProductsError] = useState(false);
//   const [resolvedProductId, setResolvedProductId] = useState<string | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [showAuthModal, setShowAuthModal] = useState(false);
//   const [relatedProducts, setRelatedProducts] = useState<any[]>([]);
//   const [relatedLoading, setRelatedLoading] = useState(true);
//   const { addToCart } = useCart();
//   const { toast } = useMaterialToast();

//   // ── Fetch product ──────────────────────────────────────────
//   useEffect(() => {
//     let cancelled = false;
//     const fetchProduct = async () => {
//       setLoading(true);
//       setResolvedProductId(null);
//       setApiProduct(null);
//       setApiImages([]);
//       try {
//         let productId =
//           typeof location.state?.productId === "string"
//             ? location.state.productId
//             : undefined;

//         if (!productId && localProduct?.id === id) {
//           productId = localProduct.id;
//         }

//         if (
//           !productId &&
//           id &&
//           /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)
//         ) {
//           productId = id;
//         }

//         if (!productId && id) {
//           const products = await fetchProducts();
//           productId =
//             products.find((item) => item.product_id === id)?.product_id ||
//             products.find((item) => slugifyProductName(item.name) === id)?.product_id;
//         }

//         if (!productId && localProduct) {
//           productId = localProduct.id;
//         }

//         if (cancelled) return;
//         setResolvedProductId(productId || null);
//         if (!productId) return;

//         const response = await fetch(`https://bloom-backend-2.onrender.com/api/v1/products/${productId}`);
//         if (response.ok) {
//           const data = await response.json();
//           if (!cancelled && data.success && data.data) {
//             setApiProduct(data.data.product);
//             setApiImages(data.data.images || []);
//           }
//         }
//       } catch (error) {
//         console.error("Error fetching product:", error);
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     };
//     fetchProduct();
//     return () => {
//       cancelled = true;
//     };
//   }, [id, location.state?.productId, localProduct]);

//   useEffect(() => {
//     const isInositolRoute =
//       id === "france-shgrace-myo-d-chiro-inositol" ||
//       id === "france-shgrace-myo-d-chiro-inositol-3-bottles" ||
//       id === "france-shgrace-myo-d-chiro-inositol-6-bottles" ||
//       ["MYOD", "FMD002", "FMD4"].includes(apiProduct?.sku);
//     if (!isInositolRoute) return;

//     let cancelled = false;
//     setBundleProductsLoading(true);
//     setBundleProductsError(false);
//     fetchProducts()
//       .then((products) => {
//         if (cancelled) return;
//         setCatalogProducts(products);
//         setBundleProductsLoading(false);
//       })
//       .catch((error) => {
//         console.error("Error loading inositol bundle products:", error);
//         if (cancelled) return;
//         setBundleProductsError(true);
//         setBundleProductsLoading(false);
//       });

//     return () => {
//       cancelled = true;
//     };
//   }, [id, apiProduct?.sku]);

//   // ── Fetch related products once we know the category ──────
//   useEffect(() => {
//     if (!apiProduct?.category_id) return;
//     const fetchRelated = async () => {
//       setRelatedLoading(true);
//       try {
//         const res = await fetch(
//           `https://bloom-backend-2.onrender.com/api/v1/products?page=1&limit=200&search=&category=`
//         );
//         if (!res.ok) return;
//         const data = await res.json();
//         if (data.success && data.data?.products) {
//           const related = data.data.products
//             .filter(
//               (p: any) =>
//                 p.is_active &&
//                 isCatalogProductVisible(p) &&
//                 p.category_id === apiProduct.category_id &&
//                 p.product_id !== resolvedProductId
//             )
//             .sort(() => Math.random() - 0.5) // shuffle so it feels fresh
//             .slice(0, 4)
//             .map((p: any) => {
//               let imageUrl = `https://via.placeholder.com/300x300/4F46E5/white?text=${encodeURIComponent(p.name)}`;
//               if (p.images?.length) {
//                 const primary = p.images.find((img: any) => img.is_primary) || p.images[0];
//                 imageUrl = primary.image_url;
//               }
//               return {
//                 id: p.product_id,
//                 name: p.name,
//                 price: `Ksh ${parseFloat(String(p.price)).toFixed(2)}`,
//                 image: imageUrl,
//                 category: CATEGORY_NAME_MAP[p.category_id] || "Uncategorized",
//                 stockQuantity: p.stock_quantity,
//               };
//             });
//           setRelatedProducts(related);
//         }
//       } catch (err) {
//         console.error("Error fetching related products:", err);
//       } finally {
//         setRelatedLoading(false);
//       }
//     };
//     fetchRelated();
//   }, [apiProduct?.category_id, resolvedProductId]);

//   // ── Fetch reviews ──────────────────────────────────────────
//   useEffect(() => {
//     const fetchReviews = async () => {
//       if (!resolvedProductId) return;
//       try {
//         const res = await fetch(buildApiUrl(`${API_CONFIG.ENDPOINTS.REVIEWS.BY_PRODUCT}/${resolvedProductId}`));
//         if (!res.ok) return;
//         const data = await res.json().catch(() => ({}));
//         if (data?.success && data?.data?.stats) {
//           setAverageRating(Number(data.data.stats.average_rating) || 0);
//           setTotalReviews(Number(data.data.stats.total_reviews) || 0);
//         }
//         const tokenLocal = localStorage.getItem("token");
//         if (tokenLocal && data?.data?.reviews?.length) {
//           try {
//             const meRes = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.AUTH.ME), {
//               headers: { Authorization: `Bearer ${tokenLocal}` },
//             });
//             const meData = await meRes.json().catch(() => ({}));
//             const currentEmail = meData?.data?.email || meData?.email;
//             const currentUserId = meData?.data?.user_id || meData?.user_id || meData?.id;
//             const reviewed = data.data.reviews.some(
//               (r: any) =>
//                 (currentUserId && r.user_id === currentUserId) ||
//                 (currentEmail && r.email === currentEmail)
//             );
//             setHasReviewed(!!reviewed);
//           } catch {}
//         }
//       } catch (e) {
//         console.error("Failed to fetch reviews", e);
//       }
//     };
//     fetchReviews();
//   }, [resolvedProductId]);

//   // ── Scroll to top on product change ───────────────────────
//   useEffect(() => {
//     window.scrollTo(0, 0);
//     setQuantity(1);
//     setSelectedImage(0);
//     setReviewRating(0);
//   }, [resolvedProductId]);

//   const product = apiProduct || localProduct;
//   const initialImageFromState = location.state?.image;

//   const displayImages = useMemo(() => {
//     if (!product) return [];
//     if (apiImages.length > 0) return apiImages.map((img: any) => img.image_url).filter(Boolean).slice(0, 4);
//     if (initialImageFromState) return Array(4).fill(initialImageFromState);
//     const base = (product.images || []).filter(Boolean);
//     return base.map((img: any) => (typeof img === "string" ? img : img?.image_url)).filter(Boolean).slice(0, 4);
//   }, [product, apiImages, initialImageFromState]);

//   const transformedProduct = useMemo(() => {
//     if (!product) return null;
//     if (apiProduct) {
//       const imageUrls = apiImages.map((img: any) => img.image_url).filter(Boolean);
//       return {
//         ...product,
//         images: imageUrls,
//         price: parseFloat(product.price) * 100,
//         originalPrice: parseFloat(product.price) * 100 * 1.2,
//         inStock: product.stock_quantity > 0,
//         stockQuantity: product.stock_quantity,
//         category: CATEGORY_NAME_MAP[product.category_id] || "Category",
//         rating: 4.5,
//         reviews: 0,
//         shortDescription: product.description || "",
//         description: product.description || "",
//         advantages: [],
//         benefits: [],
//         nutritionInfo: [],
//         certifications: [],
//         usage: [],
//       };
//     }
//     return product;
//   }, [product, apiProduct, apiImages]);

//   // ── TikTok ViewContent ────────────────────────────────────
//   useEffect(() => {
//     if (!transformedProduct) return;
//     trackMetaEvent("ViewContent", {
//       content_id: resolvedProductId || transformedProduct.id,
//       content_name: transformedProduct.name,
//       content_type: "product",
//       currency: "KES",
//       value: transformedProduct.price / 100,
//     });
//     if ((window as any).ttq) {
//       (window as any).ttq.track("ViewContent", {
//         content_id: resolvedProductId || transformedProduct.id,
//         content_name: transformedProduct.name,
//         content_type: "product",
//         currency: "KES",
//         value: transformedProduct.price / 100,
//       });
//     }
//   }, [resolvedProductId, transformedProduct]);

//   useEffect(() => {
//     if (displayImages.length > 0 && selectedImage >= displayImages.length) setSelectedImage(0);
//   }, [displayImages, selectedImage]);

//   const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

//   const inositolBundleProducts = useMemo(() => {
//     const productForSku = (sku: string) => {
//       if (apiProduct?.sku === sku) return apiProduct as Product;
//       return catalogProducts.find(
//         (product) => product.sku === sku && (product.is_active === true || product.is_active === 1)
//       );
//     };
//     const toBundleProduct = (product?: Product): InositolBundleProduct | undefined => {
//       if (!product?.product_id || !product.name) return undefined;
//       const price = Number(product.price);
//       if (!Number.isFinite(price)) return undefined;
//       return {
//         id: product.product_id,
//         name: product.name,
//         price,
//         stockQuantity: Number(product.stock_quantity) || 0,
//       };
//     };

//     return {
//       1: toBundleProduct(productForSku("MYOD")),
//       3: toBundleProduct(productForSku("FMD002")),
//       6: toBundleProduct(productForSku("FMD4")),
//     };
//   }, [apiProduct, catalogProducts]);

//   const selectedInositolBundleBottles: 1 | 3 | 6 =
//     apiProduct?.sku === "FMD002" || id?.endsWith("-3-bottles")
//       ? 3
//       : apiProduct?.sku === "FMD4" || id?.endsWith("-6-bottles")
//         ? 6
//         : 1;

//   const handleAddInositolBundleToCart = (bundleProduct: InositolBundleProduct) => {
//     if (bundleProduct.stockQuantity <= 0) return;
//     const imageForCart = displayImages[selectedImage] || displayImages[0] || "/fallback-image.jpg";
//     addToCart(
//       { id: bundleProduct.id, name: bundleProduct.name, price: bundleProduct.price * 100, image: imageForCart },
//       1
//     );
//     trackMetaEvent("AddToCart", {
//       content_id: bundleProduct.id,
//       content_name: bundleProduct.name,
//       content_type: "product",
//       content_ids: [bundleProduct.id],
//       contents: [{ id: bundleProduct.id, quantity: 1, item_price: bundleProduct.price }],
//       currency: "KES",
//       value: bundleProduct.price,
//       quantity: 1,
//     });
//     trackMetaEvent("InitiateCheckout", {
//       content_type: "product",
//       content_ids: [bundleProduct.id],
//       contents: [{ id: bundleProduct.id, quantity: 1, item_price: bundleProduct.price }],
//       currency: "KES",
//       value: bundleProduct.price,
//       num_items: 1,
//     });
//     if ((window as any).ttq) {
//       (window as any).ttq.track("AddToCart", {
//         content_id: bundleProduct.id,
//         content_name: bundleProduct.name,
//         content_type: "product",
//         currency: "KES",
//         value: bundleProduct.price,
//         quantity: 1,
//       });
//     }
//     navigate("/checkout", { state: { useMiniHeader: true } });
//   };

//   const handleQuantityChange = (action: "increase" | "decrease") => {
//     if (action === "increase") setQuantity((p) => p + 1);
//     else if (action === "decrease" && quantity > 1) setQuantity((p) => p - 1);
//   };

//   const handleAddToCart = (quantityToAdd = quantity) => {
//     const productId = resolvedProductId || transformedProduct?.id;
//     if (!productId || !transformedProduct) return;
//     const imageForCart = displayImages[selectedImage] || displayImages[0] || "/fallback-image.jpg";
//     addToCart({ id: productId, name: transformedProduct.name, price: transformedProduct.price, image: imageForCart }, quantityToAdd);
//     trackMetaEvent("AddToCart", {
//       content_id: productId,
//       content_name: transformedProduct.name,
//       content_type: "product",
//       content_ids: [productId],
//       contents: [{
//         id: productId,
//         quantity: quantityToAdd,
//         item_price: transformedProduct.price / 100,
//       }],
//       currency: "KES",
//       value: (transformedProduct.price / 100) * quantityToAdd,
//       quantity: quantityToAdd,
//     });
//     trackMetaEvent("InitiateCheckout", {
//       content_type: "product",
//       content_ids: [productId],
//       contents: [{
//         id: productId,
//         quantity: quantityToAdd,
//         item_price: transformedProduct.price / 100,
//       }],
//       currency: "KES",
//       value: (transformedProduct.price / 100) * quantityToAdd,
//       num_items: quantityToAdd,
//     });
//     if ((window as any).ttq) {
//       (window as any).ttq.track("AddToCart", {
//         content_id: productId,
//         content_name: transformedProduct.name,
//         content_type: "product",
//         currency: "KES",
//         value: (transformedProduct.price / 100) * quantityToAdd,
//         quantity: quantityToAdd,
//       });
//     }
//     navigate("/checkout");
//   };

//   const renderProductPrice = (visibilityClass: string) => (
//     <div className={`flex items-baseline gap-2 mb-5 ${visibilityClass}`}>
//       <span className="text-3xl md:text-4xl font-bold text-foreground">
//         Ksh {(transformedProduct.price / 100).toFixed(2)}
//       </span>
//       <span className="text-lg md:text-xl text-muted-foreground line-through">
//         Ksh {(transformedProduct.originalPrice / 100).toFixed(2)}
//       </span>
//       <Badge variant="destructive" className="ml-2">
//         Save {Math.round(((transformedProduct.originalPrice - transformedProduct.price) / transformedProduct.originalPrice) * 100)}%
//       </Badge>
//     </div>
//   );

//   const renderPurchaseActions = (visibilityClass: string) => (
//     <div className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-6 ${visibilityClass}`}>
//       <div className="flex items-center border border-border rounded-lg flex-shrink-0">
//         <button
//           onClick={() => handleQuantityChange("decrease")}
//           className="p-3 hover:bg-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//           disabled={quantity <= 1 || !transformedProduct.inStock}
//           aria-label="Decrease quantity"
//         >
//           <Minus className="w-4 h-4" />
//         </button>
//         <span className="px-6 py-3 font-semibold">{quantity}</span>
//         <button
//           onClick={() => handleQuantityChange("increase")}
//           className="p-3 hover:bg-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//           disabled={!transformedProduct.inStock}
//           aria-label="Increase quantity"
//         >
//           <Plus className="w-4 h-4" />
//         </button>
//       </div>
//       <div className="flex flex-col sm:flex-row gap-3 flex-1 min-w-0">
//         <Button
//           size="lg" className="text-lg py-6 rounded-lg w-full sm:flex-1"
//           disabled={!transformedProduct.inStock} onClick={() => handleAddToCart()}
//         >
//           {transformedProduct.inStock
//             ? <><ShoppingCart className="w-5 h-5 mr-2" />Add to Cart</>
//             : <><XCircle className="w-5 h-5 mr-2" />Out of Stock</>}
//         </Button>
//         <Button size="lg" variant="outline"
//           className="text-lg py-6 rounded-lg w-full sm:w-auto whitespace-nowrap"
//           onClick={() => navigate("/cart")}>
//           <ShoppingCart className="w-5 h-5 mr-2" />View Cart
//         </Button>
//       </div>
//     </div>
//   );

//   const submitReview = async () => {
//     if (!token) { setShowAuthModal(true); return; }
//     if (!resolvedProductId || !reviewRating) return;
//     try {
//       setIsSubmittingReview(true);
//       const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.REVIEWS.CREATE), {
//         method: "POST",
//         headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
//         body: JSON.stringify({ product_id: resolvedProductId, rating: reviewRating }),
//       });
//       const data = await res.json().catch(() => ({}));
//       if (!res.ok || !data.success) throw new Error(data.message || "Failed to submit review");
//       setReviewRating(0);
//       try {
//         const refresh = await fetch(buildApiUrl(`${API_CONFIG.ENDPOINTS.REVIEWS.BY_PRODUCT}/${resolvedProductId}`));
//         const refreshData = await refresh.json().catch(() => ({}));
//         if (refreshData?.success && refreshData?.data?.stats) {
//           setAverageRating(Number(refreshData.data.stats.average_rating) || 0);
//           setTotalReviews(Number(refreshData.data.stats.total_reviews) || 0);
//         }
//         setHasReviewed(true);
//       } catch {}
//       toast({ description: "Review submitted successfully", variant: "success", duration: 3000 });
//     } catch (e: any) {
//       toast({ description: e?.message || "Failed to submit review", variant: "destructive", duration: 3000 });
//     } finally {
//       setIsSubmittingReview(false);
//     }
//   };

//   // ── Loading state ─────────────────────────────────────────
//   if (loading) {
//     return (
//       <div className="min-h-screen bg-background">
//         <Header />
//         <div className="w-full px-4 py-8 md:py-12">
//           <div className="h-9 bg-muted rounded w-28 mb-6 animate-pulse" />
//           <div className="flex gap-2 mb-6 animate-pulse">
//             {Array.from({ length: 4 }).map((_, i) => (
//               <div key={i} className="h-4 bg-muted rounded w-16" />
//             ))}
//           </div>
//           <ShimmerProductDetail />
//         </div>
//         <Footer />
//       </div>
//     );
//   }

//   // ── Not found ─────────────────────────────────────────────
//   if (!transformedProduct) {
//     return (
//       <div className="min-h-screen bg-background">
//         <Header />
//         <div className="w-full px-4 py-20 text-center">
//           <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
//           <p className="text-muted-foreground mb-8">The product you're looking for doesn't exist.</p>
//           <Button onClick={() => navigate("/")}>Return to Home</Button>
//         </div>
//         <Footer />
//       </div>
//     );
//   }

//   const isInositolProduct =
//     id === "france-shgrace-myo-d-chiro-inositol" ||
//     id === "france-shgrace-myo-d-chiro-inositol-3-bottles" ||
//     id === "france-shgrace-myo-d-chiro-inositol-6-bottles" ||
//     resolvedProductId === "40609277-236c-4946-963d-ff6fa0bd4871" ||
//     ["MYOD", "FMD002", "FMD4"].includes(apiProduct?.sku);

//   if (isInositolProduct) {
//     return (
//       <>
//         <MetaPixelPageView />
//         <InositolProductPage
//           name={transformedProduct.name}
//           images={displayImages}
//           bundleProducts={inositolBundleProducts}
//           bundleProductsLoading={bundleProductsLoading}
//           bundleProductsError={bundleProductsError}
//           selectedBundleBottles={selectedInositolBundleBottles}
//           averageRating={averageRating}
//           totalReviews={totalReviews}
//           reviewRating={reviewRating}
//           setReviewRating={setReviewRating}
//           hasReviewed={hasReviewed}
//           isSubmittingReview={isSubmittingReview}
//           submitReview={submitReview}
//           isAuthenticated={Boolean(token)}
//           showAuthModal={showAuthModal}
//           setShowAuthModal={setShowAuthModal}
//           authModalContent={<AuthModalContent onSuccess={() => setShowAuthModal(false)} />}
//           onAddToCart={handleAddInositolBundleToCart}
//         />
//       </>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-background">
//       <Header />
//       <div className="w-full px-4 py-8 md:py-12">
//         <Button variant="ghost" className="mb-6" onClick={() => navigate(-1)}>
//           <ArrowLeft className="w-4 h-4 mr-2" />
//           Back
//         </Button>

//         {/* Breadcrumb */}
//         <div className="text-sm text-muted-foreground mb-6 flex flex-wrap gap-1">
//           <span className="hover:text-primary cursor-pointer" onClick={() => navigate("/")}>Home</span>
//           <span>/</span>
//           <span className="hover:text-primary cursor-pointer" onClick={() => navigate("/shop")}>Shop</span>
//           <span>/</span>
//           <span className="hover:text-primary cursor-pointer">{transformedProduct.category}</span>
//           <span>/</span>
//           <span className="text-foreground line-clamp-1">{transformedProduct.name}</span>
//         </div>

//         {/* ── Main product layout ── */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
//           {/* Images */}
//           <div className="space-y-4 order-1 xl:max-w-[520px] xl:mx-auto xl:w-full">
//             <div className="relative aspect-[1122/1402] rounded-2xl overflow-hidden bg-secondary/30 border border-border">
//               {displayImages.length > 0 && displayImages[selectedImage] ? (
//                 <img
//                   src={displayImages[selectedImage]}
//                   alt={transformedProduct.name}
//                   className="w-full h-full object-contain"
//                   onError={(e) => { e.currentTarget.src = "/fallback-image.jpg"; }}
//                 />
//               ) : (
//                 <div className="w-full h-full flex items-center justify-center bg-secondary">
//                   <span className="text-muted-foreground">No image available</span>
//                 </div>
//               )}
//               {!transformedProduct.inStock && (
//                 <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
//                   <Badge variant="destructive" className="text-lg px-4 py-2">Out of Stock</Badge>
//                 </div>
//               )}
//             </div>
//             {displayImages.length > 1 && (
//               <div className="grid grid-cols-4 gap-3">
//                 {displayImages.map((image, index) => (
//                   <button
//                     key={index}
//                     onClick={() => setSelectedImage(index)}
//                     className={`aspect-[1122/1402] rounded-lg overflow-hidden bg-secondary/30 border-2 transition-all hover:opacity-100 ${
//                       selectedImage === index ? "border-primary opacity-100" : "border-border opacity-60"
//                     }`}
//                   >
//                     <img src={image} alt={`Product view ${index + 1}`}
//                       className="w-full h-full object-contain"
//                       onError={(e) => { e.currentTarget.src = "/fallback-image.jpg"; }} />
//                   </button>
//                 ))}
//               </div>
//             )}
//             {renderProductPrice("lg:hidden")}
//             {renderPurchaseActions("lg:hidden")}
//           </div>

//           {/* Info */}
//           <div className="order-2">
//             <div className="flex items-start justify-between mb-3">
//               <Badge className="bg-primary/10 text-primary hover:bg-primary/20">
//                 {transformedProduct.category}
//               </Badge>
//               {transformedProduct.inStock ? (
//                 <Badge variant="outline" className="border-green-500 text-green-600">
//                   <Check className="w-3 h-3 mr-1" />In Stock
//                 </Badge>
//               ) : (
//                 <Badge variant="outline" className="border-red-500 text-red-600 bg-red-50">
//                   <XCircle className="w-3 h-3 mr-1" />Out of Stock
//                 </Badge>
//               )}
//             </div>

//             <h1 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-2">
//               {transformedProduct.name}
//             </h1>

//             {/* Stars */}
//             <div className="flex items-center gap-2 mb-3">
//               <div className="flex items-center gap-1">
//                 {[...Array(5)].map((_, i) => {
//                   const fillPercent = Math.max(0, Math.min(100, (averageRating - i) * 100));
//                   return (
//                     <div key={i} className="relative w-5 h-5">
//                       <Star className="w-5 h-5 text-gray-300" />
//                       <div className="absolute inset-0 overflow-hidden" style={{ width: `${fillPercent}%` }}>
//                         <Star className="w-5 h-5 fill-primary text-primary" />
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//               <span className="text-xs text-muted-foreground">
//                 {averageRating.toFixed(1)} ({totalReviews} {totalReviews === 1 ? "review" : "reviews"})
//               </span>
//             </div>

//             <p className="text-sm md:text-base text-muted-foreground mb-4 leading-relaxed whitespace-pre-line">
//               {transformedProduct.shortDescription}
//             </p>

//             {/* Price */}
//             {renderProductPrice("hidden lg:flex")}

//             {/* Certifications */}
//             {transformedProduct.certifications?.length > 0 && (
//               <div className="flex flex-wrap gap-2 mb-5">
//                 {transformedProduct.certifications.map((cert: string, index: number) => (
//                   <Badge key={index} variant="outline" className="border-primary/30 text-primary text-xs md:text-sm py-1">
//                     <Leaf className="w-3 h-3 mr-1" />{cert}
//                   </Badge>
//                 ))}
//               </div>
//             )}

//             {/* Quantity + Add to Cart */}
//             {renderPurchaseActions("hidden lg:flex")}

//             {/* Review Section */}
//             {!hasReviewed && (
//               <div className="mt-4 border-t border-border pt-4">
//                 <h3 className="text-sm font-semibold text-foreground mb-2">Write a review</h3>
//                 {token ? (
//                   <div className="space-y-3">
//                     <div className="flex items-center gap-2">
//                       <span className="text-xs text-muted-foreground">Your rating:</span>
//                       <div className="flex items-center gap-1">
//                         {[1, 2, 3, 4, 5].map((r) => (
//                           <button key={r} onClick={() => setReviewRating(r)}
//                             aria-label={`Rate ${r} star${r > 1 ? "s" : ""}`} className="p-1">
//                             <Star className={`w-6 h-6 ${r <= reviewRating ? "fill-primary text-primary" : "text-gray-300"}`} />
//                           </button>
//                         ))}
//                       </div>
//                     </div>
//                     <Button size="sm" disabled={isSubmittingReview || reviewRating === 0} onClick={submitReview}>
//                       {isSubmittingReview ? "Submitting..." : "Submit Rating"}
//                     </Button>
//                   </div>
//                 ) : (
//                   <p className="text-xs text-muted-foreground">
//                     Please{" "}
//                     <button className="text-primary underline" onClick={() => setShowAuthModal(true)}>
//                       log in
//                     </button>{" "}
//                     to write a review.
//                   </p>
//                 )}
//               </div>
//             )}

//             {/* Auth Modal */}
//             <Dialog open={showAuthModal} onOpenChange={setShowAuthModal}>
//               <DialogContent className="sm:max-w-md bg-card border-border rounded-xl p-0 max-h-[90vh] overflow-y-auto">
//                 <AuthModalContent onSuccess={() => setShowAuthModal(false)} />
//               </DialogContent>
//             </Dialog>

//             {/* Trust Badges */}
//             <div className="grid grid-cols-3 gap-3 pt-6 border-t border-border mt-6">
//               <div className="flex flex-col items-center text-center p-3">
//                 <Truck className="w-6 h-6 text-primary mb-2" />
//                 <span className="text-xs font-medium">Zone-based Shipping</span>
//                 <span className="text-xs text-muted-foreground">Calculated at checkout</span>
//               </div>
//               <div className="flex flex-col items-center text-center p-3">
//                 <RotateCcw className="w-6 h-6 text-primary mb-2" />
//                 <span className="text-xs font-medium">Easy Returns</span>
//                 <span className="text-xs text-muted-foreground">30-day guarantee</span>
//               </div>
//               <div className="flex flex-col items-center text-center p-3">
//                 <Shield className="w-6 h-6 text-primary mb-2" />
//                 <span className="text-xs font-medium">Secure Payment</span>
//                 <span className="text-xs text-muted-foreground">100% protected</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* ── Related Products ── */}
//         <div className="border-t border-border pt-12">
//           <div className="flex items-center justify-between mb-8">
//             <div>
//               <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground">
//                 You Might Also Like
//               </h2>
//               <p className="text-muted-foreground mt-1">
//                 More from {CATEGORY_NAME_MAP[apiProduct?.category_id] || "this category"}
//               </p>
//             </div>
//             {!relatedLoading && relatedProducts.length > 0 && (
//               <Button variant="outline" onClick={() => navigate(`/products/${
//                 apiProduct?.category_id === "d31bcff6-34c8-48d9-a6c4-621d3867436d"
//                   ? "clearance"
//                   : apiProduct?.category_id === "fc0ef0fa-db5d-4a32-b051-c90d0cabf525" ? "supplements"
//                   : apiProduct?.category_id === "261b45ec-a4c0-4e44-92b9-9ad4c2ca1515" ? "skin-care"
//                   : apiProduct?.category_id === "6ec176fc-cac4-40ee-b1d1-249e396632a8" ? "mens-health"
//                   : apiProduct?.category_id === "f9d5401f-a4f8-46f0-a0f0-2f409287d44a" ? "female-care"
//                   : apiProduct?.category_id === "fa289cf9-629d-43fd-ad24-16dc5d5dc363" ? "weight-management"
//                   : apiProduct?.category_id === "c424a6ed-d2bf-496c-bac9-e1b7ec189233" ? "organic-herbs"
//                   : apiProduct?.category_id === "360c510f-8b36-43c0-89bf-81c96a0ea885" ? "pure-honey"
//                    : apiProduct?.category_id === "400c5c7c-13dc-4fa8-88ca-96f71f45d2e5" ? "herbal-medicated-oils"
//                   : ""
//               }`)}>
//                 View All
//               </Button>
//             )}
//           </div>

//           {relatedLoading ? (
//             <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//               {Array.from({ length: 4 }).map((_, i) => <ShimmerCard key={i} />)}
//             </div>
//           ) : relatedProducts.length === 0 ? (
//             <p className="text-muted-foreground">No related products found.</p>
//           ) : (
//             <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//               {relatedProducts.map((product) => (
//                 <div key={product.id} className="animate-fade-in h-full">
//                   <ProductCard {...product} imageAspectRatio="portrait" />
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>

//       <Footer />
//     </div>
//   );
// };

// export default ProductDetail;
import { useState, useEffect, useMemo } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Leaf, Shield, Star, Truck, RotateCcw, Plus, Minus,
  ShoppingCart, Check, ArrowLeft, XCircle, User, Eye, EyeOff, Loader2,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { productsData } from "@/lib/products";
import { fetchProducts, isCatalogProductVisible, type Product } from "@/lib/productsCache";
import { buildApiUrl, API_CONFIG } from "@/lib/config";
import { slugifyProductName } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { useMaterialToast } from "@/hooks/useMaterialToast";
import { useUserAuth } from "@/context/UserAuthContext";
import InositolProductPage, { type InositolBundleProduct } from "@/components/InositolProductPage";
import MetaPixelPageView from "@/components/MetaPixelPageView";
import { trackMetaEvent } from "@/lib/metaPixel";

interface LoginFormData { email: string; password: string; }
interface RegisterFormData {
  firstName: string; lastName: string; email: string;
  password: string; confirmPassword: string; phone: string;
}

// ── Category slug map ─────────────────────────────────────────────────────────
const CATEGORY_NAME_MAP: Record<string, string> = {
  "fc0ef0fa-db5d-4a32-b051-c90d0cabf525": "Nutritional Supplements",
  "261b45ec-a4c0-4e44-92b9-9ad4c2ca1515": "Natural Skin Care",
  "6ec176fc-cac4-40ee-b1d1-249e396632a8": "Men's Boosters & Fertility Support",
  "f9d5401f-a4f8-46f0-a0f0-2f409287d44a": "Yoni & Female Fertility Care",
  "fa289cf9-629d-43fd-ad24-16dc5d5dc363": "Weight Management Products",
  "c424a6ed-d2bf-496c-bac9-e1b7ec189233": "Organic Herbs",
  "360c510f-8b36-43c0-89bf-81c96a0ea885": "Pure Honey & Honey Products",
  "d31bcff6-34c8-48d9-a6c4-621d3867436d": "Best Sellers",
};

// ── Inositol landing page ─────────────────────────────────────────────────────
// Known from the URL alone, so the page can render instantly without waiting for the API.
const INOSITOL_SLUGS = [
  "france-shgrace-myo-d-chiro-inositol",
  "france-shgrace-myo-d-chiro-inositol-3-bottles",
  "france-shgrace-myo-d-chiro-inositol-6-bottles",
];
const INOSITOL_MAIN_SLUG = "france-shgrace-myo-d-chiro-inositol";
const INOSITOL_MAIN_PRODUCT_ID = "40609277-236c-4946-963d-ff6fa0bd4871";
const INOSITOL_FALLBACK_NAME = "France shGrace Myo & D-Chiro Inositol+";

// ── Shimmer components ────────────────────────────────────────────────────────
const ShimmerProductDetail = () => (
  <div className="animate-pulse">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
      {/* Image area */}
      <div className="space-y-4">
        <div className="aspect-[4/3] rounded-2xl bg-muted w-full" />
        <div className="grid grid-cols-4 gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="aspect-square rounded-lg bg-muted" />
          ))}
        </div>
      </div>
      {/* Info area */}
      <div className="space-y-4">
        <div className="flex justify-between">
          <div className="h-6 bg-muted rounded w-28" />
          <div className="h-6 bg-muted rounded w-20" />
        </div>
        <div className="h-9 bg-muted rounded w-3/4" />
        <div className="flex gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="w-5 h-5 bg-muted rounded" />
          ))}
          <div className="h-5 bg-muted rounded w-20 ml-2" />
        </div>
        <div className="space-y-2">
          <div className="h-4 bg-muted rounded w-full" />
          <div className="h-4 bg-muted rounded w-5/6" />
          <div className="h-4 bg-muted rounded w-4/6" />
        </div>
        <div className="flex gap-3 items-baseline">
          <div className="h-10 bg-muted rounded w-36" />
          <div className="h-6 bg-muted rounded w-24" />
        </div>
        <div className="flex gap-3 mt-4">
          <div className="h-14 bg-muted rounded w-32" />
          <div className="h-14 bg-muted rounded flex-1" />
          <div className="h-14 bg-muted rounded w-36" />
        </div>
        <div className="grid grid-cols-3 gap-3 pt-6 border-t border-border">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <div className="w-6 h-6 bg-muted rounded" />
              <div className="h-3 bg-muted rounded w-20" />
              <div className="h-3 bg-muted rounded w-16" />
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const ShimmerCard = () => (
  <div className="rounded-xl overflow-hidden border border-border bg-card animate-pulse">
    <div className="w-full aspect-[4/3] bg-muted" />
    <div className="p-4 space-y-3">
      <div className="h-4 bg-muted rounded w-3/4" />
      <div className="h-3 bg-muted rounded w-1/2" />
      <div className="h-5 bg-muted rounded w-1/3 mt-2" />
      <div className="h-9 bg-muted rounded w-full mt-2" />
    </div>
  </div>
);
// ─────────────────────────────────────────────────────────────────────────────

// ============================================================
// LoginForm
// ============================================================
const LoginForm = ({ onSuccess, onSwitchToSignup }: { onSuccess: () => void; onSwitchToSignup: () => void }) => {
  const { setToken } = useUserAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<LoginFormData>({ email: "", password: "" });
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (formData.password.length < 6) {
      setMessage({ text: "Password must be at least 6 characters long.", type: "error" });
      return;
    }
    setIsLoading(true);
    setMessage(null);
    try {
      const response = await fetch("https://bloom-backend-2.onrender.com/api/v1/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (response.ok && data.success) {
        const { accessToken, refreshToken, accessTokenExpires, refreshTokenExpires } = data.data ?? {};
        if (accessToken) setToken(accessToken, refreshToken, accessTokenExpires, refreshTokenExpires);
        setMessage({ text: "Login successful!", type: "success" });
        setTimeout(() => onSuccess(), 1500);
      } else {
        setMessage({ text: data.message || "Login failed. Please check your credentials.", type: "error" });
      }
    } catch {
      setMessage({ text: "Network error. Please check your connection.", type: "error" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <form className="space-y-6" onSubmit={handleSubmit}>
        <div>
          <Label htmlFor="email" className="text-sm font-medium text-foreground">
            Email <span className="text-destructive">*</span>
          </Label>
          <Input id="email" name="email" type="email" required value={formData.email}
            onChange={handleChange} className="mt-1 bg-background border-border"
            placeholder="Enter your email address" />
        </div>
        <div>
          <Label htmlFor="password" className="text-sm font-medium text-foreground">
            Password <span className="text-destructive">*</span>
          </Label>
          <div className="relative">
            <Input id="password" name="password" type={showPassword ? "text" : "password"}
              required minLength={6} value={formData.password} onChange={handleChange}
              className="mt-1 bg-background border-border pr-10" placeholder="Enter your password" />
            <Button type="button" variant="ghost" size="sm"
              className="absolute right-0 top-0 h-full px-3 py-1 hover:bg-transparent"
              onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </Button>
          </div>
          <Button type="button" variant="link" size="sm"
            className="h-auto p-0 mt-2 text-primary underline text-xs font-medium"
            onClick={() => navigate("/forgot-password")}>
            Forgot password?
          </Button>
        </div>
        {message && (
          <div className={`p-3 rounded-md text-sm text-center ${message.type === "success"
            ? "bg-green-50 border border-green-200 text-green-800"
            : "bg-destructive/10 border border-destructive/30 text-destructive"}`}>
            {message.text}
          </div>
        )}
        <Button type="submit" disabled={isLoading} className="w-full h-12 text-base font-semibold" size="lg">
          {isLoading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Signing In...</> : "Sign In"}
        </Button>
      </form>
      <div className="text-center pt-6">
        <Separator className="my-4" />
        <p className="text-sm text-muted-foreground mb-4">Don't have an account?</p>
        <Button variant="outline" onClick={onSwitchToSignup} className="px-8">Sign Up</Button>
      </div>
    </>
  );
};

// ============================================================
// SignupForm
// ============================================================
const SignupForm = ({ onSuccess, onSwitchToLogin }: { onSuccess: () => void; onSwitchToLogin: () => void }) => {
  const { setToken } = useUserAuth();
  const [formData, setFormData] = useState<RegisterFormData>({
    firstName: "", lastName: "", email: "", password: "", confirmPassword: "", phone: "",
  });
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setMessage({ text: "Passwords do not match!", type: "error" });
      return;
    }
    if (formData.password.length < 6) {
      setMessage({ text: "Password must be at least 6 characters long.", type: "error" });
      return;
    }
    setIsLoading(true);
    setMessage(null);
    try {
      const response = await fetch("https://bloom-backend-2.onrender.com/api/v1/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: formData.firstName, lastName: formData.lastName,
          email: formData.email, password: formData.password,
          phone: formData.phone, confirmPassword: formData.confirmPassword,
        }),
      });
      const data = await response.json();
      if (response.ok && data.success) {
        let { accessToken, refreshToken, accessTokenExpires, refreshTokenExpires } = data.data ?? {};
        if (!accessToken) {
          const loginRes = await fetch("https://bloom-backend-2.onrender.com/api/v1/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: formData.email, password: formData.password }),
          });
          const loginData = await loginRes.json();
          if (loginRes.ok && loginData.success) {
            accessToken = loginData.data.accessToken;
            refreshToken = loginData.data.refreshToken;
            accessTokenExpires = loginData.data?.accessTokenExpires;
            refreshTokenExpires = loginData.data?.refreshTokenExpires;
          }
        }
        if (accessToken) setToken(accessToken, refreshToken, accessTokenExpires, refreshTokenExpires);
        setMessage({ text: "Registration successful!", type: "success" });
        setTimeout(() => onSuccess(), 1500);
      } else {
        setMessage({ text: data.message || "Registration failed. Please try again.", type: "error" });
      }
    } catch {
      setMessage({ text: "Network error. Please check your connection.", type: "error" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <form className="space-y-6" onSubmit={handleSubmit}>
        {[
          { id: "firstName", label: "First Name", placeholder: "Enter your first name" },
          { id: "lastName", label: "Last Name", placeholder: "Enter your last name" },
          { id: "email", label: "Email", type: "email", placeholder: "Enter your email address" },
          { id: "phone", label: "Phone", type: "tel", placeholder: "e.g., 254114096574" },
        ].map(({ id, label, type = "text", placeholder }) => (
          <div key={id}>
            <Label htmlFor={id} className="text-sm font-medium text-foreground">
              {label} <span className="text-destructive">*</span>
            </Label>
            <Input id={id} name={id} type={type} required value={(formData as any)[id]}
              onChange={handleChange} className="mt-1 bg-background border-border" placeholder={placeholder} />
          </div>
        ))}
        {[
          { id: "password", show: showPassword, toggle: () => setShowPassword(!showPassword), label: "Password" },
          { id: "confirmPassword", show: showConfirmPassword, toggle: () => setShowConfirmPassword(!showConfirmPassword), label: "Confirm Password" },
        ].map(({ id, show, toggle, label }) => (
          <div key={id}>
            <Label htmlFor={id} className="text-sm font-medium text-foreground">
              {label} <span className="text-destructive">*</span>
            </Label>
            <div className="relative">
              <Input id={id} name={id} type={show ? "text" : "password"} required minLength={6}
                value={(formData as any)[id]} onChange={handleChange}
                className="mt-1 bg-background border-border pr-10"
                placeholder={`Enter your ${label.toLowerCase()}`} />
              <Button type="button" variant="ghost" size="sm"
                className="absolute right-0 top-0 h-full px-3 py-1 hover:bg-transparent" onClick={toggle}>
                {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </Button>
            </div>
          </div>
        ))}
        {message && (
          <div className={`p-3 rounded-md text-sm text-center ${message.type === "success"
            ? "bg-green-50 border border-green-200 text-green-800"
            : "bg-destructive/10 border border-destructive/30 text-destructive"}`}>
            {message.text}
          </div>
        )}
        <Button type="submit" disabled={isLoading} className="w-full h-12 text-base font-semibold" size="lg">
          {isLoading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Registering...</> : "Register"}
        </Button>
        <p className="text-xs text-muted-foreground text-center">
          By registering, you agree to our Terms of Service and Privacy Policy.
        </p>
      </form>
      <div className="text-center pt-6">
        <Separator className="my-4" />
        <p className="text-sm text-muted-foreground mb-4">Already have an account?</p>
        <Button variant="outline" onClick={onSwitchToLogin} className="px-8">Sign In</Button>
      </div>
    </>
  );
};

// ============================================================
// AuthModalContent
// ============================================================
const AuthModalContent = ({ onSuccess }: { onSuccess: () => void }) => {
  const [isLogin, setIsLogin] = useState(true);
  return (
    <div className="p-6">
      <DialogHeader className="mb-6">
        <DialogTitle className="text-2xl font-bold text-foreground flex items-center justify-center gap-2">
          <User className="w-6 h-6 text-primary" />
          {isLogin ? "Sign In" : "Sign Up"} to Write a Review
        </DialogTitle>
      </DialogHeader>
      {isLogin
        ? <LoginForm onSuccess={onSuccess} onSwitchToSignup={() => setIsLogin(false)} />
        : <SignupForm onSuccess={onSuccess} onSwitchToLogin={() => setIsLogin(true)} />}
    </div>
  );
};

// ============================================================
// ProductDetail
// ============================================================
const ProductDetail = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const localProduct = Object.values(productsData).find(
    (item) => item.id === id || slugifyProductName(item.name) === id
  );
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [reviewRating, setReviewRating] = useState(0);
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [averageRating, setAverageRating] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);
  const [hasReviewed, setHasReviewed] = useState(false);
  const [apiProduct, setApiProduct] = useState<any>(null);
  const [apiImages, setApiImages] = useState<any[]>([]);
  const [catalogProducts, setCatalogProducts] = useState<Product[]>([]);
  const [bundleProductsLoading, setBundleProductsLoading] = useState(false);
  const [bundleProductsError, setBundleProductsError] = useState(false);
  const [resolvedProductId, setResolvedProductId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [relatedProducts, setRelatedProducts] = useState<any[]>([]);
  const [relatedLoading, setRelatedLoading] = useState(true);
  const { addToCart } = useCart();
  const { toast } = useMaterialToast();

  // ── Fetch product ──────────────────────────────────────────
  useEffect(() => {
    let cancelled = false;
    const fetchProduct = async () => {
      setLoading(true);
      setResolvedProductId(null);
      setApiProduct(null);
      setApiImages([]);
      try {
        let productId =
          typeof location.state?.productId === "string"
            ? location.state.productId
            : undefined;

        // Inositol: we already know the product ID, so skip downloading the whole catalog first
        if (!productId && id === INOSITOL_MAIN_SLUG) {
          productId = INOSITOL_MAIN_PRODUCT_ID;
        }

        if (!productId && localProduct?.id === id) {
          productId = localProduct.id;
        }

        if (
          !productId &&
          id &&
          /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)
        ) {
          productId = id;
        }

        if (!productId && id) {
          const products = await fetchProducts();
          productId =
            products.find((item) => item.product_id === id)?.product_id ||
            products.find((item) => slugifyProductName(item.name) === id)?.product_id;
        }

        if (!productId && localProduct) {
          productId = localProduct.id;
        }

        if (cancelled) return;
        setResolvedProductId(productId || null);
        if (!productId) return;

        const response = await fetch(`https://bloom-backend-2.onrender.com/api/v1/products/${productId}`);
        if (response.ok) {
          const data = await response.json();
          if (!cancelled && data.success && data.data) {
            setApiProduct(data.data.product);
            setApiImages(data.data.images || []);
          }
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchProduct();
    return () => {
      cancelled = true;
    };
  }, [id, location.state?.productId, localProduct]);

  useEffect(() => {
    const isInositolRoute =
      (!!id && INOSITOL_SLUGS.includes(id)) ||
      ["MYOD", "FMD002", "FMD4"].includes(apiProduct?.sku);
    if (!isInositolRoute) return;

    let cancelled = false;
    setBundleProductsLoading(true);
    setBundleProductsError(false);
    fetchProducts()
      .then((products) => {
        if (cancelled) return;
        setCatalogProducts(products);
        setBundleProductsLoading(false);
      })
      .catch((error) => {
        console.error("Error loading inositol bundle products:", error);
        if (cancelled) return;
        setBundleProductsError(true);
        setBundleProductsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id, apiProduct?.sku]);

  // ── Fetch related products once we know the category ──────
  useEffect(() => {
    if (!apiProduct?.category_id) return;
    const fetchRelated = async () => {
      setRelatedLoading(true);
      try {
        const res = await fetch(
          `https://bloom-backend-2.onrender.com/api/v1/products?page=1&limit=200&search=&category=`
        );
        if (!res.ok) return;
        const data = await res.json();
        if (data.success && data.data?.products) {
          const related = data.data.products
            .filter(
              (p: any) =>
                p.is_active &&
                isCatalogProductVisible(p) &&
                p.category_id === apiProduct.category_id &&
                p.product_id !== resolvedProductId
            )
            .sort(() => Math.random() - 0.5) // shuffle so it feels fresh
            .slice(0, 4)
            .map((p: any) => {
              let imageUrl = `https://via.placeholder.com/300x300/4F46E5/white?text=${encodeURIComponent(p.name)}`;
              if (p.images?.length) {
                const primary = p.images.find((img: any) => img.is_primary) || p.images[0];
                imageUrl = primary.image_url;
              }
              return {
                id: p.product_id,
                name: p.name,
                price: `Ksh ${parseFloat(String(p.price)).toFixed(2)}`,
                image: imageUrl,
                category: CATEGORY_NAME_MAP[p.category_id] || "Uncategorized",
                stockQuantity: p.stock_quantity,
              };
            });
          setRelatedProducts(related);
        }
      } catch (err) {
        console.error("Error fetching related products:", err);
      } finally {
        setRelatedLoading(false);
      }
    };
    fetchRelated();
  }, [apiProduct?.category_id, resolvedProductId]);

  // ── Fetch reviews ──────────────────────────────────────────
  useEffect(() => {
    const fetchReviews = async () => {
      if (!resolvedProductId) return;
      try {
        const res = await fetch(buildApiUrl(`${API_CONFIG.ENDPOINTS.REVIEWS.BY_PRODUCT}/${resolvedProductId}`));
        if (!res.ok) return;
        const data = await res.json().catch(() => ({}));
        if (data?.success && data?.data?.stats) {
          setAverageRating(Number(data.data.stats.average_rating) || 0);
          setTotalReviews(Number(data.data.stats.total_reviews) || 0);
        }
        const tokenLocal = localStorage.getItem("token");
        if (tokenLocal && data?.data?.reviews?.length) {
          try {
            const meRes = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.AUTH.ME), {
              headers: { Authorization: `Bearer ${tokenLocal}` },
            });
            const meData = await meRes.json().catch(() => ({}));
            const currentEmail = meData?.data?.email || meData?.email;
            const currentUserId = meData?.data?.user_id || meData?.user_id || meData?.id;
            const reviewed = data.data.reviews.some(
              (r: any) =>
                (currentUserId && r.user_id === currentUserId) ||
                (currentEmail && r.email === currentEmail)
            );
            setHasReviewed(!!reviewed);
          } catch {}
        }
      } catch (e) {
        console.error("Failed to fetch reviews", e);
      }
    };
    fetchReviews();
  }, [resolvedProductId]);

  // ── Scroll to top on product change ───────────────────────
  useEffect(() => {
    window.scrollTo(0, 0);
    setQuantity(1);
    setSelectedImage(0);
    setReviewRating(0);
  }, [resolvedProductId]);

  const product = apiProduct || localProduct;
  const initialImageFromState = location.state?.image;

  const displayImages = useMemo(() => {
    if (!product) return [];
    if (apiImages.length > 0) return apiImages.map((img: any) => img.image_url).filter(Boolean).slice(0, 4);
    if (initialImageFromState) return Array(4).fill(initialImageFromState);
    const base = (product.images || []).filter(Boolean);
    return base.map((img: any) => (typeof img === "string" ? img : img?.image_url)).filter(Boolean).slice(0, 4);
  }, [product, apiImages, initialImageFromState]);

  const transformedProduct = useMemo(() => {
    if (!product) return null;
    if (apiProduct) {
      const imageUrls = apiImages.map((img: any) => img.image_url).filter(Boolean);
      return {
        ...product,
        images: imageUrls,
        price: parseFloat(product.price) * 100,
        originalPrice: parseFloat(product.price) * 100 * 1.2,
        inStock: product.stock_quantity > 0,
        stockQuantity: product.stock_quantity,
        category: CATEGORY_NAME_MAP[product.category_id] || "Category",
        rating: 4.5,
        reviews: 0,
        shortDescription: product.description || "",
        description: product.description || "",
        advantages: [],
        benefits: [],
        nutritionInfo: [],
        certifications: [],
        usage: [],
      };
    }
    return product;
  }, [product, apiProduct, apiImages]);

  // ── TikTok ViewContent ────────────────────────────────────
  useEffect(() => {
    if (!transformedProduct) return;
    trackMetaEvent("ViewContent", {
      content_id: resolvedProductId || transformedProduct.id,
      content_name: transformedProduct.name,
      content_type: "product",
      currency: "KES",
      value: transformedProduct.price / 100,
    });
    if ((window as any).ttq) {
      (window as any).ttq.track("ViewContent", {
        content_id: resolvedProductId || transformedProduct.id,
        content_name: transformedProduct.name,
        content_type: "product",
        currency: "KES",
        value: transformedProduct.price / 100,
      });
    }
  }, [resolvedProductId, transformedProduct]);

  useEffect(() => {
    if (displayImages.length > 0 && selectedImage >= displayImages.length) setSelectedImage(0);
  }, [displayImages, selectedImage]);

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const inositolBundleProducts = useMemo(() => {
    const productForSku = (sku: string) => {
      if (apiProduct?.sku === sku) return apiProduct as Product;
      return catalogProducts.find(
        (product) => product.sku === sku && (product.is_active === true || product.is_active === 1)
      );
    };
    const toBundleProduct = (product?: Product): InositolBundleProduct | undefined => {
      if (!product?.product_id || !product.name) return undefined;
      const price = Number(product.price);
      if (!Number.isFinite(price)) return undefined;
      return {
        id: product.product_id,
        name: product.name,
        price,
        stockQuantity: Number(product.stock_quantity) || 0,
      };
    };

    return {
      1: toBundleProduct(productForSku("MYOD")),
      3: toBundleProduct(productForSku("FMD002")),
      6: toBundleProduct(productForSku("FMD4")),
    };
  }, [apiProduct, catalogProducts]);

  const selectedInositolBundleBottles: 1 | 3 | 6 =
    apiProduct?.sku === "FMD002" || id?.endsWith("-3-bottles")
      ? 3
      : apiProduct?.sku === "FMD4" || id?.endsWith("-6-bottles")
        ? 6
        : 1;

  const handleAddInositolBundleToCart = (bundleProduct: InositolBundleProduct) => {
    if (bundleProduct.stockQuantity <= 0) return;
    const imageForCart = displayImages[selectedImage] || displayImages[0] || "/fallback-image.jpg";
    addToCart(
      { id: bundleProduct.id, name: bundleProduct.name, price: bundleProduct.price * 100, image: imageForCart },
      1
    );
    trackMetaEvent("AddToCart", {
      content_id: bundleProduct.id,
      content_name: bundleProduct.name,
      content_type: "product",
      content_ids: [bundleProduct.id],
      contents: [{ id: bundleProduct.id, quantity: 1, item_price: bundleProduct.price }],
      currency: "KES",
      value: bundleProduct.price,
      quantity: 1,
    });
    trackMetaEvent("InitiateCheckout", {
      content_type: "product",
      content_ids: [bundleProduct.id],
      contents: [{ id: bundleProduct.id, quantity: 1, item_price: bundleProduct.price }],
      currency: "KES",
      value: bundleProduct.price,
      num_items: 1,
    });
    if ((window as any).ttq) {
      (window as any).ttq.track("AddToCart", {
        content_id: bundleProduct.id,
        content_name: bundleProduct.name,
        content_type: "product",
        currency: "KES",
        value: bundleProduct.price,
        quantity: 1,
      });
    }
    navigate("/checkout", { state: { useMiniHeader: true } });
  };

  const handleQuantityChange = (action: "increase" | "decrease") => {
    if (action === "increase") setQuantity((p) => p + 1);
    else if (action === "decrease" && quantity > 1) setQuantity((p) => p - 1);
  };

  const handleAddToCart = (quantityToAdd = quantity) => {
    const productId = resolvedProductId || transformedProduct?.id;
    if (!productId || !transformedProduct) return;
    const imageForCart = displayImages[selectedImage] || displayImages[0] || "/fallback-image.jpg";
    addToCart({ id: productId, name: transformedProduct.name, price: transformedProduct.price, image: imageForCart }, quantityToAdd);
    trackMetaEvent("AddToCart", {
      content_id: productId,
      content_name: transformedProduct.name,
      content_type: "product",
      content_ids: [productId],
      contents: [{
        id: productId,
        quantity: quantityToAdd,
        item_price: transformedProduct.price / 100,
      }],
      currency: "KES",
      value: (transformedProduct.price / 100) * quantityToAdd,
      quantity: quantityToAdd,
    });
    trackMetaEvent("InitiateCheckout", {
      content_type: "product",
      content_ids: [productId],
      contents: [{
        id: productId,
        quantity: quantityToAdd,
        item_price: transformedProduct.price / 100,
      }],
      currency: "KES",
      value: (transformedProduct.price / 100) * quantityToAdd,
      num_items: quantityToAdd,
    });
    if ((window as any).ttq) {
      (window as any).ttq.track("AddToCart", {
        content_id: productId,
        content_name: transformedProduct.name,
        content_type: "product",
        currency: "KES",
        value: (transformedProduct.price / 100) * quantityToAdd,
        quantity: quantityToAdd,
      });
    }
    navigate("/checkout");
  };

  const renderProductPrice = (visibilityClass: string) => (
    <div className={`flex items-baseline gap-2 mb-5 ${visibilityClass}`}>
      <span className="text-3xl md:text-4xl font-bold text-foreground">
        Ksh {(transformedProduct.price / 100).toFixed(2)}
      </span>
      <span className="text-lg md:text-xl text-muted-foreground line-through">
        Ksh {(transformedProduct.originalPrice / 100).toFixed(2)}
      </span>
      <Badge variant="destructive" className="ml-2">
        Save {Math.round(((transformedProduct.originalPrice - transformedProduct.price) / transformedProduct.originalPrice) * 100)}%
      </Badge>
    </div>
  );

  const renderPurchaseActions = (visibilityClass: string) => (
    <div className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-6 ${visibilityClass}`}>
      <div className="flex items-center border border-border rounded-lg flex-shrink-0">
        <button
          onClick={() => handleQuantityChange("decrease")}
          className="p-3 hover:bg-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={quantity <= 1 || !transformedProduct.inStock}
          aria-label="Decrease quantity"
        >
          <Minus className="w-4 h-4" />
        </button>
        <span className="px-6 py-3 font-semibold">{quantity}</span>
        <button
          onClick={() => handleQuantityChange("increase")}
          className="p-3 hover:bg-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={!transformedProduct.inStock}
          aria-label="Increase quantity"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
      <div className="flex flex-col sm:flex-row gap-3 flex-1 min-w-0">
        <Button
          size="lg" className="text-lg py-6 rounded-lg w-full sm:flex-1"
          disabled={!transformedProduct.inStock} onClick={() => handleAddToCart()}
        >
          {transformedProduct.inStock
            ? <><ShoppingCart className="w-5 h-5 mr-2" />Add to Cart</>
            : <><XCircle className="w-5 h-5 mr-2" />Out of Stock</>}
        </Button>
        <Button size="lg" variant="outline"
          className="text-lg py-6 rounded-lg w-full sm:w-auto whitespace-nowrap"
          onClick={() => navigate("/cart")}>
          <ShoppingCart className="w-5 h-5 mr-2" />View Cart
        </Button>
      </div>
    </div>
  );

  const submitReview = async () => {
    if (!token) { setShowAuthModal(true); return; }
    if (!resolvedProductId || !reviewRating) return;
    try {
      setIsSubmittingReview(true);
      const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.REVIEWS.CREATE), {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ product_id: resolvedProductId, rating: reviewRating }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.message || "Failed to submit review");
      setReviewRating(0);
      try {
        const refresh = await fetch(buildApiUrl(`${API_CONFIG.ENDPOINTS.REVIEWS.BY_PRODUCT}/${resolvedProductId}`));
        const refreshData = await refresh.json().catch(() => ({}));
        if (refreshData?.success && refreshData?.data?.stats) {
          setAverageRating(Number(refreshData.data.stats.average_rating) || 0);
          setTotalReviews(Number(refreshData.data.stats.total_reviews) || 0);
        }
        setHasReviewed(true);
      } catch {}
      toast({ description: "Review submitted successfully", variant: "success", duration: 3000 });
    } catch (e: any) {
      toast({ description: e?.message || "Failed to submit review", variant: "destructive", duration: 3000 });
    } finally {
      setIsSubmittingReview(false);
    }
  };

  // ── Inositol landing page: render immediately (no header, no loading shimmer) ──
  // Prices, stock and reviews fill in by themselves once the API responds.
  const isInositolProduct =
    (!!id && INOSITOL_SLUGS.includes(id)) ||
    resolvedProductId === "40609277-236c-4946-963d-ff6fa0bd4871" ||
    ["MYOD", "FMD002", "FMD4"].includes(apiProduct?.sku);

  if (isInositolProduct) {
    return (
      <>
        <MetaPixelPageView />
        <InositolProductPage
          name={transformedProduct?.name || INOSITOL_FALLBACK_NAME}
          images={displayImages}
          bundleProducts={inositolBundleProducts}
          bundleProductsLoading={bundleProductsLoading}
          bundleProductsError={bundleProductsError}
          selectedBundleBottles={selectedInositolBundleBottles}
          averageRating={averageRating}
          totalReviews={totalReviews}
          reviewRating={reviewRating}
          setReviewRating={setReviewRating}
          hasReviewed={hasReviewed}
          isSubmittingReview={isSubmittingReview}
          submitReview={submitReview}
          isAuthenticated={Boolean(token)}
          showAuthModal={showAuthModal}
          setShowAuthModal={setShowAuthModal}
          authModalContent={<AuthModalContent onSuccess={() => setShowAuthModal(false)} />}
          onAddToCart={handleAddInositolBundleToCart}
        />
      </>
    );
  }

  // ── Loading state ─────────────────────────────────────────
  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="w-full px-4 py-8 md:py-12">
          <div className="h-9 bg-muted rounded w-28 mb-6 animate-pulse" />
          <div className="flex gap-2 mb-6 animate-pulse">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-4 bg-muted rounded w-16" />
            ))}
          </div>
          <ShimmerProductDetail />
        </div>
        <Footer />
      </div>
    );
  }

  // ── Not found ─────────────────────────────────────────────
  if (!transformedProduct) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="w-full px-4 py-20 text-center">
          <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
          <p className="text-muted-foreground mb-8">The product you're looking for doesn't exist.</p>
          <Button onClick={() => navigate("/")}>Return to Home</Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="w-full px-4 py-8 md:py-12">
        <Button variant="ghost" className="mb-6" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        {/* Breadcrumb */}
        <div className="text-sm text-muted-foreground mb-6 flex flex-wrap gap-1">
          <span className="hover:text-primary cursor-pointer" onClick={() => navigate("/")}>Home</span>
          <span>/</span>
          <span className="hover:text-primary cursor-pointer" onClick={() => navigate("/shop")}>Shop</span>
          <span>/</span>
          <span className="hover:text-primary cursor-pointer">{transformedProduct.category}</span>
          <span>/</span>
          <span className="text-foreground line-clamp-1">{transformedProduct.name}</span>
        </div>

        {/* ── Main product layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          {/* Images */}
          <div className="space-y-4 order-1 xl:max-w-[520px] xl:mx-auto xl:w-full">
            <div className="relative aspect-[1122/1402] rounded-2xl overflow-hidden bg-secondary/30 border border-border">
              {displayImages.length > 0 && displayImages[selectedImage] ? (
                <img
                  src={displayImages[selectedImage]}
                  alt={transformedProduct.name}
                  className="w-full h-full object-contain"
                  onError={(e) => { e.currentTarget.src = "/fallback-image.jpg"; }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-secondary">
                  <span className="text-muted-foreground">No image available</span>
                </div>
              )}
              {!transformedProduct.inStock && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <Badge variant="destructive" className="text-lg px-4 py-2">Out of Stock</Badge>
                </div>
              )}
            </div>
            {displayImages.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {displayImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-[1122/1402] rounded-lg overflow-hidden bg-secondary/30 border-2 transition-all hover:opacity-100 ${
                      selectedImage === index ? "border-primary opacity-100" : "border-border opacity-60"
                    }`}
                  >
                    <img src={image} alt={`Product view ${index + 1}`}
                      className="w-full h-full object-contain"
                      onError={(e) => { e.currentTarget.src = "/fallback-image.jpg"; }} />
                  </button>
                ))}
              </div>
            )}
            {renderProductPrice("lg:hidden")}
            {renderPurchaseActions("lg:hidden")}
          </div>

          {/* Info */}
          <div className="order-2">
            <div className="flex items-start justify-between mb-3">
              <Badge className="bg-primary/10 text-primary hover:bg-primary/20">
                {transformedProduct.category}
              </Badge>
              {transformedProduct.inStock ? (
                <Badge variant="outline" className="border-green-500 text-green-600">
                  <Check className="w-3 h-3 mr-1" />In Stock
                </Badge>
              ) : (
                <Badge variant="outline" className="border-red-500 text-red-600 bg-red-50">
                  <XCircle className="w-3 h-3 mr-1" />Out of Stock
                </Badge>
              )}
            </div>

            <h1 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-2">
              {transformedProduct.name}
            </h1>

            {/* Stars */}
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => {
                  const fillPercent = Math.max(0, Math.min(100, (averageRating - i) * 100));
                  return (
                    <div key={i} className="relative w-5 h-5">
                      <Star className="w-5 h-5 text-gray-300" />
                      <div className="absolute inset-0 overflow-hidden" style={{ width: `${fillPercent}%` }}>
                        <Star className="w-5 h-5 fill-primary text-primary" />
                      </div>
                    </div>
                  );
                })}
              </div>
              <span className="text-xs text-muted-foreground">
                {averageRating.toFixed(1)} ({totalReviews} {totalReviews === 1 ? "review" : "reviews"})
              </span>
            </div>

            <p className="text-sm md:text-base text-muted-foreground mb-4 leading-relaxed whitespace-pre-line">
              {transformedProduct.shortDescription}
            </p>

            {/* Price */}
            {renderProductPrice("hidden lg:flex")}

            {/* Certifications */}
            {transformedProduct.certifications?.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-5">
                {transformedProduct.certifications.map((cert: string, index: number) => (
                  <Badge key={index} variant="outline" className="border-primary/30 text-primary text-xs md:text-sm py-1">
                    <Leaf className="w-3 h-3 mr-1" />{cert}
                  </Badge>
                ))}
              </div>
            )}

            {/* Quantity + Add to Cart */}
            {renderPurchaseActions("hidden lg:flex")}

            {/* Review Section */}
            {!hasReviewed && (
              <div className="mt-4 border-t border-border pt-4">
                <h3 className="text-sm font-semibold text-foreground mb-2">Write a review</h3>
                {token ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">Your rating:</span>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((r) => (
                          <button key={r} onClick={() => setReviewRating(r)}
                            aria-label={`Rate ${r} star${r > 1 ? "s" : ""}`} className="p-1">
                            <Star className={`w-6 h-6 ${r <= reviewRating ? "fill-primary text-primary" : "text-gray-300"}`} />
                          </button>
                        ))}
                      </div>
                    </div>
                    <Button size="sm" disabled={isSubmittingReview || reviewRating === 0} onClick={submitReview}>
                      {isSubmittingReview ? "Submitting..." : "Submit Rating"}
                    </Button>
                  </div>
                ) : (
                  <p className="text-xs text-muted-foreground">
                    Please{" "}
                    <button className="text-primary underline" onClick={() => setShowAuthModal(true)}>
                      log in
                    </button>{" "}
                    to write a review.
                  </p>
                )}
              </div>
            )}

            {/* Auth Modal */}
            <Dialog open={showAuthModal} onOpenChange={setShowAuthModal}>
              <DialogContent className="sm:max-w-md bg-card border-border rounded-xl p-0 max-h-[90vh] overflow-y-auto">
                <AuthModalContent onSuccess={() => setShowAuthModal(false)} />
              </DialogContent>
            </Dialog>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-3 pt-6 border-t border-border mt-6">
              <div className="flex flex-col items-center text-center p-3">
                <Truck className="w-6 h-6 text-primary mb-2" />
                <span className="text-xs font-medium">Zone-based Shipping</span>
                <span className="text-xs text-muted-foreground">Calculated at checkout</span>
              </div>
              <div className="flex flex-col items-center text-center p-3">
                <RotateCcw className="w-6 h-6 text-primary mb-2" />
                <span className="text-xs font-medium">Easy Returns</span>
                <span className="text-xs text-muted-foreground">30-day guarantee</span>
              </div>
              <div className="flex flex-col items-center text-center p-3">
                <Shield className="w-6 h-6 text-primary mb-2" />
                <span className="text-xs font-medium">Secure Payment</span>
                <span className="text-xs text-muted-foreground">100% protected</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Related Products ── */}
        <div className="border-t border-border pt-12">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground">
                You Might Also Like
              </h2>
              <p className="text-muted-foreground mt-1">
                More from {CATEGORY_NAME_MAP[apiProduct?.category_id] || "this category"}
              </p>
            </div>
            {!relatedLoading && relatedProducts.length > 0 && (
              <Button variant="outline" onClick={() => navigate(`/products/${
                apiProduct?.category_id === "d31bcff6-34c8-48d9-a6c4-621d3867436d"
                  ? "clearance"
                  : apiProduct?.category_id === "fc0ef0fa-db5d-4a32-b051-c90d0cabf525" ? "supplements"
                  : apiProduct?.category_id === "261b45ec-a4c0-4e44-92b9-9ad4c2ca1515" ? "skin-care"
                  : apiProduct?.category_id === "6ec176fc-cac4-40ee-b1d1-249e396632a8" ? "mens-health"
                  : apiProduct?.category_id === "f9d5401f-a4f8-46f0-a0f0-2f409287d44a" ? "female-care"
                  : apiProduct?.category_id === "fa289cf9-629d-43fd-ad24-16dc5d5dc363" ? "weight-management"
                  : apiProduct?.category_id === "c424a6ed-d2bf-496c-bac9-e1b7ec189233" ? "organic-herbs"
                  : apiProduct?.category_id === "360c510f-8b36-43c0-89bf-81c96a0ea885" ? "pure-honey"
                   : apiProduct?.category_id === "400c5c7c-13dc-4fa8-88ca-96f71f45d2e5" ? "herbal-medicated-oils"
                  : ""
              }`)}>
                View All
              </Button>
            )}
          </div>

          {relatedLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, i) => <ShimmerCard key={i} />)}
            </div>
          ) : relatedProducts.length === 0 ? (
            <p className="text-muted-foreground">No related products found.</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {relatedProducts.map((product) => (
                <div key={product.id} className="animate-fade-in h-full">
                  <ProductCard {...product} imageAspectRatio="portrait" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProductDetail;