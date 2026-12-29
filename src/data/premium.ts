// Contenido de Tu Caja Premium. Cada beneficio y límite está verificado contra
// la app (SubscriptionScreen, pantallas con candado) y el backend (requirePremium,
// aiRateLimit, streakService, pantryReminderService). Si cambia un límite allí,
// actualízalo aquí.

export type PremiumIconKind = "finno" | "p2p" | "pantry" | "goals" | "transfer" | "streak" | "ai" | "apikey";

export interface PremiumBenefit {
  kind: PremiumIconKind;
  title: string;
  text: string;
  /** Lo que tiene el plan gratis (null = no incluido). */
  free: string | null;
  premium: string;
  /** True si la función aún está desactivada en la app (p. ej. detrás de feature flag). */
  comingSoon?: boolean;
}

export const premiumBenefits: PremiumBenefit[] = [
  {
    kind: "finno",
    title: "Finno sin límites",
    text: "Pregúntale a tu asistente con IA todo lo que necesites sobre tus finanzas, sin quedarte sin mensajes.",
    free: "5 mensajes al día",
    premium: "Ilimitado",
  },
  {
    kind: "p2p",
    title: "Calculadora y rutas P2P",
    text: "Guarda tus rutas con sus comisiones reales, compara cuál te deja más al cambiar de moneda y lleva tu historial de operaciones y tarifas.",
    free: null,
    premium: "Próximamente",
    comingSoon: true,
  },
  {
    kind: "pantry",
    title: "Despensa inteligente",
    text: "Tu Caja predice cuántos días te dura cada producto, te avisa antes de que se acabe, sugiere qué reponer y lee tus facturas del súper.",
    free: "Inventario y cantidades",
    premium: "Días restantes, avisos, sugerencias y escaneo de facturas",
  },
  {
    kind: "goals",
    title: "Metas por quincena",
    text: "Descubre cuánto puedes aportar a tus metas cada quincena según tus ingresos y pagos planificados.",
    free: "Aviso de riesgo",
    premium: "Montos, gráfico de 6 quincenas y ajuste en un toque",
  },
  {
    kind: "transfer",
    title: "Importa y exporta",
    text: "Lleva tus transacciones a Excel o súbelas desde una plantilla, de una cuenta o de todas a la vez.",
    free: null,
    premium: "Excel y plantilla",
  },
  {
    kind: "streak",
    title: "Más protectores de racha",
    text: "Guarda hasta 5 protectores para que un día sin registrar no apague tu fueguito.",
    free: "1 protector",
    premium: "Hasta 5 protectores",
  },
  {
    kind: "ai",
    title: "Conecta tu asistente de IA",
    text: "Vincula Tu Caja con asistentes de IA compatibles y consulta tus finanzas desde tu computadora, aprobando cada conexión con un código.",
    free: null,
    premium: "Conexiones con código de aprobación",
  },
  {
    kind: "apikey",
    title: "API de lectura personal",
    text: "Genera tu propia API key de solo lectura con límite diario a tu medida para consultar tus finanzas vía MCP, terminal (CLI) o scripts propios.",
    free: null,
    premium: "API key personal (MCP/CLI) y cuota diaria",
  },
];

/** Lo que sigue siendo gratis para todos. */
export const freeEssentials = [
  "Cuentas, ingresos y gastos",
  "Presupuestos por categoría",
  "Pagos planificados",
  "Estadísticas y gráficas",
  "Calculadora de divisas",
  "Despensa y lista de compras",
  "Racha diaria",
  "Finno para probar",
];

export const premiumPlans = [
  { name: "Mensual", text: "Facturación mensual, cancela cuando quieras.", badge: null },
  { name: "Anual", text: "Ahorra con el plan anual frente a pagar mes a mes.", badge: "Mejor valor" },
];

export const premiumFaq = [
  {
    q: "¿Puedo usar Tu Caja sin pagar?",
    a: "Sí. Registrar movimientos, presupuestos, pagos planificados, estadísticas, la calculadora de divisas, la despensa y la racha son gratis. Premium suma herramientas para quienes quieren ir más allá.",
  },
  {
    q: "¿Cuánto cuesta?",
    a: "El precio de cada plan se muestra en la app, en la moneda de tu tienda y tu país, antes de confirmar la compra. Pagas con tu cuenta de App Store o Google Play.",
  },
  {
    q: "¿Hay prueba gratuita?",
    a: "Si la tienda ofrece una prueba o un precio de introducción, lo verás junto al precio. Al terminar, la suscripción continúa al precio normal salvo que la canceles al menos 24 horas antes.",
  },
  {
    q: "¿Cómo cancelo?",
    a: "Desde las suscripciones de tu cuenta de App Store o Google Play, o desde la pantalla Premium de la app. Conservas Premium hasta el final del período que ya pagaste.",
  },
  {
    q: "Cambié de teléfono, ¿pierdo Premium?",
    a: "No. Inicia sesión con tu cuenta y toca «Restaurar compras» en la pantalla Premium: tu suscripción vuelve a activarse con la misma cuenta de la tienda.",
  },
  {
    q: "¿Puedo pasar de mensual a anual?",
    a: "Sí, desde la pantalla Premium. Según la tienda, el cambio se aplica al momento o en tu próxima renovación; si es en la renovación, no se te cobra nada hoy.",
  },
];

export const autoRenewDisclosure =
  "El pago se cargará a tu cuenta al confirmar la compra. La suscripción se renueva automáticamente salvo que la canceles al menos 24 horas antes del final del periodo en curso. Puedes gestionarla o cancelarla desde los ajustes de tu cuenta de la tienda.";
