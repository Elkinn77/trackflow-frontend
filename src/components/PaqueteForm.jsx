import { useState } from 'react'

/**
 * PaqueteForm — Formulario para registrar nuevos paquetes.
 * Props:
 *   onGuardar(datos) — callback al guardar exitosamente
 */

const FORM_INICIAL = {
  remitente: '',
  destinatario: '',
  origen: '',
  destino: '',
  peso: '',
  dimensiones: '',
}

const ESTADOS_INICIALES = {
  exito: false,
  cargando: false,
  errores: {},
}

export default function PaqueteForm({ onGuardar }) {
  const [form, setForm]   = useState(FORM_INICIAL)
  const [ui, setUi]       = useState(ESTADOS_INICIALES)

  // ─── Validaciones ──────────────────────────────────────────────
  const validar = () => {
    const errores = {}
    if (!form.remitente.trim())     errores.remitente     = 'El remitente es obligatorio'
    if (!form.destinatario.trim())  errores.destinatario  = 'El destinatario es obligatorio'
    if (!form.origen.trim())        errores.origen        = 'El origen es obligatorio'
    if (!form.destino.trim())       errores.destino       = 'El destino es obligatorio'
    if (!form.peso.trim())          errores.peso          = 'El peso es obligatorio'
    if (!form.dimensiones.trim())   errores.dimensiones   = 'Las dimensiones son obligatorias'
    return errores
  }

  // ─── Manejo de cambios ─────────────────────────────────────────
  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    // Limpiar error del campo al escribir
    if (ui.errores[name]) {
      setUi((prev) => ({ ...prev, errores: { ...prev.errores, [name]: undefined } }))
    }
  }

  // ─── Submit ────────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault()
    const errores = validar()
    if (Object.keys(errores).length > 0) {
      setUi((prev) => ({ ...prev, errores }))
      return
    }
    setUi({ exito: false, cargando: true, errores: {} })
    try {
      await onGuardar(form)
      setForm(FORM_INICIAL)
      setUi({ exito: true, cargando: false, errores: {} })
      setTimeout(() => setUi((prev) => ({ ...prev, exito: false })), 3000)
    } catch {
      setUi({ exito: false, cargando: false, errores: { general: 'Error al guardar. Intente de nuevo.' } })
    }
  }

  // ─── Helper: campo con error ───────────────────────────────────
  const FieldError = ({ campo }) =>
    ui.errores[campo]
      ? <p className="mt-1.5 text-xs text-red-400 font-body">{ui.errores[campo]}</p>
      : null

  return (
    <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in-up" noValidate>

      {/* ── Fila: Remitente / Destinatario ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="field-label" htmlFor="remitente">
            Remitente
          </label>
          <input
            id="remitente"
            name="remitente"
            type="text"
            value={form.remitente}
            onChange={handleChange}
            placeholder="Empresa o persona que envía"
            className={`input-field ${ui.errores.remitente ? 'border-red-500/50 focus:border-red-400/60' : ''}`}
          />
          <FieldError campo="remitente" />
        </div>
        <div>
          <label className="field-label" htmlFor="destinatario">
            Destinatario
          </label>
          <input
            id="destinatario"
            name="destinatario"
            type="text"
            value={form.destinatario}
            onChange={handleChange}
            placeholder="Nombre del receptor"
            className={`input-field ${ui.errores.destinatario ? 'border-red-500/50' : ''}`}
          />
          <FieldError campo="destinatario" />
        </div>
      </div>

      {/* ── Fila: Origen / Destino ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="field-label" htmlFor="origen">Ciudad Origen</label>
          <input
            id="origen"
            name="origen"
            type="text"
            value={form.origen}
            onChange={handleChange}
            placeholder="Ej: Bogotá, DC"
            className={`input-field ${ui.errores.origen ? 'border-red-500/50' : ''}`}
          />
          <FieldError campo="origen" />
        </div>
        <div>
          <label className="field-label" htmlFor="destino">Ciudad Destino</label>
          <input
            id="destino"
            name="destino"
            type="text"
            value={form.destino}
            onChange={handleChange}
            placeholder="Ej: Medellín, ANT"
            className={`input-field ${ui.errores.destino ? 'border-red-500/50' : ''}`}
          />
          <FieldError campo="destino" />
        </div>
      </div>

      {/* ── Fila: Peso / Dimensiones ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="field-label" htmlFor="peso">Peso</label>
          <input
            id="peso"
            name="peso"
            type="text"
            value={form.peso}
            onChange={handleChange}
            placeholder="Ej: 2.5 kg"
            className={`input-field ${ui.errores.peso ? 'border-red-500/50' : ''}`}
          />
          <FieldError campo="peso" />
        </div>
        <div>
          <label className="field-label" htmlFor="dimensiones">Dimensiones</label>
          <input
            id="dimensiones"
            name="dimensiones"
            type="text"
            value={form.dimensiones}
            onChange={handleChange}
            placeholder="Ej: 30x20x15 cm"
            className={`input-field ${ui.errores.dimensiones ? 'border-red-500/50' : ''}`}
          />
          <FieldError campo="dimensiones" />
        </div>
      </div>

      {/* ── Error general ── */}
      {ui.errores.general && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 text-sm text-red-400">
          {ui.errores.general}
        </div>
      )}

      {/* ── Éxito ── */}
      {ui.exito && (
        <div className="bg-green-500/10 border border-green-500/20 rounded-xl px-4 py-3 flex items-center gap-3">
          <span className="text-green-400 text-lg">✓</span>
          <div>
            <p className="text-sm font-semibold text-green-400">Paquete registrado</p>
            <p className="text-xs text-green-400/70">Aparece en la tabla con estado Pendiente</p>
          </div>
        </div>
      )}

      {/* ── Acciones ── */}
      <div className="flex items-center gap-3 pt-2">
        <button type="submit" className="btn-primary" disabled={ui.cargando}>
          {ui.cargando ? (
            <span className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Guardando…
            </span>
          ) : (
            '+ Registrar paquete'
          )}
        </button>
        <button
          type="button"
          className="btn-secondary"
          onClick={() => { setForm(FORM_INICIAL); setUi(ESTADOS_INICIALES) }}
        >
          Limpiar
        </button>
      </div>
    </form>
  )
}
