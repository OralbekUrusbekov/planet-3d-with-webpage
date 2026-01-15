import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { SatelliteSimulator } from "@/components/satellite-simulator"
import { RoverDashboard } from "@/components/rover-dashboard"
import { TechnicalSpecs } from "@/components/technical-specs"
import { EducationModules } from "@/components/education-modules"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />

      <section id="home">
        <Hero />
      </section>

      <section id="features">
        <Features />
      </section>

      <section id="simulator">
        <SatelliteSimulator />
      </section>

      <section id="dashboard">
        <RoverDashboard />
      </section>

      <section id="education">
        <EducationModules />
      </section>

      <TechnicalSpecs />
      <Footer />
    </main>
  )
}

