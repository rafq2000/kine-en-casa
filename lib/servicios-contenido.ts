import { TEL_DISPLAY } from "@/lib/contacto.mjs"
// Contenido de las paginas de servicio general (/servicios/*) y /nosotros.
// Separado del markup para poder revisarlo y ampliarlo sin tocar componentes.
//
// Regla anti-canibalizacion: estas paginas responden QUE es el tratamiento, PARA QUIEN,
// COMO funciona y CUANDO consultar, a nivel Santiago. El DONDE (sectores, comunas)
// vive en los 8 hubs /kinesiologo-a-domicilio-{comuna}, cada uno con sus 5 especialidades (T37).
//
// Regla de veracidad: prohibido incluir nombres de profesionales, numeros de registro,
// cantidad de pacientes, años de trayectoria, premios o convenios. Solo datos verificables.
// Única excepción: personas que Ricardo confirma con nombre y cargo (`responsable`), y solo eso.

export interface SeccionServicio {
    h2: string
    parrafos: string[]
    lista?: string[]
    listaTitulo?: string
    /** true para señales de urgencia: se destaca visualmente en ambar */
    alerta?: boolean
    /** Enlace interno al final de los párrafos: "{antes} {texto}." */
    enlace?: { texto: string; href: string; antes?: string }
}

export interface ContenidoServicio {
    slug: string
    url: string
    breadcrumb: string
    kicker: string
    h1: string
    intro: string
    secciones: SeccionServicio[]
    faqs: { q: string; a: string }[]
    cta: { titulo: string; texto: string; boton: string; whatsapp: string }
    /** Fecha de ultima revision clinica del contenido (schema lastReviewed) */
    revisado: string
    /** Persona confirmada por Ricardo; se muestra antes de las secciones */
    responsable?: { nombre: string; cargo: string; foto: string }
}

const REVISADO = '2026-10-07'

