function PrimaryButton({ children, className = '', ...props }) {
  return (
    <button
      className={`rounded-full bg-[#6161FF] px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#5353f0] hover:shadow-lg hover:shadow-[#6161FF]/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6161FF] focus-visible:ring-offset-2 ${className}`}
      {...props}
    >
      <span className="inline-flex items-center gap-2">
        {children}
        <span aria-hidden="true">→</span>
      </span>
    </button>
  )
}

export default PrimaryButton