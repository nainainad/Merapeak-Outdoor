// C:\Users\Asus\rental\fe-storeapp\src\services\mappers.ts
// C:\Users\Asus\rental\fe-storeapp\src\services\mappers.ts
import type {
  Product,
  Category,
} from "../types";

export const mapAlatCampingToProduct =
  (
    item: any
  ): Product => ({
    id: item.alatCampingId,
    name: item.nama,
    description:
      item.deskripsi,
    price:
      item.hargaSewaPerHari,
    image: item.imageUrl
      ? `http://localhost:3000/uploads/${item.imageUrl}`
      : "/placeholder.jpg",
    stock: item.stok,
    status: item.status,
    kategoriId:
      item.kategoriId,
    rentCount:
      item.rentCount,
  });

export const mapKategoriToCategory =
  (
    item: any
  ): Category => ({
    id: item.kategoriAlatId,
    name: item.nama,
  });
