import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Save } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Settings } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";

export default function SettingsPage() {
  const { toast } = useToast();
  const [settings, setSettings] = useState({
    company_name: "",
    company_email: "",
    company_phone_usa: "",
    company_phone_pakistan: "",
    company_address: "",
    company_tagline: ""
  });

  const { data: allSettings = [], isLoading } = useQuery<Settings[]>({
    queryKey: ["/api/settings"],
  });

  useEffect(() => {
    const settingsMap: Record<string, string> = {};
    allSettings.forEach(s => {
      settingsMap[s.key] = s.value;
    });
    setSettings(prev => ({ ...prev, ...settingsMap }));
  }, [allSettings]);

  const saveMutation = useMutation({
    mutationFn: async (data: { key: string; value: string }) => {
      return apiRequest("/api/settings", "POST", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/settings"] });
      toast({ title: "Settings saved successfully" });
    },
    onError: () => toast({ title: "Failed to save settings", variant: "destructive" }),
  });

  const handleSaveCompanyInfo = async () => {
    await Promise.all([
      saveMutation.mutateAsync({ key: "company_name", value: settings.company_name }),
      saveMutation.mutateAsync({ key: "company_email", value: settings.company_email }),
      saveMutation.mutateAsync({ key: "company_phone_usa", value: settings.company_phone_usa }),
      saveMutation.mutateAsync({ key: "company_phone_pakistan", value: settings.company_phone_pakistan }),
      saveMutation.mutateAsync({ key: "company_address", value: settings.company_address }),
      saveMutation.mutateAsync({ key: "company_tagline", value: settings.company_tagline }),
    ]);
  };

  if (isLoading) {
    return <div className="space-y-6"><Skeleton className="h-80 w-full" /></div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold" data-testid="text-page-title">Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your application settings and company information</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Company Information</CardTitle>
          <CardDescription>Update your company details and contact information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="company-name">Company Name</Label>
            <Input
              id="company-name"
              value={settings.company_name}
              onChange={(e) => setSettings({ ...settings, company_name: e.target.value })}
              data-testid="input-company-name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="company-tagline">Tagline</Label>
            <Input
              id="company-tagline"
              value={settings.company_tagline}
              onChange={(e) => setSettings({ ...settings, company_tagline: e.target.value })}
              placeholder="e.g., Khewra's Pure Gift to the World"
              data-testid="input-company-tagline"
            />
          </div>

          <Separator />

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="company-email">Email</Label>
              <Input
                id="company-email"
                type="email"
                value={settings.company_email}
                onChange={(e) => setSettings({ ...settings, company_email: e.target.value })}
                data-testid="input-company-email"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="company-address">Address</Label>
              <Input
                id="company-address"
                value={settings.company_address}
                onChange={(e) => setSettings({ ...settings, company_address: e.target.value })}
                data-testid="input-company-address"
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="phone-usa">Phone (USA)</Label>
              <Input
                id="phone-usa"
                type="tel"
                value={settings.company_phone_usa}
                onChange={(e) => setSettings({ ...settings, company_phone_usa: e.target.value })}
                data-testid="input-phone-usa"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone-pakistan">Phone (Pakistan)</Label>
              <Input
                id="phone-pakistan"
                type="tel"
                value={settings.company_phone_pakistan}
                onChange={(e) => setSettings({ ...settings, company_phone_pakistan: e.target.value })}
                data-testid="input-phone-pakistan"
              />
            </div>
          </div>

          <Button onClick={handleSaveCompanyInfo} disabled={saveMutation.isPending}>
            <Save className="h-4 w-4 mr-2" />
            {saveMutation.isPending ? "Saving..." : "Save Changes"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
