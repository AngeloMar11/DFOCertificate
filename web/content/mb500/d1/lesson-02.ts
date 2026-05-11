import type { Lesson } from '@/types'

const lesson: Lesson = {
  id: 'd1-lesson-02',
  domainId: 'd1',
  title: 'Visual Studio Tools para D365 F&O',
  order: 2,
  xpReward: 10,
  estimatedMinutes: 7,
  content: [
    {
      type: 'text',
      content: 'El desarrollo en D365 F&O se hace desde Visual Studio con las extensiones de Finance and Operations. Estas extensiones integran el AOT directamente en el IDE y proveen herramientas para crear, editar y desplegar artefactos.',
    },
    {
      type: 'tip',
      content: 'Visual Studio 2019 es la versión soportada oficialmente para D365 F&O. Las extensiones se instalan desde el instalador del SDK de Dynamics.',
    },
    {
      type: 'text',
      content: 'El flujo de trabajo básico de desarrollo es:',
    },
    {
      type: 'code',
      content: '// Flujo de desarrollo en D365 F&O\n// 1. Crear proyecto en VS dentro del modelo correcto\n// 2. Agregar elementos al AOT (tabla, clase, formulario, etc.)\n// 3. Escribir código X++ en el editor\n// 4. Build del proyecto (F7) → compila el modelo\n// 5. Sincronizar base de datos (si hay cambios en tablas)\n// 6. Probar en browser → entorno local en http://usnconeboxax1aos.cloud.onebox.dynamics.com',
    },
    {
      type: 'text',
      content: 'Los proyectos de VS en D365 F&O pertenecen siempre a un modelo específico. Al crear un proyecto, debes especificar: nombre del proyecto, modelo al que pertenece, y empresa (legal entity) para pruebas.',
    },
    {
      type: 'warning',
      content: 'No mezcles artefactos de diferentes capas en el mismo proyecto. Si personalizas un objeto estándar con una extensión, créala en tu modelo de personalización, no en el modelo estándar.',
    },
    {
      type: 'example',
      content: 'Ejemplo de estructura recomendada:\n- Modelo: ContosoCustomizations (capa CUS)\n  - Proyecto: Contoso_SalesEnhancements\n    - SalesTable.Extension (extensión de tabla)\n    - SalesTable_ContosoForm.Extension (extensión de formulario)',
    },
  ],
  quiz: [
    {
      id: 'd1-l02-q01',
      question: '¿Qué versión de Visual Studio es la soportada oficialmente para desarrollo en D365 F&O?',
      options: ['Visual Studio 2015', 'Visual Studio 2017', 'Visual Studio 2019', 'Visual Studio Code'],
      correctIndex: 2,
      explanation: 'Visual Studio 2019 es la versión soportada. Las extensiones de Finance and Operations se instalan sobre VS 2019 y no están disponibles para VS Code o versiones anteriores.',
      difficulty: 'easy',
    },
    {
      id: 'd1-l02-q02',
      question: '¿Qué debes hacer después de modificar la estructura de una tabla en D365 F&O?',
      options: [
        'Reiniciar el servidor IIS',
        'Sincronizar la base de datos',
        'Ejecutar un job de procesamiento',
        'Reiniciar el servicio AOS',
      ],
      correctIndex: 1,
      explanation: 'Después de cambiar la estructura de una tabla (agregar/quitar campos, índices), debes sincronizar la base de datos desde VS para que los cambios se apliquen al esquema SQL.',
      difficulty: 'medium',
    },
    {
      id: 'd1-l02-q03',
      question: '¿A qué pertenece siempre un proyecto de Visual Studio en D365 F&O?',
      options: ['A una solución .sln global', 'A un modelo específico', 'A un paquete de despliegue', 'Al repositorio de Azure DevOps'],
      correctIndex: 1,
      explanation: 'Cada proyecto de VS en D365 F&O pertenece a un modelo. El modelo determina en qué capa se crean los artefactos y con qué paquete se compilan y despliegan.',
      difficulty: 'medium',
    },
    {
      id: 'd1-l02-q04',
      question: '¿Qué sucede si dos modelos en diferentes capas modifican el mismo objeto del AOT?',
      options: [
        'El modelo en la capa de mayor precedencia tiene prioridad sobre el de menor precedencia',
        'Se genera un error de compilación que impide el build',
        'El sistema toma la versión más reciente por fecha de modificación',
        'Ambas versiones se fusionan automáticamente por Visual Studio',
      ],
      correctIndex: 0,
      explanation: 'El sistema de capas de D365 F&O resuelve conflictos por precedencia: la capa más alta siempre gana. La capa USR tiene mayor precedencia que CUS, que tiene mayor que SYS. Esto permite personalizaciones sin modificar el estándar.',
      difficulty: 'medium',
    },
    {
      id: 'd1-l02-q05',
      question: '¿Qué shortcut de teclado compila (Build) un proyecto en Visual Studio para D365 F&O?',
      options: [
        'F5 — Run/Debug',
        'Ctrl+Shift+B — Build Solution',
        'F7 — Build del proyecto activo',
        'F9 — Compile current file',
      ],
      correctIndex: 2,
      explanation: 'F7 es el atajo estándar para Build en D365 F&O con Visual Studio. Compila el proyecto activo y genera los binarios del modelo correspondiente.',
      difficulty: 'easy',
    },
    {
      id: 'd1-l02-q06',
      question: '¿Qué ocurre si agregas un campo a una tabla en el AOT sin sincronizar la base de datos?',
      options: [
        'VS lanza un error de compilación inmediato',
        'El campo se agrega automáticamente al reiniciar el AOS',
        'El campo existe en metadatos pero no en SQL, causando errores en runtime al acceder a ese campo',
        'Nada, D365 lo agrega durante el próximo deployment',
      ],
      correctIndex: 2,
      explanation: 'La sincronización de base de datos (Database Synchronize) aplica los cambios de metadatos al esquema SQL físico. Sin ella, el campo existe en el AOT pero no en la tabla SQL, lo que causa excepciones en runtime.',
      difficulty: 'medium',
    },
    {
      id: 'd1-l02-q07',
      question: '¿Qué muestra el Application Explorer en Visual Studio?',
      options: [
        'Los archivos del sistema operativo relevantes para el proyecto',
        'El historial de cambios y commits en Azure DevOps',
        'Solo los errores de compilación y advertencias del build',
        'El AOT completo: todos los artefactos organizados jerárquicamente (tablas, clases, formularios, etc.)',
      ],
      correctIndex: 3,
      explanation: 'Application Explorer es la ventana que expone el Application Object Tree (AOT) dentro de Visual Studio. Desde ahí puedes navegar, crear extensiones, y explorar todos los artefactos del sistema incluyendo los del estándar de Microsoft.',
      difficulty: 'easy',
    },
    {
      id: 'd1-l02-q08',
      question: 'Al crear un nuevo artefacto desde Application Explorer (clic derecho → Create extension), ¿en qué modelo se crea?',
      options: [
        'Siempre en el modelo SYS del sistema',
        'En el modelo asociado al proyecto activo en Solution Explorer',
        'En el modelo de mayor precedencia del paquete seleccionado',
        'En un modelo temporal hasta que se confirma manualmente',
      ],
      correctIndex: 1,
      explanation: 'Al crear una extensión desde Application Explorer, Visual Studio la crea dentro del proyecto activo en Solution Explorer. Ese proyecto pertenece a un modelo específico, por eso es importante tener seleccionado el proyecto correcto antes de extender.',
      difficulty: 'medium',
    },
  ],
}

export default lesson
