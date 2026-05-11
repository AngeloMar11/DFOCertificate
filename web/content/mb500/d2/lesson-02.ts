import type { Lesson } from '@/types'

const lesson: Lesson = {
  id: 'd2-lesson-02',
  domainId: 'd2',
  title: 'Source Control con Azure DevOps',
  order: 2,
  xpReward: 10,
  estimatedMinutes: 9,
  content: [
    {
      type: 'text',
      content: 'El desarrollo de D365 F&O se integra con Azure DevOps usando TFVC (Team Foundation Version Control). Los desarrolladores trabajan en ramas (branches), hacen check-in de sus cambios (changesets) y usan Team Explorer dentro de Visual Studio para gestionar el control de versiones.',
    },
    {
      type: 'tip',
      content: 'Para encontrar quién agregó una línea específica de código a un formulario, navega al objeto en Application Explorer → clic derecho → View History. Esto muestra el historial completo de changesets con autor, fecha y comentario.',
    },
    {
      type: 'text',
      content: 'Cuando múltiples desarrolladores trabajan en el mismo objeto, pueden surgir conflictos de versión. Visual Studio ofrece varias herramientas para comparar versiones: "Compare with Latest Version" (contra el servidor), "Compare with Workspace Version" (contra tu última descarga), y el comando tf diff desde la línea de comandos.',
    },
    {
      type: 'code',
      content: '// Comandos útiles en Team Foundation Version Control:\n// tf diff /version:W;T   → compara workspace vs. tip (latest)\n// tf history /recursive  → historial completo del directorio\n// tf get /force          → descarga todos los archivos aunque no hayan cambiado\n// tf checkin /comment:"feat: add vendor exclusion" → check-in con comentario\n\n// Para ver extensiones en Application Explorer:\n// Busca con prefijo "e:" para encontrar extensiones de un objeto\n// Ejemplo: e:SalesTable muestra SalesTable.Extension',
    },
    {
      type: 'warning',
      content: 'Al migrar artefactos de reporte entre entornos cloud-hosted, NO uses deployment packages si el entorno de destino tiene Visual Studio instalado. En ese caso, exporta el proyecto como .axpp desde el origen e impórtalo en el destino habilitando "Overwrite Elements".',
    },
    {
      type: 'text',
      content: 'Para identificar todos los cambios de extensión sobre un formulario base, tienes dos opciones: hacer clic derecho en el formulario base → View References, o en la barra de búsqueda del elemento de extensión ingresar el prefijo "e:" para filtrar extensiones del objeto.',
    },
    {
      type: 'example',
      content: 'Escenario real: Un desarrollador modifica FMRental.Extension. Para ver todos los cambios sobre la forma base FMRental:\n1. Abrir Application Explorer\n2. Navegar a User Interface → Forms → FMRental\n3. Clic derecho → View References\n— ó —\n4. En FMRental.Extension → barra de búsqueda → escribir "e:" → filtra las personalizaciones',
    },
  ],
  quiz: [
    {
      id: 'd2-l02-q01',
      question: 'Varios desarrolladores modificaron un formulario en control de versiones. Necesitas encontrar qué usuario agregó una línea específica de código. ¿Qué debes hacer?',
      options: [
        'Abrir el objeto en Object Designer y seleccionar View History',
        'En Solution Explorer, clic derecho sobre el objeto → View History',
        'Agregar el objeto a una nueva solución en Visual Studio y hacer clic derecho → View History',
        'En Application Explorer, navegar al objeto y seleccionar View History',
      ],
      correctIndex: 3,
      explanation: 'Application Explorer → clic derecho sobre el objeto → View History muestra el historial completo con autor por cada changeset.',
      difficulty: 'easy',
    },
    {
      id: 'd2-l02-q02',
      question: 'Necesitas identificar todos los cambios de extensión realizados sobre un formulario base. ¿Cuál es una forma válida de lograrlo?',
      options: [
        'Clic derecho en el formulario base y seleccionar View References',
        'En la barra de búsqueda del formulario base, ingresar el texto "c:"',
        'En la barra de búsqueda del formulario base, ingresar el texto "e:"',
        'Desde Build → Analyze → Find extensions',
      ],
      correctIndex: 0,
      explanation: 'View References en el formulario base muestra todos los objetos que lo referencian, incluyendo sus extensiones.',
      difficulty: 'medium',
    },
    {
      id: 'd2-l02-q03',
      question: 'Tienes conflictos de versión en una clase personalizada. Localizaste el último changeset en Source Control Explorer. ¿Qué opción usas para comparar tu código local contra la versión más reciente en el servidor?',
      options: [
        'Compare with Workspace Version',
        'Compare with Previous Version',
        'View History',
        'Compare with Latest Version',
      ],
      correctIndex: 3,
      explanation: 'Compare with Latest Version compara tu archivo local contra la versión más reciente en el servidor TFS/Azure DevOps.',
      difficulty: 'easy',
    },
    {
      id: 'd2-l02-q04',
      question: 'Necesitas comparar el código que tienes en control de versiones con los cambios que realizaste. ¿Cuáles son tres formas válidas?',
      options: [
        'Team Explorer → Compare with Latest Version',
        'Team Explorer → Compare with Workspace Version',
        'Team Explorer → Compare Files',
        'Comando tf diff',
      ],
      correctIndex: 0,
      explanation: 'Compare with Latest Version (contra servidor), Compare with Workspace Version (contra tu checkout), y tf diff por línea de comandos son las tres opciones válidas.',
      difficulty: 'medium',
    },
    {
      id: 'd2-l02-q05',
      question: 'Necesitas migrar artefactos de reporte personalizados desde un entorno de desarrollo hacia un entorno Tier-1 cloud-hosted que tiene Visual Studio instalado. ¿Qué dos acciones debes realizar?',
      options: [
        'Aplicar un deployment package en el entorno destino',
        'Exportar el proyecto como archivo .axpp desde el origen',
        'Crear un deployment package y subirlo al Asset Library',
        'Importar el archivo .axpp en el entorno destino con Overwrite Elements activado',
      ],
      correctIndex: 1,
      explanation: 'Para entornos cloud-hosted con Visual Studio, se exporta como .axpp y se importa en el destino. Los deployment packages son para entornos sin Visual Studio.',
      difficulty: 'medium',
    },
    {
      id: 'd2-l02-q06',
      question: 'En la barra de búsqueda de un elemento de extensión en Application Explorer, ¿qué prefijo escribes para encontrar todas las extensiones de ese objeto?',
      options: [
        'c: — para personalizaciones (customizations)',
        'e: — para extensiones',
        'x: — para extensiones de X++',
        'ext: — prefijo estándar de extensiones',
      ],
      correctIndex: 1,
      explanation: 'El prefijo "e:" en la barra de búsqueda del elemento de extensión filtra y muestra las extensiones del objeto base seleccionado.',
      difficulty: 'easy',
    },
    {
      id: 'd2-l02-q07',
      question: 'Hiciste cambios a una clase. Quieres ver cómo difieren tus cambios de la versión que bajaste originalmente (workspace version). ¿Qué opción de Team Explorer usas?',
      options: [
        'Compare with Latest Version — para ver diferencias con el servidor',
        'Compare with Workspace Version — para ver diferencias con tu último get',
        'View History — para ver el historial de cambios',
        'Annotate — para ver quién cambió cada línea',
      ],
      correctIndex: 1,
      explanation: 'Compare with Workspace Version compara tu versión local con la versión en que estaba cuando hiciste el último get, mostrando solo tus cambios pendientes.',
      difficulty: 'medium',
    },
    {
      id: 'd2-l02-q08',
      question: '¿Cuál es la diferencia principal entre "Compare with Latest Version" y "Compare with Workspace Version" en Team Explorer?',
      options: [
        'No hay diferencia, son sinónimos',
        'Latest compara contra el servidor; Workspace compara contra tu último checkout',
        'Latest compara contra la versión anterior; Workspace compara contra el servidor',
        'Workspace solo funciona en modo offline',
      ],
      correctIndex: 1,
      explanation: 'Latest Version = versión más reciente en el servidor (tip). Workspace Version = versión con la que trabajas localmente (tu último get/checkout).',
      difficulty: 'medium',
    },
  ],
}

export default lesson
