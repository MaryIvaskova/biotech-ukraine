import MainLayout from "../../layouts/MainLayout"
import { useNews } from "../../hooks/useNews"

function NewsPage() {
  const { news, loading } = useNews()

  return (
    <MainLayout>
      <section className="px-4 md:px-8 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-12">
            <p className="text-[#5a8f3d] font-semibold mb-3">
              Новини
            </p>

            <h1 className="text-4xl md:text-6xl font-bold text-[#1f3b2d]">
              Корисні матеріали для фермерів
            </h1>

            <p className="text-xl text-gray-600 leading-9 mt-8">
              Публікації про біоорганічні препарати,
              схеми застосування та догляд за культурами.
            </p>
          </div>

          {loading && (
            <p className="text-lg text-gray-600">
              Завантаження новин...
            </p>
          )}

          {!loading && news.length === 0 && (
            <div className="bg-white rounded-[32px] p-8 border border-[#e3eadf] text-gray-600">
              Новини ще не додані.
            </div>
          )}

          {!loading && news.length > 0 && (
            <div className="grid md:grid-cols-3 gap-8">
              {news.map((item) => (
                <article
                  key={item.id}
                  className="bg-white rounded-[32px] overflow-hidden border border-[#e3eadf] hover:shadow-xl transition"
                >
                  <div className="h-56 bg-[#edf4ea] flex items-center justify-center">
                    {item.image_url ? (
                      <img
                        src={item.image_url}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <p className="text-[#1f3b2d] font-semibold">
                        Фото новини
                      </p>
                    )}
                  </div>

                  <div className="p-7">
                    <h2 className="text-2xl font-bold text-[#1f3b2d]">
                      {item.title}
                    </h2>

                    <p className="text-gray-600 leading-7 mt-4">
                      {item.short_description}
                    </p>

                    <button className="mt-6 text-[#1f3b2d] font-semibold">
                      Читати більше
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </MainLayout>
  )
}

export default NewsPage