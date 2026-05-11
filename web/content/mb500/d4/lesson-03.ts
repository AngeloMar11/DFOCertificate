import type { Lesson } from '@/types'

const lesson: Lesson = {
  id: 'd4-lesson-03',
  domainId: 'd4',
  title: 'Integración, Batch y Testing',
  order: 3,
  xpReward: 10,
  estimatedMinutes: 10,
  content: [
    {
      type: 'text',
      content: 'D365 F&O soporta múltiples patrones de integración. La elección entre síncrono y asíncrono depende del volumen de datos y el requisito de latencia. Las integraciones síncronas requieren respuesta inmediata (request-response bloqueante). Las asíncronas son no-bloqueantes: el caller envía la solicitud y continúa sin esperar.',
    },
    {
      type: 'tip',
      content: 'Regla rápida para el examen:\n• Near real-time / just-in-time → SÍNCRONO (OData, custom service)\n• Batch periódico / alto volumen → ASÍNCRONO (batch data API, recurring integration)\n• Notificaciones de eventos de negocio → Business Events (asíncrono)\n\nVolúmenes de referencia: OData/Custom service ≈ 5K recs/h, Batch data API ≈ 300K recs/h',
    },
    {
      type: 'code',
      content: '// Estrategias de integración D365 F&O:\n// OData endpoints     → CRUD en tiempo real, ~5K recs/h\n// Custom web service  → lógica de negocio específica, síncrono\n// Batch data API      → alto volumen, asíncrono, ~300K recs/h\n// Business events     → notificaciones cuando ocurren eventos en D365\n//                       → disparados por Power Automate / Logic Apps\n// Recurring data jobs → export/import programados periódicamente\n\n// Para integración SFTP → REST API (no SOAP, no RPC)',
    },
    {
      type: 'text',
      content: 'El SysTest Framework es el sistema de pruebas unitarias de D365 F&O. Las clases de test deben extender SysTestCase y usar atributos para metadatos:\n• SysTestCategory — categoriza el test (equivalente a Test Property)\n• SysTestOwner — propietario del test\n• SysTestPriority — prioridad (entero)\n\nLos tests se ejecutan desde Test Explorer en Visual Studio o desde el menú Dynamics 365.',
    },
    {
      type: 'warning',
      content: 'Business Events son la forma de integrar D365 F&O con Power Automate/Logic Apps cuando se disparan eventos de negocio (como cambio de estado de una orden). Son asíncronos por naturaleza. No confundas con Batch Jobs (que son procesos internos de D365) ni con Periodic Flows (que son flows de Power Automate).',
    },
    {
      type: 'example',
      content: 'Caso de uso por estrategia:\n\n• Gift card POS real-time → Síncrono (OData/Custom service)\n• Clientes del día desde POS enviados al sistema por la noche → Asíncrono (batch)\n• Inventario hourly desde sistema on-premises → Asíncrono (recurring job)\n• Estado de production order → Business Event (trigger)\n• Importar 500K productos desde ERP legacy → Asíncrono (batch data API)\n• Leer stock en tiempo real desde app móvil → Síncrono (OData)',
    },
  ],
  quiz: [
    {
      id: 'd4-l03-q01',
      question: 'Necesitas recomendar integración asíncrona en lugar de síncrona. ¿Para cuál escenario es correcta la integración asíncrona?',
      options: [
        'Cuando se actualiza un producto en D365, una app de terceros debe actualizarse en near real-time',
        'Un sistema on-premises de inventario necesita recibir datos de ventas cada hora',
        'Un workflow de aprobaciones de compra envía información just-in-time a una app de terceros',
        'Un fabricante quiere mover datos de producción a D365 en near real-time',
      ],
      correctIndex: 1,
      explanation: 'Transferencias periódicas (cada hora) son el patrón clásico de integración asíncrona. Los escenarios near real-time y just-in-time son síncronos.',
      difficulty: 'medium',
    },
    {
      id: 'd4-l03-q02',
      question: '¿Para cuál escenario recomiendas integración asíncrona?',
      options: [
        'Rastrear movimientos de inventario desde lectores de código en tiempo real',
        'Asegurar que saldos de gift cards se comuniquen desde POS en near real-time',
        'Todos los datos de nuevos clientes capturados en POS durante el día enviados al sistema',
        'Acceso just-in-time a datos de inventario desde una app SaaS de campo',
      ],
      correctIndex: 2,
      explanation: 'Enviar los datos capturados durante el día (batch diario) es un patrón asíncrono. Near real-time y just-in-time requieren integración síncrona.',
      difficulty: 'medium',
    },
    {
      id: 'd4-l03-q03',
      question: 'Para una integración de procesamiento de fletes, ¿cuáles dos estrategias de integración puedes usar?',
      options: [
        'Custom web service y OData',
        'Batch data API y asynchronous integration',
        'Recurring data job y Entity store',
        'Business event y Power Automate flow',
      ],
      correctIndex: 0,
      explanation: 'Custom web service y OData endpoints son estrategias síncronas válidas para integración de procesamiento de fletes con volúmenes moderados.',
      difficulty: 'medium',
    },
    {
      id: 'd4-l03-q04',
      question: 'Necesitas configurar una integración recurrente para intercambio de archivos con un sistema SFTP. ¿Qué arquitectura de API usas?',
      options: ['REST', 'SOAP', 'RPC', 'JSON'],
      correctIndex: 0,
      explanation: 'REST es el estándar de API recomendado para integraciones de D365 F&O. Los endpoints OData y los custom services usan principios REST.',
      difficulty: 'easy',
    },
    {
      id: 'd4-l03-q05',
      question: 'Necesitas que una integración se dispare cuando un proceso específico inicia. ¿Qué herramienta usas para recuperar el estado de una Production Order?',
      options: ['Batch job', 'Periodic flow', 'Business event', 'Recurring Data Entity export'],
      correctIndex: 2,
      explanation: 'Business Events permiten que D365 F&O dispare flujos en Power Automate cuando ocurren eventos de negocio como cambios de estado de órdenes.',
      difficulty: 'easy',
    },
    {
      id: 'd4-l03-q06',
      question: 'Usas el framework SysTest para crear pruebas unitarias en Visual Studio. ¿Cuáles tres atributos puedes usar en la clase de test?',
      options: [
        'Test Property (SysTestCategory)',
        'EntryPoint (SysEntryPoint)',
        'Owner (SysTestOwner)',
        'Priority (SysTestPriority)',
      ],
      correctIndex: 0,
      explanation: 'SysTest soporta SysTestCategory (Test Property), SysTestOwner (Owner) y SysTestPriority (Priority). EntryPoint no es un atributo de SysTest.',
      difficulty: 'medium',
    },
    {
      id: 'd4-l03-q07',
      question: 'Necesitas testear un workflow en UAT. Debes asegurarte que un usuario específico solo pueda aprobar requisiciones en un estado específico. ¿Qué dos opciones configuras?',
      options: [
        'Conditional decision y Approval process',
        'Manual task y Automated task',
        'Manual decision y Conditional decision',
        'Approval process y Manual decision',
      ],
      correctIndex: 0,
      explanation: 'Conditional decision permite branching basado en condiciones de datos. Approval process define approvers con condiciones sobre el alcance de su aprobación.',
      difficulty: 'medium',
    },
    {
      id: 'd4-l03-q08',
      question: '¿Cuál es la diferencia entre OData endpoints y Batch Data API en términos de volumen y latencia?',
      options: [
        'OData = alto volumen (300K recs/h), asíncrono; Batch = bajo volumen, síncrono',
        'Son equivalentes en volumen y solo difieren en el protocolo',
        'OData = bajo-medio volumen (~5K recs/h), síncrono; Batch Data API = alto volumen (~300K recs/h), asíncrono',
        'OData solo funciona en producción; Batch Data API solo en ambientes sandbox',
      ],
      correctIndex: 2,
      explanation: 'OData es síncrono con capacidad de ~5K recs/h, ideal para CRUD en tiempo real. Batch Data API es asíncrono con ~300K recs/h, ideal para transferencias masivas.',
      difficulty: 'medium',
    },
  ],
}

export default lesson
