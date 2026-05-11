import type { Lesson } from '@/types'

const lesson: Lesson = {
  id: 'd2-lesson-03',
  domainId: 'd2',
  title: 'Diagnóstico, Performance y Sincronización',
  order: 3,
  xpReward: 10,
  estimatedMinutes: 10,
  content: [
    {
      type: 'text',
      content: 'D365 F&O provee varias herramientas para diagnosticar problemas de performance y errores de datos: Performance Timer (diagnóstico web), Trace Parser (análisis profundo de trazas), y las herramientas de LCS (Lifecycle Services) para entornos productivos.',
    },
    {
      type: 'tip',
      content: 'Para activar el Performance Timer en el navegador, agrega el parámetro &debug=develop a la URL de D365. Por ejemplo: https://contoso.cloudax.dynamics.com/?cmp=USMF&debug=develop. Esto abre un panel con contadores de SQL, tiempos de carga y sesiones activas.',
    },
    {
      type: 'text',
      content: 'El Performance Timer expone varios contadores útiles:\n• Web Client Session — número de usuarios activos en la sesión web\n• Forms — formularios abiertos y tasa de apertura/cierre\n• SQL — sentencias SQL, tiempos de ejecución\n• Services Session Provider — sesiones creadas en total\n\nUsar "Web Client Session" para ver cuántos usuarios están usando la app en ese momento.',
    },
    {
      type: 'code',
      content: '// Performance Timer: contadores principales\n// Web Client Session → usuarios activos actualmente\n// Forms             → formularios abiertos (por segundo)\n// GC                → Garbage Collector (memoria .NET)\n// SQL               → sentencias SQL + tiempo consumido\n\n// Trace Parser:\n// Captura trazas completas del cliente + servidor\n// Analiza call stack de X++ completo\n// Herramienta de diagnóstico para problemas complejos\n\n// LCS Environment Monitoring:\n// Disponible en entornos UAT y producción\n// SQL Profiler (solo UAT/Build)\n// Activity Monitoring (todos los entornos)',
    },
    {
      type: 'warning',
      content: 'El Performance Timer muestra el tiempo consumido por cliente + servidor y las sentencias SQL más lentas, pero NO muestra el call stack completo de X++. Para el call stack completo necesitas Trace Parser. No uses SQL Profiler directamente en producción.',
    },
    {
      type: 'text',
      content: 'Después de agregar un campo a una tabla o entidad mediante una extensión, debes sincronizar la base de datos para que el campo sea accesible en formularios, reportes y código. Hay tres formas: Dynamics 365 → Synchronize database, clic derecho al proyecto → Synchronize with database, o configurar "Synchronize database on build = true" en las propiedades del proyecto.',
    },
    {
      type: 'example',
      content: 'Para investigar quién creó un registro (auditoría de datos sin base de datos):\n1. Abre el formulario con el registro\n2. Pestaña Options → Record Info → Show all fields\nEsto expone campos del sistema como CreatedBy, CreatedDateTime, ModifiedBy, ModifiedDateTime aunque no estén visibles normalmente en el formulario.',
    },
  ],
  quiz: [
    {
      id: 'd2-l03-q01',
      question: 'Hay reportes de problemas de performance en D365. ¿Qué URL activa el Performance Timer?',
      options: [
        'https://contoso.cloudax.dynamics.com/?cmp=USMF&debug=perftimer',
        'https://contoso.cloudax.dynamics.com/?cmp=USMF&debug=develop&mi=VendTableListPage',
        'https://contoso.cloudax.dynamics.com/?cmp=USMF&mi=performancetimer',
        'https://contoso.cloudax.dynamics.com/?cmp=USMF=debug=developer',
      ],
      correctIndex: 1,
      explanation: 'El parámetro &debug=develop activa el modo diagnóstico con Performance Timer. La opción B es la correcta según la documentación oficial de Microsoft.',
      difficulty: 'easy',
    },
    {
      id: 'd2-l03-q02',
      question: 'Necesitas ver cuántos usuarios están usando la aplicación en este momento usando Performance Timer. ¿Qué contador usas?',
      options: [
        'Services Session Provider',
        'Web Client Session',
        'Forms',
        'GC',
      ],
      correctIndex: 1,
      explanation: 'Web Client Session muestra el número de sesiones de usuario web activas en ese momento.',
      difficulty: 'easy',
    },
    {
      id: 'd2-l03-q03',
      question: '¿Cuáles son dos procesos que el Performance Timer puede monitorear?',
      options: [
        'El call stack completo de X++ y el tiempo del cliente',
        'Las sentencias SQL más lentas y el tiempo consumido por cliente/servidor',
        'Los metadatos de una sesión web y el garbage collector',
        'El historial de cambios de código y las sesiones de usuario',
      ],
      correctIndex: 1,
      explanation: 'Performance Timer monitorea sentencias SQL lentas y tiempos cliente/servidor. El call stack de X++ requiere Trace Parser.',
      difficulty: 'medium',
    },
    {
      id: 'd2-l03-q04',
      question: 'Una aplicación tiene un lentitud al cargar formularios. Sospechas que es por display methods. ¿Qué solución mejora el performance de un display method?',
      options: [
        'Convertirlo a un campo virtual en la entidad de datos',
        'Cachear el display method con SysClientCacher',
        'Mover la lógica a un evento post-init del formulario',
        'Declarar el campo como computed en la tabla',
      ],
      correctIndex: 1,
      explanation: 'Los display methods pueden cachearse para evitar ejecutarlos innecesariamente en cada refresh de la pantalla. Esto es una optimización documentada por Microsoft.',
      difficulty: 'hard',
    },
    {
      id: 'd2-l03-q05',
      question: 'Un gerente de ventas sospecha que hay un problema de datos en la lista de exclusión de vendors. Necesitas identificar quién creó los registros de exclusión. ¿Qué debes hacer?',
      options: [
        'Navega a la pestaña General, selecciona Record Info → Show all fields',
        'Navega a la pestaña Options, selecciona Record Info → Show all fields',
        'Navega a la pestaña Options y selecciona Database log',
        'Navega a la pestaña Page options, selecciona Record Info → Show all fields',
      ],
      correctIndex: 1,
      explanation: 'Options tab → Record Info → Show all fields expone campos del sistema como CreatedBy y ModifiedBy para cualquier registro.',
      difficulty: 'medium',
    },
    {
      id: 'd2-l03-q06',
      question: 'Agregas un campo a la entidad SalesTable mediante una extensión. Necesitas que el campo esté disponible en formularios y código. ¿Cuál es una forma válida de sincronizar?',
      options: [
        'Clic derecho en la tabla → Synchronize',
        'Clic derecho en el proyecto → Synchronize with database',
        'Clic derecho en la solución → Synchronize with database',
        'Reiniciar IIS desde LCS',
      ],
      correctIndex: 1,
      explanation: 'Clic derecho en el proyecto → Synchronize with database es una de las tres formas válidas. También funciona desde el menú Dynamics 365 o configurando el proyecto para sincronizar en build.',
      difficulty: 'easy',
    },
    {
      id: 'd2-l03-q07',
      question: '¿Qué herramienta de LCS usas para troubleshootear performance en entornos UAT y producción?',
      options: [
        'SQL Profiler — disponible en todos los tipos de entorno',
        'LCS Environment Monitoring — disponible en UAT y producción',
        'Visual Studio Profiler — conectado remotamente al entorno',
        'Performance Timer — disponible solo en cloud production',
      ],
      correctIndex: 1,
      explanation: 'LCS Environment Monitoring está disponible en entornos UAT y producción para diagnóstico. SQL Profiler solo está disponible en entornos UAT/Build, no producción.',
      difficulty: 'medium',
    },
    {
      id: 'd2-l03-q08',
      question: '¿Cuál es la diferencia entre Performance Timer y Trace Parser?',
      options: [
        'Son la misma herramienta con diferente interfaz',
        'Performance Timer es para desarrollo, Trace Parser es para producción',
        'Performance Timer muestra contadores web en tiempo real; Trace Parser analiza trazas completas con call stack de X++',
        'Trace Parser solo funciona en entornos on-premises',
      ],
      correctIndex: 2,
      explanation: 'Performance Timer provee contadores web (SQL, forms, sesiones) en el navegador. Trace Parser analiza archivos de traza con el call stack completo de X++ para diagnóstico profundo.',
      difficulty: 'medium',
    },
  ],
}

export default lesson
