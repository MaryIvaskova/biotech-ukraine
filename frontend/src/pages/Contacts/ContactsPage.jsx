import { Phone, Mail, MapPin } from "lucide-react"

import MainLayout from "../../layouts/MainLayout"

function ContactsPage() {
  return (
    <MainLayout>
      <section className="px-4 md:px-8 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <p className="text-[#5a8f3d] font-semibold mb-3">
              Контакти
            </p>

            <h1 className="text-4xl md:text-6xl font-bold text-[#1f3b2d]">
              Консультації та підтримка
            </h1>

            <p className="text-xl text-gray-600 leading-9 mt-8">
              Допоможемо підібрати препарат,
              схему внесення та проконсультуємо
              щодо використання продукції.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mt-16">
            <div className="bg-white rounded-[32px] p-8 md:p-10 border border-[#e3eadf]">
              <h2 className="text-3xl font-bold text-[#1f3b2d] mb-10">
                Залишити заявку
              </h2>

              <form className="space-y-6">
                <div>
                  <label className="block text-sm text-gray-600 mb-2">
                    Імʼя
                  </label>

                  <input
                    type="text"
                    placeholder="Ваше імʼя"
                    className="w-full border border-[#dce5d8] bg-[#f8faf8] rounded-2xl px-5 py-4 outline-none focus:border-[#5a8f3d]"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-600 mb-2">
                    Телефон
                  </label>

                  <input
                    type="text"
                    placeholder="+380"
                    className="w-full border border-[#dce5d8] bg-[#f8faf8] rounded-2xl px-5 py-4 outline-none focus:border-[#5a8f3d]"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-600 mb-2">
                    Повідомлення
                  </label>

                  <textarea
                    rows="5"
                    placeholder="Ваше питання"
                    className="w-full border border-[#dce5d8] bg-[#f8faf8] rounded-2xl px-5 py-4 outline-none focus:border-[#5a8f3d]"
                  />
                </div>

                <button
                  className="w-full bg-[#5a8f3d] hover:bg-[#4d7a34] text-white py-5 rounded-2xl text-lg font-medium transition"
                >
                  Надіслати заявку
                </button>
              </form>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-[32px] p-8 border border-[#e3eadf]">
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-[#e8f3e3] flex items-center justify-center">
                    <Phone className="text-[#5a8f3d]" />
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-[#1f3b2d]">
                      Телефон
                    </h3>

                    <p className="text-gray-600 mt-3">
                      +38 (000) 000 00 00
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-[32px] p-8 border border-[#e3eadf]">
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-[#e8f3e3] flex items-center justify-center">
                    <Mail className="text-[#5a8f3d]" />
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-[#1f3b2d]">
                      Email
                    </h3>

                    <p className="text-gray-600 mt-3">
                      info@biotech.ua
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-[32px] p-8 border border-[#e3eadf]">
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-[#e8f3e3] flex items-center justify-center">
                    <MapPin className="text-[#5a8f3d]" />
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-[#1f3b2d]">
                      Локація
                    </h3>

                    <p className="text-gray-600 mt-3">
                      Україна
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-[#1f3b2d] rounded-[32px] p-8 text-white">
                <h3 className="text-3xl font-bold">
                  Потрібна консультація?
                </h3>

                <p className="text-white/70 leading-8 mt-4">
                  Допоможемо підібрати продукцію
                  для твоїх культур та умов вирощування.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}

export default ContactsPage