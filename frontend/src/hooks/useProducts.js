import { useEffect, useState } from "react"

import { getProducts } from "../api/products/getProducts"
import productsData from "../data/products"

export function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await getProducts()

        setProducts(data)
      } catch (error) {
        console.log(
          "Backend недоступний. Використовуємо mock data."
        )

        setProducts(productsData)
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  return {
    products,
    loading,
  }
}