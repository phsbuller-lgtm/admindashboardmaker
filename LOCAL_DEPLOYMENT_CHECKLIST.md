# ✅ Local Deployment Checklist
## Step-by-Step Guide to Download and Run Your Website Locally

Follow this checklist to get your Dr Abdul PHS LLC website running on your local computer.

---

## 📥 PHASE 1: DOWNLOAD PROJECT (5 minutes)

### Option A: Download from Replit (Easiest)
- [ ] In Replit, click the **three dots menu** (⋮) in file tree
- [ ] Select **"Download as zip"**
- [ ] Save to your computer (usually goes to Downloads folder)
- [ ] Extract the zip file to a folder like `C:\Projects\dr-abdul-phs` (Windows) or `~/Projects/dr-abdul-phs` (Mac/Linux)
- [ ] Verify all files extracted (should be ~50-100 MB)

### Option B: Using Git
- [ ] Get Git URL from Replit's Version Control tab
- [ ] Open Terminal/Command Prompt
- [ ] Run: `git clone <replit-git-url> dr-abdul-phs`
- [ ] Navigate into folder: `cd dr-abdul-phs`

**✅ Checkpoint:** You should see folders like `client/`, `server/`, `shared/`, and files like `package.json`

---

## 🔧 PHASE 2: INSTALL PREREQUISITES (15 minutes)

### Install Node.js
- [ ] Go to https://nodejs.org/
- [ ] Download LTS version (v20 or higher)
- [ ] Run installer (accept all defaults)
- [ ] Verify installation: Open terminal and run `node --version`
- [ ] Should show: `v20.x.x` or higher

### Install PostgreSQL
#### Windows:
- [ ] Download from https://www.postgresql.org/download/windows/
- [ ] Run installer
- [ ] Set password for `postgres` user (write it down!)
- [ ] Use default port: 5432
- [ ] Verify: Open Command Prompt, run `psql --version`

#### Mac:
- [ ] Install Homebrew if not installed: `/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"`
- [ ] Run: `brew install postgresql@15`
- [ ] Run: `brew services start postgresql@15`
- [ ] Verify: `psql --version`

#### Linux (Ubuntu/Debian):
- [ ] Run: `sudo apt update`
- [ ] Run: `sudo apt install postgresql postgresql-contrib`
- [ ] Run: `sudo systemctl start postgresql`
- [ ] Verify: `psql --version`

### Install Code Editor (Optional but Recommended)
- [ ] Download VS Code from https://code.visualstudio.com/
- [ ] Install it
- [ ] Open your project folder in VS Code

**✅ Checkpoint:** 
- Run `node --version` → Should show v20+
- Run `psql --version` → Should show v14+

---

## 💾 PHASE 3: SET UP DATABASE (10 minutes)

### Create Database

#### Windows (Command Prompt):
```cmd
psql -U postgres
# Enter password when prompted

CREATE DATABASE drabdulphs;
\q
```

#### Mac/Linux (Terminal):
```bash
# For Mac (if using homebrew)
psql postgres

# For Linux
sudo -u postgres psql

# Then run
CREATE DATABASE drabdulphs;
\q
```

**✅ Checkpoint:** Database `drabdulphs` created successfully

---

## ⚙️ PHASE 4: CONFIGURE PROJECT (10 minutes)

### Navigate to Project Folder
```bash
# Open Terminal/Command Prompt
cd path/to/dr-abdul-phs
# Example: cd C:\Projects\dr-abdul-phs
```

### Install Dependencies
```bash
npm install
```
**Wait 1-2 minutes** - This installs ~500 packages

**✅ Checkpoint:** 
- Should see "added 500+ packages"
- No error messages

### Configure Environment Variables
```bash
# Copy the example file
cp .env.example .env
```

**Windows users:** If `cp` doesn't work:
- Open file explorer
- Navigate to project folder
- Copy `.env.example`
- Paste as `.env`

### Edit .env File

Open `.env` file in text editor and update:

```env
# Change these values:
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/drabdulphs
PGPASSWORD=YOUR_PASSWORD

# Generate random secret (or use any long random string)
SESSION_SECRET=change-this-to-something-random-and-long
```

**Replace:**
- `YOUR_PASSWORD` → Your PostgreSQL password (from Phase 2)
- `SESSION_SECRET` → Any random string (at least 32 characters)

**Generate secure secret:**
```bash
# In terminal
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
# Copy the output and use as SESSION_SECRET
```

**✅ Checkpoint:** `.env` file exists and has correct database password

---

## 🗄️ PHASE 5: INITIALIZE DATABASE (5 minutes)

### Push Database Schema
```bash
npm run db:push
```

**Expected output:**
```
✓ Schema pushed successfully
```

**If you see errors:**
```bash
# Try force mode
npm run db:push -- --force
```

### Seed Database with Sample Data
```bash
npm run db:seed
```

**Expected output:**
```
✓ Seeded 7 products
✓ Seeded 6 team members
✓ Seeded 3 customers
✓ Seeded 7 settings
Database seeded successfully!
```

**✅ Checkpoint:** 
- No errors in output
- Database now has sample data

---

## 🚀 PHASE 6: START DEVELOPMENT SERVER (2 minutes)

### Start the Server
```bash
npm run dev
```

**Expected output:**
```
> rest-express@1.0.0 dev
> tsx server/index-dev.ts

Server running on http://localhost:5000
Database connected successfully
```

**✅ Checkpoint:** 
- Server running without errors
- No database connection errors

---

## 🌐 PHASE 7: ACCESS YOUR WEBSITE (1 minute)

### Open in Browser

