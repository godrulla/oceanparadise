'use client';

import Link from 'next/link';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Properties', href: '/properties' },
    { name: 'Masterplan', href: '/masterplan' },
    { name: 'Amenities', href: '/amenities' },
    { name: 'Location', href: '/location' },
    { name: 'Investment', href: '/investment' },
    { name: 'Contact', href: '/contact' },
  ];

  const legalDocuments = [
    {
      name: 'Terms of Service',
      href: '/docs/legal/terms-of-service',
      description: 'Terms and conditions for using our services'
    },
    {
      name: 'Privacy Policy',
      href: '/docs/legal/privacy-policy',
      description: 'How we collect, use, and protect your information'
    },
    {
      name: 'Legal Notice',
      href: '/docs/legal/legal-notice',
      description: 'Copyright, trademarks, and legal information'
    },
    {
      name: 'Disclaimer',
      href: '/docs/legal/disclaimer',
      description: 'Legal disclaimers and limitations of liability'
    }
  ];

  return (
    <footer className="bg-ocean-950 dark:bg-midnight-50 text-white dark:text-dark-ocean-800 py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 border-b border-ocean-800 dark:border-midnight-300 pb-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold font-display mb-4 text-silver-400 dark:text-dark-ocean-600">
              Ocean Paradise
            </h3>
            <p className="text-ocean-200 dark:text-dark-ocean-500 leading-relaxed">
              Luxury beachfront living in the heart of Punta Cana, Dominican Republic.
              Experience unparalleled comfort and exclusive amenities.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-white dark:text-dark-ocean-700">Quick Links</h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-ocean-200 dark:text-dark-ocean-500 hover:text-silver-400 dark:hover:text-dark-ocean-700 transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-white dark:text-dark-ocean-700">Contact Us</h3>
            <p className="text-ocean-200 dark:text-dark-ocean-500 mb-2">Email: sales@oceanparadiserd.com</p>
            <p className="text-ocean-200 dark:text-dark-ocean-500 mb-2">DR: +1 (809) 860-0000</p>
            <p className="text-ocean-200 dark:text-dark-ocean-500 mb-2">US: +1 (786) 786-5352</p>
            <p className="text-ocean-200 dark:text-dark-ocean-500">Uvero Alto, Punta Cana, DR</p>
            <div className="flex space-x-4 mt-6">
              <a 
                href="https://www.facebook.com/oceanparadiserd" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-ocean-200 hover:text-silver-400 transition-colors duration-300"
                aria-label="Follow us on Facebook"
              >
                <FaFacebookF className="h-6 w-6" />
              </a>
              <a 
                href="https://twitter.com/oceanparadiserd" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-ocean-200 hover:text-silver-400 transition-colors duration-300"
                aria-label="Follow us on Twitter"
              >
                <FaTwitter className="h-6 w-6" />
              </a>
              <a 
                href="https://www.instagram.com/oceanparadiserd/" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-ocean-200 hover:text-silver-400 transition-colors duration-300"
                aria-label="Follow us on Instagram"
              >
                <FaInstagram className="h-6 w-6" />
              </a>
              <a 
                href="https://www.linkedin.com/company/oceanparadiserd" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-ocean-200 hover:text-silver-400 transition-colors duration-300"
                aria-label="Follow us on LinkedIn"
              >
                <FaLinkedinIn className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-white dark:text-dark-ocean-700">Legal</h3>
            <ul className="space-y-2">
              {legalDocuments.map((doc, index) => (
                <li key={index}>
                  <Link
                    href={doc.href}
                    className="text-ocean-200 dark:text-dark-ocean-500 hover:text-silver-400 dark:hover:text-dark-ocean-700 transition-colors duration-300"
                  >
                    {doc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-ocean-400 dark:text-dark-ocean-400 text-sm">
          &copy; {currentYear} Ocean Paradise. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
