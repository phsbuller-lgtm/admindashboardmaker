import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import saltJarUrl from "@assets/generated_images/himalayan_pink_salt_jar.png";
import saltLampUrl from "@assets/generated_images/himalayan_salt_lamp_product.png";
import cookingBlockUrl from "@assets/generated_images/salt_cooking_block_product.png";
import bathCrystalsUrl from "@assets/generated_images/salt_bath_crystals_product.png";
import saltCrystalsUrl from "@assets/generated_images/pink_salt_crystals_closeup.png";

const products = [
  {
    id: "1",
    name: "Edible Himalayan Pink Salt",
    category: "Edible",
    description: "Pure, unprocessed Himalayan pink salt crystals rich in 84 essential minerals. Perfect for cooking and seasoning.",
    image: saltJarUrl,
    features: ["100% Natural", "No Additives", "Rich in Minerals"]
  },
  {
    id: "2",
    name: "Salt Lamps & Candle Holders",
    category: "Lighting",
    description: "Hand-carved Himalayan salt lamps that create a warm, soothing ambiance while naturally purifying the air.",
    image: saltLampUrl,
    features: ["Air Purification", "Ambient Lighting", "Handcrafted"]
  },
  {
    id: "3",
    name: "Salt Cooking Blocks & Serving Slabs",
    category: "Cooking",
    description: "Premium cooking blocks for grilling, chilling, and serving. Naturally antimicrobial and imparts subtle flavor.",
    image: cookingBlockUrl,
    features: ["Heat Resistant", "Antimicrobial", "Reusable"]
  },
  {
    id: "4",
    name: "Bath & Spa Products",
    category: "Wellness",
    description: "Therapeutic bath salts and spa crystals for relaxation, skin rejuvenation, and mineral therapy.",
    image: bathCrystalsUrl,
    features: ["Skin Health", "Relaxation", "Detoxifying"]
  },
  {
    id: "5",
    name: "Halotherapy Crystals",
    category: "Wellness",
    description: "Premium grade salt crystals specifically designed for halotherapy rooms and wellness centers.",
    image: saltCrystalsUrl,
    features: ["Medical Grade", "Respiratory Health", "Professional Use"]
  },
  {
    id: "6",
    name: "Industrial & De-Icing Salt",
    category: "Industrial",
    description: "High-quality industrial salt for de-icing, water treatment, and commercial applications.",
    image: saltJarUrl,
    features: ["Bulk Supply", "Cost-Effective", "Reliable Quality"]
  },
];

const services = [
  {
    title: "Mining & Sourcing",
    description: "Direct sourcing from Khewra Salt Mines with ethical practices"
  },
  {
    title: "Salt Processing & Refinement",
    description: "State-of-the-art processing while maintaining natural purity"
  },
  {
    title: "Customized Product Manufacturing",
    description: "Tailored products to meet specific client requirements"
  },
  {
    title: "Halotherapy Room & Spa Setup",
    description: "Complete design and installation of therapeutic salt rooms"
  },
  {
    title: "Global Export & Distribution",
    description: "Worldwide shipping with reliable logistics partners"
  },
  {
    title: "Research, Development & Consultancy",
    description: "Expert guidance on salt-based wellness solutions"
  },
];

export default function PublicProducts() {
  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-page-title">Our Products & Services</h1>
          <p className="text-xl text-muted-foreground">
            Authentic Himalayan Pink Salt products sourced directly from the ancient Khewra mines
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-semibold mb-12 text-center">Our Product Range</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <Card key={product.id} className="overflow-hidden" data-testid={`card-product-${product.id}`}>
                <div className="aspect-square overflow-hidden bg-muted/30">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover hover-elevate"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <CardTitle className="text-xl">{product.name}</CardTitle>
                    <Badge variant="secondary">{product.category}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{product.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {product.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" data-testid={`button-inquire-${product.id}`}>Inquire Now</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Khewra Salt */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-semibold mb-8 text-center">Why Khewra Salt is Unique</h2>
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3">Pure. Natural. Unprocessed.</h3>
                <p className="text-muted-foreground">
                  Unlike industrial table salt, Himalayan Pink Salt is free from chemical refinement, bleaching, and additives. It contains over 84 essential minerals that support overall health and wellness.
                </p>
              </CardContent>
            </Card>
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-2">Hydration & Electrolyte Balance</h4>
                  <p className="text-sm text-muted-foreground">Natural minerals help maintain optimal hydration</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-2">Respiratory & Lung Function</h4>
                  <p className="text-sm text-muted-foreground">Halotherapy benefits for breathing health</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-2">Healthy Circulation</h4>
                  <p className="text-sm text-muted-foreground">Supports blood purification naturally</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-2">Nervous System Stability</h4>
                  <p className="text-sm text-muted-foreground">Promotes relaxation and stress relief</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-semibold mb-12 text-center">Our Services</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <Card key={idx}>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
