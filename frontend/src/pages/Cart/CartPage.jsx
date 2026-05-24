import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { Trash2 } from "lucide-react"

import MainLayout from "../../layouts/MainLayout"
import { getCart, saveCart } from "../../utils/cartStorage"

function CartPage() {
  const [cart, setCart] = useState([])

  useEffect(() => {
    setCart(getCart())
  }, [])

  function updateQuantity(id, value) {
    const updatedCart = cart.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          quantity: Math.max(1, value),
        }
      }

      return item
    })

    setCart(updatedCart)
    saveCart(updatedCart)
  }

  function removeItem(id) {
    const updatedCart = cart.filter((item) => item.id !== id)

    setCart(updatedCart)
    saveCart(updatedCart)
  }

  const totalPrice = cart.reduce((acc, item) => {
    return acc + Number(item.price) * item.quantity
  }, 0)

  return (
    <MainLayout>
      <section className="px-4 md:px-8 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-12">
            <p className="text-[#5a8f3d] font-semibold mb-3">
              Кошик
            </p>

            <h1 className="text-4xl md:text-6xl font-bold text-[#1f3b2d]">
              Ваше замовлення
            </h1>
          </div>

          {cart.length === 0 ? (
            <div className="bg-white rounded-[32px] p-10 border border-[#e3eadf]">
              <p className="text-xl text-gray-600">
                Кошик порожній.
              </p>

              <Link
                to="/catalog"
                className="inline-flex mt-8 bg-[#5a8f3d] text-white px-8 py-4 rounded-2xl"
              >
                Перейти в каталог
              </Link>
            </div>
          ) : (
            <div className="grid lg:grid-cols-[1fr_380px] gap-10">
              <div className="space-y-6">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-[32px] p-6 border border-[#e3eadf]"
                  >
                    <div className="flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
                      <div>
                        <h2 className="text-2xl font-bold text-[#1f3b2d]">
                          {item.name}
                        </h2>

                        <p className="text-gray-500 mt-2">
                          Обʼєм: {item.volume}
                        </p>

                        <p className="text-2xl font-bold text-[#1f3b2d] mt-4">
                          {item.price} грн
                        </p>
                      </div>

                      <div className="flex items-center gap-4">
                        <input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) =>
                            updateQuantity(
                              item.id,
                              Number(e.target.value)
                            )
                          }
                          className="w-24 border border-[#dce5d8] rounded-2xl px-4 py-3"
                        />

                        <button
                          onClick={() => removeItem(item.id)}
                          className="w-14 h-14 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center"
                        >
                          <Trash2 size={22} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-[32px] p-8 border border-[#e3eadf] h-fit sticky top-24">
                <h2 className="text-3xl font-bold text-[#1f3b2d]">
                  Підсумок
                </h2>

                <div className="flex items-center justify-between mt-8">
                  <p className="text-gray-600">
                    Сума
                  </p>

                  <p className="text-3xl font-bold text-[#1f3b2d]">
                    {totalPrice} грн
                  </p>
                </div>

                <Link
                  to="/checkout"
                  className="w-full mt-10 bg-[#5a8f3d] hover:bg-[#4d7a34] text-white py-5 rounded-2xl text-lg font-medium flex items-center justify-center transition"
                >
                  Оформити замовлення
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </MainLayout>
  )
}

export default CartPage