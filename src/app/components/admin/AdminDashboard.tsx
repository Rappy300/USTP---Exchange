import { useNavigate } from "react-router";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Users, ShoppingBag, Package, DollarSign, TrendingUp, Settings } from "lucide-react";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const stats = {
    totalUsers: 156,
    totalSellers: 45,
    totalBuyers: 111,
    totalProducts: 342,
    totalEarnings: 125000,
    commission: 12500,
    activeTransactions: 28,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-blue-600 text-white sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Admin Dashboard</h1>
              <p className="text-sm text-blue-100">USTP Exchange</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-blue-700"
              onClick={() => navigate("/admin/settings")}
            >
              <Settings className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center">
                  <Users className="w-7 h-7 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total Users</p>
                  <p className="text-3xl font-bold">{stats.totalUsers}</p>
                  <p className="text-xs text-gray-400">
                    {stats.totalSellers} sellers, {stats.totalBuyers} buyers
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center">
                  <Package className="w-7 h-7 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total Products</p>
                  <p className="text-3xl font-bold">{stats.totalProducts}</p>
                  <div className="flex items-center gap-1 text-green-600 text-xs">
                    <TrendingUp className="w-3 h-3" />
                    <span>+23 this week</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 bg-yellow-100 rounded-full flex items-center justify-center">
                  <DollarSign className="w-7 h-7 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total Earnings</p>
                  <p className="text-3xl font-bold">₱{(stats.totalEarnings / 1000).toFixed(0)}K</p>
                  <p className="text-xs text-gray-400">Commission: ₱{(stats.commission / 1000).toFixed(1)}K</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center">
                  <ShoppingBag className="w-7 h-7 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Active Orders</p>
                  <p className="text-3xl font-bold">{stats.activeTransactions}</p>
                  <p className="text-xs text-gray-400">In progress</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Management</h2>
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
            <Card
              className="cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => navigate("/admin/users")}
            >
              <CardContent className="p-6 text-center">
                <Users className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                <h3 className="font-semibold mb-1">User Management</h3>
                <p className="text-sm text-gray-500">Manage users & sellers</p>
              </CardContent>
            </Card>

            <Card
              className="cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => navigate("/admin/products")}
            >
              <CardContent className="p-6 text-center">
                <Package className="w-12 h-12 text-green-600 mx-auto mb-3" />
                <h3 className="font-semibold mb-1">Product Management</h3>
                <p className="text-sm text-gray-500">Monitor all products</p>
              </CardContent>
            </Card>

            <Card
              className="cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => navigate("/admin/transactions")}
            >
              <CardContent className="p-6 text-center">
                <ShoppingBag className="w-12 h-12 text-yellow-600 mx-auto mb-3" />
                <h3 className="font-semibold mb-1">Transactions</h3>
                <p className="text-sm text-gray-500">View all transactions</p>
              </CardContent>
            </Card>

            <Card
              className="cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => navigate("/admin/earnings")}
            >
              <CardContent className="p-6 text-center">
                <DollarSign className="w-12 h-12 text-purple-600 mx-auto mb-3" />
                <h3 className="font-semibold mb-1">Platform Earnings</h3>
                <p className="text-sm text-gray-500">Revenue analytics</p>
              </CardContent>
            </Card>

            <Card
              className="cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => navigate("/admin/commission")}
            >
              <CardContent className="p-6 text-center">
                <Settings className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                <h3 className="font-semibold mb-1">Commission Settings</h3>
                <p className="text-sm text-gray-500">Configure rates</p>
              </CardContent>
            </Card>

            <Card
              className="cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => navigate("/admin/settings")}
            >
              <CardContent className="p-6 text-center">
                <Settings className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                <h3 className="font-semibold mb-1">Admin Settings</h3>
                <p className="text-sm text-gray-500">Platform settings</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { action: "New user registered", user: "Juan Dela Cruz", time: "5 minutes ago" },
                { action: "Product listed", user: "Maria Santos", time: "15 minutes ago" },
                { action: "Transaction completed", user: "Carlos Lopez", time: "1 hour ago" },
                { action: "Product reported", user: "Ana Garcia", time: "2 hours ago" },
              ].map((activity, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">{activity.action}</p>
                    <p className="text-sm text-gray-500">by {activity.user}</p>
                  </div>
                  <p className="text-sm text-gray-400">{activity.time}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
