import { Link } from "react-router-dom"
import { Phone, Mail, MapPin } from "lucide-react"

function Footer() {
  return (
    <footer className="bg-[#1f3b2d] text-white px-4 md:px-8 py-14">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">
        <div>
          <h2 className="text-2xl font-bold">
            Biotech Ukraine
          </h2>

          <p className="text-white/70 mt-4 leading-7">
            Біоорганічні препарати для фермерів,
            агрономів та господарств.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-4">
            Навігація
          </h3>

          <nav className="flex flex-col gap-3 text-white/70">
            <Link to="/">Головна</Link>
            <Link to="/catalog">Каталог</Link>
            <Link to="/partners">Партнери</Link>
            <Link to="/contacts">Контакти</Link>
          </nav>
        </div>

        <div>
          <h3 className="font-semibold mb-4">
            Покупцю
          </h3>

<nav className="flex flex-col gap-3 text-white/70">
  <Link to="/cart">Кошик</Link>
  <Link to="/checkout">Оформлення</Link>
  <Link to="/account">Кабінет</Link>

  <a
    href="http://127.0.0.1:8000/admin/"
    target="_blank"
    rel="noreferrer"
  >
    Адмін 
  </a>
</nav>
        </div>

        <div>
          <h3 className="font-semibold mb-4">
            Контакти
          </h3>

          <div className="flex flex-col gap-4 text-white/70">
            <p className="flex gap-3">
              <Phone size={20} />
              +38 (000) 000 00 00
            </p>

            <p className="flex gap-3">
              <Mail size={20} />
              info@biotech.ua
            </p>

            <p className="flex gap-3">
              <MapPin size={20} />
              Україна
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-white/10 mt-12 pt-6 text-white/50 text-sm">
        © 2026 Biotech Ukraine. Усі права захищені.
      </div>
    </footer>
  )
}

export default Footer