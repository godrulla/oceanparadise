import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { z } from 'zod';

// Initialize Resend lazily to avoid build-time crash when API key is missing
const getResend = () => new Resend(process.env.RESEND_API_KEY);

// Rate limiting map (simple in-memory implementation)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

// Validation schema matching the contact form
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

// Rate limiting function (max 5 requests per hour per IP)
function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const limit = rateLimitMap.get(ip);

  if (!limit || now > limit.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + 3600000 }); // 1 hour
    return true;
  }

  if (limit.count >= 5) {
    return false;
  }

  limit.count++;
  return true;
}

export async function POST(request: NextRequest) {
  try {
    // Get client IP for rate limiting
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] ||
               request.headers.get('x-real-ip') ||
               'unknown';

    // Check rate limit
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    // Parse and validate request body
    const body = await request.json();
    const validatedData = contactFormSchema.parse(body);

    // Check if Resend API key is configured
    if (!process.env.RESEND_API_KEY) {
      console.error('RESEND_API_KEY not configured');
      return NextResponse.json(
        { error: 'Email service not configured. Please contact support.' },
        { status: 500 }
      );
    }

    // HTML-escape utility to prevent XSS in email templates
    const escapeHtml = (str: string): string => {
      return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    };

    // Prepare inquiry type label
    const inquiryTypeLabels: Record<string, string> = {
      general: 'General Inquiry',
      sales: 'Sales Inquiry',
      investment: 'Investment Opportunity',
      tour: 'Property Tour Request',
      financing: 'Financing Information',
      construction: 'Construction Updates',
      other: 'Other',
    };

    const inquiryLabel = inquiryTypeLabels[validatedData.inquiryType] || validatedData.inquiryType;

    // Email to sales team
    const salesEmailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
            .field { margin-bottom: 20px; }
            .field-label { font-weight: bold; color: #0284C7; margin-bottom: 5px; }
            .field-value { color: #333; }
            .priority-high { background: #fee2e2; border-left: 4px solid #dc2626; padding: 15px; margin: 20px 0; border-radius: 4px; }
            .priority-label { font-weight: bold; color: #dc2626; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>New Contact Form Submission</h1>
              <p>Ocean Paradise Beach Condos</p>
            </div>
            <div class="content">
              ${['sales', 'investment', 'tour'].includes(validatedData.inquiryType) ?
                `<div class="priority-high">
                  <span class="priority-label">⚡ HIGH PRIORITY LEAD</span> - ${inquiryLabel}
                </div>` : ''}

              <div class="field">
                <div class="field-label">Contact Information</div>
                <div class="field-value">
                  <strong>${escapeHtml(validatedData.firstName)} ${escapeHtml(validatedData.lastName)}</strong><br>
                  Email: <a href="mailto:${escapeHtml(validatedData.email)}">${escapeHtml(validatedData.email)}</a><br>
                  Phone: <a href="tel:${escapeHtml(validatedData.phone)}">${escapeHtml(validatedData.phone)}</a>
                </div>
              </div>

              <div class="field">
                <div class="field-label">Inquiry Type</div>
                <div class="field-value">${inquiryLabel}</div>
              </div>

              ${validatedData.budget ? `
                <div class="field">
                  <div class="field-label">Budget Range</div>
                  <div class="field-value">${escapeHtml(validatedData.budget)}</div>
                </div>
              ` : ''}

              ${validatedData.preferredContact ? `
                <div class="field">
                  <div class="field-label">Preferred Contact Method</div>
                  <div class="field-value">${validatedData.preferredContact.toUpperCase()}</div>
                </div>
              ` : ''}

              ${validatedData.timeline ? `
                <div class="field">
                  <div class="field-label">Timeline</div>
                  <div class="field-value">${escapeHtml(validatedData.timeline)}</div>
                </div>
              ` : ''}

              <div class="field">
                <div class="field-label">Message</div>
                <div class="field-value">${escapeHtml(validatedData.message)}</div>
              </div>

              <hr style="border: 1px solid #e5e7eb; margin: 20px 0;">

              <div style="font-size: 12px; color: #6b7280;">
                <p><strong>Submission Details:</strong></p>
                <p>IP Address: ${ip}<br>
                Date/Time: ${new Date().toLocaleString('en-US', { timeZone: 'America/Santo_Domingo' })} (Dominican Republic Time)</p>
              </div>
            </div>
          </div>
        </body>
      </html>
    `;

    // Send email to sales team
    const resend = getResend();
    const salesEmail = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev',
      to: process.env.CONTACT_EMAIL || 'info@oceanparadise.do',
      subject: `${['sales', 'investment', 'tour', 'financing'].includes(validatedData.inquiryType) ? '⚡ HIGH PRIORITY - ' : ''}New Contact: ${escapeHtml(validatedData.firstName)} ${escapeHtml(validatedData.lastName)} - ${inquiryLabel}`,
      html: salesEmailHtml,
      replyTo: validatedData.email,
    });

    // Send confirmation email to user
    const userEmailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
            .button { display: inline-block; background: #0EA5E9; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; margin: 20px 0; }
            .footer { text-align: center; margin-top: 30px; font-size: 12px; color: #6b7280; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Thank You for Contacting Us!</h1>
              <p>Ocean Paradise Beach Condos</p>
            </div>
            <div class="content">
              <p>Dear ${escapeHtml(validatedData.firstName)},</p>

              <p>Thank you for your interest in Ocean Paradise Beach Condos. We have received your inquiry and our team will get back to you within 24 hours.</p>

              <p><strong>Your Inquiry Details:</strong></p>
              <ul>
                <li>Inquiry Type: ${inquiryLabel}</li>
                <li>Email: ${escapeHtml(validatedData.email)}</li>
                <li>Phone: ${escapeHtml(validatedData.phone)}</li>
                ${validatedData.preferredContact ? `<li>Preferred Contact: ${validatedData.preferredContact.toUpperCase()}</li>` : ''}
              </ul>

              <p style="margin-top: 30px;">In the meantime, feel free to explore our website to learn more about our luxury beachfront condominiums.</p>

              <div style="text-align: center;">
                <a href="${process.env.NEXT_PUBLIC_SITE_URL || 'https://oceanparadise.do'}" class="button">Visit Our Website</a>
              </div>

              <p style="margin-top: 30px;">If you have any urgent questions, please don't hesitate to call us directly.</p>

              <div class="footer">
                <p><strong>Ocean Paradise Beach Condos</strong><br>
                Uvero Alto, Punta Cana, Dominican Republic<br>
                Email: info@oceanparadise.do<br>
                Phone: +1 (809) 860-0000</p>
              </div>
            </div>
          </div>
        </body>
      </html>
    `;

    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev',
      to: validatedData.email,
      subject: 'Thank you for contacting Ocean Paradise Beach Condos',
      html: userEmailHtml,
    });

    return NextResponse.json({
      success: true,
      message: 'Your message has been sent successfully. We will contact you soon!',
      emailId: salesEmail.data?.id,
    });

  } catch (error) {
    console.error('Contact form error:', error);

    // Handle Zod validation errors
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          error: 'Invalid form data',
          details: error.errors.map(e => ({ field: e.path.join('.'), message: e.message }))
        },
        { status: 400 }
      );
    }

    // Handle Resend API errors
    if (error instanceof Error && error.message.includes('Resend')) {
      return NextResponse.json(
        { error: 'Failed to send email. Please try again or contact us directly.' },
        { status: 500 }
      );
    }

    // Generic error
    return NextResponse.json(
      { error: 'Something went wrong. Please try again later.' },
      { status: 500 }
    );
  }
}

// Handle OPTIONS for CORS
export async function OPTIONS() {
  return NextResponse.json({}, { status: 200 });
}
