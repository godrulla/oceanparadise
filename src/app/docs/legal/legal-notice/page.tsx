'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaArrowLeft } from 'react-icons/fa';

export default function LegalNoticePage() {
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
              Legal Notice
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
              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">Copyright Notice</h2>
              <p className="mb-6">
                Copyright © 2025 Ocean Paradise. All rights reserved.
              </p>
              <p className="mb-6">
                All content and materials available on this website (the &quot;Site&quot;), including but not limited to text, graphics, website name, code, images, and logos are the intellectual property of Ocean Paradise, and are protected by applicable copyright and trademark law. Any inappropriate use, including but not limited to the reproduction, distribution, display or transmission of any content on this site is strictly prohibited, unless specifically authorized by Ocean Paradise.
              </p>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">Trademarks</h2>
              <p className="mb-6">
                Ocean Paradise and its logo are trademarks of Ocean Paradise. Other product and company names mentioned on the Site may be trademarks of their respective owners.
              </p>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">Use of Website</h2>
              <p className="mb-4">
                This Site is provided &quot;as is&quot; and &quot;as available&quot; without any representations or warranties, express or implied. Ocean Paradise makes no representations or warranties in relation to this website or the information and materials provided on this website.
              </p>
              <p className="mb-4">
                Without prejudice to the generality of the foregoing paragraph, Ocean Paradise does not warrant that:
              </p>
              <ul className="list-disc pl-6 mb-6 space-y-2">
                <li>this website will be constantly available, or available at all; or</li>
                <li>the information on this website is complete, true, accurate or non-misleading.</li>
              </ul>
              <p className="mb-6">
                Nothing on this website constitutes, or is meant to constitute, advice of any kind. If you require advice in relation to any legal, financial or medical matter you should consult an appropriate professional.
              </p>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">Limitations of Liability</h2>
              <p className="mb-4">
                Ocean Paradise will not be liable to you (whether under the law of contact, the law of torts or otherwise) in relation to the contents of, or use of, or otherwise in connection with, this website:
              </p>
              <ul className="list-disc pl-6 mb-6 space-y-2">
                <li>to the extent that the website is provided free-of-charge, for any direct loss;</li>
                <li>for any indirect, special or consequential loss; or</li>
                <li>for any business losses, loss of revenue, income, profits or anticipated savings, loss of contracts or business relationships, loss of reputation or goodwill, or loss or corruption of information or data.</li>
              </ul>
              <p className="mb-6">
                These limitations of liability apply even if Ocean Paradise has been expressly advised of the potential loss.
              </p>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">Reasonableness</h2>
              <p className="mb-6">
                By using this website, you agree that the exclusions and limitations of liability set out in this website disclaimer are reasonable. If you do not think they are reasonable, you must not use this website.
              </p>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">Other Parties</h2>
              <p className="mb-4">
                You accept that, as a limited liability entity, Ocean Paradise has an interest in limiting the personal liability of its officers and employees. You agree that you will not bring any claim personally against Ocean Paradise&apos;s officers or employees in respect of any losses you suffer in connection with the website.
              </p>
              <p className="mb-6">
                Without prejudice to the foregoing paragraph, you agree that the limitations of warranties and liability set out in this website disclaimer will protect Ocean Paradise&apos;s officers, employees, agents, subsidiaries, successors, assigns and sub-contractors as well as Ocean Paradise.
              </p>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">Severability</h2>
              <p className="mb-6">
                If any provision of this website disclaimer is, or is found to be, unenforceable under applicable law, that will not affect the enforceability of the other provisions of this website disclaimer.
              </p>

              <h2 className="text-2xl font-serif font-bold text-ocean-800 mt-12 mb-6">Contact Information</h2>
              <p className="mb-4">
                For any questions regarding this Legal Notice, please contact us:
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