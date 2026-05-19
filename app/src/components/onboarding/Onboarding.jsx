import { useState } from 'react'

function Onboarding({ onComplete }) {
  const [step, setStep] = useState(1)
  const [answers, setAnswers] = useState({ purpose: '', area: '', source: '' })

  const updateAnswer = (key, value) => {
    setAnswers({ ...answers, [key]: value })
  }

  const nextStep = () => {
    if (step === 1 && answers.purpose) setStep(2)
    if (step === 2 && answers.area) setStep(3)
    if (step === 3 && answers.source) {
      localStorage.setItem('yoltek-onboarding', JSON.stringify(answers))
      onComplete()
    }
  }

  const prevStep = () => step > 1 && setStep(step - 1)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center px-4 py-8">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl border border-blue-100 p-6 sm:p-8">
        
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-blue-600">YOLTEK-ASSISTAND</h1>
        </div>

        {/* Paso 1 */}
        {step === 1 && (
          <>
            <h2 className="text-xl sm:text-2xl font-bold text-center mb-6">¡Hola! ¿Qué te trae por aquí hoy?</h2>
            <div className="space-y-3">
              {['💼 Trabajo', '🏠 Uso personal', '📚 Estudios', '🤝 Organizaciones sin fines de lucro'].map((opt) => (
                <button key={opt} onClick={() => updateAnswer('purpose', opt)} className={`w-full text-left px-5 py-3 rounded-xl border-2 transition-all ${answers.purpose === opt ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200' : 'border-gray-200 hover:border-blue-300'}`}>
                  <span className="text-base sm:text-lg">{opt}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {/* Paso 2 */}
        {step === 2 && (
          <>
            <h2 className="text-xl sm:text-2xl font-bold text-center mb-2">Selecciona lo que te gustaría gestionar primero</h2>
            <p className="text-center text-gray-500 text-sm mb-6">Siempre podrás agregar más cosas cuando quieras</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-96 overflow-y-auto pr-2">
              {['📦 Gestión de producto', '👥 RR. HH. y contratación', '💰 Ventas y CRM', '📢 Marketing', '🤝 ONG', '💻 TI', '📊 Finanzas', '⚙️ Desarrollo software', '🎓 Educación', '🏭 Operaciones', '✅ Proyectos y tareas', '⚖️ Legales', '🏗️ Construcción', '🎨 Diseño', '📌 Otros'].map((opt) => (
                <button key={opt} onClick={() => updateAnswer('area', opt)} className={`px-4 py-3 rounded-xl border-2 text-left text-sm transition-all ${answers.area === opt ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200' : 'border-gray-200 hover:border-blue-300'}`}>
                  {opt}
                </button>
              ))}
            </div>
          </>
        )}

        {/* Paso 3 */}
        {step === 3 && (
          <>
            <h2 className="text-xl sm:text-2xl font-bold text-center mb-6">¿Cómo supiste de nosotros?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-96 overflow-y-auto pr-2">
              {['📘 Facebook', '🔗 LinkedIn', '📺 Publicidad', '🤖 Chatbots IA', '👨‍💼 Asesor', '🔍 Google', '📧 E-mail', '📰 Noticias', '🎬 YouTube', '🎵 Streaming', '⭐ Reseñas', '📺 TV', '🎪 Eventos', '👫 Amigo', '🎙️ Podcast', '📌 Otros'].map((opt) => (
                <button key={opt} onClick={() => updateAnswer('source', opt)} className={`px-4 py-3 rounded-xl border-2 text-left text-sm transition-all ${answers.source === opt ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200' : 'border-gray-200 hover:border-blue-300'}`}>
                  {opt}
                </button>
              ))}
            </div>
          </>
        )}

        {/* Botones */}
        <div className="flex justify-between items-center mt-8">
          {step > 1 && <button onClick={prevStep} className="px-6 py-2 text-blue-600 hover:text-blue-800">← Volver</button>}
          <div className="flex-1"></div>
          <button onClick={nextStep} disabled={(step === 1 && !answers.purpose) || (step === 2 && !answers.area) || (step === 3 && !answers.source)} className={`px-8 py-2 rounded-lg font-semibold ${((step === 1 && answers.purpose) || (step === 2 && answers.area) || (step === 3 && answers.source)) ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}>
            {step === 3 ? 'Comenzar →' : 'Continuar →'}
          </button>
        </div>

        {/* Indicador */}
        <div className="flex justify-center gap-2 mt-6">
          <div className={`h-2 rounded-full transition-all ${step === 1 ? 'w-8 bg-blue-600' : 'w-2 bg-gray-300'}`} />
          <div className={`h-2 rounded-full transition-all ${step === 2 ? 'w-8 bg-blue-600' : 'w-2 bg-gray-300'}`} />
          <div className={`h-2 rounded-full transition-all ${step === 3 ? 'w-8 bg-blue-600' : 'w-2 bg-gray-300'}`} />
        </div>
      </div>
    </div>
  )
}

export default Onboarding