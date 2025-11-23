import { HeroSlider } from "@/components/hero-slider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Sparkles, Image, Navigation, Pause, Play } from "lucide-react";

export default function HeroDemo() {
  return (
    <div className="space-y-0">
      {/* Hero Slider */}
      <HeroSlider />

      {/* Features Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Dynamic Hero Slider Features</h2>
            <p className="text-xl text-muted-foreground">
              A premium, responsive hero section with smooth transitions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                  <Image className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg">5 Beautiful Slides</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Showcasing Khewra heritage, salt products, team, quality, and halotherapy wellness
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                  <Play className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Auto-Play</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Automatically transitions between slides every 5 seconds with smooth animations
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                  <Pause className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Pause on Hover</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Pauses auto-play when you hover over the slider to read content
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                  <Navigation className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Navigation Controls</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Previous/Next arrows appear on hover, plus dot indicators for direct navigation
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Fully Responsive</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Optimized for mobile, tablet, and desktop with adaptive typography and spacing
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Premium Design</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Beautiful gradient overlays, smooth transitions, and elegant animations
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Usage Instructions */}
          <div className="mt-16 max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">How to Use</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">1. Import the Component</h3>
                  <pre className="bg-muted p-4 rounded-md overflow-x-auto text-sm">
                    <code>{`import { HeroSlider } from "@/components/hero-slider";`}</code>
                  </pre>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">2. Add to Your Page</h3>
                  <pre className="bg-muted p-4 rounded-md overflow-x-auto text-sm">
                    <code>{`export default function YourPage() {
  return (
    <div>
      <HeroSlider />
      {/* Rest of your page content */}
    </div>
  );
}`}</code>
                  </pre>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">3. Customize Slides</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    Edit the <code className="bg-muted px-2 py-1 rounded">slides</code> array in <code className="bg-muted px-2 py-1 rounded">hero-slider.tsx</code> to change images, titles, and CTAs
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
