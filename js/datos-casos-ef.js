/* =================================================================
   OFICINA · Banco de casos de Educación Física, Recreación y Deporte
   Referentes: Orientaciones pedagógicas EFRD (MEN, 2010, Documento 15),
   Orientaciones curriculares EFRD (MEN, 2022), Ley 115 de 1994,
   Ley 181 de 1995, Ley 934 de 2004, Ley 1355 de 2009, Decreto 1421 de 2017,
   Decreto 1290 de 2009, Resolución 3842 de 2022.
   Tres opciones por caso (formato de los ejemplos del concurso).
================================================================= */

const AREAS_EF = {
  ef_referentes: {label:"Referentes curriculares de Educación Física (MEN 2010 y 2022)"},
  ef_didactica:  {label:"Didáctica de la educación física y el juego"},
  ef_motricidad: {label:"Desarrollo motor y condición física"},
  ef_salud:      {label:"Actividad física, salud y seguridad en clase"},
  ef_deporte:    {label:"Deporte escolar, recreación y tiempo libre"},
  ef_normativa:  {label:"Normativa del área (Leyes 115, 181, 934 y 1355)"},
  ef_inclusion:  {label:"Inclusión, equidad y ajustes razonables"},
  ef_evaluacion: {label:"Evaluación en educación física"}
};

