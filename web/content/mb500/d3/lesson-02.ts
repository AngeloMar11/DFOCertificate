import type { Lesson } from '@/types'

const lesson: Lesson = {
  id: 'd3-lesson-02',
  domainId: 'd3',
  title: 'Formularios y Patrones de UI',
  order: 2,
  xpReward: 10,
  estimatedMinutes: 9,
  content: [
    {
      type: 'text',
      content: 'Los formularios de D365 F&O siguen patrones de diseño predefinidos (form patterns) que garantizan consistencia en la UI y facilitan el mantenimiento. Cada patrón define la estructura permitida de controles dentro del formulario. Microsoft valida el uso de patrones durante la compilación.',
    },
    {
      type: 'tip',
      content: 'Patrones más comunes en el examen MB-500:\n• List Page — lista de registros con FactBox y ActionPane, optimizada para navegar\n• Simple List — lista simple de datos de referencia (sin detalles)\n• Details Master — formulario maestro con tabla de detalles\n• Operational Workspace — workspace con tabs verticales y KPIs\n• Table of Contents — navegación multi-sección con índice',
    },
    {
      type: 'code',
      content: '// Aplicar un patrón en el diseñador de formularios:\n// 1. Abre el formulario en Application Explorer\n// 2. Ve al nodo raíz del formulario → Properties\n// 3. Cambia la propiedad Pattern = [patrón deseado]\n// — ó —\n// 1. Clic derecho en el nodo raíz → Apply pattern\n// 2. Selecciona el patrón de la lista\n\n// Tabs verticales → requiere Operational Workspace pattern\n// FactBox para datos relacionados → requiere List Page o Details Master\n// Lista simple sin detalles → Simple List pattern',
    },
    {
      type: 'text',
      content: 'Las extensiones de formulario (form extensions) permiten agregar campos, grupos, tabs y botones a formularios estándar sin modificar el código fuente. Se crean en AOT → User Interface → Forms → [formulario base] → Create Extension. La extensión agrega controles y data sources; la lógica se implementa en una clase de extensión con CoC.',
    },
    {
      type: 'warning',
      content: 'Para agregar un botón que ejecute un reporte: usa un Output Menu Item (no Display, no Action). Display = formularios, Output = reportes, Action = clases/servicios. Configurar el tipo incorrecto resulta en que el botón no encuentre el objeto destino.',
    },
    {
      type: 'text',
      content: 'Los filtros disponibles en formularios D365 F&O incluyen:\n• QuickFilter — búsqueda de texto simple en una columna\n• Grid Column Filtering — filtro por columna en el grid\n• Filter Pane — panel lateral con múltiples criterios\n• Advanced Filter — diálogo con criterios complejos y rangos\n\nPara formularios de facturas vencidas (Vendor Past Due), los filtros por fecha y monto requieren Advanced Filter o Filter Pane.',
    },
    {
      type: 'example',
      content: 'Form pattern por caso de uso:\n\nMantener lista de códigos de exclusión de vendors → Simple List\nVer clientes con detalles de sus pedidos → Details Master  \nBuscar y accionar sobre pedidos de compra → List Page\nVer KPIs del almacén con lista filtrada → Operational Workspace\nConfigurar múltiples secciones de parámetros → Table of Contents',
    },
  ],
  quiz: [
    {
      id: 'd3-l02-q01',
      question: 'Necesitas aplicar un patrón a un formulario de lista de exclusión de vendors. Los registros son datos de referencia simples. ¿Qué patrón usas?',
      options: ['List Page', 'Simple List', 'List View', 'Workspace'],
      correctIndex: 1,
      explanation: 'Simple List es el patrón para mantener listas de datos de referencia sencillos sin el ActionPane complejo de List Page.',
      difficulty: 'medium',
    },
    {
      id: 'd3-l02-q02',
      question: 'Un formulario muestra registros de clientes usando un control listpage. Necesitas agregar información de totales de venta relacionados al cliente seleccionado. ¿Qué agregas?',
      options: ['Un QuickFilter', 'Un FactBox', 'Un external feed', 'Un tile'],
      correctIndex: 1,
      explanation: 'Los FactBoxes se ubican en el lado derecho de los formularios List Page y muestran datos relacionados del registro activo.',
      difficulty: 'easy',
    },
    {
      id: 'd3-l02-q03',
      question: 'Creas un formulario nuevo y necesitas mostrar tabs con alineación vertical. Solución: Aplicar el patrón Operational Workspaces. ¿Cumple el objetivo?',
      options: ['Sí', 'No'],
      correctIndex: 0,
      explanation: 'Operational Workspace soporta el subpatrón tabbed-list que permite alineación vertical de tabs.',
      difficulty: 'medium',
    },
    {
      id: 'd3-l02-q04',
      question: 'Creas un formulario nuevo y necesitas mostrar tabs con alineación vertical. Solución: Aplicar el patrón Simple List. ¿Cumple el objetivo?',
      options: ['Sí', 'No'],
      correctIndex: 1,
      explanation: 'Simple List no soporta alineación vertical de tabs. Para tabs verticales debes usar Operational Workspace con el subpatrón tabbed list.',
      difficulty: 'medium',
    },
    {
      id: 'd3-l02-q05',
      question: 'Necesitas configurar filtros para el formulario Vendor Past Due Invoices (fechas y montos). ¿Cuáles dos tipos de filtro puedes usar?',
      options: ['QuickFilter y Grid Column Filtering', 'Advanced Filter y Filter Pane', 'QuickFilter y Filter Pane', 'Grid Column Filtering y Advanced Filter'],
      correctIndex: 1,
      explanation: 'Advanced Filter y Filter Pane soportan criterios complejos como rangos de fecha y comparaciones de montos. QuickFilter solo hace búsqueda de texto simple.',
      difficulty: 'easy',
    },
    {
      id: 'd3-l02-q06',
      question: 'Desarrollas un formulario y necesitas agregar un botón que permita a los usuarios ejecutar un reporte. Solución: Crear un output menu item, agregarlo al botón y vincularlo al reporte. ¿Cumple el objetivo?',
      options: ['Sí', 'No'],
      correctIndex: 0,
      explanation: 'Output menu items están diseñados específicamente para ejecutar reportes. Es la solución correcta para un botón de reporte en un formulario.',
      difficulty: 'easy',
    },
    {
      id: 'd3-l02-q07',
      question: 'Necesitas agregar un campo al formulario SalesTable usando una extensión. Solución: Navegar a la sección de formularios del AOT para SalesTable y crear una extensión. ¿Cumple el objetivo?',
      options: ['Sí', 'No'],
      correctIndex: 0,
      explanation: 'Navegar al formulario en el AOT y crear una extensión es el procedimiento correcto para extender un formulario estándar.',
      difficulty: 'easy',
    },
    {
      id: 'd3-l02-q08',
      question: 'Necesitas agregar al formulario SalesTable un campo usando extensión. Solución: Navegar al nodo del formulario y modificarlo directamente (overlayering). ¿Cumple el objetivo?',
      options: ['Sí', 'No'],
      correctIndex: 1,
      explanation: 'Modificar directamente (overlayering) el formulario base no es compatible con el modelo de extensibilidad de D365 F&O. Siempre se debe crear una extensión.',
      difficulty: 'easy',
    },
  ],
}

export default lesson
