import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Pillars } from './components/Pillars'
import { Process } from './components/Process'
import { Stack } from './components/Stack'
import { Cases } from './components/Cases'
import { Cta } from './components/Cta'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="topo" className="flex-1 flex flex-col">
        <Hero />
        <Pillars />
        <Process />
        <Stack />
        <Cases />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}
