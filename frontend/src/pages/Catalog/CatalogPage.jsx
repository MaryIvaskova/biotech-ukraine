import { useState } from "react"

import MainLayout from "../../layouts/MainLayout"
import ProductCard from "../../components/ProductCard"
import { useProducts } from "../../hooks/useProducts"

function CatalogPage() {
  const { products, loading } = useProducts()

  const [search, setSearch] = useState("")

  const filteredProducts = products.filter((product) => {
    const name = product.name.toLowerCase()
    const description = product.short_description?.toLowerCase() || ""
    const query = search.toLowerCase()

    return name.includes(query) || description.includes(query)
  })

  return (
    <MainLayout>
      <section className="px-4 md:px-8 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
            <div>
              <p className="text-[#5a8f3d] font-semibold mb-3">
                Каталог
              </p>

              <h1 className="text-4xl md:text-6xl font-bold text-[#1f3b2d]">
                Біоорганічні препарати
              </h1>

              <p className="text-xl text-gray-600 mt-6">
                Продукція для фермерів, агрономів та господарств.
              </p>
            </div>

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Пошук товару"
              className="w-full lg:w-96 border border-[#dce5d8] bg-white rounded-2xl px-5 py-4 outline-none focus:border-[#5a8f3d]"
            />
          </div>

          {loading && (
            <p className="text-lg text-gray-600">
              Завантаження товарів...
            </p>
          )}

          {!loading && filteredProducts.length === 0 && (
            <div className="bg-white rounded-[32px] p-8 border border-[#e3eadf] text-gray-600">
              Товари не знайдено.
            </div>
          )}

          {!loading && filteredProducts.length > 0 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </MainLayout>
  )
}

export default CatalogPage