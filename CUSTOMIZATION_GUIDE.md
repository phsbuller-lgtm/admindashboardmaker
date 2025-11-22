# 🎨 Customization Guide - Dr Abdul PHS LLC

## Complete Guide to Customizing Your Website

This guide helps you customize every aspect of your Dr Abdul PHS LLC website - from colors and branding to content and features.

---

## 🌈 BRANDING & COLORS

### Change Brand Colors

Edit `client/src/index.css`:

```css
:root {
  /* Primary Brand Color (main brown tone) */
  --primary: 24 65% 45%;           /* Change first number (0-360) for hue */
  --primary-foreground: 0 0% 98%;  /* Text on primary color */
  
  /* Accent Color (lighter brown) */
  --accent: 24 45% 55%;            /* Complementary accent */
  --accent-foreground: 24 10% 10%; /* Text on accent */
  
  /* Background Colors */
  --background: 0 0% 100%;         /* Page background (white) */
  --foreground: 24 10% 10%;        /* Main text color */
  
  /* Card Colors */
  --card: 0 0% 100%;               /* Card background */
  --card-foreground: 24 10% 10%;   /* Text on cards */
}

.dark {
  /* Dark mode versions of above */
  --background: 24 10% 10%;
  --foreground: 0 0% 98%;
  /* ... etc */
}
```

**Quick Color Changes:**
- **Change Hue** (first number): 0=red, 120=green, 240=blue, 24=brown
- **Change Saturation** (second number): 0%=gray, 100%=vibrant
- **Change Lightness** (third number): 0%=black, 100%=white

### Change Company Logo

1. **Replace the logo file:**
   ```bash
   # Place your logo in attached_assets/
   attached_assets/my-company-logo.png
   ```

2. **Update references:**
   ```tsx
   // client/src/components/navbar.tsx
   import logoUrl from "@assets/my-company-logo.png";
   ```

3. **Adjust logo size:**
   ```tsx
   <img 
     src={logoUrl} 
     alt="Company Name" 
     className="h-12 w-auto"  // Change h-12 to your preferred height
   />
   ```

---

## 📝 CONTENT CUSTOMIZATION

### Update Company Information

#### Via Admin Dashboard (Easiest):
1. Go to http://localhost:5000/admin/settings
2. Edit fields:
   - Company Name
   - Email Address
   - Phone Numbers
   - Physical Address
   - Tagline/Slogan
3. Click "Save Settings"

#### Via Database:
```sql
UPDATE settings SET value = 'New Company Name' WHERE key = 'company_name';
UPDATE settings SET value = 'info@newdomain.com' WHERE key = 'company_email';
UPDATE settings SET value = '+1-555-0123' WHERE key = 'phone_primary';
```

### Edit Page Content

#### Home Page (`client/src/pages/home.tsx`):

```tsx
// Hero Section
<h1>Your Custom Headline</h1>
<p>Your custom tagline or description</p>

// Mission Section
<h2>Your Mission Title</h2>
<p>Your mission statement...</p>

// Core Values
const coreValues = [
  {
    title: "Your Value 1",
    description: "Description of your value",
    icon: Shield  // Choose from lucide-react icons
  },
  // Add more values...
];
```

#### About Page (`client/src/pages/about.tsx`):

```tsx
// Company Story
<h2>Your Company Story Title</h2>
<p>Tell your unique story...</p>

// Why Choose Us Section
const reasons = [
  {
    title: "Your Reason 1",
    description: "Why customers choose you",
    icon: Award
  },
  // Add more reasons...
];
```

### Update Team Members

#### Via Admin Dashboard:
1. Go to http://localhost:5000/admin (future feature)
2. Add/Edit/Delete team members

#### Via Database Seeding:

Edit `server/seed.ts`:
```typescript
const teamMembers = [
  {
    id: randomUUID(),
    name: "Your Team Member",
    role: "Their Position",
    bio: "Their background and expertise...",
    imageUrl: "/path/to/photo.jpg",
    email: "member@company.com",
    linkedin: "linkedin.com/in/profile"
  },
  // Add more team members
];
```

Then run:
```bash
npm run db:seed
```

---

## 🛍️ PRODUCT MANAGEMENT

### Add Products via Admin Dashboard:

1. **Go to Products Admin:**
   http://localhost:5000/admin/products

2. **Click "Add Product"**

