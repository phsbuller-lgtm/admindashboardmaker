import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Award, Globe, Heart, ShieldCheck } from "lucide-react";
import { Link } from "wouter";
import heroImage from "@assets/generated_images/khewra_salt_mines_interior.png";
import productsImage from "@assets/generated_images/himalayan_salt_product_collection.png";
import wellnessImage from "@assets/generated_images/halotherapy_wellness_center_interior.png";

export default function Home() {
  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Khewra Salt Mines"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6" data-testid="text-hero-title">
            Khewra's Pure Gift to the World
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200">
            500 million years of natural heritage, bringing wellness and healing to the world
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button asChild size="lg" className="bg-primary text-primary-foreground border border-primary-border" data-testid="button-explore-products">
              <Link href="/products">
                Explore Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-background/20 backdrop-blur-sm text-white border-white/40" data-testid="button-our-story">
              <Link href="/about">Our Story</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold mb-4">The Crystal Legacy</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Dr Abdul PHS LLC is a premier global exporter of authentic Himalayan Pink Salt from the historic Khewra Salt Mines in Pakistan, committed to ethical trade and wellness innovation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src={productsImage}
                alt="Himalayan Salt Products"
                className="rounded-lg w-full h-auto"
              />
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-semibold mb-3">Our Mission</h3>
                <p className="text-muted-foreground">
                  To supply pure Himalayan salt worldwide with transparency, sustainability, and educational awareness — while building a global network of halotherapy centers that directly contribute to Pakistan's economic growth.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-3">Our Vision</h3>
                <p className="text-muted-foreground">
                  To represent the true heritage of Khewra globally and become the most trusted, authentic, and innovative brand in Himalayan Pink Salt and mineral-based wellness.
                </p>
              </div>
              <Button asChild data-testid="button-learn-more">
                <Link href="/about">
                  Learn More About Us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold text-center mb-12">Our Core Values</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <ShieldCheck className="h-12 w-12 mx-auto mb-4 text-primary" />
                <h3 className="font-semibold mb-2">Authenticity</h3>
                <p className="text-sm text-muted-foreground">100% genuine Himalayan Pink Salt</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Award className="h-12 w-12 mx-auto mb-4 text-primary" />
                <h3 className="font-semibold mb-2">Integrity</h3>
                <p className="text-sm text-muted-foreground">Ethical, transparent sourcing</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Globe className="h-12 w-12 mx-auto mb-4 text-primary" />
                <h3 className="font-semibold mb-2">Innovation</h3>
                <p className="text-sm text-muted-foreground">Blending heritage with science</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Heart className="h-12 w-12 mx-auto mb-4 text-primary" />
                <h3 className="font-semibold mb-2">Wellness</h3>
                <p className="text-sm text-muted-foreground">Improving lives naturally</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Halotherapy Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-semibold">Halotherapy Wellness Centers</h2>
              <p className="text-lg text-muted-foreground">
                We are pioneering wellness innovation by establishing world-class Halotherapy Centers, beginning with our flagship location in San Francisco, California.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                  <span className="text-muted-foreground">Respiratory health improvement</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                  <span className="text-muted-foreground">Skin rejuvenation and wellness</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                  <span className="text-muted-foreground">Stress reduction and relaxation</span>
                </li>
              </ul>
              <Button asChild data-testid="button-halotherapy">
                <Link href="/halotherapy">
                  Discover Halotherapy
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div>
              <img
                src={wellnessImage}
                alt="Halotherapy Wellness Center"
                className="rounded-lg w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-semibold mb-6">
            Ready to Experience the Khewra Legacy?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join us in our mission to bring authentic Himalayan wellness to the world
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button asChild size="lg" className="bg-background text-foreground border border-border" data-testid="button-view-products">
              <Link href="/products">View Products</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10" data-testid="button-contact-us">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
