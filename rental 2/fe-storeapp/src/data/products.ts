// C:\Users\Asus\rental\fe-storeapp\src\data\products.ts
import type { Product, Category } from '../types';
import ApiService from '../services/api';

// Biarkan fallback ini kosong, ini sudah benar jika Anda tidak butuh data cadangan
export const fallbackProducts: Product[] = [];

// Data kategori bisa tetap ada
export const fallbackCategories: Category[] = [
  { id: 'all', name: 'Semua Kategori' },
  { id: 'Tenda', name: 'Tenda' },
  // ... kategori lainnya
];

// 🔧 PERBAIKAN: KEMBALIKAN LOGIKA ASLI UNTUK MENGAMBIL DATA DARI API
export async function getProducts(): Promise<Product[]> {
  try {
    // ✅ Kode ini sekarang akan MENCOBA mengambil data dari server
    const apiProducts = await ApiService.getProducts();
    // Jika API berhasil tapi datanya kosong, barulah pakai fallback
    return apiProducts.length > 0 ? apiProducts : fallbackProducts;
  } catch (error) {
    console.warn('Using fallback products data due to API error:', error);
    return fallbackProducts; // Jika API error, pakai data cadangan (yang sekarang kosong)
  }
}

export async function getCategories(): Promise<Category[]> {
  try {
    const apiCategories = await ApiService.getCategories();
    return apiCategories.length > 0 ? apiCategories : fallbackCategories;
  } catch (error) {
    console.warn('Using fallback categories data due to API error:', error);
    return fallbackCategories;
  }
}

// 🔧 KEMBALIKAN JUGA LOGIKA ASLI UNTUK FUNGSI LAINNYA
export async function getProductById(id: number): Promise<Product | null> {
  try {
    // ✅ Mencoba mengambil data produk tunggal dari API
    const apiProduct = await ApiService.getProductById(id);
    if (apiProduct) return apiProduct;

    // Fallback ke data static (akan mengembalikan null karena fallbackProducts kosong)
    return fallbackProducts.find(p => p.id === id) || null;
  } catch (error) {
    console.warn('Using fallback product data due to API error:', error);
    return fallbackProducts.find(p => p.id === id) || null;
  }
}

export async function searchProducts(query: string): Promise<Product[]> {
  try {
    // ✅ Mencoba mencari produk via API
    const apiProducts = await ApiService.searchProducts(query);
    return apiProducts;
  } catch (error) {
    console.warn('Using fallback search due to API error:', error);
    // Fallback search pada data static (akan mengembalikan array kosong)
    return fallbackProducts.filter(product =>
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.description.toLowerCase().includes(query.toLowerCase())
    );
  }
}

// Ekspor ini akan merujuk ke data yang sesuai
export const products = fallbackProducts;
export const categories = fallbackCategories;