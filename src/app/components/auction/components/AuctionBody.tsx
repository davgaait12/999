"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";

interface Auction {
  id: number;
  name: string;
  description: string;
  startingPrice: number;
  currentBid: number;
  minBidIncrement: number;
  image: string;
  endTime: Date;
  bidsCount: number;
  status: string;
}

interface ContactInfo {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const AuctionBody = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedAuction, setSelectedAuction] = useState<Auction | null>(null);
  const [bidAmount, setBidAmount] = useState("");
  const [contactInfo, setContactInfo] = useState<ContactInfo>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  // Дуудлага худалдааны бүтээгдэхүүн
  const auctions = React.useMemo(
    () => [
      {
        id: 1,
        name: "Алтан хүүрэг",
        description:
          "Монголын уламжлалт урлагийн дагуу хийгдсэн онцгой алтан хүүрэг. 18K алтнаас хийгдсэн.",
        startingPrice: 800000,
        currentBid: 1100000,
        minBidIncrement: 50000,
        image: "/img/1.webp",
        endTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 хоног
        bidsCount: 15,
        status: "active",
      },
      {
        id: 2,
        name: "Мөнгөн бугуйвч",
        description:
          "925 мөнгөнөөс хийгдсэн тансаг бугуйвч. Дэлхийн стандартын чанартай.",
        startingPrice: 400000,
        currentBid: 650000,
        minBidIncrement: 25000,
        image: "/img/1.webp",
        endTime: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), // 1 хоног
        bidsCount: 8,
        status: "active",
      },
      {
        id: 3,
        name: "Эрдэнийн чулуу",
        description:
          "Ховор эрдэнийн чулуунаас хийгдсэн зүүлт. Байгалийн гайхамшиг.",
        startingPrice: 600000,
        currentBid: 890000,
        minBidIncrement: 30000,
        image: "/img/1.webp",
        endTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 хоног
        bidsCount: 22,
        status: "active",
      },
    ],
    []
  );

  // Цаг тооцох функц
  const getTimeRemaining = (endTime: Date): TimeRemaining => {
    const now = new Date().getTime();
    const timeLeft = endTime.getTime() - now;

    if (timeLeft <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

    return { days, hours, minutes, seconds };
  };

  const [timeLeft, setTimeLeft] = useState<Record<number, TimeRemaining>>({});

  useEffect(() => {
    const timer = setInterval(() => {
      const newTimeLeft: Record<number, TimeRemaining> = {};
      auctions.forEach((auction) => {
        newTimeLeft[auction.id] = getTimeRemaining(auction.endTime);
      });
      setTimeLeft(newTimeLeft);
    }, 1000);

    return () => clearInterval(timer);
  }, [auctions]);

  const handleBidClick = (auction: Auction) => {
    setSelectedAuction(auction);
    setBidAmount((auction.currentBid + auction.minBidIncrement).toString());
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedAuction) return;

    const subject = `Дуудлага худалдааны саналт - ${selectedAuction.name} (#${selectedAuction.id})`;
    const body = `
Сайн байна уу,

Та дуудлага худалдааны бүтээгдэхүүн #${selectedAuction.id} - ${
      selectedAuction.name
    }-д саналт өгөхийг хүсч байна.

Дуудлага худалдааны мэдээлэл:
- Бүтээгдэхүүний нэр: ${selectedAuction.name}
- Одоогийн үнэ: ${selectedAuction.currentBid.toLocaleString()}₮
- Таны саналт: ${parseInt(bidAmount).toLocaleString()}₮

Саналт өгсөн хүний мэдээлэл:
- Нэр: ${contactInfo.name}
- И-мэйл: ${contactInfo.email}
- Утас: ${contactInfo.phone}
- Нэмэлт мэдээлэл: ${contactInfo.message}

Баяртай,
999.mn дуудлага худалдаа
    `;

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=auction@999.mn&su=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.open(gmailUrl, "_blank");

    setShowModal(false);
    setBidAmount("");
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

  const formatPrice = (price: number) => {
    return price.toLocaleString() + "₮";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            <span className="bg-gradient-to-r from-red-600 via-orange-500 to-yellow-600 bg-clip-text text-transparent">
              🔥 Дуудлага худалдаа
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Онцгой үнэт эдлэлийн дуудлага худалдаа. Хамгийн сайн үнээр авах
            боломж!
          </p>
        </div>

        {/* Live Auctions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {auctions.map((auction) => {
            const timeRemaining = timeLeft[auction.id] || {
              days: 0,
              hours: 0,
              minutes: 0,
              seconds: 0,
            };

            return (
              <div
                key={auction.id}
                className="bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-red-200 hover:border-red-400 transition-all duration-500 group relative"
              >
                {/* Live Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1 bg-red-500 text-white rounded-full text-sm font-bold animate-pulse">
                    🔴 ШУУД
                  </span>
                </div>

                {/* Auction ID */}
                <div className="absolute top-4 right-4 z-10">
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-bold border border-blue-300">
                    #{auction.id}
                  </span>
                </div>

                {/* Product Image */}
                <div className="relative h-80 overflow-hidden">
                  <Image
                    src={auction.image}
                    alt={auction.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>

                {/* Auction Details */}
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {auction.name}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2">
                      {auction.description}
                    </p>
                  </div>

                  {/* Current Bid */}
                  <div className="bg-gradient-to-r from-red-50 to-orange-50 p-4 rounded-lg border border-red-200">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600">
                        Одоогийн үнэ:
                      </span>
                      <span className="text-sm text-gray-600">
                        {auction.bidsCount} саналт
                      </span>
                    </div>
                    <div className="text-2xl font-bold text-red-600">
                      {formatPrice(auction.currentBid)}
                    </div>
                    <div className="text-sm text-gray-500 mt-1">
                      Хамгийн бага нэмэлт:{" "}
                      {formatPrice(auction.minBidIncrement)}
                    </div>
                  </div>

                  {/* Countdown Timer */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600 mb-2">
                      Дуусах хугацаа:
                    </div>
                    <div className="grid grid-cols-4 gap-2 text-center">
                      <div>
                        <div className="text-lg font-bold text-red-600">
                          {timeRemaining.days}
                        </div>
                        <div className="text-xs text-gray-500">өдөр</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-red-600">
                          {timeRemaining.hours}
                        </div>
                        <div className="text-xs text-gray-500">цаг</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-red-600">
                          {timeRemaining.minutes}
                        </div>
                        <div className="text-xs text-gray-500">мин</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-red-600">
                          {timeRemaining.seconds}
                        </div>
                        <div className="text-xs text-gray-500">сек</div>
                      </div>
                    </div>
                  </div>

                  {/* Bid Button */}
                  <button
                    onClick={() => handleBidClick(auction)}
                    className="w-full py-3 px-6 bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold rounded-lg hover:from-red-500 hover:to-orange-500 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                  >
                    💰 Саналт өгөх
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* How it Works */}
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-orange-200 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Дуудлага худалдаа хэрхэн ажилладаг?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">👁️</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">1. Үзэх</h3>
              <p className="text-gray-600">
                Дуудлага худалдаанд гарсан бүтээгдэхүүнийг сонгоно
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💰</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">2. Саналт өгөх</h3>
              <p className="text-gray-600">Одоогийн үнээс дээш саналт өгнө</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏆</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">3. Ялах</h3>
              <p className="text-gray-600">
                Хугацаа дуусахад хамгийн өндөр саналт ялна
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bid Modal */}
      {showModal && selectedAuction && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900">
                💰 Саналт өгөх
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ×
              </button>
            </div>

            {/* Auction Info */}
            <div className="mb-6 p-4 bg-red-50 rounded-lg border border-red-200">
              <div className="flex items-center space-x-3 mb-2">
                <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm font-bold">
                  #{selectedAuction.id}
                </span>
                <h4 className="font-semibold text-lg">
                  {selectedAuction.name}
                </h4>
              </div>
              <p className="text-gray-600 text-sm mb-3">
                {selectedAuction.description}
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">Одоогийн үнэ:</span>
                  <div className="font-bold text-red-600">
                    {formatPrice(selectedAuction.currentBid)}
                  </div>
                </div>
                <div>
                  <span className="text-gray-500">Хамгийн бага нэмэлт:</span>
                  <div className="font-bold text-orange-600">
                    {formatPrice(selectedAuction.minBidIncrement)}
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Таны саналт *
                </label>
                <input
                  type="number"
                  value={bidAmount}
                  onChange={(e) => setBidAmount(e.target.value)}
                  min={
                    selectedAuction.currentBid + selectedAuction.minBidIncrement
                  }
                  step={selectedAuction.minBidIncrement}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  placeholder={`${
                    selectedAuction.currentBid + selectedAuction.minBidIncrement
                  }`}
                />
                <p className="text-xs text-gray-500 mt-1">
                  Хамгийн багадаа{" "}
                  {formatPrice(
                    selectedAuction.currentBid + selectedAuction.minBidIncrement
                  )}{" "}
                  байх ёстой
                </p>
              </div>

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
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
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
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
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
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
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
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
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
                  className="flex-1 py-3 px-4 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-lg hover:from-red-500 hover:to-orange-500 transition-all duration-300 font-semibold"
                >
                  🔥 Саналт илгээх
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AuctionBody;
