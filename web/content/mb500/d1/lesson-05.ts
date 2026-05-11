import type { Lesson } from '@/types'

const lesson: Lesson = {
  id: 'd1-lesson-05',
  domainId: 'd1',
  title: 'Principios de diseño de soluciones en D365',
  order: 5,
  xpReward: 10,
  estimatedMinutes: 10,
  content: [
    {
      type: 'text',
      content: 'Un buen diseño de soluciones en D365 F&O determina si el proyecto es mantenible, actualizable y escalable. Los principios fundamentales giran en torno a la extensibilidad, la separación de responsabilidades y la mínima desviación del estándar.',
    },
    {
      type: 'tip',
      content: 'Regla de oro: antes de personalizar, pregúntate si el estándar de D365 ya cubre el requerimiento. El 80% de las necesidades están cubiertas por configuración, no por código.',
    },
    {
      type: 'text',
      content: 'El proceso de diseño de soluciones sigue esta jerarquía de opciones (de preferencia):',
    },
    {
      type: 'code',
      content: '// Jerarquía de opciones (siempre preferir la más alta)\n// 1. Configuración estándar\n//    → Parámetros, grupos, reglas de negocio en UI\n//    → Cero código, cero riesgo de rotura en actualizaciones\n\n// 2. Extensión sin código\n//    → Power Automate, Business Events, Alertas\n//    → Bajo acoplamiento, fácil mantenimiento\n\n// 3. Extensión con código (CoC / Event handlers)\n//    → X++ en tu modelo, sin tocar el estándar\n//    → Requiere testing riguroso\n\n// 4. ISV solutions\n//    → Paquetes de terceros certificados por Microsoft\n//    → Evalúa actualizabilidad antes de adoptar\n\n// EVITAR: Modificaciones directas al código estándar (overlayering)',
    },
    {
      type: 'text',
      content: 'Para modelar procesos de negocio, D365 usa el Business Process Modeler (BPM) en LCS. Los procesos documentados en BPM sirven como base para el análisis de gaps, las pruebas de aceptación (UAT) y la documentación funcional.',
    },
    {
      type: 'example',
      content: 'Escenario típico de diseño:\nRequerimiento: "Cuando se confirma una orden de venta, enviar un email al almacén con el picking list."\n\nSolución correcta: Business Event "Sales order confirmed" → Power Automate → Email.\nSolución incorrecta: Modificar el método confirmSalesOrder() con un SMTP directo en X++.',
    },
    {
      type: 'warning',
      content: 'Las integraciones de datos deben usar Data Entities, no acceso directo a tablas. Las Data Entities son la capa de abstracción diseñada para integraciones y son más estables entre versiones.',
    },
  ],
  quiz: [
    {
      id: 'd1-l05-q01',
      question: '¿Cuál es la primera opción a evaluar antes de escribir código personalizado en D365 F&O?',
      options: [
        'Crear una extensión de clase con Chain of Command',
        'Verificar si el requerimiento se cubre con configuración estándar',
        'Instalar un ISV solution del marketplace',
        'Crear una Data Entity personalizada',
      ],
      correctIndex: 1,
      explanation: 'La jerarquía de diseño siempre empieza por la configuración estándar. El código personalizado es el último recurso porque incrementa el riesgo de problemas en actualizaciones y el costo de mantenimiento.',
      difficulty: 'easy',
    },
    {
      id: 'd1-l05-q02',
      question: '¿Qué herramienta de LCS se usa para documentar y modelar procesos de negocio?',
      options: [
        'Asset Library',
        'Diagnostic Portal',
        'Business Process Modeler (BPM)',
        'Environment Manager',
      ],
      correctIndex: 2,
      explanation: 'El Business Process Modeler (BPM) en LCS es la herramienta para documentar procesos de negocio. Sirve como base para análisis de gaps, UAT y documentación funcional del proyecto.',
      difficulty: 'medium',
    },
    {
      id: 'd1-l05-q03',
      question: '¿Qué capa de abstracción debe usarse para integraciones de datos con sistemas externos?',
      options: [
        'Acceso directo a tablas SQL',
        'Clases de servicio personalizadas',
        'Data Entities',
        'DIXF (Data Management Framework) con tablas directas',
      ],
      correctIndex: 2,
      explanation: 'Las Data Entities son la capa oficial para integraciones. Abstraen la estructura de tablas, soportan OData y son más estables entre versiones de D365 que el acceso directo a tablas.',
      difficulty: 'medium',
    },
    {
      id: 'd1-l05-q04',
      question: '¿Para qué sirve el Customization Analysis Report (CAR) en D365 F&O?',
      options: [
        'Detectar best practice violations en el código personalizado antes de desplegarlo',
        'Analizar el consumo de memoria del entorno de producción',
        'Generar documentación automática de las personalizaciones',
        'Comparar el rendimiento entre entornos Sandbox y Producción',
      ],
      correctIndex: 0,
      explanation: 'El CAR (Customization Analysis Report) es una herramienta que analiza el código personalizado y reporta violaciones a las best practices de D365. Microsoft recomienda ejecutarlo como parte del proceso de validación antes de cada despliegue.',
      difficulty: 'medium',
    },
    {
      id: 'd1-l05-q05',
      question: '¿Qué tipo de operación de base de datos debes preferir en X++ para alto volumen de datos?',
      options: [
        'Loops record-by-record con while select para mayor control',
        'Acceso LINQ sobre las tablas del AOT',
        'Operaciones set-based como insert_recordset y update_recordset',
        'Procedimientos almacenados SQL directos',
      ],
      correctIndex: 2,
      explanation: 'Las operaciones set-based (insert_recordset, update_recordset, delete_from) operan sobre conjuntos de registros en una sola instrucción SQL, minimizando round-trips al servidor. Los loops record-by-record degradan significativamente el rendimiento con alto volumen.',
      difficulty: 'medium',
    },
    {
      id: 'd1-l05-q06',
      question: '¿Qué impacto tiene una política de Extensible Data Security (XDS) mal diseñada?',
      options: [
        'Puede degradar significativamente el rendimiento al agregar filtros WHERE/ON en cada consulta',
        'No tiene impacto en rendimiento, solo en la visualización de registros',
        'Solo afecta operaciones de inserción, no lecturas',
        'Mejora el rendimiento al reducir los datos retornados',
      ],
      correctIndex: 0,
      explanation: 'Las políticas XDS aplican filtros en el WHERE/ON clause de SELECT, UPDATE, DELETE e INSERT. Si la policy query es compleja (muchos joins, sin índices), se ejecuta en cada consulta a las tablas restringidas, lo que puede tener un impacto severo en el rendimiento.',
      difficulty: 'hard',
    },
    {
      id: 'd1-l05-q07',
      question: '¿Cuándo deberías preferir un evento asíncrono sobre uno síncrono en una integración de D365?',
      options: [
        'Siempre — los asíncronos son siempre más confiables en producción',
        'Cuando necesitas modificar el valor de retorno del método original',
        'Nunca — los síncronos garantizan consistencia transaccional',
        'Cuando la operación no necesita bloquear la interfaz de usuario mientras se ejecuta',
      ],
      correctIndex: 3,
      explanation: 'Los eventos síncronos bloquean la UI hasta completarse. Para operaciones como envío de emails, llamadas a APIs externas o procesos de larga duración, los eventos asíncronos o en background mejoran la experiencia de usuario sin afectar la transacción principal.',
      difficulty: 'medium',
    },
    {
      id: 'd1-l05-q08',
      question: '¿Para qué sirve el Optimization Advisor workspace en D365 F&O?',
      options: [
        'Para optimizar el diseño visual de formularios y workspaces',
        'Para identificar y mejorar procesos de negocio ineficientes mediante reglas predefinidas',
        'Para comprimir y archivar datos históricos de la base de datos',
        'Para sugerir mejoras al código X++ personalizado',
      ],
      correctIndex: 1,
      explanation: 'El Optimization Advisor es un workspace que ejecuta reglas de diagnóstico sobre la configuración del sistema y sugiere mejoras a procesos de negocio ineficientes. Ayuda a identificar configuraciones subóptimas que afectan el rendimiento operativo.',
      difficulty: 'medium',
    },
  ],
}

export default lesson
