import { Navbar } from "@/components/navbar"
import { Reviews } from "@/components/reviews"
import { Footer } from "@/components/footer"

export default function ReviewsPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        <Reviews />
      </div>
      <Footer />
    </main>
  )
}

