import { useParams } from "react-router-dom"
import { ShoppingCart, ShieldCheck, Truck } from "lucide-react"

import MainLayout from "../../layouts/MainLayout"
import { useProduct } from "../../hooks/useProduct"

function ProductPage() {
  const { id } = useParams()

  const { product, loading } = useProduct(id)

  if (loading) {
    return (
      <MainLayout>
        <div className="px-4 md:px-8 py-24">
          <div className="max-w-7xl mx-auto">
            <p className="text-lg text-gray-600">
              Завантаження товару...
            </p>
          </div>
        </div>
      </MainLayout>
    )
  }

  if (!product) {
    return (
      <MainLayout>
        <div className="px-4 md:px-8 py-24">
          <div className="max-w-7xl mx-auto">
            <p className="text-lg text-gray-600">
              Товар не знайдено.
            </p>
          </div>
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <section className="px-4 md:px-8 py-10 md:py-16">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <div className="bg-[#edf4ea] rounded-[32px] overflow-hidden">
              {product.image_url ? (
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="w-full aspect-square object-cover"
                />
              ) : (
                <div className="aspect-square flex items-center justify-center">
                  <p className="text-3xl text-[#1f3b2d] font-semibold">
                    {product.name}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div>
            <p className="text-[#5a8f3d] font-medium">
              {product.category?.name}
            </p>

            <h1 className="text-4xl md:text-6xl font-bold text-[#1f3b2d] mt-3">
              {product.name}
            </h1>

            <div className="flex items-center gap-4 mt-8">
              <p className="text-4xl font-bold text-[#1f3b2d]">
                {product.price} грн
              </p>

              {product.old_price && (
                <p className="text-2xl text-gray-400 line-through">
                  {product.old_price} грн
                </p>
              )}
            </div>

            <div className="mt-8">
              {product.in_stock ? (
                <span className="bg-[#e8f3e3] text-[#3c6d28] px-5 py-3 rounded-full font-medium">
                  В наявності
                </span>
              ) : (
                <span className="bg-red-100 text-red-700 px-5 py-3 rounded-full font-medium">
                  Немає в наявності
                </span>
              )}
            </div>

            <p className="text-lg text-gray-600 leading-9 mt-10">
              {product.description}
            </p>

            <div className="grid sm:grid-cols-3 gap-4 mt-12">
              <div className="bg-[#f5f7f5] rounded-2xl p-5">
                <ShieldCheck className="text-[#5a8f3d]" />

                <p className="mt-4 text-sm text-gray-600">
                  Біоорганічний склад
                </p>
              </div>

              <div className="bg-[#f5f7f5] rounded-2xl p-5">
                <Truck className="text-[#5a8f3d]" />

                <p className="mt-4 text-sm text-gray-600">
                  Доставка по Україні
                </p>
              </div>

              <div className="bg-[#f5f7f5] rounded-2xl p-5">
                <ShoppingCart className="text-[#5a8f3d]" />

                <p className="mt-4 text-sm text-gray-600">
                  Онлайн замовлення
                </p>
              </div>
            </div>

            <button
              className="w-full md:w-auto bg-[#5a8f3d] hover:bg-[#4d7a34] text-white px-10 py-5 rounded-2xl text-lg font-medium mt-12 transition"
            >
              Додати у кошик
            </button>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}

export default ProductPage