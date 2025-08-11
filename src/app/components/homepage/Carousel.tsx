"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const Carousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const slides = [
    {
      id: 1,
      title: "Луут хуур",
      subtitle: "дуудлага худалдаа",
      description: "Гар урлалаар хийгдсэн онцгой Луут хуур",
      image: "/img/1.webp",
      background: "from-amber-900 via-yellow-800 to-orange-900",
    },
    {
      id: 2,
      title: "Diamond бөгж",
      subtitle: "дуудлага худалдаа",
      description: "Дэлхийн стандартын Diamond бөгж",
      image: "/img/2.webp", // Using the same image for now
      background: "from-slate-900 via-gray-800 to-stone-900",
    },
    {
      id: 3,
      title: "19-р зууны эхэн үеийн 18К алтан бөгж",
      subtitle: "дуудлага худалдаа",
      description: "",
      image: "/img/3.webp", // Using the same image for now
      background: "from-emerald-900 via-green-800 to-teal-900",
    },
  ];

  useEffect(() => {
    if (!isAutoPlay) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlay, slides.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlay(false);
    setTimeout(() => setIsAutoPlay(true), 10000);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsAutoPlay(false);
    setTimeout(() => setIsAutoPlay(true), 10000);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIsAutoPlay(false);
    setTimeout(() => setIsAutoPlay(true), 10000);
  };

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Background Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
            index === currentSlide
              ? "opacity-100 scale-100"
              : "opacity-0 scale-105"
          }`}
        >
          <div
            className={`absolute inset-0 bg-gradient-to-br ${slide.background}`}
          />
          <div className="absolute inset-0 bg-black/40" />
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><defs><pattern id="jewel-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="50" cy="50" r="2" fill="rgba(251,191,36,0.1)"/></pattern></defs><rect width="100%" height="100%" fill="url(%23jewel-pattern)"/></svg>')`,
            }}
          />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="text-white space-y-8">
              <div className="space-y-4">
                <div className="overflow-hidden">
                  <h3
                    className={`text-lg md:text-xl font-medium text-amber-300 transform transition-all duration-1000 delay-300 ${
                      currentSlide ===
                      slides.findIndex((s) => s.id === slides[currentSlide].id)
                        ? "translate-y-0 opacity-100"
                        : "translate-y-full opacity-0"
                    }`}
                  >
                    {slides[currentSlide].subtitle}
                  </h3>
                </div>

                <div className="overflow-hidden">
                  <h1
                    className={`text-4xl md:text-6xl lg:text-7xl font-bold leading-tight transform transition-all duration-1000 delay-500 ${
                      currentSlide ===
                      slides.findIndex((s) => s.id === slides[currentSlide].id)
                        ? "translate-y-0 opacity-100"
                        : "translate-y-full opacity-0"
                    }`}
                  >
                    <span className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 bg-clip-text text-transparent">
                      {slides[currentSlide].title}
                    </span>
                  </h1>
                </div>

                <div className="overflow-hidden">
                  <p
                    className={`text-xl md:text-2xl text-gray-200 max-w-lg transform transition-all duration-1000 delay-700 ${
                      currentSlide ===
                      slides.findIndex((s) => s.id === slides[currentSlide].id)
                        ? "translate-y-0 opacity-100"
                        : "translate-y-full opacity-0"
                    }`}
                  >
                    {slides[currentSlide].description}
                  </p>
                </div>
              </div>

              <div
                className={`flex flex-wrap gap-4 transform transition-all duration-1000 delay-1000 ${
                  currentSlide ===
                  slides.findIndex((s) => s.id === slides[currentSlide].id)
                    ? "translate-y-0 opacity-100"
                    : "translate-y-full opacity-0"
                }`}
              >
                <Link href="/auction">
                  <button className="px-8 py-4 bg-gradient-to-r from-amber-600 to-yellow-600 text-white font-semibold rounded-lg hover:from-amber-500 hover:to-yellow-500 transition-all duration-300 transform hover:scale-105 shadow-xl">
                    Дэлгэрэнгүй үзэх
                  </button>
                </Link>
              </div>
            </div>

            {/* Image/Visual Element */}
            <div className="relative mt-8 lg:mt-0">
              <div className="relative w-full h-64 md:h-80 lg:h-96 rounded-2xl overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-yellow-600/20 backdrop-blur-sm" />

                {/* Actual Image */}
                <Image
                  src={slides[currentSlide].image}
                  alt={slides[currentSlide].title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  priority
                />

                <div className="absolute inset-4 border-2 border-amber-400/30 rounded-xl" />
                <div className="absolute inset-8 border border-amber-300/20 rounded-lg" />

                {/* Floating Elements */}
                <div className="absolute top-4 right-4 w-3 h-3 bg-amber-400 rounded-full animate-pulse" />
                <div className="absolute bottom-4 left-4 w-2 h-2 bg-yellow-300 rounded-full animate-ping" />
                <div className="absolute top-1/2 left-4 w-1 h-1 bg-amber-300 rounded-full animate-pulse delay-1000" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 group"
      >
        <svg
          className="w-6 h-6 transform group-hover:-translate-x-1 transition-transform duration-300"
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
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 group"
      >
        <svg
          className="w-6 h-6 transform group-hover:translate-x-1 transition-transform duration-300"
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

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "bg-amber-400 w-8"
                : "bg-white/30 hover:bg-white/50"
            }`}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-white/10">
        <div
          className="h-full bg-gradient-to-r from-amber-400 to-yellow-400 transition-all duration-300"
          style={{
            width: `${((currentSlide + 1) / slides.length) * 100}%`,
          }}
        />
      </div>
    </section>
  );
};

export default Carousel;
