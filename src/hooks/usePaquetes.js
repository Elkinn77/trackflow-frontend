import { useState, useEffect, useCallback } from 'react'
import { obtenerPaquetes, registrarPaquete, actualizarEstado } from '../services/paquetesService'

/**
 * usePaquetes — Hook personalizado para gestión de paquetes.
 * Encapsula: estado, carga, errores y operaciones CRUD.
 */
export function usePaquetes() {
  const [paquetes, setPaquetes]   = useState([])
  const [cargando, setCargando]   = useState(true)
  const [error, setError]         = useState(null)

  // ─── Cargar paquetes al montar ───────────────────────────────────
  const cargarPaquetes = useCallback(async () => {
    setCargando(true)
    setError(null)
    try {
      const datos = await obtenerPaquetes()
      setPaquetes(datos)
    } catch (e) {
      setError(e.message)
    } finally {
      setCargando(false)
    }
  }, [])

  useEffect(() => { cargarPaquetes() }, [cargarPaquetes])

  // ─── Agregar paquete ─────────────────────────────────────────────
  const agregarPaquete = useCallback(async (datos) => {
    const nuevo = await registrarPaquete(datos)
    setPaquetes((prev) => [nuevo, ...prev])
    return nuevo
  }, [])

  // ─── Cambiar estado ──────────────────────────────────────────────
  const cambiarEstado = useCallback(async (id, nuevoEstado) => {
    const resultado = await actualizarEstado(id, nuevoEstado)
    setPaquetes((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, estado: resultado.estado, ultimaActualizacion: resultado.ultimaActualizacion }
          : p
      )
    )
  }, [])

  // ─── Estadísticas derivadas ──────────────────────────────────────
  const stats = {
    total: paquetes.length,
    pendientes: paquetes.filter((p) => p.estado === 'Pendiente').length,
    enRuta: paquetes.filter((p) => p.estado === 'En ruta').length,
    entregados: paquetes.filter((p) => p.estado === 'Entregado').length,
  }

  return {
    paquetes,
    cargando,
    error,
    stats,
    agregarPaquete,
    cambiarEstado,
    recargar: cargarPaquetes,
  }
}
