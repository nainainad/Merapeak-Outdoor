import React, {
  useState,
  useMemo,
  useEffect,
} from "react";
import {
  useNavigate,
  useLocation,
} from "react-router-dom";
import type {
  Product,
  OrderForm,
  SortOption,
  Category,
} from "../types";
import {
  getProducts,
  getCategories,
} from "../data/products";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import MultiOrderForm from "../components/MultiOrderForm";
import OrderSummary from "../components/OrderSummary";

type CatalogView =
  | "catalog"
  | "order-form"
  | "order-summary";

const CatalogPage: React.FC =
  () => {
    const navigate =
      useNavigate();
    const location =
      useLocation();
    const [
      currentView,
      setCurrentView,
    ] =
      useState<CatalogView>(
        "catalog"
      );
    const [
      selectedProducts,
      setSelectedProducts,
    ] = useState<
      Product[]
    >([]);
    const [
      orderData,
      setOrderData,
    ] =
      useState<OrderForm | null>(
        null
      );
    const [
      selectedCategory,
      setSelectedCategory,
    ] =
      useState<string>(
        "all"
      );
    const [
      sortBy,
      setSortBy,
    ] =
      useState<SortOption>(
        "popularity"
      );
    const [
      searchQuery,
      setSearchQuery,
    ] =
      useState<string>(
        ""
      );

    // State untuk data dari API
    const [
      products,
      setProducts,
    ] = useState<
      Product[]
    >([]);
    const [
      categories,
      setCategories,
    ] = useState<
      Category[]
    >([]);
    const [
      isLoading,
      setIsLoading,
    ] = useState(true);
    const [
      error,
      setError,
    ] = useState<
      string | null
    >(null);

    // Tambahin useEffect baru di CatalogPage

    // Load selectedProducts dari localStorage saat mount
    useEffect(() => {
      const stored =
        localStorage.getItem(
          "selectedProducts"
        );
      if (stored) {
        try {
          setSelectedProducts(
            JSON.parse(
              stored
            )
          );
        } catch {
          localStorage.removeItem(
            "selectedProducts"
          );
        }
      }
    }, []);

    // Simpan selectedProducts ke localStorage setiap kali berubah
    useEffect(() => {
      if (
        selectedProducts.length >
        0
      ) {
        localStorage.setItem(
          "selectedProducts",
          JSON.stringify(
            selectedProducts
          )
        );
      } else {
        localStorage.removeItem(
          "selectedProducts"
        );
      }
    }, [
      selectedProducts,
    ]);

    // Load data dari API saat component

    useEffect(() => {
      const loadData =
        async () => {
          setIsLoading(
            true
          );
          setError(
            null
          );
          try {
            const [
              productsData,
              categoriesData,
            ] =
              await Promise.all(
                [
                  getProducts(),
                  getCategories(),
                ]
              );
            setProducts(
              productsData
            );
            setCategories(
              categoriesData
            );
          } catch (err) {
            console.error(
              "Error loading data:",
              err
            );
            setError(
              "Gagal memuat data produk. Coba refresh halaman."
            );
          } finally {
            setIsLoading(
              false
            );
          }
        };

      loadData();
    }, []);

    // Handle selected products from product detail page
    useEffect(() => {
      if (
        location.state
          ?.selectedProducts &&
        location.state
          ?.fromDetailPage
      ) {
        setSelectedProducts(
          location.state
            .selectedProducts
        );
        // Clear the state to prevent it from being used again
        navigate(
          location.pathname,
          {
            replace:
              true,
            state: {},
          }
        );
      }
    }, [
      location.state,
      navigate,
      location.pathname,
    ]);

    const filteredAndSortedProducts =
      useMemo(() => {
        let filtered =
          products;

        if (
          selectedCategory !==
          "all"
        ) {
          if (
            selectedCategory !==
            "all"
          ) {
            filtered =
              filtered.filter(
                (
                  product
                ) =>
                  product.kategoriId ===
                  Number(
                    selectedCategory
                  )
              );
          }
        }

        if (
          searchQuery
        ) {
          filtered =
            filtered.filter(
              (
                product
              ) =>
                product.name
                  .toLowerCase()
                  .includes(
                    searchQuery.toLowerCase()
                  ) ||
                product.description
                  .toLowerCase()
                  .includes(
                    searchQuery.toLowerCase()
                  )
            );
        }

        switch (
          sortBy
        ) {
          case "name":
            return filtered.sort(
              (a, b) =>
                a.name.localeCompare(
                  b.name
                )
            );
          case "price-low":
            return filtered.sort(
              (a, b) =>
                a.price -
                b.price
            );
          case "price-high":
            return filtered.sort(
              (a, b) =>
                b.price -
                a.price
            );
          case "popularity":
            return filtered.sort(
              (a, b) =>
                (b.rentCount ??
                  0) -
                (a.rentCount ??
                  0)
            );

          default:
            return filtered;
        }
      }, [
        products,
        selectedCategory,
        sortBy,
        searchQuery,
      ]);

    const handleToggleProduct =
      (
        product: Product
      ) => {
        if (
          product.stock ===
            0 &&
          !isProductSelected(
            product
          )
        ) {
          alert(
            "Maaf, produk ini sedang tidak tersedia (stok kosong)."
          );
          return;
        }

        setSelectedProducts(
          (prev) => {
            const exists =
              prev.find(
                (p) =>
                  p.id ===
                  product.id
              );
            if (
              exists
            ) {
              return prev.filter(
                (p) =>
                  p.id !==
                  product.id
              );
            } else {
              return [
                ...prev,
                product,
              ];
            }
          }
        );
      };

    const isProductSelected =
      (
        product: Product
      ) => {
        return selectedProducts.some(
          (p) =>
            p.id ===
            product.id
        );
      };

    const handleProceedToOrder =
      () => {
        if (
          selectedProducts.length >
          0
        ) {
          console.log(
            "Proceeding with:",
            selectedProducts
          );
          setCurrentView(
            "order-form"
          );
        } else {
          alert(
            "Silakan pilih minimal 1 produk untuk melanjutkan!"
          );
        }
      };

    const handleProceedToSummary =
      (
        formData: OrderForm
      ) => {
        setOrderData(
          formData
        );
        setCurrentView(
          "order-summary"
        );
      };

    const handleBackToForm =
      () => {
        setCurrentView(
          "order-form"
        );
      };

    const handleConfirmOrder =
      () => {
        console.log(
          "Order confirmed:",
          orderData
        );

        setSelectedProducts(
          []
        );
        setOrderData(
          null
        );
        setCurrentView(
          "catalog"
        );

        window.scrollTo(
          {
            top: 0,
            behavior:
              "smooth",
          }
        );
      };

    const handleCloseForm =
      () => {
        setCurrentView(
          "catalog"
        );
      };

    // Loading state
    if (isLoading) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
          <Header />
          <div className="container mx-auto px-4 py-16 text-center">
            <div className="bg-white rounded-3xl p-12 shadow-xl border border-gray-200 max-w-md mx-auto">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-gray-300 border-t-black mx-auto mb-6"></div>
              <h3 className="text-2xl font-bold text-gray-700 mb-3">
                Memuat
                Produk...
              </h3>
              <p className="text-gray-500">
                Mengambil
                data
                terbaru
                dari
                server
              </p>
            </div>
          </div>
          <Footer />
        </div>
      );
    }

    // Error state
    if (error) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
          <Header />
          <div className="container mx-auto px-4 py-16 text-center">
            <div className="bg-white rounded-3xl p-12 shadow-xl border border-red-200 max-w-md mx-auto">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg
                  className="w-8 h-8 text-red-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={
                      2
                    }
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-700 mb-3">
                Terjadi
                Kesalahan
              </h3>
              <p className="text-gray-500 mb-6">
                {error}
              </p>
              <button
                onClick={() =>
                  window.location.reload()
                }
                className="bg-gradient-to-r from-black to-gray-800 hover:from-gray-800 hover:to-black text-white px-8 py-3 rounded-2xl font-semibold transition-all duration-300"
              >
                Coba
                Lagi
              </button>
            </div>
          </div>
          <Footer />
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
        <Header />

        <main>
          {/* Notification when coming from detail page */}
          {location
            .state
            ?.fromDetailPage &&
            selectedProducts.length >
              0 && (
              <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-4">
                <div className="container mx-auto px-4">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <svg
                        className="h-5 w-5 text-blue-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm text-blue-700">
                        Anda
                        memiliki{" "}
                        {
                          selectedProducts.length
                        }{" "}
                        produk
                        terpilih
                        dari
                        halaman
                        detail.
                        Tambahkan
                        produk
                        lain
                        atau
                        lanjutkan
                        untuk
                        booking.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

          {/* Filters and Search Section */}
          <section className="py-8 bg-white shadow-sm border-b border-gray-200">
            <div className="container mx-auto px-4">
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="w-full md:w-1/3">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Cari produk..."
                      value={
                        searchQuery
                      }
                      onChange={(
                        e
                      ) =>
                        setSearchQuery(
                          e
                            .target
                            .value
                        )
                      }
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-black focus:border-transparent shadow-sm transition-all"
                    />
                    <svg
                      className="absolute left-4 top-3.5 h-5 w-5 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={
                          2
                        }
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </div>
                </div>

                <div className="w-full md:w-1/3">
                  <select
                    value={
                      selectedCategory
                    }
                    onChange={(
                      e
                    ) =>
                      setSelectedCategory(
                        e
                          .target
                          .value
                      )
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-black focus:border-transparent shadow-sm transition-all"
                  >
                    <option value="all">
                      📂
                      Semua
                      Kategori
                    </option>
                    {categories.map(
                      (
                        category
                      ) => (
                        <option
                          key={
                            category.id
                          }
                          value={
                            category.id
                          }
                        >
                          {
                            category.name
                          }
                        </option>
                      )
                    )}
                  </select>
                </div>

                <div className="w-full md:w-1/3">
                  <select
                    value={
                      sortBy
                    }
                    onChange={(
                      e
                    ) =>
                      setSortBy(
                        e
                          .target
                          .value as SortOption
                      )
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-black focus:border-transparent shadow-sm transition-all"
                  >
                    <option value="popularity">
                      Paling
                      Populer
                    </option>
                    <option value="name">
                      Nama
                      A-Z
                    </option>
                    <option value="price-low">
                      Harga
                      Termurah
                    </option>
                    <option value="price-high">
                      Harga
                      Termahal
                    </option>
                  </select>
                </div>
              </div>

              <div className="mt-6 flex justify-between items-center text-sm">
                <span className="text-gray-600 bg-gray-100 px-4 py-2 rounded-full">
                  Menampilkan{" "}
                  {
                    filteredAndSortedProducts.length
                  }{" "}
                  dari{" "}
                  {
                    products.length
                  }{" "}
                  produk
                </span>
                {selectedProducts.length >
                  0 && (
                  <span className="text-white bg-gradient-to-r from-black to-gray-800 px-4 py-2 rounded-full font-semibold">
                    {
                      selectedProducts.length
                    }{" "}
                    produk
                    terpilih
                  </span>
                )}
              </div>
            </div>
          </section>

          {/* Products Grid */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              {/* Selection Summary */}
              {selectedProducts.length >
                0 && (
                <div className="bg-gradient-to-r from-black to-gray-900 text-white p-6 rounded-3xl mb-8 shadow-2xl">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <svg
                        className="w-6 h-6"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="font-bold text-xl">
                        {
                          selectedProducts.length
                        }{" "}
                        produk
                        terpilih
                      </span>
                    </div>
                    <button
                      onClick={
                        handleProceedToOrder
                      }
                      className="bg-white text-black px-8 py-3 rounded-2xl font-bold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                    >
                      Lanjut
                      Pesan
                      (
                      {
                        selectedProducts.length
                      }
                      )
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {selectedProducts.map(
                      (
                        product
                      ) => (
                        <div
                          key={
                            product.id
                          }
                          className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium flex items-center space-x-2 hover:bg-white/30 transition-all"
                        >
                          <span>
                            {
                              product.name
                            }
                          </span>
                          <button
                            onClick={() =>
                              handleToggleProduct(
                                product
                              )
                            }
                            className="text-white/80 hover:text-white transition-colors ml-2 font-bold text-lg"
                            title="Hapus dari pilihan"
                          >
                            ×
                          </button>
                        </div>
                      )
                    )}
                  </div>

                  {selectedProducts.length >
                    1 && (
                    <div className="mt-4 pt-4 border-t border-white/20">
                      <button
                        onClick={() =>
                          selectedProducts.forEach(
                            (
                              product
                            ) =>
                              handleToggleProduct(
                                product
                              )
                          )
                        }
                        className="text-sm text-white/80 hover:text-white font-medium transition-colors flex items-center"
                      >
                        <svg
                          className="w-4 h-4 mr-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={
                              2
                            }
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                        Hapus
                        Semua
                        Pilihan
                      </button>
                    </div>
                  )}
                </div>
              )}

              {filteredAndSortedProducts.length ===
              0 ? (
                <div className="text-center py-16">
                  <div className="bg-white rounded-3xl p-12 shadow-xl border border-gray-200 max-w-md mx-auto">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <svg
                        className="w-8 h-8 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={
                            2
                          }
                          d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2 2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 009.586 13H7"
                        />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-700 mb-3">
                      Tidak
                      ada
                      produk
                      ditemukan
                    </h3>
                    <p className="text-gray-500 leading-relaxed">
                      Coba
                      ubah
                      filter
                      atau
                      kata
                      kunci
                      pencarian
                      Anda
                      untuk
                      menemukan
                      produk
                      yang
                      sesuai
                    </p>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
                  {filteredAndSortedProducts.map(
                    (
                      product
                    ) => (
                      <div
                        key={
                          product.id
                        }
                        className="group transform transition-all duration-300 hover:-translate-y-2"
                      >
                        <ProductCard
                          product={
                            product
                          }
                          isSelected={isProductSelected(
                            product
                          )}
                          onToggleSelect={
                            handleToggleProduct
                          }
                          showDetailButton={
                            true
                          }
                          showSelectionControls={
                            true
                          }
                        />
                      </div>
                    )
                  )}
                </div>
              )}
            </div>
          </section>
        </main>

        <Footer />

        {/* Modals */}
        {currentView ===
          "order-form" && (
          <MultiOrderForm
            selectedProducts={
              selectedProducts ??
              []
            } // ⬅ aman
            onClose={
              handleCloseForm
            }
            onProceedToSummary={
              handleProceedToSummary
            }
          />
        )}

        {currentView ===
          "order-summary" &&
          orderData && (
            <OrderSummary
              orderData={
                orderData
              }
              onBack={
                handleBackToForm
              }
              onConfirm={
                handleConfirmOrder
              }
            />
          )}
      </div>
    );
  };

export default CatalogPage;
