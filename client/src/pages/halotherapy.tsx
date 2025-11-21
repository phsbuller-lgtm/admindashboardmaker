import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import wellnessImage from "@assets/generated_images/halotherapy_wellness_center_interior.png";
import saltCrystalsUrl from "@assets/generated_images/pink_salt_crystals_closeup.png";

export default function Halotherapy() {
  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={wellnessImage}
            alt="Halotherapy Wellness Center"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-page-title">Halotherapy Wellness Centers</h1>
          <p className="text-xl text-gray-200">
            A Legacy of Healing Through Natural Salt Therapy
          </p>
        </div>
      </section>

      {/* What is Halotherapy */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-semibold mb-6">What is Halotherapy?</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Centuries of observation revealed that salt cave workers enjoyed stronger lungs and healthier skin. In 1839, European physicians documented these benefits, giving rise to Speleotherapy.
                </p>
                <p>
                  Today, modern wellness science replicates this environment through Halotherapy, dispersing pure salt microparticles into controlled rooms. This natural therapy has been shown to support respiratory health, skin rejuvenation, stress reduction, and overall wellness.
                </p>
              </div>
            </div>
            <div>
              <img
                src={saltCrystalsUrl}
                alt="Himalayan Salt Crystals"
                className="rounded-lg w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-semibold mb-12 text-center">Health Benefits of Halotherapy</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="font-semibold mb-2">Respiratory Health</h3>
                <p className="text-sm text-muted-foreground">Supports lung function and breathing clarity</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-semibold mb-2">Skin Rejuvenation</h3>
                <p className="text-sm text-muted-foreground">Promotes healthy, glowing skin naturally</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="font-semibold mb-2">Stress Reduction</h3>
                <p className="text-sm text-muted-foreground">Calming environment for mental wellness</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="font-semibold mb-2">Overall Wellness</h3>
                <p className="text-sm text-muted-foreground">Holistic health benefits for body and mind</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* San Francisco Center */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src={wellnessImage}
                alt="San Francisco Halotherapy Center"
                className="rounded-lg w-full h-auto"
              />
            </div>
            <div>
              <h2 className="text-3xl font-semibold mb-6">San Francisco Flagship Center</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  The San Francisco Halotherapy Center by Dr Abdul PHS, in partnership with PMDC, will serve as a flagship hub — inviting global partners, wellness leaders, and direct clients to experience the healing legacy of Khewra.
                </p>
                <p>
                  This landmark initiative is part of our expansion plan designed to showcase Pakistan's mineral treasures at international exhibitions, invite global partners, and position Pakistan as a champion in mineral-based wellness and economic innovation.
                </p>
              </div>
              <ul className="space-y-3 mt-6">
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                  <span className="text-muted-foreground">World-class wellness facilities</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                  <span className="text-muted-foreground">Authentic Khewra salt therapy rooms</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                  <span className="text-muted-foreground">Professional wellness consultations</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                  <span className="text-muted-foreground">International partnership opportunities</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-semibold mb-6">
            Interested in Halotherapy Services?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Contact us to learn more about our wellness centers and partnership opportunities
          </p>
          <Button asChild size="lg" className="bg-background text-foreground border border-border" data-testid="button-contact">
            <Link href="/contact">Get in Touch</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
