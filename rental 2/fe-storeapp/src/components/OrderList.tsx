/* eslint-disable @typescript-eslint/no-unused-vars */
import React, {
  useState,
  useEffect,
} from "react";
import { useSearchParams } from "react-router-dom";
import {
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Calendar,
  User,
  Package,
  DollarSign,
  Download,
  Clock,
  CheckCircle,
  Tent,
  Backpack,
  MapPin,
  Mountain,
  Flame,
  Wind,
  Shield,
  Zap,
  Star,
} from "lucide-react";
import {
  getAllPenyewaan,
  updatePenyewaanStatus,
  deletePenyewaan,
  uploadKtpPhoto,
} from "../api/penyewaan";
import type { Penyewaan } from "../types/penyewaan";
import { printOrderDetails } from "../utils/printUtils";

import EditOrderEquipment from "./EditOrderEquipment";

interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress?: string;
  equipmentName: string;
  quantity: number;
  startDate: string;
  endDate: string;
  pickupTime: string;
  rentalDuration: number;
  totalPrice: number;
  status:
    | "pending"
    | "active"
    | "completed"
    | "cancelled";
  orderDate: string;
  ktpPhotoUrl?: string;
  equipmentDetails: Array<{
    alatCampingId: number;
    name: string;
    quantity: number;
    price: number;
    total: number;
  }>;
}

