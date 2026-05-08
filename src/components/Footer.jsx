/**
 * Footer — Pie de página de TrackFlow.
 */
export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">

          {/* Marca */}
          <div className="flex items-center gap-2">
            <div
              className="w-6 h-6 rounded-md flex items-center justify-center text-xs font-black text-white"
              style={{ background: 'linear-gradient(135deg, #f97316, #ea580c)' }}
            >
              T
            </div>
            <span className="font-display font-semibold text-sm text-slate-400">
              Track<span className="text-accent-orange">Flow</span>
            </span>
          </div>

          {/* Info */}
          <p className="text-xs text-slate-600 font-mono text-center">
            Sistema de logística · Mock data · Sin backend · v1.0.0
          </p>

          {/* Estado sistema */}
          <div className="flex items-center gap-2 text-xs text-slate-600 font-mono">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500" />
            </span>
            Todos los sistemas operativos
          </div>
        </div>
      </div>
    </footer>
  )
}
