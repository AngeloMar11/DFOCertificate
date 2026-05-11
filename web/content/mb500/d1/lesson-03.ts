import type { Lesson } from '@/types'

const lesson: Lesson = {
  id: 'd1-lesson-03',
  domainId: 'd1',
  title: 'Extensibilidad vs. Overlayering',
  order: 3,
  xpReward: 10,
  estimatedMinutes: 9,
  content: [
    {
      type: 'text',
      content: 'En D365 F&O existen dos formas de personalizar el código estándar de Microsoft: overlayering (sobreescribir) y extensibilidad (extender). Microsoft ha marcado el overlayering como deprecated y exige extensibilidad en todos los proyectos modernos.',
    },
    {
      type: 'warning',
      content: 'El overlayering está en desuso desde la versión 8.0 de D365 F&O. Los nuevos desarrollos DEBEN usar extensibilidad. Ignorar esto bloqueará las actualizaciones de Microsoft.',
    },
    {
      type: 'text',
      content: 'La extensibilidad permite agregar o modificar comportamiento sin tocar el código original. Los principales mecanismos son:',
    },
    {
      type: 'code',
      content: '// 1. Extensiones de clase\n[ExtensionOf(classStr(SalesTable))]\nfinal class SalesTable_ContosoExt\n{\n    public void insert()\n    {\n        next insert(); // llama al método original\n        // tu lógica aquí\n    }\n}\n\n// 2. Extensiones de tabla\n[ExtensionOf(tableStr(CustTable))]\nfinal class CustTable_ContosoExt\n{\n    // agregar métodos y campos display/edit\n}',
    },
    {
      type: 'text',
      content: 'Para tablas, puedes agregar campos mediante extensiones de tabla. Para formularios, puedes usar extensiones de formulario para agregar controles, modificar diseño y suscribirte a eventos.',
    },
    {
      type: 'tip',
      content: 'Usa el patrón Chain of Command (CoC) para extender métodos. Con CoC puedes ejecutar código antes o después del método original usando next methodName().',
    },
    {
      type: 'example',
      content: '// Chain of Command en un formulario\n[ExtensionOf(formStr(SalesTable))]\nfinal class SalesTable_ContosoForm_Ext\n{\n    public void init()\n    {\n        next init(); // inicialización original primero\n        // luego tu lógica de inicialización\n        SalesTable_ds.query().dataSourceTable(tableNum(SalesTable))\n            .addRange(fieldNum(SalesTable, ContosoField));\n    }\n}',
    },
  ],
  quiz: [
    {
      id: 'd1-l03-q01',
      question: '¿Cuál es el estado actual del overlayering en D365 F&O?',
      options: [
        'Es el método recomendado para personalizaciones',
        'Está deprecated y no debe usarse en proyectos nuevos',
        'Solo está permitido en la capa CUS',
        'Se eliminó completamente en la versión 10.0',
      ],
      correctIndex: 1,
      explanation: 'El overlayering está marcado como deprecated desde la versión 8.0. Microsoft exige extensibilidad para todos los nuevos desarrollos porque el overlayering bloquea las actualizaciones automáticas.',
      difficulty: 'easy',
    },
    {
      id: 'd1-l03-q02',
      question: '¿Qué atributo se usa para crear una extensión de clase en X++?',
      options: ['[ClassExtension]', '[ExtensionOf]', '[Extends]', '[Override]'],
      correctIndex: 1,
      explanation: 'El atributo [ExtensionOf(classStr(NombreClase))] es el que define que una clase es una extensión de otra. La clase extensora debe ser declarada como "final class".',
      difficulty: 'medium',
    },
    {
      id: 'd1-l03-q03',
      question: '¿Qué hace la instrucción "next methodName()" en un Chain of Command?',
      options: [
        'Llama al siguiente método en la cola de ejecución',
        'Llama a la implementación original del método extendido',
        'Cancela la ejecución del método',
        'Ejecuta el método en el siguiente tick del servidor',
      ],
      correctIndex: 1,
      explanation: '"next methodName()" invoca la implementación original del método (o la siguiente extensión en la cadena). Es obligatorio llamarlo en CoC salvo que intencionalmente quieras reemplazar el comportamiento completo.',
      difficulty: 'medium',
    },
    {
      id: 'd1-l03-q04',
      question: '¿Puede un método CoC envolver un método definido en otra clase de extensión?',
      options: [
        'No — solo se pueden envolver métodos de clases base, no de clases de extensión',
        'Sí, siempre que ambas extensiones estén en el mismo paquete',
        'Sí, usando el atributo [ChainExtension] adicional',
        'Solo si la otra extensión es de tipo "abstract"',
      ],
      correctIndex: 0,
      explanation: 'Según Microsoft, actualmente no es posible envolver (wrap) métodos definidos en clases de extensión con CoC. Solo se pueden envolver métodos de clases base. Esta capacidad está en el roadmap para una actualización futura.',
      difficulty: 'hard',
    },
    {
      id: 'd1-l03-q05',
      question: '¿Qué restricción de declaración tiene una clase de extensión CoC en X++?',
      options: [
        'Debe declararse como "abstract"',
        'Debe declararse como "static"',
        'Debe extender explícitamente la clase base con "extends"',
        'Debe declararse como "final"',
      ],
      correctIndex: 3,
      explanation: 'Las clases de extensión en X++ deben declararse como "final class NombreClase_Extension". Esto evita que otros puedan extender la extensión misma, manteniendo la cadena de CoC predecible.',
      difficulty: 'medium',
    },
    {
      id: 'd1-l03-q06',
      question: '¿Qué hace el atributo [Wrappable(false)] sobre un método en X++?',
      options: [
        'Marca el método como deprecated y genera una advertencia del compilador',
        'Impide que ese método sea envuelto por extensiones CoC',
        'Desactiva el método en tiempo de ejecución condicionalmente',
        'Convierte el método en estático',
      ],
      correctIndex: 1,
      explanation: '[Wrappable(false)] explícitamente marca un método público como no-envolvible por CoC. Su opuesto, [Wrappable(true)], puede usarse en métodos "final" para permitir su extensión vía CoC.',
      difficulty: 'hard',
    },
    {
      id: 'd1-l03-q07',
      question: '¿Cuándo se permite temporalmente el overlayering en un entorno de desarrollo?',
      options: [
        'Nunca — está completamente prohibido en todas las circunstancias',
        'Solo en entornos de producción con aprobación de Microsoft',
        'Temporalmente para refactorizar código heredado de versiones anteriores (ej. AX 2012) hacia extensiones',
        'Solo si el modelo tiene habilitada la capa SYP en su descriptor',
      ],
      correctIndex: 2,
      explanation: 'Microsoft permite relaxar temporalmente la restricción de overlayering en el descriptor XML del modelo (modificando <Customization>AllowAndWarn</Customization>) exclusivamente para refactorizar código legado. Esto solo funciona en entornos de desarrollo/demo, nunca en producción.',
      difficulty: 'hard',
    },
    {
      id: 'd1-l03-q08',
      question: '¿Dónde encuentras los event handlers disponibles para suscribirte a eventos de un elemento del AOT?',
      options: [
        'En el panel Properties del elemento en el diseñador',
        'En la sección de errores del compilador de Visual Studio',
        'En el archivo descriptor XML del modelo',
        'En el nodo "Events" del elemento dentro de Application Explorer',
      ],
      correctIndex: 3,
      explanation: 'Application Explorer expone un nodo "Events" bajo cada elemento del AOT (tablas, formularios, etc.) que lista todos los eventos del framework y delegates disponibles para suscripción. Desde el menú contextual puedes copiar el signature del event handler.',
      difficulty: 'medium',
    },
  ],
}

export default lesson
