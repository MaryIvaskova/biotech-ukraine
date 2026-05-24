const CART_KEY = "biotech_cart"

export function getCart() {
  const cart = localStorage.getItem(CART_KEY)

  if (!cart) {
    return []
  }

  return JSON.parse(cart)
}

export function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart))
}

export function addToCart(product) {
  const cart = getCart()

  const existingItem = cart.find((item) => item.id === product.id)

  if (existingItem) {
    existingItem.quantity += 1
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      volume: product.volume,
      quantity: 1,
    })
  }

  saveCart(cart)
}