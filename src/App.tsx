// // import { Toaster } from "@/components/ui/toaster";
// // import { Toaster as Sonner } from "@/components/ui/sonner";
// // import { TooltipProvider } from "@/components/ui/tooltip";
// // import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// // import { BrowserRouter, Routes, Route } from "react-router-dom";
// // import { CartProvider } from "@/context/CartContext";
// // import { MaterialUIProvider } from "@/components/MaterialUIProvider";
// // import { ToastProvider } from "@/hooks/useMaterialToast";
// // import { ConfirmProvider } from "@/hooks/useMaterialConfirm";
// // import ScrollToTop from "./components/ScrollToTop";
// // import FloatingWhatsApp from "./components/FloatingWhatsApp";
// // import Index from "./pages/Index";
// // import Contact from "./pages/Contact";
// // import FeaturedBlogs from "./pages/FeaturedBlogs";
// // import BlogDetail from "./pages/BlogDetail";
// // import FAQs from "./pages/FAQs";
// // import NotFound from "./pages/NotFound";
// // import ProductDetail from "./pages/productid";
// // import CheckoutPage from "./pages/checkoutPage";
// // import CartPage from "./pages/cartPage";
// // import RegisterForm from "./pages/signup";
// // import Login from "./pages/Login";
// // import AdminPanel from "./pages/admin";
// // import { AdminAuthProvider } from "./context/AdminAuthContext";
// // import { UserAuthProvider } from "./context/UserAuthContext";
// // import AllProducts from "./pages/AllProducts";
// // import CategoriesPage from "./pages/CategoriesPage";
// // import CategoryProducts from "./pages/CategoryProducts";
// // import ForgotPassword from "./pages/ForgotPassword";
// // import ResetPassword from "./pages/ResetPassword";
// // import UserProfile from "./pages/UserProfile";
// // import PaymentSuccessPage from "./pages/PaymentSuccessPage";
// // import PaymentFailedPage from "./pages/PaymentFailedPage";
// // import { Analytics } from "@vercel/analytics/react";
// // const queryClient = new QueryClient();

// // const App = () => (
// //   <QueryClientProvider client={queryClient}>
// //     <MaterialUIProvider>
// //       <ToastProvider>
// //         <ConfirmProvider>
// //           <TooltipProvider>
// //             <Toaster />
// //             <Sonner />
// //             <BrowserRouter>
// //               <UserAuthProvider>
// //                 <CartProvider>
// //                   <ScrollToTop />
// //                   <FloatingWhatsApp />
// //                   <Routes>
// //                     <Route path="/" element={<Index />} />
// //                     <Route path="/contact" element={<Contact />} />
// //                     <Route path="/blogs" element={<FeaturedBlogs />} />
// //                     <Route path="/blog/:id" element={<BlogDetail />} />
// //                     <Route path="/faqs" element={<FAQs />} />
// //                     <Route path="/shop" element={<AllProducts />} />
// //                     <Route path="/products" element={<CategoriesPage />} />
// //                     <Route path="/products/:slug" element={<CategoryProducts />} />
// //                     <Route path="/forgot-password" element={<ForgotPassword />} />
// //                     <Route path="/reset-password/:token" element={<ResetPassword />} />
// //                     <Route path="/product/:id" element={<ProductDetail />} />
// //                     <Route path="/cart" element={<CartPage />} />
// //                     <Route path="/checkout" element={<CheckoutPage />} />
// //                     <Route path="/login" element={<Login />} />
// //                     <Route path="/signup" element={<RegisterForm />} />
// //                     <Route path="/profile" element={<UserProfile />} />
// //                     <Route path="/payment-success" element={<PaymentSuccessPage />} />
// //                     <Route path="/payment-failed" element={<PaymentFailedPage />} />
// //                     <Route path="/admin/*" element={
// //                       <AdminAuthProvider>
// //                         <AdminPanel />
// //                       </AdminAuthProvider>
// //                     } />
// //                     {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
// //                     <Route path="*" element={<NotFound />} />
// //                   </Routes>
// //                 </CartProvider>
// //               </UserAuthProvider>
// //             </BrowserRouter>
// //              <Analytics /> 
// //           </TooltipProvider>
// //         </ConfirmProvider>
// //       </ToastProvider>
// //     </MaterialUIProvider>
// //   </QueryClientProvider>
// // );

