import { createBrowserRouter } from "react-router";
import Root from "./components/Root";
import SplashScreen from "./components/auth/SplashScreen";
import LoginScreen from "./components/auth/LoginScreen";
import CreateAccountScreen from "./components/auth/CreateAccountScreen";
import ForgotPasswordScreen from "./components/auth/ForgotPasswordScreen";
import BuyerHome from "./components/buyer/BuyerHome";
import SearchResults from "./components/buyer/SearchResults";
import CategoryPage from "./components/buyer/CategoryPage";
import ProductDetails from "./components/buyer/ProductDetails";
import CartScreen from "./components/buyer/CartScreen";
import CheckoutScreen from "./components/buyer/CheckoutScreen";
import PurchaseHistory from "./components/buyer/PurchaseHistory";
import BuyerProfile from "./components/buyer/BuyerProfile";
import SellerDashboard from "./components/seller/SellerDashboard";
import AddProduct from "./components/seller/AddProduct";
import EditProduct from "./components/seller/EditProduct";
import SellerProductList from "./components/seller/SellerProductList";
import SoldItems from "./components/seller/SoldItems";
import OrderManagement from "./components/seller/OrderManagement";
import EarningsOverview from "./components/seller/EarningsOverview";
import AdminDashboard from "./components/admin/AdminDashboard";
import UserManagement from "./components/admin/UserManagement";
import ProductManagement from "./components/admin/ProductManagement";
import CommissionSettings from "./components/admin/CommissionSettings";
import TransactionMonitoring from "./components/admin/TransactionMonitoring";
import PlatformEarnings from "./components/admin/PlatformEarnings";
import AdminSettings from "./components/admin/AdminSettings";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: SplashScreen },
      { path: "login", Component: LoginScreen },
      { path: "create-account", Component: CreateAccountScreen },
      { path: "forgot-password", Component: ForgotPasswordScreen },
      
      // Buyer routes
      { path: "buyer", Component: BuyerHome },
      { path: "buyer/search", Component: SearchResults },
      { path: "buyer/category/:categoryName", Component: CategoryPage },
      { path: "buyer/product/:productId", Component: ProductDetails },
      { path: "buyer/cart", Component: CartScreen },
      { path: "buyer/checkout", Component: CheckoutScreen },
      { path: "buyer/orders", Component: PurchaseHistory },
      { path: "buyer/profile", Component: BuyerProfile },
      
      // Seller routes
      { path: "seller", Component: SellerDashboard },
      { path: "seller/add-product", Component: AddProduct },
      { path: "seller/edit-product/:productId", Component: EditProduct },
      { path: "seller/products", Component: SellerProductList },
      { path: "seller/sold-items", Component: SoldItems },
      { path: "seller/orders", Component: OrderManagement },
      { path: "seller/earnings", Component: EarningsOverview },
      
      // Admin routes
      { path: "admin", Component: AdminDashboard },
      { path: "admin/users", Component: UserManagement },
      { path: "admin/products", Component: ProductManagement },
      { path: "admin/commission", Component: CommissionSettings },
      { path: "admin/transactions", Component: TransactionMonitoring },
      { path: "admin/earnings", Component: PlatformEarnings },
      { path: "admin/settings", Component: AdminSettings },
    ],
  },
]);
