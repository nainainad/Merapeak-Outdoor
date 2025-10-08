import {
  useEffect,
  useState,
} from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import type { Product, OrderForm } from "./types";

// Components
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductCatalog from "./components/ProductCatalog";
import MultiOrderForm from "./components/MultiOrderForm";
import OrderSummary from "./components/OrderSummary";
import Footer from "./components/Footer";

// Pages customer
import CatalogPage from "./pages/CatalogPage";
import CaraSewa from "./pages/CaraSewa";
import KontakPage from "./pages/KontakPage";
import ProductDetailPage from "./pages/ProductDetailPage";

// pages admin
import Login from "./pages/Login";
import DashboardLayout from "./pages/DashboardLayout";
import DashboardHome from "./pages/DashboardHome";
import ProductsPage from "./pages/ProductsPage";
import ProfilePage from "./pages/ProfilePage";
import OrdersPage from "./pages/OrdersPage";
import TermsPage from "./pages/TermsPage";
import ManualOrderPage from "./pages/ManualOrderPage";
import ProtectedRoute from "./components/common/ProtectedRoute";

// Home Page Component
const HomePage: React.FC = () => {
  const [currentView, setCurrentView] = useState<
    "catalog" | "order-form" | "order-summary"
  >("catalog");
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);
  const [orderData, setOrderData] = useState<OrderForm | null>(null);

  const handleStartRental = () => {
    setTimeout(() => {
      const element = document.getElementById("products");
      element?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleToggleProduct = (product: Product) => {
    setSelectedProducts((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      } else {
        return [...prev, product];
      }
    });
  };

  const handleProceedToOrder = () => {
    if (selectedProducts.length > 0) {
      setCurrentView("order-form");
    } else {
      alert("Silakan pilih minimal 1 produk untuk melanjutkan!");
    }
  };

  const handleProceedToSummary = (formData: OrderForm) => {
    setOrderData(formData);
    setCurrentView("order-summary");
  };

  const handleBackToForm = () => {
    setCurrentView("order-form");
  };

  const handleConfirmOrder = () => {
    console.log("Order confirmed:", orderData);
    setSelectedProducts([]);
    setOrderData(null);
    setCurrentView("catalog");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCloseForm = () => {
    setCurrentView("catalog");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <Hero onStartRental={handleStartRental} />
        <ProductCatalog
          selectedProducts={selectedProducts}
          onToggleProduct={handleToggleProduct}
          onProceedToOrder={handleProceedToOrder}
          isFullCatalog={false}
          showLimitedProducts={true}
          showSelectionControls={false}
        />
      </main>
      <Footer />

      {currentView === "order-form" && (
        <MultiOrderForm
          selectedProducts={selectedProducts}
          onClose={handleCloseForm}
          onProceedToSummary={handleProceedToSummary}
        />
      )}

      {currentView === "order-summary" && orderData && (
        <OrderSummary
          orderData={orderData}
          onBack={handleBackToForm}
          onConfirm={handleConfirmOrder}
        />
      )}
    </div>
  );
};

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    !!localStorage.getItem("adminToken")
  );

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem("adminToken");
      setIsAuthenticated(!!token);
    };

    checkAuth();
    window.addEventListener("storage", checkAuth);
    window.addEventListener("authChange", checkAuth);

    return () => {
      window.removeEventListener("storage", checkAuth);
      window.removeEventListener("authChange", checkAuth);
    };
  }, []);

  return (
    <Router>
      <Routes>
        {/* customer */}
        <Route path="/" element={<HomePage />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/cara-sewa" element={<CaraSewa />} />
        <Route path="/kontak" element={<KontakPage />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />

        {/* admin */}
        <Route path="/admin" element={<Login />} />
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/products"
          element={
            <ProtectedRoute>
              <ProductsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/orders"
          element={
            <ProtectedRoute>
              <OrdersPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/manual-order"
          element={
            <ProtectedRoute>
              <ManualOrderPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/terms"
          element={
            <ProtectedRoute>
              <TermsPage />
            </ProtectedRoute>
          }
        />

        {/* catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
