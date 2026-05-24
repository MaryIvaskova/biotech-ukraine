import api from "../axios"

export async function createOrder(orderData) {
  const response = await api.post("/orders/", orderData)

  return response.data
}