export const serviciosContenido: Record<string, ContenidoServicio> = {
    geriatrica: {
        slug: 'geriatrica',
        url: 'https://kineum.cl/servicios/geriatrica',
        breadcrumb: 'Kinesiología geriátrica',
        kicker: 'Adulto mayor',
        h1: 'Kinesiólogo a Domicilio para Adulto Mayor',
        intro:
            'Si llegaste hasta acá probablemente no es por ti, sino por tu papá, tu mamá o tu abuela. Quizás se cayó, quizás salió del hospital más débil de lo que entró, o simplemente notas que ya le cuesta pararse del sillón. La buena noticia es que casi nada de eso es irreversible: el músculo responde al entrenamiento a cualquier edad, y trabajar en la casa hace que ese entrenamiento se sostenga en el tiempo.',
        secciones: [
            {
                h2: 'La pérdida de fuerza no es "cosa de la edad": tiene nombre y tratamiento',
                parrafos: [
                    'Se llama sarcopenia y es la pérdida progresiva de masa y fuerza muscular asociada al envejecimiento. Avanza en silencio con los años y se acelera con la inactividad, sobre todo si la persona pasa mucho tiempo sentada o estuvo hospitalizada.',
                    'Lo importante es esto: la sarcopenia responde al ejercicio de fuerza. No es un deterioro que solo se pueda acompañar. La condición es que el estímulo sea real y sostenido, no una caminata ocasional.',
                    'Por eso el objetivo de un plan geriátrico no es "que se mueva un poco", sino que recupere funciones concretas: levantarse solo de la cama, subir el escalón de la entrada, cargar una bolsa, ducharse sin ayuda.',
                ],
                enlace: {
                    antes: 'Funciona incluso a edades muy avanzadas: en un ensayo con residentes de hogares de ancianos de alrededor de 90 años, ocho semanas de entrenamiento de fuerza aumentaron de forma importante la fuerza, la masa muscular y la movilidad, según el',
                    texto: 'estudio de Fiatarone y colaboradores publicado en JAMA en 1990',
                    href: 'https://pubmed.ncbi.nlm.nih.gov/2342214/',
                },
            },
            {
                h2: 'El círculo del miedo a caminar (y cómo se rompe)',
                parrafos: [
                    'Una caída rara vez es solo una caída. Después viene el miedo, y con el miedo la persona camina menos, sale menos, se apoya más en los muebles. Al moverse menos pierde fuerza y equilibrio, y con menos fuerza y equilibrio el riesgo de caer otra vez aumenta. El miedo termina provocando justo aquello que se temía.',
                    'Ese círculo se rompe con exposición gradual y supervisada: entrenar el equilibrio en un entorno seguro, recuperar la confianza en superficies reales, y trabajar la reacción ante un desbalance. No se rompe con reposo ni con más supervisión pasiva.',
                ],
                listaTitulo: 'Qué se entrena para prevenir caídas',
                lista: [
                    'Equilibrio estático y dinámico: apoyo en un pie, marcha en tándem, cambios de dirección.',
                    'Reacción ante desbalances: la capacidad de dar un paso rápido para no caer.',
                    'Fuerza de piernas y glúteos, que es lo que permite recuperar el equilibrio a tiempo.',
                    'Seguridad del entorno: alfombras sueltas, iluminación nocturna, barras de apoyo en el baño.',
                ],
            },
            {
                h2: '"Tiene desgaste, mejor que no camine": el mito que más daño hace',
                parrafos: [
                    'La artrosis de rodilla y cadera es frecuente en personas mayores, y la conclusión intuitiva es proteger la articulación moviéndola menos. Es exactamente al revés.',
                    'El cartílago no tiene vasos sanguíneos: se nutre del líquido articular, que circula cuando la articulación se mueve y recibe carga. La inactividad lo desnutre. Además, la correlación entre lo que muestra la radiografía y el dolor que siente la persona es baja: hay rodillas con artrosis avanzada sin dolor y rodillas casi normales con dolor importante. Lo que mejor predice el dolor y la función es la fuerza muscular alrededor de la articulación.',
                    'El tratamiento kinesiológico apunta ahí: fortalecer cuádriceps y glúteos para que absorban la carga, y dosificar la caminata en lugar de eliminarla. Tres caminatas cortas suelen tolerarse mejor que una larga.',
                ],
            },
            {
                h2: 'Después del hospital: la ventana que no conviene perder',
                parrafos: [
                    'Unos pocos días en cama cuestan fuerza, equilibrio y confianza. En el adulto mayor ese deterioro se instala rápido y cuesta bastante más revertirlo que prevenirlo. Por eso las semanas siguientes al alta son decisivas, sea por una neumonía, una cirugía o una fractura de cadera.',
                    'En el caso de la fractura de cadera, la evidencia es consistente en que la rehabilitación temprana y sostenida se asocia a mejores resultados funcionales. El trabajo parte por lo básico —transferencias seguras entre cama, silla y baño— y progresa hacia la marcha asistida, las escaleras y el retorno a las actividades de siempre.',
                ],
            },
            {
                h2: 'Cómo se evalúa a un adulto mayor (y por qué no basta con preguntarle cómo está)',
                parrafos: [
                    'La primera sesión es de evaluación funcional y en KINEUM no tiene costo. Se miden cosas concretas y repetibles, para poder comparar más adelante y saber si el plan está funcionando:',
                ],
                listaTitulo: 'Qué se mide en la evaluación',
                lista: [
                    'Velocidad de marcha: caminar bajo cierto umbral de velocidad se asocia a mayor riesgo funcional.',
                    'Test de sentarse y pararse de una silla: refleja fuerza de piernas y riesgo de caídas.',
                    'Fuerza de agarre, que es un buen indicador de fuerza general.',
                    'Equilibrio en distintas condiciones de apoyo.',
                    'Revisión del hogar: dónde ocurren los tropiezos reales de esa casa en particular.',
                ],
            },
            {
                h2: 'Por qué en la casa funciona mejor para este perfil',
                parrafos: [
                    'En un box clínico se entrena en un entorno neutro. En la casa se entrena en el entorno donde la persona efectivamente se cae: ese escalón, ese pasillo estrecho, esa cama alta, ese baño sin barra.',
                    'Se suma un factor práctico: para un adulto mayor con movilidad reducida, cada traslado a un centro implica esfuerzo, riesgo y a menudo depender de un familiar que pida permiso en el trabajo. Esa fricción puede hacer más difícil sostener el tratamiento en el tiempo.',
                    'Y hay un tercer beneficio: el cuidador aprende en el lugar. Cómo asistir una transferencia sin lastimarse la espalda, qué ejercicios supervisar entre sesiones, qué señales vigilar.',
                ],
            },
            {
                h2: 'Cuándo conviene consultar pronto',
                parrafos: [
                    'Estas situaciones no son urgencias médicas, pero sí indican que conviene evaluar antes de que el deterioro avance:',
                ],
                lista: [
                    'Caídas repetidas, o miedo a caminar solo dentro de la casa.',
                    'Dificultad para levantarse de una silla sin usar las manos.',
                    'Pérdida de peso y de masa muscular en pocos meses.',
                    'Alta hospitalaria reciente con varios días de reposo en cama.',
                    'Dejar de salir de la casa por inseguridad al caminar.',
                ],
                alerta: true,
            },
        ],
        faqs: [
            {
                q: '¿Es peligroso que una persona de 80 años haga ejercicio?',
                a: 'El riesgo mayor es no hacerlo. El ejercicio supervisado por un kinesiólogo, con carga progresiva y adaptado a la condición de la persona, es una de las intervenciones con mejor respaldo para prevenir caídas y dependencia en el adulto mayor. Lo que sí requiere criterio profesional es la dosis inicial y la progresión.',
            },
            {
                q: 'Mi papá casi no se mueve, ¿igual sirve?',
                a: 'Sí. Se parte desde donde está la persona, aunque eso signifique trabajar sentado o incluso en cama las primeras sesiones, y se progresa gradualmente. El punto de partida bajo no impide la mejora: la limita solo si nunca se empieza.',
            },
            {
                q: '¿Necesito orden médica para empezar?',
                a: 'Sí, siempre. La evaluación inicial es gratis, pero la hacemos solo con orden médica de kinesiología, igual que el tratamiento: el reglamento de la profesión (Decreto 1.082 de 1958, artículo 3) dice que el kinesiólogo aplica sus terapias por indicación y orden médica escrita, y tu Isapre o seguro complementario habitualmente también te la pide para reembolsar.',
            },
            {
                q: '¿Cuántas sesiones se necesitan?',
                a: 'La duración depende de cada persona: suele haber más sesiones al inicio y luego un espaciado progresivo. En la evaluación gratuita te damos una estimación realista para el caso puntual antes de que decidas.',
            },
            {
                q: '¿Puede acompañar un familiar la sesión?',
                a: 'Lo recomendamos. Formar al cuidador en transferencias seguras y en los ejercicios del día a día multiplica el resultado, porque el trabajo continúa entre sesiones. Esa continuidad es la que sostiene la mejora.',
            },
            {
                q: '¿Qué equipamiento llevan a la casa?',
                a: 'Camilla profesional, bandas elásticas, pesas livianas y elementos para trabajar equilibrio. No necesitas comprar ni acondicionar nada: parte del trabajo consiste justamente en usar los muebles y los espacios que la persona ya tiene.',
            },
        ],
        cta: {
            titulo: 'Evaluación geriátrica gratuita en tu casa',
            texto: 'Medimos fuerza, marcha y equilibrio, revisamos la seguridad del hogar y te decimos con honestidad qué se puede recuperar y en cuánto tiempo.',
            boton: 'Agendar evaluación gratuita',
            whatsapp: 'Hola, quiero una evaluación de kinesiología geriátrica a domicilio',
        },
        revisado: REVISADO,
    },

    respiratoria: {
        slug: 'respiratoria',
        url: 'https://kineum.cl/servicios/respiratoria',
        breadcrumb: 'Kinesiología respiratoria',
        kicker: 'KTR infantil y adulta',
        h1: 'Kinesiología Respiratoria a Domicilio (KTR)',
        intro:
            'KTR significa kinesiterapia respiratoria: técnicas manuales e instrumentales para movilizar y eliminar secreciones de la vía aérea, que se hacen con indicación médica. Es invierno, tu hijo lleva noches con tos y secreciones que no salen, el pediatra indicó KTR y lo último que quieres es llevarlo con fiebre a una sala de espera llena de otros niños enfermos. La kinesiterapia respiratoria se puede hacer completa en tu casa, y en lactantes hay una razón clínica de peso para hacerlo así: todavía no saben toser ni sonarse con eficacia, y necesitan ayuda externa para movilizar lo que tienen.',
        secciones: [
            {
                h2: 'Qué hace realmente la kinesiterapia respiratoria',
                parrafos: [
                    'La KTR es un conjunto de técnicas manuales e instrumentales que ayudan a movilizar y eliminar secreciones de la vía aérea, y a recuperar capacidad pulmonar después de una infección. No es un masaje en la espalda ni "golpecitos": son maniobras que aprovechan los flujos de aire del propio paciente para arrastrar las secreciones hacia donde puedan eliminarse.',
                    'En niños pequeños es especialmente útil porque la vía aérea es más estrecha, se obstruye con menos secreción y el reflejo de tos aún no es eficiente. En adultos, el foco suele estar en recuperar volumen pulmonar y resistencia después de una neumonía o una descompensación.',
                    'Un punto importante: la KTR se realiza con indicación médica. El pediatra, broncopulmonar o médico tratante define si corresponde y con qué frecuencia, porque no todos los cuadros respiratorios la requieren y en algunos no está indicada.',
                ],
            },
            {
                h2: 'Bronquiolitis, VRS y síndrome bronquial obstructivo',
                parrafos: [
                    'La bronquiolitis es la infección respiratoria baja más frecuente en lactantes durante el invierno chileno, y el virus respiratorio sincicial es su causa más común. El cuadro combina inflamación de la vía aérea pequeña con secreciones, y por eso el niño respira más rápido, se cansa al comer y duerme mal.',
                    'El manejo es principalmente médico y de soporte. La [revisión Cochrane de 2023](https://pubmed.ncbi.nlm.nih.gov/37010196/) concluyó que las técnicas convencionales (vibración, percusión y drenaje postural) y las de espiración forzada no cambian la gravedad de la bronquiolitis, y encontró evidencia de baja certeza de una mejoría leve a moderada con las técnicas de espiración lenta. Por eso la KTR se indica solo en casos seleccionados, cuando el médico lo considera, y con técnicas suaves y lentas.',
                    'En el síndrome bronquial obstructivo recurrente el trabajo suele ser periódico y se acompaña de educación a los padres: aseo nasal correcto, posiciones que favorecen el descanso y, sobre todo, reconocer a tiempo cuándo el cuadro se está complicando.',
                ],
                enlace: {
                    antes: 'Todo el detalle para lactantes y niños está en',
                    texto: 'kinesiología respiratoria infantil a domicilio',
                    href: '/servicios/respiratoria-infantil',
                },
            },
            {
                h2: 'Señales de urgencia: no llames al kinesiólogo, ve a urgencias',
                parrafos: [
                    'La kinesiología respiratoria complementa el tratamiento médico, no lo reemplaza. Ante cualquiera de estos signos, la indicación es acudir de inmediato a un servicio de urgencia:',
                ],
                lista: [
                    'Respiración muy rápida, quejido al respirar o hundimiento de las costillas y el cuello (retracciones).',
                    'Labios, lengua o piel de color azulado.',
                    'Rechazo total del alimento o del pecho en un lactante.',
                    'Somnolencia excesiva, decaimiento marcado o irritabilidad que no cede.',
                    'Pausas respiratorias, sobre todo en menores de 3 meses.',
                    'Fiebre alta en un lactante menor de 3 meses.',
                ],
                alerta: true,
            },
            {
                h2: 'Adultos: neumonía, EPOC y recuperación post COVID',
                parrafos: [
                    'Después de una neumonía es habitual quedar con zonas del pulmón mal ventiladas, secreciones espesas y musculatura respiratoria debilitada por los días de reposo. El cuerpo compensa respirando corto y alto, lo que perpetúa la sensación de falta de aire.',
                    'El trabajo con adultos combina reeducación de la respiración diafragmática, técnicas de higiene bronquial y reacondicionamiento físico progresivo, siempre con control de saturación durante la sesión. En EPOC y asma se suma el entrenamiento de la musculatura inspiratoria y técnicas de ahorro de energía para las actividades cotidianas.',
                    'Si la falta de aire no mejora varias semanas después del cuadro agudo, conviene evaluar: la fatiga persistente no es un desenlace inevitable.',
                ],
            },
            {
                h2: 'Cómo es una sesión en tu casa',
                parrafos: [
                    'La sesión parte con una evaluación breve del estado respiratorio y termina con indicaciones concretas para las horas siguientes. Con niños, buena parte del valor está en lo que los padres aprenden a hacer entre sesiones.',
                ],
                listaTitulo: 'Qué incluye',
                lista: [
                    'Control de saturación de oxígeno y frecuencia respiratoria antes, durante y después.',
                    'Técnicas de higiene bronquial adaptadas a la edad y al cuadro.',
                    'Aseo nasal, que en lactantes suele ser la mitad del problema.',
                    'Reeducación de la respiración diafragmática en niños mayores y adultos.',
                    'Educación a los padres: posiciones, señales de alarma y qué esperar en las próximas horas.',
                ],
            },
            {
                h2: 'Por qué a domicilio, y no en un centro',
                parrafos: [
                    'La razón principal es epidemiológica: llevar a un lactante con bronquiolitis a una sala de espera en pleno invierno lo expone a otros virus respiratorios, justo cuando su vía aérea ya está comprometida.',
                    'La segunda es práctica y clínica a la vez. Un niño coopera mucho más en su propio ambiente, con sus juguetes y sus padres cerca, y una sesión con un niño tranquilo rinde bastante más que una con un niño angustiado. Además los padres aprenden las técnicas con sus propios elementos, en su propia casa, que es donde van a tener que aplicarlas a las tres de la mañana.',
                ],
            },
        ],
        faqs: [
            {
                q: '¿Necesito orden médica para la KTR?',
                a: 'Sí. La kinesiterapia respiratoria se realiza con indicación del pediatra, broncopulmonar o médico tratante, que define si corresponde para ese cuadro y con qué frecuencia. Si aún no tienes evaluación médica, ese es el primer paso.',
            },
            {
                q: '¿La KTR sirve para cualquier resfrío?',
                a: 'No. Está indicada cuando hay secreciones que el paciente no logra movilizar por sí solo, y en cuadros específicos definidos por el médico. Un resfrío común sin compromiso bronquial no requiere kinesiterapia respiratoria.',
            },
            {
                q: '¿Le va a doler a mi hijo?',
                a: 'Las técnicas no son dolorosas, aunque a los lactantes suele incomodarles el aseo nasal y es habitual que lloren durante parte de la sesión. El kinesiólogo va explicando lo que hace para que puedas acompañarlo con tranquilidad.',
            },
            {
                q: '¿Cuántas sesiones se necesitan?',
                a: 'En cuadros agudos suelen bastar pocas sesiones, a veces concentradas en pocos días. En patología crónica o recurrente el trabajo es periódico y se ajusta según la temporada y la evolución.',
            },
            {
                q: '¿Atienden adultos o solo niños?',
                a: 'Ambos. Tratamos EPOC, secuelas de neumonía, recuperación post COVID y pacientes que quedaron desacondicionados tras una hospitalización, con control de saturación y progresión de ejercicio.',
            },
            {
                q: '¿Atienden fines de semana?',
                a: 'Atendemos de lunes a sábado, según la agenda disponible en tu comuna.',
            },
        ],
        cta: {
            titulo: '¿Tu pediatra indicó KTR?',
            texto: 'Cuéntanos la edad del paciente y qué indicó el médico. Coordinamos la visita sin que tengas que salir de la casa con el niño enfermo.',
            boton: 'Coordinar KTR a domicilio',
            whatsapp: 'Hola, necesito kinesiología respiratoria (KTR) a domicilio',
        },
        revisado: REVISADO,
    },

    traumatologica: {
        slug: 'traumatologica',
        url: 'https://kineum.cl/servicios/traumatologica',
        breadcrumb: 'Kinesiología traumatológica',
        kicker: 'Lesiones y dolor',
        h1: 'Kinesiología Traumatológica a Domicilio',
        intro:
            'Lesiones musculares, articulares y de tendones tienen algo en común: se tratan con carga progresiva bien dosificada, no con reposo.',
        secciones: [
            {
                h2: 'Por qué el reposo prolongado es la peor receta',
                parrafos: [
                    'Durante décadas la indicación por defecto ante una lesión fue reposo. Hoy la evidencia apunta en otra dirección: el tejido lesionado necesita carga controlada para reorganizarse y recuperar su capacidad de soportar tensión. Sin ese estímulo, cicatriza más débil y con menor tolerancia al esfuerzo.',
                    'Esto no significa seguir como si nada. Significa modificar la carga en lugar de eliminarla: bajar la intensidad, cambiar el gesto, reducir el rango, pero mantener al tejido trabajando. La dosis correcta es la que genera una molestia tolerable que no aumenta al día siguiente.',
                    'Un error que conviene evitar es inmovilizar de más y volver de golpe a la actividad completa cuando el dolor cede: ahí puede aparecer una recaída.',
                ],
                enlace: {
                    antes: 'Si vienes saliendo de una cirugía, el plan es otro y lo explicamos en',
                    texto: 'rehabilitación postquirúrgica a domicilio',
                    href: '/servicios/postquirurgica',
                },
            },
            {
                h2: 'Lumbago: qué hacer las primeras 48 horas',
                parrafos: [
                    'Según la [OMS](https://www.who.int/news-room/fact-sheets/detail/low-back-pain), la mayoría de las personas tiene dolor lumbar al menos una vez en la vida, y cerca del 90 % de los casos es inespecífico, es decir, sin una causa concreta identificable. Lo que más influye en cómo evoluciona es lo que se hace en los primeros días.',
                    'La recomendación actual es mantener actividad suave dentro de lo tolerable, evitar el reposo en cama prolongado, aplicar calor local para relajar la musculatura y retomar de forma gradual las actividades habituales.',
                    'Ahora bien, hay señales que obligan a consultar antes de rehabilitar: pérdida de fuerza en las piernas, alteraciones para orinar o defecar, fiebre asociada al dolor, o dolor tras un golpe o caída importante.',
                ],
            },
            {
                h2: 'Esguince de tobillo: el que "se cura solo" y vuelve a fallar',
                parrafos: [
                    'Un esguince de tobillo mal rehabilitado puede dejar un tobillo que vuelve a fallar. El ligamento cicatriza, el dolor cede y la persona vuelve a caminar normal, pero puede quedar alterado algo que no se ve: el control de la posición del tobillo.',
                    'Eso es la propiocepción, y es lo que permite corregir automáticamente cuando pisas mal en un terreno irregular. Si no se reentrena con trabajo de equilibrio y superficies inestables, el tobillo puede volver a "fallar" al primer descuido.',
                    'Por eso el alta no debería darse cuando desaparece el dolor, sino cuando se recupera fuerza, rango y control. Son criterios distintos y llegan en momentos distintos.',
                ],
            },
            {
                h2: 'Hombro: la alternativa real a la cirugía',
                parrafos: [
                    'El dolor de hombro por problemas del manguito rotador es frecuente en adultos. En roturas pequeñas y no traumáticas del supraespinoso en mayores de 55 años, operar no fue mejor que el tratamiento conservador con kinesiología, según un [ensayo aleatorizado con más de cinco años de seguimiento publicado en el Journal of Shoulder and Elbow Surgery (2021)](https://pubmed.ncbi.nlm.nih.gov/33774172/).',
                    'El tratamiento parte con ejercicios isométricos, progresa a trabajo con resistencia y termina con fortalecimiento funcional por sobre la cabeza. Suele tomar varias semanas de trabajo constante.',
                    'Conviene evitar el reposo total del brazo, los estiramientos agresivos sobre un tendón irritado y las infiltraciones repetidas sin rehabilitar después.',
                ],
            },
            {
                h2: 'Qué llega a tu casa y para qué sirve',
                parrafos: [
                    'El kinesiólogo traslada el equipamiento completo, así que no necesitas comprar ni arrendar nada:',
                ],
                lista: [
                    'Camilla profesional, para poder trabajar en la posición correcta y no en un sillón.',
                    'TENS (electroestimulación), para modular el dolor cuando limita el movimiento.',
                    'Ultrasonido, en las fases donde está indicado.',
                    'Bandas elásticas y pesas, que son el corazón del tratamiento: la carga progresiva.',
                    'Goniómetro, para medir el rango articular y comprobar que efectivamente estás avanzando.',
                ],
            },
            {
                h2: 'Consulta médica antes de rehabilitar si hay',
                parrafos: [
                    'Estas situaciones requieren evaluación médica previa, no kinesiología directa:',
                ],
                lista: [
                    'Deformidad evidente o imposibilidad total de mover el segmento tras un golpe.',
                    'Pérdida de fuerza o de sensibilidad que va en aumento.',
                    'Dolor nocturno intenso que no cede en ninguna posición.',
                    'Fiebre asociada a dolor articular, o una articulación caliente y enrojecida.',
                    'Pantorrilla hinchada, caliente y dolorosa después de una cirugía o inmovilización.',
                ],
                alerta: true,
            },
        ],
        faqs: [
            {
                q: '¿Necesito radiografía o resonancia antes de empezar?',
                a: 'No siempre. Muchas lesiones se diagnostican y tratan clínicamente sin imágenes. En la evaluación inicial determinamos si el cuadro requiere estudio o derivación médica antes de iniciar el tratamiento.',
            },
            {
                q: '¿Cuántas sesiones voy a necesitar?',
                a: 'Depende del tejido comprometido y de la severidad. En la evaluación gratuita te damos una estimación realista antes de que decidas, y la vamos ajustando según cómo respondas.',
            },
            {
                q: '¿Puedo seguir entrenando durante el tratamiento?',
                a: 'En general sí, ajustando la carga. Detener toda actividad suele retrasar la recuperación y desacondiciona el resto del cuerpo. Lo que hacemos es modificar el estímulo, no eliminarlo: cambiar el gesto, el rango o la intensidad.',
            },
            {
                q: '¿Trabajan coordinados con mi traumatólogo?',
                a: 'Sí. Seguimos el protocolo que indica tu cirujano y documentamos la evolución para que el equipo médico la revise en los controles. Si detectamos algo fuera de lo esperado, lo derivamos.',
            },
            {
                q: '¿Sirve si la lesión es de hace meses?',
                a: 'Sí. Las lesiones crónicas responden a carga progresiva igual que las agudas, aunque suelen requerir más tiempo y más constancia. Lo que no funciona en esos casos es seguir esperando a que pase solo.',
            },
        ],
        cta: {
            titulo: 'Evaluación traumatológica gratuita en tu casa',
            texto: 'Evaluamos el movimiento, identificamos qué gesto genera el dolor y te decimos cuántas sesiones necesitas antes de que decidas.',
            boton: 'Agendar evaluación gratuita',
            whatsapp: 'Hola, necesito kinesiología traumatológica a domicilio',
        },
        revisado: REVISADO,
    },

    neurologica: {
        slug: 'neurologica',
        url: 'https://kineum.cl/servicios/neurologica',
        breadcrumb: 'Rehabilitación neurológica',
        kicker: 'ACV, Parkinson y más',
        h1: 'Neurorehabilitación a Domicilio en Santiago',
        intro:
            'Si alguien de tu familia acaba de tener un accidente cerebrovascular, probablemente estás sobrepasado y con dos preguntas urgentes: cuánto se puede recuperar y cuándo hay que empezar. La respuesta corta a la segunda es lo antes posible tras el alta. La respuesta a la primera depende de muchos factores, pero hay algo que sí está claro: el cerebro puede reorganizarse, y esa reorganización responde al entrenamiento.',
        secciones: [
            {
                h2: 'Neuroplasticidad, explicado sin jerga',
                parrafos: [
                    'Durante mucho tiempo se creyó que el cerebro adulto era una estructura fija. Hoy se sabe que no: puede formar nuevas conexiones y reasignar funciones a otras áreas cuando una zona resulta dañada. Eso es la neuroplasticidad.',
                    'Lo relevante para una familia es que ese proceso no ocurre solo por el paso del tiempo. Se activa con estímulo específico y repetición: practicar muchas veces el movimiento que se quiere recuperar, con dificultad ajustada para que sea exigente pero posible.',
                    'De ahí sale el principio que ordena todo el tratamiento: repetición intensiva de tareas con sentido. No ejercicios abstractos, sino alcanzar un vaso, abotonarse, levantarse del sillón. El cerebro aprende mejor lo que tiene un propósito.',
                ],
            },
            {
                h2: 'Después de un ACV: por qué el tiempo importa',
                parrafos: [
                    'Conviene empezar la rehabilitación pronto tras el alta, coordinada con el equipo médico. Eso no significa que después no se pueda avanzar: con práctica específica también se puede seguir ganando función en tareas concretas, como la marcha, el equilibrio y las actividades diarias.',
                    'Lo que no se puede hacer es prometer un resultado. La recuperación depende de la extensión y ubicación de la lesión, la edad, las condiciones previas y la intensidad del trabajo. Cualquiera que te garantice un desenlace específico no está siendo honesto contigo.',
                    'El trabajo se organiza en tres frentes: recuperar la marcha y el equilibrio, reincorporar el brazo afectado a las tareas cotidianas, y prevenir las complicaciones del lado con menor movilidad, como el dolor de hombro y las contracturas.',
                ],
            },
            {
                h2: 'Parkinson: amplitud y bloqueos de la marcha',
                parrafos: [
                    'En la enfermedad de Parkinson el movimiento tiende a hacerse más pequeño de forma progresiva, y la persona no siempre lo percibe: siente que camina normal aunque el paso se acortó. Por eso el trabajo se enfoca en entrenar deliberadamente movimientos de gran amplitud.',
                    'El otro problema característico son los bloqueos de la marcha, esos momentos en que los pies parecen pegarse al piso, típicamente al cruzar un umbral o al girar. Se trabajan con estrategias de clave externa —señales visuales o auditivas que dan el ritmo— que suelen permitir retomar el paso.',
                    'La constancia importa más que la intensidad: el ejercicio regular es parte del manejo de la enfermedad, no un complemento opcional.',
                ],
            },
            {
                h2: 'Esclerosis múltiple y el manejo de la fatiga',
                parrafos: [
                    'En esclerosis múltiple el desafío no es solo la fuerza o el equilibrio, sino la fatiga, que es uno de los síntomas más limitantes y peor comprendidos por el entorno.',
                    'El principio es dosificar: trabajar por debajo del umbral que dispara el agotamiento, distribuir la actividad a lo largo del día y evitar el calor excesivo durante el ejercicio, que en muchas personas empeora los síntomas transitoriamente. Un programa mal dosificado puede dejar a la persona agotada y terminar abandonándose.',
                ],
            },
            {
                h2: 'El cuidador no es un espectador',
                parrafos: [
                    'En neurorehabilitación el resultado depende en buena medida de lo que ocurre entre sesiones. Un kinesiólogo que va dos o tres veces por semana aporta las horas de entrenamiento supervisado; el resto de las repeticiones las facilita quien está en la casa.',
                    'Por eso parte del trabajo consiste en formar al cuidador: cómo asistir una transferencia sin lastimarse, cómo estimular el uso del lado afectado en vez de hacerlo todo por la persona, qué ejercicios supervisar y cuáles no, y cómo reconocer señales que hay que consultar.',
                    'Ese acompañamiento también protege al cuidador. La sobrecarga física y emocional de quien cuida es un problema clínico en sí mismo.',
                ],
            },
            {
                h2: 'Por qué la casa gana al box clínico en neurología',
                parrafos: [
                    'El aprendizaje motor es específico del contexto: lo que se entrena en un entorno se transfiere mejor a ese mismo entorno. Practicar levantarse de una camilla estándar no es lo mismo que practicar levantarse del sillón donde la persona pasa el día.',
                    'En la casa se entrena con los objetos reales, en el baño real, con la altura de cama real y las escaleras reales. Para un paciente neurológico, que necesita reaprender tareas concretas, esa diferencia es sustancial. Y se elimina la fricción del traslado, que en pacientes con movilidad reducida puede ser una barrera para sostener el tratamiento.',
                ],
            },
            {
                h2: 'Emergencia neurológica: llama al 131',
                parrafos: [
                    'Ante estos signos de aparición súbita no corresponde esperar ni consultar por WhatsApp: es una emergencia y el tiempo determina el pronóstico.',
                ],
                lista: [
                    'Pérdida repentina de fuerza o sensibilidad en un lado del cuerpo.',
                    'Dificultad súbita para hablar o para entender lo que le dicen.',
                    'Desviación aguda de un lado de la cara.',
                    'Pérdida brusca de visión o de equilibrio.',
                    'Dolor de cabeza intenso y repentino, distinto a cualquier otro.',
                ],
                alerta: true,
            },
        ],
        faqs: [
            {
                q: '¿Cuándo conviene empezar después de un ACV?',
                a: 'Lo antes posible tras el alta hospitalaria. Los primeros meses concentran la mayor ventana de recuperación, aunque el trabajo posterior sigue aportando. Si el alta fue esta semana, esta semana debería empezar la rehabilitación.',
            },
            {
                q: '¿Sirve si el ACV fue hace años?',
                a: 'Sí. Se siguen logrando mejoras funcionales con entrenamiento específico, sobre todo en marcha, equilibrio y autonomía en tareas diarias. El progreso es más lento que en la fase inicial, pero existe.',
            },
            {
                q: '¿Cuánto dura un programa de neurorehabilitación?',
                a: 'Es un proceso largo: se mide en meses, con reevaluaciones periódicas para ajustar objetivos. No es un tratamiento de diez sesiones y alta, y cualquier plan que se presente así conviene mirarlo con dudas.',
            },
            {
                q: '¿Trabajan con el neurólogo tratante?',
                a: 'Sí. Seguimos las indicaciones médicas y documentamos la evolución funcional para los controles. Si aparecen signos que requieren evaluación médica, derivamos de inmediato.',
            },
            {
                q: '¿Qué pasa si el paciente no colabora?',
                a: 'Es frecuente, sobre todo cuando hay deterioro cognitivo o ánimo bajo tras el evento. Se ajustan las tareas para que sean significativas para esa persona en particular y se trabaja con el cuidador. Forzar no sirve; encontrar una tarea que le importe, sí.',
            },
            {
                q: '¿Atienden parálisis facial?',
                a: 'Sí, con reeducación neuromuscular. En parálisis facial el inicio temprano y la dosificación suave son importantes: el trabajo agresivo puede favorecer movimientos involuntarios asociados que después cuesta corregir.',
            },
        ],
        cta: {
            titulo: 'Evaluación neurológica gratuita en tu casa',
            texto: 'Evaluamos marcha, equilibrio y función del brazo afectado, y armamos un plan realista con la familia. Sin promesas que no se puedan cumplir.',
            boton: 'Agendar evaluación gratuita',
            whatsapp: 'Hola, necesito neurorehabilitación a domicilio',
        },
        revisado: REVISADO,
    },

    postquirurgica: {
        "slug": "postquirurgica",
        "url": "https://kineum.cl/servicios/postquirurgica",
        "breadcrumb": "Rehabilitación postquirúrgica",
        "kicker": "Después de la cirugía",
        "h1": "Rehabilitación Post Operatoria a Domicilio en Santiago",
        "intro": "Te operaron, te dieron el alta y ahora estás en la casa con una hoja de indicaciones, la pierna o el brazo hinchado y la duda de cuánto moverte. Es normal. Las semanas que siguen a la cirugía pesan mucho en el resultado final, y la kinesiología postoperatoria sirve para recorrerlas con método: recuperar movimiento y fuerza dentro de lo que autorizó tu cirujano, sin adelantarte ni quedarte corto, y sin tener que trasladarte recién operado.",
        "secciones": [
            {
                "h2": "El alta no es el final del tratamiento",
                "parrafos": [
                    "El alta significa que ya no necesitas estar hospitalizado, no que la articulación esté lista. La cirugía reparó o reemplazó una estructura; lo que viene ahora es enseñarle al cuerpo a usarla de nuevo. La musculatura alrededor de la zona operada suele inhibirse por el dolor y la inflamación, el rango de movimiento se reduce y la confianza para apoyar o mover el segmento cae.",
                    "Tu cirujano define el marco: cuánto peso puedes cargar, qué movimientos están permitidos y en qué momento se avanza. La kinesiología trabaja dentro de ese marco. Por eso la primera visita parte revisando lo que te entregaron al salir de la clínica."
                ],
                "listaTitulo": "Qué tener a mano para la primera visita",
                "lista": [
                    "La orden médica de kinesiología, con diagnóstico e indicación de tratamiento (es necesaria para iniciar el tratamiento).",
                    "La epicrisis o informe de alta, con el tipo de cirugía realizada.",
                    "El protocolo o las precauciones que indicó tu cirujano, si te los entregó por escrito.",
                    "Las restricciones de carga (sin apoyo, apoyo parcial o apoyo según tolerancia).",
                    "La fecha de tu próximo control con el traumatólogo o el neurocirujano."
                ]
            },
            {
                "h2": "Qué cirugías se rehabilitan en casa",
                "parrafos": [
                    "Cada cirugía tiene objetivos y tiempos distintos. Estas son las más frecuentes en rehabilitación post operatoria a domicilio:"
                ],
                "lista": [
                    "Prótesis de rodilla: recuperar la extensión completa temprano, avanzar en la flexión y volver a caminar sin cojear.",
                    "Prótesis de cadera: marcha segura, transferencias que respeten las precauciones quirúrgicas y fuerza de glúteos.",
                    "Artroscopia de rodilla u hombro: controlar el edema, recuperar el rango y volver de a poco a la carga.",
                    "Reconstrucción de ligamento cruzado: activar el cuádriceps, recuperar la extensión y, más adelante, propiocepción y criterios de retorno deportivo.",
                    "Reparación de manguito rotador: progresión protegida, habitualmente con un período de cabestrillo y movilidad asistida antes de la activa.",
                    "Cirugía de columna: control motor, forma segura de levantarse de la cama y reacondicionamiento gradual.",
                    "Fracturas operadas con placas, clavos o tornillos: movilidad de las articulaciones vecinas y carga progresiva según lo que autorice el cirujano."
                ]
            },
            {
                "h2": "La ventana del rango articular",
                "parrafos": [
                    "Después de una cirugía, el tejido cicatricial se organiza rápido. Si la articulación pasa semanas sin moverse dentro de lo permitido, esa cicatriz tiende a limitar el movimiento, y el rango que no se ganó temprano suele costar bastante más recuperarlo después. Las posturas de alivio que dejan la articulación flectada o el hombro pegado al cuerpo por más tiempo del indicado son un error frecuente.",
                    "El error opuesto también existe: forzar más allá de lo autorizado para avanzar rápido. En una reparación de manguito rotador o de ligamento, eso puede comprometer lo que se reparó. El trabajo del kinesiólogo es medir el rango con goniómetro sesión a sesión y progresar en el punto justo entre esos dos errores."
                ]
            },
            {
                "h2": "Edema y dolor: esperables, pero hay que manejarlos",
                "parrafos": [
                    "La hinchazón después de operar es parte normal de la cicatrización y puede durar semanas, sobre todo en rodilla y tobillo. El problema es que el edema también frena el movimiento y la activación muscular, así que conviene controlarlo desde el comienzo.",
                    "Las herramientas habituales son simples: elevar el segmento, mover el tobillo o la mano en bombeo varias veces al día, aplicar frío si tu médico lo indicó y dosificar el tiempo de pie. En algunos casos se suma drenaje linfático manual. El dolor se modula para que permita hacer los ejercicios, con TENS cuando está indicado y no hay contraindicaciones (por ejemplo, marcapasos); los analgésicos siempre los define tu médico."
                ]
            },
            {
                "h2": "Las precauciones del cirujano mandan",
                "parrafos": [
                    "Hay restricciones que no se negocian, y dependen del tipo de cirugía y de la técnica usada. En prótesis de cadera, según la vía de abordaje, el cirujano puede indicar evitar ciertos rangos de flexión, cruzar las piernas o girar sobre la pierna operada. En manguito rotador suele haber semanas sin movimiento activo del hombro. En columna puede restringirse cargar peso o flectar y girar el tronco. En fracturas, la carga sobre la pierna se autoriza por etapas.",
                    "El kinesiólogo no modifica esas indicaciones: las aplica en tu casa real, en tu cama, tu silla, tu baño y tus escaleras. Si surge una duda sobre si algo está permitido, la respuesta es consultarlo con tu cirujano, no suponerlo."
                ]
            },
            {
                "h2": "Cómo es la kinesiología postoperatoria en tu casa y cuántas sesiones suele tomar",
                "parrafos": [
                    "La primera visita es una evaluación inicial gratuita: revisamos tus indicaciones, medimos rango, fuerza y marcha, y vemos cómo te mueves en la casa. Con eso te proponemos un plan y una estimación de sesiones antes de que decidas. Para iniciar el tratamiento y para reembolsar necesitas la orden médica de kinesiología; la evaluación no la reemplaza. Las sesiones duran alrededor de 60 minutos y el kinesiólogo lleva camilla, TENS, bandas elásticas y goniómetro.",
                    "No hay un número único de sesiones. Depende de la cirugía, de tu condición previa y de cómo evolucionas. Lo habitual es una frecuencia mayor durante el primer mes, cuando más se juega el rango de movimiento, y un espaciado progresivo a medida que ganas autonomía. Por eso, en el período recién operado suele calzar mejor el plan Premium (10 sesiones al mes, $35.000 por sesión), y más adelante puede bastar el Essential (4 sesiones al mes, $160.000).",
                    "Atendemos de lunes a sábado, con la hora coordinada contigo. Cada sesión se paga con boleta de honorarios electrónica, que puedes presentar a reembolso en tu Isapre o seguro complementario según tu plan o póliza."
                ]
            },
            {
                "h2": "Señales para ir a urgencias o avisar a tu cirujano",
                "parrafos": [
                    "La rehabilitación no reemplaza los controles médicos. Hay señales que no pueden esperar a que tu cirujano conteste: ante cualquiera de las primeras cinco, ve a urgencias de inmediato o llama al SAMU (131). Las dos últimas requieren avisar a tu cirujano el mismo día; si no logras contactarlo y el cuadro empeora, ve a urgencias."
                ],
                "lista": [
                    "Urgencias o 131: falta de aire repentina, dolor en el pecho o tos con sangre.",
                    "Urgencias o 131: pantorrilla hinchada, caliente, dolorosa o enrojecida, que puede ser una trombosis venosa.",
                    "Urgencias o 131: en prótesis de cadera, dolor súbito con la pierna acortada o girada, o no poder apoyar.",
                    "Urgencias o 131: después de cirugía de columna, pérdida de fuerza o de sensibilidad que avanza, o pérdida del control de la orina o las deposiciones.",
                    "Urgencias o 131: dedos fríos, pálidos, morados o adormecidos bajo el yeso o la férula.",
                    "Avisa a tu cirujano el mismo día: fiebre, enrojecimiento que se extiende, calor o secreción en la herida.",
                    "Avisa a tu cirujano el mismo día: dolor que aumenta bruscamente en vez de ir cediendo."
                ],
                "alerta": true
            }
        ],
        "faqs": [
            {
                "q": "¿En qué momento de la recuperación conviene partir con la kinesiología?",
                "a": "Depende de la cirugía y de lo que indique tu cirujano. En muchas cirugías ortopédicas se empieza apenas recibes el alta, pero en otras, como el manguito rotador, suele haber un período de inmovilización. Conviene preguntarle a tu cirujano, antes del alta, cuándo puedes empezar, y coordinar la primera visita para esa fecha."
            },
            {
                "q": "¿Necesito orden médica?",
                "a": "Sí. En Chile el tratamiento kinesiológico se realiza por indicación y orden médica escrita, y además tu Isapre o seguro complementario te la pedirá para reembolsar. Debe incluir tu diagnóstico y la indicación de kinesiología, idealmente con el número de sesiones. Cuánto tiempo la aceptan depende de cada Isapre o aseguradora, así que revísalo con ellas. Nuestra evaluación gratuita no reemplaza la orden médica."
            },
            {
                "q": "¿Puedo reembolsar la kinesiología a domicilio en mi Isapre?",
                "a": "Somos un servicio particular: pagas la sesión y recibes boleta de honorarios electrónica, que puedes presentar a reembolso en tu Isapre y luego en tu seguro complementario. La Superintendencia de Salud reconoce la atención kinesiológica domiciliaria como prestación, pero el monto que te devuelvan depende de tu plan o póliza. No tenemos convenio con isapres ni clínicas."
            },
            {
                "q": "¿Es normal que me duela hacer los ejercicios?",
                "a": "Una molestia moderada durante el ejercicio, que baja en las horas siguientes, suele ser esperable en el post operatorio. Lo que no es esperable es un dolor que aumenta día a día, que no te deja dormir o que viene con fiebre o hinchazón creciente: en ese caso hay que avisar a tu cirujano."
            },
            {
                "q": "¿Cómo se coordina la rehabilitación con las indicaciones de mi cirujano?",
                "a": "Seguimos las precauciones y los tiempos que indicó tu cirujano y registramos la evolución, con mediciones de rango y fuerza, para que puedas llevarla a tus controles. Si notamos algo fuera de lo esperado, te indicamos consultarlo con él antes de seguir avanzando."
            },
            {
                "q": "¿Por qué rehabilitarme en casa y no en un centro?",
                "a": "Porque recién operado cada traslado suma dolor, cansancio e hinchazón antes de empezar la sesión, y muchas veces obliga a depender de alguien que te lleve. En casa esa energía se usa en rehabilitar, y practicamos con tu cama, tu baño y tus escaleras reales, que es donde tienes que moverte con seguridad."
            }
        ],
        "cta": {
            "titulo": "Evaluación post operatoria gratuita en tu casa",
            "texto": "Cuéntanos qué cirugía tuviste y cuándo te dieron el alta. Revisamos tus indicaciones, medimos tu movimiento y te proponemos un plan antes de que decidas.",
            "boton": "Agendar evaluación gratuita",
            "whatsapp": "Hola, necesito kinesiología postoperatoria a domicilio"
        },
        "revisado": "2026-09-17"
    },

    'respiratoria-infantil': {
        slug: 'respiratoria-infantil',
        url: 'https://kineum.cl/servicios/respiratoria-infantil',
        breadcrumb: 'Kinesiología respiratoria infantil',
        kicker: 'Lactantes y niños',
        h1: 'Kinesiología Respiratoria Infantil a Domicilio',
        intro:
            'Tu hijo tiene secreciones que no logra sacar, respira con ruido, duerme mal y el pediatra indicó kinesiterapia respiratoria (KTR). La hacemos en tu casa, en Santiago oriente y centro, para que no tengas que salir con un niño enfermo a una sala de espera llena de otros virus. Atendemos lactantes, preescolares y escolares, siempre con la orden del pediatra o broncopulmonar.',
        secciones: [
            {
                h2: 'Por qué los niños pequeños necesitan ayuda para eliminar secreciones',
                parrafos: [
                    'La vía aérea de un lactante es estrecha: un poco de secreción la obstruye mucho más que en un adulto. Además, hasta los dos o tres años los niños no saben toser con fuerza ni sonarse, y respiran principalmente por la nariz, así que una nariz tapada les cuesta el sueño y la alimentación.',
                    'La kinesiterapia respiratoria infantil usa técnicas suaves y lentas, adaptadas a la edad, que aprovechan la respiración del propio niño para movilizar las secreciones hacia donde puedan eliminarse. No son golpes en la espalda: en lactantes se privilegian las técnicas de espiración lenta, que son las que tienen mejor respaldo.',
                ],
            },
            {
                h2: 'Cuadros que tratamos con indicación médica',
                parrafos: [
                    'El pediatra o broncopulmonar define si la KTR corresponde y con qué frecuencia. Los motivos de derivación más habituales son:',
                ],
                lista: [
                    'Bronquiolitis por virus respiratorio sincicial (VRS) u otros virus, en casos seleccionados.',
                    'Síndrome bronquial obstructivo (SBO) agudo o recurrente.',
                    'Neumonía en recuperación, con secreciones o zonas mal ventiladas.',
                    'Atelectasias y secreciones persistentes después de una infección.',
                    'Niños con condiciones neurológicas o neuromusculares que tosen con poca fuerza.',
                ],
                enlace: {
                    antes: 'Si tu hijo es adulto o adolescente con un cuadro respiratorio, revisa también la',
                    texto: 'kinesiología respiratoria para adultos',
                    href: '/servicios/respiratoria',
                },
            },
            {
                h2: 'Señales de urgencia: ante esto, ve directo a urgencias',
                parrafos: [
                    'La KTR complementa el tratamiento médico y no reemplaza una consulta de urgencia. Acude de inmediato si tu hijo presenta:',
                ],
                lista: [
                    'Respiración muy rápida, quejido o hundimiento de costillas y cuello al respirar.',
                    'Labios o piel de color azulado.',
                    'Rechazo del pecho o la mamadera, o muy poca orina.',
                    'Pausas respiratorias, decaimiento marcado o somnolencia excesiva.',
                    'Fiebre en un lactante menor de 3 meses.',
                ],
                alerta: true,
            },
            {
                h2: 'Cómo es la sesión en tu casa',
                parrafos: [
                    'La sesión dura alrededor de una hora e incluye evaluación respiratoria, técnicas de higiene bronquial, aseo nasal y educación a los padres. Es normal que un lactante llore durante parte de la sesión: el llanto no significa dolor, y el kinesiólogo explica cada paso.',
                ],
                listaTitulo: 'Qué incluye',
                lista: [
                    'Control de saturación de oxígeno y frecuencia respiratoria antes y después.',
                    'Técnicas de espiración lenta y desobstrucción nasal adaptadas a la edad.',
                    'Enseñanza del aseo nasal con suero fisiológico, que los padres pueden repetir entre sesiones.',
                    'Posiciones para dormir y alimentarse mejor durante el cuadro.',
                    'Qué vigilar en las horas siguientes y cuándo volver a consultar al médico.',
                ],
            },
            {
                h2: 'Por qué hacerla a domicilio',
                parrafos: [
                    'En invierno, una sala de espera expone a un niño que ya está enfermo a otros virus. En la casa el niño está más tranquilo, con sus padres y sus cosas, y una sesión con un niño tranquilo rinde más. Además los padres aprenden las técnicas en el mismo lugar donde tendrán que aplicarlas de madrugada.',
                    'Atendemos en Las Condes, Vitacura, Providencia, Ñuñoa, La Reina, Peñalolén, Lo Barnechea, Huechuraba, Santiago Centro y Chicureo, de lunes a sábado según disponibilidad.',
                ],
            },
        ],
        faqs: [
            {
                q: '¿Necesito orden médica para la kinesiología respiratoria de mi hijo?',
                a: 'Sí. La KTR infantil se hace con indicación del pediatra o broncopulmonar, que define si corresponde y con qué frecuencia. Además, la orden te permite pedir el reembolso en tu Isapre o seguro complementario.',
            },
            {
                q: '¿Desde qué edad se puede hacer KTR?',
                a: 'Desde recién nacidos, si el médico la indica. Las técnicas se adaptan a la edad: en lactantes son suaves y lentas, y en niños mayores se suman juegos de soplo y ejercicios de respiración.',
            },
            {
                q: '¿Cuántas sesiones necesita mi hijo?',
                a: 'En un cuadro agudo suelen bastar pocas sesiones, a veces en días seguidos. En el SBO recurrente el trabajo es periódico. La frecuencia la define la indicación médica y la evolución del niño.',
            },
            {
                q: '¿Le duele la KTR a un bebé?',
                a: 'No es dolorosa, pero el aseo nasal y algunas maniobras incomodan y es habitual que el bebé llore. Puedes estar presente durante toda la sesión.',
            },
            {
                q: '¿Atienden el mismo día?',
                a: 'Depende de la agenda en tu comuna. Escríbenos por WhatsApp con la edad del niño y la indicación del médico, y te decimos el primer horario disponible.',
            },
        ],
        cta: {
            titulo: '¿El pediatra indicó KTR?',
            texto: 'Cuéntanos la edad de tu hijo, en qué comuna estás y qué indicó el médico. Coordinamos la visita sin que tengas que salir de la casa.',
            boton: 'Coordinar KTR infantil',
            whatsapp: 'Hola, necesito kinesiología respiratoria infantil a domicilio',
        },
        revisado: '2026-12-17',
    },

    pediatrica: {
        slug: 'pediatrica',
        url: 'https://kineum.cl/servicios/pediatrica',
        breadcrumb: 'Kinesiología pediátrica',
        kicker: 'Estimulación temprana y desarrollo motor',
        h1: 'Kinesiología Pediátrica y Estimulación Temprana a Domicilio',
        intro:
            'Tu pediatra notó que tu bebé está más "blandito" de lo esperado, que aún no sostiene la cabeza, no se sienta o camina con rigidez, y te indicó kinesiología. Trabajamos en tu casa, en el suelo y con sus juguetes, que es donde un niño se mueve de verdad, y te enseñamos a estimularlo entre sesiones. Siempre con la orden del pediatra, neurólogo infantil o fisiatra.',
        secciones: [
            {
                h2: 'Qué es la kinesiología pediátrica',
                parrafos: [
                    'Es la rehabilitación del movimiento en bebés y niños. Evalúa cómo el niño controla su cabeza y su tronco, cómo rueda, gatea, se sienta y camina, y diseña un plan para que alcance esos hitos de la mejor forma posible.',
                    'En la primera infancia el sistema nervioso es especialmente plástico, y por eso la intervención temprana tiene sentido: no se trata de "esperar a ver si se le pasa", sino de evaluar y actuar a tiempo cuando el médico lo indica.',
                ],
            },
            {
                h2: 'Motivos de consulta frecuentes',
                parrafos: [
                    'Estos son los cuadros por los que pediatras y neurólogos infantiles suelen derivar a kinesiología motora:',
                ],
                lista: [
                    'Estimulación temprana y retraso del desarrollo psicomotor.',
                    'Hipotonía: bebés con tono muscular bajo, que cuesta sostener o se "escurren" en brazos.',
                    'Hipertonía y espasticidad: rigidez, puños cerrados persistentes, marcha en punta de pies.',
                    'Síndrome de Down y otras condiciones genéticas o congénitas.',
                    'Tortícolis congénita y asimetrías de cabeza o postura.',
                    'Seguimiento motor de prematuros.',
                ],
            },
            {
                h2: 'Por qué en la casa funciona mejor para un niño',
                parrafos: [
                    'Un bebé se mueve con confianza en su propio espacio. En un box desconocido muchas veces llora, se inhibe y la sesión rinde poco. En la casa jugamos en su alfombra, con sus juguetes, y entrenamos lo que realmente va a usar: su cuna, su silla, su escalón.',
                    'Lo más importante ocurre entre sesiones. Los padres aprenden a cargar, posicionar y jugar con el niño de forma que estimule su desarrollo todos los días, y eso multiplica lo que se hace en una hora de terapia.',
                ],
            },
            {
                h2: 'Cómo es la primera sesión',
                parrafos: [
                    'Revisamos la orden médica y la historia del embarazo y el parto, observamos cómo se mueve el niño jugando y medimos los hitos motores esperados para su edad. Al final te explicamos qué encontramos, qué objetivos proponemos y qué puedes hacer en casa desde ese mismo día.',
                ],
            },
        ],
        faqs: [
            {
                q: '¿Necesito orden médica?',
                a: 'Sí. Trabajamos con la orden del pediatra, neurólogo infantil o fisiatra. El médico hace el diagnóstico y la kinesiología trabaja el movimiento según esa indicación.',
            },
            {
                q: '¿Desde qué edad atienden?',
                a: 'Desde recién nacidos. En prematuros y bebés con condiciones congénitas, mientras antes se empiece con indicación médica, mejor se aprovecha el desarrollo.',
            },
            {
                q: '¿Cuántas veces a la semana?',
                a: 'Lo define la indicación médica y la evaluación. Suele ser una o dos veces por semana, con tareas diarias para la familia.',
            },
            {
                q: '¿Qué tengo que tener en la casa?',
                a: 'Nada especial: una alfombra o colchoneta en el suelo y los juguetes del niño. El kinesiólogo lleva el material de terapia.',
            },
        ],
        cta: {
            titulo: '¿El médico indicó kinesiología para tu hijo?',
            texto: 'Cuéntanos la edad del niño, qué indicó el médico y en qué comuna estás. Coordinamos la primera sesión en tu casa.',
            boton: 'Coordinar kinesiología pediátrica',
            whatsapp: 'Hola, necesito kinesiología pediátrica a domicilio',
        },
        revisado: '2026-12-17',
    },

    'piso-pelvico': {
        slug: 'piso-pelvico',
        url: 'https://kineum.cl/servicios/piso-pelvico',
        breadcrumb: 'Kinesiología de piso pélvico',
        kicker: 'Embarazo, postparto y cesárea',
        h1: 'Kinesiología de Piso Pélvico a Domicilio',
        intro:
            'Estás embarazada y quieres preparar tu cuerpo para el parto, o ya tuviste a tu bebé y notas escapes de orina, una cicatriz de cesárea tirante o el abdomen que no vuelve a su lugar. La kinesiología de piso pélvico trabaja todo eso, y hacerla en tu casa te evita salir con un recién nacido. Atendemos con la orden de tu ginecólogo o matrona.',
        secciones: [
            {
                h2: 'Qué es el piso pélvico y por qué se resiente',
                parrafos: [
                    'Es el conjunto de músculos que cierra la pelvis por abajo: sostiene la vejiga, el útero y el recto, ayuda a controlar la orina y los gases y participa en la vida sexual. Durante el embarazo soporta un peso creciente, y en el parto vaginal se estira al máximo.',
                    'Los escapes de orina al toser, reír o saltar son frecuentes después del parto, pero frecuente no significa normal ni definitivo: el entrenamiento de los músculos del piso pélvico es el tratamiento de primera línea para la incontinencia de esfuerzo en las guías clínicas.',
                ],
            },
            {
                h2: 'Qué tratamos',
                parrafos: [
                    'Siempre con evaluación inicial y un plan individual:',
                ],
                lista: [
                    'Preparación del piso pélvico durante el embarazo.',
                    'Recuperación postparto, después de parto vaginal o cesárea.',
                    'Manejo de la cicatriz de cesárea: adherencias, sensibilidad y tirantez.',
                    'Diástasis de los rectos abdominales.',
                    'Incontinencia urinaria de esfuerzo y urgencia.',
                    'Retorno seguro al ejercicio después del parto.',
                ],
            },
            {
                h2: 'La cicatriz de cesárea también se rehabilita',
                parrafos: [
                    'Una cesárea es una cirugía abdominal. La cicatriz puede quedar adherida a los tejidos de abajo, con sensación de tirantez, adormecimiento o molestia al moverse. Una vez cerrada y con el visto bueno médico, se trabaja con técnicas manuales y ejercicios para devolverle movilidad, y se recupera la musculatura abdominal de forma progresiva.',
                ],
            },
            {
                h2: 'Por qué en tu casa',
                parrafos: [
                    'En el postparto salir de la casa es una logística completa: el bebé, los horarios de alimentación, el cansancio. En casa la sesión se adapta a esos tiempos, y la privacidad hace más fácil hablar de temas íntimos con tranquilidad.',
                    'Atendemos en Las Condes, Vitacura, Providencia, Ñuñoa, La Reina, Peñalolén, Lo Barnechea, Huechuraba, Santiago Centro y Chicureo.',
                ],
            },
            {
                h2: 'Cuándo consultar con tu médico antes',
                parrafos: [
                    'Estas señales requieren evaluación médica, no solo kinesiología:',
                ],
                lista: [
                    'Sangrado abundante, fiebre o dolor intenso en el postparto.',
                    'Enrojecimiento, calor o secreción en la cicatriz de la cesárea.',
                    'Sensación de bulto que sale por la vagina.',
                    'Dolor o ardor al orinar.',
                ],
                alerta: true,
            },
        ],
        faqs: [
            {
                q: '¿Cuándo puedo empezar después del parto?',
                a: 'Los ejercicios suaves de respiración y activación suelen poder empezar pronto, y el trabajo más completo después del control postparto, con el visto bueno de tu ginecólogo o matrona. Cada caso es distinto, sobre todo después de una cesárea.',
            },
            {
                q: '¿Necesito orden médica?',
                a: 'Sí. Trabajamos con la orden de tu ginecólogo, matrona o médico tratante, que además te permite pedir el reembolso en tu Isapre o seguro complementario.',
            },
            {
                q: '¿Sirve durante el embarazo?',
                a: 'Sí. Entrenar el piso pélvico durante el embarazo ayuda a prevenir la incontinencia y prepara el cuerpo para el parto y la recuperación.',
            },
            {
                q: '¿Puedo tener al bebé conmigo durante la sesión?',
                a: 'Sí. La sesión se adapta a los tiempos del bebé, y es una de las ventajas de hacerla en la casa.',
            },
        ],
        cta: {
            titulo: 'Recupera tu piso pélvico sin salir de casa',
            texto: 'Cuéntanos en qué etapa estás (embarazo o postparto), si tuviste cesárea y en qué comuna vives. Coordinamos la primera sesión.',
            boton: 'Coordinar piso pélvico',
            whatsapp: 'Hola, necesito kinesiología de piso pélvico a domicilio',
        },
        revisado: '2026-12-17',
    },

    dermatofuncional: {
        slug: 'dermatofuncional',
        url: 'https://kineum.cl/servicios/dermatofuncional',
        breadcrumb: 'Kinesiología dermatofuncional',
        kicker: 'Post cirugía plástica y linfedema',
        h1: 'Kinesiología Dermatofuncional y Drenaje Linfático a Domicilio',
        intro:
            'Te operaste una abdominoplastia, una liposucción, una mamoplastia o un lifting, y tu cirujano indicó drenaje linfático y kinesiología. En las primeras semanas cuesta moverse, la faja aprieta y lo último que quieres es trasladarte. Vamos a tu casa y seguimos al pie de la letra las indicaciones de tu cirujano. También tratamos linfedema y cicatrices.',
        secciones: [
            {
                h2: 'Qué hace la kinesiología después de una cirugía plástica',
                parrafos: [
                    'Después de una cirugía estética el cuerpo acumula líquido e inflamación en la zona tratada. El drenaje linfático manual ayuda a movilizar ese líquido, y el manejo kinésico de la cicatriz y de los tejidos busca prevenir fibrosis, irregularidades y adherencias.',
                    'El objetivo es acompañar el resultado de la cirugía: menos edema, tejidos más blandos, cicatriz de mejor calidad y vuelta progresiva a tus actividades. El número de sesiones y el momento de empezar los define tu cirujano.',
                ],
            },
            {
                h2: 'Cirugías que acompañamos',
                parrafos: [
                    'Trabajamos según el protocolo de cada cirujano:',
                ],
                lista: [
                    'Abdominoplastia, liposucción y mini lipo (lipoescultura).',
                    'Lifting facial, rinoplastia y otoplastia.',
                    'Mastopexia, aumento mamario y reducción mamaria.',
                    'Cirugías combinadas y otras indicadas por tu cirujano plástico o vascular.',
                ],
            },
            {
                h2: 'Linfedema: tratamiento y control a domicilio',
                parrafos: [
                    'El linfedema es la acumulación crónica de linfa en un brazo o una pierna, frecuente después de cirugías oncológicas con extracción de ganglios, o de origen primario. Se trata con terapia descongestiva compleja: drenaje linfático manual, vendaje o prenda de compresión, ejercicios y cuidado de la piel.',
                    'Es un tratamiento de constancia, y hacerlo en la casa facilita sostenerlo en el tiempo, sobre todo cuando el paciente está cansado por otros tratamientos.',
                ],
            },
            {
                h2: 'Cicatrices',
                parrafos: [
                    'Una cicatriz adherida, engrosada o sensible se puede trabajar con técnicas manuales, ejercicios y educación en el cuidado diario, una vez que está cerrada y con el visto bueno del médico.',
                ],
            },
            {
                h2: 'Señales para avisar a tu cirujano',
                parrafos: [
                    'El drenaje no reemplaza los controles médicos. Avisa de inmediato a tu cirujano si notas:',
                ],
                lista: [
                    'Fiebre, enrojecimiento, calor o secreción en la herida.',
                    'Dolor e hinchazón en una pantorrilla, o falta de aire repentina.',
                    'Aumento brusco del volumen de un lado.',
                ],
                alerta: true,
            },
        ],
        faqs: [
            {
                q: '¿Cuándo empiezo el drenaje linfático después de la cirugía?',
                a: 'Lo define tu cirujano. Muchos protocolos lo indican durante los primeros días o semanas del postoperatorio; nosotros seguimos su indicación.',
            },
            {
                q: '¿Necesito orden médica?',
                a: 'Sí. Trabajamos con la indicación de tu cirujano o médico tratante, y con ella puedes pedir el reembolso en tu Isapre o seguro complementario si tu plan lo cubre.',
            },
            {
                q: '¿Cuántas sesiones se necesitan?',
                a: 'Depende de la cirugía y de tu evolución. Tu cirujano suele indicar un número de sesiones, y lo ajustamos según cómo responden los tejidos.',
            },
            {
                q: '¿En qué comunas atienden?',
                a: 'Las Condes, Vitacura, Providencia, Ñuñoa, La Reina, Peñalolén, Lo Barnechea, Huechuraba, Santiago Centro y Chicureo.',
            },
        ],
        cta: {
            titulo: '¿Te operaste y tu cirujano indicó drenaje?',
            texto: 'Cuéntanos qué cirugía tuviste, la fecha y en qué comuna estás. Coordinamos las sesiones en tu casa según las indicaciones de tu cirujano.',
            boton: 'Coordinar drenaje a domicilio',
            whatsapp: 'Hola, necesito drenaje linfático / kinesiología postoperatoria de cirugía plástica a domicilio',
        },
        revisado: '2026-12-17',
    },

    nosotros: {
        slug: 'nosotros',
        url: 'https://kineum.cl/nosotros',
        breadcrumb: 'Quiénes somos',
        kicker: 'Equipo clínico',
        h1: 'Kinesiólogos Titulados a Domicilio en Santiago',
        intro:
            'Cuando dejas entrar a un profesional a tu casa para tratar a tu papá, a tu hijo o a ti mismo, la pregunta de fondo es una sola: ¿quién es esta persona y por qué debería confiar en ella? Esta página responde eso: qué le exigimos a un kinesiólogo para atender bajo nuestro nombre, cómo trabajamos y qué puedes verificar por tu cuenta.',
        secciones: [
            {
                h2: 'Qué le exigimos a un kinesiólogo para atender contigo',
                parrafos: [
                    'Atender a domicilio es distinto a atender en un box. El profesional trabaja sin colegas al lado, decide solo, y muchas veces es la única persona del sistema de salud que ve cómo vive realmente el paciente. Eso exige más criterio, no menos.',
                ],
                listaTitulo: 'Qué le pedimos a cada kinesiólogo',
                lista: [
                    'Título profesional de kinesiólogo.',
                    'Experiencia clínica previa en el área que va a atender: la rehabilitación geriátrica, la respiratoria infantil y la neurológica requieren competencias distintas.',
                    'Capacidad de comunicarse con la familia y con el médico tratante, que en domicilio es parte del trabajo, no un extra.',
                ],
            },
            {
                h2: 'Cómo trabajamos: evaluar, planificar, reevaluar',
                parrafos: [
                    'No partimos tratando. Partimos midiendo, porque sin línea de base no hay forma de saber si el tratamiento está sirviendo o solo está pasando el tiempo.',
                    'La primera visita es una evaluación funcional sin costo: se miden capacidades concretas según el caso —rango articular, fuerza, velocidad de marcha, equilibrio, saturación—, se revisa el entorno donde vive el paciente y se conversan objetivos realistas con la familia. De ahí sale un plan con número estimado de sesiones y frecuencia.',
                    'Cada cierto tiempo se repiten las mismas mediciones. Si los números no se mueven, el plan cambia. Preferimos decirte que hay que ajustar el enfoque antes que vender sesiones que no están aportando.',
                ],
            },
            {
                h2: 'Qué llevamos a tu casa',
                parrafos: [
                    'El equipamiento viaja con el kinesiólogo. No necesitas comprar, arrendar ni acondicionar nada, y esa es una diferencia real respecto de las atenciones domiciliarias que llegan solo con las manos.',
                ],
                lista: [
                    'Camilla profesional plegable, para trabajar en la posición correcta.',
                    'Electroestimulación (TENS) y ultrasonido cuando el caso lo requiere.',
                    'Bandas elásticas, pesas livianas y elementos de equilibrio.',
                    'Oxímetro de pulso para las atenciones respiratorias.',
                    'Goniómetro y elementos de medición, porque el progreso se mide, no se estima.',
                ],
            },
            {
                h2: 'La kinesiología complementa al médico, no lo reemplaza',
                parrafos: [
                    'Esto es parte de cómo trabajamos y conviene decirlo claro. Un kinesiólogo no diagnostica enfermedades ni reemplaza la indicación médica. Trabajamos sobre el diagnóstico del médico tratante y dentro de las precauciones que él define, especialmente en post operatorios.',
                    'Cuando detectamos algo que se sale de lo esperado —dolor que aumenta en vez de ceder, signos de infección, deterioro neurológico, una pantorrilla hinchada y caliente— la conducta es suspender y derivar, no seguir tratando. Preferimos perder una sesión antes que perder un paciente.',
                    'Y si en la evaluación inicial concluimos que el caso no requiere kinesiología, o que necesita primero otra especialidad, te lo decimos. La evaluación es gratuita justamente para poder ser honestos en ese momento.',
                ],
            },
            {
                h2: 'Transparencia de precios y reembolso',
                parrafos: [
                    'Los valores están publicados en la página de precios, sin "consulte por su caso" para los planes estándar. Somos un servicio particular: emitimos boleta de honorarios electrónica después de cada sesión.',
                    'Con esa boleta puedes solicitar reembolso en tu Isapre, según la cobertura de tu plan, y luego el copago restante en tu seguro complementario si tienes uno. Para el reembolso vas a necesitar orden médica vigente, así que conviene pedirla desde el principio.',
                    'Somos un servicio particular: no emitimos bonos de ningún sistema previsional. El camino es siempre boleta y reembolso.',
                ],
            },
            {
                h2: 'Datos de la empresa',
                parrafos: [
                    'Para que sepas con quién estás contratando, y puedas verificarlo:',
                ],
                lista: [
                    'Razón social: Kineum SpA.',
                    'Dirección: Av. Apoquindo 4501, Las Condes, Santiago.',
                    `Teléfono y WhatsApp: ${TEL_DISPLAY}.`,
                    'Cobertura: 9 comunas y Chicureo: Las Condes, Vitacura, Providencia, Ñuñoa, La Reina, Peñalolén, Lo Barnechea, Huechuraba, Santiago Centro y Chicureo (Colina).',
                ],
            },
            {
                h2: 'Si algo no sale bien',
                parrafos: [
                    'Puede pasar que un kinesiólogo no haga match con un paciente, que el horario deje de funcionar o que sientas que el tratamiento no avanza. Escríbenos por WhatsApp y lo resolvemos: cambiamos de profesional, reajustamos el plan o revisamos el enfoque.',
                    'Lo que preferimos es que nos lo digas y no que abandones el tratamiento en silencio, porque en rehabilitación abandonar a mitad de camino puede significar perder lo ganado.',
                ],
            },
        ],
        faqs: [
            {
                q: '¿Cómo puedo verificar a un kinesiólogo?',
                a: 'La Superintendencia de Salud mantiene el Registro Nacional de Prestadores Individuales de Salud, de consulta pública. Puedes buscar ahí por nombre o RUT del profesional. Si quieres hacerlo antes de la primera visita, pídenos por WhatsApp el nombre completo del kinesiólogo que va a ir.',
            },
            {
                q: '¿La evaluación inicial es realmente gratis?',
                a: 'Sí, y sin compromiso de contratar. Incluye la visita, la evaluación funcional y la propuesta de plan con número estimado de sesiones. Si decides no seguir, no pagas nada.',
            },
            {
                q: '¿Cómo funciona el pago y el reembolso?',
                a: 'KINEUM es un servicio particular: pagas la sesión o el plan y emitimos boleta de honorarios electrónica después de cada sesión. Con esa boleta y tu orden médica solicitas el reembolso en tu Isapre, y el copago restante en tu seguro complementario si tienes uno. No emitimos bonos de ningún sistema previsional.',
            },
            {
                q: '¿Siempre va el mismo kinesiólogo?',
                a: 'Es lo que buscamos, porque la continuidad mejora el resultado y la relación con el paciente. Si por alguna razón hay que cambiar, te avisamos antes y traspasamos la ficha completa para que el tratamiento no se reinicie.',
            },
            {
                q: '¿Qué pasa si mi caso necesita otra especialidad?',
                a: 'Te lo decimos en la evaluación y te orientamos sobre a quién consultar. No tomamos casos que no correspondan a kinesiología solo para vender sesiones.',
            },
        ],
        cta: {
            titulo: 'Conversemos tu caso',
            texto: 'Cuéntanos qué necesitas por WhatsApp. Si corresponde kinesiología, agendamos la evaluación gratuita; si no, te orientamos igual.',
            boton: 'Escribir por WhatsApp',
            whatsapp: 'Hola, quiero consultar por kinesiología a domicilio',
        },
        revisado: REVISADO,
        // Confirmado por Ricardo el 24-nov-2026: nombre, profesión y cargo. Nada más.
        responsable: {
            nombre: 'Francisca Gottschalk',
            cargo: 'Kinesióloga y directora de KINEUM',
            foto: '/equipo/francisca-gottschalk-kinesiologa-kineum.jpg',
        },
    },
}

export function getServicio(slug: string) {
    return serviciosContenido[slug]
}
