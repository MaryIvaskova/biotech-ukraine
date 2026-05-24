import Header from "../components/layout/Header"
import Footer from "../components/layout/Footer"
import MobileBottomNav from "../components/layout/MobileBottomNav"

function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#f5f7f5] flex flex-col">
      <Header />

      <main className="flex-1 pb-24 md:pb-0">
        {children}
      </main>

      <Footer />

      <MobileBottomNav />
    </div>
  )
}

export default MainLayout