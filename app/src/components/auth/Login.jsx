import { useSignIn, useSignUp, useClerk } from '@clerk/clerk-react'
import { useState } from 'react'

function Login({ onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [code, setCode] = useState('')
  const [pendingVerification, setPendingVerification] = useState(false)
  
  const { signIn } = useSignIn()
  const { signUp } = useSignUp()
  const { user, openSignIn } = useClerk()

  const handleGoogleLogin = async () => {
    await openSignIn()
    // Esperar a que el usuario complete el login
    const checkUser = setInterval(() => {
      if (user) {
        clearInterval(checkUser)
        onLoginSuccess()
      }
    }, 1000)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (isLogin) {
      try {
        const result = await signIn.create({ identifier: email, password })
        if (result.status === 'complete') onLoginSuccess()
      } catch (err) {
        alert('Error: ' + (err.errors?.[0]?.message || 'Credenciales incorrectas'))
      }
    } else {
      try {
        await signUp.create({ emailAddress: email, password })
        setPendingVerification(true)
      } catch (err) {
        alert('Error: ' + (err.errors?.[0]?.message))
      }
    }
  }

  const handleVerify = async (e) => {
    e.preventDefault()
    try {
      const result = await signUp.attemptEmailAddressVerification({ code })
      if (result.status === 'complete') onLoginSuccess()
    } catch (err) {
      alert('Código incorrecto')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center px-4 py-8">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-blue-100 p-6 sm:p-8">
        
        <div className="text-center mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-blue-600">YOLTEK-ASSISTAND</h1>
          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            {isLogin ? 'Inicia sesión en tu cuenta' : 'Crea una cuenta nueva'}
          </p>
        </div>

        {/* Botón Google */}
        <button
          onClick={handleGoogleLogin}
          className="w-full mb-4 flex items-center justify-center gap-2 border border-gray-300 rounded-lg py-2 sm:py-3 hover:bg-blue-50 hover:border-blue-300 transition"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          <span className="text-sm sm:text-base">Continuar con Google</span>
        </button>

        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-300"></div></div>
          <div className="relative flex justify-center text-sm"><span className="px-2 bg-white text-gray-500">o</span></div>
        </div>

        {!pendingVerification ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input type="email" placeholder="Correo electrónico" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <input type="password" placeholder="Contraseña" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
              {isLogin ? 'Iniciar sesión' : 'Registrarse'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerify} className="space-y-4">
            <input type="text" placeholder="Código de verificación" className="w-full px-4 py-2 border border-gray-300 rounded-lg" value={code} onChange={(e) => setCode(e.target.value)} required />
            <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold">Verificar</button>
          </form>
        )}

        <div className="text-center mt-6">
          <button onClick={() => setIsLogin(!isLogin)} className="text-blue-600 hover:text-blue-700 text-sm">
            {isLogin ? '¿No tienes cuenta? Regístrate' : '¿Ya tienes cuenta? Inicia sesión'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Login