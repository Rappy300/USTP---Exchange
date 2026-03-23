import { useNavigate, useParams } from "react-router";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { ArrowLeft } from "lucide-react";
import { categories, products } from "../../utils/mockData";

export default function CategoryPage() {
  const navigate = useNavigate();
  const { categoryName } = useParams();
  
  const category = categories.find((c) => c.id === categoryName);
  const categoryProducts = products.filter((p) => p.category === categoryName);

  if (!category) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Category not found</p>
          <Button onClick={() => navigate("/buyer")}>Back to Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/buyer")}
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold flex items-center gap-2">
                <span className="text-3xl">{category.icon}</span>
                {category.name}
              </h1>
              <p className="text-sm text-gray-600">{categoryProducts.length} products</p>
            </div>
          </div>
        </div>
      </header>

      {/* Products */}
      <main className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoryProducts.map((product) => (
            <Card
              key={product.id}
              className="cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => navigate(`/buyer/product/${product.id}`)}
            >
              <div className="aspect-video w-full overflow-hidden rounded-t-lg">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-2 line-clamp-1">{product.name}</h3>
                <p className="text-sm text-gray-600 mb-2">{product.seller}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-blue-600">₱{product.price}</span>
                  <Badge variant="secondary">{product.condition}</Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {categoryProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No products in this category yet</p>
          </div>
        )}
      </main>
    </div>
  );
}
