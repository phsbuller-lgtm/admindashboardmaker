import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Mountain, Shield, Globe, Award, Users, ArrowRight } from "lucide-react";

export default function PMDCPartnership() {
  return (
    <div className="space-y-0">
      {/* Hero Section - Placeholder for user's photos/videos */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[hsl(24,45%,25%)] to-[hsl(24,35%,15%)]">
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
          <Badge className="mb-4 bg-white/20 text-white border-white/30" data-testid="badge-partnership">
            Strategic Partnership
          </Badge>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 drop-shadow-2xl" data-testid="text-page-title">
            PMDC & Dr Abdul PHS
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl text-white max-w-3xl mx-auto drop-shadow-lg font-light mb-8">
            A Legacy Partnership Bringing Khewra's 500-Million-Year Heritage to the World
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" variant="default" className="bg-white text-[hsl(24,45%,25%)] hover:bg-white/90" data-testid="button-learn-more">
              Learn More <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
        {/* Note: User will provide hero image/video to replace this gradient background */}
      </section>

      {/* Partnership Overview */}
      <section className="py-20 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-partnership-heading">
              The Strategic Alliance
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Dr Abdul PHS LLC USA, in partnership with the Pakistan Mineral Development Corporation (PMDC), 
              is committed to ethical trade, sustainability, and ensuring that the benefits of Khewra's natural 
              treasure reach the miners, workers, and communities of Pakistan.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center" data-testid="card-mission">
              <CardContent className="pt-12 pb-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Mountain className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Heritage Preservation</h3>
                <p className="text-muted-foreground">
                  Protecting and promoting Pakistan's 500-million-year-old mineral legacy with authenticity and pride
                </p>
              </CardContent>
            </Card>

            <Card className="text-center" data-testid="card-sustainability">
              <CardContent className="pt-12 pb-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Community Impact</h3>
                <p className="text-muted-foreground">
                  Creating prosperity for miners, workers, and local communities through ethical trade practices
                </p>
              </CardContent>
            </Card>

            <Card className="text-center" data-testid="card-innovation">
              <CardContent className="pt-12 pb-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Globe className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Global Wellness</h3>
                <p className="text-muted-foreground">
                  Establishing world-class halotherapy centers worldwide, beginning with San Francisco, California
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Khewra Mine History */}
      <section className="py-20 px-6 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4" data-testid="badge-heritage">Ancient Heritage</Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-history-heading">
                The Legacy of Khewra
              </h2>
              <div className="space-y-6 text-lg text-muted-foreground">
                <p>
                  <strong className="text-foreground">Formed over 500 million years ago</strong>, the Khewra Salt Mines 
                  are a living heritage of the earth. These ancient crystals preserve the memory of oceans that once 
                  covered the Indian subcontinent.
                </p>
                <p>
                  Untouched deep within the Himalayan range, this salt remains one of the oldest and purest minerals 
                  known to humanity. Himalayan Pink Salt is not just a product — <strong className="text-foreground">it 
                  is history, identity, purity, and Pakistan's pride</strong>.
                </p>
                <p>
                  The Khewra Salt Mines stand as the world's second-largest salt mine and Pakistan's most iconic mineral 
                  resource, attracting thousands of visitors annually who witness this geological marvel firsthand.
                </p>
              </div>
              {/* Note: User will provide historical photos of Khewra mines here */}
            </div>
            <div className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg p-8 lg:p-12">
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <Award className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">500 Million Years</h3>
                    <p className="text-muted-foreground">Ancient oceanic mineral formation from the Precambrian era</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mountain className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">2nd Largest Mine</h3>
                    <p className="text-muted-foreground">World's second-largest salt mine, located in Punjab, Pakistan</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <Shield className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">84+ Minerals</h3>
                    <p className="text-muted-foreground">Pure, unprocessed salt with essential trace minerals</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PMDC Partnership & MoU */}
      <section className="py-20 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4" data-testid="badge-mou">Official Partnership</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-mou-heading">
              PMDC & Dr Abdul PHS Integration
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our partnership with the Pakistan Mineral Development Corporation (PMDC) is central to our mission — 
              together, we are building a bridge between Pakistan's heritage and the world's wellness markets.
            </p>
          </div>

          {/* Note: User will provide MoU signing photos/ceremony videos here */}
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card data-testid="card-pmdc-role">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <Shield className="h-6 w-6 text-primary" />
                  PMDC's Role
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <span>Official government mineral development authority of Pakistan</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <span>Ensures ethical sourcing and sustainable mining practices</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <span>Provides quality certification and authenticity verification</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <span>Supports community development and worker welfare programs</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card data-testid="card-draphs-role">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <Globe className="h-6 w-6 text-primary" />
                  Dr Abdul PHS's Role
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <span>Global export and distribution of authentic Khewra salt products</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <span>Establishing world-class halotherapy wellness centers worldwide</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <span>Representing Pakistan's mineral heritage at international exhibitions</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <span>Building a legacy economy that benefits Pakistan's communities</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-primary/5 border-primary/20" data-testid="card-mou-highlights">
            <CardContent className="p-8 md:p-12">
              <h3 className="text-3xl font-bold mb-8 text-center">Memorandum of Understanding (MoU) Highlights</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xl font-bold mb-4 text-primary">Strategic Objectives</h4>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Exclusive partnership for authentic Khewra salt export</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Joint development of international halotherapy centers</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Global brand positioning for Pakistan's mineral heritage</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Economic contribution to Pakistan's mineral sector</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-4 text-primary">Commitment to Excellence</h4>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>100% authentic, certified Himalayan Pink Salt from Khewra</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Transparent, ethical supply chain from mine to market</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Quality assurance and international safety standards</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Community welfare and sustainable mining practices</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Authenticity & Quality Assurance */}
      <section className="py-20 px-6 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4" data-testid="badge-authenticity">Certified Authentic</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-authenticity-heading">
              Why Khewra Salt is Unique
            </h2>
            <p className="text-2xl text-primary font-semibold mb-4">
              Pure. Natural. Unprocessed.
            </p>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              There is only one Khewra. Only one origin. Our partnership with PMDC ensures every product 
              is certified authentic and sourced directly from the legendary Khewra Salt Mines.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card data-testid="card-purity">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">100% Pure</h3>
                <p className="text-muted-foreground mb-4">
                  Free from chemical refinement, bleaching, and additives. Naturally harvested from ancient mineral deposits.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• No artificial processing</li>
                  <li>• No chemical additives</li>
                  <li>• No industrial refinement</li>
                </ul>
              </CardContent>
            </Card>

            <Card data-testid="card-minerals">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">84+ Minerals</h3>
                <p className="text-muted-foreground mb-4">
                  Contains over 84 essential minerals and trace elements that support overall health and wellness.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Magnesium, calcium, potassium</li>
                  <li>• Iron, zinc, selenium</li>
                  <li>• Natural electrolyte balance</li>
                </ul>
              </CardContent>
            </Card>

            <Card data-testid="card-certification">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <CheckCircle2 className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">PMDC Certified</h3>
                <p className="text-muted-foreground mb-4">
                  Every shipment is certified by PMDC, ensuring authenticity, quality, and ethical sourcing.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Official government certification</li>
                  <li>• Quality assurance standards</li>
                  <li>• Traceability from mine to market</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Mine Tours */}
      <section className="py-20 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              {/* Note: User will provide Khewra mine tour photos/videos here */}
              <div className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg p-12 text-center">
                <Mountain className="h-24 w-24 text-primary mx-auto mb-6" />
                <h3 className="text-3xl font-bold mb-4">Experience Khewra</h3>
                <p className="text-lg text-muted-foreground">
                  User photos and videos of actual mine tours will be displayed here to showcase 
                  the authentic Khewra experience
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <Badge className="mb-4" data-testid="badge-tours">Visitor Experience</Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-tours-heading">
                Visit the Khewra Mines
              </h2>
              <div className="space-y-6 text-lg text-muted-foreground mb-8">
                <p>
                  The Khewra Salt Mines attract thousands of visitors annually from around the world. 
                  Located in Punjab, Pakistan, these ancient mines offer guided tours through magnificent 
                  salt formations and chambers.
                </p>
                <p>
                  Visitors experience the breathtaking beauty of naturally illuminated salt crystals, 
                  underground mosques carved from salt, and the healing atmosphere that has made Khewra 
                  a destination for wellness seekers for centuries.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold mb-1">Guided Mine Tours</h4>
                    <p className="text-muted-foreground">Expert guides share the history and geology of these ancient formations</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold mb-1">Natural Halotherapy</h4>
                    <p className="text-muted-foreground">Breathe in the mineral-rich air for respiratory and wellness benefits</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold mb-1">Cultural Heritage</h4>
                    <p className="text-muted-foreground">Witness Pakistan's mineral legacy and support local communities</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-6 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-cta-heading">
            Join Us in This Legacy
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Partner with us to bring the healing power of Khewra's Himalayan Pink Salt to wellness 
            markets worldwide. Together, we are building a legacy economy that honors Pakistan's heritage 
            and creates prosperity for generations.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" variant="secondary" data-testid="button-contact-partnership">
              Contact Us for Partnership
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10" data-testid="button-view-products">
              View Our Products
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
