import React from 'react';

const ReturnPolicyPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6">
      <div className="max-w-4xl mx-auto bg-white p-10 md:p-16 rounded-2xl shadow-sm border border-gray-100">
        <h1 className="text-4xl font-serif font-bold text-teal-900 mb-8 border-b border-gray-100 pb-6">
          Return & Refund Policy
        </h1>

        <div className="space-y-8 text-gray-600 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-teal-800 mb-3">1. Damaged or Defective Items</h2>
            <p>
              Glass is a fragile commodity. If your order arrives broken, shattered, or chipped, you must report it within <strong>24 hours of delivery</strong>. 
              Please upload clear photos of the damaged packaging and product to our Support page. We offer a free replacement for all verified transit damages.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-teal-800 mb-3">2. Custom Cut Orders</h2>
            <p>
              Due to the bespoke nature of our business, <strong>custom-cut glass (cut to size) cannot be returned</strong> for a refund unless there is a manufacturing defect or a size discrepancy greater than the industry tolerance (+/- 2mm).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-teal-800 mb-3">3. Standard Products</h2>
            <p>
              For standard, non-customized items (e.g., standard mirrors, hardware, tools), we accept returns within <strong>7 days</strong> of delivery. The item must be unused, in original packaging, and in sellable condition. A 15% restocking fee may apply.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-teal-800 mb-3">4. Refund Process</h2>
            <p>
              Once your return is inspected and approved at our warehouse, refunds are processed to your original payment method within 5-7 business days.
            </p>
          </section>

          <div className="bg-teal-50 border-l-4 border-teal-500 p-4 mt-8">
            <p className="text-teal-900 font-medium">
              Have a return request?
            </p>
            <p className="text-sm text-teal-700 mt-1">
              Visit your Orders Dashboard or contact <a href="/support" className="underline font-bold">Support</a> to initiate a return.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReturnPolicyPage;