/* Bloques 03–09 del ingreso. Las respuestas sensibles quedan en la solicitud.
   Ninguna respuesta asigna ruta clínica por sí sola. */
(function () {
    const SI_NO = [['S', 'Sí'], ['N', 'No']];
    const SI_NO_SE = [['S', 'Sí'], ['N', 'No'], ['NO_SE', 'No sé']];
    const WHO5 = [
        ['5', 'Todo el tiempo'],
        ['4', 'La mayor parte del tiempo'],
        ['3', 'Más de la mitad del tiempo'],
        ['2', 'Menos de la mitad del tiempo'],
        ['1', 'De vez en cuando'],
        ['0', 'En ningún momento']
    ];
    const SUSTANCIAS = [
        ['ALCOHOL', 'Alcohol'],
        ['TABACO', 'Tabaco o nicotina'],
        ['CANNABIS', 'Cannabis'],
        ['COCAINA', 'Cocaína'],
        ['ANFETAMINAS', 'Anfetaminas o metanfetaminas'],
        ['MDMA', 'MDMA (éxtasis)'],
        ['LSD', 'LSD'],
        ['HONGOS', 'Hongos psilocibios o psilocibina'],
        ['KETAMINA', 'Ketamina'],
        ['YAGE', 'Yagé o ayahuasca'],
        ['DMT', 'DMT'],
        ['BUFO', '5-MeO-DMT (bufo)'],
        ['MESCALINA', 'Mescalina, peyote o San Pedro'],
        ['CB', '2C-B'],
        ['TUSI', 'Tusi'],
        ['OPIOIDES', 'Opioides de uso no médico'],
        ['BENZO', 'Benzodiacepinas de uso no médico'],
        ['INHALANTES', 'Inhalantes o poppers'],
        ['OTRA', 'Otras sustancias']
    ];

    function q(bloque, codigo, titulo, tipo, extra) {
        return Object.assign({ bloque: bloque, codigo: codigo, titulo: titulo, tipo: tipo }, extra || {});
    }

    const UNIFICADO = [
        q('03', '18', '18. ¿Cuáles son tus principales motivaciones para acercarte a ConscienciaVIBA?', 'check', {
            requerido: true, max: 3, otro: 'OTRA',
            ayuda: 'Selecciona hasta tres opciones.',
            opciones: [
                ['AUTOCONOCIMIENTO', 'Autoconocimiento y crecimiento personal'],
                ['BIENESTAR', 'Bienestar emocional'],
                ['CALIDAD', 'Mejorar mi calidad de vida'],
                ['ESTADOS', 'Explorar estados ampliados de consciencia'],
                ['ESPIRITUAL', 'Búsqueda espiritual o existencial'],
                ['PATRONES', 'Comprender o transformar patrones de pensamiento y comportamiento'],
                ['RELACIONES', 'Mejorar mis relaciones interpersonales'],
                ['EXPERIENCIAS', 'Trabajar experiencias difíciles de mi vida'],
                ['DUELO', 'Afrontar pérdidas o procesos de duelo'],
                ['MUERTE', 'Explorar mi relación con la muerte'],
                ['ENFERMEDAD', 'Afrontar una enfermedad física'],
                ['ANSIEDAD', 'Mejorar síntomas de ansiedad'],
                ['DEPRESION', 'Mejorar síntomas de depresión'],
                ['CONSUMO', 'Afrontar dificultades relacionadas con el consumo de sustancias psicoactivas'],
                ['CURIOSIDAD', 'Curiosidad o interés por vivir la experiencia'],
                ['OTRA', 'Otra']
            ]
        }),
        q('03', '19', '19. ¿Cómo te describirías a ti mismo/a y en qué momento de tu vida consideras que te encuentras?', 'textarea', { requerido: true }),
        q('03', '20', '20. ¿Qué aspectos de tu vida te gustaría comprender, trabajar o transformar a través de este acompañamiento?', 'textarea', { requerido: true }),
        q('03', '21', '21. ¿Qué esperas de ConscienciaVIBA y del acompañamiento que deseas realizar?', 'textarea', { requerido: true }),
        q('03', '22', '22. ¿Qué recursos personales, fortalezas o prácticas reconoces en ti que contribuyen a tu bienestar?', 'textarea', {
            requerido: true,
            ayuda: 'Puedes mencionar actividades, hábitos, vínculos, creencias, prácticas espirituales o herramientas.'
        }),

        q('04', '23', '23. ¿Tienes actualmente alguna enfermedad o condición de salud física diagnosticada?', 'radio', { requerido: true, opciones: SI_NO_SE }),
        q('04', '23.1', '23.1. ¿Cuáles de las siguientes condiciones de salud tienes actualmente?', 'check', {
            mostrarSi: { codigo: '23', valor: 'S' }, otro: null,
            opciones: [
                ['HTA', 'Hipertensión arterial'],
                ['CORAZON', 'Enfermedades del corazón o alteraciones del ritmo cardíaco'],
                ['CEREBRO', 'Enfermedades cerebrovasculares'],
                ['EPILEPSIA', 'Epilepsia o trastornos convulsivos'],
                ['NEURO', 'Otras enfermedades neurológicas'],
                ['DIABETES', 'Diabetes mellitus'],
                ['TIROIDES', 'Enfermedades de la tiroides'],
                ['ENDOCRINO', 'Otras enfermedades endocrinas o metabólicas'],
                ['RESPIRA', 'Enfermedades respiratorias'],
                ['HEPATICA', 'Enfermedades hepáticas'],
                ['RENAL', 'Enfermedades renales'],
                ['GASTRO', 'Enfermedades gastrointestinales'],
                ['AUTOINMUNE', 'Enfermedades autoinmunes'],
                ['CANCER', 'Cáncer'],
                ['DOLOR', 'Dolor crónico'],
                ['OTRAS', 'Otras enfermedades']
            ]
        }),
        q('04', '23.2', '23.2. Especifica tus diagnósticos y cuéntanos cómo se encuentran actualmente.', 'textarea', {
            mostrarSi: { codigo: '23', valor: 'S' },
            ayuda: 'Puedes dejarlo en blanco. La información sensible es facultativa y, si falta, el equipo la revisa.'
        }),
        q('04', '24', '24. ¿Has tenido anteriormente alguna enfermedad física que actualmente se encuentre resuelta o por la cual ya no recibas tratamiento?', 'radio', { requerido: true, opciones: SI_NO_SE }),
        q('04', '24.1', '24.1. ¿Qué enfermedades has tenido y hace cuánto tiempo?', 'textarea', { mostrarSi: { codigo: '24', valor: 'S' } }),
        q('04', '25', '25. ¿Tienes actualmente algún diagnóstico relacionado con tu salud mental?', 'radio', { requerido: true, opciones: SI_NO_SE }),
        q('04', '25.1', '25.1. ¿Cuál o cuáles de los siguientes diagnósticos tienes actualmente?', 'check', {
            mostrarSi: { codigo: '25', valor: 'S' },
            opciones: [
                ['DEPRESIVO', 'Trastorno depresivo'],
                ['ANSIEDAD', 'Trastorno de ansiedad'],
                ['PANICO', 'Trastorno de pánico'],
                ['BIPOLAR', 'Trastorno afectivo bipolar'],
                ['PSICOSIS', 'Esquizofrenia u otros trastornos psicóticos'],
                ['TEPT', 'Trastorno de estrés postraumático'],
                ['TOC', 'Trastorno obsesivo compulsivo'],
                ['TDAH', 'Trastorno por déficit de atención e hiperactividad (TDAH)'],
                ['TEA', 'Trastorno del espectro autista'],
                ['ALIMENTARIA', 'Trastornos de la conducta alimentaria'],
                ['PERSONALIDAD', 'Trastornos de la personalidad'],
                ['SUENO', 'Trastornos del sueño'],
                ['SUSTANCIAS', 'Trastornos relacionados con el consumo de sustancias psicoactivas'],
                ['OTRO', 'Otro diagnóstico']
            ]
        }),
        q('04', '25.2', '25.2. Cuéntanos un poco sobre estos diagnósticos, desde cuándo los tienes y cómo te encuentras actualmente.', 'textarea', { mostrarSi: { codigo: '25', valor: 'S' } }),
        q('04', '26', '26. ¿Has tenido anteriormente algún diagnóstico relacionado con tu salud mental que actualmente consideres superado o en remisión?', 'radio', { requerido: true, opciones: SI_NO_SE }),
        q('04', '26.1', '26.1. ¿Cuál fue el diagnóstico, hace cuánto tiempo y qué tratamiento recibiste?', 'textarea', { mostrarSi: { codigo: '26', valor: 'S' } }),
        q('04', '27', '27. ¿Has presentado alguna de las siguientes situaciones a lo largo de tu vida?', 'check', {
            requerido: true, exclusivo: ['NINGUNA'],
            opciones: [
                ['HOSP_FISICA', 'Hospitalización por una enfermedad física grave'],
                ['HOSP_MENTAL', 'Hospitalización por motivos de salud mental'],
                ['CIRUGIA', 'Cirugías mayores'],
                ['TEC', 'Traumatismo craneoencefálico'],
                ['DESMAYO', 'Pérdida de la consciencia o desmayos recurrentes'],
                ['CONVULSION', 'Convulsiones'],
                ['MANIA', 'Episodios de manía o hipomanía'],
                ['PSICOSIS', 'Episodios psicóticos'],
                ['SUICIDIO', 'Intentos de suicidio'],
                ['AUTOLESION', 'Conductas de autolesión'],
                ['OTRA', 'Otra situación relevante'],
                ['NINGUNA', 'Ninguna de las anteriores']
            ],
            otro: 'OTRA'
        }),
        q('04', '27.1', '27.1. Cuéntanos brevemente qué ocurrió y hace cuánto tiempo.', 'textarea', {
            mostrarSi: function (leer) {
                const vals = leer('27');
                return Array.isArray(vals) && vals.length && vals.indexOf('NINGUNA') === -1;
            }
        }),
        q('04', '28', '28. ¿Alguno de tus familiares de primer grado (padres, hermanos o hijos) ha presentado alguna de las siguientes condiciones?', 'check', {
            requerido: true, exclusivo: ['NINGUNA', 'NO_CONOZCO'],
            opciones: [
                ['BIPOLAR', 'Trastorno afectivo bipolar'],
                ['PSICOSIS', 'Esquizofrenia u otros trastornos psicóticos'],
                ['MUERTE_CARDIACA', 'Muerte súbita de origen cardíaco antes de los 50 años'],
                ['NINGUNA', 'Ninguna de las anteriores'],
                ['NO_CONOZCO', 'No conozco estos antecedentes']
            ]
        }),
        q('04', '29', '29. ¿Tienes alguna alergia conocida?', 'radio', { requerido: true, opciones: SI_NO_SE }),
        q('04', '29.1', '29.1. ¿A qué medicamentos, alimentos u otras sustancias eres alérgico/a y qué tipo de reacción has presentado?', 'textarea', { mostrarSi: { codigo: '29', valor: 'S' } }),
        q('04', '30', '30. ¿Actualmente estás en embarazo, existe la posibilidad de que estés en embarazo o te encuentras en periodo de lactancia?', 'radio', {
            requerido: true,
            ayuda: 'Esta pregunta no se restringe por género.',
            opciones: [
                ['EMBARAZO', 'Estoy en embarazo'],
                ['POSIBLE', 'Existe la posibilidad de embarazo'],
                ['LACTANCIA', 'Estoy en periodo de lactancia'],
                ['NINGUNA', 'Ninguna de las anteriores'],
                ['NO_APLICA', 'No aplica']
            ]
        }),
        q('04', '31', '31. ¿Actualmente cuentas con acompañamiento o seguimiento por parte de algún profesional de la salud?', 'radio', { requerido: true, opciones: SI_NO }),
        q('04', '31.1', '31.1. ¿Qué profesionales te acompañan actualmente?', 'check', {
            mostrarSi: { codigo: '31', valor: 'S' },
            opciones: [
                ['GENERAL', 'Medicina general'],
                ['PSIQUIATRIA', 'Psiquiatría'],
                ['PSICOLOGIA', 'Psicología'],
                ['NEUROLOGIA', 'Neurología'],
                ['INTERNA', 'Medicina interna'],
                ['OTRA_MEDICA', 'Otra especialidad médica'],
                ['OTRO', 'Otro profesional de salud']
            ]
        }),
        q('04', '31.2', '31.2. ¿Por qué motivo recibes este acompañamiento?', 'textarea', { mostrarSi: { codigo: '31', valor: 'S' } }),

        q('05', '32', '32. ¿Actualmente utilizas algún medicamento, suplemento o producto natural?', 'radio', { requerido: true, opciones: SI_NO }),
        q('05', '32.1', '32.1. ¿Qué tipo de medicamentos o productos utilizas actualmente?', 'check', {
            mostrarSi: { codigo: '32', valor: 'S' },
            opciones: [
                ['MENTAL', 'Medicamentos para la salud mental'],
                ['DORMIR', 'Medicamentos para dormir'],
                ['CARDIO', 'Medicamentos para enfermedades cardiovasculares o hipertensión arterial'],
                ['NEURO', 'Medicamentos para enfermedades neurológicas'],
                ['ENDOCRINO', 'Medicamentos para enfermedades endocrinas o metabólicas'],
                ['DOLOR', 'Medicamentos para el dolor'],
                ['OTRAS', 'Medicamentos para otras condiciones de salud'],
                ['HORMONAL', 'Anticonceptivos o tratamientos hormonales'],
                ['VITAMINAS', 'Vitaminas y suplementos nutricionales'],
                ['NATURAL', 'Productos naturales, plantas medicinales o fitoterapéuticos'],
                ['OTROS', 'Otros']
            ]
        }),
        q('05', '32.2', '32.2. Especifica los medicamentos, suplementos o productos naturales que utilizas actualmente.', 'textarea', {
            mostrarSi: { codigo: '32', valor: 'S' },
            ayuda: 'Si no recuerdas el nombre o la dosis, puedes indicarlo. No suspendas ni modifiques tus medicamentos por iniciativa propia.'
        }),
        q('05', '33', '33. ¿Has suspendido o modificado algún tratamiento farmacológico durante los últimos 30 días?', 'radio', { requerido: true, opciones: SI_NO }),
        q('05', '33.1', '33.1. ¿Qué cambios has realizado en tu tratamiento?', 'check', {
            mostrarSi: { codigo: '33', valor: 'S' },
            opciones: [
                ['SUSPENSION', 'Suspensión de un medicamento'],
                ['BAJA', 'Disminución de la dosis'],
                ['ALZA', 'Aumento de la dosis'],
                ['CAMBIO', 'Cambio de medicamento'],
                ['INICIO', 'Inicio de un nuevo medicamento'],
                ['OTRO', 'Otro cambio']
            ]
        }),
        q('05', '33.2', '33.2. Especifica qué medicamentos has modificado, cuándo realizaste estos cambios y por qué motivo.', 'textarea', { mostrarSi: { codigo: '33', valor: 'S' } }),
        q('05', '33.3', '33.3. ¿Estos cambios fueron realizados bajo orientación de un profesional de la salud?', 'radio', {
            mostrarSi: { codigo: '33', valor: 'S' },
            opciones: [['S', 'Sí'], ['N', 'No'], ['ALGUNOS', 'Algunos cambios sí y otros no']]
        }),
        q('05', '34', '34. ¿Has recibido anteriormente algún tratamiento farmacológico para condiciones relacionadas con tu salud mental, diferente de los medicamentos que utilizas actualmente?', 'radio', { requerido: true, opciones: SI_NO }),
        q('05', '34.1', '34.1. ¿Qué medicamentos has utilizado anteriormente?', 'textarea', { mostrarSi: { codigo: '34', valor: 'S' } }),
        q('05', '35', '35. ¿Has presentado alguna reacción adversa importante relacionada con el uso de medicamentos, suplementos o productos naturales?', 'radio', { requerido: true, opciones: SI_NO_SE }),
        q('05', '35.1', '35.1. ¿Con qué medicamento o producto presentaste esta reacción y en qué consistió?', 'textarea', { mostrarSi: { codigo: '35', valor: 'S' } }),

        q('06', '36', '36. ¿Has consumido alguna sustancia psicoactiva a lo largo de tu vida?', 'radio', {
            requerido: true, opciones: SI_NO,
            ayuda: 'Incluye sustancias legales e ilegales. Si respondes No, el resto de este bloque se omite.'
        }),
        q('06', '36.1', '36.1. ¿Cuáles de las siguientes sustancias has consumido alguna vez?', 'check', { mostrarSi: { codigo: '36', valor: 'S' }, otro: 'OTRA', opciones: SUSTANCIAS }),
        q('06', '37', '37. ¿Has consumido alguna sustancia psicoactiva durante los últimos 30 días?', 'radio', { mostrarSi: { codigo: '36', valor: 'S' }, requerido: true, opciones: SI_NO }),
        q('06', '37.1', '37.1. ¿Cuáles de las siguientes sustancias has consumido durante los últimos 30 días?', 'check', { mostrarSi: { codigo: '37', valor: 'S' }, otro: 'OTRA', opciones: SUSTANCIAS }),
        q('06', '38', '38. ¿Has tenido anteriormente experiencias con psicodélicos, medicinas ancestrales u otras sustancias utilizadas para la expansión de la consciencia?', 'radio', { mostrarSi: { codigo: '36', valor: 'S' }, requerido: true, opciones: SI_NO }),
        q('06', '38.1', '38.1. ¿En qué contextos has tenido estas experiencias?', 'check', {
            mostrarSi: { codigo: '38', valor: 'S' }, otro: 'OTRO',
            opciones: [
                ['TERAPEUTICO', 'Terapéutico o clínico'],
                ['CEREMONIAL', 'Ceremonial o ancestral'],
                ['ESPIRITUAL', 'Espiritual o religioso'],
                ['CRECIMIENTO', 'Autoconocimiento y crecimiento personal'],
                ['RECREATIVO', 'Recreativo o social'],
                ['SIN_ACOMP', 'Exploración personal sin acompañamiento'],
                ['INVESTIGACION', 'Investigación científica'],
                ['OTRO', 'Otro contexto']
            ]
        }),
        q('06', '38.2', '38.2. ¿Cómo describirías tus experiencias previas?', 'check', {
            mostrarSi: { codigo: '38', valor: 'S' },
            opciones: [
                ['AGRADABLES', 'Agradables'],
                ['SIGNIFICATIVAS', 'Significativas o transformadoras'],
                ['DIFICILES', 'Difíciles o desafiantes'],
                ['DESAGRADABLES', 'Desagradables'],
                ['ANGUSTIANTES', 'Angustiantes'],
                ['NEUTRAS', 'Neutras'],
                ['VARIAS', 'He tenido experiencias de diferentes tipos']
            ]
        }),
        q('06', '38.3', '38.3. Cuéntanos un poco sobre estas experiencias y qué aprendizajes o cambios reconoces a partir de ellas.', 'textarea', { mostrarSi: { codigo: '38', valor: 'S' } }),
        q('06', '39', '39. ¿Has presentado alguna experiencia adversa o complicación relacionada con el consumo de sustancias psicoactivas?', 'radio', { mostrarSi: { codigo: '36', valor: 'S' }, requerido: true, opciones: SI_NO_SE }),
        q('06', '39.1', '39.1. Cuéntanos con qué sustancia ocurrió, hace cuánto tiempo, qué sucedió y cómo se resolvió esta situación.', 'textarea', { mostrarSi: { codigo: '39', valor: 'S' } }),
        q('06', '40', '40. ¿Consideras que el consumo de alguna sustancia psicoactiva ha generado dificultades en algún aspecto de tu vida?', 'radio', {
            mostrarSi: { codigo: '36', valor: 'S' }, requerido: true,
            opciones: [
                ['ACTUAL', 'Sí, actualmente'],
                ['PASADO', 'Sí, en el pasado'],
                ['AMBOS', 'Sí, en el pasado y actualmente'],
                ['N', 'No'],
                ['NO_SEGURO', 'No estoy seguro/a']
            ]
        }),
        q('06', '40.1', '40.1. ¿Con qué sustancias has experimentado estas dificultades?', 'check', {
            mostrarSi: function (leer) { return ['ACTUAL', 'PASADO', 'AMBOS'].indexOf(leer('40')) !== -1; },
            otro: 'OTRA', opciones: SUSTANCIAS
        }),
        q('06', '40.2', '40.2. ¿Qué tipo de dificultades has experimentado?', 'check', {
            mostrarSi: function (leer) { return ['ACTUAL', 'PASADO', 'AMBOS'].indexOf(leer('40')) !== -1; },
            otro: 'OTRA',
            opciones: [
                ['CONTROL', 'Dificultad para controlar o disminuir el consumo'],
                ['DESEO', 'Deseo intenso o necesidad de consumir'],
                ['AUMENTO', 'Aumento progresivo de la cantidad o frecuencia'],
                ['MALESTAR', 'Malestar físico o emocional al dejar de consumir'],
                ['SALUD_FISICA', 'Afectación de mi salud física'],
                ['SALUD_MENTAL', 'Afectación de mi salud mental'],
                ['FAMILIA', 'Dificultades familiares o de pareja'],
                ['LABORAL', 'Dificultades laborales o académicas'],
                ['ECONOMIA', 'Dificultades económicas'],
                ['OTRA', 'Otras dificultades']
            ]
        }),

        q('07', '41', '41. ¿Cómo describirías tu estado de salud física actual?', 'radio', {
            requerido: true,
            opciones: [['MUY_BUENO', 'Muy bueno'], ['BUENO', 'Bueno'], ['REGULAR', 'Regular'], ['MALO', 'Malo'], ['MUY_MALO', 'Muy malo']]
        }),
        q('07', '41.1', '41.1. ¿Hay algún síntoma o malestar físico que estés experimentando actualmente y que consideres importante compartir?', 'textarea', {}),
        q('07', '42', '42. ¿Cómo describirías tu estado emocional actual?', 'radio', {
            requerido: true,
            opciones: [['MUY_BUENO', 'Muy bueno'], ['BUENO', 'Bueno'], ['REGULAR', 'Regular'], ['MALO', 'Malo'], ['MUY_MALO', 'Muy malo']]
        }),
        q('07', '42.1', '42.1. Cuéntanos cómo te has sentido emocionalmente durante las últimas dos semanas.', 'textarea', { requerido: true }),
        q('07', '43', '43. Índice de bienestar WHO-5', 'who5', {
            requerido: true,
            ayuda: 'Redacción preliminar. La versión oficial española queda pendiente antes de producción. El puntaje no determina elegibilidad.',
            items: [
                'Me he sentido alegre y de buen humor.',
                'Me he sentido tranquilo/a y relajado/a.',
                'Me he sentido activo/a y enérgico/a.',
                'Me he despertado sintiéndome fresco/a y descansado/a.',
                'Mi vida cotidiana ha estado llena de cosas que me interesan.'
            ]
        }),

        q('08', '44', '44. ¿Cómo describirías tu relación con la muerte, tanto con la posibilidad de tu propia muerte como con la de las personas que amas?', 'textarea', { requerido: true }),
        q('08', '45', '45. ¿Qué emociones o sensaciones surgen en ti cuando piensas en la muerte?', 'check', {
            requerido: true, otro: 'OTRA',
            opciones: [
                ['MIEDO', 'Miedo'], ['ANSIEDAD', 'Ansiedad o angustia'], ['TRISTEZA', 'Tristeza'],
                ['INCERTIDUMBRE', 'Incertidumbre'], ['CURIOSIDAD', 'Curiosidad'], ['SERENIDAD', 'Serenidad'],
                ['ACEPTACION', 'Aceptación'], ['ESPERANZA', 'Esperanza'], ['INDIFERENCIA', 'Indiferencia'],
                ['EVITO', 'Evito pensar en ella'], ['OTRA', 'Otras']
            ]
        }),
        q('08', '46', '46. ¿Has experimentado alguna pérdida significativa a lo largo de tu vida?', 'radio', { requerido: true, opciones: SI_NO }),
        q('08', '47', '47. ¿Qué tipo de pérdidas has experimentado?', 'check', {
            mostrarSi: { codigo: '46', valor: 'S' }, otro: 'OTRA',
            opciones: [
                ['SER_QUERIDO', 'Muerte de un ser querido'],
                ['GESTACIONAL', 'Pérdida gestacional o perinatal'],
                ['ANIMAL', 'Muerte de un animal de compañía'],
                ['RUPTURA', 'Separación o ruptura afectiva'],
                ['SALUD', 'Pérdida de la salud o de la autonomía'],
                ['LABORAL', 'Pérdida laboral o económica'],
                ['PROYECTO', 'Pérdida de un proyecto de vida'],
                ['MIGRACION', 'Migración o desarraigo'],
                ['OTRA', 'Otra pérdida']
            ]
        }),
        q('08', '48', '48. ¿Consideras que alguna de estas pérdidas continúa teniendo un impacto significativo en tu vida actual?', 'radio', {
            mostrarSi: { codigo: '46', valor: 'S' },
            opciones: [['S', 'Sí'], ['N', 'No'], ['NO_SEGURO', 'No estoy seguro/a']]
        }),
        q('08', '49', '49. Si lo deseas, cuéntanos cómo has vivido estas pérdidas y qué significado tienen actualmente para ti.', 'textarea', { mostrarSi: { codigo: '46', valor: 'S' } }),

        q('09', '50', '50. ¿Cuentas actualmente con personas a quienes puedas acudir cuando necesitas apoyo emocional o atraviesas alguna dificultad?', 'radio', {
            requerido: true,
            opciones: [
                ['S', 'Sí'],
                ['LIMITADA', 'Sí, aunque mi red de apoyo es limitada'],
                ['N', 'No'],
                ['NO_SEGURO', 'No estoy seguro/a']
            ]
        }),
        q('09', '51', '51. ¿Quiénes forman parte de tu red de apoyo actual?', 'check', {
            requerido: true, exclusivo: ['NO_RED'], otro: 'OTRA',
            opciones: [
                ['PAREJA', 'Pareja'], ['FAMILIA', 'Familiares'], ['AMIGOS', 'Amigos'],
                ['TRABAJO', 'Compañeros de trabajo o estudio'], ['SALUD', 'Profesionales de la salud'],
                ['GRUPOS', 'Grupos de apoyo'], ['COMUNIDAD', 'Comunidad espiritual o religiosa'],
                ['OTRA', 'Otras personas o comunidades'], ['NO_RED', 'No cuento actualmente con una red de apoyo']
            ]
        }),
        q('09', '52.1', '52.1. Nombres y apellidos del contacto de emergencia.', 'text', { contacto: true }),
        q('09', '52.2', '52.2. ¿Qué relación tienes con esta persona?', 'select', {
            contacto: true, otro: 'OTRO',
            opciones: [
                ['PAREJA', 'Pareja'], ['PADRE', 'Padre o madre'], ['HERMANO', 'Hermano/a'],
                ['HIJO', 'Hijo/a'], ['FAMILIAR', 'Otro familiar'], ['AMIGO', 'Amigo/a'], ['OTRO', 'Otro']
            ]
        }),
        q('09', '52.3', '52.3. Número de celular o teléfono de contacto.', 'text', { contacto: true }),
        q('09', '52.4', '52.4. Confirmo que esta persona conoce y acepta que proporcione sus datos como contacto de emergencia.', 'radio', {
            contacto: true, opciones: SI_NO
        })
    ];

    const FENESER = [
        q('03', '14', '14. Nombres y apellidos de la persona que se encuentra en proceso de final de vida.', 'text', { tercero: true }),
        q('03', '15', '15. Edad.', 'text', { tercero: true }),
        q('03', '16', '16. Sexo asignado al nacer.', 'radio', {
            opciones: [['FEM', 'Femenino'], ['MASC', 'Masculino'], ['INTERSEX', 'Intersexual'], ['NO_SE', 'No conozco esta información']]
        }),
        q('03', '17', '17. ¿Dónde reside actualmente la persona?', 'compuesto', {
            tercero: true,
            campos: [['pais', 'País'], ['departamento', 'Departamento, estado o provincia'], ['municipio', 'Ciudad o municipio']]
        }),
        q('03', '18', '18. ¿Cuál es la enfermedad o condición de salud por la que se encuentra atravesando un proceso de final de vida?', 'textarea', {
            tercero: true,
            ayuda: 'Facultativa. No se pide un tiempo estimado de supervivencia.'
        }),
        q('03', '19', '19. ¿El equipo médico ha informado sobre su pronóstico de vida?', 'radio', {
            tercero: true, opciones: [['S', 'Sí'], ['N', 'No'], ['NO_SE', 'No conozco esta información']]
        }),
        q('03', '20', '20. ¿Dónde se encuentra actualmente la persona?', 'radio', {
            tercero: true, otro: 'OTRO',
            opciones: [
                ['DOMICILIO', 'En su domicilio'],
                ['HOSPITAL', 'En una institución hospitalaria'],
                ['PALIATIVOS', 'En una institución de cuidados paliativos'],
                ['RESIDENCIA', 'En una residencia para personas mayores'],
                ['FAMILIAR', 'En el domicilio de un familiar o cuidador'],
                ['OTRO', 'Otro lugar']
            ]
        }),
        q('03', '21', '21. ¿Cómo describirías su nivel de autonomía actual?', 'radio', {
            tercero: true,
            opciones: [
                ['INDEPENDIENTE', 'Es independiente para realizar sus actividades cotidianas'],
                ['ALGUNAS', 'Requiere ayuda para algunas actividades cotidianas'],
                ['MAYORIA', 'Requiere ayuda para la mayoría de sus actividades cotidianas'],
                ['DEPENDIENTE', 'Es completamente dependiente de otras personas'],
                ['NO_SE', 'No conozco esta información']
            ]
        }),
        q('03', '22', '22. ¿Cómo describirías su capacidad actual para comunicarse y expresar sus necesidades y deseos?', 'radio', {
            tercero: true,
            opciones: [
                ['SIN_DIFICULTAD', 'Puede comunicarse y expresar sus deseos sin dificultad'],
                ['ALGUNA', 'Puede comunicarse, aunque presenta algunas dificultades'],
                ['LIMITADA', 'Su capacidad de comunicación es muy limitada'],
                ['NO_PUEDE', 'Actualmente no puede comunicarse'],
                ['NO_SE', 'No conozco esta información']
            ]
        }),
        q('03', '23', '23. ¿Actualmente recibe acompañamiento por parte de un equipo de cuidados paliativos?', 'radio', {
            tercero: true, opciones: [['S', 'Sí'], ['N', 'No'], ['NO_SE', 'No conozco esta información']]
        }),
        q('03', '24', '24. ¿Cómo describirías su estado físico y emocional actual?', 'textarea', { tercero: true }),

        q('04', '25', '25. ¿Con quién cuenta actualmente la persona que se encuentra en proceso de final de vida?', 'check', {
            tercero: true, exclusivo: ['NO_RED', 'NO_SE'], otro: 'OTRA',
            opciones: [
                ['PAREJA', 'Pareja'], ['HIJOS', 'Hijos/as'], ['PADRES', 'Padres'], ['HERMANOS', 'Hermanos/as'],
                ['FAMILIA', 'Otros familiares'], ['AMIGOS', 'Amigos'], ['CUIDADOR', 'Cuidadores remunerados'],
                ['SALUD', 'Profesionales de la salud'], ['COMUNIDAD', 'Comunidad espiritual o religiosa'],
                ['OTRA', 'Otras personas o comunidades'], ['NO_RED', 'No cuenta con una red de apoyo'],
                ['NO_SE', 'No conozco esta información']
            ]
        }),
        q('04', '26', '26. ¿Quién asume principalmente su cuidado en este momento?', 'radio', {
            tercero: true, otro: 'OTRA',
            opciones: [
                ['PROPIA', 'La propia persona, de manera independiente'],
                ['PAREJA', 'Su pareja'], ['HIJOS', 'Uno o varios de sus hijos'], ['FAMILIAR', 'Otro familiar'],
                ['AMIGO', 'Un amigo o ser querido'], ['CUIDADOR', 'Un cuidador remunerado'],
                ['INSTITUCION', 'Un equipo institucional de cuidado'], ['VARIAS', 'El cuidado se distribuye entre varias personas'],
                ['OTRA', 'Otra persona'], ['NO_SE', 'No conozco esta información']
            ]
        }),
        q('04', '27', '27. ¿Cómo describirías la dinámica familiar frente al proceso de final de vida?', 'textarea', { tercero: true }),
        q('04', '28', '28. ¿La persona que afronta el final de su vida ha expresado sus deseos o preferencias sobre cómo quisiera vivir este proceso?', 'radio', {
            tercero: true,
            opciones: [['S', 'Sí'], ['N', 'No'], ['PARCIAL', 'Parcialmente'], ['NO_SE', 'No conozco esta información']]
        }),
        q('04', '28.1', '28.1. ¿Qué deseos o preferencias ha expresado?', 'textarea', {
            tercero: true,
            mostrarSi: function (leer) { return leer('28') === 'S' || leer('28') === 'PARCIAL'; }
        }),
        q('04', '29', '29. ¿La persona ha formalizado sus deseos relacionados con el final de su vida mediante un documento de voluntad anticipada?', 'radio', {
            tercero: true,
            opciones: [['S', 'Sí'], ['N', 'No'], ['PROCESO', 'Está en proceso de elaboración'], ['NO_SE', 'No conozco esta información']]
        }),
        q('04', '30', '30. ¿La persona que afronta el final de su vida ha expresado interés en recibir acompañamiento por parte de FeneSer?', 'radio', {
            tercero: true, soloTercero: true,
            opciones: [
                ['S', 'Sí'], ['N', 'No'], ['NO_HABLAMOS', 'Aún no hemos conversado sobre esta posibilidad'],
                ['NO_PUEDE', 'No ha podido expresar su voluntad'], ['NO_SE', 'No conozco esta información']
            ]
        }),

        q('05', '31', '31. ¿Cuáles son las principales necesidades que motivan tu acercamiento a FeneSer?', 'check', {
            otro: 'OTRA',
            opciones: [
                ['COMPRENDER', 'Comprender y afrontar el proceso de final de vida'],
                ['HERRAMIENTAS', 'Encontrar herramientas para acompañar a un ser querido en su proceso de morir'],
                ['MIEDO', 'Afrontar el miedo, la ansiedad o la angustia frente a la muerte'],
                ['EMOCIONAL', 'Recibir apoyo emocional'],
                ['ESPIRITUAL', 'Recibir acompañamiento espiritual o existencial'],
                ['COMUNICACION', 'Facilitar la comunicación familiar sobre la muerte y el morir'],
                ['PENDIENTES', 'Abordar asuntos pendientes, despedidas o reconciliaciones'],
                ['DECISIONES', 'Recibir orientación sobre la toma de decisiones al final de la vida'],
                ['DESEOS', 'Comprender y respetar los deseos de la persona que está muriendo'],
                ['DESGASTE', 'Afrontar el desgaste emocional asociado al cuidado'],
                ['PERDIDA', 'Prepararme para la pérdida de un ser querido'],
                ['SENTIDO', 'Encontrar sentido y significado en esta etapa de la vida'],
                ['BUENA_MUERTE', 'Recibir orientación sobre cómo favorecer una buena muerte'],
                ['OTRA', 'Otras necesidades']
            ]
        }),
        q('05', '32', '32. ¿Qué es lo que más te preocupa del proceso de final de vida que estás viviendo o acompañando actualmente?', 'textarea', {}),
        q('05', '33', '33. ¿Qué consideras que necesita en este momento la persona que está afrontando el final de su vida?', 'textarea', { tercero: true, soloTercero: true }),
        q('05', '34', '34. ¿Qué necesitas tú en este momento para afrontar o acompañar este proceso?', 'textarea', {}),
        q('05', '35', '35. ¿Qué esperas de FeneSer y de nuestro acompañamiento?', 'textarea', {}),

        q('06', '36', '36. ¿Cómo describirías tu relación con la muerte y de qué manera ha cambiado a partir de la situación que estás viviendo actualmente?', 'textarea', {}),
        q('06', '37', '37. ¿Qué emociones o sensaciones surgen en ti frente al proceso de morir que estás viviendo o acompañando?', 'check', {
            otro: 'OTRA',
            opciones: [
                ['MIEDO', 'Miedo'], ['ANSIEDAD', 'Ansiedad o angustia'], ['TRISTEZA', 'Tristeza'],
                ['INCERTIDUMBRE', 'Incertidumbre'], ['CULPA', 'Culpa'], ['RABIA', 'Rabia'],
                ['IMPOTENCIA', 'Impotencia'], ['SOLEDAD', 'Soledad'], ['GRATITUD', 'Gratitud'],
                ['ESPERANZA', 'Esperanza'], ['SERENIDAD', 'Serenidad'], ['ACEPTACION', 'Aceptación'],
                ['ALIVIO', 'Alivio'], ['OTRA', 'Otras']
            ]
        }),
        q('06', '38', '38. ¿Hay creencias, valores, prácticas espirituales o religiosas que sean importantes para ti al afrontar este momento de la vida?', 'radio', {
            opciones: [['S', 'Sí'], ['N', 'No'], ['NO_SEGURO', 'No estoy seguro/a']]
        }),
        q('06', '38.1', '38.1. Cuéntanos cuáles son y qué significado tienen para ti en este momento.', 'textarea', { mostrarSi: { codigo: '38', valor: 'S' } }),
        q('06', '39', '39. ¿Qué significa para ti una buena muerte?', 'textarea', {}),
        q('06', '40', '40. ¿Qué recursos personales, vínculos o prácticas te ayudan a afrontar este momento de la vida?', 'textarea', {})
    ];

    const PASO_UNIFICADO = { 3: '03', 4: '04', 5: '05', 6: '06', 7: '07', 8: '08', 9: '09' };
    const PASO_FENESER = { 3: '03', 4: '04', 5: '05', 6: '06' };
    const ETIQUETAS = {
        nombres: 'Nombres', apellidos: 'Apellidos', tipo_documento: 'Tipo de documento',
        numero_documento: 'Número de documento', fecha_nacimiento: 'Fecha de nacimiento',
        edad_calculada: 'Edad calculada', telefono: 'Teléfono', email: 'Correo',
        como_conocio: 'Cómo nos conoció', servicio_interes: 'Servicio de interés',
        participo_antes: 'Participó antes', acompanamiento_previo: 'Acompañamientos previos',
        servicio_feneser: 'Servicio FeneSer', final_vida_propio: 'Solicitud propia',
        destinatario: 'Destinatarios', conoce_solicitud: 'La persona conoce la solicitud',
        beneficiario_nombre: 'Nombre de la persona en final de vida',
        '53': 'Autorización de datos', '54': 'Autorización de investigación',
        '55': 'Contacto para investigación', '56': 'Novedades', '57': 'Declaración',
        '41': 'Autorización de datos', '42': 'Base para datos de un tercero',
        '43': 'Autorización de investigación', '44': 'Contacto para investigación',
        '45': 'Novedades', '46': 'Declaración',
        who5_1: 'WHO-5 · alegría', who5_2: 'WHO-5 · tranquilidad', who5_3: 'WHO-5 · energía',
        who5_4: 'WHO-5 · descanso', who5_5: 'WHO-5 · interés',
        who5_puntuacion_directa: 'WHO-5 puntaje directo',
        who5_puntuacion_transformada: 'WHO-5 puntaje 0–100'
    };

    let contexto = { canal: 'UNIFICADO', propia: true, base: '', servicio: '' };

    function preguntas(canal) {
        return canal === 'FENESER' ? FENESER : UNIFICADO;
    }

    function idDe(codigo) {
        return 'b-' + String(codigo).replace(/\./g, '-');
    }

    function leer(codigo) {
        const item = preguntas(contexto.canal).filter(function (fila) { return fila.codigo === codigo; })[0];
        if (!item) {
            const marcado = document.querySelector('input[name="b-' + codigo + '"]:checked');
            return marcado ? marcado.value : '';
        }
        if (item.tipo === 'check') {
            return [...document.querySelectorAll('input[name="' + idDe(codigo) + '"]:checked')].map(function (el) { return el.value; });
        }
        if (item.tipo === 'radio') {
            const marcado = document.querySelector('input[name="' + idDe(codigo) + '"]:checked');
            return marcado ? marcado.value : '';
        }
        if (item.tipo === 'who5') {
            return [1, 2, 3, 4, 5].map(function (n) {
                const marcado = document.querySelector('input[name="b-who5-' + n + '"]:checked');
                return marcado ? marcado.value : '';
            });
        }
        if (item.tipo === 'compuesto') {
            const salida = {};
            (item.campos || []).forEach(function (campo) {
                const el = document.getElementById(idDe(codigo) + '-' + campo[0]);
                salida[campo[0]] = el ? String(el.value || '').trim() : '';
            });
            return salida;
        }
        const el = document.getElementById(idDe(codigo));
        return el ? String(el.value || '').trim() : '';
    }

    function baseTerceroOk() {
        return contexto.base === 'SI' || contexto.base === 'REPRESENTACION';
    }

    function datosTerceroVisibles() {
        if (contexto.canal !== 'FENESER') return true;
        if (contexto.propia) return true;
        return baseTerceroOk();
    }

    function contactoObligatorio() {
        if (contexto.canal !== 'UNIFICADO') return false;
        return ['SESION_INFO', 'VAL_SALUD', 'SIN_CLARIDAD'].indexOf(contexto.servicio) === -1;
    }

    function visible(item) {
        if (contexto.canal === 'FENESER') {
            if (item.soloTercero && contexto.propia) return false;
            if (item.tercero && !datosTerceroVisibles()) return false;
            if (item.codigo === '14' || item.codigo === '15' || item.codigo === '17') {
                return !contexto.propia && baseTerceroOk();
            }
        }
        if (!item.mostrarSi) return true;
        if (typeof item.mostrarSi === 'function') return item.mostrarSi(leer);
        const actual = leer(item.mostrarSi.codigo);
        if (Array.isArray(actual)) return actual.indexOf(item.mostrarSi.valor) !== -1;
        return actual === item.mostrarSi.valor;
    }

    function tituloVisible(item) {
        if (contexto.canal === 'FENESER' && contexto.propia && item.codigo === '16') {
            return '16. ¿Cuál fue tu sexo asignado al nacer?';
        }
        if (contexto.canal === 'FENESER' && contexto.propia && item.bloque === '03') {
            return item.titulo
                .replace('su ', 'tu ')
                .replace('su ', 'tu ')
                .replace('la persona', 'tú')
                .replace('¿Dónde se encuentra actualmente la persona?', '¿Dónde te encuentras actualmente?')
                .replace('¿Cómo describirías su nivel de autonomía actual?', '¿Cómo describirías tu nivel de autonomía actual?')
                .replace('¿Cómo describirías su capacidad actual para comunicarse y expresar sus necesidades y deseos?', '¿Cómo describirías tu capacidad actual para comunicarte y expresar tus necesidades y deseos?')
                .replace('¿Actualmente recibe acompañamiento por parte de un equipo de cuidados paliativos?', '¿Actualmente recibes acompañamiento por parte de un equipo de cuidados paliativos?')
                .replace('¿Cómo describirías su estado físico y emocional actual?', '¿Cómo describirías tu estado físico y emocional actual?')
                .replace('¿Cuál es la enfermedad o condición de salud por la que se encuentra atravesando un proceso de final de vida?', '¿Cuál es la enfermedad o condición de salud por la que estás atravesando un proceso de final de vida?')
                .replace('¿El equipo médico ha informado sobre su pronóstico de vida?', '¿El equipo médico te ha informado sobre tu pronóstico de vida?');
        }
        return item.titulo;
    }

    function opcionesHtml(item, tipo) {
        return (item.opciones || []).map(function (op) {
            return '<label class="opcion-check"><input type="' + tipo + '" name="' + idDe(item.codigo) + '" value="' + op[0] + '"> ' + op[1] + '</label>';
        }).join('');
    }

    function renderItem(item) {
        let cuerpo = '';
        if (item.tipo === 'radio') cuerpo = opcionesHtml(item, 'radio');
        else if (item.tipo === 'check') cuerpo = '<div class="opciones-multi">' + opcionesHtml(item, 'checkbox') + '</div>';
        else if (item.tipo === 'textarea') cuerpo = '<textarea id="' + idDe(item.codigo) + '" rows="3"></textarea>';
        else if (item.tipo === 'text') cuerpo = '<input id="' + idDe(item.codigo) + '">';
        else if (item.tipo === 'select') {
            cuerpo = '<select id="' + idDe(item.codigo) + '"><option value="">Seleccione</option>' +
                (item.opciones || []).map(function (op) { return '<option value="' + op[0] + '">' + op[1] + '</option>'; }).join('') +
                '</select>';
        } else if (item.tipo === 'compuesto') {
            cuerpo = '<div class="form-grid">' + (item.campos || []).map(function (campo) {
                return '<div class="form-group"><label for="' + idDe(item.codigo) + '-' + campo[0] + '">' + campo[1] + '</label><input id="' + idDe(item.codigo) + '-' + campo[0] + '"></div>';
            }).join('') + '</div>';
        } else if (item.tipo === 'who5') {
            cuerpo = '<p class="ingreso-nota">Indica cuál opción describe mejor cómo te has sentido durante las últimas dos semanas.</p>' +
                item.items.map(function (texto, idx) {
                    const n = idx + 1;
                    return '<div class="who5-fila"><p>' + n + '. ' + texto + '</p>' +
                        WHO5.map(function (op) {
                            return '<label class="opcion-check"><input type="radio" name="b-who5-' + n + '" value="' + op[0] + '"> ' + op[1] + '</label>';
                        }).join('') + '</div>';
                }).join('');
        }
        const otro = item.otro
            ? '<div class="form-group" id="' + idDe(item.codigo) + '-otro-wrap" hidden><label for="' + idDe(item.codigo) + '-otro">¿Cuál?</label><input id="' + idDe(item.codigo) + '-otro"></div>'
            : '';
        return '<div class="ingreso-pregunta" data-pregunta="' + item.codigo + '">' +
            '<h4>' + tituloVisible(item) + (item.requerido ? ' *' : '') + '</h4>' +
            (item.ayuda ? '<p class="ingreso-ayuda">' + item.ayuda + '</p>' : '') +
            cuerpo + otro + '</div>';
    }

    function limpiarOcultas() {
        preguntas(contexto.canal).forEach(function (item) {
            if (visible(item)) return;
            document.querySelectorAll('input[name="' + idDe(item.codigo) + '"]').forEach(function (el) { el.checked = false; });
            const campo = document.getElementById(idDe(item.codigo));
            if (campo) campo.value = '';
            const otro = document.getElementById(idDe(item.codigo) + '-otro');
            if (otro) otro.value = '';
        });
    }

    function refrescar() {
        preguntas(contexto.canal).forEach(function (item) {
            const caja = document.querySelector('[data-pregunta="' + item.codigo + '"]');
            if (!caja) return;
            const mostrar = visible(item);
            caja.hidden = !mostrar;
            const h4 = caja.querySelector('h4');
            if (h4) h4.textContent = tituloVisible(item) + (item.requerido || (item.contacto && contactoObligatorio()) ? ' *' : '');
            if (item.otro) {
                const actual = leer(item.codigo);
                const marcado = Array.isArray(actual) ? actual.indexOf(item.otro) !== -1 : actual === item.otro;
                const wrap = document.getElementById(idDe(item.codigo) + '-otro-wrap');
                if (wrap) wrap.hidden = !mostrar || !marcado;
            }
        });
        const nota = document.getElementById('nota-terceros');
        if (nota) {
            nota.hidden = contexto.canal !== 'FENESER' || contexto.propia || baseTerceroOk();
        }
        const reuso = document.getElementById('reuso-propia');
        if (reuso) {
            reuso.hidden = !(contexto.canal === 'FENESER' && contexto.propia);
            if (!reuso.hidden) {
                const anios = contexto.edad == null ? '—' : String(contexto.edad);
                reuso.textContent = 'Se reutilizan tus datos de identificación: ' +
                    [contexto.nombres, contexto.apellidos].filter(Boolean).join(' ') +
                    '. Edad calculada: ' + anios +
                    '. Residencia: ' + [contexto.municipio, contexto.departamento, contexto.pais].filter(Boolean).join(', ') + '.';
            }
        }
        const contactoNota = document.getElementById('nota-contacto');
        if (contactoNota) {
            contactoNota.textContent = contactoObligatorio()
                ? 'El contacto de emergencia es necesario antes de un acompañamiento con sustancias.'
                : 'Para sesión informativa o Valoración en Salud, el contacto de emergencia puede quedar para más adelante.';
        }
        limpiarOcultas();
    }

    function montar(canal) {
        contexto.canal = canal;
        const lista = preguntas(canal);
        const bloques = {};
        lista.forEach(function (item) {
            if (!bloques[item.bloque]) bloques[item.bloque] = [];
            bloques[item.bloque].push(item);
        });
        Object.keys(bloques).forEach(function (bloque) {
            const destino = document.getElementById('bloque-' + bloque);
            if (!destino) return;
            let extra = '';
            if (canal === 'FENESER' && bloque === '03') {
                extra = '<p class="ingreso-nota" id="reuso-propia" hidden></p><p class="ingreso-nota" id="nota-terceros" hidden>Sin una base para compartir datos de un tercero, esta sección no pide información identificable ni sensible de esa persona. Puedes continuar con tu propia orientación.</p>';
            }
            if (canal === 'UNIFICADO' && bloque === '09') {
                extra = '<h4>52. Contacto de emergencia</h4><p class="ingreso-nota" id="nota-contacto"></p>';
            }
            destino.innerHTML = extra + bloques[bloque].map(renderItem).join('');
        });
        const raiz = document.getElementById('ingreso-form');
        if (!raiz || raiz.dataset.bloquesListos) return;
        raiz.dataset.bloquesListos = '1';
        raiz.addEventListener('change', function (evento) {
            const input = evento.target;
            if (!input || !input.name || input.name.indexOf('b-') !== 0) {
                if (input && input.id && input.id.indexOf('b-') === 0) refrescar();
                return;
            }
            const codigo = input.name.replace(/^b-/, '').replace(/-/g, '.');
            const item = lista.filter(function (fila) { return idDe(fila.codigo) === input.name; })[0];
            if (item && item.tipo === 'check') {
                const marcados = [...document.querySelectorAll('input[name="' + input.name + '"]:checked')];
                if (item.exclusivo && item.exclusivo.indexOf(input.value) !== -1 && input.checked) {
                    marcados.forEach(function (el) { if (el !== input) el.checked = false; });
                } else if (item.exclusivo && input.checked) {
                    document.querySelectorAll('input[name="' + input.name + '"]').forEach(function (el) {
                        if (item.exclusivo.indexOf(el.value) !== -1) el.checked = false;
                    });
                }
                if (item.max && marcados.filter(function (el) { return el.checked || el === input; }).length > item.max && input.checked) {
                    input.checked = false;
                }
            }
            refrescar();
        });
        raiz.addEventListener('input', function () { refrescar(); });
    }

    function textoOtro(item) {
        const el = document.getElementById(idDe(item.codigo) + '-otro');
        return el ? String(el.value || '').trim() : '';
    }

    function vacio(valor) {
        if (Array.isArray(valor)) return !valor.length;
        if (valor && typeof valor === 'object') return !Object.keys(valor).some(function (k) { return valor[k]; });
        return !valor;
    }

    function validarBloque(canal, bloque) {
        contexto.canal = canal;
        refrescar();
        const lista = preguntas(canal).filter(function (item) { return item.bloque === bloque && visible(item); });
        for (let i = 0; i < lista.length; i += 1) {
            const item = lista[i];
            const actual = leer(item.codigo);
            const obligatorio = item.requerido || (item.contacto && contactoObligatorio());
            if (item.tipo === 'who5') {
                if (actual.some(function (n) { return n === ''; })) return 'Completa las cinco afirmaciones del WHO-5.';
                continue;
            }
            if (obligatorio && vacio(actual)) return 'Completa: ' + item.titulo;
            if (item.max && Array.isArray(actual) && actual.length > item.max) return 'Selecciona hasta ' + item.max + ' opciones en ' + item.codigo + '.';
            if (item.otro) {
                const pide = Array.isArray(actual) ? actual.indexOf(item.otro) !== -1 : actual === item.otro;
                if (pide && !textoOtro(item)) return 'Especifica la opción Otra en ' + item.codigo + '.';
            }
            if (item.codigo === '52.3' && actual && String(actual).replace(/\D/g, '').length < 7) {
                return 'El teléfono del contacto de emergencia no es válido.';
            }
            if (item.codigo === '52.4' && contactoObligatorio() && actual === 'N') {
                return 'Si la persona no acepta ser contacto de emergencia, indica otro contacto.';
            }
        }
        return '';
    }

    function add(salida, bloque, pregunta, texto, json) {
        if (texto == null || texto === '') {
            if (!json) return;
        }
        salida.push({
            bloque: bloque,
            pregunta: pregunta,
            valor_texto: texto == null ? null : String(texto),
            valor_json: json || null
        });
    }

    function respuestas(canal) {
        contexto.canal = canal;
        refrescar();
        const salida = [];
        preguntas(canal).forEach(function (item) {
            if (!visible(item)) return;
            const actual = leer(item.codigo);
            if (item.tipo === 'who5') {
                let suma = 0;
                actual.forEach(function (valor, idx) {
                    add(salida, item.bloque, 'who5_' + (idx + 1), valor);
                    suma += Number(valor);
                });
                add(salida, item.bloque, 'who5_puntuacion_directa', String(suma));
                add(salida, item.bloque, 'who5_puntuacion_transformada', String(suma * 4));
                return;
            }
            if (item.tipo === 'compuesto') {
                add(salida, item.bloque, item.codigo, [actual.pais, actual.departamento, actual.municipio].filter(Boolean).join(' · '), actual);
                return;
            }
            if (Array.isArray(actual)) add(salida, item.bloque, item.codigo, actual.join(','), actual);
            else add(salida, item.bloque, item.codigo, actual);
            if (item.otro) add(salida, item.bloque, item.codigo + '_otro', textoOtro(item));
        });
        if (canal === 'FENESER' && contexto.propia) {
            add(salida, '03', '14', [contexto.nombres, contexto.apellidos].filter(Boolean).join(' '));
            add(salida, '03', '15', contexto.edad == null ? '' : String(contexto.edad));
            add(salida, '03', '17', [contexto.pais, contexto.departamento, contexto.municipio].filter(Boolean).join(' · '));
        }
        return salida;
    }

    function alertas(canal) {
        contexto.canal = canal;
        const avisos = [];
        if (canal === 'UNIFICADO') {
            if (leer('23') === 'S' || leer('25') === 'S' || leer('32') === 'S') {
                avisos.push('Revisión profesional: condición de salud o medicación actual');
            }
            if (leer('23') === 'NO_SE' || leer('25') === 'NO_SE' || leer('29') === 'NO_SE' || leer('35') === 'NO_SE' || leer('39') === 'NO_SE') {
                avisos.push('Hay respuestas No sé que requieren aclaración');
            }
            if (leer('33') === 'S' && (leer('33.3') === 'N' || leer('33.3') === 'ALGUNOS')) {
                avisos.push('Cambios de tratamiento sin orientación completa');
            }
            if (leer('35') === 'S') avisos.push('Reacción adversa reportada');
            if (leer('39') === 'S' || leer('40') === 'ACTUAL' || leer('40') === 'AMBOS') {
                avisos.push('Consumo con complicación o dificultad actual');
            }
            if (leer('50') === 'N') avisos.push('Sin red de apoyo reportada; no excluye');
            if ((leer('23') === 'S' && !leer('23.2')) || (leer('25') === 'S' && !leer('25.2')) || (leer('32') === 'S' && !leer('32.2'))) {
                avisos.push('Información sensible incompleta; revisión profesional');
            }
        } else if (!contexto.propia && !baseTerceroOk()) {
            avisos.push('Solicitud de tercero sin base jurídica para identificar a la persona en final de vida');
        }
        return avisos;
    }

    function etiqueta(codigo, canal) {
        const lista = canal === 'FENESER' ? FENESER : UNIFICADO;
        const item = lista.filter(function (fila) { return fila.codigo === codigo || fila.codigo + '_otro' === codigo; })[0];
        if (item) return codigo.slice(-5) === '_otro' ? item.titulo + ' · cuál' : item.titulo;
        if (ETIQUETAS[codigo]) return ETIQUETAS[codigo];
        return codigo;
    }

    window.VIBA_INGRESO_BLOQUES = {
        montar: montar,
        refrescar: refrescar,
        validarPaso: function (canal, paso) {
            const bloque = (canal === 'FENESER' ? PASO_FENESER : PASO_UNIFICADO)[paso];
            if (!bloque) return '';
            return validarBloque(canal, bloque);
        },
        respuestas: respuestas,
        alertas: alertas,
        etiqueta: etiqueta,
        setContexto: function (nuevo) {
            contexto = Object.assign(contexto, nuevo || {});
            refrescar();
        }
    };
})();
