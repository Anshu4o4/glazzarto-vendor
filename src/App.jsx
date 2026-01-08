import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

// Public Pages
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import PublicProductsPage from './components/PublicProductsPage';
import CategoriesPage from './components/CategoriesPage';
import ProductDetailPage from './components/ProductDetailPage';
import VendorsListPage from './components/VendorsListPage';
import VendorProfilePage from './components/VendorProfilePage'; // <--- NEW IMPORT ADDED HERE
import ContactPage from './components/ContactPage';
import CartPage from './components/CartPage'; 
import NotFoundPage from './components/NotFoundPage'; 

// Information Pages
import SupportPage from './components/SupportPage';
import ReturnPolicyPage from './components/ReturnPolicyPage';

// Dashboard Components
import DashboardLayout from './components/DashboardLayout';
import DashboardHome from './components/DashboardHome';
import ProductsTable from './components/ProductsTable';
import AddProductWizard from './components/AddProductWizard';
import OrdersPage from './components/OrdersPage';
import ProfilePage from './components/ProfilePage';
import VendorReviews from './components/VendorReviews';
import VendorRewards from './components/VendorRewards';

// Global Footer
import Footer from './components/Footer';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      
      <div className="flex flex-col min-h-screen bg-[#F8FAFC]">
        <div className="flex-grow">
          <Routes>
            {/* --- PUBLIC ROUTES --- */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/shop" element={<PublicProductsPage />} />
            <Route path="/product/:id" element={<ProductDetailPage />} />
            <Route path="/categories" element={<CategoriesPage />} />
            
            <Route path="/vendors-list" element={<VendorsListPage />} />
            <Route path="/vendor/:id" element={<VendorProfilePage />} /> {/* <--- NEW ROUTE ADDED HERE */}
            
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/cart" element={<CartPage />} />
            
            <Route path="/support" element={<SupportPage />} />
            <Route path="/return-policy" element={<ReturnPolicyPage />} />
            
            {/* --- AUTH ROUTES --- */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />

            {/* --- VENDOR DASHBOARD (Protected) --- */}
            <Route path="/dashboard" element={<DashboardLayout />}>
                <Route index element={<DashboardHome />} /> 
                <Route path="products" element={<ProductsTable />} />
                <Route path="add-product" element={<AddProductWizard />} />
                <Route path="orders" element={<OrdersPage />} />
                <Route path="profile" element={<ProfilePage />} />
                <Route path="reviews" element={<VendorReviews />} />
                <Route path="rewards" element={<VendorRewards />} />
            </Route>

            {/* --- 404 CATCH ALL --- */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>

        {/* Global Footer (Visible on all pages except Dashboard) */}
        <ConditionalFooter />
      </div>
    </Router>
  );
}

// Helper to hide footer on dashboard pages
const ConditionalFooter = () => {
  const { pathname } = useLocation();
  
  // Don't show footer on dashboard
  if (pathname.startsWith('/dashboard')) return null;
  
  return <Footer />;
};

export default App;