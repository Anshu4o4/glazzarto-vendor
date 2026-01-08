import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-[#317B78] text-white py-16 px-8 font-sans">
            <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-12">
                <div>
                    <h4 className="text-3xl font-serif font-bold mb-6">Glazzarto</h4>
                    <p className="text-sm text-[#D8D5D5] leading-relaxed">
                        India's premier glass marketplace. Connecting architects, designers, and homeowners with verified glass vendors across the nation.
                    </p>
                </div>
                <div>
                    <h5 className="font-bold mb-6 text-lg">Quick Links</h5>
                    <ul className="space-y-3 text-sm text-[#D8D5D5]">
                        <li><Link to="/products" className="hover:text-white transition">Products</Link></li>
                        <li><Link to="/categories" className="hover:text-white transition">Categories</Link></li>
                        <li><Link to="/contact" className="hover:text-white transition">Contact</Link></li>
                    </ul>
                </div>
                <div>
                    <h5 className="font-bold mb-6 text-lg">Support</h5>
                    <ul className="space-y-3 text-sm text-[#D8D5D5]">
                        <li><Link to="/help" className="hover:text-white transition">Help Center</Link></li>
                        <li><Link to="/faqs" className="hover:text-white transition">FAQs</Link></li>
                        <li><Link to="/return-policy" className="hover:text-white transition">Return Policy</Link></li>
                    </ul>
                </div>
                <div>
                    <h5 className="font-bold mb-6 text-lg">Contact</h5>
                    <ul className="space-y-3 text-sm text-[#D8D5D5]">
                        <li>+91 98765 43210</li>
                        <li>hello@glazzarto.com</li>
                        <li>Mumbai, Maharashtra, India</li>
                    </ul>
                </div>
            </div>
            <div className="pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center text-xs text-[#D8D5D5]">
                <p>© 2025 Glazzarto. All rights reserved.</p>
                <div className="flex space-x-6 mt-4 md:mt-0">
                    <Link to="/privacy" className="hover:text-white transition">Privacy Policy</Link>
                    <Link to="/terms" className="hover:text-white transition">Terms & Conditions</Link>
                </div>
            </div>
        </footer>
    );
};

export default Footer;