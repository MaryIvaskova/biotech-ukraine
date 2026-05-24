import api from "../axios"

export async function getProductById(id) {
  const response = await api.get(`/products/${id}/`)

  return response.data
}