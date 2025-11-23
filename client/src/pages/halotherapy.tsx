import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useState, useEffect } from "react";
import { useContentStore } from "@/store/contentStore";
import wellnessImage from "@assets/generated_images/halotherapy_wellness_center_interior.png";
import saltCrystalsUrl from "@assets/generated_images/pink_salt_crystals_closeup.png";
import halotherapyRoomImage from "@assets/generated_images/modern_halotherapy_salt_room_interior.png";
import halotherapyBanner from "@assets/generated_images/dramatic_halotherapy_salt_cave_banner.png";
import video1 from "@assets/1 Khewra Halotherapy Centre_1763868143421.mp4";
import video2 from "@assets/2_1763868158679.mp4";
import video3 from "@assets/3_1763868169005.mp4";
import sfCenterVideo from "@assets/generated_videos/san_francisco_halotherapy_wellness_center.mp4";

export default function Halotherapy() {
  const [activeVideo, setActiveVideo] = useState(0);
  const videos = [
    { src: video1, title: "Khewra Halotherapy Centre Tour" },
    { src: video2, title: "Wellness Center Facilities" },
    { src: video3, title: "Salt Therapy Room Experience" }
  ];

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={halotherapyBanner}
            alt="Halotherapy Wellness Center"
            className="w-full h-full object-cover"
            data-testid="img-hero-banner"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 drop-shadow-2xl" data-testid="text-page-title">Halotherapy Wellness Centers</h1>
          <p className="text-xl md:text-2xl lg:text-3xl text-white max-w-3xl mx-auto drop-shadow-lg font-light">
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
                src={halotherapyRoomImage}
                alt="Modern Halotherapy Salt Room"
                className="rounded-lg w-full h-auto shadow-lg"
                data-testid="img-halotherapy-room"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Video Gallery Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-semibold mb-4">Experience Our Wellness Center</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Take a virtual tour of the Khewra Halotherapy Centre and discover the authentic salt therapy experience
            </p>
          </div>

          {/* Main Video Display */}
          <div className="mb-8">
            <div className="relative aspect-video rounded-lg overflow-hidden bg-black">
              <video
                key={activeVideo}
                controls
                muted
                autoPlay
                playsInline
                className="w-full h-full"
                data-testid="video-gallery-player"
                data-active-index={activeVideo}
              >
                <source src={videos[activeVideo].src} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <div className="mt-4 text-center">
              <h3 className="text-xl font-semibold" data-testid="text-video-title">
                {videos[activeVideo].title}
              </h3>
            </div>
          </div>

          {/* Video Thumbnails */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {videos.map((video, index) => (
              <button
                key={index}
                onClick={() => setActiveVideo(index)}
                className={`relative aspect-video rounded-lg overflow-hidden transition-all ${
                  activeVideo === index
                    ? 'ring-4 ring-primary scale-105'
                    : 'opacity-70 hover:opacity-100 hover:scale-105'
                }`}
                data-testid={`button-video-${index}`}
              >
                <video
                  src={video.src}
                  className="w-full h-full object-cover"
                  muted
                  preload="metadata"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <div className="h-12 w-12 rounded-full bg-white/90 flex items-center justify-center">
                    <svg
                      className="h-6 w-6 text-primary ml-1"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
                {activeVideo !== index && (
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                    <p className="text-white text-sm font-medium truncate">
                      {video.title}
                    </p>
                  </div>
                )}
              </button>
            ))}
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
              <div className="relative aspect-video rounded-lg overflow-hidden bg-black shadow-2xl">
                <video
                  src={sfCenterVideo}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                  data-testid="video-sf-center"
                />
              </div>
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
