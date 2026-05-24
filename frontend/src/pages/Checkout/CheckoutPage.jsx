import { useState } from "react"
import { useNavigate } from "react-router-dom"

import MainLayout from "../../layouts/MainLayout"
import { getCart, saveCart } from "../../utils/cartStorage"
import { createOrder } from "../../api/orders/createOrder"

function CheckoutPage() {
  const navigate = useNavigate()

  const [cart] = useState(getCart())

  const [form, setForm] = useState({
    full_name: "",
    phone: "",
    email: "",
    city: "",
    delivery_service: "nova_poshta",
    delivery_address: "",
    payment_method: "cod",
    comment: "",
  })

  const [loading, setLoading] = useState(false)

  const totalPrice = cart.reduce((acc, item) => {
    return acc + Number(item.price) * item.quantity
  }, 0)

  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    })
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const orderData = {
      ...form,
      items: cart.map((item) => ({
        product: item.id,
        quantity: item.quantity,
        price: item.price,
      })),
    }

    try {
      setLoading(true)

      await createOrder(orderData)

      saveCart([])

      navigate("/cart")
    } catch (error) {
      console.error(error)
      alert("Не вдалося оформити замовлення")
    } finally {
      setLoading(false)
    }
  }

  return (
    <MainLayout>
      <section className="px-4 md:px-8 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-[#1f3b2d]">
            Оформлення замовлення
          </h1>

          <div className="grid lg:grid-cols-[1fr_380px] gap-10 mt-12">
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-[32px] p-8 border border-[#e3eadf] space-y-6"
            >
              <input
                name="full_name"
                value={form.full_name}
                onChange={handleChange}
                placeholder="Імʼя та прізвище"
                required
                className="w-full border border-[#dce5d8] rounded-2xl px-5 py-4"
              />

              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Телефон"
                required
                className="w-full border border-[#dce5d8] rounded-2xl px-5 py-4"
              />

              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email"
                className="w-full border border-[#dce5d8] rounded-2xl px-5 py-4"
              />

              <input
                name="city"
                value={form.city}
                onChange={handleChange}
                placeholder="Місто"
                className="w-full border border-[#dce5d8] rounded-2xl px-5 py-4"
              />

              <select
                name="delivery_service"
                value={form.delivery_service}
                onChange={handleChange}
                className="w-full border border-[#dce5d8] rounded-2xl px-5 py-4"
              >
                <option value="nova_poshta">Нова пошта</option>
                <option value="ukrposhta">Укрпошта</option>
                <option value="pickup">Самовивіз</option>
              </select>

              <input
                name="delivery_address"
                value={form.delivery_address}
                onChange={handleChange}
                placeholder="Адреса або відділення"
                className="w-full border border-[#dce5d8] rounded-2xl px-5 py-4"
              />

              <select
                name="payment_method"
                value={form.payment_method}
                onChange={handleChange}
                className="w-full border border-[#dce5d8] rounded-2xl px-5 py-4"
              >
                <option value="cod">Оплата при отриманні</option>
                <option value="online">Онлайн-оплата</option>
                <option value="invoice">Оплата за рахунком</option>
              </select>

              <textarea
                name="comment"
                value={form.comment}
                onChange={handleChange}
                placeholder="Коментар"
                rows="5"
                className="w-full border border-[#dce5d8] rounded-2xl px-5 py-4"
              />

              <button
                disabled={loading || cart.length === 0}
                className="w-full bg-[#5a8f3d] text-white py-5 rounded-2xl text-lg font-medium disabled:bg-gray-300"
              >
                {loading ? "Оформлення..." : "Підтвердити замовлення"}
              </button>
            </form>

            <div className="bg-white rounded-[32px] p-8 border border-[#e3eadf] h-fit">
              <h2 className="text-3xl font-bold text-[#1f3b2d]">
                Підсумок
              </h2>

              <div className="space-y-4 mt-8">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between gap-4 text-gray-600"
                  >
                    <span>
                      {item.name} x {item.quantity}
                    </span>

                    <span>
                      {Number(item.price) * item.quantity} грн
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
                <span className="text-gray-600">
                  Разом
                </span>

                <span className="text-3xl font-bold text-[#1f3b2d]">
                  {totalPrice} грн
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}

export default CheckoutPage