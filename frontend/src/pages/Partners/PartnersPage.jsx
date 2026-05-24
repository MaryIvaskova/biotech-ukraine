import MainLayout from "../../layouts/MainLayout"

function PartnersPage() {
  const partners = [
    {
      id: 1,
      name: "AgroMarket Львів",
      city: "Львів",
      review:
        "Препарати добре показали себе на овочевих культурах та розсаді.",
    },

    {
      id: 2,
      name: "EcoFarm Center",
      city: "Тернопіль",
      review:
        "Покупці часто повертаються саме за біогумусовою продукцією.",
    },

    {
      id: 3,
      name: "Green Agro",
      city: "Хмельницький",
      review:
        "Добре працює для фермерських господарств та теплиць.",
    },
  ]

  return (
    <MainLayout>
      <section className="px-4 md:px-8 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <p className="text-[#5a8f3d] font-semibold mb-3">
              Партнери
            </p>

            <h1 className="text-4xl md:text-6xl font-bold text-[#1f3b2d]">
              Магазини та партнери
            </h1>

            <p className="text-xl text-gray-600 leading-9 mt-8">
              Тут можна знайти магазини,
              партнерів та точки продажу продукції.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            {partners.map((partner) => (
              <div
                key={partner.id}
                className="bg-white rounded-[32px] border border-[#e3eadf] p-8 hover:shadow-xl transition"
              >
                <div className="w-20 h-20 rounded-3xl bg-[#edf4ea] flex items-center justify-center text-[#1f3b2d] font-bold text-2xl">
                  {partner.name.charAt(0)}
                </div>

                <h2 className="text-2xl font-bold text-[#1f3b2d] mt-6">
                  {partner.name}
                </h2>

                <p className="text-[#5a8f3d] font-medium mt-2">
                  {partner.city}
                </p>

                <p className="text-gray-600 leading-7 mt-6">
                  {partner.review}
                </p>

                <button className="mt-8 bg-[#5a8f3d] hover:bg-[#4d7a34] text-white px-6 py-3 rounded-2xl transition">
                  Детальніше
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  )
}

export default PartnersPage