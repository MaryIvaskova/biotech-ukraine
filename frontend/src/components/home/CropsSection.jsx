function CropsSection() {
  const crops = [
    "Солодкий перець",
    "Томати",
    "Зернові культури",
    "Ягідні культури",
  ]

  return (
    <section className="px-8 py-20 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-[#1f3b2d] mb-12">
          Культури
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {crops.map((crop) => (
            <div
              key={crop}
              className="bg-[#edf4ea] rounded-2xl p-8 text-center"
            >
              <p className="text-xl font-semibold text-[#1f3b2d]">
                {crop}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CropsSection