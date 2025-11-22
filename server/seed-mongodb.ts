import dotenv from 'dotenv';
import connectDatabase from './config/database';
import Product from './models/Product';
import Customer from './models/Customer';
import TeamMember from './models/TeamMember';
import Setting from './models/Setting';
import Content from './models/Content';

dotenv.config();

const seedProducts = async () => {
  const products = [
    {
      name: 'Fine Edible Pink Salt',
      category: 'Edible Salt',
      price: '12.99',
      stock: 150,
      description: 'Premium fine-ground Himalayan pink salt, perfect for everyday cooking and table use. Rich in minerals and trace elements.',
      imageUrl: '/attached_assets/generated_images/himalayan_pink_salt_jar.png',
    },
    {
      name: 'Coarse Edible Pink Salt',
      category: 'Edible Salt',
      price: '14.99',
      stock: 120,
      description: 'Coarse-grain Himalayan pink salt ideal for grinders and gourmet cooking. Contains 84 trace minerals.',
      imageUrl: '/attached_assets/generated_images/himalayan_pink_salt_jar.png',
    },
    {
      name: 'Himalayan Salt Lamp',
      category: 'Salt Lamps',
      price: '45.00',
      stock: 80,
      description: 'Hand-carved pink salt lamp from Khewra mines. Creates warm ambiance and natural air purification.',
      imageUrl: '/attached_assets/generated_images/himalayan_salt_lamp_product-2.png',
    },
    {
      name: 'Salt Cooking Block',
      category: 'Cooking',
      price: '38.00',
      stock: 60,
      description: 'Large pink salt block for cooking, grilling, and serving. Imparts subtle flavor and minerals to food.',
      imageUrl: '/attached_assets/generated_images/salt_cooking_block_product.png',
    },
    {
      name: 'Salt Bath Crystals',
      category: 'Spa Products',
      price: '22.00',
      stock: 100,
      description: 'Therapeutic bath salt crystals for relaxation and skin nourishment. Detoxifies and soothes muscles.',
      imageUrl: '/attached_assets/generated_images/salt_bath_crystals_product.png',
    },
    {
      name: 'Bulk Wholesale Salt',
      category: 'Wholesale',
      price: '299.00',
      stock: 50,
      description: '50kg bulk wholesale Himalayan pink salt for businesses and bulk buyers. Premium quality at wholesale prices.',
      imageUrl: '/attached_assets/generated_images/himalayan_salt_product_collection.png',
    },
    {
      name: 'Halotherapy Crystals',
      category: 'Wellness',
      price: '120.00',
      stock: 75,
      description: 'Premium grade salt crystals specifically designed for halotherapy rooms and wellness centers.',
      imageUrl: '/attached_assets/generated_images/pink_salt_crystals_closeup.png',
    },
  ];

  await Product.deleteMany({});
  const createdProducts = await Product.insertMany(products);
  console.log(`✓ Seeded ${createdProducts.length} products`);
};

const seedTeamMembers = async () => {
  const teamMembers = [
    {
      name: 'Dr. Abdul Waheed',
      role: 'Founder & CEO',
      bio: 'Dr. Abdul Waheed brings over 30 years of experience in the salt mining industry. Born in Khewra, Pakistan, he has dedicated his life to bringing authentic Himalayan pink salt to global markets while maintaining traditional mining practices and quality standards.',
      imageUrl: '/attached_assets/generated_images/business_partnership_handshake.png',
      email: 'abdul.waheed@drabdulphs.com',
      linkedin: 'linkedin.com/in/drabdulwaheed',
    },
    {
      name: 'Sarah Mitchell',
      role: 'Chief Operating Officer',
      bio: 'Sarah leads our operational excellence initiatives across supply chain, logistics, and quality control. With an MBA from Stanford and 15 years in international trade, she ensures our products meet the highest standards from mine to market.',
      imageUrl: '/attached_assets/generated_images/business_partnership_handshake.png',
      email: 'sarah.mitchell@drabdulphs.com',
      linkedin: 'linkedin.com/in/sarahmitchell',
    },
    {
      name: 'James Rodriguez',
      role: 'Director of Sales',
      bio: 'James manages our B2B and B2C sales channels with expertise in wellness product distribution. His customer-first approach has helped establish Dr Abdul PHS as a trusted name in the premium salt industry.',
      imageUrl: '/attached_assets/generated_images/business_partnership_handshake.png',
      email: 'james.rodriguez@drabdulphs.com',
    },
    {
      name: 'Dr. Emily Chen',
      role: 'Wellness Consultant',
      bio: 'Dr. Chen is a certified naturopathic physician specializing in halotherapy and mineral wellness. She develops our therapeutic product lines and educates customers on the health benefits of Himalayan salt.',
      imageUrl: '/attached_assets/generated_images/business_partnership_handshake.png',
      email: 'emily.chen@drabdulphs.com',
    },
    {
      name: 'Michael OBrien',
      role: 'Supply Chain Manager',
      bio: 'Michael oversees our direct relationships with Khewra mine operators, ensuring ethical sourcing and authentic product origin. His logistics expertise guarantees timely delivery worldwide.',
      imageUrl: '/attached_assets/generated_images/business_partnership_handshake.png',
      email: 'michael.obrien@drabdulphs.com',
    },
    {
      name: 'Aisha Khan',
      role: 'Quality Assurance Director',
      bio: 'Aisha implements rigorous quality control protocols across all product lines. Her background in food science and mineral analysis ensures every product meets international safety and purity standards.',
      imageUrl: '/attached_assets/generated_images/business_partnership_handshake.png',
      email: 'aisha.khan@drabdulphs.com',
    },
  ];

  await TeamMember.deleteMany({});
  const createdTeam = await TeamMember.insertMany(teamMembers);
  console.log(`✓ Seeded ${createdTeam.length} team members`);
};

