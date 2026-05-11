import type { Lesson } from '@/types'

const lesson: Lesson = {
  id: 'd4-lesson-02',
  domainId: 'd4',
  title: 'Chain of Command y Extensibilidad',
  order: 2,
  xpReward: 10,
  estimatedMinutes: 11,
  content: [
    {
      type: 'text',
      content: 'Chain of Command (CoC) es el mecanismo de extensibilidad de código de D365 F&O que reemplaza al overlayering. Permite envolver (wrap) métodos de clases, tablas y formularios para agregar lógica antes o después de la ejecución original, o incluso reemplazarla condicionalmente usando next.',
    },
    {
      type: 'tip',
      content: 'Reglas de una clase de extensión con CoC:\n1. La clase debe ser final\n2. La clase debe decorarse con [ExtensionOf(classStr(ClassName))]\n3. Los métodos envueltos deben usar next para llamar la implementación base\n4. Si el método base es static, el wrapper también debe ser static\n5. La firma del método no debe incluir valores default de parámetros',
    },
    {
      type: 'code',
      content: '// Chain of Command — ejemplo de extensión de clase:\n[ExtensionOf(classStr(WebShopOrderVal))]\nfinal class WebShopOrderVal_Extension\n{\n    public static void checkQtyValue(int Qty)\n    {\n        // Lógica ANTES del método base\n        if (Qty < 5)\n        {\n            throw error("Quantity must be at least 5");\n        }\n        // Llamada al método base\n        next checkQtyValue(Qty);\n        // Lógica DESPUÉS del método base\n    }\n}\n\n// Para PREVENIR que el código base se ejecute (condicional):\nif (Qty > 10) return; // no llama a next\nnext checkQtyValue(Qty); // solo llama si pasa la condición',
    },
    {
      type: 'text',
      content: 'Event handlers son la otra forma de extensibilidad sin modificar el código base. Se registran como métodos con atributos en una clase separada (no extension class). Los event handlers son post/pre handlers vinculados a eventos del AOT:\n• PreEventHandler — ejecuta antes del método original\n• PostEventHandler — ejecuta después del método original\n• OnValidating / OnValidated — para validaciones en tablas',
    },
    {
      type: 'warning',
      content: 'Diferencia crítica: CoC permite acceder a parámetros, retornar valores y controlar si el código base ejecuta. Los event handlers NO pueden impedir la ejecución del método base ni modificar valores de retorno. Para validaciones complejas que deben poder bloquear la operación, usa CoC, no event handlers.',
    },
    {
      type: 'example',
      content: 'Para extender SalesLine.validateWrite() con CoC y verificar que SalesPrice >= 0:\n\n[ExtensionOf(tableStr(SalesLine))]\nfinal class SalesLine_MyExtension\n{\n    boolean validateWrite()\n    {\n        boolean result = next validateWrite();\n        if (result && this.SalesPrice < 0)\n        {\n            result = checkFailed("SalesPrice must be >= 0");\n        }\n        return result;\n    }\n}',
    },
  ],
  quiz: [
    {
      id: 'd4-l02-q01',
      question: 'Necesitas agregar validación al formulario de creación de purchase orders: mostrar un warning si el vendor directo está en la lista de exclusión. ¿Cuáles son dos formas válidas de implementarlo?',
      options: [
        'Crear una clase con form data source event handler method',
        'Crear una table extension en Application Explorer e implementar la validación',
        'Implementar Chain of Command creando una form extension class',
        'Crear una form extension en Application Explorer e implementar la validación',
      ],
      correctIndex: 2,
      explanation: 'CoC con form extension class y form extension en Application Explorer son las dos formas válidas para agregar validación a un formulario existente.',
      difficulty: 'hard',
    },
    {
      id: 'd4-l02-q02',
      question: 'Necesitas desarrollar un proceso para importar journals de nómina al sistema como operación batch. ¿Qué dos objetos debes crear?',
      options: [
        'Una data contract class con el atributo DataContractAttribute',
        'Una service class con método público que acepta un parámetro de contrato',
        'Una clase que extiende SysOperationServiceBase',
        'Una UIBuilder class que extiende SysOperationAutomaticUIBuilder',
      ],
      correctIndex: 0,
      explanation: 'La data contract class (con DataContractAttribute) define los parámetros, y la service class (extends SysOperationServiceBase) contiene la lógica del batch.',
      difficulty: 'hard',
    },
    {
      id: 'd4-l02-q03',
      question: 'Cuando se elimina un empleado de EmplTable, los registros en EmplBankAccount deben eliminarse automáticamente. ¿Qué deben hacer?',
      options: [
        'Seleccionar las relaciones de foreign key de EmplBankAccount y configurar OnDelete = Cascade',
        'Seleccionar las relaciones de EmplTable y configurar OnDelete = Restricted',
        'Configurar OnDelete = None en ambas tablas',
        'Crear un event handler OnDeleted en EmplTable',
      ],
      correctIndex: 0,
      explanation: 'La propiedad OnDelete = Cascade se configura en la relación de la tabla HIJO (EmplBankAccount), no en la tabla padre. Esto hace que los hijos se eliminen automáticamente.',
      difficulty: 'medium',
    },
    {
      id: 'd4-l02-q04',
      question: 'Extiendes el método validate de SalesLine usando Chain of Command. SalesPrice debe ser >= 0. ¿Qué dos segmentos de código son válidos para la extension class?',
      options: [
        'Opciones que tienen next validate() y retornan boolean — ambas son correctas si la firma es correcta',
        'Solo la opción que usa checkFailed() sin llamar a next',
        'Solo la opción que sobreescribe validateWrite() sin heredar',
        'Una opción que usa return false directamente sin next',
      ],
      correctIndex: 0,
      explanation: 'En CoC, el método envolvente debe llamar a next para ejecutar la implementación base y retornar el resultado boolean. Las firmas correctas que hacen esto son válidas.',
      difficulty: 'hard',
    },
    {
      id: 'd4-l02-q05',
      question: 'Una extensión de clase necesita envolver un método static. ¿Qué regla aplica al método de la extensión?',
      options: [
        'El método de extensión no necesita modificadores especiales',
        'El método de extensión también debe ser declarado static',
        'Los métodos static no pueden envolverse con CoC',
        'El método de extensión debe ser abstract',
      ],
      correctIndex: 1,
      explanation: 'Si el método base es static, el wrapper en la extensión también debe ser static. La firma del método wrapper debe coincidir con el método base (excepto los valores default).',
      difficulty: 'medium',
    },
    {
      id: 'd4-l02-q06',
      question: 'Necesitas que el código base de un método NO ejecute si un parámetro de entrada es mayor a 10. ¿Qué técnica usar?',
      options: [
        'Event handler PreEventHandler — cancela la ejecución del método base',
        'Chain of Command — no llames a next si la condición se cumple',
        'Override del método — sobreescribe completamente la implementación',
        'Delete el método base usando un patch',
      ],
      correctIndex: 1,
      explanation: 'Con CoC, si no llamas a next, el código base no ejecuta. Es la única forma de controlar condicionalmente la ejecución del método base en el modelo de extensibilidad.',
      difficulty: 'medium',
    },
    {
      id: 'd4-l02-q07',
      question: 'Necesitas validar que valores VIN nuevos sean de al menos 10 caracteres cuando se guardan registros. ¿Qué evento de tabla usas para el event handler?',
      options: [
        'validateWrite — evento que valida antes de guardar',
        'onValidatingWrite — el evento correcto para event handlers de validación',
        'onSaving — evento genérico de guardado',
        'beforeSave — evento pre-persistencia',
      ],
      correctIndex: 1,
      explanation: 'validatingWrite (o onValidatingWrite) es el evento correcto para registrar un event handler de validación que se dispara cuando se guardan registros.',
      difficulty: 'medium',
    },
    {
      id: 'd4-l02-q08',
      question: '¿Cuál es la diferencia principal entre Chain of Command (CoC) y Event Handlers para extensibilidad?',
      options: [
        'No hay diferencia práctica, ambos producen el mismo resultado',
        'CoC solo funciona en clases; event handlers solo funcionan en tablas',
        'CoC puede controlar si el código base ejecuta y acceder al valor de retorno; event handlers no pueden',
        'Event handlers son más modernos y reemplazarán a CoC en futuras versiones',
      ],
      correctIndex: 2,
      explanation: 'CoC usa next para controlar la ejecución del código base y puede modificar el retorno. Event handlers ejecutan antes/después pero no pueden interceptar el flujo ni el valor de retorno.',
      difficulty: 'medium',
    },
  ],
}

export default lesson
