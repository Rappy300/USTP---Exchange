import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Switch } from "../ui/switch";
import { ArrowLeft, LogOut } from "lucide-react";
import { toast } from "sonner";

export default function AdminSettings() {
  const navigate = useNavigate();
  const [settings, setSettings] = useState({
    platformName: "USTP Exchange",
    platformEmail: "admin@ustp.edu.ph",
    supportEmail: "support@ustp.edu.ph",
    allowRegistration: true,
    requireEmailVerification: true,
    autoApproveProducts: false,
    maintenanceMode: false,
  });

  const handleSave = () => {
    toast.success("Settings saved successfully!");
  };

  const handleLogout = () => {
    toast.success("Logged out successfully");
    setTimeout(() => navigate("/login"), 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate("/admin")}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-lg font-semibold">Admin Settings</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 max-w-4xl">
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Platform Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="platformName">Platform Name</Label>
              <Input
                id="platformName"
                value={settings.platformName}
                onChange={(e) =>
                  setSettings({ ...settings, platformName: e.target.value })
                }
              />
            </div>
            <div>
              <Label htmlFor="platformEmail">Platform Email</Label>
              <Input
                id="platformEmail"
                type="email"
                value={settings.platformEmail}
                onChange={(e) =>
                  setSettings({ ...settings, platformEmail: e.target.value })
                }
              />
            </div>
            <div>
              <Label htmlFor="supportEmail">Support Email</Label>
              <Input
                id="supportEmail"
                type="email"
                value={settings.supportEmail}
                onChange={(e) =>
                  setSettings({ ...settings, supportEmail: e.target.value })
                }
              />
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Platform Features</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <Label className="text-base">Allow New Registrations</Label>
                <p className="text-sm text-gray-500">
                  Allow new users to create accounts on the platform
                </p>
              </div>
              <Switch
                checked={settings.allowRegistration}
                onCheckedChange={(checked) =>
                  setSettings({ ...settings, allowRegistration: checked })
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex-1">
                <Label className="text-base">Require Email Verification</Label>
                <p className="text-sm text-gray-500">
                  Users must verify their email before accessing the platform
                </p>
              </div>
              <Switch
                checked={settings.requireEmailVerification}
                onCheckedChange={(checked) =>
                  setSettings({ ...settings, requireEmailVerification: checked })
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex-1">
                <Label className="text-base">Auto-Approve Products</Label>
                <p className="text-sm text-gray-500">
                  Automatically approve new product listings without review
                </p>
              </div>
              <Switch
                checked={settings.autoApproveProducts}
                onCheckedChange={(checked) =>
                  setSettings({ ...settings, autoApproveProducts: checked })
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex-1">
                <Label className="text-base">Maintenance Mode</Label>
                <p className="text-sm text-gray-500">
                  Put the platform in maintenance mode (only admins can access)
                </p>
              </div>
              <Switch
                checked={settings.maintenanceMode}
                onCheckedChange={(checked) =>
                  setSettings({ ...settings, maintenanceMode: checked })
                }
              />
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Terms & Policies</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="terms">Terms of Service</Label>
              <Textarea
                id="terms"
                rows={4}
                placeholder="Enter terms of service..."
              />
            </div>
            <div>
              <Label htmlFor="privacy">Privacy Policy</Label>
              <Textarea
                id="privacy"
                rows={4}
                placeholder="Enter privacy policy..."
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-4">
          <Button onClick={handleSave} className="flex-1 bg-blue-600 hover:bg-blue-700">
            Save All Changes
          </Button>
          <Button
            variant="outline"
            onClick={handleLogout}
            className="text-red-600 hover:bg-red-50"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </main>
    </div>
  );
}
