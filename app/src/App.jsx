import { useState, useEffect } from 'react'
import { useUser, useClerk } from '@clerk/clerk-react'
import Landing from './components/landing/Landing'
import Onboarding from './components/onboarding/Onboarding'
import Login from './components/auth/Login'
import Dashboard from './components/dashboard/Dashboard'

function App() {
  const { isSignedIn, user } = useUser()
  const { signOut } = useClerk()
  const [step, setStep] = useState('landing')

  useEffect(() => {
    const onboardingDone = localStorage.getItem('yoltek-onboarding')
    if (onboardingDone && !isSignedIn) {
      setStep('login')
    } else if (onboardingDone && isSignedIn) {
      setStep('dashboard')
    }
  }, [isSignedIn])

  const handleStart = () => {
    const onboardingDone = localStorage.getItem('yoltek-onboarding')
    if (onboardingDone) {
      setStep('login')
    } else {
      setStep('onboarding')
    }
  }

  const handleOnboardingComplete = () => {
    setStep('login')
  }

  const handleLoginSuccess = () => {
    setStep('dashboard')
  }

  const handleLogout = () => {
    signOut()
    setStep('landing')
    localStorage.removeItem('yoltek-onboarding')
  }

  if (step === 'landing') return <Landing onStart={handleStart} />
  if (step === 'onboarding') return <Onboarding onComplete={handleOnboardingComplete} />
  if (step === 'login') return <Login onLoginSuccess={handleLoginSuccess} />
  if (step === 'dashboard' && isSignedIn) return <Dashboard user={user} onLogout={handleLogout} />
  if (step === 'dashboard' && !isSignedIn) return <Login onLoginSuccess={handleLoginSuccess} />

  return <Landing onStart={handleStart} />
}

export default App