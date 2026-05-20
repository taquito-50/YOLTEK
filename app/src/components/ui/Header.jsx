import { Link } from 'react-router-dom'
import Logo from './Logo'
import PrimaryButton from './PrimaryButton'

function Header() {
  return (
    <header className="border-b border-gray-100 bg-white">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/">
          <Logo />
        </Link>
        <div className="flex items-center gap-3">
          <span className="hidden text-sm text-gray-500 lg:inline">ES</span>
          <a
            className="hidden rounded-full border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-[#6161FF] hover:text-[#6161FF] sm:inline-block"
            href="#"
          >
            Comunícate con ventas
          </a>
          <Link to="/login">
            <PrimaryButton className="px-5 py-2.5 text-sm">Empezar ahora</PrimaryButton>
          </Link>
        </div>
      </div>
    </header>
  )
}

export default Header