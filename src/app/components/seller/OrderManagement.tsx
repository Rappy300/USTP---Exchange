import { useNavigate } from "react-router";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { ArrowLeft, Package } from "lucide-react";

export default function OrderManagement() {
  const navigate = useNavigate();

  const orders = [
    {
      id: "ORD-2024-001",
      buyer: "Maria Santos",
      product: "Professional Drafting Set",
      quantity: 1,
      total: 1200,
      status: "Pending",
      date: "2026-03-10",
    },
    {
      id: "ORD-2024-002",
      buyer: "Carlos Lopez",
      product: "Architectural Scale Ruler",
      quantity: 2,
      total: 700,
      status: "Processing",
      date: "2026-03-09",
    },
    {
      id: "ORD-2024-003",
      buyer: "Lisa Tan",
      product: "Watercolor Set for Renderings",
      quantity: 1,
      total: 650,
      status: "Shipped",
      date: "2026-03-08",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      case "Processing":
        return "bg-blue-100 text-blue-800";
      case "Shipped":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate("/seller")}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-lg font-semibold">Order Management</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 max-w-6xl">
        <Tabs defaultValue="all">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="all">All (3)</TabsTrigger>
            <TabsTrigger value="pending">Pending (1)</TabsTrigger>
            <TabsTrigger value="processing">Processing (1)</TabsTrigger>
            <TabsTrigger value="shipped">Shipped (1)</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {orders.map((order) => (
              <Card key={order.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-lg mb-1">{order.id}</h3>
                      <p className="text-sm text-gray-500">Date: {order.date}</p>
                    </div>
                    <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
                  </div>

                  <div className="flex items-center gap-3 mb-4">
                    <Package className="w-5 h-5 text-gray-400" />
                    <div className="flex-1">
                      <p className="font-medium">{order.product}</p>
                      <p className="text-sm text-gray-500">Quantity: {order.quantity}</p>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-sm text-gray-500">Buyer</p>
                        <p className="font-medium">{order.buyer}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500">Total</p>
                        <p className="text-xl font-bold text-blue-600">
                          ₱{order.total.toLocaleString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      {order.status === "Pending" && (
                        <>
                          <Button className="flex-1 bg-blue-600 hover:bg-blue-700">
                            Accept Order
                          </Button>
                          <Button variant="outline" className="flex-1">
                            Decline
                          </Button>
                        </>
                      )}
                      {order.status === "Processing" && (
                        <Button className="w-full bg-blue-600 hover:bg-blue-700">
                          Mark as Shipped
                        </Button>
                      )}
                      {order.status === "Shipped" && (
                        <Button variant="outline" className="w-full">
                          View Details
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="pending" className="space-y-4">
            {orders
              .filter((order) => order.status === "Pending")
              .map((order) => (
                <Card key={order.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-lg mb-1">{order.id}</h3>
                        <p className="text-sm text-gray-500">Date: {order.date}</p>
                      </div>
                      <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
                    </div>
                    <div className="flex items-center gap-3 mb-4">
                      <Package className="w-5 h-5 text-gray-400" />
                      <div className="flex-1">
                        <p className="font-medium">{order.product}</p>
                        <p className="text-sm text-gray-500">Buyer: {order.buyer}</p>
                      </div>
                      <p className="text-xl font-bold text-blue-600">
                        ₱{order.total.toLocaleString()}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button className="flex-1 bg-blue-600 hover:bg-blue-700">
                        Accept Order
                      </Button>
                      <Button variant="outline" className="flex-1">
                        Decline
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </TabsContent>

          <TabsContent value="processing" className="space-y-4">
            {orders
              .filter((order) => order.status === "Processing")
              .map((order) => (
                <Card key={order.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-lg mb-1">{order.id}</h3>
                        <p className="text-sm text-gray-500">Date: {order.date}</p>
                      </div>
                      <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
                    </div>
                    <div className="flex items-center gap-3 mb-4">
                      <Package className="w-5 h-5 text-gray-400" />
                      <div className="flex-1">
                        <p className="font-medium">{order.product}</p>
                        <p className="text-sm text-gray-500">Buyer: {order.buyer}</p>
                      </div>
                      <p className="text-xl font-bold text-blue-600">
                        ₱{order.total.toLocaleString()}
                      </p>
                    </div>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">
                      Mark as Shipped
                    </Button>
                  </CardContent>
                </Card>
              ))}
          </TabsContent>

          <TabsContent value="shipped" className="space-y-4">
            {orders
              .filter((order) => order.status === "Shipped")
              .map((order) => (
                <Card key={order.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-lg mb-1">{order.id}</h3>
                        <p className="text-sm text-gray-500">Date: {order.date}</p>
                      </div>
                      <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
                    </div>
                    <div className="flex items-center gap-3 mb-4">
                      <Package className="w-5 h-5 text-gray-400" />
                      <div className="flex-1">
                        <p className="font-medium">{order.product}</p>
                        <p className="text-sm text-gray-500">Buyer: {order.buyer}</p>
                      </div>
                      <p className="text-xl font-bold text-blue-600">
                        ₱{order.total.toLocaleString()}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
