import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import executiveUrl from "@assets/generated_images/male_executive_headshot.png";
import professionalUrl from "@assets/generated_images/male_professional_headshot.png";

const teamMembers = [
  {
    id: "1",
    name: "Dr. Abdul Rasheed",
    role: "CEO & Founder",
    bio: "As Founder and Chairman of The Crystal Legacy, Dr. Abdul Rasheed is honored to represent Pakistan's mineral treasures on the global stage. His vision includes establishing world-class Halotherapy Centers, beginning with San Francisco, California, positioning Pakistan as a leader in mineral-based wellness innovation.",
    image: executiveUrl,
    message: "Our journey is not just about salt — it is about legacy, dignity, and impact."
  },
  {
    id: "2",
    name: "Rafique Ahmed Buller",
    role: "Lead Director - Pakistan",
    bio: "Founding Strategic & Lead Director for Dr Abdul PHS LLC USA in Pakistan, carrying the responsibility of transforming Pakistan's mineral heritage into a global force for wellness, prosperity, and cultural pride. In partnership with PMDC, shaping a future where Khewra treasures become a worldwide wellness revolution.",
    image: professionalUrl,
    message: "Minerals for Wellness, Legacy for Generations."
  },
  {
    id: "3",
    name: "Malik Nadeem",
    role: "Director Sales & Marketing - Pakistan",
    bio: "A visionary marketing strategist with a Master's in Mass Communication, Malik Nadeem combines academic excellence with entrepreneurial instinct. His deep knowledge of Pink Himalayan Salt stems from years of field research and hands-on experience in production, quality control, and packaging innovation.",
    image: professionalUrl,
  },
  {
    id: "4",
    name: "Naeem Khalid",
    role: "Director",
    bio: "CEO of Blueocean Tech Impax (Pvt.) Limited with over 25 years of distinguished experience across law, education, real estate, energy, and international business management. He contributes to advancing global wellness initiatives through mineral-based innovation and halotherapy centers.",
    image: executiveUrl,
  },
  {
    id: "5",
    name: "Mazhar Hussain",
    role: "Director",
    bio: "Director of Blueocean Tech Impax (Pvt.) Limited with over 15 years of experience in import/export, supply chain management, sales, and marketing. He supports Dr Abdul PHS LLC USA's mission of promoting wellness and mineral-based innovation on a global scale.",
    image: professionalUrl,
  },
  {
    id: "6",
    name: "Fahd Rasheed",
    role: "Director of Sales & Marketing - USA",
    bio: "An accomplished businessman with more than 12 years of progressive experience in the United States market. Fahd plays a pivotal role in developing brand identity, building customer trust, and expanding the market presence of Khewra Pink Himalayan Salt products across the USA.",
    image: executiveUrl,
  },
];

export default function Team() {
  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-page-title">Our Leadership Team</h1>
          <p className="text-xl text-muted-foreground">
            Meet the visionaries driving Dr Abdul PHS LLC's mission to transform Pakistan's mineral heritage into global wellness
          </p>
        </div>
      </section>

      {/* Leadership Messages */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto space-y-16">
          {teamMembers.slice(0, 2).map((member) => (
            <Card key={member.id} className="overflow-hidden" data-testid={`card-leader-${member.id}`}>
              <CardContent className="p-0">
                <div className="grid md:grid-cols-3 gap-0">
                  <div className="bg-muted/30 p-8 flex items-center justify-center">
                    <Avatar className="h-48 w-48">
                      <AvatarImage src={member.image} alt={member.name} />
                      <AvatarFallback className="text-3xl">{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                  </div>
                  <div className="md:col-span-2 p-8">
                    <h3 className="text-2xl font-semibold mb-2">{member.name}</h3>
                    <p className="text-primary font-medium mb-4">{member.role}</p>
                    <p className="text-muted-foreground mb-4">{member.bio}</p>
                    {member.message && (
                      <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground">
                        "{member.message}"
                      </blockquote>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-semibold text-center mb-12">Board of Directors</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.slice(2).map((member) => (
              <Card key={member.id} data-testid={`card-member-${member.id}`}>
                <CardContent className="p-6">
                  <div className="flex flex-col items-center text-center">
                    <Avatar className="h-24 w-24 mb-4">
                      <AvatarImage src={member.image} alt={member.name} />
                      <AvatarFallback className="text-xl">{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                    <p className="text-sm text-primary font-medium mb-3">{member.role}</p>
                    <p className="text-sm text-muted-foreground">{member.bio}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
