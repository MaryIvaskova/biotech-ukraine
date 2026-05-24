import { Link } from "react-router-dom"
import { ShoppingCart } from "lucide-react"

import { addToCart } from "../utils/cartStorage"

function ProductCard({ product }) {
  const imageSrc = product.image_url || product.image

  return (
    <div className="bg-white rounded-3xl overflow-hidden border border-[#e3eadf] shadow-sm hover:shadow-xl transition group">
      <Link to={`/product/${product.id}`}>
        <div className="relative h-64 bg-[#edf4ea] flex items-center justify-center overflow-hidden">
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
            />
          ) : (
            <p className="text-[#1f3b2d] text-xl font-semibold">
              Фото товару
            </p>
          )}

          {product.in_stock ? (
            <span className="absolute top-4 left-4 bg-white text-[#1f3b2d] px-4 py-2 rounded-full text-sm font-medium">
              В наявності
            </span>
          ) : (
            <span className="absolute top-4 left-4 bg-gray-200 text-gray-600 px-4 py-2 rounded-full text-sm font-medium">
              Немає в наявності
            </span>
          )}
        </div>
      </Link>

      <div className="p-6">
        <p className="text-sm text-[#5a8f3d] font-medium">
          {product.category?.name || "Біоорганічний препарат"}
        </p>

        <Link to={`/product/${product.id}`}>
          <h3 className="text-2xl font-bold text-[#1f3b2d] mt-2 hover:text-[#5a8f3d]">
            {product.name}
          </h3>
        </Link>

        <p className="text-gray-600 mt-3 leading-7 line-clamp-3">
          {product.short_description || product.description}
        </p>

        <div className="flex items-end justify-between gap-4 mt-6">
          <div>
            <p className="text-sm text-gray-500">
              Обʼєм: {product.volume || "уточнюється"}
            </p>

            <p className="text-2xl font-bold text-[#1f3b2d] mt-1">
              {product.price} грн
            </p>
          </div>

          <button
            onClick={() => addToCart(product)}
            className="bg-[#5a8f3d] hover:bg-[#4d7a34] text-white p-4 rounded-2xl transition disabled:bg-gray-300"
            disabled={!product.in_stock}
          >
            <ShoppingCart size={22} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard