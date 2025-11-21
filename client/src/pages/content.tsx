import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Save, Plus, Edit, Trash2 } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import executiveUrl from "@assets/generated_images/male_executive_headshot.png";
import professionalUrl from "@assets/generated_images/male_professional_headshot.png";

// TODO: remove mock data
const mockTeamMembers = [
  {
    id: "1",
    name: "Dr. Abdul Rasheed",
    role: "CEO & Founder",
    bio: "Founder and Chairman of The Crystal Legacy, committed to ethical trade and sustainability.",
    image: executiveUrl,
  },
  {
    id: "2",
    name: "Rafique Ahmed Buller",
    role: "Lead Director - Pakistan",
    bio: "Founding Strategic & Lead Director, shaping Pakistan's mineral heritage into a global wellness force.",
    image: professionalUrl,
  },
];

export default function Content() {
  const [companyProfile, setCompanyProfile] = useState(
    "Dr Abdul PHS – The Crystal Legacy – USA is a premier global exporter and promoter of Himalayan Pink Salt, sourced directly from the historic Khewra Salt Mines in Pakistan."
  );
  const [mission, setMission] = useState(
    "To supply pure Himalayan salt worldwide with transparency, sustainability, and educational awareness — while building a global network of halotherapy centers."
  );
  const [vision, setVision] = useState(
    "To represent the true heritage of Khewra globally and become the most trusted, authentic, and innovative brand in Himalayan Pink Salt and mineral-based wellness."
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold" data-testid="text-page-title">Content Management</h1>
        <p className="text-sm text-muted-foreground">Manage your website content and team information</p>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList>
          <TabsTrigger value="profile" data-testid="tab-profile">Company Profile</TabsTrigger>
          <TabsTrigger value="team" data-testid="tab-team">Team Members</TabsTrigger>
          <TabsTrigger value="mission" data-testid="tab-mission">Mission & Vision</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Company Profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="profile">About Dr Abdul PHS LLC</Label>
                <Textarea
                  id="profile"
                  value={companyProfile}
                  onChange={(e) => setCompanyProfile(e.target.value)}
                  rows={8}
                  data-testid="textarea-profile"
                />
              </div>
              <Button onClick={() => console.log("Profile saved")} data-testid="button-save-profile">
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="team" className="space-y-4">
          <div className="flex justify-end mb-4">
            <Button data-testid="button-add-member">
              <Plus className="h-4 w-4 mr-2" />
              Add Team Member
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {mockTeamMembers.map((member) => (
              <Card key={member.id} data-testid={`card-member-${member.id}`}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={member.image} alt={member.name} />
                      <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="font-semibold">{member.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{member.role}</p>
                      <p className="text-sm">{member.bio}</p>
                      <div className="flex gap-2 mt-4">
                        <Button size="sm" variant="outline" onClick={() => console.log("Edit member", member.id)} data-testid={`button-edit-member-${member.id}`}>
                          <Edit className="h-3 w-3 mr-1" />
                          Edit
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => console.log("Delete member", member.id)} data-testid={`button-delete-member-${member.id}`}>
                          <Trash2 className="h-3 w-3 mr-1" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="mission" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Mission Statement</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="mission">Our Mission</Label>
                <Textarea
                  id="mission"
                  value={mission}
                  onChange={(e) => setMission(e.target.value)}
                  rows={4}
                  data-testid="textarea-mission"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Vision Statement</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="vision">Our Vision</Label>
                <Textarea
                  id="vision"
                  value={vision}
                  onChange={(e) => setVision(e.target.value)}
                  rows={4}
                  data-testid="textarea-vision"
                />
              </div>
              <Button onClick={() => console.log("Mission & Vision saved")} data-testid="button-save-mission-vision">
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
