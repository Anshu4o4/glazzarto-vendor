import React from 'react';
import Footer from './Footer'; 

const SupportPage = () => {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      {/* Hero Section */}
      <div className="bg-teal-900 text-white py-16 px-6 text-center">
        <h1 className="text-4xl font-serif font-bold mb-4">How can we help?</h1>
        <p className="text-teal-200 max-w-2xl mx-auto">
          Our support team is available Mon-Fri, 9am - 6pm to assist with your glass orders.
        </p>
      </div>

      <div className="flex-1 max-w-6xl mx-auto w-full px-6 py-12 grid md:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold text-teal-900 mb-6">Send us a message</h2>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-teal-500 outline-none" placeholder="John Doe" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input type="email" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-teal-500 outline-none" placeholder="john@example.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Issue Type</label>
              <select className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-teal-500 outline-none">
                <option>Order Status</option>
                <option>Broken/Damaged Item</option>
                <option>Vendor Inquiry</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <textarea rows="4" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-teal-500 outline-none" placeholder="Describe your issue..."></textarea>
            </div>
            <button className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 rounded-lg transition-colors">
              Submit Ticket
            </button>
          </form>
        </div>

        {/* FAQs */}
        <div>
          <h2 className="text-2xl font-bold text-teal-900 mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <details className="group bg-white p-4 rounded-lg shadow-sm border border-gray-100 cursor-pointer">
              <summary className="font-semibold text-teal-800 flex justify-between items-center">
                How do I track my glass shipment?
                <span className="text-teal-500">+</span>
              </summary>
              <p className="text-gray-600 mt-3 text-sm leading-relaxed">
                Once your vendor dispatches the glass, you will receive a tracking link via SMS and Email. You can also check the 'Orders' tab in your dashboard.
              </p>
            </details>

            <details className="group bg-white p-4 rounded-lg shadow-sm border border-gray-100 cursor-pointer">
              <summary className="font-semibold text-teal-800 flex justify-between items-center">
                What if the glass arrives broken?
                <span className="text-teal-500">+</span>
              </summary>
              <p className="text-gray-600 mt-3 text-sm leading-relaxed">
                We have a 100% Replacement Guarantee for transit damage. Please take a photo immediately upon delivery and upload it here within 24 hours.
              </p>
            </details>
            
             <details className="group bg-white p-4 rounded-lg shadow-sm border border-gray-100 cursor-pointer">
              <summary className="font-semibold text-teal-800 flex justify-between items-center">
                Can I cancel a custom cut order?
                <span className="text-teal-500">+</span>
              </summary>
              <p className="text-gray-600 mt-3 text-sm leading-relaxed">
                Custom orders can only be cancelled within 2 hours of placement before the cutting process begins.
              </p>
            </details>
          </div>
          
          <div className="mt-8 bg-emerald-50 p-6 rounded-xl border border-emerald-100">
             <h3 className="font-bold text-teal-900">Need urgent help?</h3>
             <p className="text-teal-700 text-sm mt-1">Call our dedicated support line.</p>
             <p className="text-2xl font-bold text-teal-600 mt-2">+91 98765 43210</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportPage;