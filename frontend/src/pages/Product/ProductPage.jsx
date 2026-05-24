import { useParams, useNavigate } from "react-router-dom"
import { ShoppingCart, ShieldCheck, Truck, Leaf } from "lucide-react"

import MainLayout from "../../layouts/MainLayout"
import { useProduct } from "../../hooks/useProduct"
import { useProducts } from "../../hooks/useProducts"
import { addToCart } from "../../utils/cartStorage"

function ProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const { product, loading } = useProduct(id)
  const { products } = useProducts()

  if (loading) {
    return (
      <MainLayout>
        <section className="px-4 md:px-8 py-24">
          <div className="max-w-7xl mx-auto text-gray-600">
            Завантаження товару...
          </div>
        </section>
      </MainLayout>
    )
  }

  if (!product) {
    return (
      <MainLayout>
        <section className="px-4 md:px-8 py-24">
          <div className="max-w-7xl mx-auto text-gray-600">
            Товар не знайдено.
          </div>
        </section>
      </MainLayout>
    )
  }

  const baseName = product.name
    .replace(product.volume, "")
    .trim()

  const productVariants = products.filter((item) =>
    item.name.includes(baseName)
  )

  function handleVolumeChange(productId) {
    navigate(`/product/${productId}`)
  }

  function handleAddToCart() {
    addToCart(product)
    navigate("/cart")
  }

  return (
    <MainLayout>
      <section className="relative overflow-hidden px-4 md:px-8 py-12 md:py-20 bg-[#f5f7f5]">
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#d9ead3] rounded-full opacity-70" />
        <div className="absolute top-80 -left-28 w-64 h-64 bg-[#e8f3e3] rounded-full opacity-80" />

        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-[0.95fr_1.05fr] gap-10 lg:gap-16 items-start">
          <div className="relative">
            <div className="absolute inset-0 bg-[#d9ead3] rounded-[42px] rotate-3" />

            <div className="relative bg-white rounded-[42px] p-5 md:p-8 shadow-xl border border-[#e3eadf]">
              <div className="bg-[#edf4ea] rounded-[32px] overflow-hidden">
                {product.image_url || product.image ? (
                  <img
                    src={product.image_url || product.image}
                    alt={product.name}
                    className="w-full aspect-square object-cover"
                  />
                ) : (
                  <div className="aspect-square flex items-center justify-center">
                    <div className="text-center">
                      <Leaf
                        className="text-[#5a8f3d] mx-auto mb-5"
                        size={54}
                      />

                      <p className="text-3xl text-[#1f3b2d] font-bold">
                        {product.name}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-3 gap-3 mt-5">
                <div className="h-20 rounded-2xl bg-[#edf4ea]" />
                <div className="h-20 rounded-2xl bg-[#d9ead3]" />
                <div className="h-20 rounded-2xl bg-[#edf4ea]" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[42px] p-6 md:p-10 shadow-xl border border-[#e3eadf]">
            <div className="inline-flex bg-[#e8f3e3] text-[#3c6d28] px-5 py-2 rounded-full font-medium">
              {product.category?.name || "Біоорганічний препарат"}
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-[#1f3b2d] mt-6 leading-tight">
              {product.name}
            </h1>

            <p className="text-lg text-gray-600 leading-8 mt-6">
              {product.description}
            </p>

            {productVariants.length > 1 && (
              <div className="mt-10">
                <p className="text-sm text-gray-500 mb-4">
                  Оберіть фасування
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {productVariants.map((variant) => {
                    const isActive = variant.id === product.id

                    return (
                      <button
                        key={variant.id}
                        onClick={() => handleVolumeChange(variant.id)}
                        className={`rounded-2xl px-4 py-4 border text-left transition ${
                          isActive
                            ? "border-[#5a8f3d] bg-[#e8f3e3]"
                            : "border-[#dce5d8] bg-white hover:border-[#5a8f3d]"
                        }`}
                      >
                        <p className="font-bold text-[#1f3b2d]">
                          {variant.volume}
                        </p>

                        <p className="text-sm text-gray-600 mt-1">
                          {variant.price} грн
                        </p>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            <div className="grid md:grid-cols-[1fr_auto] gap-6 items-center mt-10">
              <div className="bg-[#f5f7f5] rounded-[28px] p-6">
                <p className="text-gray-500 mb-2">
                  Ціна
                </p>

                <div className="flex items-end gap-4">
                  <p className="text-4xl md:text-5xl font-bold text-[#1f3b2d]">
                    {product.price} грн
                  </p>

                  {product.old_price && (
                    <p className="text-2xl text-gray-400 line-through mb-1">
                      {product.old_price} грн
                    </p>
                  )}
                </div>
              </div>

              <div>
                {product.in_stock ? (
                  <span className="inline-flex bg-[#e8f3e3] text-[#3c6d28] px-5 py-3 rounded-full font-medium">
                    В наявності
                  </span>
                ) : (
                  <span className="inline-flex bg-red-100 text-red-700 px-5 py-3 rounded-full font-medium">
                    Немає в наявності
                  </span>
                )}
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 mt-8">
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
              onClick={handleAddToCart}
              disabled={!product.in_stock}
              className="w-full bg-[#5a8f3d] hover:bg-[#4d7a34] text-white px-10 py-5 rounded-2xl text-lg font-medium mt-10 transition disabled:bg-gray-300"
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