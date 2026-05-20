function Checkbox({ label, checked = false, onChange }) {
  return (
    <label
      className={`flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-sm transition-all ${
        checked
          ? 'border-2 border-[#6161FF] bg-[#eef0ff] text-[#2b2b6b]'
          : 'border border-gray-300 bg-white text-gray-700 hover:border-[#6161FF]/60'
      }`}
    >
      <span
        className={`flex h-5 w-5 items-center justify-center rounded-md border ${
          checked ? 'border-[#6161FF] bg-[#6161FF] text-white' : 'border-gray-400 bg-white'
        }`}
        aria-hidden="true"
      >
        {checked ? '✓' : ''}
      </span>
      <input type="checkbox" checked={checked} onChange={onChange} className="sr-only" />
      <span>{label}</span>
    </label>
  )
}

export default Checkbox