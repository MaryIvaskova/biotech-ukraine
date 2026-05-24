import { Link, useLocation } from "react-router-dom"

import {
  House,
  ShoppingBag,
  ShoppingCart,
  Newspaper,
  User,
} from "lucide-react"

function MobileBottomNav() {
  const location = useLocation()

  const links = [
    {
      title: "Головна",
      path: "/",
      icon: House,
    },
    {
      title: "Каталог",
      path: "/catalog",
      icon: ShoppingBag,
    },
    {
      title: "Кошик",
      path: "/cart",
      icon: ShoppingCart,
    },
    {
      title: "Партнери",
      path: "/partners",
      icon: Newspaper,
    },
    {
      title: "Кабінет",
      path: "/account",
      icon: User,
    },
  ]

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#dce5d8] md:hidden z-50">
      <div className="grid grid-cols-5">
        {links.map((item) => {
          const Icon = item.icon

          const isActive =
            location.pathname === item.path

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center py-3 text-xs gap-1 ${
                isActive
                  ? "text-[#5a8f3d]"
                  : "text-gray-500"
              }`}
            >
              <Icon size={22} />

              <span>
                {item.title}
              </span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export default MobileBottomNav