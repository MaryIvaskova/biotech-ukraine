import { useState } from "react"
import { Link, NavLink } from "react-router-dom"

import {
  Menu,
  X,
  ShoppingCart,
  User,
} from "lucide-react"

import logo from "/logo.png"

function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const navigation = [
    {
      title: "Каталог",
      path: "/catalog",
    },

    {
      title: "Партнери",
      path: "/partners",
    },

    {
      title: "Контакти",
      path: "/contacts",
    },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-[#e3eadf]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-24">
          <Link
            to="/"
            className="flex items-center shrink-0"
          >
            <img
              src={logo}
              alt="Biotech Ukraine"
              className="h-14 md:h-16 w-auto object-contain"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-10">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `text-base font-medium transition ${
                    isActive
                      ? "text-[#5a8f3d]"
                      : "text-[#1f3b2d] hover:text-[#5a8f3d]"
                  }`
                }
              >
                {item.title}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <Link
              to="/cart"
              className="w-12 h-12 rounded-2xl border border-[#dce5d8] flex items-center justify-center text-[#1f3b2d] hover:bg-[#edf4ea] transition"
            >
              <ShoppingCart size={22} />
            </Link>

            <Link
              to="/account"
              className="w-12 h-12 rounded-2xl border border-[#dce5d8] flex items-center justify-center text-[#1f3b2d] hover:bg-[#edf4ea] transition"
            >
              <User size={22} />
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden w-12 h-12 rounded-2xl border border-[#dce5d8] flex items-center justify-center text-[#1f3b2d]"
          >
            {isOpen ? (
              <X size={24} />
            ) : (
              <Menu size={24} />
            )}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden border-t border-[#e3eadf] bg-white">
          <div className="px-4 py-6 flex flex-col gap-5">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `text-lg font-medium ${
                    isActive
                      ? "text-[#5a8f3d]"
                      : "text-[#1f3b2d]"
                  }`
                }
              >
                {item.title}
              </NavLink>
            ))}

            <div className="flex items-center gap-4 pt-4">
              <Link
                to="/cart"
                className="flex-1 bg-[#edf4ea] text-[#1f3b2d] py-4 rounded-2xl flex items-center justify-center gap-3"
              >
                <ShoppingCart size={20} />
                Кошик
              </Link>

              <Link
                to="/account"
                className="flex-1 bg-[#edf4ea] text-[#1f3b2d] py-4 rounded-2xl flex items-center justify-center gap-3"
              >
                <User size={20} />
                Кабінет
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header