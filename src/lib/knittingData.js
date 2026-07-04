// Complete knitting data: stitches, projects, difficulties

export const LEVELS = {
  basic: { label: "Básico", color: "bg-emerald-100 text-emerald-800", icon: "🧶" },
  intermediate: { label: "Intermedio", color: "bg-amber-100 text-amber-800", icon: "🪡" },
  advanced: { label: "Avanzado", color: "bg-rose-100 text-rose-800", icon: "⭐" }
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
      { name: "Paño de cocina básico", level: "simple", materials: ["Lana de algodón", "Palillos nº 5"], time: "2-3 horas", steps: ["Montar 30 puntos.", "Tejer todas las vueltas en punto derecho (punto bobo).", "Continuar hasta obtener un cuadrado de 20x20 cm.", "Cerrar puntos.", "Rematar hebras."], checklist: ["Montar puntos", "Tejer 40 vueltas", "Cerrar puntos", "Rematar hebras"] },
      { name: "Bufanda sencilla", level: "intermedio", materials: ["2 ovillos de lana gruesa", "Palillos nº 7"], time: "6-8 horas", steps: ["Montar 25 puntos.", "Tejer en punto bobo hasta alcanzar 150 cm.", "Cerrar puntos.", "Rematar hebras y bloquear."], checklist: ["Montar puntos", "Tejer 50 cm", "Tejer 100 cm", "Tejer 150 cm", "Cerrar y rematar"] },
      { name: "Cojín tejido", level: "desafiante", materials: ["3 ovillos de lana gruesa", "Palillos nº 8", "Relleno de cojín"], time: "10-12 horas", steps: ["Montar 40 puntos.", "Tejer dos paneles iguales de 40x40 cm.", "Coser tres lados.", "Insertar relleno y cerrar."], checklist: ["Panel 1 completo", "Panel 2 completo", "Coser 3 lados", "Insertar relleno", "Cerrar último lado"] }
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Garterstitch.jpg/400px-Garterstitch.jpg"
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
      { name: "Muestra de punto jersey", level: "simple", materials: ["Lana lisa", "Palillos nº 5"], time: "1-2 horas", steps: ["Montar 20 puntos.", "Vuelta 1: todo derecho.", "Vuelta 2: todo revés.", "Alternar hasta tener 15 cm.", "Cerrar puntos."], checklist: ["Montar puntos", "5 vueltas", "10 vueltas", "Cerrar"] },
      { name: "Cuello cerrado", level: "intermedio", materials: ["1 ovillo de lana suave", "Palillos nº 6"], time: "4-5 horas", steps: ["Montar 60 puntos.", "Tejer en punto jersey por 25 cm.", "Cerrar y coser los extremos formando un tubo."], checklist: ["Montar puntos", "Tejer 10 cm", "Tejer 25 cm", "Cerrar y coser"] },
      { name: "Gorro básico", level: "desafiante", materials: ["1 ovillo de lana gruesa", "Palillos circulares nº 7"], time: "5-7 horas", steps: ["Montar 60 puntos.", "Tejer 15 cm en punto jersey.", "Hacer disminuciones cada 2 vueltas.", "Cerrar y rematar la punta."], checklist: ["Montar puntos", "Cuerpo del gorro", "Disminuciones", "Cerrar punta", "Rematar"] }
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/RL_-_linke_Seite.jpg/400px-RL_-_linke_Seite.jpg"
  },
  {
    id: "punto-bobo",
    name: "Punto Bobo (Santa Clara)",
    level: "basic",
    description: "Tejido donde todas las vueltas se hacen en punto derecho. Crea una textura con crestas horizontales, idéntica por ambos lados.",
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
      "Dos crestas = 4 vueltas tejidas."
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
      { name: "Posavasos tejidos", level: "simple", materials: ["Restos de lana de algodón", "Palillos nº 4"], time: "30 min c/u", steps: ["Montar 15 puntos.", "Tejer en punto bobo hasta formar un cuadrado.", "Cerrar puntos.", "Rematar hebras."], checklist: ["Montar puntos", "Tejer cuadrado", "Cerrar", "Rematar"] },
      { name: "Manta de bebé", level: "intermedio", materials: ["4 ovillos de lana suave", "Palillos nº 7"], time: "15-20 horas", steps: ["Montar 80 puntos.", "Tejer en punto bobo hasta 80 cm.", "Cerrar puntos.", "Rematar y bloquear."], checklist: ["Montar puntos", "Tejer 20 cm", "Tejer 40 cm", "Tejer 60 cm", "Tejer 80 cm", "Cerrar y bloquear"] },
      { name: "Bolso tejido", level: "desafiante", materials: ["2 ovillos de lana rústica", "Palillos nº 8", "Botón grande"], time: "8-10 horas", steps: ["Tejer dos rectángulos de 30x35 cm.", "Coser los laterales e inferior.", "Tejer tira para asa.", "Coser asa y añadir botón."], checklist: ["Rectángulo 1", "Rectángulo 2", "Coser laterales", "Tejer asa", "Coser asa", "Añadir botón"] }
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/R%C3%A4tstickning.jpg/400px-R%C3%A4tstickning.jpg"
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
      { name: "Práctica de montaje", level: "simple", materials: ["Lana de práctica", "Palillos nº 6"], time: "30 min", steps: ["Practicar montaje de 10 puntos.", "Desmontar y repetir.", "Montar 20 puntos.", "Montar 30 puntos."], checklist: ["Montar 10 puntos", "Montar 20 puntos", "Montar 30 puntos", "Tensión uniforme"] },
      { name: "Marcapáginas tejido", level: "intermedio", materials: ["Lana fina", "Palillos nº 3"], time: "1-2 horas", steps: ["Montar 5 puntos.", "Tejer 20 cm en punto bobo.", "Cerrar puntos.", "Añadir borla decorativa."], checklist: ["Montar 5 puntos", "Tejer 20 cm", "Cerrar", "Hacer borla", "Coser borla"] },
      { name: "Diadema tejida", level: "desafiante", materials: ["Lana suave", "Palillos nº 5", "Botón"], time: "2-3 horas", steps: ["Montar 10 puntos.", "Tejer 45 cm en punto elástico.", "Cerrar puntos.", "Coser extremos y añadir botón."], checklist: ["Montar puntos", "Tejer banda", "Cerrar", "Coser", "Añadir botón"] }
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Cabel-caston-slip-new-stitch-on-needle.jpg/400px-Cabel-caston-slip-new-stitch-on-needle.jpg"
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
      { name: "Práctica de cierre", level: "simple", materials: ["Muestra tejida", "Palillos"], time: "15 min", steps: ["Toma una muestra ya tejida.", "Practica el cierre básico.", "Observa la tensión del borde.", "Repite si es necesario."], checklist: ["Cierre básico", "Tensión uniforme", "Último punto asegurado", "Hebra rematada"] },
      { name: "Funda de celular", level: "intermedio", materials: ["Lana de algodón", "Palillos nº 4", "Aguja lanera"], time: "2-3 horas", steps: ["Montar puntos según el ancho del celular.", "Tejer un rectángulo del largo adecuado.", "Cerrar puntos.", "Doblar y coser un lateral y la base."], checklist: ["Montar puntos", "Tejer rectángulo", "Cerrar", "Coser lateral", "Coser base"] },
      { name: "Estuche para lentes", level: "desafiante", materials: ["Lana de algodón gruesa", "Palillos nº 5", "Botón", "Aguja lanera"], time: "3-4 horas", steps: ["Montar 20 puntos.", "Tejer rectángulo de 18 cm.", "Cerrar puntos.", "Doblar, coser y añadir solapa con botón."], checklist: ["Tejer pieza", "Cerrar", "Doblar y coser", "Hacer solapa", "Coser botón", "Hacer ojal"] }
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Grafting_knitting.jpg/400px-Grafting_knitting.jpg"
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
      { name: "Paño facial suave", level: "simple", materials: ["Lana de algodón suave", "Palillos nº 4"], time: "2 horas", steps: ["Montar 25 puntos.", "Tejer 4 vueltas en punto bobo (borde).", "Continuar en punto jersey con 3 puntos bobo a cada lado.", "Terminar con 4 vueltas de punto bobo.", "Cerrar."], checklist: ["Borde inferior", "Cuerpo en jersey", "Borde superior", "Cerrar"] },
      { name: "Polaina corta", level: "intermedio", materials: ["1 ovillo de lana gruesa", "Palillos circulares nº 6"], time: "5-6 horas", steps: ["Montar 40 puntos en circular.", "Tejer 5 cm de elástico 1x1.", "Continuar en jersey hasta 20 cm.", "Terminar con 5 cm de elástico.", "Cerrar."], checklist: ["Elástico inferior", "Cuerpo jersey", "Elástico superior", "Cerrar"] },
      { name: "Chaleco sin mangas", level: "desafiante", materials: ["3 ovillos de lana", "Palillos nº 6", "Aguja lanera"], time: "20-25 horas", steps: ["Tejer panel delantero en jersey.", "Tejer panel trasero.", "Dar forma a sisas y cuello.", "Coser hombros y laterales.", "Añadir bordes de elástico."], checklist: ["Panel delantero", "Panel trasero", "Forma de sisas", "Coser hombros", "Coser laterales", "Bordes"] }
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Stockinette_example_front.JPG/400px-Stockinette_example_front.JPG"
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
      { name: "Muñequera simple", level: "simple", materials: ["Lana media", "Palillos nº 5"], time: "1-2 horas", steps: ["Montar 24 puntos.", "Tejer en elástico 1x1 por 15 cm.", "Cerrar.", "Coser los extremos."], checklist: ["Montar", "Tejer 15 cm", "Cerrar", "Coser"] },
      { name: "Cuello elástico", level: "intermedio", materials: ["2 ovillos de lana suave", "Palillos circulares nº 6"], time: "4-5 horas", steps: ["Montar 80 puntos en circular.", "Tejer en elástico 1x1 por 25 cm.", "Cerrar elásticamente."], checklist: ["Montar en circular", "Tejer 10 cm", "Tejer 25 cm", "Cierre elástico"] },
      { name: "Gorro con doblez", level: "desafiante", materials: ["1 ovillo de lana gruesa", "Palillos circulares nº 7"], time: "5-7 horas", steps: ["Montar 72 puntos.", "Tejer 20 cm en elástico 1x1.", "Comenzar disminuciones.", "Cerrar la corona."], checklist: ["Montar", "Cuerpo elástico", "Inicio disminuciones", "Corona", "Rematar"] }
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Ribbstickning.jpg/400px-Ribbstickning.jpg"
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
      { name: "Paño de punto arroz", level: "simple", materials: ["Lana de algodón", "Palillos nº 5"], time: "2-3 horas", steps: ["Montar 25 puntos.", "Tejer todo en punto arroz.", "Continuar hasta tener un cuadrado.", "Cerrar."], checklist: ["Montar", "Tejer cuadrado", "Cerrar", "Rematar"] },
      { name: "Funda de almohadón", level: "intermedio", materials: ["2 ovillos de lana", "Palillos nº 6", "Almohadón"], time: "8-10 horas", steps: ["Tejer dos paneles de 40x40 cm en punto arroz.", "Coser tres lados.", "Insertar almohadón.", "Cerrar con botones."], checklist: ["Panel 1", "Panel 2", "Coser 3 lados", "Añadir botones", "Insertar almohadón"] },
      { name: "Manta de regazo", level: "desafiante", materials: ["5 ovillos de lana suave", "Palillos nº 8"], time: "25-30 horas", steps: ["Montar 100 puntos.", "Tejer completamente en punto arroz.", "Continuar hasta 120 cm.", "Cerrar y bloquear."], checklist: ["Montar", "Tejer 30 cm", "Tejer 60 cm", "Tejer 90 cm", "Tejer 120 cm", "Cerrar y bloquear"] }
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Mosstickning.jpg/400px-Mosstickning.jpg"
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
      { name: "Triángulo de prueba", level: "simple", materials: ["Lana de práctica", "Palillos nº 5"], time: "1 hora", steps: ["Montar 3 puntos.", "Vuelta 1: aumentar en cada punto (6 puntos).", "Vuelta 2: tejer derecho.", "Continuar aumentando al inicio y final de cada vuelta impar.", "Cerrar al llegar a 30 puntos."], checklist: ["Montar 3 puntos", "Aumentar a 6", "Llegar a 15", "Llegar a 30", "Cerrar"] },
      { name: "Hoja decorativa", level: "intermedio", materials: ["Lana verde", "Palillos nº 4"], time: "2-3 horas", steps: ["Montar 3 puntos.", "Aumentar simétricamente para forma de hoja.", "Al llegar al ancho máximo, comenzar disminuciones.", "Cerrar en punta."], checklist: ["Inicio", "Fase de aumento", "Ancho máximo", "Fase de disminución", "Punta final"] },
      { name: "Chal triangular", level: "desafiante", materials: ["2 ovillos de lana fina", "Palillos circulares nº 5"], time: "15-20 horas", steps: ["Montar 3 puntos.", "Aumentar al inicio y final de cada vuelta de derecho.", "Continuar hasta el ancho deseado.", "Cerrar elásticamente.", "Bloquear para abrir el patrón."], checklist: ["Montar 3 puntos", "Tejer 30 cm de ancho", "Tejer 60 cm", "Ancho final", "Cerrar", "Bloquear"] }
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Howtoknit.jpg/400px-Howtoknit.jpg"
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
      { name: "Muestra de disminuciones", level: "simple", materials: ["Lana de práctica", "Palillos nº 5"], time: "1 hora", steps: ["Montar 30 puntos.", "Tejer 4 vueltas.", "SSK al inicio, K2tog al final.", "Repetir hasta quedar con 6 puntos.", "Cerrar."], checklist: ["Montar 30", "Practicar SSK", "Practicar K2tog", "Llegar a 6 puntos", "Cerrar"] },
      { name: "Gorrito de bebé", level: "intermedio", materials: ["1 ovillo de lana suave de bebé", "Palillos nº 4"], time: "4-5 horas", steps: ["Montar 60 puntos.", "Tejer cuerpo en punto jersey.", "Disminuir uniformemente para la corona.", "Cerrar con punto estrella."], checklist: ["Borde elástico", "Cuerpo", "Disminuciones corona", "Cerrar estrella"] },
      { name: "Calcetines básicos", level: "desafiante", materials: ["1 ovillo de lana para calcetines", "Palillos de doble punta nº 3"], time: "12-15 horas", steps: ["Montar en 4 agujas.", "Tejer caña en elástico.", "Formar talón con vueltas cortas.", "Disminuir para empeine.", "Cerrar punta."], checklist: ["Caña", "Talón", "Empeine", "Pie", "Punta"] }
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/K2tog_decrease.jpg/400px-K2tog_decrease.jpg"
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
      { name: "Paño con calado simple", level: "simple", materials: ["Lana de algodón fina", "Palillos nº 4"], time: "3-4 horas", steps: ["Montar 25 puntos.", "Bordes en punto bobo.", "Cuerpo con patrón de calado simple.", "Cerrar."], checklist: ["Montar", "Borde inferior", "Patrón calado", "Borde superior", "Cerrar"] },
      { name: "Pañuelo calado", level: "intermedio", materials: ["1 ovillo de lana fina", "Palillos nº 4"], time: "10-12 horas", steps: ["Montar puntos.", "Tejer patrón de calado en zigzag.", "Continuar hasta el largo deseado.", "Cerrar.", "Bloquear."], checklist: ["Montar", "Patrón zigzag 25%", "Patrón zigzag 50%", "Patrón zigzag 75%", "Cerrar", "Bloquear"] },
      { name: "Chal de encaje", level: "desafiante", materials: ["2 ovillos de lana fina", "Palillos circulares nº 4", "Alfileres de bloqueo"], time: "30-40 horas", steps: ["Montar pocos puntos y aumentar formando triángulo.", "Incorporar patrón de calado complejo.", "Tejer borde decorativo.", "Cerrar.", "Bloquear exhaustivamente."], checklist: ["Inicio triangular", "Cuerpo con calado", "Borde decorativo", "Cierre", "Bloqueo"] }
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/HandKnittedWhiteLaceSock.jpg/400px-HandKnittedWhiteLaceSock.jpg"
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
      { name: "Muestra de trenza simple", level: "simple", materials: ["Lana gruesa", "Palillos nº 6", "Aguja auxiliar"], time: "2-3 horas", steps: ["Montar 20 puntos.", "Hacer bordes en revés y centro con trenza de 6 puntos.", "Practicar 3-4 cruces.", "Cerrar."], checklist: ["Montar", "Primer cruce", "Segundo cruce", "Tercer cruce", "Cerrar"] },
      { name: "Banda para el pelo con trenza", level: "intermedio", materials: ["Lana media", "Palillos nº 5", "Aguja auxiliar"], time: "3-4 horas", steps: ["Montar 16 puntos.", "Tejer con trenza central.", "Continuar hasta 50 cm.", "Cerrar y coser extremos."], checklist: ["Montar", "Patrón de trenza", "Largo completo", "Cerrar", "Coser"] },
      { name: "Funda de cojín con trenzas", level: "desafiante", materials: ["3 ovillos de lana gruesa", "Palillos nº 7", "Aguja auxiliar"], time: "15-18 horas", steps: ["Tejer panel frontal con múltiples trenzas.", "Tejer panel trasero liso.", "Coser paneles.", "Insertar cojín."], checklist: ["Panel frontal con trenzas", "Panel trasero", "Coser 3 lados", "Insertar cojín", "Cerrar"] }
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Fl%C3%A4tstickning.jpg/400px-Fl%C3%A4tstickning.jpg"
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
      { name: "Muestra de 2 colores", level: "simple", materials: ["2 colores de lana", "Palillos nº 5"], time: "2-3 horas", steps: ["Montar 30 puntos.", "Seguir un gráfico simple de rayas/cuadros.", "Practicar cambios de color.", "Cerrar."], checklist: ["Montar", "Patrón de cuadros", "Cambios de color fluidos", "Cerrar"] },
      { name: "Gorro Fair Isle", level: "intermedio", materials: ["2 colores de lana", "Palillos circulares nº 5"], time: "8-10 horas", steps: ["Montar en circular.", "Tejer borde de elástico en color principal.", "Seguir gráfico de Fair Isle.", "Disminuir para corona.", "Cerrar."], checklist: ["Borde", "Patrón Fair Isle 50%", "Patrón completo", "Disminuciones", "Cerrar"] },
      { name: "Manoplas con patrón", level: "desafiante", materials: ["2-3 colores de lana", "Palillos doble punta nº 4"], time: "12-15 horas", steps: ["Montar para puño.", "Tejer puño en elástico.", "Seguir gráfico con patrón noruego.", "Formar pulgar.", "Cerrar punta."], checklist: ["Puño manopla 1", "Patrón manopla 1", "Pulgar manopla 1", "Puño manopla 2", "Patrón manopla 2", "Pulgar manopla 2"] }
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Jacquardbreien_voorzijde.jpg/400px-Jacquardbreien_voorzijde.jpg"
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
      { name: "Muestra brioche", level: "simple", materials: ["Lana gruesa clara", "Palillos nº 7"], time: "2-3 horas", steps: ["Montar 15 puntos.", "Vuelta preparatoria.", "Practicar el patrón por 10 cm.", "Cerrar."], checklist: ["Montar", "Vuelta preparatoria", "5 cm de patrón", "10 cm completos", "Cerrar"] },
      { name: "Bufanda brioche bicolor", level: "intermedio", materials: ["2 ovillos de colores contrastantes", "Palillos nº 7"], time: "12-15 horas", steps: ["Montar con color A.", "Tejer brioche alternando colores.", "Cada lado mostrará un color principal.", "Cerrar.", "Rematar hebras."], checklist: ["Montar", "Inicio bicolor", "Tejer 50 cm", "Tejer 120 cm", "Cerrar", "Rematar"] },
      { name: "Cojín brioche", level: "desafiante", materials: ["3 ovillos de lana gruesa", "Palillos nº 8", "Relleno"], time: "18-22 horas", steps: ["Tejer dos paneles en brioche.", "Bloquear los paneles.", "Coser tres lados.", "Insertar relleno.", "Cerrar."], checklist: ["Panel 1", "Panel 2", "Bloquear", "Coser", "Rellenar", "Cerrar"] }
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Doublebrioche.jpg/400px-Doublebrioche.jpg"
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
      { name: "Muestra con bloques de color", level: "simple", materials: ["3 colores de lana", "Palillos nº 5"], time: "2-3 horas", steps: ["Montar 30 puntos.", "Dividir en 3 secciones de 10.", "Tejer cada sección con un color.", "Practicar los cruces.", "Cerrar."], checklist: ["Montar", "Sección 1", "Sección 2", "Sección 3", "Cerrar"] },
      { name: "Paño con diseño geométrico", level: "intermedio", materials: ["2-3 colores de lana de algodón", "Palillos nº 5"], time: "5-7 horas", steps: ["Montar 35 puntos.", "Seguir gráfico con formas geométricas.", "Cruzar hebras en cada cambio.", "Cerrar.", "Rematar todas las hebras."], checklist: ["Montar", "Gráfico 25%", "Gráfico 50%", "Gráfico 75%", "Cerrar", "Rematar hebras"] },
      { name: "Cojín con inicial", level: "desafiante", materials: ["2 colores de lana gruesa", "Palillos nº 7", "Gráfico con letra"], time: "12-15 horas", steps: ["Diseñar gráfico con la inicial.", "Tejer panel frontal siguiendo el gráfico.", "Tejer panel trasero liso.", "Coser y rellenar."], checklist: ["Gráfico diseñado", "Panel frontal inicio", "Letra completa", "Panel trasero", "Coser y rellenar"] }
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Argyle-sock.jpg/400px-Argyle-sock.jpg"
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