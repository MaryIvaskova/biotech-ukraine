import MainLayout from "../../layouts/MainLayout"
import HeroSection from "../../components/home/HeroSection"
import BenefitsSection from "../../components/home/BenefitsSection"
import CategoriesSection from "../../components/home/CategoriesSection"
import PopularProductsSection from "../../components/home/PopularProductsSection"

function HomePage() {
  return (
    <MainLayout>
      <HeroSection />
      <BenefitsSection />
      <CategoriesSection />
      <PopularProductsSection />
    </MainLayout>
  )
}

export default HomePage