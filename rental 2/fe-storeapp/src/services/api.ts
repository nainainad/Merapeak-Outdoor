import type {
  OrderForm,
  Product,
  Category,
} from "../types";
import {
  mapAlatCampingToProduct,
  mapKategoriToCategory,
} from "./mappers";

const API_BASE_URL =
  "http://localhost:3000";

const ApiService = {
  createOrder: async (
    orderData: OrderForm
  ) => {
    const durasiPenyewaan =
      orderData
        .selectedProducts[0]
        ?.duration || 1;

    const payload = {
      nama: orderData.namaLengkap,
      noHp: orderData.noTelepon,
      email:
        orderData.email,
      alamat:
        orderData.alamat,
      tanggalAmbil:
        orderData.tanggalAmbil,
      jamAmbilBarang:
        orderData.jamAmbil,
      durasiPenyewaan,
      detailSewa:
        orderData.selectedProducts.map(
          (item) => ({
            alatCampingId:
              item
                .product
                .id, // id FE = alatCampingId BE
            jumlah:
              item.quantity,
          })
        ),
    };

    const response =
      await fetch(
        `${API_BASE_URL}/penyewaan`,
        {
          method:
            "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify(
            payload
          ),
        }
      );

    if (!response.ok) {
      const errorData =
        await response.json();
      throw new Error(
        errorData.message ||
          "Gagal mengirim pesanan ke server."
      );
    }

    return response.json();
  },

  getProducts:
    async (): Promise<
      Product[]
    > => {
      const response =
        await fetch(
          `${API_BASE_URL}/alat-camping`
        );
      if (!response.ok)
        throw new Error(
          "Gagal mengambil data produk dari server."
        );
      const data =
        await response.json();
      return data.map(
        mapAlatCampingToProduct
      );
    },

  getProductById:
    async (
      id: number
    ): Promise<Product | null> => {
      const response =
        await fetch(
          `${API_BASE_URL}/alat-camping/${id}`
        );
      if (
        !response.ok
      ) {
        if (
          response.status ===
          404
        )
          return null;
        throw new Error(
          "Gagal mengambil detail produk dari server."
        );
      }
      const data =
        await response.json();
      return mapAlatCampingToProduct(
        data
      );
    },

  searchProducts:
    async (
      query: string
    ): Promise<
      Product[]
    > => {
      const response =
        await fetch(
          `${API_BASE_URL}/alat-camping/search?nama=${encodeURIComponent(
            query
          )}`
        );
      if (!response.ok)
        throw new Error(
          "Gagal mencari produk dari server."
        );
      const data =
        await response.json();
      return data.map(
        mapAlatCampingToProduct
      );
    },

  getCategories:
    async (): Promise<
      Category[]
    > => {
      const response =
        await fetch(
          `${API_BASE_URL}/kategori-alat`
        );
      if (!response.ok)
        throw new Error(
          "Gagal mengambil data kategori dari server."
        );
      const data =
        await response.json();
      return data.map(
        mapKategoriToCategory
      );
    },
};

export default ApiService;