3. **Fill in details:**
   - Product Name
   - Category (Edible Salt, Lamps, Wellness, Spa, Cooking, Wholesale, Halotherapy)
   - Price
   - Stock quantity
   - Description

4. **Add Product Image:**
   - Place image in `attached_assets/`
   - Reference in imageUrl field

### Add Products via Code:

Edit `server/seed.ts`:
```typescript
const products = [
  {
    id: randomUUID(),
    name: "Your Product Name",
    category: "Your Category",
    price: "29.99",
    stock: 100,
    description: "Detailed product description...",
    imageUrl: "/assets/your-product-image.png"
  },
  // Add more products
];
```

### Product Categories:

Default categories:
- Edible Salt
- Salt Lamps
- Wellness
- Spa Products
- Cooking
- Wholesale
- Halotherapy

**To add new categories:**
1. Update category filter in `client/src/pages/public-products.tsx`
2. Update category options in `client/src/pages/products.tsx` (admin)
3. Update validation in `shared/schema.ts`

---

## 🎯 FEATURE CUSTOMIZATION

### Add New Page

1. **Create page file:**
   ```tsx
   // client/src/pages/new-page.tsx
   export default function NewPage() {
     return (
       <div className="container mx-auto px-4 py-8">
         <h1 className="text-4xl font-bold">New Page Title</h1>
         <p>Page content...</p>
       </div>
     );
   }
   ```

2. **Register route:**
   ```tsx
   // client/src/App.tsx
   import NewPage from "@/pages/new-page";
   
   function Router() {
     return (
       <Switch>
         <Route path="/" component={Home} />
         <Route path="/new-page" component={NewPage} />
         {/* ... other routes */}
       </Switch>
     );
   }
   ```

3. **Add to navigation:**
   ```tsx
   // client/src/components/navbar.tsx
   const navItems = [
     { name: "New Page", path: "/new-page" },
     // ... other items
   ];
   ```

### Add Contact Form Field

1. **Update schema:**
   ```typescript
   // shared/schema.ts
   export const contactSubmissions = pgTable("contact_submissions", {
     // ... existing fields
     company: text("company"),  // Add new field
   });
   ```

2. **Update form:**
   ```tsx
   // client/src/pages/contact.tsx
   <FormField
     control={form.control}
     name="company"
     render={({ field }) => (
       <FormItem>
         <FormLabel>Company</FormLabel>
         <FormControl>
           <Input placeholder="Your company" {...field} />
         </FormControl>
       </FormItem>
     )}
   />
   ```

3. **Push schema changes:**
   ```bash
   npm run db:push
   ```

### Enable Email Notifications

1. **Install nodemailer:**
   ```bash
   npm install nodemailer
   npm install --save-dev @types/nodemailer
   ```

2. **Configure email in `.env`:**
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password
   ```

3. **Add email service:**
   ```typescript
   // server/email.ts
   import nodemailer from 'nodemailer';
   
   export const transporter = nodemailer.createTransport({
     host: process.env.SMTP_HOST,
     port: Number(process.env.SMTP_PORT),
     auth: {
       user: process.env.SMTP_USER,
       pass: process.env.SMTP_PASS
     }
   });
   ```

4. **Send email on contact form:**
   ```typescript
   // server/routes.ts
   import { transporter } from './email';
   
   app.post("/api/contact", async (req, res) => {
     // ... save to database
     
     // Send email
     await transporter.sendMail({
       from: process.env.SMTP_USER,
       to: 'admin@company.com',
       subject: 'New Contact Form Submission',
       html: `<p>Name: ${data.name}</p>...`
     });
   });
   ```

---

## 🎨 DESIGN CUSTOMIZATION

### Change Typography

Edit `client/src/index.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=Your+Font&display=swap');

body {
  font-family: 'Your Font', sans-serif;
}

h1, h2, h3, h4, h5, h6 {
  font-family: 'Your Heading Font', serif;
}
```

### Adjust Spacing

```tsx
// Container padding
<div className="container mx-auto px-4 py-8">  // Increase py-8 to py-12 for more space

// Section spacing
<section className="py-16">  // Change to py-20 or py-24

// Card spacing
<Card className="p-6">  // Change to p-8 for more padding
```

### Modify Button Styles

```tsx
// Primary button
<Button variant="default">Click Me</Button>

