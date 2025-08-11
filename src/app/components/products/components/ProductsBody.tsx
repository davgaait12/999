"use client";
import React, { useState } from "react";
import Image from "next/image";

interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
  inStock?: boolean;
}

interface ContactInfo {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const ProductsBody = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [contactInfo, setContactInfo] = useState<ContactInfo>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const filters = [
    { id: "all", name: "Бүгд", count: 12 },
    { id: "jewelry", name: "Үнэт эдлэл", count: 8 },
    { id: "accessories", name: "Гоёлгох", count: 4 },
  ];

  const products = [
    // Үнэт эдлэл
    {
      id: 1,
      name: "Алтан хүүрэг",
      description:
        "Монголын уламжлалт урлагийн дагуу хийгдсэн онцгой алтан хүүрэг. 18K алтнаас хийгдсэн.",
      price: "1,250,000₮",
      image: "/img/1.webp",
      category: "jewelry",
      categoryName: "Үнэт эдлэл",
      inStock: true,
    },
    {
      id: 2,
      name: "Эрдэнийн чулуут бугуйвч",
      description:
        "Ховор эрдэнийн чулуунаас хийгдсэн тансаг бугуйвч. Гар урлалаар боловсруулсан.",
      price: "850,000₮",
      image: "/img/1.webp",
      category: "jewelry",
      categoryName: "Үнэт эдлэл",
      inStock: true,
    },
    {
      id: 3,
      name: "Мөнгөн зүүлт",
      description:
        "925 мөнгөнөөс хийгдсэн зүүлт. Орчин үеийн дизайнтай боловч уламжлалт элементтэй.",
      price: "450,000₮",
      image: "/img/1.webp",
      category: "jewelry",
      categoryName: "Үнэт эдлэл",
      inStock: false,
    },
    {
      id: 4,
      name: "Турмалин чулуут хүүрэг",
      description:
        "Турмалин чулуу бүхий тансаг хүүрэг. Онцгой өнгө, гэрэл тусгалтай.",
      price: "680,000₮",
      image: "/img/1.webp",
      category: "jewelry",
      categoryName: "Үнэт эдлэл",
      inStock: true,
    },
    {
      id: 5,
      name: "Алтан бугуйвч",
      description: "18K алтнаас хийгдсэн бугуйвч. Монголын уламжлалт хээтэй.",
      price: "920,000₮",
      image: "/img/1.webp",
      category: "jewelry",
      categoryName: "Үнэт эдлэл",
      inStock: true,
    },
    {
      id: 6,
      name: "Алтан гинж",
      description:
        "Нарийн ажлын алтан гинж. Өдөр тутмын хэрэглээнд тохиромжтой.",
      price: "780,000₮",
      image: "/img/1.webp",
      category: "jewelry",
      categoryName: "Үнэт эдлэл",
      inStock: true,
    },
    {
      id: 7,
      name: "Эрдэнийн чулуут зүүлт",
      description: "Сапфир болон рубин чулуутай зүүлт. Онцгой хосолмол.",
      price: "1,150,000₮",
      image: "/img/1.webp",
      category: "jewelry",
      categoryName: "Үнэт эдлэл",
      inStock: true,
    },
    {
      id: 8,
      name: "Мөнгөн гинж",
      description: "925 мөнгөн гинж. Классик дизайнтай, бүх наснаа зохицно.",
      price: "320,000₮",
      image: "/img/1.webp",
      category: "jewelry",
      categoryName: "Үнэт эдлэл",
      inStock: true,
    },
    // Гоёлгох
    {
      id: 9,
      name: "Үсний гоёлгох",
      description: "Алтан үсний гоёлгох. Ёслолын үеэр хэрэглэхэд тохиромжтой.",
      price: "180,000₮",
      image: "/img/1.webp",
      category: "accessories",
      categoryName: "Гоёлгох",
      inStock: true,
    },
    {
      id: 10,
      name: "Алтан товч",
      description: "Уламжлалт монгол дээлийн алтан товч. Гар урлалын бүтээл.",
      price: "95,000₮",
      image: "/img/1.webp",
      category: "accessories",
      categoryName: "Гоёлгох",
      inStock: true,
    },
    {
      id: 11,
      name: "Мөнгөн тугалга",
      description: "Мөнгөн тугалга. Монголын уламжлалт хувцасны нэг хэсэг.",
      price: "65,000₮",
      image: "/img/1.webp",
      category: "accessories",
      categoryName: "Гоёлгох",
      inStock: true,
    },
    {
      id: 12,
      name: "Үсний зүүлт",
      description: "Эрдэнийн чулуутай үсний зүүлт. Онцгой өдрүүдэд зориулсан.",
      price: "125,000₮",
      image: "/img/1.webp",
      category: "accessories",
      categoryName: "Гоёлгох",
      inStock: false,
    },
  ];

  const filteredProducts =
    activeFilter === "all"
      ? products
      : products.filter((product) => product.category === activeFilter);

  const handleOrderClick = (product: Product) => {
    setSelectedProduct(product);
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedProduct) return;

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

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=info@999.mn&su=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.open(gmailUrl, "_blank");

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            <span className="bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-700 bg-clip-text text-transparent">
              Бүтээгдэхүүн
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            999.mn дээрх бүх үнэт эдлэл болон гоёлгох эд зүйлсийн иж бүрэн
            цуглуулга
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeFilter === filter.id
                  ? "bg-gradient-to-r from-amber-600 to-yellow-600 text-white shadow-lg transform scale-105"
                  : "bg-white text-gray-700 border border-gray-300 hover:border-amber-400 hover:text-amber-600"
              }`}
            >
              {filter.name}
              <span className="ml-2 text-sm opacity-75">({filter.count})</span>
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-amber-100 hover:border-amber-300"
            >
              {/* Product Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Product ID Badge */}
                <div className="absolute top-3 right-3">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-bold border border-blue-300">
                    #{product.id}
                  </span>
                </div>

                {/* Category Badge */}
                <div className="absolute top-3 left-3">
                  <span className="px-2 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-medium border border-amber-300">
                    {product.categoryName}
                  </span>
                </div>
              </div>

              {/* Product Details */}
              <div className="p-4 space-y-3">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-amber-700 transition-colors duration-300">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
                    {product.description}
                  </p>
                </div>

                {/* Price */}
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-amber-600">
                    {product.price}
                  </span>
                </div>

                {/* Action Button */}
                <button
                  onClick={() => handleOrderClick(product)}
                  className={`w-full py-2.5 px-4 rounded-lg font-semibold text-sm transition-all duration-300 transform hover:scale-105 ${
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

        {/* Load More Button */}
        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-gradient-to-r from-amber-600 to-yellow-600 text-white font-semibold rounded-lg hover:from-amber-500 hover:to-yellow-500 transition-all duration-300 transform hover:scale-105 shadow-xl">
            Илүү ихийг үзэх
          </button>
        </div>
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
    </div>
  );
};

export default ProductsBody;
