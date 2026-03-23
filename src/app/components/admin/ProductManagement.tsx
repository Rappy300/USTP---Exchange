import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { ArrowLeft, Search, Eye, Ban, CheckCircle } from "lucide-react";
import { products } from "../../utils/mockData";
import { toast } from "sonner";

export default function ProductManagement() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const handleToggleProduct = (productId: string, action: "disable" | "enable") => {
    const message = action === "disable" ? "Product disabled" : "Product enabled";
    toast.success(message);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4 mb-4">
            <Button variant="ghost" size="icon" onClick={() => navigate("/admin")}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-lg font-semibold">Product Management</h1>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 max-w-6xl">
        <div className="mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-gray-500 mb-1">Total Products</p>
                <p className="text-3xl font-bold">{products.length}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-gray-500 mb-1">Active Listings</p>
                <p className="text-3xl font-bold">{products.length - 1}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-gray-500 mb-1">Disabled</p>
                <p className="text-3xl font-bold">1</p>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="space-y-4">
          {products.map((product, idx) => (
            <Card key={product.id}>
              <CardContent className="p-6">
                <div className="flex gap-4">
                  <div className="w-32 h-32 flex-shrink-0 overflow-hidden rounded-lg">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-lg font-semibold mb-1">{product.name}</h3>
                        <p className="text-sm text-gray-500 mb-2">Seller: {product.seller}</p>
                      </div>
                      <div className="flex gap-2">
                        <Badge variant="secondary">{product.condition}</Badge>
                        <Badge variant={idx === 0 ? "destructive" : "default"}>
                          {idx === 0 ? "Disabled" : "Active"}
                        </Badge>
                      </div>
                    </div>
                    <p className="text-gray-700 text-sm mb-3 line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-2xl font-bold text-blue-600">
                          ₱{product.price.toLocaleString()}
                        </p>
                        <p className="text-sm text-gray-500">
                          {product.rating} ★ ({product.reviews} reviews)
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-2" />
                          View
                        </Button>
                        {idx === 0 ? (
                          <Button
                            variant="default"
                            size="sm"
                            onClick={() => handleToggleProduct(product.id, "enable")}
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Enable
                          </Button>
                        ) : (
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleToggleProduct(product.id, "disable")}
                          >
                            <Ban className="w-4 h-4 mr-2" />
                            Disable
                          </Button>
                        )}
                      </div>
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