// Other variants
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Delete</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>
```

### Change Border Radius

Edit `tailwind.config.ts`:
```typescript
module.exports = {
  theme: {
    extend: {
      borderRadius: {
        lg: '1rem',     // Change from default 0.5rem
        md: '0.75rem',  // Change from default 0.375rem
        sm: '0.5rem',   // Change from default 0.125rem
      }
    }
  }
}
```

---

## 📊 DASHBOARD CUSTOMIZATION

### Modify Admin Sidebar

Edit `client/src/components/app-sidebar.tsx`:
```tsx
const sidebarItems = [
  {
    title: "Your Custom Section",
    url: "/admin/custom",
    icon: YourIcon,
  },
  // Add/remove items
];
```

### Add New Admin Page

1. **Create admin page:**
   ```tsx
   // client/src/pages/admin/custom.tsx
   export default function CustomAdmin() {
     return (
       <div className="flex h-screen w-full">
         <AppSidebar />
         <main className="flex-1 overflow-auto p-8">
           <h1>Custom Admin Section</h1>
           {/* Your admin interface */}
         </main>
       </div>
     );
   }
   ```

2. **Add route:**
   ```tsx
   // client/src/App.tsx
   <Route path="/admin/custom" component={CustomAdmin} />
   ```

### Customize Dashboard Stats

Edit `client/src/pages/dashboard.tsx`:
```tsx
// Add new stat card
<Card>
  <CardHeader>
    <CardTitle>Your Custom Metric</CardTitle>
  </CardHeader>
  <CardContent>
    <div className="text-3xl font-bold">
      {yourData.length}
    </div>
  </CardContent>
</Card>
```

---

## 🔌 API CUSTOMIZATION

### Add New API Endpoint

1. **Define route:**
   ```typescript
   // server/routes.ts
   app.get("/api/your-endpoint", async (req, res) => {
     try {
       const data = await storage.yourMethod();
       res.json(data);
     } catch (error) {
       res.status(500).json({ message: "Error" });
     }
   });
   ```

2. **Add storage method:**
   ```typescript
   // server/storage.ts (IStorage interface)
   yourMethod(): Promise<YourType[]>;
   
   // server/storage.ts (DBStorage class)
   async yourMethod() {
     return await db.select().from(yourTable);
   }
   ```

3. **Use in frontend:**
   ```tsx
   const { data } = useQuery({
     queryKey: ['/api/your-endpoint'],
   });
   ```

### Modify Existing Endpoints

Edit `server/routes.ts`:
```typescript
// Add validation
app.post("/api/products", async (req, res) => {
  // Add custom validation
  if (!req.body.customField) {
    return res.status(400).json({ 
      message: "Custom field required" 
    });
  }
  
  // ... rest of logic
});
```

---

## 🗄️ DATABASE CUSTOMIZATION

### Add New Table

1. **Define schema:**
   ```typescript
   // shared/schema.ts
   export const yourTable = pgTable("your_table", {
     id: varchar("id").primaryKey(),
     name: text("name").notNull(),
     description: text("description"),
     createdAt: timestamp("created_at").defaultNow(),
   });
   
   // Create Zod schemas
   export const insertYourTableSchema = createInsertSchema(yourTable);
   export type InsertYourTable = z.infer<typeof insertYourTableSchema>;
   export type YourTable = typeof yourTable.$inferSelect;
   ```

2. **Push to database:**
   ```bash
   npm run db:push
   ```

3. **Add to storage interface:**
   ```typescript
   // server/storage.ts
   interface IStorage {
     getYourItems(): Promise<YourTable[]>;
     createYourItem(data: InsertYourTable): Promise<YourTable>;
     // ... CRUD methods
   }
   ```

### Modify Existing Table

1. **Update schema:**
   ```typescript
   // shared/schema.ts
   export const products = pgTable("products", {
     // ... existing fields
     newField: text("new_field"),  // Add new field
   });
   ```

2. **Push changes:**
   ```bash
   npm run db:push --force
   ```

---

## 🔐 AUTHENTICATION CUSTOMIZATION

### Add Login System

1. **Create auth schema:**
   ```typescript
   // shared/schema.ts
   export const users = pgTable("users", {
     id: varchar("id").primaryKey(),
     email: text("email").notNull().unique(),
     passwordHash: text("password_hash").notNull(),
     role: text("role").default("user"),
   });
   ```

2. **Add auth routes:**
   ```typescript
   // server/routes.ts
   import bcrypt from 'bcrypt';
   
   app.post("/api/auth/register", async (req, res) => {
     const { email, password } = req.body;
     const hash = await bcrypt.hash(password, 10);
     // ... create user
   });
   
   app.post("/api/auth/login", async (req, res) => {
     // ... verify credentials
     req.session.userId = user.id;
   });
   ```

3. **Protect admin routes:**
   ```typescript
   // server/middleware/auth.ts
   export function requireAuth(req, res, next) {
     if (!req.session.userId) {
       return res.status(401).json({ message: "Unauthorized" });
     }
     next();
   }
   
   // Use in routes
   app.get("/api/admin/*", requireAuth, (req, res) => {
     // ... admin logic
   });
   ```

---

## 🎁 ADVANCED CUSTOMIZATIONS

### Add Search Functionality

```tsx
// Client-side search
const [searchQuery, setSearchQuery] = useState("");

