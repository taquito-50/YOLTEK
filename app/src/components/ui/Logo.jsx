function Logo({ compact = false, light = false }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className="h-8 w-8 rounded-xl bg-gradient-to-br from-[#6161FF] to-[#00D2D3] shadow-sm"
        aria-hidden="true"
      >
        <div className="ml-[6px] mt-[6px] h-3.5 w-3.5 rounded-md bg-white/75" />
      </div>
      {!compact && (
        <span className={`text-lg font-extrabold tracking-tight ${light ? 'text-white' : 'text-[#1F2937]'}`}>
          YOLTEK-ASSISTANT
        </span>
      )}
    </div>
  )
}

export default Logo