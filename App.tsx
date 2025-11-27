import React, { Suspense } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ShopProvider } from './context/ShopContext';
import { DataProvider } from './context/DataContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AIChat } from './components/AIChat';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { Home } from './pages/Home';
import { Loader2 } from 'lucide-react';
import { AdminLogin } from './pages/Admin/AdminLogin';
import { AdminLayout } from './pages/Admin/AdminLayout';
import { ProductManager } from './pages/Admin/ProductManager';
import { BlogManager } from './pages/Admin/BlogManager';

// Lazy load pages to reduce initial bundle size
const About = React.lazy(() => import('./pages/About').then(module => ({ default: module.About })));
const ProductDetails = React.lazy(() => import('./pages/ProductDetails').then(module => ({ default: module.ProductDetails })));
const Cart = React.lazy(() => import('./pages/Cart').then(module => ({ default: module.Cart })));
const Checkout = React.lazy(() => import('./pages/Checkout').then(module => ({ default: module.Checkout })));
const Blog = React.lazy(() => import('./pages/Blog').then(module => ({ default: module.Blog })));
const BlogPost = React.lazy(() => import('./pages/BlogPost').then(module => ({ default: module.BlogPost })));
const OrderHistory = React.lazy(() => import('./pages/OrderHistory').then(module => ({ default: module.OrderHistory })));

// Scroll to top wrapper for route changes and hash navigation
const ScrollRestoration = () => {
    const { pathname, hash } = useLocation();

    React.useEffect(() => {
        if (hash) {
            setTimeout(() => {
                const id = hash.replace('#', '');
                const element = document.getElementById(id);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);
        } else {
            window.scrollTo(0, 0);
        }
    }, [pathname, hash]);
    return null;
}

// Loading Fallback Component
const PageLoader = () => (
  <div className="min-h-screen bg-brand-dark-900 flex items-center justify-center">
    <div className="flex flex-col items-center gap-4">
      <Loader2 className="h-10 w-10 text-brand-500 animate-spin" />
      <p className="text-brand-400 text-sm font-medium animate-pulse">Đang tải...</p>
    </div>
  </div>
);

const App: React.FC = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <>
      <ScrollRestoration />
      <div className="flex flex-col min-h-screen font-sans bg-brand-dark-900 text-gray-100">
        {!isAdminRoute && <Navbar />}
        
        <main className="flex-grow">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:id" element={<BlogPost />} />
              <Route path="/orders" element={<OrderHistory />} />
              <Route path="/about" element={<About />} />

              {/* Admin Routes */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<ProductManager />} /> {/* Default to products */}
                <Route path="products" element={<ProductManager />} />
                <Route path="blogs" element={<BlogManager />} />
              </Route>
            </Routes>
          </Suspense>
        </main>

        {!isAdminRoute && <Footer />}
        {!isAdminRoute && <AIChat />}
        {!isAdminRoute && <ScrollToTopButton />}
      </div>
    </>
  );
};

const AppWrapper: React.FC = () => (
    <DataProvider>
        <ShopProvider>
            <Router>
                <App />
            </Router>
        </ShopProvider>
    </DataProvider>
);

export default AppWrapper;