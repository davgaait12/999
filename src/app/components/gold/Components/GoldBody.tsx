"use client";
import React, { useState } from "react";

const GoldBody = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const steps = [
    {
      icon: "📱",
      title: "Бүртгэл үүсгэх",
      description: "Хэрэглэгчийн эрх үүсгэж, танилцуулга үзээрэй",
      detail: "Утасны дугаараар хурдан бүртгүүлээд эхлээрэй",
    },
    {
      icon: "🏆",
      title: "Алт худалдан авах",
      description: "Өнөөдрийн ханшаар алт худалдан авах",
      detail: "Олон төрлийн төлбөрийн аргаар алт худалдан авах боломжтой",
    },
    {
      icon: "📊",
      title: "Хуримтлал үзэх",
      description: "Таны алтны хуримтлалыг хянах",
      detail: "Өөрийн хуримтлал, ашиг алдагдлыг хянаж байх",
    },
    {
      icon: "💳",
      title: "Төлбөр гүйцэтгэх",
      description: "Хялбар, аюулгүй төлбөрийн систем",
      detail: "Банкны карт, мобайл банкаар төлбөр төлөх боломжтой",
    },
    {
      icon: "💰",
      title: "Алт борлуулах",
      description: "Хуримтлалаа бэлэн мөнгөнд хөрвүүлэх",
      detail: "Хүссэн үедээ алтаа зарж орлого олох боломжтой",
    },
  ];

  const benefits = [
    {
      icon: "🛡️",
      title: "Инфляцын эсрэг",
      description:
        "Алт нь үнэ цэнээ хадгалж инфляцид өртдөггүй. Цаасан мөнгөний үнэ унахад инфляц өсөх бөгөөд энэ үед алтны үнэ өсдөг",
    },
    {
      icon: "🏰",
      title: "Safe-Haven хөрөнгө",
      description:
        "Алт нь эдийн засгийн болон улс төрийн тодорхойгүй байдлын үед аюулгүй, найдвартай хөрөнгө болдог",
    },
    {
      icon: "🔄",
      title: "Хөрвөх чадвар",
      description:
        "Алт бол өндөр хөрвөх чадвартай хөрөнгө бөгөөд шаардлагатай бол үүнийг бэлэн мөнгөнөөс гадна бусад худалдан авалтад ашиглах боломжтой.",
    },
    {
      icon: "📈",
      title: "Урт хугацааны өсөлтийн боломж",
      description:
        "Түүхээс харахад алт урт хугацаанд үнэ цэнээ хадгалсаар ирсэн. Эдийн засгийн шинжээчдийн үзэж буйгаар цаашид ч урт хугацаандаа үнэ нь тогтвортой өсөлтийг үзүүлнэ гэж үзэж байна.",
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % steps.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + steps.length) % steps.length);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/10 via-amber-400/10 to-orange-400/10"></div>
        <div className="relative max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-yellow-600 via-amber-600 to-orange-600 bg-clip-text text-transparent">
                    Үнэ цэн нь үргэлж
                  </span>
                  <br />
                  <span className="bg-gradient-to-r from-amber-600 via-yellow-600 to-orange-600 bg-clip-text text-transparent">
                    өсөх найдвартай
                  </span>
                  <br />
                  <span className="text-gray-800">хуримтлал</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                  Батлагат эх үүсвэрээс алтны худалдан авалтыг тогтмол хийж
                  алтны биет болон биет бус хуримтлал үүсгэх боломжийг танд
                  олгож байна.
                </p>
              </div>

              {/* App Download Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex items-center justify-center px-6 py-3 bg-black text-white rounded-xl hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 shadow-lg">
                  <div className="flex items-center space-x-3">
                    <svg
                      className="w-8 h-8"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                    </svg>
                    <div className="text-left">
                      <div className="text-xs">Download on</div>
                      <div className="text-sm font-semibold">App Store</div>
                    </div>
                  </div>
                </button>

                <button className="flex items-center justify-center px-6 py-3 bg-black text-white rounded-xl hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 shadow-lg">
                  <div className="flex items-center space-x-3">
                    <svg
                      className="w-8 h-8"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                    </svg>
                    <div className="text-left">
                      <div className="text-xs">Get it on</div>
                      <div className="text-sm font-semibold">Google Play</div>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* Right Content - App Screenshot */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-yellow-400 via-amber-400 to-orange-400 rounded-3xl blur opacity-30 animate-pulse"></div>
                <div className="relative bg-white rounded-3xl p-8 shadow-2xl border border-amber-200">
                  <div className="w-64 h-96 bg-gradient-to-br from-yellow-100 to-amber-100 rounded-2xl flex items-center justify-center">
                    <div className="text-center space-y-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-amber-500 rounded-full mx-auto flex items-center justify-center">
                        <span className="text-2xl">🏆</span>
                      </div>
                      <div className="space-y-2">
                        <div className="text-lg font-bold text-gray-800">
                          999.mn
                        </div>
                        <div className="text-sm text-gray-600">
                          Алтан хуримтлал
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              <span className="bg-gradient-to-r from-yellow-600 to-amber-600 bg-clip-text text-transparent">
                Хэрхэн ажилладаг вэ?
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Манай платформ дээр алт худалдан авах, хуримтлал үүсгэх үйл явц
              маш энгийн.
            </p>
          </div>

          {/* Steps Carousel */}
          <div className="relative">
            <div className="bg-gradient-to-r from-yellow-50 to-amber-50 rounded-3xl p-8 md:p-12 border border-amber-200 shadow-xl">
              <div className="flex flex-col lg:flex-row items-center gap-12">
                {/* Step Content */}
                <div className="flex-1 space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-amber-500 rounded-full flex items-center justify-center text-3xl">
                      {steps[currentSlide].icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">
                        {steps[currentSlide].title}
                      </h3>
                      <p className="text-gray-600">
                        {steps[currentSlide].description}
                      </p>
                    </div>
                  </div>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    {steps[currentSlide].detail}
                  </p>

                  {/* Navigation */}
                  <div className="flex items-center justify-between pt-6">
                    <button
                      onClick={prevSlide}
                      className="flex items-center space-x-2 px-6 py-3 bg-white border border-amber-300 text-amber-700 rounded-lg hover:bg-amber-50 transition-all duration-300"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 19l-7-7 7-7"
                        />
                      </svg>
                      <span>Previous slide</span>
                    </button>

                    {/* Step Indicators */}
                    <div className="flex space-x-2">
                      {steps.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentSlide(index)}
                          className={`w-3 h-3 rounded-full transition-all duration-300 ${
                            index === currentSlide
                              ? "bg-amber-500"
                              : "bg-amber-200"
                          }`}
                        />
                      ))}
                    </div>

                    <button
                      onClick={nextSlide}
                      className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-yellow-500 to-amber-500 text-white rounded-lg hover:from-yellow-600 hover:to-amber-600 transition-all duration-300"
                    >
                      <span>Next slide</span>
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Visual Element */}
                <div className="flex-1 flex justify-center">
                  <div className="relative">
                    <div className="w-80 h-80 bg-gradient-to-br from-yellow-100 via-amber-100 to-orange-100 rounded-full flex items-center justify-center shadow-2xl border-4 border-white">
                      <div className="text-center space-y-4">
                        <div className="text-6xl">
                          {steps[currentSlide].icon}
                        </div>
                        <div className="text-xl font-bold text-gray-800">
                          {steps[currentSlide].title}
                        </div>
                      </div>
                    </div>
                    <div className="absolute -inset-4 bg-gradient-to-r from-yellow-400 to-amber-400 rounded-full blur opacity-20 animate-pulse"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-amber-50 to-yellow-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              <span className="bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent">
                Алтны давуу тал
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Алт хуримтлал хийх нь яагаад ухаалаг сонголт болохыг мэдээрэй
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg border border-amber-200 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-yellow-100 to-amber-100 rounded-full flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300">
                    {benefit.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default GoldBody;