const Q_EF = [
/* ---------- Referentes curriculares ---------- */
{id:"efr1", area:"ef_referentes", d:"A",
 ctx:"<b>Situación</b> — Durante una muestra de danza en grado 7°, varios estudiantes se burlan del cuerpo de una compañera. El docente decide dedicar la siguiente unidad a trabajar el respeto por el propio cuerpo y por el de los demás.",
 p:"Según las Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, 2010), ¿qué competencia específica debe orientar esa unidad?",
 o:[
  "La competencia motriz, porque la danza es ante todo coordinación y ritmo, y la burla desaparece cuando todo el grupo mejora la técnica y precisión de sus movimientos.",
  "La competencia axiológica corporal, que integra el cuidado de sí mismo y la interacción social, y orienta el trabajo sobre el valor del cuerpo propio y ajeno.",
  "La competencia expresiva corporal, porque la burla es comunicación corporal, y basta con enseñar a la estudiante afectada a canalizar sus emociones frente al grupo."
 ], c:1,
 e:"El Documento 15 define tres competencias específicas. La axiológica corporal es «el conjunto de valores culturalmente determinados como vitales» y se compone del cuidado de sí mismo y la interacción social: justo lo que la unidad necesita. La A reduce un problema de valores a un asunto técnico. La C usa una competencia real (la expresiva corporal trabaja emociones y comunicación), pero pone la carga en la víctima y no en la conducta del grupo."},

{id:"efr2", area:"ef_referentes", d:"A",
 p:"Una coordinadora afirma que las Orientaciones curriculares de Educación Física, Recreación y Deporte de 2022 derogaron los referentes anteriores, y que el plan de área debe abandonar las tres competencias de 2010. ¿Qué responde con fundamento el docente?",
 o:[
  "Que tiene razón, porque cada nuevo documento del MEN deroga en forma automática a los anteriores, y el plan de área solo puede apoyarse en el más reciente.",
  "Que no, porque el documento de 2022 carece de valor como referente: el único texto adoptado formalmente por el MEN para el área son los Lineamientos de 2000.",
  "Que no, porque el documento de 2022 se presenta como herramienta complementaria que actualiza los referentes de 2000 y 2010, así que pueden articularse."
 ], c:2,
 e:"Las Orientaciones curriculares de 2022 declaran que actualizan los Lineamientos de 2000 y las Orientaciones de 2010 desde «una perspectiva de complementariedad» y se definen como «una herramienta complementaria a los referentes del área». La A supone una derogación que el propio documento descarta. La B cae en el error contrario: le niega valor a un referente vigente del MEN."},

{id:"efr3", area:"ef_referentes", d:"I",
 ctx:"<b>Desempeño planeado (grado 9°)</b> — «Realiza un circuito de capacidades físicas con control de pulso y frecuencia respiratoria».",
 p:"¿A qué núcleo de formación de las Orientaciones curriculares de 2022 corresponde ese desempeño?",
 o:[
  "Actividad física y salud, porque el desempeño apunta a comprender la respuesta del cuerpo al esfuerzo y a controlar de forma consciente la propia condición física.",
  "Prácticas deportivas y recreativas, porque todo circuito de capacidades físicas es una forma de deporte escolar organizado en estaciones de competencia.",
  "Expresión y comunicación corporal, porque registrar el pulso y la respiración es una manera de comunicar con el cuerpo cómo se siente cada estudiante."
 ], c:0,
 e:"El documento de 2022 organiza el área en cuatro núcleos: cuerpo, percepción y motricidad; expresión y comunicación corporal; actividad física y salud, y prácticas deportivas y recreativas. Actividad física y salud avanza hacia la comprensión de la salud, el control de la condición física y la prevención del sedentarismo; ese desempeño de 8° y 9° está ahí. La B confunde un circuito de capacidades con competición deportiva. La C fuerza el sentido de «expresión»."},

{id:"efr4", area:"ef_referentes", d:"A",
 p:"Un docente de grado 10° pide a sus estudiantes registrar su frecuencia cardiaca durante seis semanas, graficarla y explicar por escrito los cambios. Un colega le dice que «eso es trabajo de Matemáticas, no de Educación Física». ¿Qué respaldo ofrece el Documento 15 (MEN, 2010) a la actividad?",
 o:[
  "Ninguno: el Documento 15 pide que la educación física se dedique solo a sus tres competencias específicas y deje las competencias básicas a las otras áreas.",
  "Un respaldo parcial: el Documento 15 solo relaciona la educación física con las competencias ciudadanas, de modo que el componente matemático sobra.",
  "Un respaldo directo: el Documento 15 relaciona las competencias del área con las básicas, incluidas las ciudadanas, comunicativas, matemáticas, sociales y naturales."
 ], c:2,
 e:"El Documento 15 dedica un apartado a conectar las competencias específicas del área con las competencias básicas: «ciudadanas, comunicativas, matemáticas, de las ciencias sociales y de las ciencias naturales». Graficar y explicar la frecuencia cardiaca moviliza competencias matemáticas y comunicativas al servicio de la condición física. La A y la B restringen esa relación sin fundamento."},

/* ---------- Didáctica ---------- */
{id:"efd1", area:"ef_didactica", d:"I",
 p:"En grado 8°, el docente entrega a cada pareja una ficha con los criterios técnicos del pase de pecho. Un estudiante ejecuta mientras el otro observa con la ficha y le da retroalimentación; luego cambian de rol. ¿Qué estilo de enseñanza de Mosston aplica?",
 o:[
  "Asignación de tareas, porque el docente define la actividad y cada estudiante la ejecuta a su propio ritmo, sin intervención de los compañeros.",
  "Enseñanza recíproca, porque un compañero observa con criterios dados y retroalimenta al que ejecuta, y después intercambian los papeles.",
  "Descubrimiento guiado, porque el docente plantea preguntas en secuencia para que cada estudiante encuentre por sí mismo la técnica del pase."
 ], c:1,
 e:"En la enseñanza recíproca el docente traslada al estudiante observador la retroalimentación, con una ficha de criterios, y los roles rotan. En la asignación de tareas (A) cada estudiante trabaja solo y el docente retroalimenta. El descubrimiento guiado (C) exige una secuencia de preguntas que lleva a la respuesta, cosa que aquí no ocurre. El Documento 15 cita a Mosston para describir el paso de la dependencia a la autonomía del estudiante."},

{id:"efd2", area:"ef_didactica", d:"A",
 p:"Para enseñar baloncesto en grado 7°, una docente no empieza con ejercicios aislados de dribling, sino con un 3 contra 3 en cancha reducida. Detiene el juego para preguntar «¿cómo podemos llevar el balón cerca del aro?» y trabaja la técnica solo cuando el juego la exige. ¿Qué enfoque sigue?",
 o:[
  "La enseñanza comprensiva del deporte (Bunker y Thorpe), que parte de juegos modificados y da prioridad a la comprensión táctica antes que a la técnica aislada.",
  "El modelo técnico tradicional, que garantiza el dominio de los fundamentos por repetición antes de que el estudiante pueda participar en un juego real con sus compañeros.",
  "El entrenamiento deportivo de rendimiento, que adapta a la clase los métodos de los clubes para seleccionar a los más hábiles desde temprana edad."
 ], c:0,
 e:"La enseñanza comprensiva del deporte (Teaching Games for Understanding, Bunker y Thorpe, 1982) parte del juego modificado, usa preguntas tácticas y enseña la técnica cuando el juego la necesita. La B describe el enfoque contrario: técnica aislada primero. La C confunde deporte educativo con rendimiento; las Orientaciones de 2022 advierten que el resultado competitivo no debe ser el único objetivo de la clase."},

{id:"efd3", area:"ef_didactica", d:"A",
 p:"Según la praxiología motriz de Pierre Parlebas, ¿qué práctica debe elegir un docente que quiere trabajar con sus estudiantes situaciones de cooperación y oposición al mismo tiempo?",
 o:[
  "Una carrera de velocidad de 50 metros, porque al competir contra el reloj cada estudiante se opone a sus compañeros y coopera a la vez con su propio esfuerzo.",
  "Un ultimate con disco en equipos, porque cada jugador coopera con sus compañeros y se opone a los rivales dentro de la misma situación de juego.",
  "Una coreografía grupal de aeróbicos, porque exige coordinarse con todo el grupo y superar la oposición que impone el ritmo de la música."
 ], c:1,
 e:"Parlebas clasifica las situaciones motrices según la interacción: psicomotrices (sin compañeros ni adversarios) y sociomotrices de cooperación, de oposición o de cooperación-oposición. Un deporte de equipo con adversarios, como el ultimate, es cooperación-oposición. La carrera individual (A) es psicomotriz: no hay interacción motriz directa. La coreografía (C) es de cooperación sin oposición; la música no es un adversario."},

{id:"efd4", area:"ef_didactica", d:"I",
 p:"Un docente de grado 11° dirige todas sus clases del año con mando directo: él da la orden y el grupo ejecuta al unísono. Según las orientaciones didácticas del Documento 15, ¿qué ajuste es el más pertinente?",
 o:[
  "Mantener el mando directo todo el año, porque en la media es el único estilo que garantiza el orden y el aprovechamiento real del tiempo de la clase.",
  "Abandonar toda dirección y dejar que el grupo decida cada sesión qué hacer, porque en grado 11° los estudiantes ya son completamente autónomos.",
  "Avanzar de forma progresiva hacia estilos que den más decisiones al estudiante, como la resolución de problemas, sin renunciar a la dirección cuando haga falta."
 ], c:2,
 e:"El Documento 15 orienta el paso de un estudiante dependiente a uno autónomo y destaca que la resolución de problemas «desarrolla en los estudiantes un pensamiento creativo y divergente». La C plantea esa progresión. La A congela al grupo en la máxima dependencia. La B salta al otro extremo sin el proceso que la autonomía requiere."},

{id:"efd5", area:"ef_didactica", d:"I",
 p:"En un grado 6° con frecuentes peleas durante los juegos competitivos, el docente busca mejorar la convivencia sin renunciar al juego. ¿Qué decisión es más sólida?",
 o:[
  "Suprimir de manera definitiva toda actividad con ganadores y perdedores, porque la competencia siempre deteriora la convivencia entre los estudiantes.",
  "Usar juegos cooperativos durante un periodo, acordar normas de juego limpio con el grupo y reintroducir la competencia de forma gradual y reflexionada.",
  "Aumentar la competencia con premios para el equipo ganador, porque la motivación por ganar obliga a los estudiantes a controlar su conducta."
 ], c:1,
 e:"Los juegos cooperativos (Orlick) bajan la tensión y construyen confianza; acordar normas y volver poco a poco a la competencia enseña a competir bien, en coherencia con la competencia axiológica corporal (interacción social). La A elimina un contenido legítimo del área. La C refuerza justo la presión que genera el conflicto."},

/* ---------- Desarrollo motor y condición física ---------- */
{id:"efm1", area:"ef_motricidad", d:"A",
 p:"Una madre se opone a que su hijo de 13 años haga ejercicios de fuerza en clase porque «el trabajo con peso detiene el crecimiento». El docente propone ejercicios con el propio peso y cargas ligeras, con énfasis en la técnica y bajo supervisión. ¿Qué responde con fundamento?",
 o:[
  "Que el entrenamiento de fuerza supervisado, técnico y progresivo es adecuado en la adolescencia, y que la idea de que frena el crecimiento no tiene respaldo.",
  "Que la madre tiene razón y que todo trabajo de fuerza debe aplazarse hasta los 18 años, cuando el esqueleto de los jóvenes termina de madurar por completo.",
  "Que el trabajo de fuerza es seguro solo con cargas máximas, porque así se mide de verdad la capacidad de cada estudiante desde el inicio."
 ], c:0,
 e:"La evidencia actual considera adecuado el entrenamiento de fuerza en niños y adolescentes cuando es supervisado, técnicamente correcto y progresivo; la creencia de que frena el crecimiento no tiene sustento. La B reproduce el mito. La C invierte el criterio de seguridad: las cargas máximas son las que no se recomiendan con escolares."},

{id:"efm2", area:"ef_motricidad", d:"I",
 p:"Antes de una sesión de velocidad, un docente usa como único calentamiento estiramientos estáticos de un minuto por grupo muscular. ¿Qué ajuste es el más adecuado?",
 o:[
  "Ninguno, porque el estiramiento estático prolongado es la mejor preparación para cualquier esfuerzo explosivo y reduce el riesgo de lesión.",
  "Eliminar el calentamiento, porque en la edad escolar el cuerpo ya está preparado y el poco tiempo de clase debe dedicarse por completo a correr rápido.",
  "Hacer un calentamiento dinámico y progresivo, de lo general a lo específico, y dejar los estiramientos estáticos largos para el final o para otra sesión."
 ], c:2,
 e:"Antes de esfuerzos explosivos se recomienda un calentamiento dinámico y progresivo, de lo general a lo específico; los estiramientos estáticos largos justo antes pueden reducir el rendimiento en velocidad y se ubican mejor al final. La A sostiene una práctica superada. La B omite una fase básica de cuidado del cuerpo."},

{id:"efm3", area:"ef_motricidad", d:"I",
 ctx:"<b>Datos</b> — Un estudiante tiene 15 años. El docente usa la fórmula de estimación frecuencia cardiaca máxima = 220 − edad, y quiere que el trabajo aeróbico se mantenga entre el 60% y el 80% de esa frecuencia.",
 p:"¿Entre qué valores debe mantenerse la frecuencia cardiaca del estudiante?",
 o:[
  "Entre 132 y 176 pulsaciones por minuto.",
  "Entre 123 y 164 pulsaciones por minuto.",
  "Entre 123 y 205 pulsaciones por minuto."
 ], c:1,
 e:"FC máxima estimada = 220 − 15 = 205. El 60% de 205 es 123 y el 80% es 164. La A sale de aplicar los porcentajes a 220 sin restar la edad. La C toma la frecuencia máxima como techo de la zona. Recuerda que 220 − edad es solo una estimación y que la percepción del esfuerzo complementa el control."},

{id:"efm4", area:"ef_motricidad", d:"I",
 p:"En grado 1°, un docente dedica el periodo a enseñar el saque de voleibol con la técnica reglamentaria y corrige cada detalle del gesto. Según los desempeños de 1° a 3° de las Orientaciones de 2022, ¿qué ajuste conviene?",
 o:[
  "Priorizar la exploración de posibilidades de movimiento y el reconocimiento del cuerpo, con lanzamientos, recepciones y desplazamientos variados.",
  "Mantener la técnica reglamentaria, porque cuanto antes se especialice un niño en un deporte, mayor será su rendimiento en la edad adulta.",
  "Dejar que los niños jueguen libremente todo el periodo sin ninguna intención pedagógica, porque en primero no se espera ningún aprendizaje motor."
 ], c:0,
 e:"Para 1° a 3° las Orientaciones de 2022 plantean desempeños como «Exploro diferentes posibilidades de movimiento para el reconocimiento del cuerpo». La especialización temprana (B) no corresponde a esa etapa. La C cae en el extremo opuesto: el juego libre sin intención pedagógica desconoce que sí hay aprendizajes esperados."},

/* ---------- Actividad física, salud y seguridad ---------- */
{id:"efs1", area:"ef_salud", d:"A",
 p:"Un colegio tiene dos horas semanales de educación física. Un docente sostiene que esas dos horas cubren las necesidades de actividad física de sus estudiantes de 12 años. ¿Qué es lo correcto?",
 o:[
  "Es correcto, porque la recomendación de la OMS para escolares es de 60 minutos de actividad física moderada a la semana, y la clase la supera.",
  "No: la OMS recomienda en promedio 60 minutos diarios de actividad moderada a vigorosa, así que la clase debe promover hábitos activos fuera de ella.",
  "Es correcto, porque la actividad física fuera del colegio no forma parte de las responsabilidades del área y la clase es lo único que puede controlarse."
 ], c:1,
 e:"La OMS recomienda para niños y adolescentes de 5 a 17 años un promedio de 60 minutos diarios de actividad física moderada a vigorosa. Dos horas semanales no alcanzan; por eso el área debe promover hábitos activos (descansos activos, tiempo libre, familia). La Ley 1355 de 2009 pide además promover el incremento y la calidad de las clases de educación física. La A cambia «diarios» por «a la semana». La C ignora que formar hábitos es parte del propósito del área."},

{id:"efs2", area:"ef_salud", d:"A",
 p:"En un partido de fútbol, un estudiante choca cabeza con cabeza con un compañero. Se queja de mareo y dolor de cabeza, pero insiste en seguir jugando. ¿Qué debe hacer el docente?",
 o:[
  "Dejarlo descansar diez minutos al borde de la cancha y permitirle volver al partido si dice que ya se siente mejor, para no quitarle la motivación.",
  "Darle un analgésico para el dolor de cabeza y dejarlo seguir con normalidad, ya que un golpe sin herida visible no reviste ningún riesgo.",
  "Retirarlo de la actividad sin que vuelva ese día, vigilar signos de alarma, activar la atención en salud e informar a la familia, dejando registro escrito del hecho."
 ], c:2,
 e:"Ante sospecha de conmoción cerebral el criterio es retirar al estudiante y no permitir que vuelva a la actividad ese día, vigilar signos de alarma (vómito, somnolencia, confusión), buscar valoración en salud e informar a la familia. La A se apoya en cómo dice sentirse, que no es un criterio seguro. La B añade un riesgo: el docente no debe medicar y un golpe sin herida puede ser grave."},

{id:"efs3", area:"ef_salud", d:"I",
 p:"A mediodía, con mucho calor, una estudiante tiene náuseas, dolor de cabeza y la piel muy enrojecida durante una carrera continua. ¿Cuál es la actuación inmediata más adecuada?",
 o:[
  "Suspender su esfuerzo, llevarla a la sombra, hidratarla y refrescarla, vigilarla y pedir ayuda si empeora; luego revisar horario e intensidad de la clase.",
  "Pedirle que siga a un ritmo más suave hasta terminar la prueba, porque abandonar le impediría obtener la nota del periodo en resistencia aeróbica.",
  "Mandarla sola a la enfermería para que el resto del grupo no pierda tiempo de clase, y continuar la carrera con los demás estudiantes del curso."
 ], c:0,
 e:"Son signos de estrés por calor: hay que parar, llevar a la sombra, hidratar, refrescar, vigilar y pedir ayuda si empeora. Después, el docente debe ajustar horarios, intensidad y acceso al agua. La B pone la nota por encima de la salud. La C deja sola a una estudiante que puede empeorar en el camino."},

{id:"efs4", area:"ef_salud", d:"A",
 ctx:"<b>Datos</b> — Una estudiante de 13 años pesa 54 kg y mide 1,60 m. El índice de masa corporal es IMC = peso (kg) ÷ talla² (m).",
 p:"¿Cuál es su IMC y cómo debe interpretarlo y manejarlo el docente?",
 o:[
  "33,8; según la clasificación para adultos indica obesidad, y conviene informarlo de inmediato a todo el grupo para motivar hábitos saludables en el curso.",
  "16,9; indica bajo peso, y el resultado debe publicarse en la cartelera para que la familia lo conozca y tome medidas.",
  "21,1; en menores se interpreta con tablas de IMC para la edad y el sexo, y el dato se maneja con reserva frente al grupo."
 ], c:2,
 e:"1,60² = 2,56 y 54 ÷ 2,56 ≈ 21,1. En niños y adolescentes el IMC se interpreta con referencias de IMC para la edad y el sexo (curvas de la OMS), no con los puntos de corte de adultos. Además, es un dato sensible: exponerlo ante el grupo o en carteleras puede generar burlas y vulnerar la intimidad. La A divide 54 entre 1,60 sin elevar al cuadrado. La B multiplica la talla por 2 en lugar de elevarla al cuadrado."},

/* ---------- Deporte escolar, recreación y tiempo libre ---------- */
{id:"efp1", area:"ef_deporte", d:"A",
 p:"Durante tres semanas, un docente usa las horas de clase para entrenar a la selección del colegio para los juegos intercolegiados, mientras el resto del curso espera sentado. ¿Qué principio desconoce?",
 o:[
  "Ninguno, porque representar al colegio en una competencia oficial justifica destinar la clase a los estudiantes con el mejor nivel deportivo del grupo.",
  "Que el deporte en la clase es formativo y busca el desarrollo integral de todos; entrenar selecciones corresponde a espacios extracurriculares, no a la clase.",
  "Que la clase debe evitar cualquier forma de competencia, porque el deporte competitivo está prohibido dentro del sector educativo formal."
 ], c:1,
 e:"La Ley 181 de 1995 define el deporte formativo como el que busca el desarrollo integral de la persona, con procesos de iniciación, fundamentación y perfeccionamiento. Las Orientaciones de 2022 advierten que el resultado competitivo no puede ser el único objetivo y que la clase prioriza la participación y la inclusión. La A excluye a la mayoría. La C exagera: la competencia no está prohibida; lo inadecuado es subordinar la clase a ella."},

{id:"efp2", area:"ef_deporte", d:"I",
 p:"Una docente organiza una «jornada recreativa» en la que todas las actividades son obligatorias, se califica el desempeño de cada estudiante y se descuentan puntos a quien no participe. ¿Qué rasgo de la recreación, según las Orientaciones de 2022, se pierde?",
 o:[
  "El carácter competitivo, porque la recreación escolar debe siempre producir un ganador claro para mantener el interés y la atención de los estudiantes.",
  "La relación con la condición física, porque toda actividad recreativa debe medir la capacidad aeróbica de quien participa.",
  "Los rasgos del juego que la recreación debe conservar: la elección libre, el fin en sí mismo y la gratificación."
 ], c:2,
 e:"Las Orientaciones de 2022 señalan que la recreación en la escuela debe conservar los rasgos del juego: «la elección libre, el fin en sí mismo y la gratificación». Obligar, calificar y sancionar convierte la jornada en otra cosa. La A y la B le atribuyen a la recreación fines (ganar, medir la condición física) que no la definen."},

{id:"efp3", area:"ef_deporte", d:"I",
 p:"Con las familias, un docente recupera juegos tradicionales (trompo, coca, rana) y organiza con los estudiantes de 9° un festival para los descansos. ¿Qué norma respalda de forma más directa el proyecto?",
 o:[
  "El artículo 14 de la Ley 115, que hace obligatorios el aprovechamiento del tiempo libre, el fomento de las culturas y la recreación y el deporte formativo.",
  "El artículo 19 de la Ley 1620 de 2013, que obliga a los docentes a organizar festivales recreativos como parte de la Ruta de Atención Integral para la convivencia.",
  "El Decreto 1278 de 2002, que fija como requisito de ascenso en el escalafón la organización de eventos culturales con participación de las familias."
 ], c:0,
 e:"El artículo 14 de la Ley 115 (literal b, modificado por la Ley 1029 de 2006) hace obligatorio en todos los niveles «el aprovechamiento del tiempo libre, el fomento de las diversas culturas, la práctica de la educación física, la recreación y el deporte formativo». El proyecto encaja también con el desempeño de 8° y 9° «Organizo con los compañeros un festival de juegos para el momento del descanso». La B y la C atribuyen a esas normas obligaciones que no contienen."},

/* ---------- Normativa del área ---------- */
{id:"efn1", area:"ef_normativa", d:"A",
 p:"Un rector propone eliminar Educación Física en 10° y 11° para dar más horas de Matemáticas, «en uso de la autonomía escolar». ¿Es viable?",
 o:[
  "Sí, porque el artículo 77 de la Ley 115 permite a cada institución organizar libremente su plan de estudios, incluso suprimiendo áreas obligatorias en la media académica del colegio.",
  "No, porque la autonomía opera dentro de los límites de la ley, y la Educación Física es área obligatoria en la básica y también en la media.",
  "Sí, siempre que el Consejo Directivo lo apruebe por mayoría, porque esa aprobación basta para modificar las áreas obligatorias del plan de estudios."
 ], c:1,
 e:"El artículo 23 de la Ley 115 incluye la Educación Física, Recreación y Deportes entre las áreas obligatorias y fundamentales, y el artículo 31 extiende a la media académica las mismas áreas de la básica. La autonomía del artículo 77 se ejerce «dentro de los límites fijados por la presente ley». La A y la C convierten la autonomía en una facultad para suprimir lo que la ley hace obligatorio."},

{id:"efn2", area:"ef_normativa", d:"I",
 p:"En una institución, el PEI no tiene plan de Educación Física; lo único relacionado con el área es la participación en los juegos intercolegiados. ¿Qué exige la Ley 934 de 2004?",
 o:[
  "Nada adicional, porque la participación en competencias oficiales ya cumple con la política nacional de desarrollo de la educación física.",
  "Que la institución contrate un entrenador para cada disciplina deportiva en la que participe, aunque el área no esté incluida en el PEI.",
  "Que el PEI incluya el plan integral del área de Educación Física, Recreación y Deporte, junto con proyectos pedagógicos complementarios."
 ], c:2,
 e:"La Ley 934 de 2004 obliga a todos los establecimientos, oficiales y privados, a incluir el programa para el desarrollo de la educación física (art. 1) y a incorporar en su PEI el plan integral del área y los proyectos pedagógicos complementarios (art. 2). Las competencias no reemplazan el plan del área (A), y la ley no exige entrenadores por disciplina (B)."},

{id:"efn3", area:"ef_normativa", d:"I",
 p:"En reunión de padres, un acudiente dice que la Educación Física es «un recreo con profesor». ¿Qué definición legal puede citar el docente?",
 o:[
  "La de la Ley 181 de 1995: una disciplina científica cuyo objeto es la expresión corporal y la incidencia del movimiento en el desarrollo integral y la salud.",
  "La de la Ley 1620 de 2013, que la define como un espacio de convivencia escolar orientado a resolver los conflictos que surgen a diario entre los propios estudiantes.",
  "La de la Ley 115 de 1994, que la define como actividad complementaria y optativa, que cada institución puede incluir o no en su plan de estudios."
 ], c:0,
 e:"El artículo 10 de la Ley 181 de 1995 entiende la Educación Física como una disciplina científica cuyo objeto de estudio es la expresión corporal y la incidencia del movimiento en el desarrollo integral y la salud, con sujeción a la Ley 115. La B atribuye a la Ley 1620 una definición que no contiene. La C es falsa: la Ley 115 la hace obligatoria y fundamental (art. 23)."},

{id:"efn4", area:"ef_normativa", d:"A",
 p:"Un municipio rural no cuenta con docentes de Educación Física para sus escuelas. Según la Ley 934 de 2004, ¿qué alternativa contempla la norma?",
 o:[
  "Suspender el área hasta que llegue un docente nombrado en propiedad, porque sin personal calificado la institución queda eximida de ofrecerla.",
  "Hacer acuerdos con instituciones de educación superior para que presten el servicio o sirvan como centros de práctica de sus estudiantes.",
  "Asignar de forma permanente el área a cualquier persona de la comunidad con experiencia deportiva, aunque no tenga formación pedagógica."
 ], c:1,
 e:"El parágrafo del artículo 3 de la Ley 934 permite a las entidades territoriales sin recurso humano calificado hacer acuerdos con instituciones de educación superior para que presten el servicio o sirvan como centros de práctica. La A contradice la obligatoriedad del área. La C desconoce que el cargo docente exige los títulos que fija la Resolución 3842 de 2022 (numeral 2.1.4.16)."},

/* ---------- Inclusión ---------- */
{id:"efi1", area:"ef_inclusion", d:"A",
 p:"Llega a grado 5° un estudiante que usa silla de ruedas. ¿Cuál es la actuación más ajustada al Decreto 1421 de 2017?",
 o:[
  "Eximirlo de la clase práctica y evaluarlo solo con trabajos escritos, para protegerlo de cualquier riesgo físico durante las actividades.",
  "Incluirlo en las mismas actividades sin ningún ajuste, porque darle un trato diferente sería discriminatorio frente al resto de sus compañeros.",
  "Diseñar ajustes razonables, como juegos adaptados o deportes como la boccia, registrarlos en su PIAR y garantizar su participación activa con el grupo."
 ], c:2,
 e:"El Decreto 1421 de 2017 exige ajustes razonables registrados en el PIAR para garantizar la participación. En educación física eso significa adaptar reglas, espacios e implementos, o usar prácticas como la boccia. Eximirlo (A) lo excluye. No hacer ajustes (B) confunde igualdad con trato idéntico."},

{id:"efi2", area:"ef_inclusion", d:"I",
 p:"En los partidos mixtos de fútbol de grado 8°, las estudiantes casi nunca reciben el balón y terminan sentándose. ¿Qué decisión es más coherente con el propósito de una educación física incluyente?",
 o:[
  "Cambiar las reglas para que todos participen (por ejemplo, que el balón pase por varios jugadores antes de tirar) y discutir los estereotipos de género.",
  "Separar de forma permanente a hombres y mujeres en todos los juegos, porque las diferencias de nivel hacen imposible una participación conjunta y segura en clase.",
  "Permitir que las estudiantes elijan no jugar y asignarles tareas de apoyo, como llevar el marcador, para que no se sientan obligadas a participar."
 ], c:0,
 e:"Entre los propósitos de las Orientaciones de 2022 está «propender por el desarrollo de una EFRD incluyente y diversa». Modificar reglas y discutir estereotipos ataca la causa de la exclusión. La B la institucionaliza. La C la disfraza de opción y deja intacto el problema."},

{id:"efi3", area:"ef_inclusion", d:"A",
 p:"Un estudiante de grado 6° tiene serias dificultades de coordinación motriz, pero no tiene ningún diagnóstico médico. La coordinadora dice que sin diagnóstico no se pueden hacer ajustes. ¿Qué plantean las Orientaciones de 2022?",
 o:[
  "Que tiene razón: los ajustes razonables solo proceden cuando un especialista certifica una discapacidad, y mientras tanto el estudiante sigue el plan general.",
  "Que los ajustes razonables no dependen de un diagnóstico médico, sino de identificar y eliminar las barreras que impiden aprender en igualdad de condiciones.",
  "Que no se necesita ningún ajuste, porque el Diseño Universal para el Aprendizaje ya responde por sí solo a todas las necesidades de cualquier estudiante."
 ], c:1,
 e:"Las Orientaciones de 2022 plantean que los ajustes razonables no dependen de un diagnóstico médico, sino de eliminar barreras, y que se necesitan para necesidades que «persisten a pesar de que se incorpore el Diseño Universal para los Aprendizajes». La A exige un requisito que el documento descarta. La C supone que el DUA basta siempre, lo que el mismo texto niega."},

/* ---------- Evaluación ---------- */
{id:"efe1", area:"ef_evaluacion", d:"A",
 ctx:"<b>Resultados del test de abdominales en 1 minuto (grado 7°)</b><br>Ana: inicio 18, final 31 · Luis: inicio 42, final 43 · Marta: inicio 35, final 36",
 p:"El docente califica con una escala en la que el mejor registro del curso vale 5,0 y los demás reciben una nota proporcional. ¿Qué problema tiene ese criterio frente a las Orientaciones de 2022?",
 o:[
  "Ninguno, porque comparar a cada estudiante con el mejor registro del curso es la forma más objetiva y exigente de evaluar la condición física de todos.",
  "Que mide solo un resultado final comparado con otros, ignora el progreso (Ana mejoró 13 repeticiones) y deja de lado la evaluación formativa y continua.",
  "Que el test de abdominales no debe usarse nunca en la escuela, porque cualquier prueba física es incompatible con la evaluación formativa."
 ], c:1,
 e:"Las Orientaciones de 2022 piden una evaluación formativa, «continua» y no solo al final, con instrumentos como test físico-motrices, registros de observación, rúbricas y portafolios, además de autoevaluación y coevaluación. La escala relativa al mejor del curso premia la condición inicial y oculta el aprendizaje: Ana mejoró 13 repeticiones y Luis una. La A defiende ese criterio. La C exagera: los test son instrumentos válidos dentro de una evaluación más amplia."},

{id:"efe2", area:"ef_evaluacion", d:"I",
 p:"Un estudiante de grado 9° presenta una incapacidad médica que le impide la actividad física durante todo el semestre. El docente le pone la nota mínima por «no asistir a la práctica». ¿Qué corresponde según el Decreto 1290 y el SIEE?",
 o:[
  "Mantener la nota mínima, porque en educación física la única evidencia válida de aprendizaje es la ejecución práctica de las actividades.",
  "Aprobarlo de forma automática sin ninguna actividad, porque la incapacidad médica lo exime de cualquier evaluación del área.",
  "Evaluar sus aprendizajes con actividades acordes con su condición (planeación, arbitraje, análisis, observación) según los criterios de flexibilización previstos en el SIEE."
 ], c:2,
 e:"El Decreto 1290 de 2009 deja en el SIEE los criterios de evaluación, que deben prever estrategias para estudiantes en situaciones especiales. El área tiene aprendizajes que no exigen esfuerzo físico: planear, arbitrar, analizar o registrar. La A confunde el área con la ejecución práctica. La B confunde flexibilizar con eximir."},

{id:"efe3", area:"ef_evaluacion", d:"I",
 p:"Un docente quiere evaluar la competencia axiológica corporal (cuidado de sí y relación con los demás) durante una unidad de juegos de equipo. ¿Qué instrumentos son los más pertinentes según el Documento 15?",
 o:[
  "Una lista de cotejo para la observación sistemática del docente, junto con fichas de autoevaluación y coevaluación de los estudiantes.",
  "Un test de velocidad en 30 metros al inicio y al final de la unidad, porque la mejora física refleja también la mejora en los valores del grupo.",
  "Un examen escrito sobre el reglamento oficial de los deportes practicados, porque conocer las normas equivale a cumplirlas en el juego."
 ], c:0,
 e:"El Documento 15 sugiere instrumentos como el cuaderno, el diario de campo, las listas de cotejo, las fichas de autoevaluación y coevaluación y los portafolios. Para valores y relaciones, la observación sistemática y la mirada de los propios estudiantes son lo pertinente. La B mide la condición física, no los valores. La C mide conocimiento del reglamento, no la conducta."}
];

/* Casos del banco general que aplican a ambas áreas (normativa, convivencia,
   gestión, competencias comportamentales y evaluación). */
const AREAS_COMUNES = ['cuantitativo','normatividad','convivencia','comunitaria','comportamental','pedagogia'];
const PEDAGOGIA_COMUN = ['si1','si2','eva1','eva2','eva3','eva4','eva5','ga2','ga5'];
