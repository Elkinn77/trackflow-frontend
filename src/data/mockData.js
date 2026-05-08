/**
 * mockData.js — Datos de prueba para TrackFlow
 * Centraliza toda la información mock usada en la app.
 */

// ─── Paquetes ──────────────────────────────────────────────────────
export const mockPaquetes = [
  {
    id: 1,
    guia: 'TRK-001-2024',
    remitente: 'Almacenes Éxito S.A.',
    destinatario: 'Carlos Mendoza Ríos',
    peso: '2.5 kg',
    dimensiones: '30x20x15 cm',
    estado: 'En ruta',
    origen: 'Bogotá, DC',
    destino: 'Medellín, ANT',
    ultimaActualizacion: '2024-03-15 10:30',
    repartidor: 'Diego Ramírez',
    ubicacion: { lat: 4.711, lng: -74.0721 },
  },
  {
    id: 2,
    guia: 'TRK-002-2024',
    remitente: 'Tech Store Colombia',
    destinatario: 'Laura Gómez Peña',
    peso: '0.8 kg',
    dimensiones: '20x15x10 cm',
    estado: 'Pendiente',
    origen: 'Bogotá, DC',
    destino: 'Cali, VAC',
    ultimaActualizacion: '2024-03-15 08:00',
    repartidor: null,
    ubicacion: { lat: 4.598, lng: -74.076 },
  },
  {
    id: 3,
    guia: 'TRK-003-2024',
    remitente: 'Farmacia Cruz Verde',
    destinatario: 'Andrés Torres Villa',
    peso: '0.3 kg',
    dimensiones: '15x10x8 cm',
    estado: 'Entregado',
    origen: 'Medellín, ANT',
    destino: 'Bogotá, DC',
    ultimaActualizacion: '2024-03-14 16:45',
    repartidor: 'María Londoño',
    ubicacion: { lat: 6.2442, lng: -75.5812 },
  },
  {
    id: 4,
    guia: 'TRK-004-2024',
    remitente: 'Moda & Estilo',
    destinatario: 'Valentina Ruiz Castro',
    peso: '1.2 kg',
    dimensiones: '40x30x10 cm',
    estado: 'En ruta',
    origen: 'Cali, VAC',
    destino: 'Barranquilla, ATL',
    ultimaActualizacion: '2024-03-15 11:15',
    repartidor: 'Pedro Suárez',
    ubicacion: { lat: 3.4516, lng: -76.532 },
  },
  {
    id: 5,
    guia: 'TRK-005-2024',
    remitente: 'Distribuidora Norte',
    destinatario: 'Sebastián Herrera Díaz',
    peso: '5.0 kg',
    dimensiones: '50x40x30 cm',
    estado: 'Pendiente',
    origen: 'Barranquilla, ATL',
    destino: 'Cartagena, BOL',
    ultimaActualizacion: '2024-03-15 07:30',
    repartidor: null,
    ubicacion: { lat: 10.9685, lng: -74.7813 },
  },
]

// ─── Repartidores ──────────────────────────────────────────────────
export const mockRepartidores = [
  {
    id: 1,
    nombre: 'Diego Ramírez',
    vehiculo: 'Moto · KLM-234',
    paquetesActivos: 3,
    estado: 'Activo',
    ubicacion: { lat: 4.711, lng: -74.0721 },
    zona: 'Bogotá Norte',
    avatar: '🏍️',
  },
  {
    id: 2,
    nombre: 'María Londoño',
    vehiculo: 'Camioneta · ABC-567',
    paquetesActivos: 5,
    estado: 'Activo',
    ubicacion: { lat: 6.2442, lng: -75.5812 },
    zona: 'Medellín Centro',
    avatar: '🚐',
  },
  {
    id: 3,
    nombre: 'Pedro Suárez',
    vehiculo: 'Moto · XYZ-890',
    paquetesActivos: 2,
    estado: 'Activo',
    ubicacion: { lat: 3.4516, lng: -76.532 },
    zona: 'Cali Sur',
    avatar: '🏍️',
  },
  {
    id: 4,
    nombre: 'Lucía Martínez',
    vehiculo: 'Bicicleta eléctrica',
    paquetesActivos: 4,
    estado: 'En pausa',
    ubicacion: { lat: 10.9685, lng: -74.7813 },
    zona: 'Barranquilla',
    avatar: '🚲',
  },
  {
    id: 5,
    nombre: 'Carlos Vásquez',
    vehiculo: 'Camión · TRF-112',
    paquetesActivos: 8,
    estado: 'Activo',
    ubicacion: { lat: 10.391, lng: -75.4794 },
    zona: 'Cartagena',
    avatar: '🚛',
  },
]

// ─── Historial de estados (para el timeline de rastreo) ────────────
export const mockHistorial = [
  {
    estado: 'Pedido recibido',
    descripcion: 'El paquete fue registrado en el sistema.',
    fecha: '2024-03-13 09:00',
    completado: true,
  },
  {
    estado: 'En bodega',
    descripcion: 'El paquete está siendo procesado en bodega.',
    fecha: '2024-03-14 07:30',
    completado: true,
  },
  {
    estado: 'En ruta',
    descripcion: 'El paquete está en camino con el repartidor.',
    fecha: '2024-03-15 10:30',
    completado: true,
    activo: true,
  },
  {
    estado: 'Entregado',
    descripcion: 'El paquete llegó a su destino.',
    fecha: '—',
    completado: false,
  },
]

// ─── Estadísticas del dashboard ────────────────────────────────────
export const mockStats = {
  totalPaquetes: 248,
  enRuta: 87,
  entregados: 141,
  pendientes: 20,
  eficiencia: '94.2%',
}
