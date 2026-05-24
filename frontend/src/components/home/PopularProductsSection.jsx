import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"

import ProductCard from "../ProductCard"
import { useProducts } from "../../hooks/useProducts"

function PopularProductsSection() {
  const { products, loading } = useProducts()

  const popularProducts = products.slice(0, 3)

  return (
    <section className="bg-white px-4 md:px-8 py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <p className="text-[#5a8f3d] font-semibold mb-3">
              Товари
            </p>

            <h2 className="text-3xl md:text-5xl font-bold text-[#1f3b2d]">
              Популярні препарати
            </h2>
          </div>

          <Link
            to="/catalog"
            className="text-[#1f3b2d] font-semibold flex items-center gap-2"
          >
            Перейти в каталог

            <ArrowRight size={20} />
          </Link>
        </div>

        {loading && (
          <p className="text-gray-600 text-lg">
            Завантаження товарів...
          </p>
        )}

        {!loading && popularProducts.length === 0 && (
          <div className="bg-[#f5f7f5] rounded-3xl p-8 text-gray-600">
            Товари ще не додані.
          </div>
        )}

        {!loading && popularProducts.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default PopularProductsSection