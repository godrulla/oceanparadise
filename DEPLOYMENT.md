# Ocean Paradise - Deployment Guide

## Table of Contents
- [Prerequisites](#prerequisites)
- [Environment Configuration](#environment-configuration)
- [Build Process](#build-process)
- [Deployment to Vercel](#deployment-to-vercel)
- [Custom Domain Setup](#custom-domain-setup)
- [Post-Deployment Verification](#post-deployment-verification)
- [Troubleshooting](#troubleshooting)
- [Rollback Procedures](#rollback-procedures)

---

## Prerequisites

Before deploying Ocean Paradise, ensure you have:

### Required Accounts
- ✅ **Vercel Account** - For hosting (free tier available)
- ✅ **Resend Account** - For email service (free tier: 100 emails/day)
- ⚠️ **Google Analytics** - For analytics (optional but recommended)
- ⚠️ **Sentry Account** - For error tracking (optional)

### Development Tools
- Node.js 18.x or higher
- npm 9.x or higher
- Git

### API Keys Required
1. **Resend API Key** - Sign up at https://resend.com/api-keys
2. **Google Analytics ID** (optional) - Create property at https://analytics.google.com
3. **Sentry DSN** (optional) - Create project at https://sentry.io

---

## Environment Configuration

### 1. Create Environment Variables

Create a `.env` file in the project root (copy from `.env.example`):

```bash
# Copy example file
cp .env.example .env
```

### 2. Configure Required Variables

```env
# ===== REQUIRED FOR PRODUCTION =====

# Next.js Configuration
NEXT_PUBLIC_SITE_URL=https://oceanparadise.do
NEXT_PUBLIC_APP_NAME="Ocean Paradise"

# Contact Form - Email Service (REQUIRED)
RESEND_API_KEY=re_YourResendAPIKey123456789
RESEND_FROM_EMAIL=noreply@oceanparadise.do
CONTACT_EMAIL=info@oceanparadise.do

# ===== OPTIONAL BUT RECOMMENDED =====

# Google Analytics
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX

# Sentry Error Tracking
NEXT_PUBLIC_SENTRY_DSN=https://xxx@xxx.ingest.sentry.io/xxx
SENTRY_AUTH_TOKEN=your_sentry_auth_token

# Development
NODE_ENV=production
```

### 3. Getting API Keys

#### Resend API Key
1. Sign up at https://resend.com
2. Go to API Keys section
3. Click "Create API Key"
4. Copy the key (starts with `re_`)
5. **IMPORTANT**: Verify your domain in Resend to send from `@oceanparadise.do`

#### Google Analytics
1. Go to https://analytics.google.com
2. Create a new property
3. Set up a data stream for your website
4. Copy the Measurement ID (format: `G-XXXXXXXXXX`)

#### Sentry DSN (Optional)
1. Sign up at https://sentry.io
2. Create a new project (Next.js)
3. Copy the DSN URL
4. Generate an Auth Token for source maps

---

## Build Process

### Local Build Test

Before deploying, test the build locally:

```bash
# Install dependencies
npm install

# Generate properties from CSV
npm run build:properties

# Run type checking
npm run type-check

# Run linting
npm run lint

# Run tests
npm test

# Build for production
npm run build

# Test production build locally
npm run start
```

Visit `http://localhost:3000` to verify the production build works correctly.

### Build Process Overview

The build process automatically:
1. ✅ Generates `properties.json` from `public/property_inventory.csv`
2. ✅ Validates TypeScript types
3. ✅ Optimizes and minifies JavaScript/CSS
4. ✅ Generates static pages for SEO
5. ✅ Processes images and assets

**Build Time**: Approximately 2-3 minutes

**Build Output Size**: ~15-20 MB

---

## Deployment to Vercel

### Method 1: Deploy via Vercel CLI (Recommended)

#### Install Vercel CLI
```bash
npm install -g vercel
```

#### Deploy to Production
```bash
# Login to Vercel
vercel login

# Deploy to production
vercel --prod
```

#### Follow the prompts:
1. Set up and deploy: **Y**
2. Which scope: **Your personal account or team**
3. Link to existing project: **Y** (if exists) or **N** (first time)
4. What's your project's name: **ocean-paradise-website**
5. In which directory is your code located: **./****

Vercel will:
- Build your project
- Deploy to production
- Provide a deployment URL

### Method 2: Deploy via Vercel Dashboard

#### 1. Connect Repository
1. Go to https://vercel.com
2. Click "Add New Project"
3. Import your Git repository
4. Select the branch to deploy (usually `main`)

#### 2. Configure Build Settings
- **Framework Preset**: Next.js
- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Install Command**: `npm install`

#### 3. Add Environment Variables
Go to Project Settings → Environment Variables and add:

```
NEXT_PUBLIC_SITE_URL=https://oceanparadise.do
RESEND_API_KEY=re_YourAPIKey
RESEND_FROM_EMAIL=noreply@oceanparadise.do
CONTACT_EMAIL=info@oceanparadise.do
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

⚠️ **IMPORTANT**: Mark sensitive variables (API keys) as encrypted.

#### 4. Deploy
Click "Deploy" and wait 2-3 minutes for the build to complete.

### Method 3: Automatic Deployment (Git Push)

Once connected to Vercel:
1. Push to `main` branch → Deploys to production
2. Push to other branches → Creates preview deployments
3. Pull requests → Automatic preview URLs

---

## Custom Domain Setup

### 1. Add Custom Domain in Vercel

1. Go to Project Settings → Domains
2. Add domain: `oceanparadise.do`
3. Add www subdomain: `www.oceanparadise.do`

### 2. Configure DNS Records

#### Option A: Vercel Nameservers (Recommended)
Point your domain's nameservers to Vercel:
```
ns1.vercel-dns.com
ns2.vercel-dns.com
```

#### Option B: Custom DNS (CNAME)
Add these records in your DNS provider:

```
Type: CNAME
Name: www
Value: cname.vercel-dns.com

Type: A
Name: @
Value: 76.76.21.21
```

### 3. SSL Certificate
Vercel automatically provisions SSL certificates via Let's Encrypt.
- ✅ Certificate auto-renews
- ✅ HTTPS enforced by default
- ✅ HTTP → HTTPS redirect enabled

### 4. Verify Domain
1. Wait for DNS propagation (5-60 minutes)
2. Visit https://oceanparadise.do
3. Confirm HTTPS lock icon in browser

---

## Post-Deployment Verification

### Deployment Checklist

After deployment, verify:

#### ✅ Core Functionality
- [ ] Homepage loads correctly
- [ ] All navigation links work
- [ ] Property listings display (468 properties)
- [ ] Property detail pages load
- [ ] Category pages show real data (apartments, penthouses)
- [ ] ROI calculator functions correctly
- [ ] Language switcher works (English ↔ Spanish)

#### ✅ Contact Form
- [ ] Form validation works
- [ ] Form submission successful
- [ ] Email received at `CONTACT_EMAIL`
- [ ] User receives confirmation email
- [ ] Rate limiting prevents spam (max 5 submissions/hour)

#### ✅ Performance
- [ ] Page load time < 3 seconds
- [ ] Images lazy load correctly
- [ ] Videos load without blocking
- [ ] Mobile responsiveness verified

#### ✅ SEO
- [ ] Meta tags present (title, description, keywords)
- [ ] Open Graph tags for social sharing
- [ ] Structured data (schema.org) validates
- [ ] Sitemap accessible at `/sitemap.xml`
- [ ] Robots.txt accessible at `/robots.txt`

#### ✅ Analytics & Monitoring
- [ ] Google Analytics tracking active
- [ ] Sentry error tracking (if configured)
- [ ] Console free of errors

### Testing Tools

Run these tools to verify deployment quality:

#### Google PageSpeed Insights
```
https://pagespeed.web.dev/analysis?url=https://oceanparadise.do
```
**Target**: 90+ Performance, 90+ Accessibility

#### Google Rich Results Test
```
https://search.google.com/test/rich-results
```
**Verify**: Real estate structured data recognized

#### SSL Labs Test
```
https://www.ssllabs.com/ssltest/analyze.html?d=oceanparadise.do
```
**Target**: A+ rating

---

## Troubleshooting

### Common Deployment Issues

#### 1. Build Fails with "properties.json not found"
**Solution**: Ensure CSV file exists and build script runs
```bash
npm run build:properties
npm run build
```

#### 2. Contact Form Not Sending Emails
**Causes**:
- Missing `RESEND_API_KEY` environment variable
- Invalid Resend API key
- Domain not verified in Resend

**Solution**:
1. Check environment variables in Vercel dashboard
2. Verify API key is correct
3. Verify domain in Resend: https://resend.com/domains

#### 3. TypeScript Build Errors
**Solution**: Run type-check locally first
```bash
npm run type-check
```
Fix all errors before deploying.

#### 4. 429 Rate Limit Errors on Contact Form
**Expected Behavior**: Max 5 submissions per IP per hour
**Solution**: This is intentional spam protection. Wait 1 hour or adjust rate limit in `src/app/api/contact/route.ts`

#### 5. Images Not Loading
**Causes**:
- Missing files in `/public`
- Incorrect image paths

**Solution**: Verify all images exist in `/public` directory

#### 6. Environment Variables Not Working
**Solution**:
1. Verify variables are set in Vercel dashboard
2. **CRITICAL**: Redeploy after changing environment variables
3. Check variable names (case-sensitive)

### Getting Help

If you encounter issues:
1. **Check Vercel Logs**: Project → Deployments → Click deployment → View Function Logs
2. **Check Browser Console**: F12 → Console tab
3. **Sentry Error Tracking**: If configured, check Sentry dashboard

---

## Rollback Procedures

### Instant Rollback via Vercel

1. Go to Project → Deployments
2. Find previous working deployment
3. Click "..." menu → Promote to Production
4. Confirm promotion

**Rollback Time**: Instant (< 1 minute)

### Rollback via Git

```bash
# Revert to previous commit
git revert HEAD
git push origin main

# Or reset to specific commit
git reset --hard <commit-hash>
git push origin main --force
```

Vercel will automatically deploy the reverted version.

---

## Performance Optimization Tips

### After Deployment

1. **Enable Vercel Analytics** (paid feature)
   - Real User Monitoring (RUM)
   - Core Web Vitals tracking

2. **Configure Caching**
   - Vercel automatically caches static assets
   - API routes cached per configuration

3. **Image Optimization**
   - Vercel automatically optimizes images
   - Serve WebP format when supported

4. **Monitor Performance**
   - Use Google PageSpeed Insights weekly
   - Monitor Core Web Vitals in Search Console

---

## Security Best Practices

1. **Never commit `.env` files** - Use `.gitignore`
2. **Rotate API keys regularly** - At least every 6 months
3. **Use environment variables** - Never hardcode secrets
4. **Enable rate limiting** - Already configured (5 req/hour)
5. **Monitor error logs** - Set up Sentry alerts
6. **Keep dependencies updated** - Run `npm audit fix` monthly

---

## Cost Estimation

### Free Tier (Vercel + Resend)
- Vercel: Free (hobby plan)
- Resend: Free (100 emails/day)
- **Total**: $0/month

### Recommended Tier (Moderate Traffic)
- Vercel Pro: $20/month
- Resend Pro: $20/month (50k emails/month)
- Sentry Team: $26/month
- **Total**: $66/month

### High Traffic (10k+ visitors/month)
- Vercel Team: $20/user/month
- Resend Scale: Custom pricing
- Sentry Business: Custom pricing
- **Total**: ~$100-300/month

---

## Maintenance Schedule

### Weekly
- ✅ Check error logs (Sentry)
- ✅ Monitor contact form submissions
- ✅ Review analytics data

### Monthly
- ✅ Update dependencies: `npm update`
- ✅ Run security audit: `npm audit fix`
- ✅ Review performance metrics
- ✅ Check SSL certificate status

### Quarterly
- ✅ Review and update property inventory CSV
- ✅ Test all critical user journeys
- ✅ Update content and images
- ✅ Review and optimize SEO

---

## Support Contacts

**Deployment Issues**: support@vercel.com
**Email Service**: support@resend.com
**Domain Questions**: Your DNS provider support
**Emergency**: Armando Diaz Silverio (Project Owner)

---

## Quick Reference Commands

```bash
# Deploy to production
vercel --prod

# View production logs
vercel logs oceanparadise.do --prod

# Check deployment status
vercel inspect oceanparadise.do

# List all deployments
vercel list

# Remove old deployment
vercel remove <deployment-url>
```

---

**Last Updated**: January 2026
**Document Version**: 1.0
**Maintainer**: Armando Diaz Silverio

🌊 Ready to launch Ocean Paradise! 🏖️