const seedCustomers = async () => {
  const customers = [
    {
      name: 'Wellness Spa & Resort',
      email: 'purchasing@wellnessspa.com',
      phone: '+1-555-0100',
      company: 'Wellness Spa Corporation',
      type: 'B2B' as const,
      address: '123 Spa Boulevard, Los Angeles, CA 90001',
    },
    {
      name: 'Natural Foods Market',
      email: 'buyer@naturalfoods.com',
      phone: '+1-555-0200',
      company: 'Natural Foods Market Chain',
      type: 'B2B' as const,
      address: '456 Organic Street, Portland, OR 97201',
    },
    {
      name: 'Jennifer Smith',
      email: 'jennifer.smith@email.com',
      phone: '+1-555-0300',
      type: 'B2C' as const,
      address: '789 Main Street, Austin, TX 78701',
    },
  ];

  await Customer.deleteMany({});
  const createdCustomers = await Customer.insertMany(customers);
  console.log(`✓ Seeded ${createdCustomers.length} customers`);
};

const seedSettings = async () => {
  const settings = [
    { key: 'company_name', value: 'Dr Abdul PHS LLC' },
    { key: 'company_email', value: 'info@drabdulphs.com' },
    { key: 'phone_primary', value: '+1-234-567-8900' },
    { key: 'phone_secondary', value: '+1-234-567-8901' },
    { key: 'address', value: '1234 Business Ave, Suite 100, San Francisco, CA 94102, USA' },
    { key: 'tagline', value: 'Premium Himalayan Pink Salt from Khewra Mines' },
    { key: 'established_year', value: '1995' },
  ];

  await Setting.deleteMany({});
  const createdSettings = await Setting.insertMany(settings);
  console.log(`✓ Seeded ${createdSettings.length} settings`);
};

const seedContent = async () => {
  const content = [
    {
      section: 'mission',
      title: 'Our Mission',
      content: 'To bring the purest Himalayan pink salt from the ancient Khewra mines to homes and businesses worldwide, promoting health, wellness, and authentic quality in every grain.',
    },
    {
      section: 'vision',
      title: 'Our Vision',
      content: 'To be the worlds most trusted source of premium Himalayan salt products, bridging the heritage of Khewra with modern wellness needs.',
    },
    {
      section: 'about',
      title: 'About Dr Abdul PHS',
      content: 'Founded by Dr. Abdul Waheed, our company has been sourcing premium Himalayan pink salt from the historic Khewra Salt Mines for over 25 years. We maintain direct relationships with mine operators to ensure authentic, high-quality products that meet international standards.',
    },
  ];

  await Content.deleteMany({});
  const createdContent = await Content.insertMany(content);
  console.log(`✓ Seeded ${createdContent.length} content sections`);
};

const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...\n');
    
    await connectDatabase();
    
    await seedProducts();
    await seedTeamMembers();
    await seedCustomers();
    await seedSettings();
    await seedContent();
    
    console.log('\n✅ Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
