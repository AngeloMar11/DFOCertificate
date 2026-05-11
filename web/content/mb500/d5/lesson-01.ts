import type { Lesson } from '@/types'

const lesson: Lesson = {
  id: 'd5-lesson-01',
  domainId: 'd5',
  title: 'Paquetes Deployables y LCS',
  order: 1,
  xpReward: 10,
  estimatedMinutes: 10,
  content: [
    {
      type: 'text',
      content: 'Un Application Deployable Package (ADP) es la unidad de despliegue de código en D365 F&O. Contiene metadatos del modelo, binarios compilados y recursos asociados (reportes, labels, etc.). NO contiene código fuente — esto protege la propiedad intelectual. Se despliega en entornos a través de Lifecycle Services (LCS).',
    },
    {
      type: 'tip',
      content: 'Dos formas de crear un deployable package:\n1. Visual Studio → Dynamics 365 → Deploy → Create Deployment Package (genera el .zip)\n2. Azure DevOps pipeline → queue a build → el pipeline genera el package automáticamente\n\nEn ambos casos, el package debe subirse al LCS Asset Library antes de aplicarlo a un entorno.',
    },
    {
      type: 'code',
      content: '// Flujo de despliegue: Development → UAT → Production\n\n// Opción 1: Manual desde Visual Studio\n// 1. Build el modelo en VS\n// 2. Dynamics 365 → Deploy → Create Deployment Package\n// 3. Sube el .zip al LCS Asset Library\n// 4. En LCS, entorno UAT → Maintain → Apply Updates\n// 5. Selecciona el package del Asset Library\n\n// Opción 2: Azure DevOps Pipeline\n// 1. Developer hace check-in al branch de desarrollo\n// 2. Build definition en ADO compila y genera el package\n// 3. Pipeline sube el package al LCS Asset Library\n// 4. Apply desde LCS igual que la opción 1',
    },
    {
      type: 'text',
      content: 'LCS (Lifecycle Services) es el portal de gestión de entornos D365 F&O en la nube. Desde LCS puedes:\n• Desplegar nuevos entornos (Sandbox, UAT, Production)\n• Aplicar deployment packages (Apply Updates)\n• Monitorear health de entornos (Environment Monitoring)\n• Gestionar bases de datos (Database Refresh, Point-in-time restore)\n• Acceder al Asset Library (packages, LCS solutions, models)',
    },
    {
      type: 'warning',
      content: 'Para migrar código entre entornos cloud-hosted que tienen Visual Studio instalado (Tier-1/developer), usa .axpp (export/import de proyecto). Para entornos Tier-2+ (UAT, Pre-production, Production) sin Visual Studio, debes usar deployment packages desde LCS. Nunca apliques un .axpp en producción.',
    },
    {
      type: 'example',
      content: 'Escenario de despliegue típico del examen:\n\n"Un developer hace cambios en Dev. Checks in al branch Azure DevOps. Necesitas desplegar al entorno Standard Acceptance Test (SAT/UAT)."\n\nPasos:\n1. Hacer build del código en el pipeline de Azure DevOps\n2. El pipeline exporta el package al LCS Asset Library\n3. En LCS, seleccionar el entorno SAT → Maintain → Apply Updates\n4. Seleccionar el package del Asset Library',
    },
  ],
  quiz: [
    {
      id: 'd5-l01-q01',
      question: 'Necesitas preparar el despliegue de un software deployable package a un entorno de pruebas. ¿Cuáles son dos formas válidas?',
      options: [
        'En Visual Studio, crear un Dynamics 365 deployment package y subir al Asset Library',
        'En Azure DevOps, queue un build desde el branch y subir el MODELO al Asset Library',
        'En Azure DevOps, queue un build desde el branch y subir el PACKAGE al Asset Library',
        'En Visual Studio, exportar el proyecto y subir el proyecto al Asset Library',
      ],
      correctIndex: 0,
      explanation: 'Desde Visual Studio puedes crear el deployment package directamente. Desde Azure DevOps, el pipeline genera y sube el PACKAGE (no el modelo) al Asset Library.',
      difficulty: 'medium',
    },
    {
      id: 'd5-l01-q02',
      question: 'Un desarrollador hace check-in de cambios al branch de Azure DevOps. Necesitas desplegar esos cambios al entorno Standard Acceptance Test. ¿Cuáles son los pasos correctos?',
      options: [
        'Build en ADO pipeline → Export al Asset Library → Apply Updates en LCS',
        'Exportar .axpp en VS → Importar en UAT con Overwrite Elements',
        'Crear deployment package en VS → Aplicar directamente en IIS',
        'Queue el build en ADO → Download el package → Copiar manualmente al servidor',
      ],
      correctIndex: 0,
      explanation: 'El flujo correcto: ADO pipeline hace build → exporta package al LCS Asset Library → en LCS entorno UAT → Maintain → Apply Updates.',
      difficulty: 'medium',
    },
    {
      id: 'd5-l01-q03',
      question: '¿Qué contiene un Application Deployable Package? Selecciona lo correcto.',
      options: [
        'Código fuente X++, metadatos y binarios compilados',
        'Metadatos del modelo, binarios compilados y recursos asociados (sin código fuente)',
        'Solo el código fuente para recompilación en el entorno destino',
        'La base de datos del entorno de desarrollo',
      ],
      correctIndex: 1,
      explanation: 'Los ADP contienen metadatos, binarios y recursos (reportes, labels, etc.) pero NO código fuente. Esto protege la propiedad intelectual en distribuciones de soluciones.',
      difficulty: 'easy',
    },
    {
      id: 'd5-l01-q04',
      question: '¿Cómo se relacionan modelos y paquetes al configurar un proyecto en D365 F&O?',
      options: [
        'Modificar DefaultModelForNewProject en DefaultConfig.xml establece el modelo activo para nuevos elementos',
        'Extender el paquete FinanceExt automáticamente crea un nuevo modelo',
        'Un paquete solo puede contener exactamente un modelo',
        'Los modelos se definen en Azure DevOps, no en Visual Studio',
      ],
      correctIndex: 0,
      explanation: 'El archivo DefaultConfig.xml con el ajuste DefaultModelForNewProject determina en qué modelo se crean los nuevos elementos cuando trabajas en un proyecto.',
      difficulty: 'medium',
    },
    {
      id: 'd5-l01-q05',
      question: 'Al desarrollar una customización que extiende Application Foundation, ¿qué debe tener el nuevo modelo?',
      options: [
        'Su propio assembly separado y referencia a Application Foundation',
        'Estar incluido en el paquete ApplicationSuite existente',
        'Asignación a la capa GLS para extensiones globales',
        'Referencia a la capa SYS para acceder al código base',
      ],
      correctIndex: 0,
      explanation: 'Un modelo de extensión debe construirse en su propio assembly separado (para ser independiente) y referenciar Application Foundation como dependencia de compilación.',
      difficulty: 'medium',
    },
    {
      id: 'd5-l01-q06',
      question: '¿Cuál es la diferencia entre un modelo (.model) y un paquete (.package) en D365 F&O?',
      options: [
        'Son lo mismo, solo terminología diferente',
        'Un modelo es design-time; un paquete es la unidad de compilación y despliegue',
        'Un paquete es design-time; un modelo es la unidad de compilación',
        'Los modelos son para D365, los paquetes son para Azure',
      ],
      correctIndex: 1,
      explanation: 'Un modelo es un concepto de diseño que agrupa artefactos relacionados. Un paquete es la unidad de compilación/despliegue que puede contener uno o más modelos.',
      difficulty: 'easy',
    },
    {
      id: 'd5-l01-q07',
      question: 'Necesitas migrar artefactos de reportes desde desarrollo a un entorno cloud-hosted Tier-1 con Visual Studio instalado. ¿Qué dos acciones realizas?',
      options: [
        'Aplicar deployment package y sube a Asset Library',
        'Exportar proyecto como .axpp e importar con Overwrite Elements en el destino',
        'Crear deployment package en VS y aplicarlo vía LCS',
        'Hacer checkout del branch en el entorno destino y compilar',
      ],
      correctIndex: 1,
      explanation: 'Para entornos cloud-hosted con Visual Studio, el método es: export .axpp en origen → import .axpp en destino con Overwrite Elements habilitado.',
      difficulty: 'medium',
    },
    {
      id: 'd5-l01-q08',
      question: 'Un proyect de Visual Studio, ¿a cuántos modelos puede pertenecer?',
      options: [
        'A todos los modelos del paquete activo',
        'A exactamente un modelo a la vez',
        'A máximo dos modelos (base y extensión)',
        'Sin restricción de cantidad de modelos',
      ],
      correctIndex: 1,
      explanation: 'Un proyecto de Visual Studio pertenece a exactamente un modelo. El modelo activo determina a dónde van los nuevos artefactos. Se puede cambiar el modelo activo del proyecto pero no puede pertenece a múltiples simultáneamente.',
      difficulty: 'easy',
    },
  ],
}

export default lesson
