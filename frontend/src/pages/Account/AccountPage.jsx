import { Link } from "react-router-dom"
import { Package, User, MapPin, ShoppingCart } from "lucide-react"

import MainLayout from "../../layouts/MainLayout"

function AccountPage() {
  return (
    <MainLayout>
      <section className="px-4 md:px-8 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          <p className="text-[#5a8f3d] font-semibold mb-3">
            Кабінет покупця
          </p>

          <h1 className="text-4xl md:text-6xl font-bold text-[#1f3b2d]">
            Особистий кабінет
          </h1>

          <p className="text-xl text-gray-600 mt-6 max-w-3xl">
            Тут покупець зможе переглядати свої замовлення,
            контактні дані та статус доставки.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="bg-white rounded-[32px] p-8 border border-[#e3eadf]">
              <User className="text-[#5a8f3d]" size={34} />

              <h2 className="text-2xl font-bold text-[#1f3b2d] mt-6">
                Дані покупця
              </h2>

              <p className="text-gray-600 mt-3">
                Імʼя, телефон, email та основні контакти.
              </p>
            </div>

            <div className="bg-white rounded-[32px] p-8 border border-[#e3eadf]">
              <Package className="text-[#5a8f3d]" size={34} />

              <h2 className="text-2xl font-bold text-[#1f3b2d] mt-6">
                Замовлення
              </h2>

              <p className="text-gray-600 mt-3">
                Історія покупок та поточний статус.
              </p>
            </div>

            <div className="bg-white rounded-[32px] p-8 border border-[#e3eadf]">
              <MapPin className="text-[#5a8f3d]" size={34} />

              <h2 className="text-2xl font-bold text-[#1f3b2d] mt-6">
                Доставка
              </h2>

              <p className="text-gray-600 mt-3">
                Місто, відділення або адреса доставки.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-[32px] p-8 md:p-10 border border-[#e3eadf] mt-10">
            <h2 className="text-3xl font-bold text-[#1f3b2d]">
              Поки немає активних замовлень
            </h2>

            <p className="text-gray-600 mt-4">
              Після оформлення покупки тут зʼявиться статус замовлення.
            </p>

            <Link
              to="/catalog"
              className="inline-flex items-center gap-3 mt-8 bg-[#5a8f3d] text-white px-8 py-4 rounded-2xl"
            >
              <ShoppingCart size={22} />
              Перейти до каталогу
            </Link>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}

export default AccountPage