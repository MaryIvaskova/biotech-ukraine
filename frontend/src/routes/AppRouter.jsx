import { BrowserRouter, Routes, Route } from "react-router-dom"

import HomePage from "../pages/Home/HomePage"
import CatalogPage from "../pages/Catalog/CatalogPage"
import ProductPage from "../pages/Product/ProductPage"
import PartnersPage from "../pages/Partners/PartnersPage"
import ContactsPage from "../pages/Contacts/ContactsPage"
import CartPage from "../pages/Cart/CartPage"
import CheckoutPage from "../pages/Checkout/CheckoutPage"
import AccountPage from "../pages/Account/AccountPage"

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/partners" element={<PartnersPage />} />
        <Route path="/contacts" element={<ContactsPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/account" element={<AccountPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRouter