import type { Lesson } from '@/types'

const lesson: Lesson = {
  id: 'd2-lesson-01',
  domainId: 'd2',
  title: 'Visual Studio y Application Object Tree',
  order: 1,
  xpReward: 10,
  estimatedMinutes: 8,
  content: [
    {
      type: 'text',
      content: 'El entorno de desarrollo de Dynamics 365 F&O se basa en Visual Studio (actualmente VS 2019 o VS 2022) con las extensiones de Dynamics 365 instaladas. Desde Visual Studio se accede al Application Object Tree (AOT), que es la vista jerárquica de todos los elementos del sistema: tablas, formularios, clases, reportes, menús y más.',
    },
    {
      type: 'tip',
      content: 'Para abrir el AOT, ve a View → Application Explorer en Visual Studio. El AOT tiene dos modos de vista: el modo estándar (por tipo de elemento) y el Model View (por modelo). Usa Model View para ver qué elementos pertenecen a cada modelo.',
    },
    {
      type: 'text',
      content: 'Los proyectos en Visual Studio contienen los elementos que estás desarrollando. Un proyecto pertenece a exactamente un modelo. Los modelos son la unidad de organización del código y metadatos, mientras que los paquetes son la unidad de compilación y despliegue que puede contener uno o más modelos.',
    },
    {
      type: 'code',
      content: '// Acciones clave en el menú Dynamics 365 → Model Management:\n// - Refresh Models      → recarga los modelos desde disco\n// - View package dependencies → genera diagrama DGML\n// - Create Model        → crea un nuevo modelo\n// - Update Model        → modifica propiedades del modelo actual\n\n// Para ver elementos por modelo en Application Explorer:\n// AOT → clic derecho → Model View',
    },
    {
      type: 'warning',
      content: 'Al crear un nuevo modelo, siempre especifica correctamente las referencias a paquetes. Si tu modelo extiende objetos de "Application Foundation", debes incluirlo como referencia. Un modelo sin las referencias correctas fallará al compilar.',
    },
    {
      type: 'text',
      content: 'Las extensiones de clases requieren que la clase de extensión se marque como "final" y se decore con el atributo [ExtensionOf(classStr(TargetClass))]. Sin el atributo ExtensionOf, la clase no se vincula al objeto objetivo. Sin el modificador final, el compilador lo rechaza.',
    },
    {
      type: 'example',
      content: 'Ejemplo: Para extender la clase SalesFormLetter, creas:\n[ExtensionOf(classStr(SalesFormLetter))]\nfinal class SalesFormLetter_MyExtension {\n  public void run() {\n    // lógica adicional antes\n    next run();\n    // lógica adicional después\n  }\n}',
    },
  ],
  quiz: [
    {
      id: 'd2-l01-q01',
      question: '¿Cómo visualizas los elementos del AOT organizados por modelo en Visual Studio?',
      options: [
        'Selecciona Metadata Search en el menú Dynamics 365',
        'Selecciona Model Management → View all package dependencies',
        'Haz clic derecho en el nodo raíz del AOT y selecciona Model View',
        'Selecciona Model Management → Refresh Models',
      ],
      correctIndex: 2,
      explanation: 'Right-click en el nodo raíz del AOT → Model View cambia Application Explorer para mostrar elementos agrupados por modelo.',
      difficulty: 'easy',
    },
    {
      id: 'd2-l01-q02',
      question: 'Al crear una customización que extiende objetos del paquete Application Foundation, ¿qué dos acciones son necesarias al configurar el nuevo modelo?',
      options: [
        'Crear el modelo en su propio assembly separado y referenciar Application Foundation',
        'Crear el modelo dentro de un paquete existente y asignarlo a la capa USR',
        'Referenciar Application Foundation y crear una clase de extensión que la referencia directamente',
        'Asignar el modelo a la capa GLS y crear una extensión de clase',
      ],
      correctIndex: 0,
      explanation: 'El modelo debe construirse en su propio assembly separado (para ser un paquete independiente) y referenciar Application Foundation como dependencia.',
      difficulty: 'medium',
    },
    {
      id: 'd2-l01-q03',
      question: '¿Cuál de los siguientes conceptos sobre modelos y paquetes en D365 F&O es correcto?',
      options: [
        'Un paquete puede pertenecer a múltiples modelos simultáneamente',
        'Un modelo es un concepto de diseño (design-time) y un paquete es la unidad de despliegue',
        'Un proyecto de Visual Studio puede pertenecer a más de un modelo',
        'Un modelo y un paquete son sinónimos en versiones modernas de D365',
      ],
      correctIndex: 1,
      explanation: 'Un modelo es un concepto de diseño que agrupa artefactos relacionados. Un paquete es la unidad de compilación y despliegue que puede contener uno o más modelos.',
      difficulty: 'easy',
    },
    {
      id: 'd2-l01-q04',
      question: '¿Qué debes hacer para crear una clase de extensión (extension class) en D365 F&O?',
      options: [
        'Decorar la clase con el atributo [ExtensionOf(...)]',
        'Agregar el buffer de la clase como primer parámetro',
        'Marcar la clase como public',
        'Marcar la clase como private',
      ],
      correctIndex: 0,
      explanation: '[ExtensionOf(classStr(TargetClass))] vincula la clase de extensión a su objetivo. La clase también debe ser final.',
      difficulty: 'easy',
    },
    {
      id: 'd2-l01-q05',
      question: 'Al crear una extension class, ¿qué modificador de acceso debe tener?',
      options: [
        'abstract — para permitir que otras extensiones la hereden',
        'final — requerido por el modelo de extensibilidad',
        'protected — para que solo clases derivadas la accedan',
        'static — para no requerir instanciación',
      ],
      correctIndex: 1,
      explanation: 'Las clases de extensión deben marcarse como "final". Esto es un requisito del compilador de D365 F&O para el modelo de extensibilidad por Chain of Command.',
      difficulty: 'easy',
    },
    {
      id: 'd2-l01-q06',
      question: 'Para configurar modelos de proyecto, ¿cuál es una forma válida de especificar el modelo activo para nuevos elementos?',
      options: [
        'Overlay el modelo existente FinanceExt y poblar la definición de solución',
        'Modificar el ajuste DefaultModelForNewProject en DefaultConfig.xml con el nombre FinanceExt',
        'Crear un nuevo modelo que extienda el modelo FinanceExt existente',
        'Importar el modelo desde LCS directamente',
      ],
      correctIndex: 1,
      explanation: 'El archivo DefaultConfig.xml contiene el ajuste DefaultModelForNewProject que determina en qué modelo se crean los nuevos elementos de un proyecto.',
      difficulty: 'medium',
    },
    {
      id: 'd2-l01-q07',
      question: '¿Qué herramienta de Visual Studio genera un diagrama DGML de dependencias entre paquetes?',
      options: [
        'Dynamics 365 → Model Management → View package dependencies',
        'Dynamics 365 → Metadata Search → Package graph',
        'View → Other Windows → Package Dependency Explorer',
        'Build → Analyze → Package dependencies',
      ],
      correctIndex: 0,
      explanation: 'Model Management → View package dependencies genera un archivo DGML que visualiza gráficamente todas las dependencias entre paquetes del sistema.',
      difficulty: 'medium',
    },
    {
      id: 'd2-l01-q08',
      question: '¿Cuál de los siguientes conceptos es incorrecto sobre proyectos y modelos en D365 F&O?',
      options: [
        'Un modelo es un grupo de elementos que constituye una solución de software distribuible',
        'Un modelo es un concepto de diseño (design-time)',
        'Un paquete puede contener uno o más modelos',
        'Un proyecto de Visual Studio puede pertenecer a más de un modelo',
      ],
      correctIndex: 3,
      explanation: 'Un proyecto de Visual Studio solo puede pertenecer a un modelo a la vez. Cambiar el modelo activo cambia a qué modelo pertenecerán los nuevos elementos.',
      difficulty: 'medium',
    },
  ],
}

export default lesson
