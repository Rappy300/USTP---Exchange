import { useNavigate } from "react-router";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { ArrowLeft } from "lucide-react";
import { products } from "../../utils/mockData";

export default function SoldItems() {
  const navigate = useNavigate();
  const soldItems = products.slice(0, 4).map((product, idx) => ({
    ...product,
    soldDate: `2026-${String(3 - idx).padStart(2, '0')}-${String(10 + idx).padStart(2, '0')}`,
    buyer: `Student ${idx + 1}`,
    quantity: idx + 1,
  }));

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate("/seller")}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-lg font-semibold">Sold Items</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 max-w-6xl">
        <div className="mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-gray-500 mb-1">Total Sold</p>
                <p className="text-3xl font-bold">24</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-gray-500 mb-1">This Month</p>
                <p className="text-3xl font-bold">8</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-gray-500 mb-1">Revenue</p>
                <p className="text-3xl font-bold text-blue-600">₱18,500</p>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="space-y-4">
          {soldItems.map((item, idx) => (
            <Card key={idx}>
              <CardContent className="p-6">
                <div className="flex gap-4">
                  <div className="w-32 h-32 flex-shrink-0 overflow-hidden rounded-lg">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-lg font-semibold mb-1">{item.name}</h3>
                        <p className="text-sm text-gray-500">Sold to: {item.buyer}</p>
                        <p className="text-sm text-gray-500">Date: {item.soldDate}</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800">Completed</Badge>
                    </div>
                    <p className="text-gray-700 text-sm mb-3 line-clamp-1">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                        <p className="text-2xl font-bold text-blue-600">
                          ₱{(item.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                      <Button variant="outline">View Details</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
