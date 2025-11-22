import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Content } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";

export default function Content() {
  const { toast } = useToast();
  const [profile, setProfile] = useState("");
  const [mission, setMission] = useState("");
  const [vision, setVision] = useState("");

  const { data: contentList = [], isLoading } = useQuery<Content[]>({
    queryKey: ["/api/content"],
  });

  useEffect(() => {
    const profileContent = contentList.find(c => c.type === "profile");
    const missionContent = contentList.find(c => c.type === "mission");
    const visionContent = contentList.find(c => c.type === "vision");

    if (profileContent) setProfile(profileContent.body);
    if (missionContent) setMission(missionContent.body);
    if (visionContent) setVision(visionContent.body);
  }, [contentList]);

  const saveMutation = useMutation({
    mutationFn: async (data: { type: string; body: string; title: string }) => {
      const existing = contentList.find(c => c.type === data.type);
      if (existing) {
        return apiRequest(`/api/content/${existing.id}`, "PATCH", { body: data.body });
      } else {
        return apiRequest("/api/content", "POST", { type: data.type, title: data.title, body: data.body });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/content"] });
      toast({ title: "Content saved successfully" });
    },
    onError: () => toast({ title: "Failed to save content", variant: "destructive" }),
  });

  const handleSaveProfile = () => {
    saveMutation.mutate({ type: "profile", title: "Company Profile", body: profile });
  };

  const handleSaveMission = () => {
    saveMutation.mutate({ type: "mission", title: "Mission", body: mission });
  };

  const handleSaveVision = () => {
    saveMutation.mutate({ type: "vision", title: "Vision", body: vision });
  };

  if (isLoading) {
    return <div className="space-y-6"><Skeleton className="h-96 w-full" /></div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold" data-testid="text-page-title">Content Management</h1>
        <p className="text-sm text-muted-foreground">Manage your website content</p>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList>
          <TabsTrigger value="profile" data-testid="tab-profile">Company Profile</TabsTrigger>
          <TabsTrigger value="mission" data-testid="tab-mission">Mission</TabsTrigger>
          <TabsTrigger value="vision" data-testid="tab-vision">Vision</TabsTrigger>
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
                  value={profile}
                  onChange={(e) => setProfile(e.target.value)}
                  rows={8}
                  data-testid="textarea-profile"
                />
              </div>
              <Button onClick={handleSaveProfile} disabled={saveMutation.isPending}>
                <Save className="h-4 w-4 mr-2" />
                {saveMutation.isPending ? "Saving..." : "Save Changes"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="mission" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Our Mission</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="mission">Mission Statement</Label>
                <Textarea
                  id="mission"
                  value={mission}
                  onChange={(e) => setMission(e.target.value)}
                  rows={8}
                  data-testid="textarea-mission"
                />
              </div>
              <Button onClick={handleSaveMission} disabled={saveMutation.isPending}>
                <Save className="h-4 w-4 mr-2" />
                {saveMutation.isPending ? "Saving..." : "Save Changes"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="vision" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Our Vision</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="vision">Vision Statement</Label>
                <Textarea
                  id="vision"
                  value={vision}
                  onChange={(e) => setVision(e.target.value)}
                  rows={8}
                  data-testid="textarea-vision"
                />
              </div>
              <Button onClick={handleSaveVision} disabled={saveMutation.isPending}>
                <Save className="h-4 w-4 mr-2" />
                {saveMutation.isPending ? "Saving..." : "Save Changes"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
