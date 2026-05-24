import { useEffect, useState } from "react"

import { getProductById } from "../api/products/getProductById"
import productsData from "../data/products"

export function useProduct(id) {
  const [product, setProduct] = useState(null)

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadProduct() {
      try {
        const data = await getProductById(id)

        setProduct(data)
      } catch (error) {
        const localProduct = productsData.find(
          (item) => item.id === Number(id)
        )

        setProduct(localProduct)
      } finally {
        setLoading(false)
      }
    }

    loadProduct()
  }, [id])

  return {
    product,
    loading,
  }
}