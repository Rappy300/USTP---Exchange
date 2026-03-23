import { useNavigate } from "react-router";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { ArrowLeft, Edit, Plus } from "lucide-react";
import { products } from "../../utils/mockData";

export default function SellerProductList() {
  const navigate = useNavigate();
  const myProducts = products;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => navigate("/seller")}>
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <h1 className="text-lg font-semibold">My Products</h1>
            </div>
            <Button
              className="bg-blue-600 hover:bg-blue-700"
              onClick={() => navigate("/seller/add-product")}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Product
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 max-w-6xl">
        <Tabs defaultValue="all">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="all">All ({myProducts.length})</TabsTrigger>
            <TabsTrigger value="active">Active (10)</TabsTrigger>
            <TabsTrigger value="sold">Sold (24)</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {myProducts.map((product) => (
              <Card key={product.id} className="hover:shadow-lg transition-shadow">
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
                          <p className="text-sm text-gray-500 mb-2">{product.category}</p>
                        </div>
                        <Badge variant="secondary">{product.condition}</Badge>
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
                        <Button
                          onClick={() => navigate(`/seller/edit-product/${product.id}`)}
                        >
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="active" className="space-y-4">
            {myProducts.slice(0, 4).map((product) => (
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
                          <Badge className="bg-green-100 text-green-800">Active</Badge>
                        </div>
                      </div>
                      <p className="text-gray-700 text-sm mb-3 line-clamp-2">
                        {product.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <p className="text-2xl font-bold text-blue-600">
                          ₱{product.price.toLocaleString()}
                        </p>
                        <Button
                          onClick={() => navigate(`/seller/edit-product/${product.id}`)}
                        >
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="sold">
            <div className="text-center py-12">
              <p className="text-gray-500 mb-4">View your sold items in the Sold Items page</p>
              <Button onClick={() => navigate("/seller/sold-items")}>
                Go to Sold Items
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
