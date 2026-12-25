/* =================================================================
   OFICINA · Bancos de actividades del perfil Educación Física
   Los desempeños de la matriz son citas literales de las
   Orientaciones curriculares EFRD (MEN, 2022).
================================================================= */

const BANCO_TARJETAS_EF = [
 {id:"tef-mando", front:"El docente da la señal, demuestra el movimiento y todo el grupo lo repite al mismo tiempo y al mismo ritmo. Él toma todas las decisiones de la sesión.",
  back:"<b>Mando directo</b> (Mosston). Es el estilo de máxima dependencia del estudiante. Sirve para tareas de riesgo o de sincronía, pero el Documento 15 (MEN, 2010) orienta avanzar hacia estilos que den más autonomía."},
 {id:"tef-reciproca", front:"En parejas, uno ejecuta y el otro observa con una ficha de criterios técnicos y le da retroalimentación. Después cambian de rol.",
  back:"<b>Enseñanza recíproca</b> (Mosston). El docente traslada parte de la retroalimentación al compañero observador, lo que también trabaja la comunicación y la responsabilidad."},
 {id:"tef-descubrimiento", front:"El docente plantea una secuencia de preguntas («¿qué pasa si flexionas más las rodillas al caer?») que lleva al estudiante a encontrar por sí mismo la respuesta correcta.",
  back:"<b>Descubrimiento guiado</b> (Mosston). Existe una respuesta esperada y el docente conduce hacia ella con preguntas. Se diferencia de la resolución de problemas, que admite varias soluciones."},
 {id:"tef-problemas", front:"El docente pide: «Encuentren tres maneras distintas de cruzar la colchoneta sin usar los pies». Cada grupo muestra soluciones diferentes, y todas son válidas.",
  back:"<b>Resolución de problemas</b> (Mosston). Según el Documento 15, este enfoque desarrolla «un pensamiento creativo y divergente», porque no hay una única respuesta."},
 {id:"tef-tgfu", front:"La unidad de voleibol empieza con un 2 contra 2 en cancha pequeña y red baja. El docente detiene el juego para preguntar dónde conviene enviar el balón, y solo después trabaja el gesto técnico.",
  back:"<b>Enseñanza comprensiva del deporte</b> (Teaching Games for Understanding, Bunker y Thorpe). Parte del juego modificado y da prioridad a la comprensión táctica sobre la técnica aislada."},
 {id:"tef-parlebas", front:"El docente clasifica las prácticas de su plan de área según haya o no compañeros y adversarios: carreras individuales, juegos de relevos, luchas y deportes de equipo.",
  back:"<b>Praxiología motriz</b> (Pierre Parlebas). Distingue situaciones psicomotrices (sin interacción) y sociomotrices de cooperación, de oposición y de cooperación-oposición."},
 {id:"tef-leboulch", front:"Un enfoque propone que la educación física no busca el rendimiento deportivo, sino usar el movimiento como medio para el desarrollo global del niño: esquema corporal, lateralidad y estructuración espacio-temporal.",
  back:"<b>Psicocinética o educación por el movimiento</b> (Jean Le Boulch). Es una base clásica de la educación física en la primera infancia y la básica primaria."},
 {id:"tef-orlick", front:"En un grupo con mucha rivalidad, el docente usa durante un mes juegos en los que todos ganan o todos pierden juntos, como el paracaídas o «sillas cooperativas».",
  back:"<b>Juegos cooperativos</b> (Terry Orlick). Reducen la agresividad y construyen confianza; luego permiten reintroducir la competencia con normas de juego limpio."},
 {id:"tef-motriz", front:"Según el Documento 15, es la competencia que se entiende como «la construcción de una corporeidad autónoma que otorga sentido al desarrollo de habilidades motrices».",
  back:"<b>Competencia motriz</b>. Sus componentes son el conocimiento y el desarrollo del cuerpo, la condición física, la lúdica motriz y las técnicas del cuerpo."},
 {id:"tef-expresiva", front:"Según el Documento 15, es la competencia que reúne el conjunto de conocimientos acerca de sí mismo (ideas, sentimientos, emociones) y su manifestación a través del cuerpo.",
  back:"<b>Competencia expresiva corporal</b>. Se trabaja con danza, expresión corporal, dramatización y juegos de comunicación no verbal."},
 {id:"tef-axiologica", front:"Según el Documento 15, es la competencia definida como «el conjunto de valores culturalmente determinados como vitales», con dos componentes: el cuidado de sí mismo y la interacción social.",
  back:"<b>Competencia axiológica corporal</b>. Orienta el trabajo sobre respeto, juego limpio, autocuidado y convivencia en la clase."},
 {id:"tef-corporeidad", front:"Las Orientaciones de 2022 la describen como una «unidad que se afecta y se construye a partir de las experiencias corporales». Es una de las bases del área, junto con la motricidad y la lúdica.",
  back:"<b>Corporeidad</b>. Supera la idea del cuerpo como máquina: el cuerpo es vivido, sentido y construido en relación con los demás y con la cultura."},
 {id:"tef-formativo", front:"La Ley 181 de 1995 define esta forma de deporte como la que busca el desarrollo integral de la persona, con procesos de iniciación, fundamentación y perfeccionamiento.",
  back:"<b>Deporte formativo</b> (art. 16, Ley 181 de 1995). Es el que corresponde a la clase. El artículo 14 de la Ley 115 hace obligatorio el deporte formativo en todos los niveles."},
 {id:"tef-ajustes", front:"Un estudiante con baja visión participa en el juego de lanzamientos con un balón sonoro y con la portería marcada con cinta de color contrastante. El ajuste queda registrado en su PIAR.",
  back:"<b>Ajustes razonables</b> (Decreto 1421 de 2017). Las Orientaciones de 2022 aclaran que no dependen de un diagnóstico médico, sino de eliminar las barreras para aprender."}
];

