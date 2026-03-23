import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Slider } from "../ui/slider";
import { ArrowLeft, Percent } from "lucide-react";
import { toast } from "sonner";

export default function CommissionSettings() {
  const navigate = useNavigate();
  const [commission, setCommission] = useState([10]);
  const [minCommission, setMinCommission] = useState("10");
  const [maxCommission, setMaxCommission] = useState("100");

  const handleSave = () => {
    toast.success("Commission settings updated successfully!");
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
            <h1 className="text-lg font-semibold">Commission Settings</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 max-w-4xl">
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Current Commission Structure</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Percent className="w-5 h-5 text-blue-600" />
                  <p className="text-sm text-gray-600">Commission Rate</p>
                </div>
                <p className="text-3xl font-bold text-blue-600">{commission[0]}%</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg text-center">
                <p className="text-sm text-gray-600 mb-2">Total Collected</p>
                <p className="text-3xl font-bold text-green-600">₱12,500</p>
              </div>
              <div className="p-4 bg-yellow-50 rounded-lg text-center">
                <p className="text-sm text-gray-600 mb-2">This Month</p>
                <p className="text-3xl font-bold text-yellow-600">₱3,200</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Update Commission Rate</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <Label>Platform Commission (%)</Label>
                <div className="flex items-center gap-2">
                  <Percent className="w-5 h-5 text-gray-400" />
                  <span className="text-3xl font-bold text-blue-600">{commission[0]}%</span>
                </div>
              </div>
              <Slider
                value={commission}
                onValueChange={setCommission}
                max={30}
                step={0.5}
                className="mb-2"
              />
              <p className="text-sm text-gray-500">
                Adjust the percentage commission charged on each transaction
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="minCommission">Minimum Commission (₱)</Label>
                <Input
                  id="minCommission"
                  type="number"
                  value={minCommission}
                  onChange={(e) => setMinCommission(e.target.value)}
                  placeholder="10"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Minimum commission amount per transaction
                </p>
              </div>
              <div>
                <Label htmlFor="maxCommission">Maximum Commission (₱)</Label>
                <Input
                  id="maxCommission"
                  type="number"
                  value={maxCommission}
                  onChange={(e) => setMaxCommission(e.target.value)}
                  placeholder="100"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Maximum commission amount per transaction
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Commission Examples</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { price: 500, commission: (500 * commission[0]) / 100 },
                { price: 1000, commission: (1000 * commission[0]) / 100 },
                { price: 2000, commission: (2000 * commission[0]) / 100 },
                { price: 5000, commission: (5000 * commission[0]) / 100 },
              ].map((example, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div>
                    <p className="text-sm text-gray-500">Transaction Amount</p>
                    <p className="text-lg font-semibold">₱{example.price.toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">Commission ({commission[0]}%)</p>
                    <p className="text-lg font-semibold text-blue-600">
                      ₱{example.commission.toFixed(2)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">Seller Receives</p>
                    <p className="text-lg font-semibold text-green-600">
                      ₱{(example.price - example.commission).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-4 mt-6">
          <Button onClick={handleSave} className="flex-1 bg-blue-600 hover:bg-blue-700">
            Save Changes
          </Button>
          <Button variant="outline" onClick={() => navigate("/admin")}>
            Cancel
          </Button>
        </div>
      </main>
    </div>
  );
}
