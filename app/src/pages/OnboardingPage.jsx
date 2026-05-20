import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import SplitLayout from '../components/ui/SplitLayout'
import Chip from '../components/ui/Chip'
import Checkbox from '../components/ui/Checkbox'
import PrimaryButton from '../components/ui/PrimaryButton'
import Logo from '../components/ui/Logo'
import { IllustrationOnboarding } from '../components/ui/Illustrations'

const step1 = [
  { label: 'Trabajo', color: '#6161FF' },
  { label: 'Uso personal', color: '#00D2D3' },
  { label: 'Estudios', color: '#FDAB3D' },
  { label: 'Organizaciones sin fines de lucro', color: '#00CA72' },
]

const colors = ['#6161FF', '#00D2D3', '#FF3D57', '#FDAB3D', '#00CA72']
const step2 = [
  'Gestión de producto',
  'RR. HH. y contratación',
  'Ventas y CRM',
  'Marketing',
  'TI',
  'Finanzas',
  'Desarrollo de software',
  'Educación',
  'Operaciones',
  'Proyectos y tareas',
  'Legales',
  'Construcción',
  'Diseño y creatividad',
  'Otros',
]

const step3 = [
  'Facebook / Instagram',
  'LinkedIn',
  'Publicidad',
  'Chatbots de IA',
  'Asesor',
  'Motores de búsqueda',
  'E-mail',
  'Publicación de noticias',
  'YouTube',
  'Servicios de streaming',
  'Sitio de reseñas',
  'TV / Streaming',
  'Eventos',
  'Amigo',
  'Podcast',
  'Otros',
]

function OnboardingPage() {
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const step = Number(params.get('step') || '1')
  const [useCase, setUseCase] = useState('')
  const [area, setArea] = useState('')
  const [channels, setChannels] = useState([])

  const canContinue = useMemo(() => {
    if (step === 1) return Boolean(useCase)
    if (step === 2) return Boolean(area)
    return true
  }, [step, useCase, area])

  const setStep = (next) => setParams(next === 1 ? {} : { step: String(next) })

  const toggleChannel = (item) => {
    setChannels((prev) => (prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]))
  }

  const left = (
    <div className="animate-[fadeIn_.35s_ease]">
      <Logo />
      {step === 1 && (
        <>
          <h1 className="mt-10 text-[clamp(2.1rem,4.5vw,3.2rem)] font-extrabold text-[#1F2937]">
            ¡Hola! ¿Qué te trae por aquí hoy?
          </h1>
          <p className="mt-3 text-gray-600">Selecciona una opción para personalizar tu experiencia.</p>
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {step1.map((opt) => (
              <Chip
                key={opt.label}
                label={opt.label}
                color={opt.color}
                selected={useCase === opt.label}
                onClick={() => setUseCase(opt.label)}
              />
            ))}
          </div>
        </>
      )}
      {step === 2 && (
        <>
          <h1 className="mt-10 text-[clamp(2rem,4.2vw,3rem)] font-extrabold text-[#1F2937]">
            Selecciona lo que te gustaría gestionar primero
          </h1>
          <p className="mt-3 text-gray-600">Puedes añadir más áreas cuando quieras.</p>
          <div className="mt-8 grid max-h-[330px] grid-cols-1 gap-3 overflow-y-auto pr-1 sm:grid-cols-2">
            {step2.map((opt, idx) => (
              <Chip
                key={opt}
                label={opt}
                color={colors[idx % colors.length]}
                selected={area === opt}
                onClick={() => setArea(opt)}
              />
            ))}
          </div>
        </>
      )}
      {step === 3 && (
        <>
          <h1 className="mt-10 text-[clamp(2rem,4.2vw,3rem)] font-extrabold text-[#1F2937]">
            La última pregunta: ¿cómo supiste de nosotros?
          </h1>
          <p className="mt-3 text-gray-600">Selecciona todas las opciones que apliquen.</p>
          <div className="mt-8 grid max-h-[340px] grid-cols-1 gap-3 overflow-y-auto pr-1 sm:grid-cols-2">
            {step3.map((item) => (
              <Checkbox
                key={item}
                label={item}
                checked={channels.includes(item)}
                onChange={() => toggleChannel(item)}
              />
            ))}
          </div>
        </>
      )}

      <div className="mt-8 flex items-center justify-between">
        <button
          className="rounded-full px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6161FF]"
          onClick={() => (step === 1 ? navigate('/login') : setStep(step - 1))}
        >
          Volver
        </button>
        <PrimaryButton
          disabled={!canContinue}
          className={`${!canContinue ? 'cursor-not-allowed opacity-60' : ''}`}
          onClick={() => (step === 3 ? navigate('/dashboard') : setStep(step + 1))}
        >
          Continuar
        </PrimaryButton>
      </div>
    </div>
  )

  return (
    <SplitLayout
      left={left}
      rightTitle="YOLTEK-ASSISTANT se adapta a tu forma de trabajar"
      rightSubtitle="Flujos visuales simples, colaboración rápida y foco en resultados."
      rightIllustration={<IllustrationOnboarding />}
    />
  )
}

export default OnboardingPage