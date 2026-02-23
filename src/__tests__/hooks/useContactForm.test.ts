import { renderHook, act, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { useContactForm } from '@/hooks/useContactForm';

// Mock fetch
global.fetch = vi.fn();

describe('useContactForm', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('Initial State', () => {
    it('should initialize with empty form data', () => {
      const { result } = renderHook(() => useContactForm());

      expect(result.current.data).toEqual({
        name: '',
        email: '',
        phone: '',
        message: '',
      });
    });

    it('should initialize with no errors', () => {
      const { result } = renderHook(() => useContactForm());

      expect(result.current.errors).toEqual({});
    });

    it('should initialize with isSubmitting false', () => {
      const { result } = renderHook(() => useContactForm());

      expect(result.current.isSubmitting).toBe(false);
    });

    it('should initialize with isSuccess false', () => {
      const { result } = renderHook(() => useContactForm());

      expect(result.current.isSuccess).toBe(false);
    });
  });

  describe('Field Updates', () => {
    it('should update name field', () => {
      const { result } = renderHook(() => useContactForm());

      act(() => {
        result.current.updateField('name', 'John Doe');
      });

      expect(result.current.data.name).toBe('John Doe');
    });

    it('should update email field', () => {
      const { result } = renderHook(() => useContactForm());

      act(() => {
        result.current.updateField('email', 'john@example.com');
      });

      expect(result.current.data.email).toBe('john@example.com');
    });

    it('should update phone field', () => {
      const { result } = renderHook(() => useContactForm());

      act(() => {
        result.current.updateField('phone', '+1234567890');
      });

      expect(result.current.data.phone).toBe('+1234567890');
    });

    it('should update message field', () => {
      const { result } = renderHook(() => useContactForm());

      act(() => {
        result.current.updateField('message', 'Test message content');
      });

      expect(result.current.data.message).toBe('Test message content');
    });

    it('should clear field error when updating field', () => {
      const { result } = renderHook(() => useContactForm());

      // First, trigger validation to get errors
      act(() => {
        result.current.validateForm();
      });

      expect(result.current.errors.name).toBeDefined();

      // Update the field
      act(() => {
        result.current.updateField('name', 'John');
      });

      // Error should be cleared
      expect(result.current.errors.name).toBeUndefined();
    });
  });

  describe('Validation', () => {
    describe('Valid Form Data', () => {
      it('should validate correct form data', () => {
        const { result } = renderHook(() => useContactForm());

        act(() => {
          result.current.updateField('name', 'John Doe');
          result.current.updateField('email', 'john@example.com');
          result.current.updateField('phone', '+1234567890');
          result.current.updateField('message', 'This is a test message with more than ten characters.');
        });

        let isValid = false;
        act(() => {
          isValid = result.current.validateForm();
        });

        expect(isValid).toBe(true);
        expect(result.current.errors).toEqual({});
      });

      it('should accept names with international characters', () => {
        const { result } = renderHook(() => useContactForm());

        act(() => {
          result.current.updateField('name', 'José María García');
          result.current.updateField('email', 'jose@example.com');
          result.current.updateField('phone', '+1234567890');
          result.current.updateField('message', 'Message with enough characters to pass validation.');
        });

        let isValid = false;
        act(() => {
          isValid = result.current.validateForm();
        });

        expect(isValid).toBe(true);
      });

      it('should accept names with hyphens and apostrophes', () => {
        const { result } = renderHook(() => useContactForm());

        act(() => {
          result.current.updateField('name', "Mary-Jane O'Connor");
          result.current.updateField('email', 'mary@example.com');
          result.current.updateField('phone', '+1234567890');
          result.current.updateField('message', 'Valid message with more than ten characters.');
        });

        let isValid = false;
        act(() => {
          isValid = result.current.validateForm();
        });

        expect(isValid).toBe(true);
      });

      it('should accept various phone number formats', () => {
        const { result } = renderHook(() => useContactForm());

        const validPhoneNumbers = [
          '+1234567890',
          '1234567890',
          '+1 (234) 567-8900',
          '234-567-8900',
          '+1 234 567 8900',
        ];

        validPhoneNumbers.forEach(phone => {
          act(() => {
            result.current.updateField('name', 'John Doe');
            result.current.updateField('email', 'john@example.com');
            result.current.updateField('phone', phone);
            result.current.updateField('message', 'Valid message content here.');
          });

          let isValid = false;
          act(() => {
            isValid = result.current.validateForm();
          });

          expect(isValid).toBe(true);
        });
      });
    });

    describe('Invalid Form Data - Name Validation', () => {
      it('should reject name that is too short', () => {
        const { result } = renderHook(() => useContactForm());

        act(() => {
          result.current.updateField('name', 'J');
          result.current.updateField('email', 'john@example.com');
          result.current.updateField('phone', '+1234567890');
          result.current.updateField('message', 'Valid message here.');
        });

        let isValid = true;
        act(() => {
          isValid = result.current.validateForm();
        });

        expect(isValid).toBe(false);
        expect(result.current.errors.name).toBe('Name must be at least 2 characters');
      });

      it('should reject name with invalid characters', () => {
        const { result } = renderHook(() => useContactForm());

        act(() => {
          result.current.updateField('name', 'John123');
          result.current.updateField('email', 'john@example.com');
          result.current.updateField('phone', '+1234567890');
          result.current.updateField('message', 'Valid message here.');
        });

        let isValid = true;
        act(() => {
          isValid = result.current.validateForm();
        });

        expect(isValid).toBe(false);
        expect(result.current.errors.name).toBe('Name contains invalid characters');
      });

      it('should reject empty name', () => {
        const { result } = renderHook(() => useContactForm());

        act(() => {
          result.current.updateField('name', '');
          result.current.updateField('email', 'john@example.com');
          result.current.updateField('phone', '+1234567890');
          result.current.updateField('message', 'Valid message here.');
        });

        let isValid = true;
        act(() => {
          isValid = result.current.validateForm();
        });

        expect(isValid).toBe(false);
        expect(result.current.errors.name).toBeDefined();
      });
    });

    describe('Invalid Form Data - Email Validation', () => {
      it('should reject invalid email format', () => {
        const { result } = renderHook(() => useContactForm());

        act(() => {
          result.current.updateField('name', 'John Doe');
          result.current.updateField('email', 'invalid-email');
          result.current.updateField('phone', '+1234567890');
          result.current.updateField('message', 'Valid message here.');
        });

        let isValid = true;
        act(() => {
          isValid = result.current.validateForm();
        });

        expect(isValid).toBe(false);
        expect(result.current.errors.email).toBe('Please enter a valid email address');
      });

      it('should reject email without domain', () => {
        const { result } = renderHook(() => useContactForm());

        act(() => {
          result.current.updateField('name', 'John Doe');
          result.current.updateField('email', 'john@');
          result.current.updateField('phone', '+1234567890');
          result.current.updateField('message', 'Valid message here.');
        });

        let isValid = true;
        act(() => {
          isValid = result.current.validateForm();
        });

        expect(isValid).toBe(false);
        expect(result.current.errors.email).toBeDefined();
      });

      it('should reject empty email', () => {
        const { result } = renderHook(() => useContactForm());

        act(() => {
          result.current.updateField('name', 'John Doe');
          result.current.updateField('email', '');
          result.current.updateField('phone', '+1234567890');
          result.current.updateField('message', 'Valid message here.');
        });

        let isValid = true;
        act(() => {
          isValid = result.current.validateForm();
        });

        expect(isValid).toBe(false);
        expect(result.current.errors.email).toBeDefined();
      });
    });

    describe('Invalid Form Data - Phone Validation', () => {
      it('should reject phone number that is too short', () => {
        const { result } = renderHook(() => useContactForm());

        act(() => {
          result.current.updateField('name', 'John Doe');
          result.current.updateField('email', 'john@example.com');
          result.current.updateField('phone', '12345');
          result.current.updateField('message', 'Valid message here.');
        });

        let isValid = true;
        act(() => {
          isValid = result.current.validateForm();
        });

        expect(isValid).toBe(false);
        expect(result.current.errors.phone).toBeDefined();
      });

      it('should reject phone number with letters', () => {
        const { result } = renderHook(() => useContactForm());

        act(() => {
          result.current.updateField('name', 'John Doe');
          result.current.updateField('email', 'john@example.com');
          result.current.updateField('phone', '123ABC7890');
          result.current.updateField('message', 'Valid message here.');
        });

        let isValid = true;
        act(() => {
          isValid = result.current.validateForm();
        });

        expect(isValid).toBe(false);
        expect(result.current.errors.phone).toBe('Please enter a valid phone number');
      });

      it('should reject empty phone number', () => {
        const { result } = renderHook(() => useContactForm());

        act(() => {
          result.current.updateField('name', 'John Doe');
          result.current.updateField('email', 'john@example.com');
          result.current.updateField('phone', '');
          result.current.updateField('message', 'Valid message here.');
        });

        let isValid = true;
        act(() => {
          isValid = result.current.validateForm();
        });

        expect(isValid).toBe(false);
        expect(result.current.errors.phone).toBeDefined();
      });
    });

    describe('Invalid Form Data - Message Validation', () => {
      it('should reject message that is too short', () => {
        const { result } = renderHook(() => useContactForm());

        act(() => {
          result.current.updateField('name', 'John Doe');
          result.current.updateField('email', 'john@example.com');
          result.current.updateField('phone', '+1234567890');
          result.current.updateField('message', 'Short');
        });

        let isValid = true;
        act(() => {
          isValid = result.current.validateForm();
        });

        expect(isValid).toBe(false);
        expect(result.current.errors.message).toBe('Message must be at least 10 characters');
      });

      it('should reject empty message', () => {
        const { result } = renderHook(() => useContactForm());

        act(() => {
          result.current.updateField('name', 'John Doe');
          result.current.updateField('email', 'john@example.com');
          result.current.updateField('phone', '+1234567890');
          result.current.updateField('message', '');
        });

        let isValid = true;
        act(() => {
          isValid = result.current.validateForm();
        });

        expect(isValid).toBe(false);
        expect(result.current.errors.message).toBeDefined();
      });
    });

    describe('Multiple Validation Errors', () => {
      it('should return multiple errors for multiple invalid fields', () => {
        const { result } = renderHook(() => useContactForm());

        act(() => {
          result.current.updateField('name', 'J');
          result.current.updateField('email', 'invalid');
          result.current.updateField('phone', '123');
          result.current.updateField('message', 'Short');
        });

        let isValid = true;
        act(() => {
          isValid = result.current.validateForm();
        });

        expect(isValid).toBe(false);
        expect(result.current.errors.name).toBeDefined();
        expect(result.current.errors.email).toBeDefined();
        expect(result.current.errors.phone).toBeDefined();
        expect(result.current.errors.message).toBeDefined();
      });
    });
  });

  describe('Form Submission', () => {
    it('should successfully submit valid form data', async () => {
      const mockResponse = {
        success: true,
        message: 'Form submitted successfully',
      };

      (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      } as Response);

      const { result } = renderHook(() => useContactForm());

      act(() => {
        result.current.updateField('name', 'John Doe');
        result.current.updateField('email', 'john@example.com');
        result.current.updateField('phone', '+1234567890');
        result.current.updateField('message', 'I am interested in your properties.');
      });

      let submitResult = false;
      await act(async () => {
        submitResult = await result.current.submitForm();
      });

      expect(submitResult).toBe(true);
      expect(result.current.isSuccess).toBe(true);
      expect(result.current.isSubmitting).toBe(false);

      // Form should be reset after successful submission
      expect(result.current.data).toEqual({
        name: '',
        email: '',
        phone: '',
        message: '',
      });
    });

    it('should set isSubmitting to false after submission completes', async () => {
      (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
        ok: true,
        json: async () => ({ success: true }),
      } as Response);

      const { result } = renderHook(() => useContactForm());

      act(() => {
        result.current.updateField('name', 'John Doe');
        result.current.updateField('email', 'john@example.com');
        result.current.updateField('phone', '+1234567890');
        result.current.updateField('message', 'Valid message here.');
      });

      await act(async () => {
        await result.current.submitForm();
      });

      // After submission completes, isSubmitting should be false
      expect(result.current.isSubmitting).toBe(false);
    });

    it('should not submit form with invalid data', async () => {
      const fetchSpy = vi.spyOn(global, 'fetch');
      const { result } = renderHook(() => useContactForm());

      // Don't fill in any data (all fields empty = invalid)
      let submitResult = true;
      await act(async () => {
        submitResult = await result.current.submitForm();
      });

      expect(submitResult).toBe(false);
      expect(result.current.isSuccess).toBe(false);
      expect(result.current.errors).not.toEqual({});
      expect(fetchSpy).not.toHaveBeenCalled();

      fetchSpy.mockRestore();
    });

    it('should handle server validation errors', async () => {
      const mockErrorResponse = {
        success: false,
        errors: {
          email: 'Email already exists',
        },
      };

      const mockFetch = vi.fn().mockResolvedValue({
        ok: false,
        json: async () => mockErrorResponse,
      } as Response);
      global.fetch = mockFetch;

      const { result } = renderHook(() => useContactForm());

      act(() => {
        result.current.updateField('name', 'John Doe');
        result.current.updateField('email', 'john@example.com');
        result.current.updateField('phone', '+1234567890');
        result.current.updateField('message', 'Valid message here.');
      });

      let submitResult = true;
      await act(async () => {
        submitResult = await result.current.submitForm();
      });

      expect(submitResult).toBe(false);
      expect(result.current.errors.email).toBe('Email already exists');
      expect(result.current.isSubmitting).toBe(false);
    });

    it('should handle general server errors', async () => {
      const mockErrorResponse = {
        success: false,
        message: 'Server error occurred',
      };

      const mockFetch = vi.fn().mockResolvedValue({
        ok: false,
        json: async () => mockErrorResponse,
      } as Response);
      global.fetch = mockFetch;

      const { result } = renderHook(() => useContactForm());

      act(() => {
        result.current.updateField('name', 'John Doe');
        result.current.updateField('email', 'john@example.com');
        result.current.updateField('phone', '+1234567890');
        result.current.updateField('message', 'Valid message here.');
      });

      let submitResult = true;
      await act(async () => {
        submitResult = await result.current.submitForm();
      });

      expect(submitResult).toBe(false);
      expect(result.current.errors.general).toBe('Server error occurred');
      expect(result.current.isSubmitting).toBe(false);
    });

    it('should handle network errors', async () => {
      const mockFetch = vi.fn().mockRejectedValue(new Error('Network error'));
      global.fetch = mockFetch;

      const { result } = renderHook(() => useContactForm());

      act(() => {
        result.current.updateField('name', 'John Doe');
        result.current.updateField('email', 'john@example.com');
        result.current.updateField('phone', '+1234567890');
        result.current.updateField('message', 'Valid message here.');
      });

      let submitResult = true;
      await act(async () => {
        submitResult = await result.current.submitForm();
      });

      expect(submitResult).toBe(false);
      expect(result.current.errors.general).toBe('Network error. Please check your connection and try again.');
      expect(result.current.isSubmitting).toBe(false);
    });
  });

  describe('Form Reset', () => {
    it('should reset form data to initial state', async () => {
      const { result } = renderHook(() => useContactForm());

      // Fill in some data
      await act(async () => {
        result.current.updateField('name', 'John Doe');
        result.current.updateField('email', 'john@example.com');
        result.current.updateField('phone', '+1234567890');
        result.current.updateField('message', 'Test message');
      });

      // Reset form
      await act(async () => {
        result.current.resetForm();
      });

      expect(result.current.data).toEqual({
        name: '',
        email: '',
        phone: '',
        message: '',
      });
      expect(result.current.errors).toEqual({});
      expect(result.current.isSubmitting).toBe(false);
      expect(result.current.isSuccess).toBe(false);
    });

    it('should clear errors when resetting form', async () => {
      const { result } = renderHook(() => useContactForm());

      // Trigger validation errors
      await act(async () => {
        result.current.validateForm();
      });

      expect(result.current.errors).not.toEqual({});

      // Reset form
      await act(async () => {
        result.current.resetForm();
      });

      expect(result.current.errors).toEqual({});
    });
  });
});