// // export default App;
// import { Toaster } from "@/components/ui/toaster";
// import { Toaster as Sonner } from "@/components/ui/sonner";
// import { TooltipProvider } from "@/components/ui/tooltip";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
// import { CartProvider } from "@/context/CartContext";
// import { MaterialUIProvider } from "@/components/MaterialUIProvider";
// import { ToastProvider } from "@/hooks/useMaterialToast";
// import { ConfirmProvider } from "@/hooks/useMaterialConfirm";
// import ScrollToTop from "./components/ScrollToTop";
// import FloatingWhatsApp from "./components/FloatingWhatsApp";
// import Index from "./pages/Index";
// import Contact from "./pages/Contact";
// import FeaturedBlogs from "./pages/FeaturedBlogs";
// import BlogDetail from "./pages/BlogDetail";
// import FAQs from "./pages/FAQs";
// import NotFound from "./pages/NotFound";
// import ProductDetail from "./pages/productid";
// import CheckoutPage from "./pages/checkoutPage";
// import CartPage from "./pages/cartPage";
// import RegisterForm from "./pages/signup";
// import Login from "./pages/Login";
// import AdminPanel from "./pages/admin";
// import { AdminAuthProvider } from "./context/AdminAuthContext";
// import { UserAuthProvider } from "./context/UserAuthContext";
// import AllProducts from "./pages/AllProducts";
// import CategoriesPage from "./pages/CategoriesPage";
// import CategoryProducts from "./pages/CategoryProducts";
// import ForgotPassword from "./pages/ForgotPassword";
// import ResetPassword from "./pages/ResetPassword";
// import UserProfile from "./pages/UserProfile";
// import PaymentSuccessPage from "./pages/PaymentSuccessPage";
// import PaymentFailedPage from "./pages/PaymentFailedPage";
// import { Analytics } from "@vercel/analytics/react";
// import { useEffect } from "react";
// import MacaBoostListPage from "./pages/Macapage";
// import Shilagit from "./pages/shilagit";
// import PrivacyPolicy from "./pages/PrivacyPolicy";
// import ReturnPolicy from "./pages/ReturnPolicy";

// // ---- TikTok page view hook ----
// function TikTokPageView() {
//   const location = useLocation();

//   useEffect(() => {
//     if (typeof window !== "undefined" && (window as any).ttq) {
//       (window as any).ttq.page();
//     }
//   }, [location.pathname]);

//   return null;
// }

// const queryClient = new QueryClient();

// const App = () => (
//   <QueryClientProvider client={queryClient}>
//     <MaterialUIProvider>
//       <ToastProvider>
//         <ConfirmProvider>
//           <TooltipProvider>
//             <Toaster />
//             <Sonner />
//             <BrowserRouter>
//               <UserAuthProvider>
//                 <CartProvider>
//                   <TikTokPageView /> {/* ← fires ttq.page() on every route change */}
//                   <ScrollToTop />
//                   <FloatingWhatsApp />
//                   <Routes>
//                     <Route path="/" element={<Index />} />
//                     <Route path="/contact" element={<Contact />} />
//                     <Route path="/blogs" element={<FeaturedBlogs />} />
//                     <Route path="/blog/:slug" element={<BlogDetail />} />
//                     <Route path="/faqs" element={<FAQs />} />
//                     <Route path="/privacy-policy" element={<PrivacyPolicy />} />
//                     <Route path="/return-policy" element={<ReturnPolicy />} />
//                     <Route path="/shop" element={<AllProducts />} />
//                     <Route path="/products" element={<CategoriesPage />} />
//                     <Route path="/products/:slug" element={<CategoryProducts />} />
//                     <Route path="/forgot-password" element={<ForgotPassword />} />
//                     <Route path="/reset-password" element={<ResetPassword />} />
//                     <Route path="/product/:id" element={<ProductDetail />} />
//                     <Route path="/cart" element={<CartPage />} />
//                     <Route path="/checkout" element={<CheckoutPage />} />
//                     <Route path="/login" element={<Login />} />
//                     <Route path="/signup" element={<RegisterForm />} />
//                     <Route path="/profile" element={<UserProfile />} />
//                     <Route path="/payment-success" element={<PaymentSuccessPage />} />
//                     <Route path="/maca-boost" element={<MacaBoostListPage />} />
//                     <Route path="/shilagit" element={<Shilagit />} />
//                     <Route path="/payment-failed" element={<PaymentFailedPage />} />
//                     <Route path="/admin/*" element={
//                       <AdminAuthProvider>
//                         <AdminPanel />
//                       </AdminAuthProvider>
//                     } />
//                     <Route path="*" element={<NotFound />} />
//                   </Routes>
//                 </CartProvider>
//               </UserAuthProvider>
//             </BrowserRouter>
//             <Analytics />
//           </TooltipProvider>
//         </ConfirmProvider>
//       </ToastProvider>
//     </MaterialUIProvider>
//   </QueryClientProvider>
// );

