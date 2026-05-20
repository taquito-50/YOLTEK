function Chip({ label, selected = false, onClick, as = 'button', color = '#00CA72' }) {
  const baseClass =
    'rounded-full border px-4 py-2 text-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6161FF]/30'
  const selectedClass = selected
    ? 'border-2 border-[#6161FF] bg-[#eef0ff] text-[#2b2b6b]'
    : 'border border-gray-300 bg-white text-gray-700 hover:border-[#6161FF]/60 hover:shadow-sm'
  const icon = (
    <span
      aria-hidden="true"
      className="h-5 w-5 shrink-0 rounded-md"
      style={{ backgroundColor: color }}
    />
  )

  if (as === 'div') {
    return (
      <div className={`inline-flex items-center gap-2 ${baseClass} ${selectedClass}`}>
        {icon}
        <span>{label}</span>
      </div>
    )
  }

  return (
    <button type="button" onClick={onClick} className={`inline-flex items-center gap-2 ${baseClass} ${selectedClass}`}>
      {icon}
      <span>{label}</span>
    </button>
  )
}

export default Chip