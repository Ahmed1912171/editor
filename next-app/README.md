# Multi-Tenant E-Commerce Storefront

A production-ready, fully themeable multi-tenant e-commerce platform built with Next.js 15, Prisma, Clerk, and Stripe.

## Features

- **Multi-Tenant Architecture**: Each store is identified by subdomain or custom domain
- **100% Themeable**: Complete theme system via JSON stored in database
- **Dynamic Page Rendering**: Pages built entirely from theme.pages arrays
- **10+ Section Types**: Hero, Product Grid, Carousel, Newsletter, and more
- **Full E-Commerce**: Products, Collections, Cart, Checkout
- **Stripe Integration**: Payment processing with webhooks
- **Clerk Authentication**: User authentication and management
- **PostgreSQL Database**: Prisma ORM for type-safe database access

## Tech Stack

- **Next.js 15** (App Router)
- **React 19**
- **TypeScript**
- **Prisma** + PostgreSQL
- **Clerk** (Authentication)
- **Stripe** (Payments)
- **Tailwind CSS 4**
- **Zustand** (State Management)

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- Clerk account
- Stripe account

### Installation

1. Clone the repository and navigate to `next-app`:
```bash
cd next-app
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Fill in your environment variables:
- `DATABASE_URL`: PostgreSQL connection string
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` & `CLERK_SECRET_KEY`: From Clerk dashboard
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` & `STRIPE_SECRET_KEY`: From Stripe dashboard
- `STRIPE_WEBHOOK_SECRET`: From Stripe webhook configuration

4. Set up the database:
```bash
npx prisma generate
npx prisma db push
```

5. Seed the database (optional):
Create a store with a theme in your database. The theme must conform to the `Theme` type in `types/theme.ts`.

6. Run the development server:
```bash
npm run dev
```

### Multi-Tenant Setup

The application uses subdomains or custom domains to identify stores:

- **Development**: `mystore.localhost:3000`
- **Production**: `mystore.yourdomain.com` or `customdomain.com`

Each store must have:
- A unique `subdomain`
- An optional `customDomain`
- A `themeJson` field containing the theme configuration

### Theme Schema

The theme schema is locked and defined in `types/theme.ts`. It includes:

- **Settings**: Colors, typography, spacing, border radius
- **Pages**: Arrays of sections for home, collection, and product pages
- **Sections**: Configurable sections with settings and optional blocks

### Available Sections

1. **Hero**: Full-width hero with image, title, subtitle, and CTA
2. **Image Banner**: Simple image banner with optional link
3. **Rich Text**: HTML content with alignment options
4. **Featured Collection**: Display products from a specific collection
5. **Product Grid**: Grid of products (all or from collection)
6. **Carousel**: Swiper carousel with blocks
7. **Newsletter**: Email subscription form
8. **Image with Text**: Side-by-side image and text content
9. **Collage**: Grid of images
10. **Countdown Timer**: Timer counting down to a date

### API Routes

- `POST /api/cart`: Add item to cart
- `GET /api/cart`: Get cart items
- `DELETE /api/cart`: Remove item from cart
- `POST /api/checkout`: Create payment intent and order
- `POST /api/webhooks/stripe`: Handle Stripe webhooks
- `POST /api/newsletter`: Newsletter subscription
- `GET /api/products`: Get products by IDs

### Deployment

#### Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Set up PostgreSQL database (Vercel Postgres or external)
5. Run migrations: `npx prisma db push`
6. Configure custom domains in Vercel

#### Database Migrations

```bash
# Generate Prisma Client
npx prisma generate

# Push schema changes
npx prisma db push

# Or create migration
npx prisma migrate dev --name migration_name
```

### Stripe Webhook Setup

1. Go to Stripe Dashboard → Webhooks
2. Add endpoint: `https://yourdomain.com/api/webhooks/stripe`
3. Select events: `payment_intent.succeeded`, `payment_intent.payment_failed`
4. Copy webhook secret to `STRIPE_WEBHOOK_SECRET`

### Project Structure

```
next-app/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── checkout/          # Checkout pages
│   ├── collections/       # Collection pages
│   ├── products/          # Product pages
│   └── page.tsx           # Home page
├── components/
│   ├── sections/          # Dynamic section components
│   └── ...                # Other components
├── lib/
│   ├── db/               # Database utilities
│   └── ...               # Other utilities
├── prisma/
│   └── schema.prisma     # Database schema
└── types/
    └── theme.ts          # Theme type definition
```

## License

MIT
