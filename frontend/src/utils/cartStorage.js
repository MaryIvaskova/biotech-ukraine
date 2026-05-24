export function getCart() {
  const cart = localStorage.getItem("cart")

  return cart ? JSON.parse(cart) : []
}

export function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart))

  window.dispatchEvent(new Event("cartUpdated"))
}

export function addToCart(product) {
  const cart = getCart()

  const existingProduct = cart.find(
    (item) => item.id === product.id
  )

  if (existingProduct) {
    existingProduct.quantity += 1
  } else {
    cart.push({
      ...product,
      quantity: 1,
    })
  }

  saveCart(cart)
}

export function removeFromCart(productId) {
  const cart = getCart().filter(
    (item) => item.id !== productId
  )

  saveCart(cart)
}

export function getCartCount() {
  const cart = getCart()

  return cart.reduce(
    (acc, item) => acc + item.quantity,
    0
  )
}