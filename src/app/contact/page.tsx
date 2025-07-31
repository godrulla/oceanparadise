'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { 
  FaPhone, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaClock,
  FaWhatsapp,
  FaCheckCircle,
  FaExclamationTriangle,
  FaCalendarAlt,
  FaArrowRight,
  FaEye,
  FaHome,
  FaBuilding
} from 'react-icons/fa';
import MapComponent from '@/components/ui/MapComponent';

interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  inquiryType: string;
  message: string;
  preferredContact: string;
  agreeToContact: boolean;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  inquiryType?: string;
  message?: string;
  preferredContact?: string;
  agreeToContact?: string;
}

const initialFormData: ContactFormData = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  inquiryType: '',
  message: '',
  preferredContact: 'email',
  agreeToContact: false
};

const inquiryTypes = [
  { value: 'tour', label: 'Schedule Private Tour', priority: 'high' },
  { value: 'sales', label: 'Sales Inquiry', priority: 'high' },
  { value: 'investment', label: 'Investment Information', priority: 'medium' },
  { value: 'financing', label: 'Financing Options', priority: 'medium' },
  { value: 'construction', label: 'Construction Updates', priority: 'low' },
  { value: 'general', label: 'General Information', priority: 'low' }
];

function ContactPageContent() {
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<FormErrors>({});
  const [showAdditionalFields, setShowAdditionalFields] = useState(false);

  // Pre-fill form based on URL parameters
  useEffect(() => {
    const propertyId = searchParams.get('property');
    const propertyName = searchParams.get('propertyName');
    const propertyType = searchParams.get('propertyType');
    const propertyPrice = searchParams.get('propertyPrice');
    const propertyBlock = searchParams.get('propertyBlock');
    const action = searchParams.get('action');

    if (propertyId) {
      const propertyDetails = propertyName ? 
        `${propertyName} (${propertyType}, Block ${propertyBlock}, ${propertyPrice})` : 
        `Property ${propertyId}`;

      let actionMessage = '';
      let inquiryType = 'sales';

      switch (action) {
        case 'schedule-viewing':
          actionMessage = 'I would like to schedule a private viewing of this property and receive detailed information about available options.';
          inquiryType = 'tour';
          break;
        case 'request-info':
          actionMessage = 'I would like to request comprehensive information about this property, including financing options and the purchase process.';
          inquiryType = 'sales';
          break;
        case 'join-waitlist':
          actionMessage = 'I would like to join the waitlist for this property and be notified if it becomes available again.';
          inquiryType = 'sales';
          break;
        default:
          actionMessage = 'I would like to learn more about this property and schedule a private viewing.';
          inquiryType = 'tour';
      }

      const preFilledMessage = `I am interested in ${propertyDetails}.

${actionMessage}

Property Details:
• Property ID: ${propertyId}
• Name: ${propertyName || 'N/A'}
• Type: ${propertyType || 'N/A'}
• Block: ${propertyBlock || 'N/A'}
• Price: ${propertyPrice || 'N/A'}

Please contact me at your earliest convenience to discuss this opportunity.`;

      setFormData(prev => ({
        ...prev,
        inquiryType: inquiryType,
        message: preFilledMessage
      }));
    }
  }, [searchParams]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.inquiryType) newErrors.inquiryType = 'Please select an inquiry type';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    if (!formData.agreeToContact) newErrors.agreeToContact = 'You must agree to be contacted';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Simulate form submission delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitStatus('success');
      setFormData(initialFormData);
      setShowAdditionalFields(false);
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: keyof ContactFormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }

    // Progressive disclosure - show additional fields based on inquiry type
    if (field === 'inquiryType' && typeof value === 'string') {
      const highPriorityTypes = ['tour', 'sales', 'investment'];
      setShowAdditionalFields(highPriorityTypes.includes(value));
    }
  };

  return (
    <div className="min-h-screen bg-luxury-white">
      
      {/* Immersive Hero */}
      <section className="relative h-[60vh] lg:h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/beachview.jpg"
            alt="Ocean Paradise Contact"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-sophisticated-dark/60 via-ocean-900/40 to-ocean-600/30"></div>
        </div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="w-16 h-1 bg-gradient-to-r from-ocean-500 to-ocean-700 rounded-full mx-auto"></div>
            
            <h1 className="text-4xl lg:text-6xl xl:text-7xl font-light leading-[1.1]">
              Connect With
              <span className="block font-serif italic text-ocean-300 mt-2">Paradise</span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-white/90 font-light max-w-2xl mx-auto leading-relaxed">
              Begin your journey to luxury Caribbean living with our expert team
            </p>

            {/* Floating Contact Preview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md rounded-full px-6 py-3 border border-white/20"
            >
              <FaPhone className="text-ocean-300" />
              <span className="text-white font-medium">+1 (809) 860-0000</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Main Content - Form Focused */}
      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Contact Form - Primary Focus */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-3xl shadow-luxury p-8 lg:p-10 mb-16"
            id="contact-form"
          >
            {/* Success/Error Messages */}
            {submitStatus === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 p-6 bg-gradient-to-r from-emerald-50 to-ocean-50 border border-emerald-200 rounded-2xl"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center flex-shrink-0">
                    <FaCheckCircle className="text-sm" />
                  </div>
                  <div>
                    <h3 className="font-medium text-emerald-800 mb-1">Message Sent Successfully!</h3>
                    <p className="text-emerald-600 text-sm">Our team will contact you within 24 hours to discuss your inquiry.</p>
                  </div>
                </div>
              </motion.div>
            )}

            {submitStatus === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 p-6 bg-red-50 border border-red-200 rounded-2xl"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center flex-shrink-0">
                    <FaExclamationTriangle className="text-sm" />
                  </div>
                  <div>
                    <h3 className="font-medium text-red-800 mb-1">Message Failed to Send</h3>
                    <p className="text-red-600 text-sm">Please try again or contact us directly at +1 (809) 860-0000.</p>
                  </div>
                </div>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="group">
                      <label htmlFor="firstName" className="block text-sm font-medium text-sophisticated-dark mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        value={formData.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        className={`luxury-input ${errors.firstName ? 'border-red-400 focus:ring-red-500' : ''}`}
                        placeholder="Enter your first name"
                      />
                      {errors.firstName && (
                        <p className="mt-2 text-sm text-red-600">{errors.firstName}</p>
                      )}
                    </div>
                    
                    <div className="group">
                      <label htmlFor="lastName" className="block text-sm font-medium text-sophisticated-dark mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        className={`luxury-input ${errors.lastName ? 'border-red-400 focus:ring-red-500' : ''}`}
                        placeholder="Enter your last name"
                      />
                      {errors.lastName && (
                        <p className="mt-2 text-sm text-red-600">{errors.lastName}</p>
                      )}
                    </div>
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="group">
                      <label htmlFor="email" className="block text-sm font-medium text-sophisticated-dark mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className={`luxury-input ${errors.email ? 'border-red-400 focus:ring-red-500' : ''}`}
                        placeholder="your@email.com"
                      />
                      {errors.email && (
                        <p className="mt-2 text-sm text-red-600">{errors.email}</p>
                      )}
                    </div>
                    
                    <div className="group">
                      <label htmlFor="phone" className="block text-sm font-medium text-sophisticated-dark mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className={`luxury-input ${errors.phone ? 'border-red-400 focus:ring-red-500' : ''}`}
                        placeholder="+1 (809) 555-0123"
                      />
                      {errors.phone && (
                        <p className="mt-2 text-sm text-red-600">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  {/* Inquiry Type */}
                  <div>
                    <label htmlFor="inquiryType" className="block text-sm font-medium text-sophisticated-dark mb-2">
                      How Can We Help You? *
                    </label>
                    <select
                      id="inquiryType"
                      value={formData.inquiryType}
                      onChange={(e) => handleInputChange('inquiryType', e.target.value)}
                      className={`luxury-select ${errors.inquiryType ? 'border-red-400 focus:ring-red-500' : ''}`}
                    >
                      <option value="">Select your inquiry type</option>
                      {inquiryTypes.map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                    {errors.inquiryType && (
                      <p className="mt-2 text-sm text-red-600">{errors.inquiryType}</p>
                    )}
                  </div>

                  {/* Progressive Disclosure - Preferred Contact Method */}
                  {showAdditionalFields && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      transition={{ duration: 0.3 }}
                    >
                      <label className="block text-sm font-medium text-sophisticated-dark mb-3">
                        Preferred Contact Method
                      </label>
                      <div className="grid grid-cols-3 gap-4">
                        {['email', 'phone', 'whatsapp'].map((method) => (
                          <label key={method} className="flex items-center space-x-2 cursor-pointer">
                            <input
                              type="radio"
                              name="preferredContact"
                              value={method}
                              checked={formData.preferredContact === method}
                              onChange={(e) => handleInputChange('preferredContact', e.target.value)}
                              className="w-4 h-4 text-ocean-500 focus:ring-ocean-500 border-warm-gray-300"
                            />
                            <span className="text-sm text-sophisticated-dark capitalize">{method}</span>
                          </label>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-sophisticated-dark mb-2">
                      Your Message *
                    </label>
                    <textarea
                      id="message"
                      rows={6}
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      className={`luxury-textarea ${errors.message ? 'border-red-400 focus:ring-red-500' : ''}`}
                      placeholder="Tell us about your interest in Ocean Paradise..."
                    />
                    {errors.message && (
                      <p className="mt-2 text-sm text-red-600">{errors.message}</p>
                    )}
                  </div>

                  {/* Agreement Checkbox */}
                  <div>
                    <label className="flex items-start space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.agreeToContact}
                        onChange={(e) => handleInputChange('agreeToContact', e.target.checked)}
                        className={`mt-1 w-4 h-4 text-ocean-500 focus:ring-ocean-500 border-warm-gray-300 rounded ${
                          errors.agreeToContact ? 'border-red-400' : ''
                        }`}
                      />
                      <span className="text-sm text-warm-gray-600 leading-relaxed">
                        I agree to be contacted by Ocean Paradise regarding my inquiry. I understand that I may receive communications via email, phone, or WhatsApp. *
                      </span>
                    </label>
                    {errors.agreeToContact && (
                      <p className="mt-2 text-sm text-red-600">{errors.agreeToContact}</p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="luxury-button-primary w-full py-4 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center space-x-2">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        <span>Sending Message...</span>
                      </div>
                    ) : (
                      'Send Message'
                    )}
                  </button>
            </form>
          </motion.div>

          {/* Contact Info & Map - Minimal Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
            
            {/* Contact Information - Compact */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl shadow-lg p-6 space-y-6"
            >
              <div>
                <h3 className="text-lg font-medium text-sophisticated-dark mb-4">
                  Contact Information
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-ocean-500 text-white rounded-lg flex items-center justify-center">
                      <FaPhone className="text-xs" />
                    </div>
                    <div>
                      <p className="font-medium text-sophisticated-dark">DR: +1 (809) 860-0000</p>
                      <p className="text-xs text-warm-gray-600">Direct line</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-500 text-white rounded-lg flex items-center justify-center">
                      <FaWhatsapp className="text-xs" />
                    </div>
                    <div>
                      <p className="font-medium text-sophisticated-dark">WhatsApp</p>
                      <p className="text-xs text-warm-gray-600">Instant messaging</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-ocean-600 text-white rounded-lg flex items-center justify-center">
                      <FaEnvelope className="text-xs" />
                    </div>
                    <div>
                      <p className="font-medium text-sophisticated-dark">sales@oceanparadiserd.com</p>
                      <p className="text-xs text-warm-gray-600">Email us</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-warm-gray-200 pt-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-ocean-500 text-white rounded-lg flex items-center justify-center flex-shrink-0">
                    <FaClock className="text-xs" />
                  </div>
                  <div>
                    <p className="font-medium text-sophisticated-dark text-sm">Sales Center Hours</p>
                    <p className="text-xs text-warm-gray-600 mt-1">Mon-Fri: 9AM-6PM</p>
                    <p className="text-xs text-warm-gray-600">Sat-Sun: 10AM-4PM</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-warm-gray-200 pt-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-ocean-600 text-white rounded-lg flex items-center justify-center flex-shrink-0">
                    <FaMapMarkerAlt className="text-xs" />
                  </div>
                  <div>
                    <p className="font-medium text-sophisticated-dark text-sm">Visit Our Location</p>
                    <p className="text-xs text-warm-gray-600 mt-1">Uvero Alto, Punta Cana</p>
                    <p className="text-xs text-warm-gray-600">Dominican Republic</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Interactive Map - Smaller */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              <div className="p-4 border-b border-warm-gray-200">
                <h3 className="text-lg font-medium text-sophisticated-dark">Our Location</h3>
                <p className="text-xs text-warm-gray-600 mt-1">Uvero Alto, Punta Cana</p>
              </div>
              <div className="h-64">
                <MapComponent height="h-full" interactive={true} />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-luxury-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-2 border-mocha-500 border-t-transparent"></div>
      </div>
    }>
      <ContactPageContent />
    </Suspense>
  );
}