import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import { DashboardLayout } from './components/DashboardLayout';
import DashboardHome from './components/DashboardHome';
import ProductsTable from './components/ProductsTable';
import AddProductWizard from './components/AddProductWizard';
import OrdersPage from './components/OrdersPage';
import ProfilePage from './components/ProfilePage';
import VendorReviews from './components/VendorReviews';
import VendorRewards from './components/VendorRewards';
import ProductDetailPage from './components/ProductDetailPage';
import PublicProductsPage from './components/PublicProductsPage';
import CategoriesPage from './components/CategoriesPage';
import VendorsListPage from './components/VendorsListPage';
import ContactPage from './components/ContactPage';
import SupportPage from './components/SupportPage';         
import ReturnPolicyPage from './components/ReturnPolicyPage'; 


import Footer from './components/Footer';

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
      
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        
        <div style={{ flex: 1 }}>
          <Routes>
            {/* PUBLIC PAGES */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/shop" element={<PublicProductsPage />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/vendors-list" element={<VendorsListPage />} />
            <Route path="/contact" element={<ContactPage />} />
            
            {/* FOOTER LINKS */}
            <Route path="/support" element={<SupportPage />} />
            <Route path="/return-policy" element={<ReturnPolicyPage />} />
            
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/product/:id" element={<ProductDetailPage />} />

            {/* DASHBOARD */}
            <Route path="/dashboard" element={<DashboardLayout />}>
               <Route index element={<DashboardHome />} /> 
               <Route path="products" element={<ProductsTable />} />
               <Route path="add-product" element={<AddProductWizard />} />
               <Route path="orders" element={<OrdersPage />} />
               <Route path="profile" element={<ProfilePage />} />
               <Route path="reviews" element={<VendorReviews />} />
               <Route path="rewards" element={<VendorRewards />} />
            </Route>
          </Routes>
        </div>

        
        <Footer />
        
      </div>
    </Router>
  );
}

export default App;