import { Card, CardContent } from "@/components/ui/card";
import mountainsImage from "@assets/generated_images/himalayan_mountains_landscape.png";
import minesImage from "@assets/generated_images/khewra_salt_mines_interior.png";
import partnershipImage from "@assets/generated_images/business_partnership_handshake.png";

export default function About() {
  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={mountainsImage}
            alt="Himalayan Mountains"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-page-title">About Dr Abdul PHS LLC</h1>
          <p className="text-xl text-gray-200">
            Transforming Pakistan's mineral heritage into global wellness
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-3xl font-semibold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Dr Abdul PHS – The Crystal Legacy – USA is a premier global exporter and promoter of Himalayan Pink Salt, sourced directly from the historic Khewra Salt Mines in Pakistan.
                </p>
                <p>
                  Through partnership with the Pakistan Mineral Development Corporation (PMDC), we are committed to representing Pakistan's mineral heritage in international markets. Our focus extends beyond exports — we are pioneering wellness innovation by establishing world-class Halotherapy Centers.
                </p>
                <p>
                  Our journey is not just about salt — it is about legacy, dignity, and impact. We are building a bridge between Pakistan's heritage and the world's wellness markets.
                </p>
              </div>
            </div>
            <div>
              <img
                src={minesImage}
                alt="Khewra Salt Mines"
                className="rounded-lg w-full h-auto"
              />
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-4">Our Mission</h3>
                <p className="text-muted-foreground">
                  To supply pure Himalayan salt worldwide with transparency, sustainability, and educational awareness — while building a global network of halotherapy centers that directly contribute to Pakistan's economic growth and international recognition.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-4">Our Vision</h3>
                <p className="text-muted-foreground">
                  To represent the true heritage of Khewra globally and become the most trusted, authentic, and innovative brand in Himalayan Pink Salt and mineral-based wellness.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* The Legacy of Khewra */}
          <div className="mb-20">
            <h2 className="text-3xl font-semibold mb-6 text-center">The Legacy of Khewra</h2>
            <div className="max-w-4xl mx-auto space-y-4 text-muted-foreground">
              <p>
                Formed over 500 million years ago, the Khewra Salt Mines are a living heritage of the earth. These ancient crystals preserve the memory of oceans that once covered the Indian subcontinent.
              </p>
              <p>
                Untouched deep within the Himalayan range, this salt remains one of the oldest and purest minerals known to humanity. Himalayan Pink Salt is not just a product — it is history, identity, purity, and Pakistan's pride.
              </p>
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src={partnershipImage}
                alt="Global Partnerships"
                className="rounded-lg w-full h-auto"
              />
            </div>
            <div>
              <h2 className="text-3xl font-semibold mb-6">Why Choose Us</h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Pure, Authentic Khewra Mineral Salt</h4>
                    <p className="text-sm text-muted-foreground">100% genuine, sourced directly from Khewra mines</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Global Export Capability</h4>
                    <p className="text-sm text-muted-foreground">Serving international markets with excellence</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Ethical Supply Chain</h4>
                    <p className="text-sm text-muted-foreground">Committed to sustainability and fair trade</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">PMDC Partnership</h4>
                    <p className="text-sm text-muted-foreground">Official collaboration with Pakistan Mineral Development Corporation</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
