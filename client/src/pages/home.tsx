import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowRight, Award, Globe, Heart, ShieldCheck, Mountain, 
  Users, Leaf, TrendingUp, Building2, MapPin, CheckCircle2,
  Star, ChevronDown, Download, Play
} from "lucide-react";
import { Link } from "wouter";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useEffect, useState } from "react";

// Video and Image Assets
import heroVideo from "@assets/generated_videos/khewra_mine_heritage_entrance.mp4";
import halotherapyVideo from "@assets/generated_videos/san_francisco_halotherapy_wellness_center.mp4";
import teamAtMineEntrance from "@assets/Screenshot 2025-11-05 181022_1763870717136.jpg";
import saltCaveIlluminated from "@assets/Screenshot 2025-11-05 165618_1763870588888.jpg";
import drAbdulWithWorkers from "@assets/DSC_9587_1763870901531.jpg";
import saltChunksCloseup from "@assets/Screenshot 2025-11-05 192338_1763870967925.jpg";
import companyLogo from "@assets/company logo_1763751578819.jpg";

// Product images
import edibleSalt from "@assets/generated_images/himalayan_pink_salt_jar.png";
import saltLamp from "@assets/generated_images/himalayan_salt_lamp_product.png";
import cookingBlock from "@assets/generated_images/salt_cooking_block_product.png";