// export default App;
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { CartProvider } from "@/context/CartContext";
import { MaterialUIProvider } from "@/components/MaterialUIProvider";
import { ToastProvider } from "@/hooks/useMaterialToast";
import { ConfirmProvider } from "@/hooks/useMaterialConfirm";
import ScrollToTop from "./components/ScrollToTop";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import { AdminAuthProvider } from "./context/AdminAuthContext";
import { UserAuthProvider } from "./context/UserAuthContext";
import { Analytics } from "@vercel/analytics/react";
import { lazy, Suspense, useEffect } from "react";

// ---- Loaded straight away: the pages most visitors land on (home + product pages from ads) ----
import Index from "./pages/Index";
import ProductDetail from "./pages/productid";

// ---- Loaded only when someone opens them ----
const Contact = lazy(() => import("./pages/Contact"));
const FeaturedBlogs = lazy(() => import("./pages/FeaturedBlogs"));
const BlogDetail = lazy(() => import("./pages/BlogDetail"));
const FAQs = lazy(() => import("./pages/FAQs"));
const NotFound = lazy(() => import("./pages/NotFound"));
const CheckoutPage = lazy(() => import("./pages/checkoutPage"));
const CartPage = lazy(() => import("./pages/cartPage"));
const RegisterForm = lazy(() => import("./pages/signup"));
const Login = lazy(() => import("./pages/Login"));
const AdminPanel = lazy(() => import("./pages/admin"));
const AllProducts = lazy(() => import("./pages/AllProducts"));
const CategoriesPage = lazy(() => import("./pages/CategoriesPage"));
const CategoryProducts = lazy(() => import("./pages/CategoryProducts"));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const UserProfile = lazy(() => import("./pages/UserProfile"));
const PaymentSuccessPage = lazy(() => import("./pages/PaymentSuccessPage"));
const PaymentFailedPage = lazy(() => import("./pages/PaymentFailedPage"));
const MacaBoostListPage = lazy(() => import("./pages/Macapage"));
const Shilagit = lazy(() => import("./pages/shilagit"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const ReturnPolicy = lazy(() => import("./pages/ReturnPolicy"));

// ---- TikTok page view hook (the only place ttq.page() is called) ----
function TikTokPageView() {
  const location = useLocation();

  useEffect(() => {
    if (typeof window !== "undefined" && (window as any).ttq) {
      (window as any).ttq.page();
    }
  }, [location.pathname]);

  return null;
}

// Blank space while a lazy page loads (keeps the footer from jumping up)
const PageFallback = () => <div style={{ minHeight: "100vh" }} />;

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <MaterialUIProvider>
      <ToastProvider>
        <ConfirmProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <UserAuthProvider>
                <CartProvider>
                  <TikTokPageView />
                  <ScrollToTop />
                  <FloatingWhatsApp />
                  <Suspense fallback={<PageFallback />}>
                    <Routes>
                      <Route path="/" element={<Index />} />
                      <Route path="/contact" element={<Contact />} />
                      <Route path="/blogs" element={<FeaturedBlogs />} />
                      <Route path="/blog/:slug" element={<BlogDetail />} />
                      <Route path="/faqs" element={<FAQs />} />
                      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                      <Route path="/return-policy" element={<ReturnPolicy />} />
                      <Route path="/shop" element={<AllProducts />} />
                      <Route path="/products" element={<CategoriesPage />} />
                      <Route path="/products/:slug" element={<CategoryProducts />} />
                      <Route path="/forgot-password" element={<ForgotPassword />} />
                      <Route path="/reset-password" element={<ResetPassword />} />
                      <Route path="/product/:id" element={<ProductDetail />} />
                      <Route path="/cart" element={<CartPage />} />
                      <Route path="/checkout" element={<CheckoutPage />} />
                      <Route path="/login" element={<Login />} />
                      <Route path="/signup" element={<RegisterForm />} />
                      <Route path="/profile" element={<UserProfile />} />
                      <Route path="/payment-success" element={<PaymentSuccessPage />} />
                      <Route path="/maca-boost" element={<MacaBoostListPage />} />
                      <Route path="/shilagit" element={<Shilagit />} />
                      <Route path="/payment-failed" element={<PaymentFailedPage />} />
                      <Route
                        path="/admin/*"
                        element={
                          <AdminAuthProvider>
                            <AdminPanel />
                          </AdminAuthProvider>
                        }
                      />
                      <Route path="*" element={<NotFound />} />
                    </Routes>
                  </Suspense>
                </CartProvider>
              </UserAuthProvider>
            </BrowserRouter>
            <Analytics />
          </TooltipProvider>
        </ConfirmProvider>
      </ToastProvider>
    </MaterialUIProvider>
  </QueryClientProvider>
);

export default App;