import React from "react";
import {
  Link,
  useLocation,
} from "react-router-dom";
import { Tent } from "lucide-react";

const Sidebar: React.FC =
  () => {
    const location =
      useLocation();

    const menuItems = [
      {
        name: "Dashboard",
        path: "/admin/dashboard",
        icon: "🏠",
      },
      {
        name: "Produk",
        path: "/admin/products",
        icon: "📦",
      },
      {
        name: "Profil",
        path: "/admin/profile",
        icon: "👤",
      },
      {
        name: "Daftar pesanan",
        path: "/admin/orders",
        icon: "📋",
      },
      {
        name: "Buat Pesanan",
        path: "/admin/manual-order",
        icon: "➕",
      },
      {
        name: "Syarat & Ketentuan",
        path: "/admin/terms",
        icon: "📄",
      },
    ];

    return (
      <div className="w-64 bg-gray-800 text-white flex-shrink-0">
        <div className="p-6">
          <h1 className="text-2xl font-bold flex items-center">
            <Tent className="mr-2" />
            GoCamping
          </h1>
        </div>

        <nav className="mt-8">
          {menuItems.map(
            (
              item,
              index
            ) => (
              <Link
                key={
                  index
                }
                to={
                  item.path
                }
                className={`w-full flex items-center px-6 py-3 text-left hover:bg-gray-700 transition-colors ${
                  location.pathname ===
                  item.path
                    ? "bg-gray-700 border-r-4 border-blue-500"
                    : ""
                }`}
              >
                <span className="mr-3 text-lg">
                  {
                    item.icon
                  }
                </span>
                <span className="font-medium">
                  {
                    item.name
                  }
                </span>
              </Link>
            )
          )}
        </nav>
      </div>
    );
  };

export default Sidebar;
