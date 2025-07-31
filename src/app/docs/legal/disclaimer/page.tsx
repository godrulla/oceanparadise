'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaArrowLeft } from 'react-icons/fa';

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Spacer for fixed header */}
      <div className="h-16 lg:h-20"></div>
      
      {/* Header */}
      <section className="bg-gradient-to-br from-ocean-900 to-ocean-700 text-white py-16">
        <div className="max-w-4xl mx-auto container-fluid">
          <Link 
            href="/" 
            className="inline-flex items-center text-white/80 hover:text-white transition-colors mb-6"
          >
            <FaArrowLeft className="mr-2" />
            Back to Home
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              Disclaimer
            </h1>
            <p className="text-xl text-ocean-100">
              Last Updated: July 24, 2025
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto container-fluid">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="prose prose-lg max-w-none"
          >
            <div className="text-gray-700 leading-relaxed">
              <p className="text-lg mb-6">
                The information provided by Ocean Paradise (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) on this website (the &quot;Site&quot;) is for general informational purposes only. All information on the Site is provided in good faith, however we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the Site.
              </p>
              
              <div className="bg-amber-50 border-l-4 border-amber-400 p-6 my-8">
                <p className="font-semibold text-amber-800 mb-2">IMPORTANT NOTICE</p>
                <p className="text-amber-700">
                  UNDER NO CIRCUMSTANCE SHALL WE HAVE ANY LIABILITY TO YOU FOR ANY LOSS OR DAMAGE OF ANY KIND INCURRED AS A RESULT OF THE USE OF THE SITE OR RELIANCE ON ANY INFORMATION PROVIDED ON THE SITE. YOUR USE OF THE SITE AND YOUR RELIANCE ON ANY INFORMATION ON THE SITE IS SOLELY AT YOUR OWN RISK.
                </p>
              </div>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">External Links Disclaimer</h2>
              <p className="mb-4">
                The Site may contain (or you may be sent through the Site) links to other websites or content belonging to or originating from third parties or links to websites and features in banners or other advertising. Such external links are not investigated, monitored, or checked for accuracy, adequacy, validity, reliability, availability, or completeness by us.
              </p>
              <p className="mb-6">
                We do not warrant, endorse, guarantee, or assume responsibility for the accuracy or reliability of any information offered by third-party websites linked through the Site or any website or feature linked in any banner or other advertising. We will not be a party to or in any way be responsible for monitoring any transaction between you and third-party providers of products or services.
              </p>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">Professional Disclaimer</h2>
              <p className="mb-4">
                The Site cannot and does not contain real estate advice. The real estate information is provided for general informational and educational purposes only and is not a substitute for professional advice. Accordingly, before taking any actions based upon such information, we encourage you to consult with the appropriate professionals.
              </p>
              <p className="mb-6">
                We do not provide any kind of real estate advice. THE USE OR RELIANCE OF ANY INFORMATION CONTAINED ON THIS SITE IS SOLELY AT YOUR OWN RISK.
              </p>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">Investment Disclaimer</h2>
              <div className="bg-red-50 border-l-4 border-red-400 p-6 my-8">
                <p className="font-semibold text-red-800 mb-2">INVESTMENT RISK WARNING</p>
                <p className="text-red-700 mb-4">
                  All investment opportunities presented on this website involve risk and potential for loss. Past performance does not guarantee future results. Property values may go down as well as up.
                </p>
                <ul className="list-disc pl-6 text-red-700 space-y-1">
                  <li>Real estate investments are subject to market fluctuations</li>
                  <li>Rental income projections are estimates and not guaranteed</li>
                  <li>Construction completion dates are subject to change</li>
                  <li>Currency exchange rates may affect international investments</li>
                </ul>
              </div>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">Testimonials Disclaimer</h2>
              <p className="mb-4">
                The Site may contain testimonials by users of our products and/or services. These testimonials reflect the real-life experiences and opinions of such users. However, the experiences are personal to those particular users, and may not necessarily be representative of all users of our products and/or services.
              </p>
              <p className="mb-4">
                We do not claim, and you should not assume, that all users will have the same experiences. YOUR INDIVIDUAL RESULTS MAY VARY.
              </p>
              <p className="mb-4">
                The testimonials on the Site are submitted in various forms such as text, audio and/or video, and are reviewed by us before being posted. They appear on the Site verbatim as given by the users, except for the correction of grammar or typing errors. Some testimonials may have been shortened for the sake of brevity where the full testimonial contained extraneous information of no relevance to the general public.
              </p>
              <p className="mb-6">
                The views and opinions contained in the testimonials belong solely to the individual user and do not reflect our views and opinions.
              </p>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">Construction and Development Disclaimer</h2>
              <p className="mb-4">
                Ocean Paradise is a pre-construction development project. All renderings, plans, specifications, and amenities are subject to change without notice. Actual construction may vary from promotional materials.
              </p>
              <p className="mb-6">
                Completion dates are estimates and may be subject to delays due to weather, permitting, construction challenges, or other unforeseen circumstances.
              </p>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">Contact Information</h2>
              <p className="mb-4">
                If you have any questions about this Disclaimer, please contact us:
              </p>
              <div className="bg-ocean-50 p-6 rounded-lg">
                <p className="font-semibold text-ocean-800">Ocean Paradise</p>
                <p className="text-ocean-700">Email: info@oceanparadiserd.com</p>
                <p className="text-ocean-700">Phone: +1 (829) 552-0123</p>
                <p className="text-ocean-700">Address: Uvero Alto, Punta Cana, Dominican Republic</p>
              </div>

              <div className="bg-gray-100 p-6 rounded-lg mt-8">
                <p className="text-sm text-gray-600 font-medium">
                  <strong>Legal Disclaimer:</strong> This disclaimer is provided as a template for informational purposes. It is recommended to consult with a legal professional to ensure compliance with all applicable laws and regulations specific to your business and jurisdiction.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}