export default function Home() {
  const [currentStat, setCurrentStat] = useState(0);

  // Animated statistics for hero overlay
  const heroStats = [
    { label: "Years of Heritage", value: "500M+", icon: Mountain },
    { label: "Essential Minerals", value: "84+", icon: Award },
    { label: "Countries Served", value: "25+", icon: Globe },
    { label: "Workers Supported", value: "1000+", icon: Users },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % heroStats.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-0">
      {/* HERO SECTION - World-Class Premium Design */}
      <section className="relative h-screen min-h-[800px] max-h-[900px] flex items-center justify-center overflow-hidden group">
        {/* Background Video with Advanced Gradients */}
        <div className="absolute inset-0">
          <video
            src={heroVideo}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            data-testid="video-hero"
          />
          {/* Multi-layer gradient for premium depth */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />
          {/* Subtle animated radial overlay */}
          <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-black/50 opacity-60" />
        </div>

        {/* Hero Content Container with Elegant Spacing */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 py-20 text-center text-white">
          {/* Premium Badge with Animation */}
          <div className="mb-8 flex justify-center" data-testid="badge-container">
            <Badge 
              className="bg-white/15 text-white border-white/30 text-sm md:text-base px-5 py-2.5 backdrop-blur-xl hover-elevate transition-all duration-500 inline-flex items-center gap-2"
              data-testid="badge-hero-tagline"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white/60"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </span>
              Est. 500 Million Years Ago • PMDC Certified
            </Badge>
          </div>

          {/* Main Headline - Sophisticated Typography */}
          <div className="mb-6 overflow-hidden" data-testid="hero-title-container">
            <h1 
              className="text-5xl md:text-7xl lg:text-8xl xl:text-[100px] font-black mb-6 drop-shadow-2xl leading-[1.1] tracking-tight animate-fadeInUp"
              style={{
                animation: 'fadeInUp 0.8s ease-out forwards',
                textShadow: '0 20px 40px rgba(0,0,0,0.8), 0 0 80px rgba(0,0,0,0.4)'
              }}
              data-testid="text-hero-title"
            >
              Khewra's Ancient Gift<br />
              <span className="bg-gradient-to-r from-white via-white to-white/80 bg-clip-text text-transparent">
                to Modern Wellness
              </span>
            </h1>
          </div>

          {/* Professional Tagline */}
          <div className="mb-12 max-w-3xl mx-auto" data-testid="hero-subtitle-container">
            <p 
              className="text-lg md:text-2xl lg:text-3xl text-white/95 font-light leading-relaxed drop-shadow-lg"
              style={{
                animation: 'fadeInUp 0.8s ease-out 0.2s forwards',
                opacity: 0
              }}
              data-testid="text-hero-subtitle"
            >
              Sourced from Pakistan's legendary 500-million-year-old salt mines • Certified by PMDC • Trusted by wellness leaders worldwide
            </p>
          </div>

          {/* Premium CTA Buttons */}
          <div 
            className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center mb-16 px-4"
            style={{
              animation: 'fadeInUp 0.8s ease-out 0.4s forwards',
              opacity: 0
            }}
            data-testid="cta-buttons-container"
          >
            {/* Primary B2B CTA */}
            <Button 
              asChild 
              size="lg" 
              className="bg-white text-[hsl(24,45%,25%)] text-base md:text-lg px-8 md:px-10 py-6 md:py-7 font-semibold hover:shadow-2xl transition-all duration-300 min-w-max"
              data-testid="button-b2b-catalog"
            >
              <Link href="/products" className="flex items-center justify-center gap-2">
                <Download className="h-5 w-5" />
                <span>B2B Wholesale</span>
              </Link>
            </Button>

            {/* Secondary B2C CTA */}
            <Button 
              asChild 
              size="lg" 
              variant="outline" 
              className="bg-white/10 backdrop-blur-xl text-white border-white/50 text-base md:text-lg px-8 md:px-10 py-6 md:py-7 font-semibold hover:bg-white/20 hover:border-white/70 transition-all duration-300 min-w-max"
              data-testid="button-shop-now"
            >
              <Link href="/products" className="flex items-center justify-center gap-2">
                <span>Shop Authentic Salt</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>

          {/* Enhanced Statistics Grid */}
          <div 
            className="mx-auto max-w-5xl"
            style={{
              animation: 'fadeInUp 0.8s ease-out 0.6s forwards',
              opacity: 0
            }}
            data-testid="stats-grid-container"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              {heroStats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={index}
                    className={`group/stat relative overflow-hidden rounded-xl p-5 md:p-6 border transition-all duration-500 cursor-pointer hover-elevate
                      ${
                        currentStat === index
                          ? 'bg-white/25 border-white/60 scale-105 shadow-2xl'
                          : 'bg-white/8 border-white/20 hover:bg-white/15'
                      }
                    `}
                    data-testid={`stat-${index}`}
                  >
                    {/* Animated background glow */}
                    <div className="absolute inset-0 opacity-0 group-hover/stat:opacity-100 transition-opacity duration-500" />

                    {/* Content */}
                    <div className="relative z-10 text-center">
                      <div className="mb-3 flex justify-center">
                        <Icon className={`h-7 w-7 transition-all duration-500 ${
                          currentStat === index ? 'text-white scale-125' : 'text-white/80'
                        }`} />
                      </div>
                      <div className={`text-3xl md:text-4xl font-black mb-2 transition-all duration-500 ${
                        currentStat === index ? 'text-white' : 'text-white/90'
                      }`}>
                        {stat.value}
                      </div>
                      <div className={`text-xs md:text-sm font-medium transition-all duration-500 ${
                        currentStat === index ? 'text-white' : 'text-white/70'
                      }`}>
                        {stat.label}
                      </div>
                    </div>

                    {/* Subtle border animation */}
                    {currentStat === index && (
                      <div className="absolute inset-0 rounded-xl border border-white/30 animate-pulse" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Scroll Indicator - Enhanced */}
          <div 
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            data-testid="scroll-indicator"
          >
            <span className="text-xs md:text-sm text-white/60 font-medium uppercase tracking-widest">Scroll to explore</span>
            <div className="animate-bounce">
              <ChevronDown className="h-6 w-6 md:h-8 md:w-8 text-white/70" />
            </div>
          </div>
        </div>

        {/* Animated decorative accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      </section>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      {/* Three-Panel Narrative Ribbon: Heritage • Wellness • Partnership */}
      <section className="py-0">
        <div className="grid md:grid-cols-3">
          {/* Heritage Panel */}
          <div className="relative group overflow-hidden h-[400px] hover-elevate cursor-pointer" data-testid="panel-heritage">
            <div className="absolute inset-0">
              <img 
                src={saltCaveIlluminated} 
                alt="500 Million Year Heritage"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
            </div>
            <div className="relative h-full flex flex-col justify-end p-8 text-white">
              <Mountain className="h-12 w-12 mb-4 text-white/80" />
              <h3 className="text-3xl font-bold mb-3">500M Year Heritage</h3>
              <p className="text-white/80 mb-4">From ancient Precambrian oceans to the world's 2nd largest salt mine</p>
              <Button asChild variant="outline" className="self-start bg-white/10 backdrop-blur-sm text-white border-white/40" data-testid="button-heritage">
                <Link href="/pmdc-partnership">
                  Explore History <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Wellness Panel */}
          <div className="relative group overflow-hidden h-[400px] hover-elevate cursor-pointer" data-testid="panel-wellness">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center">
              <div className="text-center p-8">
                <Heart className="h-16 w-16 mb-6 mx-auto text-primary" />
                <h3 className="text-4xl font-bold mb-4 text-foreground">Halotherapy Wellness</h3>
                <p className="text-muted-foreground text-lg mb-6 max-w-sm mx-auto">
                  World-class salt therapy centers bringing ancient healing to modern cities
                </p>
                <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">San Francisco, CA</Badge>
                <br />
                <Button asChild className="mt-4" data-testid="button-wellness">
                  <Link href="/halotherapy">
                    <Play className="mr-2 h-4 w-4" />
                    Discover Wellness
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Partnership Panel */}
          <div className="relative group overflow-hidden h-[400px] hover-elevate cursor-pointer" data-testid="panel-partnership">
            <div className="absolute inset-0">
              <img 
                src={teamAtMineEntrance} 
                alt="PMDC Strategic Partnership"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
            </div>
            <div className="relative h-full flex flex-col justify-end p-8 text-white">
              <ShieldCheck className="h-12 w-12 mb-4 text-white/80" />
              <h3 className="text-3xl font-bold mb-3">PMDC Partnership</h3>
              <p className="text-white/80 mb-4">Official government certification ensuring 100% authentic Khewra salt</p>
              <Button asChild variant="outline" className="self-start bg-white/10 backdrop-blur-sm text-white border-white/40" data-testid="button-partnership">
                <Link href="/pmdc-partnership">
                  View Partnership <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Authenticity & PMDC Certification Timeline */}
      <section className="py-20 px-6 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4" data-testid="badge-authenticity">100% Certified Authentic</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-authenticity-heading">
              From Mine to Market: Verified Every Step
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our partnership with Pakistan Mineral Development Corporation (PMDC) guarantees authenticity, 
              ethical sourcing, and uncompromising quality standards
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              {/* Timeline Steps */}
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">1</div>
                  <div className="w-0.5 h-full bg-primary/30 mt-2"></div>
                </div>
                <div className="pb-8">
                  <h3 className="text-xl font-bold mb-2">Mine Extraction</h3>
                  <p className="text-muted-foreground">Direct sourcing from PMDC-regulated Khewra Salt Mines, 2nd largest in the world</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">2</div>
                  <div className="w-0.5 h-full bg-primary/30 mt-2"></div>
                </div>
                <div className="pb-8">
                  <h3 className="text-xl font-bold mb-2">PMDC Certification</h3>
                  <p className="text-muted-foreground">Government verification of mineral content, purity, and origin authenticity</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">3</div>
                  <div className="w-0.5 h-full bg-primary/30 mt-2"></div>
                </div>
                <div className="pb-8">
                  <h3 className="text-xl font-bold mb-2">Quality Processing</h3>
                  <p className="text-muted-foreground">Minimal processing to preserve 84+ natural minerals and trace elements</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">4</div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Global Distribution</h3>
                  <p className="text-muted-foreground">Direct export to 25+ countries with full traceability and documentation</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <img 
                src={saltChunksCloseup}
                alt="Authentic Himalayan Pink Salt"
                className="w-full rounded-lg shadow-xl"
                data-testid="img-salt-closeup"
              />
              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Award className="h-10 w-10 text-primary flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-lg mb-2">Certificate of Authenticity</h4>
                      <p className="text-sm text-muted-foreground mb-4">
                        Every shipment includes official PMDC certification documents verifying origin and mineral composition
                      </p>
                      <Button size="sm" variant="outline" data-testid="button-download-cert">
                        <Download className="mr-2 h-4 w-4" />
                        Download Sample Certificate
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Product Ecosystem Showcase */}
      <section className="py-20 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4" data-testid="badge-products">Premium Product Range</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-products-heading">
              84+ Minerals in Every Crystal
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From culinary excellence to wellness innovation, each product harnesses the pure power 
              of ancient Himalayan minerals
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Edible Salt */}
            <Card className="overflow-hidden hover-elevate" data-testid="card-product-edible">
              <div className="aspect-square overflow-hidden">
                <img 
                  src={edibleSalt}
                  alt="Edible Himalayan Pink Salt"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6">
                <Badge className="mb-3 bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20">Food Grade</Badge>
                <h3 className="text-2xl font-bold mb-3">Edible Salt Collection</h3>
                <p className="text-muted-foreground mb-4">
                  Fine, coarse, and crystal varieties for gourmet cooking and daily nutrition
                </p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">84+ essential minerals</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">Unrefined & unprocessed</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">Rich in iron & calcium</span>
                  </div>
                </div>
                <Button asChild className="w-full" data-testid="button-view-edible">
                  <Link href="/products">
                    View Products <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Salt Lamps */}
            <Card className="overflow-hidden hover-elevate" data-testid="card-product-lamps">
              <div className="aspect-square overflow-hidden">
                <img 
                  src={saltLamp}
                  alt="Himalayan Salt Lamps"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6">
                <Badge className="mb-3 bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">Wellness</Badge>
                <h3 className="text-2xl font-bold mb-3">Salt Lamps & Decor</h3>
                <p className="text-muted-foreground mb-4">
                  Natural ionizers creating calming ambiance and purifying indoor air
                </p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">Air purification properties</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">Natural negative ions</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">Soothing warm glow</span>
                  </div>
                </div>
                <Button asChild className="w-full" data-testid="button-view-lamps">
                  <Link href="/products">
                    View Products <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Cooking Blocks */}
            <Card className="overflow-hidden hover-elevate" data-testid="card-product-cooking">
              <div className="aspect-square overflow-hidden">
                <img 
                  src={cookingBlock}
                  alt="Himalayan Salt Cooking Blocks"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6">
                <Badge className="mb-3 bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/20">Culinary</Badge>
                <h3 className="text-2xl font-bold mb-3">Cooking Blocks & Plates</h3>
                <p className="text-muted-foreground mb-4">
                  Gourmet cooking surfaces infusing mineral-rich flavor into every dish
                </p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">Heat retention up to 500°F</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">Natural antimicrobial</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">Unique flavor enhancement</span>
                  </div>
                </div>
                <Button asChild className="w-full" data-testid="button-view-cooking">
                  <Link href="/products">
                    View Products <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" data-testid="button-view-all-products">
              <Link href="/products">
                View Complete Product Catalog
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Global Halotherapy Innovation Section */}
      <section className="py-20 px-6 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="mb-4" data-testid="badge-halotherapy">Wellness Innovation</Badge>
              <h2 className="text-4xl md:text-5xl font-bold" data-testid="text-halotherapy-heading">
                Bringing Ancient Healing to Modern Cities
              </h2>
              <p className="text-xl text-muted-foreground">
                Our flagship halotherapy center in San Francisco pioneers a global network of 
                wellness sanctuaries using authentic Khewra salt
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Heart className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Respiratory Wellness</h3>
                    <p className="text-muted-foreground">Natural relief for asthma, allergies, and respiratory conditions</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Leaf className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Skin Rejuvenation</h3>
                    <p className="text-muted-foreground">Mineral therapy for eczema, psoriasis, and skin health</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Star className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Stress Reduction</h3>
                    <p className="text-muted-foreground">Meditative salt cave environment for mental wellness</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <Button asChild size="lg" data-testid="button-visit-center">
                  <Link href="/halotherapy">
                    <MapPin className="mr-2 h-5 w-5" />
                    Visit SF Center
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" data-testid="button-franchise">
                  <Link href="/contact">
                    Franchise Opportunities
                  </Link>
                </Button>
              </div>
            </div>

            <div className="relative rounded-lg overflow-hidden shadow-2xl">
              <video
                src={halotherapyVideo}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
                data-testid="video-halotherapy"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6 text-white">
                <p className="text-sm italic">San Francisco Halotherapy Center - Experience the healing power of Khewra</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership & Impact Metrics Grid */}
      <section className="py-20 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4" data-testid="badge-impact">Global Impact</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-impact-heading">
              Building a Legacy Economy
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our mission goes beyond commerce — we're creating prosperity for Pakistan's mining communities 
              while bringing wellness to the world
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <Card className="text-center" data-testid="card-metric-workers">
              <CardContent className="pt-12 pb-8">
                <Users className="h-12 w-12 mx-auto mb-4 text-primary" />
                <div className="text-4xl font-bold mb-2">1,000+</div>
                <div className="text-muted-foreground">Miners & Workers Supported</div>
              </CardContent>
            </Card>

            <Card className="text-center" data-testid="card-metric-countries">
              <CardContent className="pt-12 pb-8">
                <Globe className="h-12 w-12 mx-auto mb-4 text-primary" />
                <div className="text-4xl font-bold mb-2">25+</div>
                <div className="text-muted-foreground">Countries Served</div>
              </CardContent>
            </Card>

            <Card className="text-center" data-testid="card-metric-tons">
              <CardContent className="pt-12 pb-8">
                <TrendingUp className="h-12 w-12 mx-auto mb-4 text-primary" />
                <div className="text-4xl font-bold mb-2">500+</div>
                <div className="text-muted-foreground">Tons Exported Annually</div>
              </CardContent>
            </Card>

            <Card className="text-center" data-testid="card-metric-centers">
              <CardContent className="pt-12 pb-8">
                <Building2 className="h-12 w-12 mx-auto mb-4 text-primary" />
                <div className="text-4xl font-bold mb-2">5+</div>
                <div className="text-muted-foreground">Wellness Centers Planned</div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="md:w-1/3">
                  <img 
                    src={companyLogo}
                    alt="Dr Abdul PHS LLC"
                    className="w-full max-w-[200px] mx-auto rounded-lg shadow-lg"
                    data-testid="img-company-logo"
                  />
                </div>
                <div className="md:w-2/3">
                  <h3 className="text-3xl font-bold mb-4">Ethical Trade, Sustainable Growth</h3>
                  <p className="text-lg text-muted-foreground mb-6">
                    Every purchase directly contributes to the livelihoods of miners in Khewra, supports 
                    community development programs, and preserves Pakistan's geological heritage for future generations.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Button asChild data-testid="button-impact-story">
                      <Link href="/about">
                        Read Our Impact Story
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                    <Button asChild variant="outline" data-testid="button-partnership-details">
                      <Link href="/pmdc-partnership">
                        PMDC Partnership Details
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Global Trust Belt */}
      <section className="py-20 px-6 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4" data-testid="badge-trust">Trusted Worldwide</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-trust-heading">
              Certified Excellence
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="text-center hover-elevate" data-testid="card-cert-pmdc">
              <CardContent className="pt-12 pb-8">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <ShieldCheck className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">PMDC Certified</h3>
                <p className="text-muted-foreground">Official government certification from Pakistan Mineral Development Corporation</p>
              </CardContent>
            </Card>

            <Card className="text-center hover-elevate" data-testid="card-cert-quality">
              <CardContent className="pt-12 pb-8">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Award className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Quality Assured</h3>
                <p className="text-muted-foreground">100% pure, unrefined Himalayan salt with full mineral content verification</p>
              </CardContent>
            </Card>

            <Card className="text-center hover-elevate" data-testid="card-cert-global">
              <CardContent className="pt-12 pb-8">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Globe className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Export Compliant</h3>
                <p className="text-muted-foreground">Meets international standards for food safety and product quality across 25+ countries</p>
              </CardContent>
            </Card>
          </div>

          {/* Testimonials */}
          <div className="bg-background rounded-lg p-8">
            <h3 className="text-2xl font-bold text-center mb-8">What Our Partners Say</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <Card data-testid="card-testimonial-1">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">
                    "The authenticity certificate and PMDC verification gave us complete confidence. 
                    The mineral content is exceptional, and our customers love the rich pink color."
                  </p>
                  <div className="font-bold">Sarah Chen</div>
                  <div className="text-sm text-muted-foreground">Wellness Retail, California</div>
                </CardContent>
              </Card>

              <Card data-testid="card-testimonial-2">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">
                    "We've been sourcing from Dr Abdul PHS for 3 years. Consistent quality, ethical sourcing, 
                    and their halotherapy expertise sets them apart from all other suppliers."
                  </p>
                  <div className="font-bold">Marcus Rodriguez</div>
                  <div className="text-sm text-muted-foreground">Spa Chain Director, Texas</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability & Community Section */}
      <section className="py-20 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="mb-4" data-testid="badge-sustainability">Sustainability & Community</Badge>
              <h2 className="text-4xl md:text-5xl font-bold" data-testid="text-sustainability-heading">
                Prosperity for Pakistan's Mining Communities
              </h2>
              <p className="text-xl text-muted-foreground">
                Our commitment extends beyond business — we invest in the people and communities 
                that make Khewra's heritage possible
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold mb-1">Fair Wages & Worker Welfare</h3>
                    <p className="text-muted-foreground">Direct employment and livelihood support for 1,000+ miners and their families</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold mb-1">Community Development Programs</h3>
                    <p className="text-muted-foreground">Education, healthcare, and infrastructure investments in mining regions</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold mb-1">Sustainable Mining Practices</h3>
                    <p className="text-muted-foreground">Partnering with PMDC to ensure environmentally responsible extraction</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold mb-1">Heritage Preservation</h3>
                    <p className="text-muted-foreground">Protecting and promoting Pakistan's 500-million-year geological legacy</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <img 
                src={drAbdulWithWorkers}
                alt="Community engagement at Khewra"
                className="w-full h-[250px] object-cover rounded-lg shadow-lg col-span-2"
                data-testid="img-community-1"
              />
              <img 
                src={teamAtMineEntrance}
                alt="Partnership at the mines"
                className="w-full h-[200px] object-cover rounded-lg shadow-lg"
                data-testid="img-community-2"
              />
              <img 
                src={saltChunksCloseup}
                alt="Authentic Khewra salt"
                className="w-full h-[200px] object-cover rounded-lg shadow-lg"
                data-testid="img-community-3"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Knowledge Hub - FAQ Section */}
      <section className="py-20 px-6 bg-card">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-4" data-testid="badge-faq">Knowledge Center</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-faq-heading">
              Frequently Asked Questions
            </h2>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1" className="bg-background rounded-lg px-6 border" data-testid="faq-item-1">
              <AccordionTrigger className="text-left font-semibold hover:no-underline">
                What makes Khewra salt different from other Himalayan salt?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Khewra Salt Mines are the world's 2nd largest and Pakistan's most iconic mineral resource. 
                Our salt is extracted from mines formed 500 million years ago, contains 84+ natural minerals, 
                and is certified by PMDC (Pakistan Mineral Development Corporation). Most "Himalayan" salt sold 
                globally comes from Khewra — we guarantee 100% authentic origin with full documentation.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="bg-background rounded-lg px-6 border" data-testid="faq-item-2">
              <AccordionTrigger className="text-left font-semibold hover:no-underline">
                Do you provide wholesale/bulk pricing for businesses?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Yes! We specialize in B2B wholesale distribution to retailers, spas, restaurants, and wellness 
                centers worldwide. We offer competitive bulk pricing, custom packaging options, private labeling, 
                and direct shipping from Pakistan. Contact our sales team for a customized quote and product catalog.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="bg-background rounded-lg px-6 border" data-testid="faq-item-3">
              <AccordionTrigger className="text-left font-semibold hover:no-underline">
                What is halotherapy and what are the health benefits?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Halotherapy (salt therapy) involves breathing micro-particles of salt in a controlled environment. 
                Benefits include respiratory relief (asthma, allergies, bronchitis), skin improvement (eczema, psoriasis), 
                stress reduction, and improved sleep. Our San Francisco center uses authentic Khewra salt to create 
                a therapeutic microclimate similar to natural salt caves. Sessions are non-invasive and suitable for all ages.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="bg-background rounded-lg px-6 border" data-testid="faq-item-4">
              <AccordionTrigger className="text-left font-semibold hover:no-underline">
                How can I verify the authenticity of your products?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Every shipment includes official PMDC (Pakistan Mineral Development Corporation) certification 
                documents that verify the origin, mineral content, and authenticity. We also provide lab analysis 
                reports, traceability documentation, and batch-specific quality assurance certificates. Our partnership 
                with PMDC ensures government-backed verification at every step.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5" className="bg-background rounded-lg px-6 border" data-testid="faq-item-5">
              <AccordionTrigger className="text-left font-semibold hover:no-underline">
                Are you interested in franchise or partnership opportunities?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Absolutely! We're expanding our halotherapy wellness center network globally and seeking qualified 
                partners for franchising, joint ventures, and distribution agreements. We provide complete setup 
                support, authentic Khewra salt supply, operational training, and marketing assistance. Contact us 
                to discuss partnership opportunities in your region.
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-4">Still have questions?</p>
            <Button asChild size="lg" data-testid="button-contact-support">
              <Link href="/contact">
                Contact Our Team
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Final Conversion Section - Dual CTAs */}
      <section className="py-24 px-6 bg-gradient-to-br from-primary/20 via-primary/10 to-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6" data-testid="text-cta-heading">
              Experience the Khewra Legacy
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
              From ancient Precambrian oceans to your doorstep — 500 million years in the making
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* B2B CTA */}
            <Card className="hover-elevate" data-testid="card-cta-b2b">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Building2 className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">For Businesses</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Wholesale pricing, bulk orders, custom packaging, and white-label solutions for 
                  retailers, spas, restaurants, and wellness centers
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>Competitive wholesale rates</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>Direct export from Pakistan</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>PMDC certification included</span>
                  </li>
                </ul>
                <Button asChild size="lg" className="w-full" data-testid="button-b2b-inquiry">
                  <Link href="/contact">
                    <Download className="mr-2 h-5 w-5" />
                    Request Wholesale Catalog
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* B2C CTA */}
            <Card className="hover-elevate" data-testid="card-cta-b2c">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">For Wellness Seekers</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Premium authentic Himalayan salt products for cooking, wellness, and home decor — 
                  directly sourced from Khewra mines
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>100% authentic Khewra salt</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>84+ essential minerals</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>Unrefined & unprocessed</span>
                  </li>
                </ul>
                <div className="space-y-3">
                  <Button asChild size="lg" className="w-full" data-testid="button-shop-products">
                    <Link href="/products">
                      Shop Premium Products
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="w-full" data-testid="button-visit-halotherapy">
                    <Link href="/halotherapy">
                      <MapPin className="mr-2 h-5 w-5" />
                      Visit SF Halotherapy Center
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <p className="text-sm text-muted-foreground mb-4">
              Questions? Our team is here to help
            </p>
            <Button asChild variant="ghost" size="lg" data-testid="button-final-contact">
              <Link href="/contact">
                Contact Us <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
