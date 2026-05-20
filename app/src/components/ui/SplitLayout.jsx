import Logo from './Logo'

function SplitLayout({ left, rightTitle, rightSubtitle, rightIllustration }) {
  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      <section className="flex items-center justify-center bg-white px-6 py-10">
        <div className="w-full max-w-md">{left}</div>
      </section>
      <aside className="hidden items-center justify-center bg-[#6161FF] p-10 text-white lg:flex">
        <div className="w-full max-w-md">
          <Logo compact light />
          <h2 className="mt-8 text-3xl font-bold leading-tight">{rightTitle}</h2>
          <p className="mt-3 text-white/90">{rightSubtitle}</p>
          <div className="mt-8 rounded-3xl bg-white/10 p-4">{rightIllustration}</div>
        </div>
      </aside>
    </div>
  )
}

export default SplitLayout