Open your web browser and visit:

#### Public Pages:
- [ ] **Home**: http://localhost:5000/
- [ ] **About**: http://localhost:5000/about
- [ ] **Team**: http://localhost:5000/team
- [ ] **Products**: http://localhost:5000/products
- [ ] **Halotherapy**: http://localhost:5000/halotherapy
- [ ] **Contact**: http://localhost:5000/contact

#### Admin Dashboard:
- [ ] **Dashboard**: http://localhost:5000/admin
- [ ] **Products Admin**: http://localhost:5000/admin/products
- [ ] **Customers Admin**: http://localhost:5000/admin/customers
- [ ] **Orders Admin**: http://localhost:5000/admin/orders
- [ ] **Content Admin**: http://localhost:5000/admin/content
- [ ] **Settings Admin**: http://localhost:5000/admin/settings

**✅ Checkpoint:** 
- All pages load without errors
- Can see products in the catalog
- Can view team members
- Admin dashboard shows statistics

---

## 🧪 PHASE 8: TEST FUNCTIONALITY (5 minutes)

### Test Admin Features

#### Test Product Management:
- [ ] Go to http://localhost:5000/admin/products
- [ ] Click "Add Product"
- [ ] Fill in product details
- [ ] Click "Add Product" button
- [ ] Verify new product appears in list
- [ ] Edit a product
- [ ] Delete a test product

#### Test Contact Form:
- [ ] Go to http://localhost:5000/contact
- [ ] Fill in contact form
- [ ] Click "Send Message"
- [ ] Should see success message
- [ ] Go to database to verify (optional)

#### Test Settings:
- [ ] Go to http://localhost:5000/admin/settings
- [ ] Update company name
- [ ] Click "Save Settings"
- [ ] Refresh home page
- [ ] Verify company name updated

**✅ Checkpoint:** 
- Can add/edit/delete products
- Contact form works
- Settings can be updated

---

## 🎉 SUCCESS!

If all checkpoints passed, your website is running locally!

### What You Have Now:
✅ Complete website with all pages  
✅ Fully functional admin dashboard  
✅ PostgreSQL database with sample data  
✅ All 20+ API endpoints working  
✅ Responsive design  
✅ Dark mode support  
✅ Ready for customization  

---

## 🎨 NEXT STEPS: CUSTOMIZE

Now that it's running, you can:

1. **Change Colors**: Edit `client/src/index.css`
2. **Update Content**: Use admin dashboard or edit page files
3. **Add Features**: See `CUSTOMIZATION_GUIDE.md`
4. **Add Products**: Use admin at http://localhost:5000/admin/products
5. **Modify Design**: Edit files in `client/src/pages/`

**Read these guides:**
- `LOCAL_SETUP.md` - Detailed setup information
- `CUSTOMIZATION_GUIDE.md` - How to customize everything
- `README.md` - Project overview

---

## 🆘 TROUBLESHOOTING

### Server Won't Start

**Error: "Port 5000 already in use"**
```bash
# Option 1: Kill process on port 5000
# Windows:
netstat -ano | findstr :5000
# Note the PID, then:
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:5000 | xargs kill

# Option 2: Change port
# Edit .env file:
PORT=3000
# Restart server
```

**Error: "Database connection failed"**
1. Check PostgreSQL is running
2. Verify password in `.env` is correct
3. Make sure database `drabdulphs` exists
4. Check `DATABASE_URL` format in `.env`

### Installation Issues

**Error: "npm command not found"**
- Node.js not installed or not in PATH
- Reinstall Node.js
- Restart terminal after installation

**Error: "psql command not found"**
- PostgreSQL not installed or not in PATH
- Add PostgreSQL to system PATH
- Windows: Add `C:\Program Files\PostgreSQL\15\bin` to PATH
- Restart terminal

### Database Issues

**Error: "relation does not exist"**
```bash
# Reset database
npm run db:push -- --force
npm run db:seed
```

**Error: "password authentication failed"**
- Wrong password in `.env`
- Check PGPASSWORD value
- Try logging into psql manually to verify

### Build Issues

**Error: "Module not found"**
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## 📞 STILL NEED HELP?

1. **Check Full Documentation**:
   - Read `LOCAL_SETUP.md` for detailed instructions
   - Check `README.md` for project overview
   
2. **Common Solutions**:
   - Restart your computer
   - Make sure all prerequisites installed
   - Check you're in correct folder
   - Verify `.env` file exists and is configured

3. **Verify Installation**:
   ```bash
   node --version   # Should be v20+
   psql --version   # Should be v14+
   npm --version    # Should be 9+
   ```

---

## ✅ FINAL CHECKLIST

Before you start customizing, verify:

- [ ] Node.js v20+ installed
- [ ] PostgreSQL v14+ installed and running
- [ ] Project downloaded and extracted
- [ ] `npm install` completed successfully
- [ ] `.env` file created with correct database password
- [ ] Database `drabdulphs` created
- [ ] `npm run db:push` completed without errors
- [ ] `npm run db:seed` added sample data
- [ ] `npm run dev` starts server successfully
- [ ] http://localhost:5000 loads in browser
- [ ] All public pages accessible
- [ ] Admin dashboard at http://localhost:5000/admin works
- [ ] Can add/edit products in admin
- [ ] Contact form submits successfully

---

**🎊 Congratulations!**

Your Dr Abdul PHS LLC website is now running locally on your computer!

You have complete control to customize:
- Content and design
- Products and services
- Colors and branding
- Features and functionality

**Happy customizing!** 🚀

---

*Total Setup Time: ~45-60 minutes (including downloads)*
