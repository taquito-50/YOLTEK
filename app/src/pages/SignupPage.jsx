import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import SplitLayout from '../components/ui/SplitLayout'
import PrimaryButton from '../components/ui/PrimaryButton'
import { IllustrationWelcome } from '../components/ui/Illustrations'
import Logo from '../components/ui/Logo'

function SignupPage() {
  const [email, setEmail] = useState('')
  const navigate = useNavigate()

  const handleContinue = (e) => {
    e.preventDefault()
    navigate('/onboarding')
  }

  const left = (
    <div className="animate-[fadeIn_.35s_ease]">
      <Link to="/" className="inline-block">
        <Logo />
      </Link>
      <h1 className="mt-10 text-[clamp(2.2rem,5vw,3.5rem)] font-extrabold leading-tight text-[#1F2937]">
        Te damos la bienvenida a YOLTEK-ASSISTANT
      </h1>
      <p className="mt-3 text-gray-600">Empieza gratis y organiza tu trabajo en minutos.</p>

      <div className="mt-8 space-y-4">
        <button
          type="button"
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-gray-300 bg-white px-4 py-3 font-medium text-gray-700 transition-all hover:scale-[1.01] hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6161FF]"
        >
          <span aria-hidden="true">G</span>
          Continuar con Google
        </button>

        <div className="relative text-center text-sm text-gray-500">
          <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-gray-200" />
          <span className="relative bg-white px-3">o</span>
        </div>

        <form onSubmit={handleContinue} className="space-y-3">
          <label htmlFor="email" className="sr-only">
            Correo electrónico
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Introduce tu correo electrónico"
            className="w-full rounded-2xl border border-gray-300 px-4 py-3 outline-none transition focus:border-[#6161FF] focus:ring-2 focus:ring-[#6161FF]/20"
          />
          <PrimaryButton className="w-full py-3">Continuar</PrimaryButton>
        </form>
      </div>

      <p className="mt-6 text-xs text-gray-500">
        Al continuar, aceptas nuestros términos y política de privacidad.
      </p>
      <p className="mt-3 text-sm text-gray-600">
        ¿Ya tienes cuenta?{' '}
        <Link className="font-semibold text-[#6161FF] hover:underline" to="/login">
          Iniciar sesión
        </Link>
      </p>
    </div>
  )

  return (
    <SplitLayout
      left={left}
      rightTitle="Trabaja con claridad visual y máxima velocidad"
      rightSubtitle="YOLTEK-ASSISTANT centraliza tareas, proyectos y comunicación del equipo."
      rightIllustration={<IllustrationWelcome />}
    />
  )
}

export default SignupPage