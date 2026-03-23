import { useNavigate } from "react-router";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { GraduationCap, Package, DollarSign, ShoppingBag, Plus, TrendingUp } from "lucide-react";
import { products } from "../../utils/mockData";

export default function SellerDashboard() {
  const navigate = useNavigate();
  
  const myProducts = products.slice(0, 3);
  const stats = {
    totalProducts: 12,
    activeListing: 10,
    soldItems: 24,
    totalEarnings: 18500,
    pendingOrders: 3,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-blue-600 text-white sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-8 h-8" />
              <div>
                <h1 className="text-xl font-bold">Seller Dashboard</h1>
                <p className="text-sm text-blue-100">Manage your store</p>
              </div>
            </div>
            <Button
              className="bg-yellow-400 text-blue-900 hover:bg-yellow-500"
              onClick={() => navigate("/buyer")}
            >
              Switch to Buyer
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Package className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Products</p>
                  <p className="text-2xl font-bold">{stats.totalProducts}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <ShoppingBag className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Sold</p>
                  <p className="text-2xl font-bold">{stats.soldItems}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Earnings</p>
                  <p className="text-2xl font-bold">₱{stats.totalEarnings.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Pending</p>
                  <p className="text-2xl font-bold">{stats.pendingOrders}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
          <div className="grid md:grid-cols-4 gap-4">
            <Button
              className="h-auto py-6 flex flex-col gap-2 bg-blue-600 hover:bg-blue-700"
              onClick={() => navigate("/seller/add-product")}
            >
              <Plus className="w-8 h-8" />
              <span>Add Product</span>
            </Button>
            <Button
              variant="outline"
              className="h-auto py-6 flex flex-col gap-2"
              onClick={() => navigate("/seller/products")}
            >
              <Package className="w-8 h-8" />
              <span>My Products</span>
            </Button>
            <Button
              variant="outline"
              className="h-auto py-6 flex flex-col gap-2"
              onClick={() => navigate("/seller/orders")}
            >
              <ShoppingBag className="w-8 h-8" />
              <span>Orders</span>
            </Button>
            <Button
              variant="outline"
              className="h-auto py-6 flex flex-col gap-2"
              onClick={() => navigate("/seller/earnings")}
            >
              <DollarSign className="w-8 h-8" />
              <span>Earnings</span>
            </Button>
          </div>
        </div>

        {/* Recent Products */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Recent Products</CardTitle>
              <Button variant="link" onClick={() => navigate("/seller/products")}>
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {myProducts.map((product) => (
                <div key={product.id} className="flex items-center gap-4 p-4 border rounded-lg">
                  <div className="w-20 h-20 overflow-hidden rounded-lg flex-shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">{product.name}</h3>
                    <p className="text-sm text-gray-500 mb-2">{product.category}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-blue-600">
                        ₱{product.price.toLocaleString()}
                      </span>
                      <Badge variant="secondary">{product.condition}</Badge>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate(`/seller/edit-product/${product.id}`)}
                  >
                    Edit
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
