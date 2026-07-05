// Complete knitting data: stitches, projects, difficulties

export const LEVELS = {
  basic: { label: "Básico", color: "bg-primary/10 text-primary", icon: "🧶" },
  intermediate: { label: "Intermedio", color: "bg-secondary text-secondary-foreground", icon: "🪡" },
  advanced: { label: "Avanzado", color: "bg-foreground/10 text-foreground", icon: "⭐" }
};

export const STITCHES = [
  // BASIC (5)
  {
    id: "punto-derecho",
    name: "Punto Derecho",
    level: "basic",
    description: "El punto más fundamental del tejido a palillos. Se trabaja insertando la aguja de izquierda a derecha por el frente de la lazada.",
    materials: ["Palillos rectos nº 5 o 6", "Lana gruesa de un solo color", "Tijeras", "Aguja lanera"],
    steps: [
      "Monta 20 puntos en el palillo izquierdo usando el método simple.",
      "Sostén el palillo con los puntos en la mano izquierda y el palillo vacío en la derecha.",
      "Inserta el palillo derecho de izquierda a derecha por el frente del primer punto.",
      "Pasa la hebra por detrás del palillo derecho, de derecha a izquierda.",
      "Engancha la hebra con el palillo derecho y sácala a través del punto.",
      "Deja caer el punto del palillo izquierdo.",
      "Repite con cada punto hasta terminar la vuelta.",
      "Gira el tejido y repite el proceso."
    ],
    tips: [
      "Mantén una tensión uniforme en la hebra.",
      "No aprietes demasiado los puntos al montarlos.",
      "Practica con lana clara para ver mejor los puntos."
    ],
    commonErrors: [
      "Insertar la aguja por detrás en vez de por delante.",
      "No soltar el punto del palillo izquierdo tras tejerlo.",
      "Enrollar la hebra en dirección contraria."
    ],
    solutions: [
      "Verifica siempre que la aguja entre de izquierda a derecha por el frente.",
      "Tras sacar la lazada, desliza el punto viejo fuera del palillo.",
      "La hebra siempre se enrolla de derecha a izquierda alrededor del palillo."
    ],
    projects: [
      {
        level: "niños",
        title: "Pulsera de colores",
        materials: ["Lana gruesa de colores", "Palillos nº 7"],
        steps: ["Monta 4 puntos.", "Teje 15 cm en punto derecho.", "Cierra los puntos.", "Ata los extremos alrededor de la muñeca."],
        tips: "Usa lana de colores brillantes para que sea más divertido."
      },
      {
        level: "básico",
        title: "Paño de cocina",
        materials: ["Lana de algodón", "Palillos nº 5"],
        steps: ["Monta 25 puntos.", "Teje todas las vueltas en punto derecho.", "Continúa hasta 20 cm de largo.", "Cierra los puntos.", "Remata las hebras."],
        tips: "El algodón es ideal porque absorbe bien y se lava fácil."
      },
      {
        level: "intermedio",
        title: "Bufanda larga",
        materials: ["2 ovillos de lana gruesa", "Palillos nº 7"],
        steps: ["Monta 20 puntos.", "Teje en punto derecho durante 150 cm.", "Cierra los puntos.", "Remata las hebras.", "Opcional: agrega flecos en los extremos.", "Bloquea si usas lana natural."],
        tips: "Cuenta las vueltas por grupos de 10 para no perderte."
      },
      {
        level: "avanzado",
        title: "Camino de mesa con diseño en relieve",
        materials: ["3 ovillos de lana de algodón", "Palillos nº 5", "Aguja lanera"],
        steps: ["Monta 40 puntos.", "Teje 5 cm en punto bobo como borde.", "Alterna secciones de punto derecho liso con secciones de nervios (punto derecho en el revés).", "Continúa el patrón hasta 120 cm.", "Teje 5 cm en punto bobo de cierre.", "Cierra los puntos.", "Remata todas las hebras.", "Bloquea húmedo para definir el relieve."],
        tips: "El punto derecho sobre el revés crea un relieve sutil muy elegante."
      }
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/R%C3%A4tstickning.jpg/400px-R%C3%A4tstickning.jpg",
    spriteCol: 0, spriteRow: 0
  },
  {
    id: "punto-reves",
    name: "Punto Revés",
    level: "basic",
    description: "Complemento esencial del punto derecho. Se trabaja insertando la aguja de derecha a izquierda con la hebra por delante.",
    materials: ["Palillos rectos nº 5 o 6", "Lana gruesa", "Tijeras"],
    steps: [
      "Con los puntos en el palillo izquierdo, coloca la hebra por delante del tejido.",
      "Inserta el palillo derecho de derecha a izquierda por el frente del primer punto.",
      "Pasa la hebra alrededor del palillo derecho de derecha a izquierda.",
      "Engancha la hebra y sácala hacia atrás a través del punto.",
      "Deja caer el punto del palillo izquierdo.",
      "Repite hasta terminar la vuelta."
    ],
    tips: [
      "La hebra siempre debe estar por delante antes de insertar la aguja.",
      "El movimiento es el opuesto al punto derecho.",
      "Practica alternando vueltas de derecho y revés para hacer punto jersey."
    ],
    commonErrors: [
      "Olvidar pasar la hebra hacia delante.",
      "Insertar la aguja en dirección equivocada.",
      "Confundir punto derecho con revés."
    ],
    solutions: [
      "Antes de cada punto revés, verifica que la hebra esté al frente.",
      "La aguja siempre entra de derecha a izquierda.",
      "Observa la textura: el revés forma bultitos horizontales."
    ],
    projects: [
      {
        level: "niños",
        title: "Muestra de texturas",
        materials: ["Lana gruesa de color liso", "Palillos nº 7"],
        steps: ["Monta 10 puntos.", "Teje 3 vueltas en punto derecho.", "Teje 3 vueltas en punto revés.", "Observa la diferencia de textura.", "Cierra los puntos."],
        tips: "Ver y tocar la diferencia entre derecho y revés es la mejor forma de aprenderlo."
      },
      {
        level: "básico",
        title: "Paño facial reversible",
        materials: ["Lana de algodón suave", "Palillos nº 5"],
        steps: ["Monta 20 puntos.", "Alterna: vuelta de derecho, vuelta de revés.", "Continúa hasta 15 cm.", "Cierra los puntos.", "Remata las hebras."],
        tips: "El algodón es suave para la piel y fácil de lavar."
      },
      {
        level: "intermedio",
        title: "Cuello tubo sencillo",
        materials: ["1 ovillo de lana suave", "Palillos nº 6", "Aguja lanera"],
        steps: ["Monta 50 puntos.", "Teje en punto jersey por 20 cm.", "Cierra los puntos.", "Dobla el tejido y cose los extremos laterales formando un tubo.", "Remata las hebras interiores.", "Bloquea suavemente con vapor."],
        tips: "Deja 2–3 puntos de borde en punto bobo para que el tubo no se enrolle."
      },
      {
        level: "avanzado",
        title: "Top sin mangas en punto jersey",
        materials: ["4 ovillos de lana media", "Palillos nº 5", "Palillos circulares nº 5", "Aguja lanera"],
        steps: ["Teje el panel trasero: monta según talla y teje jersey hasta el largo deseado.", "Forma las sisas con disminuciones graduales.", "Teje el panel delantero igual con escote en V.", "Une los hombros con costura de tres agujas.", "Cose los laterales.", "Recoge los puntos del cuello y mangas con palillos circulares.", "Teje bordes en punto elástico.", "Bloquea la pieza terminada."],
        tips: "Haz siempre una muestra de tensión antes de comenzar para que la talla sea exacta."
      }
    ],
    image: "https://media.base44.com/images/public/6a499333676168de5ddceb6b/94f586b05_chrome-capture-2026-07-04.png"
  },
  {
    id: "punto-bobo",
    name: "Punto Bobo (Santa Clara)",
    level: "basic",
    description: "Tejido donde todas las vueltas se hacen en punto derecho. Crea una textura con crestas horizontales idénticas en ambas caras, a diferencia del punto derecho que tiene un lado liso y uno de nudos.",
    materials: ["Palillos nº 5 o 6", "Lana gruesa", "Tijeras", "Aguja lanera"],
    steps: [
      "Monta la cantidad de puntos deseada.",
      "Teje toda la primera vuelta en punto derecho.",
      "Gira el tejido.",
      "Teje la segunda vuelta completa en punto derecho.",
      "Continúa repitiendo: cada vuelta es siempre en punto derecho.",
      "El resultado es un tejido con crestas horizontales por ambos lados."
    ],
    tips: [
      "Es el punto más fácil para principiantes porque solo usas un tipo de punto.",
      "No se enrosca como el punto jersey, ideal para bordes.",
      "Dos crestas = 4 vueltas tejidas.",
      "Truco visual: si ves crestas horizontales en ambas caras de la muestra, es Punto Bobo. Si una cara es lisa y la otra tiene nudos, es Punto Derecho (jersey sin alternar)."
    ],
    commonErrors: [
      "Agregar puntos accidentales al inicio de la vuelta.",
      "Tensión muy apretada que impide tejer fluido.",
      "Confundir el lado derecho con el revés (son iguales)."
    ],
    solutions: [
      "Al girar, asegúrate de que la hebra quede hacia atrás antes de tejer.",
      "Relaja las manos y no aprietes la hebra contra el palillo.",
      "Marca un lado con un marcador de puntos para orientarte."
    ],
    projects: [
      {
        level: "niños",
        title: "Posavasos cuadrado",
        materials: ["Restos de lana gruesa de colores", "Palillos nº 7"],
        steps: ["Monta 12 puntos.", "Teje en punto bobo hasta formar un cuadrado.", "Cierra los puntos.", "Remata las hebras."],
        tips: "Cuando el largo es igual al ancho, ¡ya tienes tu cuadrado!"
      },
      {
        level: "básico",
        title: "Marcapáginas tejido",
        materials: ["Lana gruesa de un color", "Palillos nº 7"],
        steps: ["Monta 5 puntos.", "Teje en punto bobo durante 20 cm.", "Cierra los puntos.", "Hace una borla con la hebra sobrante y átala al extremo.", "Remata las hebras."],
        tips: "Punto bobo es perfecto aquí porque no se enrolla ni se tuerce."
      },
      {
        level: "intermedio",
        title: "Bolso de mercado",
        materials: ["2 ovillos de lana rústica", "Palillos nº 8", "Aguja lanera"],
        steps: ["Monta 40 puntos.", "Teje en punto bobo hasta 35 cm de alto.", "Cierra los puntos.", "Dobla por la mitad y cose los laterales.", "Recoge 8 puntos en cada lado para el asa.", "Teje el asa en punto bobo hasta 40 cm.", "Cierra y cose el otro extremo al lado opuesto.", "Remata todas las hebras."],
        tips: "La lana rústica encoge al lavarse así que monta unos puntos de más."
      },
      {
        level: "avanzado",
        title: "Manta de regazo con rayas y borde",
        materials: ["5 ovillos en 2 colores contrastantes", "Palillos nº 8 o 9", "Aguja lanera"],
        steps: ["Monta 90 puntos con el color A.", "Teje 8 cm en punto bobo (borde inferior).", "Alterna: 10 vueltas color A, 10 vueltas color B para crear rayas.", "Mantén siempre 5 puntos de punto bobo en cada lateral como borde.", "Continúa hasta 110 cm.", "Teje 8 cm en punto bobo con color A (borde superior).", "Cierra los puntos.", "Bloquea húmedo para aplanar."],
        tips: "Al cambiar de color, lleva la hebra suelta por el lateral con movimientos sueltos."
      }
    ],
    image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 200'><rect width='300' height='200' fill='%23f5ede0'/><pattern id='bobo' x='0' y='0' width='300' height='22' patternUnits='userSpaceOnUse'><rect x='0' y='4' width='300' height='10' rx='3' fill='%23d4b896'/><rect x='0' y='5' width='300' height='4' rx='2' fill='%23c9a87e' opacity='0.5'/></pattern><rect width='300' height='200' fill='url(%23bobo)'/></svg>",
    spriteCol: 0, spriteRow: 1
  },
  {
    id: "montaje-puntos",
    name: "Montaje de Puntos",
    level: "basic",
    description: "Técnica fundamental para iniciar cualquier proyecto. Consiste en crear los puntos iniciales sobre el palillo antes de comenzar a tejer.",
    materials: ["Palillos rectos nº 5", "Lana gruesa de práctica", "Tijeras"],
    steps: [
      "Haz un nudo corredizo dejando una cola de unos 30 cm.",
      "Coloca el nudo en el palillo izquierdo.",
      "Inserta el palillo derecho en el nudo de izquierda a derecha.",
      "Enrolla la hebra alrededor del palillo derecho.",
      "Saca la lazada a través del nudo.",
      "Pasa la nueva lazada al palillo izquierdo.",
      "Repite insertando el palillo entre los dos últimos puntos.",
      "Continúa hasta tener el número deseado de puntos."
    ],
    tips: [
      "No aprietes demasiado: los puntos deben deslizarse fácilmente.",
      "Cuenta los puntos después de montar para verificar.",
      "Usa el método de dos agujas para un borde más elástico."
    ],
    commonErrors: [
      "Montar demasiado apretado, lo que dificulta la primera vuelta.",
      "No dejar suficiente cola al inicio.",
      "Perder la cuenta de puntos montados."
    ],
    solutions: [
      "Monta sobre dos palillos juntos y luego retira uno.",
      "Calcula la cola: 3 veces el ancho del tejido.",
      "Usa un contador de vueltas o marca cada 10 puntos."
    ],
    projects: [
      {
        level: "niños",
        title: "Collar de puntos de colores",
        materials: ["Lana gruesa de 2 colores", "Palillos nº 8"],
        steps: ["Monta 3 puntos con color A.", "Teje 5 cm.", "Cambia al color B y teje 5 cm más.", "Repite hasta tener 40 cm.", "Cierra los puntos y ata los extremos."],
        tips: "Practicar el montaje con lana gruesa es más fácil porque los puntos se ven mejor."
      },
      {
        level: "básico",
        title: "Tira decorativa para regalo",
        materials: ["Lana de colores", "Palillos nº 6"],
        steps: ["Monta 4 puntos con nudo firme.", "Teje 30 cm en punto bobo.", "Cierra los puntos.", "Usa la tira como lazo para envolver regalos."],
        tips: "El nudo del montaje debe ser ni muy apretado ni muy suelto para deslizar bien."
      },
      {
        level: "intermedio",
        title: "Diadema elástica con botón",
        materials: ["Lana media suave", "Palillos nº 5", "1 botón", "Aguja lanera"],
        steps: ["Monta 10 puntos.", "Teje 3 cm en punto bobo.", "Continúa en punto elástico 1x1 hasta 40 cm.", "Teje 3 cm en punto bobo.", "Cierra los puntos.", "En un extremo haz un ojal (salta 2 puntos).", "Cose el botón en el otro extremo.", "Ajusta al tamaño de cabeza deseado."],
        tips: "Montar con tensión consistente desde el primer punto da un borde de mejor aspecto."
      },
      {
        level: "avanzado",
        title: "Chal rectangularo con borde de encaje básico",
        materials: ["3 ovillos de lana fina", "Palillos nº 4", "Alfileres de bloqueo"],
        steps: ["Monta 80 puntos con el método elástico (dos agujas).", "Teje 5 cm en punto arroz (borde).", "Continúa en punto jersey manteniendo 4 puntos de arroz en cada lateral.", "Al llegar a 140 cm teje 5 cm en punto arroz.", "Cierra de forma elástica (con palillo un número mayor).", "Remata todas las hebras.", "Bloquea húmedo fijando con alfileres.", "Deja secar completamente antes de desprender."],
        tips: "El montaje elástico es clave para que el borde inicial tenga la misma elasticidad que el cierre."
      }
    ],
    image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 200'><rect width='300' height='200' fill='%23eef4f0'/><line x1='10' y1='80' x2='290' y2='80' stroke='%237a9e87' stroke-width='4' stroke-linecap='round'/><line x1='10' y1='84' x2='290' y2='84' stroke='%237a9e87' stroke-width='2' opacity='0.4'/><g fill='none' stroke='%237a9e87' stroke-width='2.5'><ellipse cx='35' cy='110' rx='10' ry='16'/><ellipse cx='75' cy='110' rx='10' ry='16'/><ellipse cx='115' cy='110' rx='10' ry='16'/><ellipse cx='155' cy='110' rx='10' ry='16'/><ellipse cx='195' cy='110' rx='10' ry='16'/><ellipse cx='235' cy='110' rx='10' ry='16'/><ellipse cx='275' cy='110' rx='10' ry='16'/></g><g fill='%237a9e87' opacity='0.5'><circle cx='35' cy='80' r='4'/><circle cx='75' cy='80' r='4'/><circle cx='115' cy='80' r='4'/><circle cx='155' cy='80' r='4'/><circle cx='195' cy='80' r='4'/><circle cx='235' cy='80' r='4'/><circle cx='275' cy='80' r='4'/></g></svg>"
  },
  {
    id: "cerrar-puntos",
    name: "Cerrar Puntos",
    level: "basic",
    description: "Técnica para finalizar el tejido y asegurar que los puntos no se deshagan. Esencial para terminar cualquier proyecto.",
    materials: ["Tejido con puntos en el palillo", "Palillos", "Aguja lanera", "Tijeras"],
    steps: [
      "Teje los primeros 2 puntos de la vuelta normalmente.",
      "Con el palillo izquierdo, levanta el primer punto tejido por encima del segundo.",
      "Deja caer ese primer punto del palillo: queda cerrado.",
      "Teje el siguiente punto.",
      "Repite: levanta el punto anterior sobre el nuevo y déjalo caer.",
      "Continúa hasta que quede un solo punto.",
      "Corta la hebra dejando 15 cm de cola.",
      "Pasa la cola por el último punto y tira para asegurar."
    ],
    tips: [
      "Cierra con tensión relajada para que el borde no quede apretado.",
      "Usa un palillo un número mayor para cerrar más suelto.",
      "Practica cerrar en punto derecho y en punto revés."
    ],
    commonErrors: [
      "Cerrar demasiado apretado, creando un borde que tira.",
      "Olvidar asegurar el último punto.",
      "No dejar suficiente cola para rematar."
    ],
    solutions: [
      "Relaja conscientemente la tensión al cerrar o usa palillo más grande.",
      "Siempre pasa la hebra por el último punto y tira firme.",
      "Deja al menos 15 cm de cola para poder enhebrar la aguja."
    ],
    projects: [
      {
        level: "niños",
        title: "Muestra con borde terminado",
        materials: ["Lana gruesa de color llamativo", "Palillos nº 8"],
        steps: ["Monta 10 puntos.", "Teje 8 cm en punto bobo.", "Cierra los puntos paso a paso con cuidado.", "Asegura el último punto pasando la hebra.", "Remata la cola con la aguja lanera."],
        tips: "Cierra lentamente para que el borde quede parejo desde el principio."
      },
      {
        level: "básico",
        title: "Funda de celular",
        materials: ["Lana de algodón", "Palillos nº 4", "Aguja lanera"],
        steps: ["Monta puntos según el ancho de tu celular.", "Teje en punto bobo hasta el largo del celular x2.", "Cierra los puntos con tensión relajada.", "Dobla y cose un lateral y la base.", "Remata las hebras."],
        tips: "Cierra con un palillo un número más grande para que el borde no apriete."
      },
      {
        level: "intermedio",
        title: "Estuche para lentes con solapa",
        materials: ["Lana de algodón gruesa", "Palillos nº 5", "1 botón", "Aguja lanera"],
        steps: ["Monta 20 puntos.", "Teje 18 cm en punto arroz.", "En la vuelta siguiente cierra solo 8 puntos del centro (ojal de solapa).", "Cierra los puntos restantes normalmente.", "Dobla la pieza y cose laterales y base.", "Cose el botón en la parte frontal alineado con el ojal.", "Remata todas las hebras."],
        tips: "Usa un palillo nº 6 solo para la vuelta de cierre si quieres un borde más elástico."
      },
      {
        level: "avanzado",
        title: "Bolso estructurado con asas",
        materials: ["3 ovillos de lana resistente", "Palillos nº 6", "2 argollas metálicas", "Aguja lanera"],
        steps: ["Monta 50 puntos.", "Teje el cuerpo en punto jersey con bordes de punto bobo por 40 cm.", "Cierra con tensión muy uniforme.", "Teje un segundo panel igual.", "Cose fondo y laterales con costura invisible.", "Teje dos tiras de 40 cm para las asas en punto bobo.", "Cierra las tiras y pásalas por las argollas.", "Cose las asas al interior del bolso.", "Remata y bloquea para dar forma."],
        tips: "Una costura invisible en los laterales da un acabado limpio y profesional."
      }
    ],
    image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 200'><rect width='300' height='200' fill='%23f0ecf8'/><g fill='none' stroke='%238e7bb5' stroke-width='2.5' stroke-linecap='round'><path d='M20,120 Q35,105 50,120 Q65,135 80,120 Q95,105 110,120 Q125,135 140,120 Q155,105 170,120 Q185,135 200,120 Q215,105 230,120 Q245,135 260,120 Q275,105 290,120'/><path d='M20,100 Q35,85 50,100 Q65,115 80,100 Q95,85 110,100 Q125,115 140,100 Q155,85 170,100 Q185,115 200,100 Q215,85 230,100 Q245,115 260,100 Q275,85 290,100'/></g><g fill='%238e7bb5' opacity='0.7'><circle cx='50' cy='120' r='5'/><circle cx='110' cy='120' r='5'/><circle cx='170' cy='120' r='5'/><circle cx='230' cy='120' r='5'/></g><path d='M60,90 Q100,60 140,90' fill='none' stroke='%238e7bb5' stroke-width='2' stroke-dasharray='5,4' marker-end='url(%23arr)'/><defs><marker id='arr' markerWidth='6' markerHeight='6' refX='3' refY='3' orient='auto'><path d='M0,0 L6,3 L0,6 Z' fill='%238e7bb5'/></marker></defs></svg>"
  },

  // INTERMEDIATE (5)
  {
    id: "punto-jersey",
    name: "Punto Jersey (Media)",
    level: "intermediate",
    description: "Alternancia de una vuelta de punto derecho y una de punto revés. Crea una superficie lisa por un lado y con bultitos por el otro.",
    materials: ["Palillos nº 5", "Lana media", "Marcadores de puntos", "Tijeras"],
    steps: [
      "Monta el número de puntos deseado.",
      "Vuelta 1 (derecho del tejido): teje todos los puntos en punto derecho.",
      "Vuelta 2 (revés del tejido): teje todos los puntos en punto revés.",
      "Repite las vueltas 1 y 2 alternadamente.",
      "El lado derecho mostrará columnas de V.",
      "El lado revés mostrará crestas horizontales."
    ],
    tips: [
      "El punto jersey tiende a enrollarse: usa bordes de punto bobo o elástico.",
      "Cuenta las vueltas para no perderte.",
      "El lado liso (V) es el derecho del tejido."
    ],
    commonErrors: [
      "Tejer dos vueltas seguidas del mismo tipo, creando crestas involuntarias.",
      "No reconocer qué lado es el derecho y cuál el revés.",
      "El tejido se enrolla mucho hacia los bordes."
    ],
    solutions: [
      "Usa un marcador en el lado derecho para orientarte.",
      "Las V = derecho, los bultitos = revés.",
      "Agrega 3-4 puntos de borde en punto bobo a cada lado."
    ],
    projects: [
      {
        level: "niños",
        title: "Muñeco-sobre de tela tejida",
        materials: ["Lana gruesa de 2 colores", "Palillos nº 7", "Relleno de algodón"],
        steps: ["Monta 12 puntos.", "Teje 15 cm en punto jersey.", "Cierra los puntos.", "Dobla y cose los lados y el fondo.", "Rellena con algodón.", "Cierra la parte superior cosiendo."],
        tips: "El lado liso del punto jersey queda afuera, el lado con bultitos adentro."
      },
      {
        level: "básico",
        title: "Paño facial suave",
        materials: ["Lana de algodón suave", "Palillos nº 4"],
        steps: ["Monta 22 puntos.", "Teje 4 vueltas en punto bobo.", "Continúa en punto jersey con 2 puntos bobo a cada lado.", "Teje hasta 15 cm.", "Teje 4 vueltas en punto bobo.", "Cierra los puntos.", "Remata."],
        tips: "Los bordes en punto bobo evitan que el paño se enrolle hacia los lados."
      },
      {
        level: "intermedio",
        title: "Gorro reversible",
        materials: ["1 ovillo de lana gruesa", "Palillos circulares nº 7", "Aguja lanera"],
        steps: ["Monta 72 puntos en circular.", "Teje 5 cm de elástico 1x1.", "Continúa en punto jersey por 15 cm.", "Repite 5 cm de elástico.", "Cierra los puntos.", "Cose la corona con costura de estrella.", "Remata las hebras.", "El gorro puede usarse de los dos lados."],
        tips: "En circular, todas las vueltas van en la misma dirección: siempre punto derecho para jersey."
      },
      {
        level: "avanzado",
        title: "Chaleco sin mangas entallado",
        materials: ["4 ovillos de lana media", "Palillos nº 5 y nº 4", "Aguja lanera"],
        steps: ["Teje el panel trasero con disminuciones en las sisas.", "Teje el panel delantero con escote en V.", "Une hombros con costura de tres agujas.", "Cose laterales con costura invisible.", "Recoge puntos del escote con palillo nº 4 y teje borde elástico.", "Recoge puntos de las sisas y teje borde elástico.", "Bloquea la prenda terminada."],
        tips: "Las disminuciones en sisa deben ser simétricas: usa marcadores para ambos lados a la vez."
      }
    ],
    image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 200'><rect width='300' height='200' fill='%23f0e6d3'/><pattern id='jersey' x='0' y='0' width='20' height='20' patternUnits='userSpaceOnUse'><polyline points='0,10 5,4 10,10 15,4 20,10' fill='none' stroke='%23c8a882' stroke-width='2' stroke-linejoin='round'/><polyline points='0,20 5,14 10,20 15,14 20,20' fill='none' stroke='%23c8a882' stroke-width='2' stroke-linejoin='round'/></pattern><rect width='300' height='200' fill='url(%23jersey)'/></svg>",
    spriteCol: 1, spriteRow: 0
  },
  {
    id: "punto-elastico",
    name: "Punto Elástico 1x1",
    level: "intermediate",
    description: "Alternancia de un punto derecho y un punto revés en la misma vuelta. Crea un tejido elástico y reversible, ideal para puños y cuellos.",
    materials: ["Palillos nº 5", "Lana media", "Marcadores de puntos"],
    steps: [
      "Monta un número par de puntos.",
      "Vuelta 1: *1 punto derecho, 1 punto revés*, repite de * a * hasta el final.",
      "Vuelta 2: teje los puntos como se presenten (derecho sobre derecho, revés sobre revés).",
      "Para reconocer: si el punto parece una V, teje derecho; si es un bultito, teje revés.",
      "Repite las vueltas manteniendo el patrón.",
      "El tejido debe verse como columnas alternadas."
    ],
    tips: [
      "Recuerda mover la hebra hacia atrás para derecho y hacia delante para revés.",
      "Monta un número par de puntos para que el patrón cuadre.",
      "Es normal que sea más lento al principio por los cambios de hebra."
    ],
    commonErrors: [
      "Olvidar cambiar la posición de la hebra entre derecho y revés.",
      "Tejer derecho donde va revés y viceversa.",
      "El tejido no queda elástico porque la tensión es muy apretada."
    ],
    solutions: [
      "Haz una pausa consciente antes de cada cambio de punto.",
      "Lee el tejido: V = derecho, bultito = revés.",
      "Relaja la tensión, especialmente al cambiar de tipo de punto."
    ],
    projects: [
      {
        level: "niños",
        title: "Pulsera elástica",
        materials: ["Lana gruesa suave", "Palillos nº 7"],
        steps: ["Monta 10 puntos.", "Teje 3 cm en punto elástico 1x1.", "Cierra los puntos.", "Cose los extremos para formar un anillo.", "Pruébatela en la muñeca."],
        tips: "El punto elástico se estira solo, así que no hace falta que sea exacto."
      },
      {
        level: "básico",
        title: "Muñequera cálida",
        materials: ["Lana media de 1 color", "Palillos nº 5"],
        steps: ["Monta 24 puntos.", "Teje en elástico 1x1 por 15 cm.", "Cierra los puntos elásticamente.", "Cose los extremos formando un tubo.", "Remata las hebras."],
        tips: "Para cerrar elásticamente, usa un palillo un número mayor."
      },
      {
        level: "intermedio",
        title: "Cuello calentador",
        materials: ["2 ovillos de lana suave", "Palillos circulares nº 6"],
        steps: ["Monta 80 puntos en circular.", "Une los puntos cuidando que no se retuerzan.", "Teje en elástico 1x1 por 25 cm.", "Cierra todos los puntos elásticamente.", "Remata las hebras con aguja lanera."],
        tips: "En circular el elástico es completamente simétrico: la versión perfecta para cuello."
      },
      {
        level: "avanzado",
        title: "Calcetines de caña alta",
        materials: ["2 ovillos de lana para calcetines", "Palillos de doble punta nº 3"],
        steps: ["Monta 60 puntos repartidos en 3 agujas.", "Teje 8 cm de elástico 1x1 para el puño.", "Continúa en punto jersey tubular por 18 cm.", "Forma el talón en agujas rectas con 30 puntos.", "Recoge los puntos del talón y une al tejido tubular.", "Teje el pie en tubular 20 cm.", "Disminuye la punta de forma simétrica.", "Cierra con costura Kitchener."],
        tips: "Usa marcadores de inicio de vuelta para no perderte en las agujas de doble punta."
      }
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Ribbstickning.jpg/400px-Ribbstickning.jpg",
    spriteCol: 2, spriteRow: 0
  },
  {
    id: "punto-arroz",
    name: "Punto Arroz",
    level: "intermediate",
    description: "Patrón que alterna punto derecho y revés de forma escalonada entre vueltas. Crea una textura granulada que no se enrolla.",
    materials: ["Palillos nº 5", "Lana media", "Marcadores"],
    steps: [
      "Monta un número impar de puntos.",
      "Vuelta 1: *1 derecho, 1 revés*, repite, termina con 1 derecho.",
      "Vuelta 2: repite igual que la vuelta 1.",
      "El truco es: donde hay un derecho en la vuelta anterior, teje revés, y viceversa.",
      "Esto crea la textura granulada característica.",
      "Repite las dos vueltas hasta alcanzar el largo deseado."
    ],
    tips: [
      "Si ves una V, teje revés encima; si ves bultito, teje derecho encima.",
      "Es un punto reversible: ambos lados son iguales.",
      "Ideal para mantas porque no se enrolla."
    ],
    commonErrors: [
      "Seguir el mismo patrón de la vuelta anterior en vez de alternarlo.",
      "Perder el patrón al distraerse.",
      "Confundir punto arroz con punto elástico."
    ],
    solutions: [
      "Recuerda: siempre teje lo contrario de lo que ves.",
      "Usa marcadores y cuenta las vueltas.",
      "En elástico los puntos se alinean en columnas; en arroz se alternan."
    ],
    projects: [
      {
        level: "niños",
        title: "Pequeño tapete para la mesa",
        materials: ["Lana gruesa de 1 color", "Palillos nº 8"],
        steps: ["Monta 15 puntos.", "Teje en punto arroz hasta 12 cm.", "Cierra los puntos.", "Remata las hebras."],
        tips: "Teje lo contrario de lo que ves: si hay un bultito, teje derecho encima."
      },
      {
        level: "básico",
        title: "Posavasos texturizado",
        materials: ["Lana de algodón", "Palillos nº 5"],
        steps: ["Monta 21 puntos (impar).", "Teje en punto arroz hasta obtener un cuadrado.", "Cierra los puntos.", "Remata las hebras."],
        tips: "El punto arroz no se enrolla, por eso es ideal para accesorios planos."
      },
      {
        level: "intermedio",
        title: "Funda de almohadón",
        materials: ["2 ovillos de lana media", "Palillos nº 6", "3 botones", "Aguja lanera"],
        steps: ["Monta 51 puntos.", "Teje panel frontal en punto arroz hasta 40 cm.", "Cierra los puntos.", "Teje panel trasero igual.", "Cose tres lados.", "En la abertura del cuarto lado, cose 3 botones uniformemente.", "Haz los ojales a mano en el panel frontal.", "Introduce el almohadón."],
        tips: "Los botones deben quedar centrados y equidistantes para un cierre elegante."
      },
      {
        level: "avanzado",
        title: "Chal cuadrado con degradado de puntos",
        materials: ["3 ovillos en colores diferentes", "Palillos nº 6", "Aguja lanera"],
        steps: ["Monta 3 puntos.", "Aumenta al inicio y final de cada vuelta impar.", "Mantén las primeras 30 vueltas en punto arroz puro.", "En las siguientes 30 vueltas, alterna bandas: 4 vueltas arroz, 4 vueltas jersey.", "En las últimas 30 vueltas, teje todo en jersey.", "Cambia de color entre secciones.", "Cierra de forma elástica.", "Bloquea para definir las texturas."],
        tips: "La transición gradual entre texturas se ve más suave si los colores también cambian progresivamente."
      }
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Mosstickning.jpg/400px-Mosstickning.jpg",
    spriteCol: 1, spriteRow: 1
  },
  {
    id: "aumentos",
    name: "Aumentos (Kfb)",
    level: "intermediate",
    description: "Técnica para agregar puntos al tejido y dar forma. Se teje el mismo punto por delante y por detrás antes de dejarlo caer.",
    materials: ["Palillos nº 5", "Lana media", "Marcadores de puntos"],
    steps: [
      "Identifica el punto donde harás el aumento.",
      "Inserta el palillo derecho en el punto como para tejer derecho.",
      "Teje el punto derecho pero NO lo dejes caer del palillo izquierdo.",
      "Sin soltar, inserta el palillo derecho por la parte trasera del mismo punto.",
      "Teje derecho por detrás.",
      "Ahora sí, deja caer el punto del palillo izquierdo.",
      "Has creado dos puntos a partir de uno."
    ],
    tips: [
      "El aumento Kfb deja una pequeña barrita visible; úsalo donde no sea estético un aumento invisible.",
      "Para aumentos invisibles, prueba el M1 (levantar hebra entre puntos).",
      "Marca los puntos de aumento con marcadores."
    ],
    commonErrors: [
      "Soltar el punto antes de tejer por detrás.",
      "No insertar correctamente por la parte trasera.",
      "Hacer el aumento en el punto equivocado."
    ],
    solutions: [
      "Mantén firme el punto en el palillo izquierdo hasta completar ambas lazadas.",
      "Gira ligeramente el palillo para acceder a la parte trasera del punto.",
      "Cuenta los puntos antes y después para verificar."
    ],
    projects: [
      {
        level: "niños",
        title: "Triángulo arcoíris",
        materials: ["Lana gruesa de 2 colores", "Palillos nº 8"],
        steps: ["Monta 3 puntos.", "Teje derecho aumentando 1 punto al inicio de cada vuelta.", "Sigue hasta 15 puntos.", "Cierra los puntos.", "¡Tienes un triángulo!"],
        tips: "Cada vuelta tendrás un punto más: cuenta al final para verificar."
      },
      {
        level: "básico",
        title: "Hoja decorativa",
        materials: ["Lana verde media", "Palillos nº 4"],
        steps: ["Monta 3 puntos.", "Aumenta 1 punto al inicio y al final de cada vuelta impar.", "Continúa hasta 15 puntos (forma la parte ancha de la hoja).", "Ahora disminuye 1 punto al inicio y final de cada vuelta impar.", "Cierra al llegar a 3 puntos.", "Remata las hebras."],
        tips: "Usa marcadores en los puntos de aumento para no olvidarte ninguno."
      },
      {
        level: "intermedio",
        title: "Cojín triangular relleno",
        materials: ["2 ovillos de lana gruesa", "Palillos nº 7", "Relleno de fibra", "Aguja lanera"],
        steps: ["Monta 3 puntos.", "Aumenta al inicio y fin de cada vuelta hasta tener 60 puntos.", "Cierra los puntos.", "Teje un segundo triángulo igual.", "Coloca los dos triangulos cara a cara y cose 2 lados.", "Rellena con fibra.", "Cierra el tercer lado.", "Remata todas las hebras."],
        tips: "Un aumento limpio en cada extremo crea bordes en diagonal bien definidos."
      },
      {
        level: "avanzado",
        title: "Chal top-down con estrías de aumento",
        materials: ["3 ovillos de lana fina", "Palillos circulares nº 4", "Marcadores de puntos"],
        steps: ["Monta 3 puntos.", "Coloca marcadores antes y después del punto central.", "Vuelta derecho: aumenta con M1 antes y después de cada marcador.", "Vuelta revés: teje todo en revés.", "Repite hasta conseguir el ancho deseado.", "Cierra de forma muy elástica.", "Bloquea húmedo fijando con alfileres.", "Deja secar completamente."],
        tips: "Los aumentos M1 (levantar hebra) son más invisibles que el Kfb en proyectos delicados."
      }
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Howtoknit.jpg/400px-Howtoknit.jpg",
    spriteCol: 1, spriteRow: 2
  },
  {
    id: "disminuciones",
    name: "Disminuciones (Ssk / K2tog)",
    level: "intermediate",
    description: "Técnicas para reducir puntos y dar forma al tejido. K2tog se inclina a la derecha; SSK se inclina a la izquierda.",
    materials: ["Palillos nº 5", "Lana media", "Marcadores de puntos"],
    steps: [
      "K2tog (inclinación derecha): Inserta el palillo en los siguientes 2 puntos juntos.",
      "Teje ambos como un solo punto derecho.",
      "SSK (inclinación izquierda): Desliza el primer punto al palillo derecho como si fueras a tejer derecho.",
      "Desliza el segundo punto igual.",
      "Inserta el palillo izquierdo en ambos puntos deslizados por delante.",
      "Teje juntos a través de la parte trasera.",
      "En ambos casos, 2 puntos se convierten en 1."
    ],
    tips: [
      "Usa K2tog en el lado derecho y SSK en el izquierdo para simetría.",
      "Las disminuciones pareadas dan un acabado profesional.",
      "Practica ambas hasta sentirte cómoda."
    ],
    commonErrors: [
      "Confundir la dirección de inclinación.",
      "Deslizar los puntos en SSK como revés en vez de como derecho.",
      "No mantener la tensión uniforme al tejer juntos."
    ],
    solutions: [
      "K2tog = inclinación derecha (final de sección); SSK = izquierda (inicio).",
      "En SSK, cada punto se desliza como si fueras a tejer derecho.",
      "Relaja ligeramente la tensión antes de tejer los dos juntos."
    ],
    projects: [
      {
        level: "niños",
        title: "Corazón plano tejido",
        materials: ["Lana gruesa roja o rosa", "Palillos nº 8"],
        steps: ["Monta 20 puntos.", "Teje 5 vueltas en punto derecho.", "Empieza a disminuir 1 punto en cada extremo cada vuelta.", "Cuando queden 4 puntos, cierra.", "Remata las hebras."],
        tips: "No importa si no queda perfecto: la forma se irá viendo al continuar."
      },
      {
        level: "básico",
        title: "Bolsa de lavanda triangular",
        materials: ["Lana media de color claro", "Palillos nº 4", "Lavanda seca"],
        steps: ["Monta 20 puntos.", "Teje en punto bobo.", "Disminuye 1 punto al inicio de cada vuelta hasta quedar con 2 puntos.", "Cierra esos 2 puntos.", "Dobla la pieza formando un triángulo.", "Cose dos lados.", "Rellena con lavanda.", "Cierra el tercer lado."],
        tips: "Usar K2tog en cada vuelta crea una línea diagonal muy limpia."
      },
      {
        level: "intermedio",
        title: "Gorrito de bebé con corona en estrella",
        materials: ["1 ovillo de lana suave de bebé", "Palillos nº 4", "Aguja lanera"],
        steps: ["Monta 60 puntos.", "Teje 3 cm en elástico 1x1.", "Continúa en punto jersey por 10 cm.", "Vuelta de disminución: K2tog cada 6 puntos.", "Teje 2 vueltas normales.", "Repite: K2tog cada 5 puntos.", "Continúa disminuyendo hasta quedar 8 puntos.", "Corta la hebra, enhébra y pásala por los 8 puntos restantes.", "Aprieta y remata."],
        tips: "Las disminuciones pareadas (K2tog cada N puntos) dan una corona simétrica en estrella."
      },
      {
        level: "avanzado",
        title: "Calcetines a dos agujas con talón alemán",
        materials: ["1 ovillo de lana para calcetines", "Palillos de doble punta nº 2.5"],
        steps: ["Monta 64 puntos en 4 agujas.", "Teje 8 cm de elástico 1x1.", "Continúa en jersey tubular 18 cm.", "Forma el talón con 32 puntos usando el método alemán.", "Recoge los puntos laterales del talón y une al tubo.", "Teje el pie 18 cm.", "Disminuye la punta con SSK al inicio y K2tog al final de las agujas de cada lado.", "Cierra con costura Kitchener."],
        tips: "El talón alemán es el más fácil de alinear: cuenta siempre desde la marca central."
      }
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/K2tog_decrease.jpg/400px-K2tog_decrease.jpg",
    spriteCol: 2, spriteRow: 2
  },

  // ADVANCED (5)
  {
    id: "punto-calado",
    name: "Punto Calado (Lazada)",
    level: "advanced",
    description: "Crea agujeros decorativos combinando lazadas (yarn over) con disminuciones. Base de muchos patrones de encaje.",
    materials: ["Palillos nº 4 o 5", "Lana fina o media", "Marcadores de puntos", "Bloqueadores"],
    steps: [
      "La lazada (yo) se hace pasando la hebra sobre el palillo derecho de adelante hacia atrás.",
      "Esto crea un punto nuevo y un agujero.",
      "Para mantener el conteo, acompaña cada lazada con una disminución (K2tog o SSK).",
      "Patrón básico de calado: *K2tog, yo*, repite.",
      "En la vuelta de retorno, teje la lazada como un punto normal.",
      "El bloqueo es esencial para abrir los calados."
    ],
    tips: [
      "Cuenta siempre los puntos al final de cada vuelta.",
      "Usa marcadores entre repeticiones del patrón.",
      "Teje una muestra antes de comenzar un proyecto grande."
    ],
    commonErrors: [
      "Olvidar la disminución que acompaña a la lazada (se suman puntos).",
      "No reconocer la lazada en la vuelta de retorno.",
      "Tensión irregular que distorsiona los calados."
    ],
    solutions: [
      "Siempre empareja cada lazada con su disminución correspondiente.",
      "La lazada se ve como una hebra suelta sobre el palillo: teje normalmente.",
      "Mantén tensión constante y bloquea el tejido terminado."
    ],
    projects: [
      {
        level: "niños",
        title: "Banda con agujeros decorativos",
        materials: ["Lana gruesa de color vivo", "Palillos nº 7"],
        steps: ["Monta 11 puntos.", "Teje 3 vueltas en punto bobo.", "En la 4a vuelta: *2 derecho, lazada, K2tog*, repite.", "Teje 3 vueltas en punto bobo.", "Cierra los puntos."],
        tips: "Cada lazada crea un agujero bonito: es magia del tejido."
      },
      {
        level: "básico",
        title: "Paño con borde de calado",
        materials: ["Lana de algodón media", "Palillos nº 4"],
        steps: ["Monta 25 puntos.", "Teje 4 vueltas en punto bobo.", "Teje 4 vueltas con patrón: K2tog, lazada, repite.", "Teje 10 vueltas en punto bobo.", "Repite el patrón de calado 4 vueltas.", "Teje 4 vueltas de punto bobo.", "Cierra los puntos."],
        tips: "Cuenta los puntos al terminar cada vuelta de calado para verificar el conteo."
      },
      {
        level: "intermedio",
        title: "Pañuelo calado en zigzag",
        materials: ["1 ovillo de lana fina", "Palillos nº 3.5", "Alfileres de bloqueo"],
        steps: ["Monta 31 puntos.", "Teje 4 vueltas en punto bobo.", "Repite este patrón: vuelta derecho con calado en zigzag, vuelta revés liso.", "Continúa el patrón hasta 50 cm.", "Teje 4 vueltas en punto bobo.", "Cierra los puntos.", "Bloquea húmedo con alfileres.", "Deja secar completamente."],
        tips: "El bloqueo transforma el calado: siempre bloquea antes de dar por terminado el proyecto."
      },
      {
        level: "avanzado",
        title: "Chal de encaje triangular",
        materials: ["2 ovillos de lana fina tipo mohair", "Palillos circulares nº 4", "Alfileres de bloqueo"],
        steps: ["Monta 3 puntos.", "Aumenta con lazadas a cada lado del punto central.", "Incorpora patrón de encaje con repetición de 8 puntos desde la vuelta 20.", "Alterna secciones de encaje con secciones de jersey.", "Al llegar al ancho deseado teje un borde de calado más denso.", "Cierra muy elásticamente.", "Remoja en agua fría 20 min.", "Bloquea con alfileres marcando cada punto del borde.", "Deja secar 24 horas."],
        tips: "El mohair mohair abre el encaje de forma espectacular: no lo saltes por un hilo más económico."
      }
    ],
    image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 200'><rect width='300' height='200' fill='%23fdf5ee'/><pattern id='lace' x='0' y='0' width='40' height='40' patternUnits='userSpaceOnUse'><rect width='40' height='40' fill='none' stroke='%23b5896a' stroke-width='1' opacity='0.3'/><circle cx='20' cy='20' r='7' fill='none' stroke='%23b5896a' stroke-width='2'/><line x1='0' y1='0' x2='40' y2='40' stroke='%23b5896a' stroke-width='1' opacity='0.4'/><line x1='40' y1='0' x2='0' y2='40' stroke='%23b5896a' stroke-width='1' opacity='0.4'/></pattern><rect width='300' height='200' fill='url(%23lace)'/><pattern id='lace2' x='20' y='20' width='40' height='40' patternUnits='userSpaceOnUse'><circle cx='20' cy='20' r='5' fill='none' stroke='%23b5896a' stroke-width='1.5' opacity='0.6'/></pattern><rect width='300' height='200' fill='url(%23lace2)'/></svg>"
  },
  {
    id: "trenzas",
    name: "Trenzas (Cables)",
    level: "advanced",
    description: "Patrón que cruza grupos de puntos para crear relieves tridimensionales que simulan cuerdas o trenzas.",
    materials: ["Palillos nº 5 o 6", "Aguja auxiliar para trenzas", "Lana gruesa", "Marcadores"],
    steps: [
      "Teje hasta llegar a los puntos de la trenza.",
      "Desliza los primeros 2-3 puntos de la trenza a la aguja auxiliar.",
      "Sostén la aguja auxiliar al frente (trenza izquierda) o atrás (trenza derecha).",
      "Teje los siguientes 2-3 puntos en punto derecho del palillo izquierdo.",
      "Teje los puntos de la aguja auxiliar en punto derecho.",
      "Continúa tejiendo normalmente hasta la siguiente trenza.",
      "Repite el cruce cada cierto número de vueltas según el patrón."
    ],
    tips: [
      "Usa una aguja auxiliar más fina que tus palillos para que no estorbe.",
      "Frente = trenza se inclina a la izquierda; atrás = a la derecha.",
      "Las trenzas consumen más lana: compra un 20% extra."
    ],
    commonErrors: [
      "Poner la aguja auxiliar del lado equivocado (frente vs. atrás).",
      "Tensión demasiado apretada en los puntos cruzados.",
      "Perder puntos de la aguja auxiliar."
    ],
    solutions: [
      "Marca en el patrón si el cruce es frontal o trasero.",
      "Relaja la tensión al cruzar; se ajustará naturalmente.",
      "Usa una aguja auxiliar con curva que evite que los puntos se caigan."
    ],
    projects: [
      {
        level: "niños",
        title: "Muestra de trenza con hilo",
        materials: ["Lana gruesa de 1 color", "Palillos nº 8", "Lápiz o palillo auxiliar"],
        steps: ["Monta 12 puntos.", "Teje 5 vueltas en punto derecho.", "Haz el primer cruce: pasa 3 puntos al lápiz, teje los 3 siguientes, luego teje los del lápiz.", "Teje 5 vueltas normales.", "Repite el cruce.", "Cierra los puntos."],
        tips: "Un lápiz funciona como aguja auxiliar cuando eres principiante."
      },
      {
        level: "básico",
        title: "Banda para el pelo con trenza",
        materials: ["Lana media suave", "Palillos nº 5", "Aguja auxiliar", "Aguja lanera"],
        steps: ["Monta 14 puntos.", "Teje 2 puntos revés en cada lado y 10 puntos derecho en el centro.", "Cada 6 vueltas cruza los 10 puntos centrales en dos grupos de 5.", "Continúa hasta 50 cm.", "Cierra los puntos.", "Cose los extremos para formar un aro."],
        tips: "El tejido de revés en los bordes resalta la trenza central haciéndola más visible."
      },
      {
        level: "intermedio",
        title: "Bufanda tubo con trenza lateral",
        materials: ["2 ovillos de lana gruesa", "Palillos nº 7", "Aguja auxiliar", "Aguja lanera"],
        steps: ["Monta 30 puntos.", "Distribuye: 10 puntos revés, 10 puntos trenza, 10 puntos revés.", "Teje 100 cm manteniendo el patrón.", "Cruza la trenza cada 8 vueltas.", "Cierra los puntos.", "Cose los extremos cortos formando un tubo.", "Remata las hebras."],
        tips: "Las secciones de revés a cada lado de la trenza la hacen destacar en relieve."
      },
      {
        level: "avanzado",
        title: "Cojín aran con múltiples trenzas",
        materials: ["4 ovillos de lana gruesa", "Palillos nº 6", "Aguja auxiliar", "Relleno 45x45 cm"],
        steps: ["Diseña la distribución de trenzas en papel (ej: 3 trenzas de diferente anchura).", "Monta 80 puntos.", "Teje el panel frontal con el diseño de trenzas intercaladas.", "Cada trenza tiene su frecuencia de cruce diferente.", "Teje el panel trasero en punto jersey.", "Bloquea el panel frontal en húmedo.", "Cose 3 lados con costura invisible.", "Introduce el relleno.", "Cierra el cuarto lado."],
        tips: "Las trenzas con cruces más frecuentes quedan más apretadas: úsalas para crear contraste visual."
      }
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Fl%C3%A4tstickning.jpg/400px-Fl%C3%A4tstickning.jpg",
    spriteCol: 3, spriteRow: 1
  },
  {
    id: "jacquard",
    name: "Jacquard (Fair Isle)",
    level: "advanced",
    description: "Técnica de tejido con dos o más colores por vuelta, creando patrones geométricos. La hebra no usada se lleva por detrás.",
    materials: ["Palillos nº 4 o 5", "Lanas de 2-3 colores contrastantes", "Marcadores", "Gráfico del patrón"],
    steps: [
      "Elige un patrón gráfico donde cada cuadro = un punto.",
      "Monta los puntos con el color principal.",
      "Teje siguiendo el gráfico: cambia de color según corresponda.",
      "La hebra del color no utilizado se lleva por detrás del tejido (flotan).",
      "Las flotantes no deben superar los 5 puntos: atrapa la hebra cada 3-4 puntos.",
      "Mantén tensión uniforme en ambos colores.",
      "Lee las vueltas del derecho de derecha a izquierda y las del revés de izquierda a derecha."
    ],
    tips: [
      "Usa lanas del mismo grosor y material para ambos colores.",
      "Sostén un color en cada mano para mayor velocidad.",
      "No tires de las flotantes: el tejido se fruncirá."
    ],
    commonErrors: [
      "Flotantes demasiado largas que se enganchan.",
      "Tensión desigual entre colores que deforma el tejido.",
      "Leer el gráfico en la dirección equivocada."
    ],
    solutions: [
      "Atrapa las flotantes cada 3 puntos máximo.",
      "Practica sostener ambos colores con tensión similar.",
      "Marca la dirección de lectura en el gráfico."
    ],
    projects: [
      {
        level: "niños",
        title: "Muestra de rayas de colores",
        materials: ["Lana gruesa en 2 colores", "Palillos nº 8"],
        steps: ["Monta 15 puntos con color A.", "Teje 3 vueltas.", "Cambia al color B y teje 3 vueltas.", "Alterna los colores 4 veces más.", "Cierra los puntos."],
        tips: "Lleva la hebra del otro color por el lateral para no cortar y volver a anudar."
      },
      {
        level: "básico",
        title: "Posavasos a cuadros",
        materials: ["Lana media en 2 colores contrastantes", "Palillos nº 5"],
        steps: ["Diseña un gráfico de 20x20 cuadros en papel cuadriculado.", "Monta 20 puntos con el color A.", "Sigue el gráfico: cambia de color punto a punto.", "Continúa hasta completar el gráfico.", "Cierra los puntos.", "Remata todas las hebras por detrás."],
        tips: "Las flotantes no deben superar 5 puntos sin atraparlas o tirarán el tejido."
      },
      {
        level: "intermedio",
        title: "Gorro Fair Isle con motivo geométrico",
        materials: ["2 ovillos de lana media en 2 colores", "Palillos circulares nº 5"],
        steps: ["Monta 80 puntos en circular.", "Teje 4 cm de elástico 1x1 en color principal.", "Sigue un gráfico geométrico de 8 puntos de repetición.", "Continúa hasta completar el patrón.", "Teje 3 cm de jersey.", "Disminuye para la corona cada 8 puntos.", "Cierra y remata."],
        tips: "En circular nunca hay vuelta de revés: lee el gráfico siempre de derecha a izquierda."
      },
      {
        level: "avanzado",
        title: "Manoplas noruegas con patrón completo",
        materials: ["2 ovillos en colores contrastantes", "Palillos de doble punta nº 4", "Retazo para el pulgar"],
        steps: ["Monta 44 puntos en 4 agujas.", "Teje 5 cm de elástico en color principal.", "Sigue el gráfico noruego de 11 puntos de repetición.", "Marca los puntos del pulgar y colócalos en aguja de espera.", "Cierra los puntos del pulgar provisoriamente.", "Completa la manopla hasta la punta.", "Disminuye simétricamente hasta cerrar.", "Recupera puntos del pulgar y téjelo.", "Repite para la segunda manopla."],
        tips: "Haz las dos manoplas en paralelo (una vuelta de cada) para que queden simétricas."
      }
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Jacquardbreien_voorzijde.jpg/400px-Jacquardbreien_voorzijde.jpg",
    spriteCol: 4, spriteRow: 1
  },
  {
    id: "punto-brioche",
    name: "Punto Brioche",
    level: "advanced",
    description: "Tejido doble y esponjoso donde se trabaja con puntos deslizados y lazadas. Crea un tejido grueso y reversible.",
    materials: ["Palillos nº 6 o 7", "Lana gruesa (se usa el doble)", "Marcadores"],
    steps: [
      "Monta un número impar de puntos.",
      "Vuelta preparatoria: *1 derecho, desliza 1 con lazada*, repite.",
      "Vuelta 1: *Desliza 1 con lazada, teje junto el punto deslizado con su lazada en derecho*, repite.",
      "Vuelta 2: *Teje junto el punto deslizado con su lazada en derecho, desliza 1 con lazada*, repite.",
      "Repite las vueltas 1 y 2.",
      "El tejido crece lentamente pero queda muy mullido."
    ],
    tips: [
      "El brioche usa casi el doble de lana que un tejido normal.",
      "Es genial con dos colores: cada lado muestra un color diferente.",
      "Practica con lana gruesa y clara para ver bien los puntos."
    ],
    commonErrors: [
      "Olvidar la lazada al deslizar el punto.",
      "Tejer la lazada y el punto por separado en vez de juntos.",
      "Perder la cuenta de qué vuelta estás."
    ],
    solutions: [
      "Siempre que deslices, haz la lazada: van juntas.",
      "Identifica el par lazada+punto y teje ambos como uno solo.",
      "Numera las vueltas o usa un contador."
    ],
    projects: [
      {
        level: "niños",
        title: "Muestra esponjosa de brioche",
        materials: ["Lana gruesa y suave de color claro", "Palillos nº 8"],
        steps: ["Monta 11 puntos.", "Vuelta preparatoria: alterna derecho y desliza-con-lazada.", "Practica 10 cm de patrón brioche.", "Cierra los puntos.", "Toca la diferencia con tu tejido anterior."],
        tips: "El brioche es muy grueso y suave: ¡parece una esponja!"
      },
      {
        level: "básico",
        title: "Bufanda corta brioche",
        materials: ["1 ovillo de lana gruesa", "Palillos nº 7"],
        steps: ["Monta 15 puntos.", "Teje la vuelta preparatoria.", "Continúa en brioche hasta 60 cm.", "Cierra los puntos de forma relajada.", "Remata las hebras."],
        tips: "El brioche usa más lana de lo habitual: parte con al menos un ovillo completo."
      },
      {
        level: "intermedio",
        title: "Bufanda bicolor reversible",
        materials: ["2 ovillos en colores contrastantes", "Palillos nº 7", "Aguja lanera"],
        steps: ["Monta con color A.", "Vuelta preparatoria con color A.", "Alterna: vuelta con color A (deslizados), vuelta con color B (tejidos juntos).", "Cada lado mostrará un color dominante diferente.", "Continúa hasta 140 cm.", "Cierra con color A.", "Remata todas las hebras."],
        tips: "El truco bicolor es que un color siempre 'desliza' y el otro siempre 'teje junto'."
      },
      {
        level: "avanzado",
        title: "Cojín brioche bicolor con diseño de rombos",
        materials: ["3 ovillos en 2 colores", "Palillos nº 6", "Relleno 45x45 cm"],
        steps: ["Monta 80 puntos en brioche bicolor.", "Sigue un gráfico de rombos alternando los papeles de cada color.", "Al llegar a la mitad del gráfico, el diseño se invierte.", "Teje hasta 45 cm.", "Bloquea el panel húmedo.", "Teje el panel trasero en brioche liso.", "Cose 3 lados con costura invisible.", "Introduce el relleno.", "Cierra el cuarto lado."],
        tips: "El gráfico de rombos se logra cambiando qué color 'lidera' cada sección."
      }
    ],
    image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 200'><rect width='300' height='200' fill='%23fdf0eb'/><pattern id='brioche' x='0' y='0' width='30' height='28' patternUnits='userSpaceOnUse'><ellipse cx='15' cy='10' rx='9' ry='7' fill='%23c47a5a' opacity='0.85'/><ellipse cx='15' cy='10' rx='6' ry='4' fill='%23e8a98a' opacity='0.7'/><rect x='13' y='17' width='4' height='4' fill='%23c47a5a' opacity='0.3'/></pattern><rect width='300' height='200' fill='url(%23brioche)'/><pattern id='brioche2' x='15' y='14' width='30' height='28' patternUnits='userSpaceOnUse'><ellipse cx='15' cy='10' rx='9' ry='7' fill='%23c47a5a' opacity='0.6'/><ellipse cx='15' cy='10' rx='6' ry='4' fill='%23e8a98a' opacity='0.5'/></pattern><rect width='300' height='200' fill='url(%23brioche2)'/></svg>"
  },
  {
    id: "intarsia",
    name: "Intarsia",
    level: "advanced",
    description: "Técnica para crear bloques de color independientes sin flotantes. Cada sección de color usa su propia bobina de hilo.",
    materials: ["Palillos nº 5", "Lanas de varios colores", "Bobinas para lana", "Gráfico del diseño"],
    steps: [
      "Prepara bobinas individuales para cada sección de color.",
      "Teje con el primer color hasta el punto de cambio según el gráfico.",
      "Al cambiar de color, cruza las hebras: pasa el nuevo color por debajo del anterior.",
      "Esto entrelaza los colores y evita agujeros en la unión.",
      "Continúa con el nuevo color hasta el siguiente cambio.",
      "En la vuelta de retorno, cruza los hilos de la misma manera.",
      "Al terminar, remata cada sección de color por separado."
    ],
    tips: [
      "Siempre cruza las hebras al cambiar de color para evitar agujeros.",
      "Usa bobinas pequeñas para que no se enreden.",
      "Trabaja con pocos colores al principio."
    ],
    commonErrors: [
      "No cruzar las hebras al cambiar de color (quedan agujeros).",
      "Las bobinas se enredan entre sí.",
      "Tensión irregular en los cambios de color."
    ],
    solutions: [
      "Siempre pasa el nuevo color por debajo del anterior.",
      "Desenreda las bobinas cada pocas vueltas.",
      "Practica mantener tensión constante en los puntos de unión."
    ],
    projects: [
      {
        level: "niños",
        title: "Bandera tricolor de práctica",
        materials: ["Lana gruesa en 3 colores", "Palillos nº 8", "Bobinas pequeñas"],
        steps: ["Monta 24 puntos.", "Divide en 3 secciones de 8: cada una con una bobina de color.", "Teje 12 cm cruzando las hebras en cada cambio.", "Cierra los puntos.", "Observa cómo los colores no se mezclan."],
        tips: "Cada color va en su propia mini bobina para que no se enrede todo."
      },
      {
        level: "básico",
        title: "Paño con corazón de color",
        materials: ["Lana de algodón en 2 colores", "Palillos nº 5", "Gráfico de corazón simple"],
        steps: ["Dibuja un corazón de 15x12 puntos en papel cuadriculado.", "Monta 25 puntos con el color de fondo.", "Cuando llegues al gráfico, introduce la bobina del color del corazón.", "Cruza las hebras en cada cambio de color.", "Continúa hasta completar el corazón.", "Cierra y remata todas las hebras."],
        tips: "Cruzar la hebra nueva por debajo de la anterior es lo que evita los agujeros."
      },
      {
        level: "intermedio",
        title: "Paño con diseño geométrico de 3 colores",
        materials: ["Lana de algodón en 3 colores", "Palillos nº 5", "Bobinas", "Gráfico geométrico"],
        steps: ["Diseña un gráfico de 35x35 puntos con triángulos o rombos.", "Monta 35 puntos.", "Prepara bobinas para cada sección de color del gráfico.", "Teje siguiendo el gráfico cruzando hebras en cada cambio.", "Mantén tensión uniforme en las uniones.", "Cierra los puntos.", "Remata todas las hebras por el revés.", "Bloquea suavemente."],
        tips: "Cuantos menos colores simultáneos, más manejable será el proyecto."
      },
      {
        level: "avanzado",
        title: "Cojín con inicial en intarsia",
        materials: ["2 ovillos de lana gruesa en 2 colores", "Palillos nº 7", "Bobinas", "Relleno 40x40 cm"],
        steps: ["Diseña un gráfico de tu inicial en letras grandes (al menos 30x30 puntos).", "Monta 60 puntos con el color de fondo.", "Teje el panel frontal siguiendo el gráfico de la letra.", "Cruza siempre las hebras en los cambios para evitar agujeros.", "Teje el panel trasero en punto jersey liso.", "Bloquea el panel frontal.", "Cose 3 lados con costura invisible.", "Introduce el relleno.", "Cierra el cuarto lado."],
        tips: "En intarsia no hay flotantes: cada zona de color tiene su propia bobina independiente."
      }
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Argyle-sock.jpg/400px-Argyle-sock.jpg",
    spriteCol: 0, spriteRow: 2
  }
];

export const COMMON_DIFFICULTIES = [
  {
    id: "perder-puntos",
    title: "Perder puntos",
    icon: "😰",
    signal: "El tejido tiene menos puntos de los que montaste. Aparecen agujeros o lazadas sueltas.",
    cause: "El punto se desliza fuera del palillo sin ser tejido, o se cae accidentalmente al manipular el tejido.",
    correction: "Usa un ganchillo para recuperar el punto caído: inserta el ganchillo en el punto, engancha la hebra horizontal de arriba y pásala a través. Repite vuelta por vuelta hasta llegar al palillo.",
    prevention: "Cuenta los puntos al final de cada vuelta. Usa topes en los extremos de los palillos. No dejes el tejido a mitad de vuelta."
  },
  {
    id: "tension-apretada",
    title: "Tensión demasiado apretada",
    icon: "😤",
    signal: "Los puntos apenas se deslizan por el palillo. El tejido queda rígido y más pequeño de lo esperado.",
    cause: "Sujetar la hebra con demasiada fuerza, enrollar la lana apretada o usar palillos demasiado finos para la lana.",
    correction: "Relaja conscientemente las manos cada pocas vueltas. Prueba sujetar la hebra más lejos del tejido. Considera usar palillos un número mayor.",
    prevention: "Haz una muestra de tensión antes de cada proyecto. Toma descansos regulares. Practica respiración relajada mientras tejes."
  },
  {
    id: "tension-floja",
    title: "Tensión demasiado floja",
    icon: "😅",
    signal: "El tejido queda holgado, con puntos grandes e irregulares. La pieza es más grande de lo esperado.",
    cause: "No mantener suficiente tensión en la hebra, o usar palillos demasiado gruesos para la lana.",
    correction: "Enrolla la hebra una vez más alrededor de tus dedos para aumentar tensión. Baja un número de palillo.",
    prevention: "Practica mantener tensión constante. Haz siempre una muestra. Encuentra tu forma cómoda de sostener la hebra."
  },
  {
    id: "confusion-derecho-reves",
    title: "Confusión entre derecho y revés",
    icon: "🤔",
    signal: "Aparecen crestas o texturas inesperadas. El patrón no se ve como debería.",
    cause: "No identificar correctamente qué lado del tejido está mirando, o no reconocer la diferencia visual entre punto derecho y revés.",
    correction: "Observa el tejido: las V son punto derecho, los bultitos horizontales son punto revés. Marca el lado derecho con un hilo de color distinto.",
    prevention: "Siempre marca el lado derecho del tejido. Aprende a 'leer' el tejido antes de cada vuelta. Haz una tarjeta de referencia visual."
  },
  {
    id: "aumentos-disminuciones",
    title: "Errores en aumentos y disminuciones",
    icon: "📐",
    signal: "El tejido no tiene la forma esperada: queda más ancho, más angosto o asimétrico.",
    cause: "Hacer aumentos o disminuciones en el punto equivocado, olvidarlos, o hacerlos de más.",
    correction: "Deshaz hasta la vuelta del error. Cuenta los puntos para verificar. Usa marcadores en los puntos de aumento/disminución.",
    prevention: "Marca los puntos de aumento/disminución con marcadores. Cuenta puntos después de cada vuelta de formación. Sigue el patrón punto por punto."
  },
  {
    id: "bordes-irregulares",
    title: "Bordes irregulares",
    icon: "〰️",
    signal: "Los lados del tejido se ven desiguales, con lazadas sueltas o apretadas en los bordes.",
    cause: "Tensión inconsistente al inicio y final de cada vuelta. El primer punto de la vuelta suele quedar más suelto.",
    correction: "Teje el primer punto de cada vuelta un poco más apretado. O desliza el primer punto sin tejer para crear un borde de cadena.",
    prevention: "Adopta la técnica de borde deslizado: desliza el primer punto de cada vuelta sin tejer. Mantén tensión firme en los puntos de los bordes."
  },
  {
    id: "conteo-vueltas",
    title: "Conteo incorrecto de vueltas",
    icon: "🔢",
    signal: "El tejido tiene un largo diferente al esperado. Los patrones no se alinean o repiten correctamente.",
    cause: "Perder la cuenta de las vueltas tejidas, especialmente en patrones repetitivos o al tejer mientras se hace otra cosa.",
    correction: "Cuenta las crestas o V visibles en el tejido para determinar las vueltas. Usa la regla: en punto bobo, 2 crestas = 4 vueltas.",
    prevention: "Usa un contador de vueltas. Marca cada 10 vueltas con un hilo de contraste. Lleva un registro escrito del avance."
  }
];