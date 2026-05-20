import { Link } from 'react-router-dom'
import Header from '../components/ui/Header'
import Chip from '../components/ui/Chip'
import PrimaryButton from '../components/ui/PrimaryButton'

const categoryChips = [
  { label: 'Gestión de tareas', color: '#6161FF' },
  { label: 'Gestión de proyectos', color: '#00D2D3' },
  { label: 'Tareas y pendientes', color: '#FF3D57' },
  { label: 'Seguimiento del tiempo', color: '#FDAB3D' },
  { label: 'Objetivos y estrategia', color: '#00CA72' },
  { label: 'Operaciones comerciales', color: '#6161FF' },
  { label: 'Proyectos de clientes', color: '#00D2D3' },
  { label: 'Gestión de recursos', color: '#FF3D57' },
  { label: 'Herramientas de colaboración', color: '#FDAB3D' },
  { label: 'Creaciones personalizadas', color: '#00CA72' },
]

const clientLogos = ['Canva', 'Coca-Cola', 'Lionsgate', 'Hulu', 'Oxy']

function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
        <section className="animate-[fadeIn_.35s_ease] text-center">
          <h1 className="mx-auto max-w-5xl text-[clamp(2.5rem,8vw,4.5rem)] font-extrabold leading-[1.04] text-[#1F2937]">
            Trabaja más inteligente con YOLTEK-ASSISTANT, tu #1 en gestión de tareas
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600">
            Coordina equipos, automatiza procesos y convierte ideas en resultados con una experiencia
            visual moderna.
          </p>

          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {categoryChips.map((chip, index) => (
              <Chip key={chip.label} label={chip.label} color={chip.color} selected={index === 0} as="div" />
            ))}
          </div>

          <Link to="/login" className="mt-10 inline-block">
            <PrimaryButton className="rounded-full px-9 py-3.5 text-base">Empezar ahora</PrimaryButton>
          </Link>

          <p className="mt-10 text-sm text-gray-500">Con la confianza de equipos en más de 150 países</p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-8 text-lg font-semibold text-gray-400">
            {clientLogos.map((name) => (
              <span key={name} className="rounded-xl bg-gray-50 px-4 py-2">
                {name}
              </span>
            ))}
          </div>
          <p className="mt-12 text-xs text-gray-400">
            Solución de productividad para equipos de alto rendimiento.
          </p>
        </section>
      </main>
      <footer className="border-t border-gray-100 py-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} YOLTEK-ASSISTANT
      </footer>
    </div>
  )
}

export default LandingPage