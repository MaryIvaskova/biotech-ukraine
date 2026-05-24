import { useState } from "react"
import { Link } from "react-router-dom"
import { Menu, X, ShoppingCart, User } from "lucide-react"

function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const links = [
    { title: "Головна", path: "/" },
    { title: "Каталог", path: "/catalog" },
    { title: "Партнери", path: "/partners",},
    { title: "Контакти", path: "/contacts" },
  ]

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        <Link to="/" className="flex flex-col">
          <span className="text-2xl font-bold text-[#1f3b2d]">
            Biotech Ukraine
          </span>
          <span className="text-sm text-gray-500">
            біоорганічні препарати
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-gray-700">
          {links.map((link) => (
            <Link key={link.path} to={link.path} className="hover:text-[#5a8f3d]">
              {link.title}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Link to="/cart" className="p-2 rounded-xl hover:bg-[#edf4ea]">
            <ShoppingCart size={22} />
          </Link>

          <Link to="/account" className="p-2 rounded-xl hover:bg-[#edf4ea]">
            <User size={22} />
          </Link>

          <Link
            to="/catalog"
            className="bg-[#5a8f3d] text-white px-5 py-3 rounded-xl hover:bg-[#4d7a34]"
          >
            Купити
          </Link>
        </div>

        <button
          className="md:hidden text-[#1f3b2d]"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden px-4 pb-6 bg-white border-t border-gray-100">
          <nav className="flex flex-col gap-4 pt-4 text-lg text-gray-700">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
              >
                {link.title}
              </Link>
            ))}

            <Link to="/cart" onClick={() => setIsOpen(false)}>
              Кошик
            </Link>

            <Link to="/account" onClick={() => setIsOpen(false)}>
              Кабінет
            </Link>

            <Link
              to="/catalog"
              className="bg-[#5a8f3d] text-white px-5 py-3 rounded-xl text-center"
              onClick={() => setIsOpen(false)}
            >
              Купити
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Header