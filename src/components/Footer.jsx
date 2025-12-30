
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-teal-900 text-white py-12 px-8 border-t border-teal-800">
            <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
                <div>
                    <h4 className="text-2xl font-serif font-bold mb-4">Glazzarto</h4>
                    <p className="text-sm text-teal-200/60">India's premier glass marketplace. Connecting architects, designers, and homeowners.</p>
                </div>
                <div>
                <h5 className="font-bold mb-4 text-emerald-300">Quick Links</h5>
                    <ul className="space-y-2 text-sm text-teal-100/70">
                        <li>
                            <Link to="/support" className="hover:text-white cursor-pointer transition-colors">Support</Link>
                        </li>
                        <li>
                            <Link to="/categories" className="hover:text-white cursor-pointer transition-colors">Categories</Link>
                        </li>
                        <li>
                            <Link to="/return-policy" className="hover:text-white cursor-pointer transition-colors">Return Policy</Link>
                        </li>
                    </ul>
                </div>
                <div>
                    <h5 className="font-bold mb-4 text-emerald-300">Contact</h5>
                    <ul className="space-y-2 text-sm text-teal-100/70">
                        <li>+91 98765 43210</li>
                        <li>hello@glazzarto.com</li>
                        <li>Mumbai, Maharashtra</li>
                    </ul>
                </div>
            </div>
            <div className="mt-12 text-center text-xs text-teal-100/30">
                © 2025 Glazzarto. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;