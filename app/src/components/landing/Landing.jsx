function Landing({ onStart }) {
  return (
    <div className="min-h-screen bg-white">
      {/* Header - Responsive */}
      <div className="border-b border-blue-100 px-4 sm:px-8 py-4 sm:py-5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <h1 className="text-xl sm:text-2xl font-bold text-blue-600">YOLTEK-ASSISTAND</h1>
          <button 
            onClick={onStart}
            className="bg-blue-600 text-white px-4 sm:px-5 py-2 rounded-lg hover:bg-blue-700 font-medium w-full sm:w-auto"
          >
            Empezar ahora →
          </button>
        </div>
      </div>

      {/* Hero - Responsive */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-20 text-center">
        <h1 className="text-3xl sm:text-5xl font-bold text-gray-900 mb-4">
          Trabaja más inteligente con la{' '}
          <span className="text-blue-600">#1 en gestión de tareas</span>
        </h1>
        <p className="text-base sm:text-xl text-gray-600 mb-8 px-4">
          Planifica, gestiona y haz el seguimiento de todos tus proyectos en una sola plataforma.
        </p>
        
        {/* Grid responsivo: 1 columna en móvil, 2 en tablet, 5 en desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 max-w-5xl mx-auto mb-10">
          {[
            '✅ Gestión de tareas',
            '📊 Gestión de proyectos',
            '📋 Tareas y pendientes',
            '⏱️ Seguimiento del tiempo',
            '🎯 Objetivos y estrategia',
            '🏢 Operaciones comerciales',
            '🤝 Proyectos de clientes',
            '📦 Gestión de recursos',
            '👥 Herramientas de colaboración',
            '✨ Haz tus propias creaciones'
          ].map((item, i) => (
            <div key={i} className="text-left p-2 sm:p-3 border border-blue-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition cursor-pointer">
              <span className="text-xs sm:text-sm text-gray-700">{item}</span>
            </div>
          ))}
        </div>

        <button 
          onClick={onStart}
          className="bg-blue-600 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-lg text-base sm:text-lg font-semibold hover:bg-blue-700"
        >
          Empezar ahora →
        </button>
        <p className="mt-4 text-gray-500 text-sm sm:text-base">Gratis para siempre. Sin tarjeta de crédito.</p>
        <p className="mt-6 sm:mt-8 text-gray-400 text-xs sm:text-sm">
          Con la confianza de más de 250.000 clientes de todo el mundo
        </p>
      </div>
    </div>
  )
}

export default Landing