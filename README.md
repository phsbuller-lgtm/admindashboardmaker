# 🏔️ Dr Abdul PHS LLC - Complete Business Website & Dashboard

![Status](https://img.shields.io/badge/status-production%20ready-brightgreen)
![License](https://img.shields.io/badge/license-proprietary-blue)
![Node](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen)

> **Premium Himalayan Pink Salt Products from Khewra Mines**  
> Complete international business platform with integrated admin dashboard

---

## 📋 Quick Overview

Dr Abdul PHS LLC is a USA-based company specializing in authentic Himalayan pink salt products sourced directly from the historic Khewra Salt Mines in Pakistan. This project is a complete, production-ready business website featuring:

- ✅ **7 Public Pages** - Professional showcase for products and services
- ✅ **6 Admin Sections** - Full-featured dashboard for business management
- ✅ **PostgreSQL Database** - Reliable data storage with 20+ API endpoints
- ✅ **Responsive Design** - Optimized for mobile, tablet, and desktop
- ✅ **Material Design UI** - Modern, professional aesthetic with earthy branding

---

## 🚀 Quick Start

### Prerequisites
- Node.js 20+ ([Download](https://nodejs.org/))
- PostgreSQL 14+ ([Download](https://www.postgresql.org/))
- Git ([Download](https://git-scm.com/))

### Installation (5 minutes)

```bash
# 1. Clone or download the project
cd dr-abdul-phs

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.example .env
# Edit .env with your database credentials

# 4. Initialize database
npm run db:push
npm run db:seed

# 5. Start development server
npm run dev
```

**Open http://localhost:5000** 🎉

---

## 📚 Documentation

Comprehensive guides included:

| Document | Purpose |
|----------|---------|
| **[LOCAL_SETUP.md](LOCAL_SETUP.md)** | Complete local development setup |
| **[DOWNLOAD_INSTRUCTIONS.md](DOWNLOAD_INSTRUCTIONS.md)** | How to download from Replit |
| **[DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)** | Deploy to custom domain |
| **[CUSTOMIZATION_GUIDE.md](CUSTOMIZATION_GUIDE.md)** | Customize every aspect |

---

## 🌐 Website Features

### Public Pages

1. **Home** (`/`) - Hero section, mission, core values, CTAs
2. **About** (`/about`) - Company story, Khewra heritage, differentiators
3. **Team** (`/team`) - Leadership profiles with photos and bios
4. **Products** (`/products`) - Complete catalog with categories
5. **Halotherapy** (`/halotherapy`) - Wellness center information
6. **Contact** (`/contact`) - Contact form with database submission

### Admin Dashboard (`/admin`)

1. **Dashboard** - Overview with statistics and charts
2. **Products** - Add/Edit/Delete products with full CRUD
3. **Customers** - Manage B2B and B2C customer database
4. **Orders** - Track orders and update statuses
5. **Content** - Edit company profile, mission, vision
6. **Settings** - Configure company information

---

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern UI library
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - High-quality component library
- **TanStack Query** - Data fetching and caching
- **Wouter** - Lightweight routing
- **Vite** - Lightning-fast build tool

### Backend
- **Express.js** - Web server framework
- **PostgreSQL** - Relational database
- **Drizzle ORM** - Type-safe database ORM
- **Zod** - Schema validation
- **TypeScript** - End-to-end type safety

### Design System
- **Material Design** principles
- **Linear-inspired** aesthetics
- **Earthy brown** brand colors (Hue 24)
- **Dark mode** support
- **Responsive** breakpoints

---

## 📊 Database Schema

Pre-configured tables:
- `products` - Product catalog with categories
- `customers` - Customer database (B2B/B2C)
- `orders` - Order tracking system
- `team_members` - Leadership team profiles
- `content` - Company content management
- `contact_submissions` - Contact form submissions
- `settings` - Company configuration

**Seeded with sample data:**
- 7 Himalayan salt products
- 6 team member profiles
- 3 sample customers
- Complete company settings

---

## 🎨 Customization

### Change Brand Colors

Edit `client/src/index.css`:
```css
:root {
  --primary: 24 65% 45%;      /* Your brand hue */
  --accent: 24 45% 55%;       /* Accent color */
}
```

### Update Company Info

1. **Via Admin Dashboard**: http://localhost:5000/admin/settings
2. **Via Database**: Update `settings` table
3. **Via Code**: Edit `server/seed.ts`

### Add New Features

See **[CUSTOMIZATION_GUIDE.md](CUSTOMIZATION_GUIDE.md)** for:
- Adding pages
- Modifying content
- Creating API endpoints
- Customizing design
- Implementing authentication

---

## 🔌 API Endpoints

Full RESTful API with 20+ endpoints:

### Products
- `GET /api/products` - List all products
- `POST /api/products` - Create product
- `PATCH /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Customers
- `GET /api/customers` - List customers
- `POST /api/customers` - Create customer
- `PATCH /api/customers/:id` - Update customer
- `DELETE /api/customers/:id` - Delete customer

### Orders
- `GET /api/orders` - List orders
- `POST /api/orders` - Create order
- `PATCH /api/orders/:id` - Update order
- `DELETE /api/orders/:id` - Delete order

### Team
- `GET /api/team` - List team members
- `POST /api/team` - Add team member
- `PATCH /api/team/:id` - Update member
- `DELETE /api/team/:id` - Remove member

### Content & Settings
- `GET /api/content` - Get company content
- `POST /api/content` - Update content
- `GET /api/settings` - Get all settings
- `POST /api/settings` - Update setting
- `POST /api/contact` - Submit contact form

---

## 📁 Project Structure

```
dr-abdul-phs/
├── client/src/
│   ├── pages/              # All page components
│   │   ├── home.tsx
│   │   ├── about.tsx
│   │   ├── team.tsx
│   │   ├── public-products.tsx
│   │   ├── halotherapy.tsx
│   │   ├── contact.tsx
│   │   ├── dashboard.tsx
│   │   ├── products.tsx
│   │   ├── customers.tsx
│   │   ├── orders.tsx
│   │   ├── content.tsx
│   │   └── settings.tsx
│   ├── components/         # Reusable components
│   │   ├── navbar.tsx
│   │   ├── footer.tsx
│   │   ├── app-sidebar.tsx
│   │   └── ui/            # shadcn components
│   ├── lib/               # Utilities
│   └── index.css          # Global styles
├── server/
│   ├── routes.ts          # API endpoints
│   ├── storage.ts         # Database interface
│   ├── db.ts              # Database connection
│   ├── seed.ts            # Database seeding
│   └── index.ts           # Express server
├── shared/
│   └── schema.ts          # Database schema + validation
├── attached_assets/       # Images and media
├── .env.example           # Environment template
├── package.json           # Dependencies
├── tailwind.config.ts     # Tailwind config
├── vite.config.ts         # Build config
└── drizzle.config.ts      # Database config
```

---

## 🔧 Available Commands

```bash
npm run dev          # Start development server (port 5000)
npm run build        # Build for production
npm run start        # Run production build
npm run db:push      # Sync database schema
npm run db:seed      # Seed database with sample data
npm run db:studio    # Open Drizzle Studio (database GUI)
npm run check        # TypeScript type checking
```

---

## 🚀 Deployment

### Deploy to Replit (Recommended)
1. Click "Publish" in Replit
2. Follow DNS configuration for custom domain
3. See **[DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)** for details

### Deploy to Other Platforms
- **Vercel**: `vercel --prod`
- **Heroku**: Add PostgreSQL addon
- **VPS**: Nginx + PM2 setup
- **Docker**: Containerize with multi-stage build

---

## 🔐 Security

- ✅ Environment variables for secrets
- ✅ SQL injection protection (Drizzle ORM)
- ✅ Input validation with Zod
- ✅ HTTPS/SSL ready
- ✅ Session management configured
- ✅ CORS configured

**Before Production:**
- Change `SESSION_SECRET` to random string
- Use strong database passwords
- Enable authentication for admin routes
- Set up regular database backups

---

## 📱 Responsive Design

Tested and optimized for:
- 📱 Mobile (375px+)
- 📱 Tablet (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Ultra-wide (1440px+)

---

## 🎯 Performance

- ✅ Production build: 23.9 KB (server)
- ✅ Frontend bundle: 805 KB (gzipped: 231 KB)
- ✅ Lazy loading images
- ✅ Code splitting enabled
- ✅ Optimized asset delivery
- ✅ Fast page load times

---

## 📊 Pre-loaded Data

Database seeded with:
- **7 Products**:
  - Fine Edible Pink Salt
  - Coarse Edible Pink Salt
  - Himalayan Salt Lamp
  - Salt Cooking Block
  - Salt Bath Crystals
  - Bulk Wholesale Salt
  - Halotherapy Crystals
  
- **6 Team Members**:
  - Dr. Abdul Waheed (Founder & CEO)
  - Sarah Mitchell (COO)
  - And 4 more leadership profiles
  
- **Company Settings**:
  - Dr Abdul PHS LLC
  - Contact information
  - Mission and vision

---

## 🆘 Support & Troubleshooting

### Common Issues

**Port already in use:**
```bash
# Change port in .env
PORT=3000
```

**Database connection error:**
```bash
# Check PostgreSQL is running
# Verify credentials in .env
```

**Module not found:**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

See **[LOCAL_SETUP.md](LOCAL_SETUP.md)** for detailed troubleshooting.

---

## 📖 Learning Resources

- [React Documentation](https://react.dev/)
- [Express.js Guide](https://expressjs.com/)
- [PostgreSQL Tutorial](https://www.postgresql.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/)
- [Drizzle ORM Guide](https://orm.drizzle.team/)
- [shadcn/ui Components](https://ui.shadcn.com/)

---

## 🎓 Best Practices

1. ✅ Test changes locally first
2. ✅ Use version control (Git)
3. ✅ Keep regular database backups
4. ✅ Document custom changes
5. ✅ Mobile-first development
6. ✅ Optimize images and assets
7. ✅ Validate all user inputs
8. ✅ Use semantic HTML

---

## 📜 License

This project is proprietary software developed for Dr Abdul PHS LLC.  
All rights reserved.

---

## 🌟 Project Highlights

- 🏔️ **Authentic Heritage** - Real Khewra salt mine products
- 🌍 **International Reach** - USA-based, Pakistan-sourced
- 💼 **B2B & B2C** - Serves both business and consumer markets
- 🧘 **Wellness Focus** - Halotherapy centers and spa products
- 📊 **Data-Driven** - Complete analytics and management dashboard
- 🎨 **Professional Design** - Modern Material Design aesthetics
- ⚡ **High Performance** - Fast, responsive, production-ready

---

## 🚀 Get Started Now

```bash
# Quick start in 3 commands
npm install
npm run db:push && npm run db:seed
npm run dev
```

**Then visit:** http://localhost:5000

---

## 📞 Contact

**Dr Abdul PHS LLC**  
🌐 Website: https://drabdulphs.com  
📧 Email: info@drabdulphs.com  
📱 Phone: +1-234-567-8900

---

**Built with ❤️ for quality Himalayan salt products**

*Bringing the heritage of Khewra to homes and businesses worldwide*
