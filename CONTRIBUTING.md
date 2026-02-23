# Contributing to Ocean Paradise

Thank you for your interest in contributing to Ocean Paradise! This document provides guidelines and instructions for development, testing, and submitting contributions.

## Table of Contents
- [Code of Conduct](#code-of-conduct)
- [Development Setup](#development-setup)
- [Project Structure](#project-structure)
- [Coding Standards](#coding-standards)
- [Git Workflow](#git-workflow)
- [Testing Requirements](#testing-requirements)
- [Pull Request Process](#pull-request-process)
- [Code Review Checklist](#code-review-checklist)

---

## Code of Conduct

### Our Standards
- Be respectful and inclusive
- Focus on constructive feedback
- Prioritize code quality and maintainability
- Write clear, self-documenting code
- Test thoroughly before submitting

### Reporting Issues
If you find bugs or have feature requests, please open an issue on GitHub with:
- Clear description of the problem/feature
- Steps to reproduce (for bugs)
- Expected vs actual behavior
- Screenshots (if applicable)

---

## Development Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/ocean-paradise-website.git
cd ocean-paradise-website
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

```bash
cp .env.example .env
```

Edit `.env` with your local development credentials:
```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
RESEND_API_KEY=re_test_key  # Use test API key for development
RESEND_FROM_EMAIL=dev@localhost
CONTACT_EMAIL=dev@localhost
```

### 4. Generate Property Data

```bash
npm run build:properties
```

This generates `src/lib/data/properties.json` from `public/property_inventory.csv`.

### 5. Start Development Server

```bash
npm run dev
```

Visit http://localhost:3000 to see the application.

### 6. Run Tests

```bash
# Run tests in watch mode
npm run test:watch

# Run tests once
npm test

# Run with coverage
npm run test:coverage
```

---

## Project Structure

```
ocean-paradise-website/
├── public/                          # Static assets
│   ├── property_inventory.csv      # Source of truth for properties
│   ├── Beachfront.jpg              # Property images
│   └── newhero-optimized.mp4       # Hero video
│
├── src/
│   ├── app/                        # Next.js 15 App Router
│   │   ├── api/                    # API routes
│   │   │   └── contact/            # Contact form endpoint
│   │   ├── properties/             # Property pages
│   │   │   ├── [category]/         # Category pages
│   │   │   └── detail/[id]/        # Property detail
│   │   ├── contact/                # Contact page
│   │   ├── investment/             # Investment info
│   │   └── layout.tsx              # Root layout
│   │
│   ├── components/                 # React components
│   │   ├── layout/                 # Header, navigation
│   │   ├── sections/               # Page sections
│   │   ├── ui/                     # Reusable UI components
│   │   └── masterplan/             # Interactive masterplan
│   │
│   ├── hooks/                      # Custom React hooks
│   │   ├── useROICalculator.ts    # ROI calculations
│   │   ├── useContactForm.ts      # Contact form logic
│   │   └── usePropertyStats.ts    # Property statistics
│   │
│   ├── lib/                        # Utilities and data
│   │   ├── data/                   # Data files
│   │   │   ├── properties.json     # Generated from CSV
│   │   │   └── properties.ts       # TypeScript types
│   │   ├── formatters.ts           # Price, ROI formatters
│   │   ├── seo.ts                  # SEO configuration
│   │   └── i18n/                   # Translations
│   │
│   ├── contexts/                   # React contexts
│   │   └── LanguageContext.tsx    # i18n state
│   │
│   └── __tests__/                  # Test files
│       ├── hooks/                  # Hook tests
│       └── lib/                    # Utility tests
│
├── scripts/                        # Build scripts
│   ├── buildPropertiesFromCSV.js  # CSV → JSON converter
│   └── optimizeVideo.sh           # Video optimization
│
├── .env.example                    # Environment template
├── DEPLOYMENT.md                   # Deployment guide
├── README.md                       # Project overview
└── package.json                    # Dependencies
```

---

## Coding Standards

### TypeScript
- ✅ Use TypeScript for all new files
- ✅ Enable `strict` mode
- ✅ Define interfaces for all data structures
- ✅ Avoid `any` types (use `unknown` if necessary)
- ❌ No implicit `any`
- ❌ No `@ts-ignore` (use `@ts-expect-error` with explanation)

**Example**:
```typescript
// ✅ Good
interface PropertyCardProps {
  property: Property;
  onFavorite?: (id: string) => void;
}

// ❌ Bad
function PropertyCard(props: any) { ... }
```

### React Components
- ✅ Use functional components with hooks
- ✅ Extract reusable logic into custom hooks
- ✅ Use `'use client'` directive for client components
- ✅ Implement proper error boundaries
- ❌ No class components
- ❌ No inline styles (use Tailwind classes)

**Example**:
```typescript
'use client';

import { useState } from 'react';
import type { Property } from '@/lib/data/properties';

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="card hover:shadow-lg transition-shadow">
      {/* Component content */}
    </div>
  );
}
```

### Code Organization
- ✅ One component per file
- ✅ Group related files in directories
- ✅ Export types from component files
- ✅ Use barrel exports (`index.ts`) for directories
- ❌ No files > 300 lines (split into smaller modules)

### Naming Conventions
- **Components**: PascalCase (`PropertyCard.tsx`)
- **Hooks**: camelCase with `use` prefix (`useROICalculator.ts`)
- **Utilities**: camelCase (`formatPrice.ts`)
- **Constants**: UPPER_SNAKE_CASE (`MAX_PROPERTIES`)
- **Types/Interfaces**: PascalCase (`PropertyCardProps`)

### CSS & Styling
- ✅ Use Tailwind CSS utility classes
- ✅ Define custom colors in `tailwind.config.ts`
- ✅ Use responsive breakpoints (`md:`, `lg:`)
- ✅ Extract repeated patterns into CSS classes
- ❌ No inline styles
- ❌ No plain CSS files (use Tailwind)

**Example**:
```tsx
// ✅ Good
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

// ❌ Bad
<div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
```

### Performance
- ✅ Use `React.memo()` for expensive components
- ✅ Implement lazy loading for images
- ✅ Use `useMemo()` for expensive calculations
- ✅ Implement code splitting for large pages
- ❌ No unnecessary re-renders
- ❌ No blocking operations in render

### Accessibility
- ✅ Use semantic HTML (`<nav>`, `<article>`, `<button>`)
- ✅ Add ARIA labels where needed
- ✅ Ensure keyboard navigation works
- ✅ Maintain sufficient color contrast
- ✅ Test with screen readers
- ❌ No `<div>` buttons (use `<button>`)

---

## Git Workflow

### Branch Naming

```
feature/add-favorites-feature
bugfix/fix-contact-form-validation
hotfix/fix-critical-email-bug
chore/update-dependencies
docs/improve-readme
```

### Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types**:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation only
- `style`: Code style (formatting, no logic change)
- `refactor`: Code refactoring
- `test`: Adding or fixing tests
- `chore`: Maintenance tasks

**Examples**:
```
feat(properties): add favorites functionality

- Add useFavorites hook
- Create favorites page
- Implement localStorage persistence

Closes #123
```

```
fix(contact): resolve form validation bug

Fix email validation regex to accept international domains.

Fixes #456
```

### Workflow Steps

1. **Create a branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make changes**:
   - Write code
   - Add tests
   - Update documentation

3. **Commit frequently**:
   ```bash
   git add .
   git commit -m "feat(scope): add feature X"
   ```

4. **Pull latest changes**:
   ```bash
   git checkout main
   git pull origin main
   git checkout feature/your-feature-name
   git rebase main
   ```

5. **Push to remote**:
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create Pull Request** on GitHub

---

## Testing Requirements

### Test Coverage Goals
- **Critical business logic**: 80%+ coverage
- **React hooks**: 70%+ coverage
- **React components**: 60%+ coverage
- **Utilities**: 80%+ coverage

### Test Structure

```typescript
import { describe, it, expect } from 'vitest';

describe('ComponentName', () => {
  describe('Feature Group', () => {
    it('should do something specific', () => {
      // Arrange
      const input = { value: 123 };

      // Act
      const result = calculateSomething(input);

      // Assert
      expect(result).toBe(expectedValue);
    });
  });
});
```

### Testing Hooks

```typescript
import { renderHook, act } from '@testing-library/react';
import { useROICalculator } from '@/hooks/useROICalculator';

describe('useROICalculator', () => {
  it('should calculate ROI correctly', () => {
    const { result } = renderHook(() => useROICalculator());

    act(() => {
      result.current.updateInput('propertyValue', 250000);
    });

    expect(result.current.results.initialInvestment).toBe(75000);
  });
});
```

### Testing Components

```typescript
import { render, screen, fireEvent } from '@testing-library/react';
import { PropertyCard } from '@/components/PropertyCard';

describe('PropertyCard', () => {
  it('should display property information', () => {
    const mockProperty = {
      id: 'test-1',
      name: 'Test Property',
      price: 250000,
      // ... other properties
    };

    render(<PropertyCard property={mockProperty} />);

    expect(screen.getByText('Test Property')).toBeInTheDocument();
    expect(screen.getByText('$250,000')).toBeInTheDocument();
  });

  it('should call onFavorite when favorite button clicked', () => {
    const mockOnFavorite = vi.fn();

    render(<PropertyCard property={mockProperty} onFavorite={mockOnFavorite} />);

    const favoriteButton = screen.getByRole('button', { name: /favorite/i });
    fireEvent.click(favoriteButton);

    expect(mockOnFavorite).toHaveBeenCalledWith(mockProperty.id);
  });
});
```

### Running Tests

```bash
# Run all tests
npm test

# Watch mode (recommended during development)
npm run test:watch

# Coverage report
npm run test:coverage

# UI mode
npm run test:ui
```

### Before Submitting PR
1. ✅ All tests pass
2. ✅ No console errors/warnings
3. ✅ Test coverage maintained or improved
4. ✅ TypeScript compilation succeeds
5. ✅ Linting passes

---

## Pull Request Process

### 1. Pre-Submission Checklist

Before opening a PR, ensure:

- [ ] Code follows style guidelines
- [ ] All tests pass (`npm test`)
- [ ] TypeScript compiles (`npm run type-check`)
- [ ] Linting passes (`npm run lint`)
- [ ] No console errors in browser
- [ ] Changes are documented (if needed)
- [ ] Screenshots included (for UI changes)

### 2. PR Template

Use this template for your PR description:

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Unit tests added/updated
- [ ] Manual testing completed
- [ ] All tests passing

## Screenshots (if applicable)
[Add screenshots here]

## Related Issues
Closes #123
```

### 3. PR Size Guidelines
- **Small PR**: < 200 lines changed (preferred)
- **Medium PR**: 200-500 lines changed
- **Large PR**: > 500 lines (split if possible)

**Tip**: Smaller PRs get reviewed faster!

### 4. Review Process
1. Automated checks run (tests, linting, type-check)
2. Code owner reviews code
3. Reviewer requests changes or approves
4. Address feedback
5. Re-request review
6. Merge when approved

---

## Code Review Checklist

### For Reviewers

#### Functionality
- [ ] Code does what it's supposed to do
- [ ] Edge cases are handled
- [ ] Error handling is appropriate

#### Code Quality
- [ ] Code is readable and maintainable
- [ ] No unnecessary complexity
- [ ] Proper TypeScript types used
- [ ] No duplicated code

#### Testing
- [ ] Tests cover new functionality
- [ ] Tests are meaningful and assertive
- [ ] Test coverage is maintained

#### Performance
- [ ] No performance regressions
- [ ] Expensive operations are memoized
- [ ] Images/assets are optimized

#### Security
- [ ] No hardcoded secrets
- [ ] Input validation is present
- [ ] XSS/injection vulnerabilities addressed

#### Documentation
- [ ] Comments explain "why" not "what"
- [ ] README updated if needed
- [ ] API changes documented

---

## Common Tasks

### Adding a New Property Field

1. Update `public/property_inventory.csv`
2. Update TypeScript interface in `src/lib/data/properties.ts`
3. Update CSV parser in `scripts/buildPropertiesFromCSV.js`
4. Regenerate properties: `npm run build:properties`
5. Update components that display properties
6. Add tests for new field

### Adding a New Page

1. Create page file: `src/app/new-page/page.tsx`
2. Add to navigation in `src/components/layout/Header.tsx`
3. Add translations in `src/lib/i18n/translations.ts`
4. Update sitemap (if applicable)
5. Add tests

### Updating Translations

1. Open `src/lib/i18n/translations.ts`
2. Add keys to both `en` and `es` objects
3. Use in components: `const t = useLanguage()`
4. Test both languages

### Updating Property Inventory

1. Edit `public/property_inventory.csv`
2. Run `npm run build:properties`
3. Verify changes: `npm run dev`
4. Commit both CSV and generated JSON

---

## Getting Help

### Resources
- **Documentation**: See README.md and DEPLOYMENT.md
- **Test Examples**: See `src/__tests__/` directory
- **Component Examples**: See `src/components/` directory

### Communication
- **Questions**: Open a GitHub Discussion
- **Bugs**: Open a GitHub Issue
- **Features**: Open a GitHub Issue with [Feature Request] label

---

## License

By contributing to Ocean Paradise, you agree that your contributions will be licensed under the project's license.

---

**Happy Coding! 🌊🏖️**

*Remember: Quality over quantity. Clean, tested code is always appreciated!*
