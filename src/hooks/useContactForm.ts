'use client';

import { useState, useCallback } from 'react';
import { z } from 'zod';

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface ContactFormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  general?: string;
}

interface ContactFormState {
  data: ContactFormData;
  errors: ContactFormErrors;
  isSubmitting: boolean;
  isSuccess: boolean;
}

const contactFormSchema = z.object({
  name: z.string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters')
    .regex(/^[a-zA-ZÀ-ÿ\s'-]+$/, 'Name contains invalid characters'),
  email: z.string()
    .email('Please enter a valid email address')
    .max(255, 'Email must be less than 255 characters'),
  phone: z.string()
    .min(10, 'Phone number must be at least 10 digits')
    .max(20, 'Phone number must be less than 20 characters')
    .regex(/^[\+]?[1-9][\d\s\-\(\)]{8,18}$/, 'Please enter a valid phone number'),
  message: z.string()
    .min(10, 'Message must be at least 10 characters')
    .max(1000, 'Message must be less than 1000 characters')
});

export function useContactForm() {
  const [state, setState] = useState<ContactFormState>({
    data: {
      name: '',
      email: '',
      phone: '',
      message: ''
    },
    errors: {},
    isSubmitting: false,
    isSuccess: false
  });

  const updateField = useCallback((field: keyof ContactFormData, value: string) => {
    setState(prev => ({
      ...prev,
      data: {
        ...prev.data,
        [field]: value
      },
      errors: {
        ...prev.errors,
        [field]: undefined // Clear field error when user starts typing
      }
    }));
  }, []);

  const validateForm = useCallback((): boolean => {
    try {
      contactFormSchema.parse(state.data);
      setState(prev => ({ ...prev, errors: {} }));
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: ContactFormErrors = {};
        error.errors.forEach((err) => {
          if (err.path.length > 0) {
            const fieldName = err.path[0] as keyof ContactFormData;
            fieldErrors[fieldName] = err.message;
          }
        });
        setState(prev => ({ ...prev, errors: fieldErrors }));
      }
      return false;
    }
  }, [state.data]);

  const submitForm = useCallback(async (): Promise<boolean> => {
    // Validate form before submission
    if (!validateForm()) {
      return false;
    }

    setState(prev => ({ 
      ...prev, 
      isSubmitting: true, 
      errors: {},
      isSuccess: false 
    }));

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(state.data),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setState(prev => ({
          ...prev,
          isSubmitting: false,
          isSuccess: true,
          data: {
            name: '',
            email: '',
            phone: '',
            message: ''
          }
        }));
        return true;
      } else {
        // Handle validation errors from server
        if (result.errors) {
          setState(prev => ({
            ...prev,
            isSubmitting: false,
            errors: result.errors
          }));
        } else {
          setState(prev => ({
            ...prev,
            isSubmitting: false,
            errors: {
              general: result.message || 'An error occurred while sending your message.'
            }
          }));
        }
        return false;
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setState(prev => ({
        ...prev,
        isSubmitting: false,
        errors: {
          general: 'Network error. Please check your connection and try again.'
        }
      }));
      return false;
    }
  }, [state.data, validateForm]);

  const resetForm = useCallback(() => {
    setState({
      data: {
        name: '',
        email: '',
        phone: '',
        message: ''
      },
      errors: {},
      isSubmitting: false,
      isSuccess: false
    });
  }, []);

  return {
    data: state.data,
    errors: state.errors,
    isSubmitting: state.isSubmitting,
    isSuccess: state.isSuccess,
    updateField,
    validateForm,
    submitForm,
    resetForm
  };
}