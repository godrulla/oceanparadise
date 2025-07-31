'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaArrowLeft } from 'react-icons/fa';

export default function TermsOfServicePage() {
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
              Terms of Service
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
                Please read these Terms of Service (&quot;Terms&quot;, &quot;Terms of Service&quot;) carefully before using the Ocean Paradise website (the &quot;Service&quot;) operated by Ocean Paradise (&quot;us&quot;, &quot;we&quot;, or &quot;our&quot;).
              </p>
              
              <p className="mb-6">
                Your access to and use of the Service is conditioned on your acceptance of and compliance with these Terms. These Terms apply to all visitors, users and others who access or use the Service.
              </p>

              <p className="mb-8">
                By accessing or using the Service you agree to be bound by these Terms. If you disagree with any part of the terms then you may not access the Service.
              </p>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">Accounts</h2>
              <p className="mb-4">
                When you create an account with us, you must provide us information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service.
              </p>
              <p className="mb-4">
                You are responsible for safeguarding the password that you use to access the Service and for any activities or actions under your password, whether your password is with our Service or a third-party service.
              </p>
              <p className="mb-6">
                You agree not to disclose your password to any third party. You must notify us immediately upon becoming aware of any breach of security or unauthorized use of your account.
              </p>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">Intellectual Property</h2>
              <p className="mb-6">
                The Service and its original content, features and functionality are and will remain the exclusive property of Ocean Paradise and its licensors.
              </p>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">Links To Other Web Sites</h2>
              <p className="mb-4">
                Our Service may contain links to third-party web sites or services that are not owned or controlled by Ocean Paradise.
              </p>
              <p className="mb-4">
                Ocean Paradise has no control over, and assumes no responsibility for, the content, privacy policies, or practices of any third party web sites or services. You further acknowledge and agree that Ocean Paradise shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with use of or reliance on any such content, goods or services available on or through any such web sites or services.
              </p>
              <p className="mb-6">
                We strongly advise you to read the terms and conditions and privacy policies of any third-party web sites or services that you visit.
              </p>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">Termination</h2>
              <p className="mb-4">
                We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
              </p>
              <p className="mb-6">
                Upon termination, your right to use the Service will immediately cease. If you wish to terminate your account, you may simply discontinue using the Service.
              </p>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">Governing Law</h2>
              <p className="mb-4">
                These Terms shall be governed and construed in accordance with the laws of Dominican Republic, without regard to its conflict of law provisions.
              </p>
              <p className="mb-6">
                Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights. If any provision of these Terms is held to be invalid or unenforceable by a court, the remaining provisions of these Terms will remain in effect. These Terms constitute the entire agreement between us regarding our Service, and supersede and replace any prior agreements we might have between us regarding the Service.
              </p>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">Changes</h2>
              <p className="mb-4">
                We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material we will try to provide at least 30 days notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.
              </p>
              <p className="mb-6">
                By continuing to access or use our Service after those revisions become effective, you agree to be bound by the revised terms. If you do not agree to the new terms, please stop using the Service.
              </p>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">Contact Us</h2>
              <p className="mb-4">
                If you have any questions about these Terms, please contact us at:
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