const OrderList: React.FC =
  () => {
    const [
      currentPage,
      setCurrentPage,
    ] = useState(1);
    const [
      searchTerm,
      setSearchTerm,
    ] = useState("");
    const [
      statusFilter,
      setStatusFilter,
    ] = useState("all");
    const [
      selectedOrder,
      setSelectedOrder,
    ] =
      useState<Order | null>(
        null
      );
    const [
      showOrderDetail,
      setShowOrderDetail,
    ] = useState(false);
    const [
      showEditModal,
      setShowEditModal,
    ] = useState(false);
    const [
      editingOrder,
      setEditingOrder,
    ] =
      useState<Order | null>(
        null
      );
    const [
      editForm,
      setEditForm,
    ] = useState({
      customerName: "",
      customerEmail: "",
      customerPhone: "",
      customerAddress: "",
      equipmentName: "",
      quantity: 1,
      startDate: "",
      endDate: "",
      pickupTime: "",
      rentalDuration: 0,
      totalPrice: 0,
      equipmentDetails: [] as Array<{
        alatCampingId: number;
        name: string;
        quantity: number;
        price: number;
        total: number;
      }>,
      status:
        "pending" as
          | "pending"
          | "active"
          | "completed"
          | "cancelled",
      ktpPhotoFile: null as File | null,
    });

    // API integration states
    const [
      orders,
      setOrders,
    ] = useState<
      Order[]
    >([]);
    const [
      loading,
      setLoading,
    ] = useState(true);
    const [
      error,
      setError,
    ] = useState<
      string | null
    >(null);
    const [
      token,
      setToken,
    ] =
      useState<string>(
        ""
      );

    const itemsPerPage = 10;
    const [
      searchParams,
    ] =
      useSearchParams();

    // Fetch token from localStorage
    useEffect(() => {
      const storedToken =
        localStorage.getItem(
          "adminToken"
        );
      if (storedToken) {
        setToken(
          storedToken
        );
      }
    }, []);

    // Fetch orders from API with real-time updates
    const fetchOrders =
      async () => {
        if (!token)
          return;

        try {
          setError(
            null
          );

          const response =
            (await getAllPenyewaan(
              token
            )) as Penyewaan[];

          // Transform API data to match Order interface
          const transformedOrders: Order[] =
            response.map(
              (
                penyewaan: Penyewaan
              ) => {
                // Get equipment details from DetailSewa
                const equipmentDetails =
                  penyewaan.DetailSewa.map(
                    (detail: {
                      alatCamping: {
                        nama: any;
                      };
                      jumlah: any;
                      hargaSewa: any;
                    }) => ({
                      name: detail
                        .alatCamping
                        .nama,
                      quantity:
                        detail.jumlah,
                      price:
                        detail.hargaSewa,
                    })
                  );

                // Calculate total quantity and create equipment name string
                const totalQuantity =
                  equipmentDetails.reduce(
                    (
                      sum: any,
                      item: {
                        quantity: any;
                      }
                    ) =>
                      sum +
                      item.quantity,
                    0
                  );
                const equipmentNames =
                  equipmentDetails
                    .map(
                      (item: {
                        name: any;
                      }) =>
                        item.name
                    )
                    .join(
                      ", "
                    );

                // Map status to our format based on backend seed data
                const statusMap: {
                  [
                    key: string
                  ]:
                    | "pending"
                    | "active"
                    | "completed"
                    | "cancelled";
                } = {
                  Diproses:
                    "pending",
                  "Sedang Disewa":
                    "active",
                  Dikembalikan:
                    "completed",
                  Dibatalkan:
                    "cancelled",
                };
                const mappedStatus =
                  statusMap[
                    penyewaan
                      .status
                      .namaStatus
                  ] ||
                  "pending";

                return {
                  id: `ORD-${penyewaan.penyewaanId}`,
                  customerName:
                    penyewaan
                      .customer
                      .nama,
                  customerEmail:
                    penyewaan
                      .customer
                      .email ||
                    penyewaan
                      .customer
                      .noHp,
                  customerPhone:
                    penyewaan
                      .customer
                      .noHp,
                  customerAddress:
                    penyewaan
                      .customer
                      .alamat,
                  equipmentName:
                    equipmentNames,
                  quantity:
                    totalQuantity,
                  startDate:
                    penyewaan.tanggalAmbil,
                  endDate:
                    penyewaan.tanggalKembaliActual ||
                    penyewaan.tanggalAmbil,
                  pickupTime:
                    penyewaan.jamAmbilBarang,
                  rentalDuration:
                    penyewaan.durasiPenyewaan,
                  totalPrice:
                    penyewaan.totalBiaya,
                  status:
                    mappedStatus,
                  orderDate:
                    penyewaan.createdAt,
                  ktpPhotoUrl: penyewaan.ktpPhotoUrl,
                  equipmentDetails:
                    penyewaan.DetailSewa.map(
                      (detail) => ({
                        alatCampingId: detail.alatCamping.alatCampingId,
                        name: detail.alatCamping.nama,
                        quantity: detail.jumlah,
                        price: detail.hargaSewa,
                        total: detail.totalHarga,
                      })
                    ),
                };
              }
            );

          setOrders(
            transformedOrders
          );
        } catch (err: any) {
          console.error(
            "Error fetching orders:",
            err
          );
          setError(
            err.message ||
              "Failed to fetch orders"
          );
        }
      };

    // Initial fetch and real-time polling
    useEffect(() => {
      const initialFetch =
        async () => {
          setLoading(
            true
          );
          await fetchOrders();
          setLoading(
            false
          );
        };

      if (token) {
        initialFetch();

        // Set up real-time polling every 30 seconds
        const interval =
          setInterval(
            fetchOrders,
            30000
          );

        return () =>
          clearInterval(
            interval
          );
      }
    }, [token]);

    const getStatusColor =
      (
        status: string
      ) => {
        switch (
          status
        ) {
          case "pending":
            return "bg-yellow-100 text-yellow-800 border-yellow-200";
          case "active":
            return "bg-blue-100 text-blue-800 border-blue-200";
          case "completed":
            return "bg-green-100 text-green-800 border-green-200";
          case "cancelled":
            return "bg-red-100 text-red-800 border-red-200";
          default:
            return "bg-gray-100 text-gray-800 border-gray-200";
        }
      };

    const getStatusText =
      (
        status: string
      ) => {
        switch (
          status
        ) {
          case "pending":
            return "Diproses";
          case "active":
            return "Sedang Disewa";
          case "completed":
            return "Dikembalikan";
          case "cancelled":
            return "Dibatalkan";
          default:
            return status;
        }
      };

    const formatCurrency =
      (
        amount: number
      ) => {
        return new Intl.NumberFormat(
          "id-ID",
          {
            style:
              "currency",
            currency:
              "IDR",
            minimumFractionDigits: 0,
          }
        ).format(
          amount
        );
      };

    const formatDate = (
      dateString: string
    ) => {
      return new Date(
        dateString
      ).toLocaleDateString(
        "id-ID",
        {
          year: "numeric",
          month:
            "short",
          day: "numeric",
        }
      );
    };

    const formatTime = (
      timeString: string
    ) => {
      if (!timeString) return "";
      const [hours, minutes] = timeString.split(":");
      const hour = parseInt(hours);
      const ampm = hour >= 12 ? "PM" : "AM";
      const displayHour = hour % 12 || 12;
      return `${displayHour}:${minutes} ${ampm}`;
    };

    const handlePrintOrder = () => {
      if (!selectedOrder) return;
      printOrderDetails(selectedOrder);
    };

    // Helper function to format date for HTML date input (yyyy-MM-dd)
    const formatDateForInput = (
      dateString: string
    ) => {
      if (!dateString) return "";
      const date = new Date(dateString);
      return date.toISOString().split("T")[0];
    };

    const filteredOrders = orders.filter((order) => {
      const matchesSearch =
        order.customerName
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        order.equipmentName
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        order.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus =
        statusFilter === "all" || order.status === statusFilter;
      return matchesSearch && matchesStatus;
    });

    const totalPages =
      Math.ceil(
        filteredOrders.length /
          itemsPerPage
      );
    const startIndex =
      (currentPage -
        1) *
      itemsPerPage;
    const displayedOrders =
      filteredOrders.slice(
        startIndex,
        startIndex +
          itemsPerPage
      );

    // Handle penyewaanId query parameter for highlighting specific order
    useEffect(() => {
      const penyewaanId =
        searchParams.get(
          "penyewaanId"
        );
      if (
        penyewaanId &&
        orders.length >
          0
      ) {
        const targetOrderId = `ORD-${penyewaanId}`;
        const targetOrder =
          orders.find(
            (order) =>
              order.id ===
              targetOrderId
          );

        if (
          targetOrder
        ) {
          // Find the page where this order is located
          const orderIndex =
            filteredOrders.findIndex(
              (order) =>
                order.id ===
                targetOrderId
            );
          if (
            orderIndex !==
            -1
          ) {
            const targetPage =
              Math.floor(
                orderIndex /
                  itemsPerPage
              ) + 1;
            setCurrentPage(
              targetPage
            );

            // Scroll to the order after a short delay to ensure rendering
            setTimeout(
              () => {
                const orderElement =
                  document.getElementById(
                    `order-${targetOrderId}`
                  );
                if (
                  orderElement
                ) {
                  orderElement.scrollIntoView(
                    {
                      behavior:
                        "smooth",
                      block:
                        "center",
                    }
                  );
                  // Add highlight effect
                  orderElement.classList.add(
                    "bg-yellow-100",
                    "ring-2",
                    "ring-yellow-400"
                  );
                  setTimeout(
                    () => {
                      orderElement.classList.remove(
                        "bg-yellow-100",
                        "ring-2",
                        "ring-yellow-400"
                      );
                    },
                    3000
                  );
                }
              },
              100
            );
          }
        }
      }
    }, [
      searchParams,
      orders,
      filteredOrders,
      itemsPerPage,
    ]);

    const handleViewOrder =
      (
        order: Order
      ) => {
        setSelectedOrder(
          order
        );
        setShowOrderDetail(
          true
        );
      };

    const handleEditOrder =
      (
        order: Order
      ) => {
        setEditingOrder(
          order
        );
        setEditForm({
          customerName:
            order.customerName,
          customerEmail:
            order.customerEmail,
          customerPhone:
            order.customerPhone,
          customerAddress:
            order.customerAddress || "",
          equipmentName:
            order.equipmentName,
          quantity:
            order.quantity,
          startDate:
            formatDateForInput(
              order.startDate
            ),
          endDate:
            formatDateForInput(
              order.endDate
            ),
          pickupTime:
            order.pickupTime,
          rentalDuration:
            order.rentalDuration,
          totalPrice:
            order.totalPrice,
          equipmentDetails:
            order.equipmentDetails,
          status:
            order.status,
          ktpPhotoFile: null,
        });
        setShowEditModal(
          true
        );
      };

      const handleSaveEdit =
        async () => {
          if (
            !editingOrder ||
            !token
          )
            return;

          // Validation for editable fields
          if (
            editForm.status ===
              "completed" &&
            !editForm.endDate
          ) {
            alert(
              "Tanggal selesai harus diisi untuk status Selesai!"
            );
            return;
          }

          setLoading(
            true
          );

          try {
            // Extract penyewaanId from order ID (remove 'ORD-' prefix)
            const penyewaanId =
              parseInt(
                editingOrder.id.replace(
                  "ORD-",
                  ""
                )
              );

            // Map frontend status to backend status ID
            const statusMap: {
              [
                key: string
              ]: number;
            } = {
              pending: 1, // Menunggu Konfirmasi
              active: 2, // Dikonfirmasi/Sedang Digunakan
              completed: 3, // Selesai
              cancelled: 4, // Dibatalkan
            };

            const statusId =
              statusMap[
                editForm
                  .status
              ] || 1;

            // Prepare update data with all editable fields
            const updateData: any =
              {
                statusId,
                nama: editForm.customerName,
                email: editForm.customerEmail,
                noHp: editForm.customerPhone,
                alamat: editForm.customerAddress,
                tanggalAmbil: editForm.startDate,
                jamAmbilBarang: editForm.pickupTime,
                detailSewa: editForm.equipmentDetails.map(item => ({
                  alatCampingId: item.alatCampingId,
                  jumlah: item.quantity
                })),
                totalBiaya: editForm.equipmentDetails.reduce((sum, item) => sum + item.total, 0),
              };

            if (
              editForm.status ===
                "completed" &&
              editForm.endDate
            ) {
              const dateObj =
                new Date(
                  editForm.endDate
                );
              updateData.tanggalKembaliActual =
                dateObj.toISOString();
            }

            // Call backend API to update order status and details
            await updatePenyewaanStatus(
              token,
              penyewaanId,
              updateData
            );

            // If a new KTP photo file is selected, upload it
            if (editForm.ktpPhotoFile) {
              // Upload KTP photo using existing API function
              const uploadResponse = await uploadKtpPhoto(token, penyewaanId, editForm.ktpPhotoFile);

              // Update local state with new ktpPhotoUrl from upload response
              setOrders((prev) =>
                prev.map((order) =>
                  order.id === editingOrder.id
                    ? {
                        ...order,
                        ktpPhotoUrl: uploadResponse?.data?.ktpPhotoUrl || order.ktpPhotoUrl,
                      }
                    : order
                )
              );
            }

            // Update local state with all other changed fields including equipmentDetails and totalPrice
            setOrders(
              (prev) =>
                prev.map(
                  (
                    order
                  ) =>
                    order.id ===
                    editingOrder.id
                      ? {
                          ...order,
                          customerName:
                            editForm.customerName,
                          customerEmail:
                            editForm.customerEmail,
                          customerPhone:
                            editForm.customerPhone,
                          customerAddress:
                            editForm.customerAddress,
                          startDate:
                            editForm.startDate,
                          pickupTime:
                            editForm.pickupTime,
                          status:
                            editForm.status,
                          endDate:
                            editForm.endDate ||
                            order.endDate,
                          equipmentDetails:
                            editForm.equipmentDetails,
                          totalPrice:
                            editForm.equipmentDetails.reduce((sum, item) => sum + item.total, 0),
                        }
                      : order
                )
            );

            setShowEditModal(
              false
            );
            setEditingOrder(
              null
            );
            alert(
              "Order berhasil diupdate!"
            );
          } catch (error: any) {
            console.error(
              "Error updating order:",
              error
            );
            console.error(
              "Error response:",
              error.response
            );
            console.error(
              "Error data:",
              error.response?.data
            );
            const errorMessage =
              error.response?.data?.message ||
              error.response?.data?.error ||
              error.message ||
              "Unknown error";
            setError(errorMessage);
            alert(
              "Gagal mengupdate order: " +
                errorMessage
            );
          } finally {
            setLoading(
              false
            );
          }
        };

    const handleDeleteOrder =
      async (
        orderId: string
      ) => {
        if (
          !window.confirm(
            "Apakah Anda yakin ingin menghapus pesanan ini?"
          )
        ) {
          return;
        }

        const token =
          localStorage.getItem(
            "adminToken"
          );
        if (!token) {
          alert(
            "Token tidak ditemukan. Silakan login kembali."
          );
          return;
        }

        setLoading(
          true
        );

        try {
          // Extract penyewaanId from order ID (remove 'ORD-' prefix)
          const penyewaanId =
            parseInt(
              orderId.replace(
                "ORD-",
                ""
              )
            );

          // Call backend API to delete order
          await deletePenyewaan(
            token,
            penyewaanId
          );

          // Update local state
          setOrders(
            (prev) =>
              prev.filter(
                (
                  order
                ) =>
                  order.id !==
                  orderId
              )
          );
          alert(
            "Order berhasil dihapus!"
          );
        } catch (error: any) {
          console.error(
            "Error deleting order:",
            error
          );
          alert(
            "Gagal menghapus order: " +
              (error
                .response
                ?.data
                ?.message ||
                "Unknown error")
          );
        } finally {
          setLoading(
            false
          );
        }
      };

    const handleExportData =
      () => {
        try {
          // Sort orders by status: pending first, then active, completed, cancelled
          const statusOrder =
            [
              "pending",
              "active",
              "completed",
              "cancelled",
            ];
          const sortedOrders =
            [
              ...filteredOrders,
            ].sort(
              (
                a,
                b
              ) => {
                const statusIndexA =
                  statusOrder.indexOf(
                    a.status
                  );
                const statusIndexB =
                  statusOrder.indexOf(
                    b.status
                  );

                if (
                  statusIndexA !==
                  statusIndexB
                ) {
                  return (
                    statusIndexA -
                    statusIndexB
                  );
                }

                // If same status, sort by order date (newest first)
                return (
                  new Date(
                    b.orderDate
                  ).getTime() -
                  new Date(
                    a.orderDate
                  ).getTime()
                );
              }
            );

          // Create CSV content with BOM for proper UTF-8 encoding
          const headers =
            [
              "Order ID",
              "Customer Name",
              "Customer Email",
              "Equipment",
              "Quantity",
              "Start Date",
              "End Date",
              "Total Price",
              "Status",
              "Order Date",
            ];
          const csvContent =
            "\uFEFF" +
            [
              headers.join(
                ","
              ),
              ...sortedOrders.map(
                (
                  order
                ) =>
                  [
                    order.id,
                    `"${order.customerName.replace(
                      /"/g,
                      '""'
                    )}"`, // Escape quotes
                    order.customerEmail,
                    `"${order.equipmentName.replace(
                      /"/g,
                      '""'
                    )}"`, // Escape quotes
                    order.quantity,
                    order.startDate,
                    order.endDate,
                    order.totalPrice,
                    getStatusText(
                      order.status
                    ),
                    order.orderDate,
                  ].join(
                    ","
                  )
              ),
            ].join(
              "\n"
            );

          // Create and download file
          const blob =
            new Blob(
              [
                csvContent,
              ],
              {
                type: "text/csv;charset=utf-8;",
              }
            );
          const link =
            document.createElement(
              "a"
            );
          const url =
            URL.createObjectURL(
              blob
            );
          link.setAttribute(
            "href",
            url
          );
          link.setAttribute(
            "download",
            `order-report-${
              new Date()
                .toISOString()
                .split(
                  "T"
                )[0]
            }.csv`
          );
          link.style.visibility =
            "hidden";
          document.body.appendChild(
            link
          );
          link.click();
          document.body.removeChild(
            link
          );
          URL.revokeObjectURL(
            url
          );

          alert(
            `Data berhasil diekspor! ${sortedOrders.length} orders telah didownload.`
          );
        } catch (error) {
          console.error(
            "Error exporting data:",
            error
          );
          alert(
            "Terjadi kesalahan saat mengekspor data!"
          );
        }
      };

    // Stats untuk dashboard - sorted by pending first
    const stats = {
      total:
        orders.length,
      pending:
        orders.filter(
          (o) =>
            o.status ===
            "pending"
        ).length,
      active:
        orders.filter(
          (o) =>
            o.status ===
            "active"
        ).length,
      completed:
        orders.filter(
          (o) =>
            o.status ===
            "completed"
        ).length,
      totalRevenue:
        orders
          .filter(
            (o) =>
              o.status ===
              "completed"
          )
          .reduce(
            (sum, o) =>
              sum +
              o.totalPrice,
            0
          ),
    };

    return (
      <div className="flex-1 p-6 bg-gray-50">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Order
            Management
          </h2>
          <p className="text-gray-600">
            Kelola semua
            pesanan
            rental alat
            camping
          </p>
        </div>

        {/* Stats Cards - Reordered with Pending first */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Package className="w-5 h-5 text-blue-600" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-600">
                  Total
                  Orders
                </p>
                <p className="text-xl font-semibold text-gray-900">
                  {
                    stats.total
                  }
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Calendar className="w-5 h-5 text-yellow-600" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-600">
                  Menunggu
                </p>
                <p className="text-xl font-semibold text-gray-900">
                  {
                    stats.pending
                  }
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <User className="w-5 h-5 text-blue-600" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-600">
                  Aktif
                </p>
                <p className="text-xl font-semibold text-gray-900">
                  {
                    stats.active
                  }
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <Package className="w-5 h-5 text-green-600" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-600">
                  Selesai
                </p>
                <p className="text-xl font-semibold text-gray-900">
                  {
                    stats.completed
                  }
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <DollarSign className="w-5 h-5 text-purple-600" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-600">
                  pendapatan
                </p>
                <p className="text-lg font-semibold text-gray-900">
                  {formatCurrency(
                    stats.totalRevenue
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-xl shadow-sm mb-6">
          <div className="p-4 border-b border-gray-200">
            <div className="flex flex-col md:flex-row gap-4 justify-between">
              <div className="flex gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Cari berdasarkan nama, equipment, atau ID..."
                    value={
                      searchTerm
                    }
                    onChange={(
                      e
                    ) =>
                      setSearchTerm(
                        e
                          .target
                          .value
                      )
                    }
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-80"
                  />
                </div>

                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <select
                    value={
                      statusFilter
                    }
                    onChange={(
                      e
                    ) =>
                      setStatusFilter(
                        e
                          .target
                          .value
                      )
                    }
                    className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white"
                  >
                    <option value="all">
                      Semua
                      Status
                    </option>
                    <option value="pending">
                      Menunggu
                    </option>
                    <option value="active">
                      Aktif
                    </option>
                    <option value="completed">
                      Selesai
                    </option>
                    <option value="cancelled">
                      Dibatalkan
                    </option>
                  </select>
                </div>
              </div>

              <button
                onClick={
                  handleExportData
                }
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Export
                Data
              </button>
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <p className="text-gray-600">
                  Loading
                  orders...
                </p>
              </div>
            </div>
          )}

          {/* Error State */}
          {error &&
            !loading && (
              <div className="flex items-center justify-center py-12">
                <div className="text-center">
                  <div className="text-red-500 mb-4">
                    <svg
                      className="w-12 h-12 mx-auto"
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
                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                      />
                    </svg>
                  </div>
                  <p className="text-red-600 font-medium mb-2">
                    Failed
                    to
                    load
                    orders
                  </p>
                  <p className="text-gray-500 text-sm mb-4">
                    {
                      error
                    }
                  </p>
                  <button
                    onClick={() =>
                      window.location.reload()
                    }
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Try
                    Again
                  </button>
                </div>
              </div>
            )}

          {/* Orders Table */}
          {!loading &&
            !error && (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Order
                        ID
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Pelanggan
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Peralatan
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Periode
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Total
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Aksi
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {displayedOrders.length ===
                    0 ? (
                      <tr>
                        <td
                          colSpan={
                            7
                          }
                          className="px-6 py-12 text-center"
                        >
                          <div className="text-gray-500">
                            <Package className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                            <p className="text-lg font-medium">
                              No
                              orders
                              found
                            </p>
                            <p className="text-sm">
                              There
                              are
                              no
                              orders
                              matching
                              your
                              current
                              filters.
                            </p>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      displayedOrders.map(
                        (
                          order
                        ) => (
                          <tr
                            key={
                              order.id
                            }
                            className="hover:bg-gray-50 transition-colors"
                          >
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-medium text-gray-900">
                                {
                                  order.id
                                }
                              </div>
                              <div className="text-sm text-gray-500">
                                {formatDate(
                                  order.orderDate
                                )}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-medium text-gray-900">
                                {
                                  order.customerName
                                }
                              </div>
                              <div className="text-sm text-gray-500">
                                {
                                  order.customerEmail
                                }
                              </div>
                              <div className="text-sm text-gray-500">
                                {order.customerPhone}
                              </div>
                              {order.customerAddress && (
                                <div className="text-sm text-gray-500">
                                  {order.customerAddress}
                                </div>
                              )}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-medium text-gray-900">
                                {
                                  order.equipmentName
                                }
                              </div>
                              <div className="text-sm text-gray-500">
                                Qty:{" "}
                                {
                                  order.quantity
                                }
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900">
                                {formatDate(
                                  order.startDate
                                )}
                              </div>
                              <div className="text-sm text-gray-500">
                                to{" "}
                                {formatDate(
                                  order.endDate
                                )}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-medium text-gray-900">
                                {formatCurrency(
                                  order.totalPrice
                                )}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span
                                className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(
                                  order.status
                                )}`}
                              >
                                {getStatusText(
                                  order.status
                                )}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              <div className="flex space-x-2">
                                <button
                                  onClick={() =>
                                    handleViewOrder(
                                      order
                                    )
                                  }
                                  className="p-1 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                                  title="View Details"
                                >
                                  <Eye className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() =>
                                    handleEditOrder(
                                      order
                                    )
                                  }
                                  className="p-1 text-green-600 hover:bg-green-50 rounded transition-colors"
                                  title="Edit Order"
                                >
                                  <Edit className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() =>
                                    handleDeleteOrder(
                                      order.id
                                    )
                                  }
                                  className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                                  title="Delete Order"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        )
                      )
                    )}
                  </tbody>
                </table>
              </div>
            )}

          {/* Pagination */}
          {totalPages >
            1 && (
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-700">
                  Showing{" "}
                  {startIndex +
                    1}
                  -
                  {Math.min(
                    startIndex +
                      itemsPerPage,
                    filteredOrders.length
                  )}{" "}
                  of{" "}
                  {
                    filteredOrders.length
                  }{" "}
                  orders
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() =>
                      setCurrentPage(
                        (
                          prev
                        ) =>
                          Math.max(
                            prev -
                              1,
                            1
                          )
                      )
                    }
                    disabled={
                      currentPage ===
                      1
                    }
                    className="p-2 text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-50"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  {Array.from(
                    {
                      length:
                        totalPages,
                    },
                    (
                      _,
                      i
                    ) =>
                      i +
                      1
                  ).map(
                    (
                      page
                    ) => (
                      <button
                        key={
                          page
                        }
                        onClick={() =>
                          setCurrentPage(
                            page
                          )
                        }
                        className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
                          currentPage ===
                          page
                            ? "bg-blue-600 text-white"
                            : "text-gray-600 hover:bg-gray-100"
                        }`}
                      >
                        {
                          page
                        }
                      </button>
                    )
                  )}
                  <button
                    onClick={() =>
                      setCurrentPage(
                        (
                          prev
                        ) =>
                          Math.min(
                            prev +
                              1,
                            totalPages
                          )
                      )
                    }
                    disabled={
                      currentPage ===
                      totalPages
                    }
                    className="p-2 text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-50"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Order Detail Modal */}
        {showOrderDetail &&
          selectedOrder && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-xl max-w-4xl w-full p-6 max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Order
                    Details
                  </h3>
                  <button
                    onClick={() =>
                      setShowOrderDetail(
                        false
                      )
                    }
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Order Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center">
                      <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                      Order Information
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-medium text-gray-600 uppercase tracking-wide">
                          Order ID
                        </label>
                        <p className="text-sm font-mono text-gray-900 mt-1">
                          {selectedOrder.id}
                        </p>
                      </div>
                      <div>
                        <label className="text-xs font-medium text-gray-600 uppercase tracking-wide">
                          Order Date
                        </label>
                        <p className="text-sm text-gray-900 mt-1">
                          {formatDate(selectedOrder.orderDate)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Customer Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                      Customer Information
                    </h4>
                    <div className="space-y-2">
                      <div>
                        <label className="text-xs font-medium text-gray-600 uppercase tracking-wide">
                          Name
                        </label>
                        <p className="text-sm text-gray-900 mt-1">
                          {selectedOrder.customerName}
                        </p>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs font-medium text-gray-600 uppercase tracking-wide">
                            Email
                          </label>
                          <p className="text-sm text-gray-900 mt-1">
                            {selectedOrder.customerEmail}
                          </p>
                        </div>
                        <div>
                          <label className="text-xs font-medium text-gray-600 uppercase tracking-wide">
                            Phone
                          </label>
                          <p className="text-sm text-gray-900 mt-1">
                            {selectedOrder.customerPhone}
                          </p>
                        </div>
                      </div>
                      {selectedOrder.customerAddress && (
                        <div>
                          <label className="text-xs font-medium text-gray-600 uppercase tracking-wide">
                            Address
                          </label>
                          <p className="text-sm text-gray-900 mt-1">
                            {selectedOrder.customerAddress}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Equipment Information */}
                  {/* Equipment Information - Desain Baru */}
<div className="bg-gray-50 p-4 rounded-lg">
  <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center">
    <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
    Equipment Information
  </h4>

  {/* Bagian Ringkasan */}
  <div className="mb-4">
    <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
      Summary
    </label>
    <p className="text-sm text-gray-800 mt-1">
      {selectedOrder.equipmentName} (Total Qty: {selectedOrder.quantity})
    </p>
  </div>

  {/* Bagian Rincian Item */}
  <div>
    <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
      Details
    </label>
    <div className="mt-2 space-y-3">
      {selectedOrder.equipmentDetails.map((item, index) => (
        <div
          key={index}
          className="bg-white p-4 rounded-lg border border-gray-200"
        >
          {/* Nama Item */}
          <p className="text-base font-semibold text-gray-800 mb-3 border-b border-gray-200 pb-2">
            {item.name}
          </p>
          
          {/* Detail Harga, Kuantitas, dan Total */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            
            {/* Harga per Hari */}
            <div className="flex flex-col">
              <span className="text-xs text-gray-500">Price per day</span>
              <span className="font-medium text-gray-700 mt-1">{formatCurrency(item.price)}</span>
            </div>

            {/* Kuantitas */}
            <div className="flex flex-col">
              <span className="text-xs text-gray-500">Quantity</span>
              <span className="font-medium text-gray-700 mt-1">{item.quantity}</span>
            </div>

            {/* Subtotal */}
            <div className="flex flex-col sm:text-right">
              <span className="text-xs text-gray-500">Subtotal</span>
              <span className="font-semibold text-blue-600 mt-1">{formatCurrency(item.total)}</span>
            </div>

          </div>
        </div>
      ))}
    </div>
  </div>
</div>

                  {/* ====================================================== */}
                  {/* ====== KODE BARU UNTUK RENTAL INFORMATION ====== */}
                  {/* ====================================================== */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="text-sm font-semibold text-gray-800 mb-4 flex items-center">
                      <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
                      Rental Information
                    </h4>
                    <div className="relative pl-6">
                      {/* Garis Timeline Vertikal */}
                      <div className="absolute left-2.5 top-2 bottom-2 w-0.5 bg-gray-300"></div>
                  
                      {/* Item Tanggal Mulai */}
                      <div className="relative mb-6">
                        <div className="absolute -left-3.5 top-1.5 w-4 h-4 bg-blue-500 rounded-full border-2 border-white"></div>
                        <div className="flex items-center space-x-3">
                          <div className="bg-blue-100 p-2 rounded-full">
                            <Calendar className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <p className="text-xs font-medium text-gray-600 uppercase tracking-wide">
                              Pickup Date & Time
                            </p>
                            <p className="text-sm font-semibold text-gray-900">
                              {formatDate(selectedOrder.startDate)} at{" "}
                              <span className="font-bold">{formatTime(selectedOrder.pickupTime)}</span>
                            </p>
                          </div>
                        </div>
                      </div>
                  
                      {/* Item Durasi Sewa */}
                      <div className="relative mb-6">
                        <div className="absolute -left-3.5 top-1.5 w-4 h-4 bg-gray-400 rounded-full border-2 border-white"></div>
                        <div className="flex items-center space-x-3">
                          <div className="bg-gray-100 p-2 rounded-full">
                            <Clock className="w-5 h-5 text-gray-600" />
                          </div>
                          <div>
                            <p className="text-xs font-medium text-gray-600 uppercase tracking-wide">
                              Rental Duration
                            </p>
                            <p className="text-sm font-semibold text-gray-900">
                              {selectedOrder.rentalDuration} Days
                            </p>
                          </div>
                        </div>
                      </div>
                  
                      {/* Item Tanggal Selesai */}
                      <div className="relative">
                        <div className="absolute -left-3.5 top-1.5 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                        <div className="flex items-center space-x-3">
                          <div className="bg-green-100 p-2 rounded-full">
                            <CheckCircle className="w-5 h-5 text-green-600" />
                          </div>
                          <div>
                            <p className="text-xs font-medium text-gray-600 uppercase tracking-wide">
                              Return Date
                            </p>
                            <p className="text-sm font-semibold text-gray-900">
                              {formatDate(selectedOrder.endDate)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* ====================================================== */}
                  {/* ====== AKHIR DARI KODE BARU ====== */}
                  {/* ====================================================== */}


                  {/* Payment & Status */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center">
                      <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                      Payment & Status
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-medium text-gray-600 uppercase tracking-wide">
                          Total Price
                        </label>
                        <p className="text-lg font-bold text-gray-900 mt-1">
                          {formatCurrency(selectedOrder.totalPrice)}
                        </p>
                      </div>
                      <div>
                        <label className="text-xs font-medium text-gray-600 uppercase tracking-wide">
                          Status
                        </label>
                        <div className="mt-1">
                          <span className={`inline-flex px-3 py-1 text-sm font-medium rounded-full border ${getStatusColor(selectedOrder.status)}`}>
                            {getStatusText(selectedOrder.status)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Documents */}
                  {selectedOrder.ktpPhotoUrl && (
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center">
                        <span className="w-2 h-2 bg-indigo-500 rounded-full mr-2"></span>
                        Documents
                      </h4>
                      <div>
                        <label className="text-xs font-medium text-gray-600 uppercase tracking-wide">
                          KTP Photo
                        </label>
                        <div className="mt-2">
                          <img
                            src={`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'}/uploads/${selectedOrder.ktpPhotoUrl}`}
                            alt="KTP Photo"
                            className="max-w-full h-auto rounded-lg border border-gray-300 shadow-sm"
                            style={{ maxHeight: '250px' }}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex gap-2 mt-6">
                  <button
                    onClick={() =>
                      setShowOrderDetail(
                        false
                      )
                    }
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      handleEditOrder(
                        selectedOrder
                      );
                      setShowOrderDetail(
                        false
                      );
                    }}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Edit
                    Order
                  </button>
                </div>
              </div>
            </div>
          )}

        {/* Edit Order Modal */}
        {showEditModal &&
          editingOrder && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Edit Order - {editingOrder.id}
                  </h3>
                  <button
                    onClick={() => setShowEditModal(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Customer Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="text-sm font-semibold text-gray-800 mb-4 flex items-center">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                      Customer Information
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-600 uppercase tracking-wide mb-2">
                          Name
                        </label>
                        <input
                          type="text"
                          value={editForm.customerName}
                          onChange={(e) =>
                            setEditForm((prev) => ({
                              ...prev,
                              customerName: e.target.value,
                            }))
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 uppercase tracking-wide mb-2">
                          Email
                        </label>
                        <input
                          type="email"
                          value={editForm.customerEmail}
                          onChange={(e) =>
                            setEditForm((prev) => ({
                              ...prev,
                              customerEmail: e.target.value,
                            }))
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 uppercase tracking-wide mb-2">
                          Phone
                        </label>
                        <input
                          type="text"
                          value={editForm.customerPhone}
                          onChange={(e) =>
                            setEditForm((prev) => ({
                              ...prev,
                              customerPhone: e.target.value,
                            }))
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 uppercase tracking-wide mb-2">
                          Address
                        </label>
                        <input
                          type="text"
                          value={editForm.customerAddress || ""}
                          onChange={(e) =>
                            setEditForm((prev) => ({
                              ...prev,
                              customerAddress: e.target.value,
                            }))
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Rental Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="text-sm font-semibold text-gray-800 mb-4 flex items-center">
                      <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
                      Rental Information
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-600 uppercase tracking-wide mb-2">
                          Start Date
                        </label>
                        <input
                          type="date"
                          value={editForm.startDate}
                          onChange={(e) =>
                            setEditForm((prev) => ({
                              ...prev,
                              startDate: e.target.value,
                            }))
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 uppercase tracking-wide mb-2">
                          End Date {(editForm.status === "active" || editForm.status === "completed") ? "*" : ""}
                        </label>
                        <input
                          type="date"
                          value={editForm.endDate}
                          onChange={(e) =>
                            setEditForm((prev) => ({
                              ...prev,
                              endDate: e.target.value,
                            }))
                          }
                          className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                            !(editForm.status === "active" || editForm.status === "completed")
                              ? "bg-gray-100 cursor-not-allowed"
                              : ""
                          }`}
                          readOnly={!(editForm.status === "active" || editForm.status === "completed")}
                          required={editForm.status === "active" || editForm.status === "completed"}
                        />
                        <p className="text-xs text-gray-500 mt-1">
                          {(editForm.status === "active" || editForm.status === "completed")
                            ? editForm.status === "active"
                              ? "Set expected return date for active rental"
                              : "Actual return date (required for completed status)"
                            : "Return date (editable only when active or completed)"}
                        </p>
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-xs font-medium text-gray-600 uppercase tracking-wide mb-2">
                          Pickup Time
                        </label>
                        <input
                          type="time"
                          value={editForm.pickupTime}
                          onChange={(e) =>
                            setEditForm((prev) => ({
                              ...prev,
                              pickupTime: e.target.value,
                            }))
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Equipment Information - Desain Baru */}
<div className="bg-gray-50 p-4 rounded-lg">
  <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center">
    <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
    Equipment Information
  </h4>
  
  {/* Komponen Edit menempati lebar penuh untuk pengalaman editing yang lebih baik */}
  <div className="mt-2">
    <EditOrderEquipment
      equipmentDetails={editForm.equipmentDetails}
      onChange={(updatedEquipment) =>
        setEditForm((prev) => ({
          ...prev,
          equipmentDetails: updatedEquipment,
        }))
      }
    />
  </div>
</div>

                  {/* Status & Payment */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="text-sm font-semibold text-gray-800 mb-4 flex items-center">
                      <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                      Status & Payment
                    </h4>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 uppercase tracking-wide mb-2">
                        Status *
                      </label>
                      <select
                        value={editForm.status}
                        onChange={(e) =>
                          setEditForm((prev) => ({
                            ...prev,
                            status: e.target.value as "pending" | "active" | "completed" | "cancelled",
                          }))
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      >
                        <option value="pending">Diproses</option>
                        <option value="active">Sedang Disewa</option>
                        <option value="completed">Dikembalikan</option>
                        <option value="cancelled">Dibatalkan</option>
                      </select>
                    </div>
                  </div>

                  {/* Documents */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="text-sm font-semibold text-gray-800 mb-4 flex items-center">
                      <span className="w-2 h-2 bg-indigo-500 rounded-full mr-2"></span>
                      Documents
                    </h4>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 uppercase tracking-wide mb-2">
                        KTP Photo
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setEditForm((prev) => ({
                              ...prev,
                              ktpPhotoFile: file,
                            }));
                          }
                        }}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      {editingOrder?.ktpPhotoUrl && (
                        <p className="text-xs text-gray-500 mt-1">
                          Current KTP photo exists. Upload new file to replace.
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 mt-6">
                  <button
                    onClick={() => setShowEditModal(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Batal
                  </button>
                  <button
                    onClick={handleSaveEdit}
                    disabled={loading}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {loading && (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    )}
                    {loading ? "Menyimpan..." : "Simpan Perubahan"}
                  </button>
                </div>
              </div>
            </div>
          )}

      </div>
    );
  };

export default OrderList;