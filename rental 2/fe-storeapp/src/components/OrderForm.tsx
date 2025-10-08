import React, { useState } from "react";

interface Product {
  id: number;
  name: string;
  price: number;
}

interface SelectedProduct {
  product: Product;
  quantity: number;
  duration: number;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  selectedProducts: SelectedProduct[];
}

interface OrderFormProps {
  products: Product[];
  onBack: () => void;
}

const OrderForm: React.FC<OrderFormProps> = ({ products, onBack }) => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    selectedProducts: products.map((product) => ({
      product,
      quantity: 1,
      duration: 1,
    })),
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleProductChange = (
    index: number,
    field: "quantity" | "duration",
    value: number
  ) => {
    const updatedProducts = [...formData.selectedProducts];
    updatedProducts[index][field] = value;
    setFormData({ ...formData, selectedProducts: updatedProducts });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    alert("Pesanan berhasil dikirim!");
  };

  return (
    <div className="p-4 max-w-xl mx-auto bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-4">Formulir Pemesanan</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Nama Lengkap"
          value={formData.name}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded"
          required
        />
        <input
          type="tel"
          name="phone"
          placeholder="Nomor Telepon"
          value={formData.phone}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded"
          required
        />

        <h3 className="font-semibold mt-4">Barang yang Dipesan</h3>
        {formData.selectedProducts.map((item, index) => (
          <div key={index} className="border p-3 rounded mb-2">
            <p className="font-medium">{item.product.name}</p>
            <p>Harga: Rp {item.product.price.toLocaleString()}</p>
            <div className="flex gap-2 mt-2">
              <input
                type="number"
                min="1"
                value={item.quantity}
                onChange={(e) =>
                  handleProductChange(index, "quantity", Number(e.target.value))
                }
                className="border px-2 py-1 rounded w-1/2"
                placeholder="Jumlah"
              />
              <input
                type="number"
                min="1"
                value={item.duration}
                onChange={(e) =>
                  handleProductChange(index, "duration", Number(e.target.value))
                }
                className="border px-2 py-1 rounded w-1/2"
                placeholder="Durasi (hari)"
              />
            </div>
          </div>
        ))}

        <div className="flex justify-between mt-4">
          <button
            type="button"
            onClick={onBack}
            className="px-4 py-2 bg-gray-400 text-white rounded"
          >
            Kembali
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-green-600 text-white rounded"
          >
            Pesan Sekarang
          </button>
        </div>
      </form>
    </div>
  );
};

export default OrderForm;
