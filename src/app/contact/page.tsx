'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Image from 'next/image';
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaWhatsapp,
  FaCheckCircle,
  FaExclamationTriangle
} from 'react-icons/fa';
import MapComponent from '@/components/ui/MapComponent';
import { useLanguage } from '@/contexts/LanguageContext';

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

// Move inquiry types inside component to access translations

function ContactPageContent() {
  const { t } = useLanguage();
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  
  const inquiryTypes = [
    { value: 'tour', label: t.contact.inquiryTypes.tour, priority: 'high' },
    { value: 'sales', label: t.contact.inquiryTypes.sales, priority: 'high' },
    { value: 'investment', label: t.contact.inquiryTypes.investment, priority: 'medium' },
    { value: 'financing', label: t.contact.inquiryTypes.financing, priority: 'medium' },
    { value: 'construction', label: t.contact.inquiryTypes.construction, priority: 'low' },
    { value: 'general', label: t.contact.inquiryTypes.general, priority: 'low' }
  ];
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

    if (!formData.firstName.trim()) newErrors.firstName = t.forms.required;
    if (!formData.lastName.trim()) newErrors.lastName = t.forms.required;
    if (!formData.email.trim()) {
      newErrors.email = t.forms.required;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t.forms.invalidEmail;
    }
    if (!formData.phone.trim()) newErrors.phone = t.forms.required;
    if (!formData.inquiryType) newErrors.inquiryType = t.contact.form.selectInquiry;
    if (!formData.message.trim()) newErrors.message = t.forms.required;
    if (!formData.agreeToContact) newErrors.agreeToContact = t.contact.form.agreeRequired;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        // Handle specific error cases
        if (response.status === 429) {
          throw new Error('Too many requests. Please try again in an hour.');
        } else if (response.status === 400 && data.details) {
          // Validation errors from server
          const serverErrors: Partial<Record<keyof ContactFormData, string>> = {};
          data.details.forEach((detail: { field: string; message: string }) => {
            const field = detail.field as keyof ContactFormData;
            serverErrors[field] = detail.message;
          });
          setErrors(serverErrors);
          throw new Error('Please check the form for errors.');
        } else {
          throw new Error(data.error || 'Failed to send message. Please try again.');
        }
      }

      setSubmitStatus('success');
      setFormData(initialFormData);
      setShowAdditionalFields(false);
    } catch (error) {
      setSubmitStatus('error');
      console.error('Form submission error:', error);
      // Error message will be shown in the UI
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
      <section className="relative h-[60vh] supports-[height:1dvh]:h-[60dvh] lg:h-[70vh] lg:supports-[height:1dvh]:h-[70dvh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/new-updates/01-bungalow-beach-front.jpg"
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
              {t.contact.hero.title}
              <span className="block font-serif italic text-ocean-300 mt-2">{t.contact.hero.subtitle}</span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-white/90 font-light max-w-2xl mx-auto leading-relaxed">
              {t.contact.hero.description}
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
            className="bg-luxury-white rounded-2xl shadow-luxury border border-warm-gray-100 p-8 lg:p-10 mb-16"
            id="contact-form"
          >
            {/* Success/Error Messages */}
            {submitStatus === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 p-6 bg-gradient-to-r from-emerald-50 to-ocean-50 border border-emerald-200 rounded-xl"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center flex-shrink-0">
                    <FaCheckCircle className="text-sm" />
                  </div>
                  <div>
                    <h3 className="font-medium text-emerald-800 mb-1">{t.forms.messageSent}</h3>
                    <p className="text-emerald-600 text-sm">{t.contact.form.successMessage}</p>
                  </div>
                </div>
              </motion.div>
            )}

            {submitStatus === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 p-6 bg-red-50 border border-red-200 rounded-xl"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center flex-shrink-0">
                    <FaExclamationTriangle className="text-sm" />
                  </div>
                  <div>
                    <h3 className="font-medium text-red-800 mb-1">{t.forms.messageError}</h3>
                    <p className="text-red-600 text-sm">{t.contact.form.errorMessage}</p>
                  </div>
                </div>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="group">
                      <label htmlFor="firstName" className="block text-sm font-medium text-sophisticated-dark mb-2">
                        {t.contact.form.firstName} *
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        value={formData.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        className={`luxury-input ${errors.firstName ? 'border-red-400 focus:ring-red-500' : ''}`}
                        placeholder={t.contact.form.firstNamePlaceholder}
                      />
                      {errors.firstName && (
                        <p className="mt-2 text-sm text-red-600">{errors.firstName}</p>
                      )}
                    </div>
                    
                    <div className="group">
                      <label htmlFor="lastName" className="block text-sm font-medium text-sophisticated-dark mb-2">
                        {t.contact.form.lastName} *
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        className={`luxury-input ${errors.lastName ? 'border-red-400 focus:ring-red-500' : ''}`}
                        placeholder={t.contact.form.lastNamePlaceholder}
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
                        {t.contact.form.email} *
                      </label>
                      <input
                        type="email"
                        id="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className={`luxury-input ${errors.email ? 'border-red-400 focus:ring-red-500' : ''}`}
                        placeholder={t.contact.form.emailPlaceholder}
                      />
                      {errors.email && (
                        <p className="mt-2 text-sm text-red-600">{errors.email}</p>
                      )}
                    </div>
                    
                    <div className="group">
                      <label htmlFor="phone" className="block text-sm font-medium text-sophisticated-dark mb-2">
                        {t.contact.form.phone} *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className={`luxury-input ${errors.phone ? 'border-red-400 focus:ring-red-500' : ''}`}
                        placeholder={t.contact.form.phonePlaceholder}
                      />
                      {errors.phone && (
                        <p className="mt-2 text-sm text-red-600">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  {/* Inquiry Type */}
                  <div>
                    <label htmlFor="inquiryType" className="block text-sm font-medium text-sophisticated-dark mb-2">
                      {t.contact.form.inquiryType} *
                    </label>
                    <select
                      id="inquiryType"
                      value={formData.inquiryType}
                      onChange={(e) => handleInputChange('inquiryType', e.target.value)}
                      className={`luxury-select ${errors.inquiryType ? 'border-red-400 focus:ring-red-500' : ''}`}
                    >
                      <option value="">{t.contact.form.selectInquiry}</option>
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
                        {t.contact.form.preferredContact}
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
                      {t.contact.form.message} *
                    </label>
                    <textarea
                      id="message"
                      rows={6}
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      className={`luxury-textarea ${errors.message ? 'border-red-400 focus:ring-red-500' : ''}`}
                      placeholder={t.contact.form.messagePlaceholder}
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
                        {t.contact.form.agreeText}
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
                        <span>{t.forms.processing}</span>
                      </div>
                    ) : (
                      t.contact.form.submit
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
              className="bg-luxury-white rounded-2xl shadow-luxury border border-warm-gray-100 p-6 space-y-6"
            >
              <div>
                <h3 className="text-lg font-medium text-sophisticated-dark mb-4">
                  {t.contact.info.title}
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-9 h-9 bg-ocean-100 text-ocean-600 rounded-xl flex items-center justify-center">
                      <FaPhone className="text-sm" />
                    </div>
                    <div>
                      <p className="font-medium text-sophisticated-dark">DR: +1 (809) 860-0000</p>
                      <p className="text-xs text-warm-gray-600">{t.contact.info.directLine}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="w-9 h-9 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
                      <FaWhatsapp className="text-sm" />
                    </div>
                    <div>
                      <p className="font-medium text-sophisticated-dark">{t.contact.methods.whatsapp}</p>
                      <p className="text-xs text-warm-gray-600">{t.contact.info.instantMessaging}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="w-9 h-9 bg-ocean-100 text-ocean-600 rounded-xl flex items-center justify-center">
                      <FaEnvelope className="text-sm" />
                    </div>
                    <div>
                      <p className="font-medium text-sophisticated-dark">sales@oceanparadiserd.com</p>
                      <p className="text-xs text-warm-gray-600">{t.contact.info.emailUs}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-warm-gray-200 pt-4">
                <div className="flex items-start space-x-3">
                  <div className="w-9 h-9 bg-mocha-100 text-mocha-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FaClock className="text-sm" />
                  </div>
                  <div>
                    <p className="font-medium text-sophisticated-dark text-sm">{t.contact.info.hours.title}</p>
                    <p className="text-xs text-warm-gray-600 mt-1">{t.contact.info.hours.weekdays}</p>
                    <p className="text-xs text-warm-gray-600">{t.contact.info.hours.weekends}</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-warm-gray-200 pt-4">
                <div className="flex items-start space-x-3">
                  <div className="w-9 h-9 bg-ocean-100 text-ocean-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FaMapMarkerAlt className="text-sm" />
                  </div>
                  <div>
                    <p className="font-medium text-sophisticated-dark text-sm">{t.contact.info.location.title}</p>
                    <p className="text-xs text-warm-gray-600 mt-1">{t.contact.info.location.address}</p>
                    <p className="text-xs text-warm-gray-600">{t.contact.info.location.country}</p>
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
              className="bg-luxury-white rounded-2xl shadow-luxury border border-warm-gray-100 overflow-hidden"
            >
              <div className="p-5 border-b border-warm-gray-100">
                <h3 className="text-lg font-medium text-sophisticated-dark">{t.contact.info.location.mapTitle}</h3>
                <p className="text-xs text-warm-gray-600 mt-1">{t.contact.info.location.address}</p>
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