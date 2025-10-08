import React, {
  useState,
} from "react";
import {
  useNavigate,
  useLocation,
} from "react-router-dom";

const Header: React.FC =
  () => {
    const [
      isMenuOpen,
      setIsMenuOpen,
    ] = useState(false);
    const navigate =
      useNavigate();
    const location =
      useLocation();

    const toggleMenu =
      () => {
        setIsMenuOpen(
          !isMenuOpen
        );
      };

    const handleNavClick =
      (
        path: string,
        sectionId?: string
      ) => {
        setIsMenuOpen(
          false
        ); // Close menu after click on mobile

        if (
          path === "/"
        ) {
          if (
            location.pathname !==
            "/"
          ) {
            navigate(
              "/"
            );
          } else if (
            sectionId
          ) {
            const element =
              document.getElementById(
                sectionId
              );
            element?.scrollIntoView(
              {
                behavior:
                  "smooth",
              }
            );
          } else {
            window.scrollTo(
              {
                top: 0,
                behavior:
                  "smooth",
              }
            );
          }
        } else {
          navigate(
            path
          );
        }
      };

    const handleLogoClick =
      () => {
        if (
          location.pathname !==
          "/"
        ) {
          navigate("/");
        } else {
          window.scrollTo(
            {
              top: 0,
              behavior:
                "smooth",
            }
          );
        }
      };

    const isActiveMenu =
      (
        path: string
      ) => {
        if (
          path === "/"
        ) {
          return (
            location.pathname ===
            "/"
          );
        }
        return location.pathname.startsWith(
          path
        );
      };

    const getMenuItemClass =
      (
        path: string
      ) => {
        const baseClass =
          "hover:text-gray-300 transition-colors cursor-pointer";
        const activeClass =
          "text-white font-semibold border-b-2 border-white-400 pb-1"; // Ubah border warna kuning
        return isActiveMenu(
          path
        )
          ? `${baseClass} ${activeClass}`
          : baseClass;
      };

    return (
      <header className="bg-black text-white sticky top-0 z-40 shadow-lg">
        {" "}
        {/* Gradasi warna */}
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div
              className="text-2xl font-bold cursor-pointer hover:text-gray-300 transition-colors"
              onClick={
                handleLogoClick
              }
            >
              GoCamping
            </div>
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              <button
                onClick={() =>
                  handleNavClick(
                    "/"
                  )
                }
                className={getMenuItemClass(
                  "/"
                )}
              >
                Beranda
              </button>
              <button
                onClick={() =>
                  handleNavClick(
                    "/catalog"
                  )
                }
                className={getMenuItemClass(
                  "/catalog"
                )}
              >
                Katalog
              </button>
              <button
                onClick={() =>
                  handleNavClick(
                    "/cara-sewa"
                  )
                }
                className={getMenuItemClass(
                  "/cara-sewa"
                )}
              >
                Cara
                Sewa
              </button>
              <button
                onClick={() =>
                  handleNavClick(
                    "/kontak"
                  )
                }
                className={getMenuItemClass(
                  "/kontak"
                )}
              >
                Kontak
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={
                  toggleMenu
                }
                className="text-white hover:text-gray-300 transition-colors p-2"
                aria-label="Toggle menu"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {isMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={
                        2
                      }
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={
                        2
                      }
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
          {/* Mobile Menu Dropdown */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-gray-700">
              <div className="flex flex-col space-y-3 mt-4">
                <button
                  onClick={() =>
                    handleNavClick(
                      "/"
                    )
                  }
                  className={`text-left py-2 px-4 hover:bg-gray-800 hover:text-gray-300 transition-colors rounded ${
                    isActiveMenu(
                      "/"
                    )
                      ? "bg-gray-800 text-white font-semibold"
                      : ""
                  }`}
                >
                  Beranda
                </button>
                <button
                  onClick={() =>
                    handleNavClick(
                      "/catalog"
                    )
                  }
                  className={`text-left py-2 px-4 hover:bg-gray-800 hover:text-gray-300 transition-colors rounded ${
                    isActiveMenu(
                      "/catalog"
                    )
                      ? "bg-gray-800 text-white font-semibold"
                      : ""
                  }`}
                >
                  Katalog
                </button>
                <button
                  onClick={() =>
                    handleNavClick(
                      "/cara-sewa"
                    )
                  }
                  className={`text-left py-2 px-4 hover:bg-gray-800 hover:text-gray-300 transition-colors rounded ${
                    isActiveMenu(
                      "/cara-sewa"
                    )
                      ? "bg-gray-800 text-white font-semibold"
                      : ""
                  }`}
                >
                  Cara
                  Sewa
                </button>
                <button
                  onClick={() =>
                    handleNavClick(
                      "/kontak"
                    )
                  }
                  className={`text-left py-2 px-4 hover:bg-gray-800 hover:text-gray-300 transition-colors rounded ${
                    isActiveMenu(
                      "/kontak"
                    )
                      ? "bg-gray-800 text-white font-semibold"
                      : ""
                  }`}
                >
                  Kontak
                </button>
              </div>
            </div>
          )}
        </nav>
      </header>
    );
  };

export default Header;
