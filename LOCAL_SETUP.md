# 🏠 Dr Abdul PHS LLC - Local Development Setup Guide

## Complete Website + Dashboard - Local Installation Instructions

This guide will help you set up the complete Dr Abdul PHS LLC website and admin dashboard on your local machine for customization and development.

---

## 📋 PREREQUISITES

Before starting, ensure you have these installed on your computer:

### Required Software:
1. **Node.js** (v20 or higher) - [Download here](https://nodejs.org/)
2. **PostgreSQL** (v14 or higher) - [Download here](https://www.postgresql.org/download/)
3. **Git** - [Download here](https://git-scm.com/downloads)
4. **Code Editor** - VS Code recommended ([Download here](https://code.visualstudio.com/))

### Optional:
- **pgAdmin 4** - GUI for PostgreSQL database management
- **Postman** - For testing API endpoints

---

## 🚀 QUICK START (5 Steps)

```bash
# 1. Download/Clone the project
git clone <your-replit-git-url> dr-abdul-phs
cd dr-abdul-phs

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Edit .env with your database credentials

# 4. Set up and seed the database
npm run db:push
npm run db:seed

# 5. Start the development server
npm run dev
```

Then open http://localhost:5000 in your browser! 🎉

---

## 📖 DETAILED SETUP INSTRUCTIONS

### STEP 1: Download the Project

#### Option A: From Replit (Recommended)
1. In your Replit project, click the three dots menu (⋮)
2. Select **"Download as zip"**
3. Extract the zip file to your desired location
4. Open terminal/command prompt and navigate to the folder

#### Option B: Using Git
```bash
# If you've connected Replit to GitHub
git clone <your-github-repo-url> dr-abdul-phs
cd dr-abdul-phs
```

#### Option C: Manual Download
1. Download all project files from Replit
2. Create a new folder: `dr-abdul-phs`
3. Copy all files into this folder

---

### STEP 2: Install Node.js Dependencies

```bash
# Make sure you're in the project directory
cd dr-abdul-phs

# Install all required packages
npm install
```

This will install:
- React, Express, Drizzle ORM
- Tailwind CSS, shadcn components
- All other dependencies (see package.json)

**Expected output:** 
```
added 500+ packages in 30s
```

---

### STEP 3: Set Up PostgreSQL Database

#### Windows Instructions:

1. **Install PostgreSQL:**
   - Download from https://www.postgresql.org/download/windows/
   - Run installer (accept default port 5432)
   - Set a password for the `postgres` user (remember this!)

2. **Create Database:**
   ```cmd
   # Open Command Prompt as Administrator
   psql -U postgres
   # Enter your password when prompted
   
   # Create the database
   CREATE DATABASE drabdulphs;
   
   # Exit
   \q
   ```

#### Mac Instructions:

1. **Install PostgreSQL:**
   ```bash
   # Using Homebrew
   brew install postgresql@15
   brew services start postgresql@15
   ```

2. **Create Database:**
   ```bash
   psql postgres
   CREATE DATABASE drabdulphs;
   \q
   ```

#### Linux Instructions:

1. **Install PostgreSQL:**
   ```bash
   # Ubuntu/Debian
   sudo apt update
   sudo apt install postgresql postgresql-contrib
   sudo systemctl start postgresql
   
   # Create user (if needed)
   sudo -u postgres createuser --interactive
   ```

2. **Create Database:**
   ```bash
   sudo -u postgres psql
   CREATE DATABASE drabdulphs;
   \q
   ```

---

### STEP 4: Configure Environment Variables

1. **Copy the example file:**
   ```bash
   cp .env.example .env
   ```

2. **Edit `.env` file:**
   ```env
   # Database Connection
   DATABASE_URL=postgresql://postgres:your_password@localhost:5432/drabdulphs
   PGHOST=localhost
   PGPORT=5432
   PGDATABASE=drabdulphs
   PGUSER=postgres
   PGPASSWORD=your_password_here
   
   # Session Secret (generate a random string)
   SESSION_SECRET=your-super-secret-key-change-this
   
   # Server Configuration
   NODE_ENV=development
   PORT=5000
   ```

3. **Replace these values:**
   - `your_password` → Your PostgreSQL password
   - `your-super-secret-key-change-this` → Random string for session security

**Generate a secure session secret:**
```bash
# Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Or use any random string
SESSION_SECRET=my-random-secret-key-12345
```

---

### STEP 5: Initialize Database Schema

```bash
# Push database schema to PostgreSQL
npm run db:push

# If you get errors, try force mode
npm run db:push -- --force
```

**Expected output:**
```
✓ Schema pushed successfully
```

This creates all tables:
- products
- customers
- orders
- teamMembers
- content
- contactSubmissions
- settings

---

### STEP 6: Seed Database with Sample Data

```bash
npm run db:seed
```

**This will add:**
- ✅ 7 Himalayan salt products
- ✅ 6 team member profiles
- ✅ 3 sample customers
- ✅ 7 company settings

**Expected output:**
```
✓ Seeded 7 products
✓ Seeded 6 team members
✓ Seeded 3 customers
✓ Seeded 7 settings
Database seeded successfully!
```

---

### STEP 7: Start the Development Server

```bash
npm run dev
```

**Expected output:**
```
> rest-express@1.0.0 dev
> tsx server/index.ts

Server running on http://localhost:5000
Database connected successfully
```

---

## 🌐 ACCESS YOUR WEBSITE

### Public Website:
- **Home**: http://localhost:5000/
- **About**: http://localhost:5000/about
- **Team**: http://localhost:5000/team
- **Products**: http://localhost:5000/products
- **Halotherapy**: http://localhost:5000/halotherapy
- **Contact**: http://localhost:5000/contact

### Admin Dashboard:
- **Dashboard**: http://localhost:5000/admin
- **Products Admin**: http://localhost:5000/admin/products
- **Customers Admin**: http://localhost:5000/admin/customers
- **Orders Admin**: http://localhost:5000/admin/orders
- **Content Admin**: http://localhost:5000/admin/content
- **Settings Admin**: http://localhost:5000/admin/settings

---

## 🎨 CUSTOMIZATION GUIDE

### Change Branding Colors:

Edit `client/src/index.css`:
```css
:root {
  /* Change these HSL values for your brand */
  --primary: 24 65% 45%;        /* Main brand color */
  --primary-foreground: 0 0% 98%; /* Text on primary */
  --accent: 24 45% 55%;          /* Accent color */
}
```

### Update Company Information:

**Option 1: Via Admin Dashboard**
1. Go to http://localhost:5000/admin/settings
2. Update company name, email, phone, address

**Option 2: Via Database**
```sql
UPDATE settings SET value = 'New Value' WHERE key = 'company_name';
```

### Add New Products:

**Via Admin Dashboard:**
1. Go to http://localhost:5000/admin/products
2. Click "Add Product"
3. Fill in details and save

**Via Code:**
Edit `server/seed.ts` and run `npm run db:seed`

### Modify Pages:

All pages are in `client/src/pages/`:
- `home.tsx` - Landing page
- `about.tsx` - Company story
- `team.tsx` - Leadership team
- `public-products.tsx` - Product showcase
- `halotherapy.tsx` - Wellness info
- `contact.tsx` - Contact form

### Add New Features:

1. **Create API Endpoint**: Edit `server/routes.ts`
2. **Update Database Schema**: Edit `shared/schema.ts`
3. **Push Schema Changes**: `npm run db:push`
4. **Create Frontend Page**: Add file to `client/src/pages/`
5. **Register Route**: Edit `client/src/App.tsx`

---

## 🛠️ AVAILABLE NPM SCRIPTS

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Run production build
npm run db:push      # Sync database schema
npm run db:seed      # Seed database with sample data
npm run db:studio    # Open Drizzle Studio (DB GUI)
```

---

## 📁 PROJECT STRUCTURE

```
dr-abdul-phs/
├── client/                    # Frontend (React)
│   ├── src/
│   │   ├── pages/            # All page components
│   │   │   ├── home.tsx
│   │   │   ├── about.tsx
│   │   │   ├── products.tsx (admin)
│   │   │   ├── customers.tsx (admin)
│   │   │   ├── orders.tsx (admin)
│   │   │   ├── content.tsx (admin)
│   │   │   └── settings.tsx (admin)
│   │   ├── components/       # Reusable components
│   │   │   ├── navbar.tsx
│   │   │   ├── footer.tsx
│   │   │   ├── app-sidebar.tsx
│   │   │   └── ui/          # shadcn components
│   │   ├── lib/             # Utilities
│   │   ├── hooks/           # React hooks
│   │   └── index.css        # Global styles (customize colors here)
│   └── index.html
├── server/                   # Backend (Express)
│   ├── routes.ts            # API endpoints (20+ routes)
│   ├── storage.ts           # Database interface
│   ├── db.ts                # Database connection
│   ├── seed.ts              # Database seeding
│   └── index.ts             # Express server
├── shared/
│   └── schema.ts            # Database schema + Zod validation
├── attached_assets/         # Images and media files
├── .env                     # Environment variables (create this)
├── .env.example             # Environment template
├── package.json             # Dependencies
├── tailwind.config.ts       # Tailwind configuration
├── vite.config.ts           # Vite build configuration
└── drizzle.config.ts        # Database configuration
```

---

## 🔧 COMMON CUSTOMIZATIONS

### 1. Change Company Logo:

Replace `attached_assets/company logo_*.jpg` with your logo, then update:
```tsx
// In client/src/components/navbar.tsx
<img src={logoUrl} alt="Dr Abdul PHS" />
```

### 2. Add Social Media Links:

Edit `client/src/components/footer.tsx`:
```tsx
<a href="https://facebook.com/yourpage">
  <Facebook className="h-5 w-5" />
</a>
```

### 3. Customize Product Categories:

Edit `client/src/pages/products.tsx` and update the category filters.

### 4. Change Email Recipients:

Contact form submissions save to database. To send emails:
1. Install nodemailer: `npm install nodemailer`
2. Edit `server/routes.ts` - add email logic to `/api/contact` endpoint

### 5. Add Authentication:

The project is configured for Replit Auth. For local development:
- Use passport-local (already installed)
- Implement login/logout in `server/routes.ts`
- Add protected routes middleware

---

## 🗄️ DATABASE MANAGEMENT

### View Database (Drizzle Studio):

```bash
npm run db:studio
```
Opens at https://local.drizzle.studio

### Direct SQL Access:

```bash
psql -U postgres -d drabdulphs

# View all products
SELECT * FROM products;

# View all customers
SELECT * FROM customers;

# View settings
SELECT * FROM settings;
```

### Reset Database:

```bash
# Drop all data
psql -U postgres -c "DROP DATABASE drabdulphs;"
psql -U postgres -c "CREATE DATABASE drabdulphs;"

# Recreate schema and seed
npm run db:push
npm run db:seed
```

---

## 🐛 TROUBLESHOOTING

### Port 5000 Already in Use:

```bash
# Find process using port 5000
# Windows:
netstat -ano | findstr :5000

# Mac/Linux:
lsof -i :5000

# Kill the process or change port in .env
PORT=3000
```

### Database Connection Errors:

1. **Check PostgreSQL is running:**
   ```bash
   # Windows: Check Services
   # Mac: brew services list
   # Linux: sudo systemctl status postgresql
   ```

2. **Verify credentials in `.env`**
3. **Check DATABASE_URL format:**
   ```
   postgresql://username:password@host:port/database
   ```

### Module Not Found Errors:

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors:

```bash
# Clear Vite cache
rm -rf dist .vite
npm run build
```

### Database Schema Out of Sync:

```bash
npm run db:push -- --force
```

---

## 📦 DEPLOYMENT OPTIONS

### Option 1: Deploy to Replit
- Follow DEPLOYMENT_GUIDE.md
- Easiest option with automatic HTTPS

### Option 2: Deploy to Heroku
1. Install Heroku CLI
2. `heroku create dr-abdul-phs`
3. Add Heroku PostgreSQL
4. `git push heroku main`

### Option 3: Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. `vercel login`
3. `vercel --prod`

### Option 4: Deploy to VPS (DigitalOcean, AWS, etc.)
1. Set up Ubuntu server
2. Install Node.js + PostgreSQL
3. Clone repository
4. Set up Nginx reverse proxy
5. Use PM2 for process management

---

## 🔐 SECURITY BEST PRACTICES

1. **Never commit `.env` to Git**
   ```bash
   # .gitignore already includes .env
   ```

2. **Use strong SESSION_SECRET**
   ```bash
   openssl rand -hex 32
   ```

3. **For production:**
   - Enable HTTPS
   - Set NODE_ENV=production
   - Use environment variable management
   - Regular database backups

---

## 📚 USEFUL RESOURCES

- **React Docs**: https://react.dev/
- **Express Docs**: https://expressjs.com/
- **Drizzle ORM**: https://orm.drizzle.team/
- **Tailwind CSS**: https://tailwindcss.com/
- **shadcn/ui**: https://ui.shadcn.com/
- **PostgreSQL Docs**: https://www.postgresql.org/docs/

---

## 💡 TIPS FOR DEVELOPMENT

1. **Use React DevTools** - Browser extension for debugging
2. **Enable Hot Reload** - Automatic with Vite
3. **Database Backups** - Use pg_dump regularly
4. **Version Control** - Commit changes frequently
5. **Test Locally First** - Before deploying to production

---

## 🆘 GETTING HELP

### Check Logs:
```bash
# View server logs
npm run dev

# Check database logs (Linux/Mac)
tail -f /var/log/postgresql/postgresql-*.log
```

### Common Issues:
1. Port conflicts → Change PORT in .env
2. Database errors → Check PostgreSQL status
3. Build failures → Clear cache: `rm -rf dist node_modules`
4. Import errors → Check file paths and aliases

---

## ✅ SETUP CHECKLIST

Before you start customizing:

- [ ] Node.js installed (v20+)
- [ ] PostgreSQL installed and running
- [ ] Project downloaded/cloned
- [ ] Dependencies installed (`npm install`)
- [ ] `.env` file created and configured
- [ ] Database created
- [ ] Schema pushed (`npm run db:push`)
- [ ] Database seeded (`npm run db:seed`)
- [ ] Dev server running (`npm run dev`)
- [ ] Website accessible at http://localhost:5000
- [ ] Admin dashboard accessible at http://localhost:5000/admin

---

## 🎉 YOU'RE READY TO CUSTOMIZE!

Your Dr Abdul PHS LLC website is now running locally. You have full access to:
- ✅ Complete source code
- ✅ Database with sample data
- ✅ Admin dashboard
- ✅ All 20+ API endpoints
- ✅ Responsive design system

Start customizing and make it your own! 🚀

---

**Questions or Issues?**
- Check the troubleshooting section above
- Review the code comments in each file
- Consult the official documentation for each technology

**Happy Coding!** 💻
