export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  stock: number;
  status?: string; // ✅ ditambahkan supaya cocok dengan API
  kategoriId?: number; // ✅ biar bisa mapping kategori dari backend
  rentCount?: number;
}

export interface Category {
  id: number;
  name: string;
}

export interface SelectedProduct {
  product: Product;
  quantity: number;
  duration: number;
}

export interface OrderForm {
  namaLengkap: string;
  email?: string;
  noTelepon: string;
  alamat?: string;
  tanggalAmbil: string; // YYYY-MM-DD
  jamAmbil: string; // HH:MM
  selectedProducts: SelectedProduct[];
}

export interface User {
  id: string;
  email: string;
  name: string;
  role:
    | "admin"
    | "staff";
}

export interface Equipment {
  id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  available: number;
  description: string;
  image?: string;
}

export interface Rental {
  id: string;
  customerId: string;
  customerName: string;
  equipmentId: string;
  equipmentName: string;
  quantity: number;
  startDate: string;
  endDate: string;
  totalPrice: number;
  status:
    | "pending"
    | "active"
    | "completed"
    | "cancelled";
}

  