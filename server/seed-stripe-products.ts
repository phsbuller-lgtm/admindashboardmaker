import { getUncachableStripeClient } from './stripeClient';
import 'dotenv/config';

async function createStripeProducts() {
  try {
    const stripe = await getUncachableStripeClient();
    console.log('Creating Stripe products...\n');

    const products = [
      {
        name: 'Himalayan Pink Salt - Edible',
        description: 'Pure, unprocessed Himalayan pink salt crystals rich in 84 essential minerals. Perfect for cooking and seasoning.',
        price: 1299,
        metadata: {
          category: 'Edible',
          features: JSON.stringify(['100% Natural', 'No Additives', 'Rich in Minerals']),
        }
      },
      {
        name: 'Pink Salt Lamp - Medium',
        description: 'Hand-carved Himalayan salt lamps that create a warm, soothing ambiance while naturally purifying the air.',
        price: 4500,
        metadata: {
          category: 'Lamps',
          features: JSON.stringify(['Air Purification', 'Ambient Lighting', 'Handcrafted']),
        }
      },
      {
        name: 'Salt Cooking Block',
        description: 'Premium cooking blocks for grilling, chilling, and serving. Naturally antimicrobial and imparts subtle flavor.',
        price: 3500,
        metadata: {
          category: 'Cooking',
          features: JSON.stringify(['Heat Resistant', 'Antimicrobial', 'Reusable']),
        }
      },
      {
        name: 'Bath & Spa Crystals',
        description: 'Therapeutic bath salts and spa crystals for relaxation, skin rejuvenation, and mineral therapy.',
        price: 2800,
        metadata: {
          category: 'Spa',
          features: JSON.stringify(['Skin Health', 'Relaxation', 'Detoxifying']),
        }
      },
      {
        name: 'Halotherapy Crystals',
        description: 'Premium grade salt crystals specifically designed for halotherapy rooms and wellness centers.',
        price: 12000,
        metadata: {
          category: 'Wellness',
          features: JSON.stringify(['Medical Grade', 'Respiratory Health', 'Professional Use']),
        }
      },
      {
        name: 'Industrial & De-Icing Salt',
        description: 'High-quality industrial salt for de-icing, water treatment, and commercial applications.',
        price: 7500,
        metadata: {
          category: 'Industrial',
          features: JSON.stringify(['Bulk Supply', 'Cost-Effective', 'Reliable Quality']),
        }
      },
    ];

    for (const productData of products) {
      const existingProducts = await stripe.products.search({
        query: `name:'${productData.name}'`,
      });

      if (existingProducts.data.length > 0) {
        console.log(`⊘ Product already exists: ${productData.name}`);
        continue;
      }

      const product = await stripe.products.create({
        name: productData.name,
        description: productData.description,
        metadata: productData.metadata,
      });

      const price = await stripe.prices.create({
        product: product.id,
        unit_amount: productData.price,
        currency: 'usd',
      });

      console.log(`✓ Created: ${productData.name} ($${(productData.price / 100).toFixed(2)})`);
      console.log(`  Product ID: ${product.id}`);
      console.log(`  Price ID: ${price.id}\n`);
    }

    console.log('✓ Stripe products created successfully!');
    console.log('Webhooks will automatically sync them to your database.');
  } catch (error) {
    console.error('Error creating Stripe products:', error);
    throw error;
  }
}

createStripeProducts();
