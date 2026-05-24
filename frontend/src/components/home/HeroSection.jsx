import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#f5f7f5]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-14 md:py-20 lg:py-28">
        <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#e8f3e3] text-[#3c6d28] px-4 py-2 rounded-full text-sm font-medium mb-6 md:mb-8">
              Біоорганічні препарати нового покоління
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight text-[#1f3b2d]">
              Рішення для
              <span className="text-[#5a8f3d]">
                {" "}
                здорового{" "}
              </span>
              росту рослин
            </h1>

            <p className="text-lg md:text-xl text-gray-600 leading-8 md:leading-9 mt-6 md:mt-8 max-w-2xl">
              Комплексні біоорганічні препарати для фермерських
              господарств, агрономів та сучасного агробізнесу.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-8 md:mt-10">
              <Link
                to="/catalog"
                className="bg-[#5a8f3d] hover:bg-[#4d7a34] text-white px-8 py-4 md:py-5 rounded-2xl text-base md:text-lg font-medium flex items-center justify-center gap-3 transition"
              >
                Перейти в каталог

                <ArrowRight size={22} />
              </Link>

              <Link
                to="/contacts"
                className="border border-[#1f3b2d] text-[#1f3b2d] px-8 py-4 md:py-5 rounded-2xl text-base md:text-lg font-medium flex items-center justify-center"
              >
                Отримати консультацію
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10 lg:mt-16">
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <h3 className="text-3xl font-bold text-[#1f3b2d]">
                  100%
                </h3>

                <p className="text-gray-600 mt-2">
                  Біоорганічний склад
                </p>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <h3 className="text-3xl font-bold text-[#1f3b2d]">
                  500+
                </h3>

                <p className="text-gray-600 mt-2">
                  Господарств
                </p>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <h3 className="text-3xl font-bold text-[#1f3b2d]">
                  24/7
                </h3>

                <p className="text-gray-600 mt-2">
                  Консультації
                </p>
              </div>
            </div>
          </div>

          <div className="relative mt-4 md:mt-0">
            <div className="absolute inset-0 bg-[#d9ead3] rounded-[30px] md:rounded-[40px] rotate-3 md:rotate-6"></div>

            <div className="relative bg-white rounded-[30px] md:rounded-[40px] p-5 md:p-8 shadow-xl">
              <div className="aspect-square bg-[#edf4ea] rounded-[24px] md:rounded-[30px] flex items-center justify-center">
                <p className="text-2xl md:text-3xl text-[#1f3b2d] font-semibold">
                  HumatOne
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection