import type { Lesson } from '@/types'

const lesson: Lesson = {
  id: 'd1-lesson-01',
  domainId: 'd1',
  title: 'Arquitectura de Dynamics 365 F&O',
  order: 1,
  xpReward: 10,
  estimatedMinutes: 8,
  content: [
    {
      type: 'text',
      content: 'Microsoft Dynamics 365 Finance & Operations es un ERP empresarial en la nube. Su arquitectura se basa en el Application Object Tree (AOT): una estructura jerárquica que organiza todos los elementos de la aplicación — tablas, formularios, clases, reportes, menús y más.',
    },
    {
      type: 'tip',
      content: 'El AOT es el repositorio central de metadatos. Todo artefacto del sistema vive ahí. En versiones modernas se trabaja desde Visual Studio con las extensiones de D365.',
    },
    {
      type: 'text',
      content: 'La aplicación se divide en capas (layers) que determinan el orden de precedencia al resolver conflictos entre personalizaciones. Las capas van de menor a mayor precedencia:',
    },
    {
      type: 'code',
      content: '// Capas de D365 F&O (menor → mayor precedencia)\n// SYS  — código base de Microsoft\n// SYP  — parche del sistema\n// GLS  — localización global\n// GLO  — objeto global\n// DIS  — distribución\n// LOS  — localización de solución\n// CUS  — personalización del cliente  ← aquí trabajas\n// USR  — usuario  ← máxima precedencia',
    },
    {
      type: 'warning',
      content: 'Nunca modifiques la capa SYS directamente. Usa extensiones en la capa CUS para mantener compatibilidad con futuras actualizaciones de Microsoft.',
    },
    {
      type: 'text',
      content: 'Las soluciones se empaquetan en modelos (models) dentro de paquetes (packages). Un paquete es la unidad de compilación y despliegue. Puede contener uno o más modelos, y cada modelo agrupa artefactos relacionados.',
    },
    {
      type: 'example',
      content: 'Ejemplo: el paquete "ApplicationSuite" contiene modelos como "AccountsReceivable", "Ledger" y "Tax". Al personalizar, creas tu propio paquete como "MiEmpresaCustomizations" con tu modelo dentro.',
    },
  ],
  quiz: [
    {
      id: 'd1-l01-q01',
      question: '¿Qué es el AOT en Dynamics 365 F&O?',
      options: [
        'Un módulo de contabilidad avanzada',
        'El repositorio jerárquico central de metadatos y elementos de la aplicación',
        'Una herramienta de migración de datos entre entornos',
        'El servidor de base de datos de la aplicación',
      ],
      correctIndex: 1,
      explanation: 'El Application Object Tree (AOT) es la estructura jerárquica que organiza todos los artefactos del proyecto en Visual Studio: tablas, clases, formularios, reportes, menús, etc.',
      difficulty: 'easy',
    },
    {
      id: 'd1-l01-q02',
      question: '¿En qué capa debes crear tus personalizaciones para mantener compatibilidad con actualizaciones de Microsoft?',
      options: ['SYS', 'GLS', 'CUS o USR', 'SYP'],
      correctIndex: 2,
      explanation: 'Las capas CUS (Customer) y USR (User) tienen mayor precedencia y están reservadas para personalizaciones. Modificar SYS rompería la capacidad de recibir actualizaciones de Microsoft.',
      difficulty: 'medium',
    },
    {
      id: 'd1-l01-q03',
      question: '¿Cuál es la unidad de compilación y despliegue en D365 F&O?',
      options: ['Modelo (model)', 'Paquete (package)', 'Proyecto de Visual Studio', 'Solución (.sln)'],
      correctIndex: 1,
      explanation: 'Los paquetes (packages) son la unidad de compilación y despliegue. Un paquete contiene uno o más modelos. Se despliegan como archivos deployable packages mediante LCS o Power Platform.',
      difficulty: 'medium',
    },
    {
      id: 'd1-l01-q04',
      question: '¿Qué NO incluye un Application Deployable Package según Microsoft?',
      options: [
        'Código fuente del modelo',
        'Metadatos del modelo',
        'Recursos asociados como reportes',
        'Binarios compilados',
      ],
      correctIndex: 0,
      explanation: 'Los Application Deployable Packages NO contienen código fuente. Solo incluyen metadatos, binarios compilados y recursos asociados. Esto es intencional para proteger la propiedad intelectual.',
      difficulty: 'medium',
    },
    {
      id: 'd1-l01-q05',
      question: '¿Cuál es la diferencia conceptual entre un "modelo" y un "paquete" en D365 F&O?',
      options: [
        'Un paquete es un concepto de diseño; un modelo es la unidad de despliegue',
        'Son sinónimos en versiones modernas de D365',
        'Un modelo agrupa elementos de metadatos; un paquete contiene uno o más modelos y es la unidad de compilación',
        'El modelo es el repositorio en Azure DevOps y el paquete el entorno en LCS',
      ],
      correctIndex: 2,
      explanation: 'Un modelo es un concepto de design-time que agrupa artefactos relacionados. Un paquete es la unidad de compilación y despliegue que puede contener uno o más modelos.',
      difficulty: 'medium',
    },
    {
      id: 'd1-l01-q06',
      question: '¿Qué layer debes seleccionar al crear un modelo nuevo para personalizaciones del cliente?',
      options: [
        'SYS — para garantizar la máxima compatibilidad',
        'GLS — capa de localización global',
        'usr — capa para personalizaciones del cliente',
        'DIS — capa de distribución',
      ],
      correctIndex: 2,
      explanation: 'La capa "usr" (user) es la indicada para modelos de personalización del cliente. Tiene alta precedencia y está diseñada exactamente para este propósito según la documentación de Microsoft.',
      difficulty: 'easy',
    },
    {
      id: 'd1-l01-q07',
      question: '¿Cuántos modelos puede contener un paquete en D365 F&O?',
      options: [
        'Exactamente uno',
        'Máximo dos, uno base y uno de extensión',
        'Máximo cinco según las políticas de Microsoft',
        'Uno o más — no hay límite definido',
      ],
      correctIndex: 3,
      explanation: 'Un paquete puede contener uno o más modelos. Por ejemplo, el paquete "ApplicationSuite" contiene modelos como "AccountsReceivable", "Ledger" y "Tax". No existe un límite máximo establecido.',
      difficulty: 'easy',
    },
    {
      id: 'd1-l01-q08',
      question: '¿Cómo se visualizan las dependencias entre paquetes en Visual Studio?',
      options: [
        'Desde Solution Explorer → Properties → Dependencies',
        'Ejecutando "dotnet graph" desde el terminal',
        'Solo consultando la documentación de Microsoft',
        'Desde Dynamics 365 → Model Management → View package dependencies, que genera un diagrama DGML',
      ],
      correctIndex: 3,
      explanation: 'La opción "View package dependencies" en el menú Dynamics 365 → Model Management genera un diagrama DGML (Directed Graph Markup Language) con la representación visual de todas las dependencias entre paquetes y sus modelos.',
      difficulty: 'hard',
    },
  ],
}

export default lesson