const filteredProducts = products?.filter(p => 
  p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
  p.description.toLowerCase().includes(searchQuery.toLowerCase())
);

<Input
  placeholder="Search products..."
  value={searchQuery}
  onChange={(e) => setSearchQuery(e.target.value)}
/>
```

### Add Pagination

```tsx
const [page, setPage] = useState(1);
const itemsPerPage = 12;

const paginatedProducts = products?.slice(
  (page - 1) * itemsPerPage,
  page * itemsPerPage
);

<Button onClick={() => setPage(page - 1)} disabled={page === 1}>
  Previous
</Button>
<Button onClick={() => setPage(page + 1)}>
  Next
</Button>
```

### Add Image Upload

1. **Install multer:**
   ```bash
   npm install multer
   npm install --save-dev @types/multer
   ```

2. **Configure upload:**
   ```typescript
   // server/upload.ts
   import multer from 'multer';
   
   const storage = multer.diskStorage({
     destination: 'attached_assets/uploads/',
     filename: (req, file, cb) => {
       cb(null, Date.now() + '-' + file.originalname);
     }
   });
   
   export const upload = multer({ storage });
   ```

3. **Add upload route:**
   ```typescript
   // server/routes.ts
   import { upload } from './upload';
   
   app.post("/api/upload", upload.single('image'), (req, res) => {
     res.json({ path: req.file.path });
   });
   ```

---

## 🚀 PERFORMANCE OPTIMIZATIONS

### Enable Image Optimization

```tsx
// Use lazy loading
<img 
  src={imageUrl} 
  alt="Product" 
  loading="lazy"  // Add this
/>

// Use modern formats
// Convert images to WebP for better compression
```

### Code Splitting

```tsx
// Use React.lazy for large components
const Dashboard = lazy(() => import('@/pages/dashboard'));

// Wrap with Suspense
<Suspense fallback={<div>Loading...</div>}>
  <Dashboard />
</Suspense>
```

### Database Indexing

```typescript
// Add indexes in schema
export const products = pgTable("products", {
  // ... fields
}, (table) => ({
  categoryIdx: index("category_idx").on(table.category),
  nameIdx: index("name_idx").on(table.name),
}));
```

---

## ✅ CUSTOMIZATION CHECKLIST

Before going live, customize:

- [ ] Brand colors in `index.css`
- [ ] Company logo
- [ ] Company information (name, email, phone, address)
- [ ] Home page hero section
- [ ] About page content
- [ ] Team member profiles
- [ ] Product catalog
- [ ] Contact form fields
- [ ] Footer links and social media
- [ ] Meta tags for SEO
- [ ] Favicon
- [ ] Email notifications (if needed)
- [ ] Authentication (if needed)

---

## 🎓 BEST PRACTICES

1. **Test Locally First** - Always test changes on localhost
2. **Use Version Control** - Commit changes regularly
3. **Keep Backups** - Back up database before major changes
4. **Document Changes** - Comment your custom code
5. **Mobile First** - Test on mobile devices
6. **Performance** - Optimize images and code
7. **Security** - Validate all user inputs
8. **Accessibility** - Use semantic HTML and ARIA labels

---

## 📚 NEED MORE HELP?

- **Code Comments**: Read inline comments in source files
- **Component Library**: Check shadcn/ui documentation
- **React Docs**: https://react.dev/
- **Tailwind Docs**: https://tailwindcss.com/
- **Database Guide**: Drizzle ORM docs

---

**Happy Customizing!** 🎨

Your Dr Abdul PHS LLC website is fully customizable. Make it uniquely yours!
