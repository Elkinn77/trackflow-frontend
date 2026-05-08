import axios from 'axios'
import { mockPaquetes } from '../data/mockData'

/**
 * paquetesService.js
 * Capa de servicios para operaciones CRUD de paquetes.
 * Actualmente usa datos mock con promesas simuladas.
 * Cuando haya backend, reemplaza las funciones con llamadas reales a axios.
 */

// Instancia base de axios (lista para conectar a un backend real)
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
})

// Interceptor para manejar errores globalmente
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.warn('[TrackFlow API]', error.message)
    return Promise.reject(error)
  }
)

// ─── Simula delay de red ───────────────────────────────────────────
const delay = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms))

// ─── Operaciones mock ──────────────────────────────────────────────

/**
 * Obtiene todos los paquetes
 */
export const obtenerPaquetes = async () => {
  await delay()
  return [...mockPaquetes]
}

/**
 * Busca un paquete por número de guía
 * @param {string} guia - Número de guía
 */
export const buscarPorGuia = async (guia) => {
  await delay(600)
  const paquete = mockPaquetes.find(
    (p) => p.guia.toLowerCase() === guia.toLowerCase()
  )
  if (!paquete) throw new Error('Paquete no encontrado')
  return paquete
}

/**
 * Registra un nuevo paquete
 * @param {object} datos - Datos del formulario
 */
export const registrarPaquete = async (datos) => {
  await delay(700)
  const nuevo = {
    id: Date.now(),
    guia: `TRK-${String(Date.now()).slice(-4)}-2024`,
    estado: 'Pendiente',
    ultimaActualizacion: new Date().toLocaleString('es-CO'),
    repartidor: null,
    ubicacion: { lat: 4.711, lng: -74.0721 },
    ...datos,
  }
  return nuevo
}

/**
 * Actualiza el estado de un paquete
 * @param {number} id - ID del paquete
 * @param {string} nuevoEstado - Nuevo estado
 */
export const actualizarEstado = async (id, nuevoEstado) => {
  await delay(300)
  return { id, estado: nuevoEstado, ultimaActualizacion: new Date().toLocaleString('es-CO') }
}

export default api
