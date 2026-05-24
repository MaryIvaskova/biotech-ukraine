import { Leaf, ShieldCheck, Sprout, FlaskConical } from "lucide-react"

function BenefitsSection() {
  const benefits = [
    {
      icon: Leaf,
      title: "Біоорганічний склад",
      text: "Препарати на основі природних компонентів для живлення та підтримки рослин.",
    },
    {
      icon: Sprout,
      title: "Для різних культур",
      text: "Підходить для овочевих, плодових, ягідних та польових культур.",
    },
    {
      icon: ShieldCheck,
      title: "Підтримка при стресах",
      text: "Допомагає рослинам краще реагувати на пересадку, спеку, нестачу вологи та інші стреси.",
    },
    {
      icon: FlaskConical,
      title: "Сумісність з агрохімією",
      text: "Препарат додається у бакові суміші відповідно до технологічної схеми.",
    },
  ]

  return (
    <section className="bg-white px-4 md:px-8 py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-12">
          <p className="text-[#5a8f3d] font-semibold mb-3">
            Чому обирають нас
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-[#1f3b2d]">
            Препарати для стабільного росту та якісного врожаю
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((item) => {
            const Icon = item.icon

            return (
              <div
                key={item.title}
                className="bg-[#f5f7f5] rounded-3xl p-6 md:p-7 border border-[#e3eadf]"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#e8f3e3] flex items-center justify-center mb-6">
                  <Icon className="text-[#5a8f3d]" size={26} />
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

export default BenefitsSection