export const ORDER_STATUSES = [
  'SOLICITADO',
  'CONFIRMADO',
  'EN_PREPARACION',
  'ENVIADO',
  'ENTREGADO',
  'CANCELADO',
] as const

export type OrderStatus = (typeof ORDER_STATUSES)[number]

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  SOLICITADO: 'Solicitado',
  CONFIRMADO: 'Pago verificado',
  EN_PREPARACION: 'En preparación',
  ENVIADO: 'Enviado',
  ENTREGADO: 'Entregado',
  CANCELADO: 'Cancelado',
}

export const ORDER_STATUS_STYLES: Record<OrderStatus, string> = {
  SOLICITADO: 'bg-amber-50 border-amber-200 text-amber-800',
  CONFIRMADO: 'bg-sky-50 border-sky-200 text-sky-700',
  EN_PREPARACION: 'bg-violet-50 border-violet-200 text-violet-700',
  ENVIADO: 'bg-rose-50 border-rose-200 text-rose-700',
  ENTREGADO: 'bg-emerald-50 border-emerald-200 text-emerald-700',
  CANCELADO: 'bg-red-50 border-red-200 text-red-700',
}

export function orderStatusLabel(status: string): string {
  return ORDER_STATUS_LABELS[status as OrderStatus] ?? status
}

export function orderStatusStyle(status: string): string {
  return ORDER_STATUS_STYLES[status as OrderStatus] ?? 'bg-black/5 border-black/10 text-black/60'
}

export function orderStatusPipeline(current: string): OrderStatus[] {
  const order = ORDER_STATUSES.filter(
    (status): status is Exclude<OrderStatus, 'CANCELADO'> => status !== 'CANCELADO'
  )
  const idx = order.indexOf(current as (typeof order)[number])
  if (idx === -1) return []
  return order.slice(0, idx + 1)
}
