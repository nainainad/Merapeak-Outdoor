// C:\Users\Asus\rental\fe-storeapp\src\components\MultiOrderForm.tsx
import React, {
  useState,
} from "react";
import type {
  OrderForm,
  Product,
  SelectedProduct,
} from "../types";

interface MultiOrderFormProps {
  selectedProducts: Product[];
  onClose: () => void;
  onProceedToSummary: (
    orderData: OrderForm
  ) => void;
}

const MultiOrderForm: React.FC<
  MultiOrderFormProps
> = ({
  selectedProducts,
  onClose,
  onProceedToSummary,
}) => {
  // Set default tanggal ambil ke besok
  const tomorrow =
    new Date();
  tomorrow.setDate(
    tomorrow.getDate() +
      1
  );
  const tomorrowString =
    tomorrow
      .toISOString()
      .split("T")[0]; // Format YYYY-MM-DD

  const [
    formData,
    setFormData,
  ] = useState<
    Omit<
      OrderForm,
      "selectedProducts"
    >
  >({
    namaLengkap: "",
    email: "", // Defaultkan ke string kosong agar tidak undefined
    noTelepon: "",
    alamat: "",
    tanggalAmbil:
      tomorrowString, // Tetap YYYY-MM-DD
    jamAmbil: "09:00", // Tetap HH:MM
  });

  const [
    productDetails,
    setProductDetails,
  ] = useState<{
    [key: number]: {
      quantity: number;
      duration: number;
    };
  }>(() => {
    const initial: {
      [key: number]: {
        quantity: number;
        duration: number;
      };
    } = {};
    selectedProducts.forEach(
      (product) => {
        initial[
          product.id
        ] = {
          quantity: 1,
          duration: 1,
        };
      }
    );
    return initial;
  });

  const [
    agreeToTerms,
    setAgreeToTerms,
  ] = useState(false);
  const [
    errors,
    setErrors,
  ] = useState<{
    [
      key: string
    ]: string;
  }>({});
  const [
    showTermsModal,
    setShowTermsModal,
  ] = useState(false);

  const handleInputChange =
    (
      e: React.ChangeEvent<
        | HTMLInputElement
        | HTMLTextAreaElement
        | HTMLSelectElement
      >
    ) => {
      const {
        name,
        value,
      } = e.target;
      setFormData(
        (prev) => ({
          ...prev,
          [name]: value,
        })
      );

      if (
        errors[name]
      ) {
        setErrors(
          (prev) => ({
            ...prev,
            [name]: "",
          })
        );
      }
    };

  const handleProductDetailChange =
    (
      productId: number,
      field:
        | "quantity"
        | "duration",
      value: number
    ) => {
      const product =
        selectedProducts.find(
          (p) =>
            p.id ===
            productId
        );

      if (
        field ===
          "quantity" &&
        product
      ) {
        if (
          value >
          product.stock
        ) {
          alert(
            `Jumlah yang dipilih melebihi stok tersedia (${product.stock})`
          );
          return;
        }
      }

      if (
        field ===
          "duration" &&
        value > 3
      ) {
        alert(
          "Durasi sewa maksimal 3 hari"
        );
        return;
      }

      setProductDetails(
        (prev) => ({
          ...prev,
          [productId]: {
            ...prev[
              productId
            ],
            [field]:
              value,
          },
        })
      );
    };

  const validateForm =
    () => {
      const newErrors: {
        [
          key: string
        ]: string;
      } = {};

      if (
        !formData.namaLengkap.trim()
      ) {
        newErrors.namaLengkap =
          "Nama lengkap wajib diisi";
      }

      // Perbaikan error TypeScript untuk email
      if (
        !formData.email ||
        !formData.email.trim()
      ) {
        newErrors.email =
          "Email wajib diisi";
      } else if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
          formData.email
        )
      ) {
        newErrors.email =
          "Format email tidak valid";
      }

      if (
        !formData.noTelepon.trim()
      ) {
        newErrors.noTelepon =
          "Nomor telepon wajib diisi";
      } else if (
        !/^(\+62|62|0)[0-9]{8,13}$/.test(
          formData.noTelepon.replace(
            /\s/g,
            ""
          )
        )
      ) {
        newErrors.noTelepon =
          "Format nomor telepon tidak valid";
      }

      // Validasi tanggal ambil
      if (
        !formData.tanggalAmbil
      ) {
        newErrors.tanggalAmbil =
          "Tanggal ambil barang wajib diisi";
      } else {
        const selectedDate =
          new Date(
            formData.tanggalAmbil
          );
        const today =
          new Date();
        today.setHours(
          0,
          0,
          0,
          0
        );

        if (
          selectedDate <=
          today
        ) {
          newErrors.tanggalAmbil =
            "Tanggal ambil minimal besok";
        }

        // Validasi maksimal 7 hari ke depan
        const maxDate =
          new Date();
        maxDate.setDate(
          maxDate.getDate() +
            7
        );
        if (
          selectedDate >
          maxDate
        ) {
          newErrors.tanggalAmbil =
            "Tanggal ambil maksimal 7 hari ke depan";
        }
      }

      const invalidDuration =
        Object.values(
          productDetails
        ).some(
          (detail) =>
            detail.duration <=
              0 ||
            detail.duration >
              3
        );
      if (
        invalidDuration
      ) {
        newErrors.duration =
          "Durasi sewa harus antara 1-3 hari";
      }

      // Validasi stok untuk setiap produk
      const stockError =
        selectedProducts.some(
          (product) => {
            const details =
              productDetails[
                product
                  .id
              ];
            return (
              details.quantity >
              product.stock
            );
          }
        );

      if (stockError) {
        newErrors.stock =
          "Jumlah yang dipilih melebihi stok tersedia";
      }

      if (
        !agreeToTerms
      ) {
        newErrors.terms =
          "Anda harus menyetujui syarat & ketentuan";
      }

      setErrors(
        newErrors
      );
      return (
        Object.keys(
          newErrors
        ).length === 0
      );
    };

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (
      !validateForm()
    ) {
      return;
    }

    const selectedProductsWithDetails: SelectedProduct[] =
      selectedProducts.map(
        (product) => ({
          product,
          quantity:
            productDetails[
              product.id
            ].quantity,
          duration:
            productDetails[
              product.id
            ].duration,
        })
      );

    const orderData: OrderForm =
      {
        ...formData,
        selectedProducts:
          selectedProductsWithDetails,
      };

    onProceedToSummary(
      orderData
    );
  };

  const formatPrice = (
    price: number
  ) => {
    return new Intl.NumberFormat(
      "id-ID",
      {
        style:
          "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
      }
    ).format(price);
  };

  const calculateSubtotal =
    () => {
      return selectedProducts.reduce(
        (
          total,
          product
        ) => {
          const details =
            productDetails[
              product.id
            ];
          return (
            total +
            product.price *
              details.quantity *
              details.duration
          );
        },
        0
      );
    };

  // Generate date options (besok sampai 7 hari ke depan)
  const getDateOptions =
    () => {
      const options =
        [];
      const today =
        new Date();

      for (
        let i = 1;
        i <= 7;
        i++
      ) {
        const date =
          new Date(
            today
          );
        date.setDate(
          date.getDate() +
            i
        );
        const dateString =
          date
            .toISOString()
            .split(
              "T"
            )[0];
        const displayString =
          date.toLocaleDateString(
            "id-ID",
            {
              weekday:
                "long",
              year: "numeric",
              month:
                "long",
              day: "numeric",
            }
          );
        options.push({
          value:
            dateString,
          display:
            displayString,
        });
      }

      return options;
    };

  const timeOptions =
    [];
  for (
    let hour = 8;
    hour <= 19;
    hour++
  ) {
    const timeString = `${hour
      .toString()
      .padStart(
        2,
        "0"
      )}:00`;
    timeOptions.push(
      timeString
    );
  }

  return (
    <>
      <div className="fixed inset-0 bg-gradient-to-br from-black/60 via-black/50 to-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
        <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl max-w-6xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border-gray-200">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-black to-gray-900 text-white rounded-t-3xl">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
              Formulir
              Booking
            </h2>
            <button
              onClick={
                onClose
              }
              className="text-gray-300 hover:text-white text-2xl font-bold transition-colors"
            >
              ×
            </button>
          </div>

          <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Produk
              yang
              Dipilih (
              {
                selectedProducts.length
              }
              )
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {selectedProducts.map(
                (
                  product
                ) => (
                  <div
                    key={
                      product.id
                    }
                    className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center space-x-3 mb-3">
                      <img
                        src={
                          product.image
                        }
                        alt={
                          product.name
                        }
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-800">
                          {
                            product.name
                          }
                        </h4>
                        <p className="text-sm text-gray-600">
                          {
                            product.description
                          }
                        </p>
                        <p className="text-black font-semibold">
                          {formatPrice(
                            product.price
                          )}
                          /hari
                        </p>
                        <p className="text-xs text-gray-500">
                          Stok
                          tersedia:{" "}
                          {
                            product.stock
                          }
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          Jumlah
                        </label>
                        <input
                          type="number"
                          min="1"
                          max={
                            product.stock
                          }
                          value={
                            productDetails[
                              product
                                .id
                            ]
                              .quantity
                          }
                          onChange={(
                            e
                          ) =>
                            handleProductDetailChange(
                              product.id,
                              "quantity",
                              parseInt(
                                e
                                  .target
                                  .value
                              ) ||
                                0
                            )
                          }
                          className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-black focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          Durasi
                          (hari)
                        </label>
                        <input
                          type="number"
                          min="1"
                          max="3"
                          value={
                            productDetails[
                              product
                                .id
                            ]
                              .duration
                          }
                          onChange={(
                            e
                          ) =>
                            handleProductDetailChange(
                              product.id,
                              "duration",
                              parseInt(
                                e
                                  .target
                                  .value
                              ) ||
                                0
                            )
                          }
                          className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-black focus:border-transparent"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                          Maks.
                          3
                          hari
                        </p>
                      </div>
                    </div>

                    <div className="mt-2 pt-2 border-t border-gray-100 text-right">
                      <span className="text-sm font-semibold text-gray-800">
                        Subtotal:{" "}
                        {formatPrice(
                          product.price *
                            productDetails[
                              product
                                .id
                            ]
                              .quantity *
                            productDetails[
                              product
                                .id
                            ]
                              .duration
                        )}
                      </span>
                    </div>
                  </div>
                )
              )}
            </div>

            <div className="mt-4 p-4 bg-white rounded-lg border-2 border-gray-200">
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-gray-800">
                  Total
                  Keseluruhan:
                </span>
                <span className="text-xl font-bold text-black">
                  {formatPrice(
                    calculateSubtotal()
                  )}
                </span>
              </div>
            </div>
          </div>

          <form
            onSubmit={
              handleSubmit
            }
            className="p-6"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-6">
              Data
              Pemesan
            </h3>

            {(errors.duration ||
              errors.stock) && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
                {errors.duration ||
                  errors.stock}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nama
                    Lengkap
                    *
                  </label>
                  <input
                    type="text"
                    name="namaLengkap"
                    value={
                      formData.namaLengkap
                    }
                    onChange={
                      handleInputChange
                    }
                    required
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-black focus:border-transparent transition-all ${
                      errors.namaLengkap
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                    placeholder="Masukkan nama lengkap"
                  />
                  {errors.namaLengkap && (
                    <p className="text-red-500 text-sm mt-1">
                      {
                        errors.namaLengkap
                      }
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                    *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={
                      formData.email
                    }
                    onChange={
                      handleInputChange
                    }
                    required
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-black focus:border-transparent transition-all ${
                      errors.email
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                    placeholder="nama@email.com"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">
                      {
                        errors.email
                      }
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    No.
                    Telepon
                    *
                  </label>
                  <input
                    type="tel"
                    name="noTelepon"
                    value={
                      formData.noTelepon
                    }
                    onChange={
                      handleInputChange
                    }
                    required
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-black focus:border-transparent transition-all ${
                      errors.noTelepon
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                    placeholder="08xx-xxxx-xxxx"
                  />
                  {errors.noTelepon && (
                    <p className="text-red-500 text-sm mt-1">
                      {
                        errors.noTelepon
                      }
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tanggal
                    Ambil
                    Barang
                    *
                  </label>
                  <select
                    name="tanggalAmbil"
                    value={
                      formData.tanggalAmbil
                    }
                    onChange={
                      handleInputChange
                    }
                    required
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-black focus:border-transparent transition-all ${
                      errors.tanggalAmbil
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                  >
                    <option value="">
                      Pilih
                      tanggal
                      ambil
                      barang
                    </option>
                    {getDateOptions().map(
                      (
                        option
                      ) => (
                        <option
                          key={
                            option.value
                          }
                          value={
                            option.value
                          }
                        >
                          {
                            option.display
                          }
                        </option>
                      )
                    )}
                  </select>
                  {errors.tanggalAmbil && (
                    <p className="text-red-500 text-sm mt-1">
                      {
                        errors.tanggalAmbil
                      }
                    </p>
                  )}
                  <p className="text-xs text-gray-500 mt-1">
                    Pilih
                    tanggal
                    pengambilan
                    barang
                    (minimal
                    besok)
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Jam
                    Ambil
                    Barang
                    *
                  </label>
                  <select
                    name="jamAmbil"
                    value={
                      formData.jamAmbil
                    }
                    onChange={
                      handleInputChange
                    }
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                  >
                    {timeOptions.map(
                      (
                        time
                      ) => (
                        <option
                          key={
                            time
                          }
                          value={
                            time
                          }
                        >
                          {
                            time
                          }{" "}
                          WIB
                        </option>
                      )
                    )}
                  </select>
                  <p className="text-xs text-gray-500 mt-1">
                    Jam
                    operasional:
                    08:00
                    -
                    19:00
                    WIB
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Alamat
                    (Opsional)
                  </label>
                  <textarea
                    name="alamat"
                    value={
                      formData.alamat
                    }
                    onChange={
                      handleInputChange
                    }
                    rows={
                      3
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent transition-all resize-none"
                    placeholder="Jl. Nama Jalan, Kecamatan, Kota, Provinsi"
                  />
                </div>

                <div className="pt-4">
                  <label className="flex items-start space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={
                        agreeToTerms
                      }
                      onChange={(
                        e
                      ) => {
                        setAgreeToTerms(
                          e
                            .target
                            .checked
                        );
                        if (
                          errors.terms
                        ) {
                          setErrors(
                            (
                              prev
                            ) => ({
                              ...prev,
                              terms:
                                "",
                            })
                          );
                        }
                      }}
                      className={`mt-1 h-4 w-4 text-black focus:ring-black border-2 rounded ${
                        errors.terms
                          ? "border-red-500"
                          : "border-gray-300"
                      }`}
                    />
                    <span className="text-sm text-gray-700">
                      Saya
                      telah
                      membaca
                      dan
                      menyetujui{" "}
                      <button
                        type="button"
                        onClick={() =>
                          setShowTermsModal(
                            true
                          )
                        }
                        className="text-black hover:text-gray-700 underline font-semibold"
                      >
                        syarat
                        &
                        ketentuan
                      </button>{" "}
                      yang
                      berlaku
                    </span>
                  </label>
                  {errors.terms && (
                    <p className="text-red-500 text-sm mt-1">
                      {
                        errors.terms
                      }
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-end space-x-4">
              <button
                type="button"
                onClick={
                  onClose
                }
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-8 py-3 bg-gradient-to-r from-black to-gray-800 hover:from-gray-800 hover:to-black text-white rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Booking
                Sekarang
              </button>
            </div>
          </form>
        </div>
      </div>

      {showTermsModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-[60]">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-black to-gray-900 text-white">
              <h3 className="text-2xl font-bold">
                Syarat &
                Ketentuan
              </h3>
              <button
                onClick={() =>
                  setShowTermsModal(
                    false
                  )
                }
                className="text-gray-300 hover:text-white text-2xl font-bold transition-colors"
              >
                ×
              </button>
            </div>

            <div className="p-6">
              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-bold text-black mb-3">
                    Ketentuan
                    Umum
                  </h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>
                      •
                      Minimal
                      durasi
                      sewa
                      1
                      hari,
                      maksimal
                      3
                      hari
                    </li>
                    <li>
                      •
                      Pembayaran
                      dilakukan
                      saat
                      pengambilan
                      barang
                      (COD)
                    </li>
                    <li>
                      •
                      Wajib
                      membawa
                      identitas
                      diri
                      saat
                      pengambilan
                    </li>
                    <li>
                      •
                      Booking
                      dapat
                      dibatalkan
                      maksimal
                      2
                      jam
                      sebelum
                      jadwal
                      pengambilan
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-lg font-bold text-black mb-3">
                    Tanggung
                    Jawab
                    Penyewa
                  </h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>
                      •
                      Menjaga
                      kondisi
                      barang
                      selama
                      masa
                      sewa
                    </li>
                    <li>
                      •
                      Bertanggung
                      jawab
                      atas
                      kerusakan
                      atau
                      kehilangan
                    </li>
                    <li>
                      •
                      Mengembalikan
                      barang
                      tepat
                      waktu
                    </li>
                    <li>
                      •
                      Membersihkan
                      peralatan
                      sebelum
                      dikembalikan
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-lg font-bold text-black mb-3">
                    Denda
                    &
                    Sanksi
                  </h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>
                      •
                      Keterlambatan
                      pengembalian:
                      10%
                      dari
                      harga
                      sewa
                      per
                      hari
                    </li>
                    <li>
                      •
                      Kerusakan
                      ringan:
                      25%
                      dari
                      harga
                      barang
                    </li>
                    <li>
                      •
                      Kerusakan
                      berat:
                      75%
                      dari
                      harga
                      barang
                    </li>
                    <li>
                      •
                      Kehilangan:
                      100%
                      dari
                      harga
                      barang
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-lg font-bold text-black mb-3">
                    Kebijakan
                    Lainnya
                  </h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>
                      •
                      Jam
                      operasional:
                      Senin-Minggu
                      08:00-19:00
                      WIB
                    </li>
                    <li>
                      •
                      Tersedia
                      layanan
                      pengiriman
                      dalam
                      kota
                      (biaya
                      tambahan)
                    </li>
                    <li>
                      •
                      Diskon
                      tersedia
                      untuk
                      sewa
                      jangka
                      panjang
                      (3
                      hari)
                    </li>
                    <li>
                      •
                      Barang
                      yang
                      disewakan
                      sudah
                      diasuransikan
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex justify-end space-x-4">
                <button
                  onClick={() =>
                    setShowTermsModal(
                      false
                    )
                  }
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Tutup
                </button>
                <button
                  onClick={() => {
                    setAgreeToTerms(
                      true
                    );
                    setShowTermsModal(
                      false
                    );
                    if (
                      errors.terms
                    ) {
                      setErrors(
                        (
                          prev
                        ) => ({
                          ...prev,
                          terms:
                            "",
                        })
                      );
                    }
                  }}
                  className="px-6 py-3 bg-black hover:bg-gray-800 text-white rounded-lg font-semibold transition-colors"
                >
                  Setuju
                  &
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MultiOrderForm;
