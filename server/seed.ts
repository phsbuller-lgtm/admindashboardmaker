import { storage } from "./storage";

// Using relative paths that will work when served by Vite
const saltJarUrl = "/attached_assets/generated_images/himalayan_pink_salt_jar.png";
const saltLampUrl = "/attached_assets/generated_images/himalayan_salt_lamp_product.png";
const cookingBlockUrl = "/attached_assets/generated_images/salt_cooking_block_product.png";
const bathCrystalsUrl = "/attached_assets/generated_images/salt_bath_crystals_product.png";
const saltCrystalsUrl = "/attached_assets/generated_images/pink_salt_crystals_closeup.png";
const executiveUrl = "/attached_assets/generated_images/male_executive_headshot.png";
const professionalUrl = "/attached_assets/generated_images/male_professional_headshot.png";

async function seed() {
  console.log("Seeding database...");

  try {
    // Seed Products
    const products = [
      {
        name: "Himalayan Pink Salt - Edible",
        category: "Edible",
        price: "12.99",
        stock: 150,
        description: "Pure, unprocessed Himalayan pink salt crystals rich in 84 essential minerals. Perfect for cooking and seasoning.",
        imageUrl: saltJarUrl,
        features: ["100% Natural", "No Additives", "Rich in Minerals"]
      },
      {
        name: "Pink Salt Lamp - Medium",
        category: "Lamps",
        price: "45.00",
        stock: 85,
        description: "Hand-carved Himalayan salt lamps that create a warm, soothing ambiance while naturally purifying the air.",
        imageUrl: saltLampUrl,
        features: ["Air Purification", "Ambient Lighting", "Handcrafted"]
      },
      {
        name: "Salt Cooking Block",
        category: "Cooking",
        price: "35.00",
        stock: 42,
        description: "Premium cooking blocks for grilling, chilling, and serving. Naturally antimicrobial and imparts subtle flavor.",
        imageUrl: cookingBlockUrl,
        features: ["Heat Resistant", "Antimicrobial", "Reusable"]
      },
      {
        name: "Bath & Spa Crystals",
        category: "Spa",
        price: "28.00",
        stock: 120,
        description: "Therapeutic bath salts and spa crystals for relaxation, skin rejuvenation, and mineral therapy.",
        imageUrl: bathCrystalsUrl,
        features: ["Skin Health", "Relaxation", "Detoxifying"]
      },
      {
        name: "Himalayan Pink Salt - Fine",
        category: "Edible",
        price: "9.99",
        stock: 200,
        description: "Finely ground Himalayan pink salt perfect for table use and everyday cooking.",
        imageUrl: saltJarUrl,
        features: ["Fine Grain", "Table Ready", "Premium Quality"]
      },
      {
        name: "Salt Lamp - Large",
        category: "Lamps",
        price: "65.00",
        stock: 35,
        description: "Large statement piece salt lamp for spacious rooms. Creates beautiful ambient lighting.",
        imageUrl: saltLampUrl,
        features: ["Large Size", "Statement Piece", "Premium Quality"]
      },
      {
        name: "Halotherapy Crystals",
        category: "Wellness",
        price: "120.00",
        stock: 75,
        description: "Premium grade salt crystals specifically designed for halotherapy rooms and wellness centers.",
        imageUrl: saltCrystalsUrl,
        features: ["Medical Grade", "Respiratory Health", "Professional Use"]
      },
    ];

    console.log("Seeding products...");
    for (const product of products) {
      await storage.createProduct(product);
    }
    console.log(`✓ Created ${products.length} products`);

    // Seed Team Members
    const teamMembers = [
      {
        name: "Dr. Abdul Rasheed",
        role: "CEO & Founder",
        bio: "As Founder and Chairman of The Crystal Legacy, Dr. Abdul Rasheed is honored to represent Pakistan's mineral treasures on the global stage. His vision includes establishing world-class Halotherapy Centers, beginning with San Francisco, California, positioning Pakistan as a leader in mineral-based wellness innovation.",
        message: "Our journey is not just about salt — it is about legacy, dignity, and impact.",
        imageUrl: executiveUrl,
        email: "drabdul@drabdulphs.com",
        displayOrder: 1
      },
      {
        name: "Rafique Ahmed Buller",
        role: "Lead Director - Pakistan",
        bio: "Founding Strategic & Lead Director for Dr Abdul PHS LLC USA in Pakistan, carrying the responsibility of transforming Pakistan's mineral heritage into a global force for wellness, prosperity, and cultural pride. In partnership with PMDC, shaping a future where Khewra treasures become a worldwide wellness revolution.",
        message: "Minerals for Wellness, Legacy for Generations.",
        imageUrl: professionalUrl,
        email: "rafique@drabdulphs.com",
        displayOrder: 2
      },
      {
        name: "Malik Nadeem",
        role: "Director Sales & Marketing - Pakistan",
        bio: "A visionary marketing strategist with a Master's in Mass Communication, Malik Nadeem combines academic excellence with entrepreneurial instinct. His deep knowledge of Pink Himalayan Salt stems from years of field research and hands-on experience in production, quality control, and packaging innovation.",
        imageUrl: professionalUrl,
        email: "malik@drabdulphs.com",
        displayOrder: 3
      },
      {
        name: "Naeem Khalid",
        role: "Director",
        bio: "CEO of Blueocean Tech Impax (Pvt.) Limited with over 25 years of distinguished experience across law, education, real estate, energy, and international business management. He contributes to advancing global wellness initiatives through mineral-based innovation and halotherapy centers.",
        imageUrl: executiveUrl,
        email: "naeem@drabdulphs.com",
        displayOrder: 4
      },
      {
        name: "Mazhar Hussain",
        role: "Director",
        bio: "Director of Blueocean Tech Impax (Pvt.) Limited with over 15 years of experience in import/export, supply chain management, sales, and marketing. He supports Dr Abdul PHS LLC USA's mission of promoting wellness and mineral-based innovation on a global scale.",
        imageUrl: professionalUrl,
        email: "mazhar@drabdulphs.com",
        displayOrder: 5
      },
      {
        name: "Fahd Rasheed",
        role: "Director of Sales & Marketing - USA",
        bio: "An accomplished businessman with more than 12 years of progressive experience in the United States market. Fahd plays a pivotal role in developing brand identity, building customer trust, and expanding the market presence of Khewra Pink Himalayan Salt products across the USA.",
        imageUrl: executiveUrl,
        email: "fahd@drabdulphs.com",
        displayOrder: 6
      },
    ];

    console.log("Seeding team members...");
    for (const member of teamMembers) {
      await storage.createTeamMember(member);
    }
    console.log(`✓ Created ${teamMembers.length} team members`);

    // Seed Settings
    const settings = [
      { key: "company_name", value: "Dr Abdul PHS LLC" },
      { key: "company_email", value: "info@drabdulphs.com" },
      { key: "company_phone_usa", value: "+1 (555) 000-0000" },
      { key: "company_phone_pakistan", value: "+92 (XXX) XXX-XXXX" },
      { key: "company_address", value: "San Francisco, California, United States" },
      { key: "company_tagline", value: "Khewra's Pure Gift to the World" },
      { key: "company_mission", value: "To supply pure Himalayan salt worldwide with transparency, sustainability, and educational awareness — while building a global network of halotherapy centers that directly contribute to Pakistan's economic growth and international recognition." },
    ];

    console.log("Seeding settings...");
    for (const setting of settings) {
      await storage.createOrUpdateSetting(setting);
    }
    console.log(`✓ Created ${settings.length} settings`);

    // Seed Sample Customers
    const customers = [
      {
        name: "Wellness Spa Inc.",
        email: "orders@wellnessspa.com",
        phone: "+1-555-123-4567",
        company: "Wellness Spa Inc.",
        address: "123 Spa Avenue, Los Angeles, CA",
        type: "B2B"
      },
      {
        name: "Natural Foods Market",
        email: "purchasing@naturalfoods.com",
        phone: "+1-555-987-6543",
        company: "Natural Foods Market",
        address: "456 Organic St, San Francisco, CA",
        type: "B2B"
      },
      {
        name: "Sarah Johnson",
        email: "sarah.j@email.com",
        phone: "+1-555-456-7890",
        company: "",
        address: "789 Main St, New York, NY",
        type: "B2C"
      },
    ];

    console.log("Seeding customers...");
    for (const customer of customers) {
      await storage.createCustomer(customer);
    }
    console.log(`✓ Created ${customers.length} customers`);

    console.log("\n✅ Database seeded successfully!");
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    throw error;
  }
}

// Run the seed function
seed()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