const BANCO_TRIOS_EF = [
 {id:"tref-explora",
  a:"En grado 2°, sin que nadie se lo pida, la docente recoge llantas, cuerdas y cajas recicladas, y arma en el patio un circuito para que los niños prueben saltar, reptar, rodar y equilibrarse de muchas maneras.",
  b:"1° a 3°: «Exploro diferentes posibilidades de movimiento para el reconocimiento del cuerpo».",
  c:"Iniciativa"},
 {id:"tref-variables",
  a:"Al revisar el periodo, el docente de grado 5° ve que la mitad del curso no logra combinar desplazamientos y saltos. Fija una meta semanal, registra el avance de cada estudiante y ajusta las tareas hasta lograrlo.",
  b:"4° a 5°: «Propongo variables a los esquemas básicos de movimiento propuestos».",
  c:"Orientación al logro"},
 {id:"tref-sociomotriz",
  a:"En grado 6°, dos equipos discuten porque cada uno juega «la lleva» con reglas distintas. El docente para el juego, escucha a ambos y los ayuda a acordar una versión común que todos aceptan.",
  b:"6° a 7°: «Comparto con mis compañeros los juegos que refuerzan el desarrollo de las capacidades sociomotrices».",
  c:"Negociación y mediación"},
 {id:"tref-pulso",
  a:"Antes de un circuito en grado 9°, el docente explica con ejemplos sencillos cómo tomar el pulso, pregunta a varios estudiantes para comprobar que entendieron y responde con calma a quien teme que «el corazón se acelere demasiado».",
  b:"8° a 9°: «Realiza un circuito de capacidades físicas con control de pulso y frecuencia respiratoria».",
  c:"Comunicación y relaciones interpersonales"},
 {id:"tref-festival",
  a:"Un docente motiva a los estudiantes de 9° para que organicen los juegos de los descansos. Les ayuda a repartir roles, orienta al grupo hacia una meta común y deja que ellos dirijan.",
  b:"8° a 9°: «Organizo con los compañeros un festival de juegos para el momento del descanso».",
  c:"Liderazgo"},
 {id:"tref-familia",
  a:"Fuera de su horario, una docente gestiona con la junta de acción comunal que la cancha del barrio abra los domingos para que sus estudiantes de 11° realicen allí las actividades familiares que planearon en clase.",
  b:"10° a 11°: «Elaboro un plan de acciones motrices lúdico-recreativas y deportivas para el disfrute del tiempo libre en familia».",
  c:"Compromiso social e institucional"}
];

const TEXTO_EF = {id:"tx-ef", titulo:"El área en la ley y en los referentes",
 partes:[
  {text:"La Educación Física, Recreación y Deportes es área obligatoria y fundamental según el artículo "},{blank:0},
  {text:" de la Ley 115 de 1994. El Documento 15 del MEN (2010) organiza el área en tres competencias específicas: la motriz, la expresiva corporal y la "},{blank:1},
  {text:". Por su parte, la Ley 934 de 2004 exige que cada establecimiento incluya en su PEI el "},{blank:2},
  {text:", junto con los proyectos pedagógicos complementarios. Finalmente, las Orientaciones curriculares de 2022 piden una evaluación "},{blank:3},
  {text:", con instrumentos variados como rúbricas, portafolios y registros de observación."}
 ],
 blancos:[
  {options:["14","23","77"], c:1, e:"El artículo 23 de la Ley 115 enumera las áreas obligatorias y fundamentales. El 14 regula la enseñanza obligatoria transversal (tiempo libre, deporte formativo) y el 77, la autonomía escolar."},
  {options:["axiológica corporal","cognitiva deportiva","técnica reglamentaria"], c:0, e:"Las tres competencias específicas del Documento 15 son la motriz, la expresiva corporal y la axiológica corporal."},
  {options:["programa de selecciones deportivas","plan integral del área","calendario de torneos internos"], c:1, e:"El artículo 2 de la Ley 934 de 2004 exige el plan integral del área de Educación Física, Recreación y Deporte en el PEI."},
  {options:["normativa por baremos","sumativa al final del periodo","formativa y continua"], c:2, e:"Las Orientaciones de 2022 plantean una evaluación formativa y continua, con autoevaluación, coevaluación y heteroevaluación."}
 ]};
