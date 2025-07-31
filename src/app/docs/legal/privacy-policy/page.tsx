'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaArrowLeft } from 'react-icons/fa';

export default function PrivacyPolicyPage() {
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
              Privacy Policy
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
                Ocean Paradise (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, including any other media form, media channel, mobile website, or mobile application related or connected thereto (collectively, the &quot;Site&quot;).
              </p>
              
              <p className="mb-8">
                Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the site.
              </p>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">1. Information We Collect</h2>
              <p className="mb-4">
                We may collect information about you in a variety of ways. The information we may collect on the Site includes:
              </p>

              <h3 className="text-xl font-serif font-semibold text-ocean-700 mt-8 mb-4">Personal Data</h3>
              <p className="mb-6">
                Personally identifiable information, such as your name, shipping address, email address, and telephone number, and demographic information, such as your age, gender, hometown, and interests, that you voluntarily give to us when you register with the Site or when you choose to participate in various activities related to the Site, such as online chat and message boards.
              </p>

              <h3 className="text-xl font-serif font-semibold text-ocean-700 mt-8 mb-4">Derivative Data</h3>
              <p className="mb-6">
                Information our servers automatically collect when you access the Site, such as your IP address, your browser type, your operating system, your access times, and the pages you have viewed directly before and after accessing the Site.
              </p>

              <h3 className="text-xl font-serif font-semibold text-ocean-700 mt-8 mb-4">Financial Data</h3>
              <p className="mb-6">
                Financial information, such as data related to your payment method (e.g., valid credit card number, card brand, expiration date) that we may collect when you purchase, order, return, exchange, or request information about our services from the Site.
              </p>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">2. How We Use Your Information</h2>
              <p className="mb-4">
                Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the Site to:
              </p>
              <ul className="list-disc pl-6 mb-6 space-y-2">
                <li>Create and manage your account</li>
                <li>Process your transactions and send information about your transactions</li>
                <li>Email you regarding your account or order</li>
                <li>Fulfill and manage purchases, orders, payments, and other transactions related to the Site</li>
                <li>Generate a personal profile about you to make your visit to the Site more personalized</li>
                <li>Increase the efficiency and operation of the Site</li>
                <li>Monitor and analyze usage and trends to improve your experience with the Site</li>
                <li>Notify you of updates to the Site</li>
                <li>Offer new products, services, mobile applications, and/or recommendations to you</li>
                <li>Perform other business activities as needed</li>
              </ul>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">3. Disclosure of Your Information</h2>
              <p className="mb-4">
                We may share information we have collected about you in certain situations. Your information may be disclosed as follows:
              </p>

              <h3 className="text-xl font-serif font-semibold text-ocean-700 mt-8 mb-4">By Law or to Protect Rights</h3>
              <p className="mb-6">
                If we believe the release of information about you is necessary to respond to legal process, to investigate or remedy potential violations of our policies, or to protect the rights, property, or safety of others, we may share your information as permitted or required by any applicable law, rule, or regulation.
              </p>

              <h3 className="text-xl font-serif font-semibold text-ocean-700 mt-8 mb-4">Third-Party Service Providers</h3>
              <p className="mb-6">
                We may share your information with third parties that perform services for us or on our behalf, including payment processing, data analysis, email delivery, hosting services, customer service, and marketing assistance.
              </p>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">4. Security of Your Information</h2>
              <p className="mb-6">
                We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable, and no method of data transmission can be guaranteed against any interception or other type of misuse.
              </p>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">5. Policy for Children</h2>
              <p className="mb-6">
                We do not knowingly solicit information from or market to children under the age of 13. If you become aware of any data we have collected from children under age 13, please contact us using the contact information provided below.
              </p>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">6. Changes to This Privacy Policy</h2>
              <p className="mb-6">
                We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.
              </p>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">7. Contact Us</h2>
              <p className="mb-4">
                If you have questions or comments about this Privacy Policy, please contact us at:
              </p>
              <div className="bg-ocean-50 p-6 rounded-lg">
                <p className="font-semibold text-ocean-800">Ocean Paradise</p>
                <p className="text-ocean-700">Email: info@oceanparadiserd.com</p>
                <p className="text-ocean-700">Phone: +1 (829) 552-0123</p>
                <p className="text-ocean-700">Address: Uvero Alto, Punta Cana, Dominican Republic</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}