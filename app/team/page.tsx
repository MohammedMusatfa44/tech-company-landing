import { Navbar } from "@/components/navbar"
import { Team } from "@/components/team"
import { Footer } from "@/components/footer"

export default function TeamPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        <Team />
      </div>
      <Footer />
    </main>
  )
}

