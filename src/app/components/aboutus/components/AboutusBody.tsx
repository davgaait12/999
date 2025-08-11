"use client";
import React from "react";

const AboutusBody = () => {
  const milestones = [
    {
      year: "1995",
      title: "Үүсэн байгуулагдсан",
      description:
        "Монголын анхны үнэт эдлэлийн мэргэжлийн дэлгүүр байгуулагдав",
    },
    {
      year: "2005",
      title: "Олон улсын стандарт",
      description: "Дэлхийн стандартын үнэт металлын гэрчилгээ авсан",
    },
    {
      year: "2015",
      title: "Гар урлалын хөгжүүлэлт",
      description:
        "Монголын уламжлалт урлагийн сэргээн мандуулах төсөл эхлүүлсэн",
    },
    {
      year: "2025",
      title: "Дижитал хувьсгал",
      description: "Онлайн худалдаа болон дижитал үйлчилгээг нэвтрүүлсэн",
    },
  ];

  const values = [
    {
      icon: "💎",
      title: "Чанар",
      description:
        "Дэлхийн стандартын материал ашиглан, гар урлалаар хийгдсэн өндөр чанарын бүтээгдэхүүн",
    },
    {
      icon: "🏛️",
      title: "Уламжлал",
      description:
        "Монголын түүхэн соёлын өв, уламжлалт урлагийг өнөөгийн стилийн хослуулсан",
    },
    {
      icon: "🤝",
      title: "Итгэлцэл",
      description:
        "30 жилийн туршид үйлчлүүлэгчидтэй бүтээсэн итгэлцэл, найдвартай хамтын ажиллагаа",
    },
    {
      icon: "🌟",
      title: "Шинэлэг байдал",
      description:
        "Уламжлалт болон орчин үеийн технологийг хослуулсан шинэлэг дизайн, үйлчилгээ",
    },
  ];

  const teamMembers = [
    {
      name: "Болдбаатар",
      role: "Үүсгэн байгуулагч, Гүйцэтгэх захирал",
      experience: "30+ жилийн туршлага",
      specialty: "Үнэт эдлэлийн дизайн, уламжлалт урлаг",
    },
    {
      name: "Оюунцэцэг",
      role: "Урлагийн захирал",
      experience: "20+ жилийн туршлага",
      specialty: "Гар урлал, монгол хээ угалз",
    },
    {
      name: "Гантүлга",
      role: "Техникийн мэргэжилтэн",
      experience: "15+ жилийн туршлага",
      specialty: "Үнэт металлын боловсруулалт",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-yellow-50">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="space-y-8">
              <div>
                <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-amber-700 via-yellow-600 to-amber-800 bg-clip-text text-transparent mb-6">
                  Бидний тухай
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  &ldquo;Их хаадын чулуу&rdquo; нь 1995 оноос эхлэн Монголын
                  үнэт эдлэлийн салбарт тэргүүлэн ажиллаж байгаа улсын хэмжээний
                  брэнд юм. Бид уламжлалт монгол урлагийг орчин үеийн тансаг
                  стилийн хослуулж, дэлхийн стандартын чанартай бүтээгдэхүүн
                  үйлдвэрлэдэг.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">🏆</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">
                      30 жилийн туршлага
                    </h3>
                    <p className="text-gray-600">
                      Монголын үнэт эдлэлийн салбарт гурван арван жил тэргүүлэн
                      ажиллаж байна
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">🎨</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">
                      Гар урлалын мэргэжилтэн
                    </h3>
                    <p className="text-gray-600">
                      Монголын уламжлалт хээ угалзыг гар урлалаар хийдэг
                      мэргэжлийн багтай
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">🌍</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">
                      Олон улсын чанар
                    </h3>
                    <p className="text-gray-600">
                      Дэлхийн стандартын үнэт металл, эрдэнийн чулуу ашигладаг
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Image/Visual */}
            <div className="relative">
              <div className="relative w-full h-96 bg-gradient-to-br from-amber-200 to-yellow-300 rounded-2xl overflow-hidden">
                <div className="absolute inset-0 bg-black/10" />
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage: `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400"><defs><radialGradient id="aboutGrad" cx="50%" cy="50%" r="50%"><stop offset="0%" style="stop-color:rgba(251,191,36,0.4)"/><stop offset="100%" style="stop-color:rgba(245,158,11,0.1)"/></radialGradient></defs><rect width="100%" height="100%" fill="url(%23aboutGrad)"/><g transform="translate(300,200)"><circle r="60" fill="none" stroke="rgba(251,191,36,0.6)" stroke-width="3"/><circle r="30" fill="rgba(251,191,36,0.3)"/><text x="0" y="10" text-anchor="middle" fill="rgba(251,191,36,0.8)" font-size="24" font-weight="bold">💎</text></g></svg>')`,
                  }}
                />

                {/* Floating Elements */}
                <div className="absolute top-8 left-8 w-4 h-4 bg-yellow-400 rounded-full animate-pulse" />
                <div className="absolute top-12 right-12 w-3 h-3 bg-amber-500 rounded-full animate-ping" />
                <div className="absolute bottom-8 left-12 w-2 h-2 bg-yellow-300 rounded-full animate-pulse delay-1000" />
                <div className="absolute bottom-12 right-8 w-5 h-5 bg-amber-400 rounded-full animate-bounce" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-800">Зорилго</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Монголын түүхэн соёлын өвийг хадгалж, уламжлалт урлагийг орчин
                үеийн технологи, дизайнтай хослуулан дэлхийн стандартын үнэт
                эдлэл бүтээх. Үйлчлүүлэгчдэдээ дэлхийн хаана ч бахархаж зүүж
                болохуйц чанартай, гоо сайхныг илэрхийлсэн бүтээгдэхүүнийг санал
                болгох.
              </p>
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-800">Алсын хараа</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                2030 он гэхэд Монголын үнэт эдлэлийн салбарыг дэлхийн хэмжээнд
                танигдуулж, монгол урлагийн онцлог шинжийг бүхий л дэлхийд
                хүргэх. Уламжлалт урлагаа хадгалахын зэрэгцээ шинэ үеийн
                урлагчдыг дэмжиж, урлагийн шинэ сургуулийг бүтээх.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-amber-700 via-yellow-600 to-amber-800 bg-clip-text text-transparent mb-4">
              Үнэт зүйлс
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Бидний ажил, үйлчилгээний үндэс суурийг бүрдүүлдэг үнэт зүйлс
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="group text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-amber-700 transition-colors duration-300">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gradient-to-r from-amber-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-amber-700 via-yellow-600 to-amber-800 bg-clip-text text-transparent mb-4">
              Түүхэн замнал
            </h2>
            <p className="text-xl text-gray-600">
              30 жилийн туршид бидний туулсан замнал
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-amber-400 to-yellow-500 rounded-full"></div>

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`flex items-center ${
                    index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                  }`}
                >
                  <div
                    className={`w-1/2 ${
                      index % 2 === 0 ? "pr-8 text-right" : "pl-8"
                    }`}
                  >
                    <div className="bg-white p-6 rounded-xl shadow-lg">
                      <div className="text-2xl font-bold text-amber-600 mb-2">
                        {milestone.year}
                      </div>
                      <h3 className="text-xl font-semibold text-gray-800 mb-2">
                        {milestone.title}
                      </h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>

                  <div className="w-4 h-4 bg-amber-400 border-4 border-white rounded-full shadow-lg z-10"></div>

                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-amber-700 via-yellow-600 to-amber-800 bg-clip-text text-transparent mb-4">
              Манай баг
            </h2>
            <p className="text-xl text-gray-600">
              Туршлагатай мэргэжилтнүүдийн баг
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="group text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500"
              >
                <div className="w-24 h-24 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full mx-auto mb-6 flex items-center justify-center text-3xl text-white font-bold">
                  {member.name.charAt(0)}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {member.name}
                </h3>
                <p className="text-amber-600 font-semibold mb-2">
                  {member.role}
                </p>
                <p className="text-sm text-gray-500 mb-4">
                  {member.experience}
                </p>
                <p className="text-gray-600">{member.specialty}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
    </div>
  );
};

export default AboutusBody;
