import { Link } from "react-router-dom"
import { ArrowRight, Apple, Wheat, Flower2, Trees } from "lucide-react"

function CategoriesSection() {
  const categories = [
    {
      icon: Apple,
      title: "Овочеві культури",
      text: "Перець, томати, огірки та інші овочі.",
    },
    {
      icon: Trees,
      title: "Плодові культури",
      text: "Сади, дерева та плодові насадження.",
    },
    {
      icon: Flower2,
      title: "Ягідні культури",
      text: "Полуниця, малина, лохина та інші ягоди.",
    },
    {
      icon: Wheat,
      title: "Польові культури",
      text: "Зернові, технічні та кормові культури.",
    },
  ]

  return (
    <section className="px-4 md:px-8 py-16 md:py-24 bg-[#f5f7f5]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <p className="text-[#5a8f3d] font-semibold mb-3">
              Напрями застосування
            </p>

            <h2 className="text-3xl md:text-5xl font-bold text-[#1f3b2d]">
              Підбір препаратів під твої культури
            </h2>
          </div>

          <Link
            to="/catalog"
            className="text-[#1f3b2d] font-semibold flex items-center gap-2"
          >
            Всі товари

            <ArrowRight size={20} />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((item) => {
            const Icon = item.icon

            return (
              <div
                key={item.title}
                className="bg-white rounded-3xl p-7 border border-[#e3eadf] hover:shadow-lg transition"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#e8f3e3] flex items-center justify-center mb-8">
                  <Icon className="text-[#5a8f3d]" size={30} />
                </div>

                <h3 className="text-xl font-bold text-[#1f3b2d] mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-600 leading-7">
                  {item.text}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default CategoriesSection