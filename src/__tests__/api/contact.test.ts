import { describe, it, expect } from 'vitest';
import { z } from 'zod';

// Mirror of the validation schema from src/app/api/contact/route.ts
// Tested in isolation so we do not import server-only Next.js modules
const contactFormSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  inquiryType: z.enum(['general', 'sales', 'investment', 'tour', 'financing', 'construction', 'other']),
  budget: z.string().optional(),
  preferredContact: z.enum(['email', 'phone', 'whatsapp']).optional(),
  timeline: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  agreeToContact: z.boolean().refine(val => val === true, 'Consent is required'),
});

const validPayload = {
  firstName: 'Armando',
  lastName: 'Diaz',
  email: 'armando@exxede.dev',
  phone: '8098600000',
  inquiryType: 'sales' as const,
  message: 'I am interested in a beachfront unit.',
  agreeToContact: true,
};

describe('Contact form schema — valid submissions', () => {
  it('accepts a fully valid payload', () => {
    const result = contactFormSchema.safeParse(validPayload);
    expect(result.success).toBe(true);
  });

  it('accepts optional fields when provided', () => {
    const result = contactFormSchema.safeParse({
      ...validPayload,
      budget: '$200,000 - $300,000',
      preferredContact: 'whatsapp',
      timeline: '6 months',
    });
    expect(result.success).toBe(true);
  });

  it('accepts all valid inquiryType values', () => {
    const types = ['general', 'sales', 'investment', 'tour', 'financing', 'construction', 'other'] as const;
    for (const inquiryType of types) {
      const result = contactFormSchema.safeParse({ ...validPayload, inquiryType });
      expect(result.success, `inquiryType "${inquiryType}" should be valid`).toBe(true);
    }
  });

  it('accepts "financing" as a valid inquiryType', () => {
    const result = contactFormSchema.safeParse({ ...validPayload, inquiryType: 'financing' });
    expect(result.success).toBe(true);
  });

  it('accepts "construction" as a valid inquiryType', () => {
    const result = contactFormSchema.safeParse({ ...validPayload, inquiryType: 'construction' });
    expect(result.success).toBe(true);
  });
});

describe('Contact form schema — agreeToContact field', () => {
  it('rejects when agreeToContact is false', () => {
    const result = contactFormSchema.safeParse({ ...validPayload, agreeToContact: false });
    expect(result.success).toBe(false);
    if (!result.success) {
      const fields = result.error.errors.map(e => e.path.join('.'));
      expect(fields).toContain('agreeToContact');
    }
  });

  it('rejects when agreeToContact is missing', () => {
    const { agreeToContact: _, ...rest } = validPayload;
    const result = contactFormSchema.safeParse(rest);
    expect(result.success).toBe(false);
  });

  it('rejects the old "consent" field name — schema expects agreeToContact', () => {
    // Payload with legacy "consent" field and missing agreeToContact should fail
    const result = contactFormSchema.safeParse({ ...validPayload, agreeToContact: undefined, consent: true });
    expect(result.success).toBe(false);
  });
});

describe('Contact form schema — required fields', () => {
  it('rejects missing firstName', () => {
    const { firstName: _, ...rest } = validPayload;
    const result = contactFormSchema.safeParse(rest);
    expect(result.success).toBe(false);
  });

  it('rejects firstName shorter than 2 characters', () => {
    const result = contactFormSchema.safeParse({ ...validPayload, firstName: 'A' });
    expect(result.success).toBe(false);
  });

  it('rejects missing lastName', () => {
    const { lastName: _, ...rest } = validPayload;
    const result = contactFormSchema.safeParse(rest);
    expect(result.success).toBe(false);
  });

  it('rejects invalid email address', () => {
    const result = contactFormSchema.safeParse({ ...validPayload, email: 'not-an-email' });
    expect(result.success).toBe(false);
  });

  it('rejects phone shorter than 10 characters', () => {
    const result = contactFormSchema.safeParse({ ...validPayload, phone: '123456' });
    expect(result.success).toBe(false);
  });

  it('rejects message shorter than 10 characters', () => {
    const result = contactFormSchema.safeParse({ ...validPayload, message: 'Short' });
    expect(result.success).toBe(false);
  });

  it('rejects invalid inquiryType', () => {
    const result = contactFormSchema.safeParse({ ...validPayload, inquiryType: 'unknown_type' });
    expect(result.success).toBe(false);
  });

  it('rejects invalid preferredContact value', () => {
    const result = contactFormSchema.safeParse({ ...validPayload, preferredContact: 'telegram' });
    expect(result.success).toBe(false);
  });
});
