"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  inStock: boolean;
}

interface ContactInfo {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const Products = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [contactInfo, setContactInfo] = useState<ContactInfo>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleOrderClick = (product: Product) => {
    setSelectedProduct(product);
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedProduct) return;

    // Gmail илгээх функц
    const subject = `Бүтээгдэхүүний захиалга - ${selectedProduct.name} (#${selectedProduct.id})`;
    const body = `
Сайн байна уу,

Та бүтээгдэхүүний дугаар #${selectedProduct.id} - ${selectedProduct.name} (${selectedProduct.price})-г захиалахыг хүсч байна.

Захиалагчийн мэдээлэл:
- Нэр: ${contactInfo.name}
- И-мэйл: ${contactInfo.email}
- Утас: ${contactInfo.phone}
- Нэмэлт мэдээлэл: ${contactInfo.message}

Баяртай,
999.mn
    `;

    // Gmail compose URL үүсгэх
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=info@999.mn&su=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    // Шинэ цонхонд нээх
    window.open(gmailUrl, "_blank");

    // Modal хаах
    setShowModal(false);
    setContactInfo({ name: "", email: "", phone: "", message: "" });
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setContactInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const products = [
    {
      id: 1,
      name: "Алтан хүүрэг",
      description:
        "Монголын уламжлалт урлагийн дагуу хийгдсэн онцгой. 18K алтнаас хийгдсэн.",
      price: "1,250,000₮",
      image: "/img/1.webp",
      category: "Хүүрэг",
      inStock: true,
    },
    {
      id: 2,
      name: "Эрдэнийн чулуут бугуйвч",
      description:
        "Ховор эрдэнийн чулуунаас хийгдсэн тансаг бугуйвч. Гар урлалаар боловсруулсан.",
      price: "850,000₮",
      image: "/img/1.webp",
      category: "Бугуйвч",
      inStock: true,
    },
    {
      id: 3,
      name: "Мөнгөн зүүлт",
      description:
        "925 мөнгөнөөс хийгдсэн зүүлт. Орчин үеийн дизайнтай боловч уламжлалт элементтэй.",
      price: "450,000₮",
      image: "/img/1.webp",
      category: "Зүүлт",
      inStock: true,
    },
    {
      id: 4,
      name: "Турмалин чулуут хүүрэг",
      description:
        "Турмалин чулуу бүхий тансаг хүүрэг. Онцгой өнгө, гэрэл тусгалтай.",
      price: "680,000₮",
      image: "/img/1.webp",
      category: "Хүүрэг",
      inStock: true,
    },
    {
      id: 5,
      name: "Алтан бугуйвч",
      description: "18K алтнаас хийгдсэн бугуйвч. Монголын уламжлалт хээтэй.",
      price: "920,000₮",
      image: "/img/1.webp",
      category: "Бугуйвч",
      inStock: true,
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            <span className="bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-700 bg-clip-text text-transparent">
              Онцлох бүтээгдэхүүн
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Монголын уламжлалт урлагийг орчин үеийн дизайнтай хослуулсан тансаг
            эдлэлийн цуглуулга
          </p>
        </div>
        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-amber-100 hover:border-amber-300"
            >
              {/* Product Image */}
              <div className="relative h-80 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Product ID Badge */}
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-bold border border-blue-300">
                    #{product.id}
                  </span>
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-sm font-medium border border-amber-300">
                    {product.category}
                  </span>
                </div>
              </div>

              {/* Product Details */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-amber-700 transition-colors duration-300">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 leading-relaxed line-clamp-3">
                    {product.description}
                  </p>
                </div>

                {/* Price */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-amber-600">
                      {product.price}
                    </span>
                  </div>
                </div>

                {/* Action Button */}
                <button
                  onClick={() => handleOrderClick(product)}
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                    product.inStock
                      ? "bg-gradient-to-r from-amber-600 to-yellow-600 text-white hover:from-amber-500 hover:to-yellow-500 shadow-lg hover:shadow-xl"
                      : "bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-500 hover:to-blue-600 shadow-lg hover:shadow-xl"
                  }`}
                >
                  {product.inStock ? "Захиалах" : "Мэдэгдэл авах"}
                </button>
              </div>
            </div>
          ))}
        </div>
        {/* View All Button */}{" "}
        <Link
          href="/products"
          className="text-sm text-gray-600 hover:underline"
        >
          <div className="text-center mt-12">
            <button className="px-8 py-4 bg-gradient-to-r from-amber-600 to-yellow-600 text-white font-semibold rounded-lg hover:from-amber-500 hover:to-yellow-500 transition-all duration-300 transform hover:scale-105 shadow-xl">
              Бүх бүтээгдэхүүн үзэх
            </button>
          </div>
        </Link>
      </div>

      {/* Order Modal */}
      {showModal && selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900">
                {selectedProduct.inStock ? "Захиалга өгөх" : "Мэдэгдэл авах"}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ×
              </button>
            </div>

            {/* Product Info */}
            <div className="mb-6 p-4 bg-amber-50 rounded-lg border border-amber-200">
              <div className="flex items-center space-x-3 mb-2">
                <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm font-bold">
                  #{selectedProduct.id}
                </span>
                <h4 className="font-semibold text-lg">
                  {selectedProduct.name}
                </h4>
              </div>
              <p className="text-gray-600 text-sm mb-2">
                {selectedProduct.description}
              </p>
              <p className="text-amber-600 font-bold text-lg">
                {selectedProduct.price}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Таны нэр *
                </label>
                <input
                  type="text"
                  name="name"
                  value={contactInfo.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  placeholder="Нэрээ оруулна уу"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  И-мэйл хаяг *
                </label>
                <input
                  type="email"
                  name="email"
                  value={contactInfo.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  placeholder="example@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Утасны дугаар *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={contactInfo.phone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  placeholder="99123456"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Нэмэлт мэдээлэл
                </label>
                <textarea
                  name="message"
                  value={contactInfo.message}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  placeholder="Нэмэлт мэдээлэл бичнэ үү..."
                />
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-3 px-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Цуцлах
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 px-4 bg-gradient-to-r from-amber-600 to-yellow-600 text-white rounded-lg hover:from-amber-500 hover:to-yellow-500 transition-all duration-300 font-semibold"
                >
                  Gmail-д илгээх
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default Products;
