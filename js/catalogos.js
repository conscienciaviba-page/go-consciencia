// Catálogos del diccionario y de sql.sql. En modo local alimentan los select.
// Cuando la aplicación use Supabase, estos valores salen de las tablas cat_*.
window.VIBA_CATALOGOS = {
    tipoDocumento: [
        ['CC', 'Cédula de ciudadanía'],
        ['TI', 'Tarjeta de identidad'],
        ['RC', 'Registro civil'],
        ['NIP', 'Número único de identificación personal'],
        ['CE', 'Cédula de extranjería'],
        ['PA', 'Pasaporte'],
        ['PEP', 'Permiso especial de permanencia'],
        ['PPT', 'Permiso por protección temporal'],
        ['NIT', 'Número de identificación tributaria'],
        ['CD', 'Carné diplomático'],
        ['SC', 'Salvoconducto']
    ],
    sexo: [
        ['HOM', 'Hombre'],
        ['MUJ', 'Mujer'],
        ['NB', 'No binario'],
        ['OTR', 'Otro']
    ],
    sn: [
        ['S', 'Sí'],
        ['N', 'No']
    ],
    programa: [
        ['ASA', 'ASA · Acompañamiento'],
        ['INACIA', 'INACIA'],
        ['MACRO', 'MacroPsilo'],
        ['MICRODOSIS', 'Microdosis'],
        ['MEDICINAS', 'Medicinas que expanden la consciencia'],
        ['RENASER', 'RenaSer'],
        ['FENESER', 'FeneSer'],
        ['ADAM', 'Adam'],
        ['TRANSACCIONAL', 'Transaccional']
    ],
    aceptacion: [
        ['APTO', 'Apto'],
        ['NO_APTO', 'No apto'],
        ['PENDIENTE', 'Pendiente']
    ],
    parentesco: [
        ['PAR_PM', 'Padre/Madre'],
        ['PAR_HI', 'Hijo/Hija'],
        ['PAR_HE', 'Hermano/Hermana'],
        ['PAR_AB', 'Abuelo/Abuela'],
        ['PAR_NI', 'Nieto/Nieta'],
        ['PAR_TI', 'Tío/Tía'],
        ['PAR_SO', 'Sobrino/Sobrina'],
        ['PAR_PR', 'Primo/Prima'],
        ['PAR_CO', 'Cónyuge / Esposo / Esposa'],
        ['PAR_CP', 'Compañero(a) permanente / Pareja de hecho'],
        ['PAR_SU', 'Suegro/Suegra'],
        ['PAR_YE', 'Yerno/Nuera'],
        ['PAR_CU', 'Cuñado/Cuñada'],
        ['PAR_AD', 'Padre/Madre adoptante o hijo(a) adoptivo(a)'],
        ['PAR_TU', 'Tutor legal / Apoderado / Representante legal'],
        ['PAR_YO', 'Ninguno (titular de la solicitud / yo mismo)'],
        ['PAR_AM', 'Amigo/Amiga'],
        ['PAR_VE', 'Vecino/Vecina'],
        ['PAR_CT', 'Compañero(a) de trabajo'],
        ['PAR_EM', 'Empleador/Empleado'],
        ['PAR_OT', 'Otro']
    ],
    servicio: [
        ['ASA', 'Acompañamiento ASA'],
        ['DON', 'Donación'],
        ['PROD', 'Compra de productos'],
        ['MICRO', 'Microdosis'],
        ['ASMED', 'Asesoría médica'],
        ['ASINF', 'Asesoría informativa'],
        ['ADAM', 'Acompañamiento Adam'],
        ['ANIMK', 'Acompañamiento Animate-K'],
        ['SEMI', 'Seminario'],
        ['OTRO', 'Otro']
    ],
    /* Etiquetas operativas del diccionario, en versión legible para el selector. */
    servicioFeneser: [
        ['FENE_PAL', 'Acompañamiento paliadélico (final de vida, hasta 6 meses de pronóstico)'],
        ['FENE_ASE', 'Asesoría para la persona en final de vida'],
        ['FENE_FAM', 'Asesoría y recomendaciones para quien acompaña a un ser querido']
    ],
    categoriaEmocional: [
        ['TRISTEZA', 'Tristeza'],
        ['ANSIEDAD', 'Ansiedad'],
        ['IRA', 'Ira / enojo'],
        ['MIEDO', 'Miedo'],
        ['ALEGRIA', 'Alegría'],
        ['CALMA', 'Calma'],
        ['CONFUSION', 'Confusión'],
        ['OTRO', 'Otro']
    ],
    sustancia: [
        ['LSD', 'LSD'],
        ['YAGE', 'Yagé / ayahuasca'],
        ['KETAMINA', 'Ketamina'],
        ['MDMA', 'MDMA'],
        ['HONGOS_PSILO', 'Hongos psilocibios'],
        ['OTRO', 'Otra sustancia']
    ],
    /* Modalidad de la agenda del profesional. */
    modalidad: [
        ['VIRTUAL', 'Virtual'],
        ['PRESENCIAL', 'Presencial']
    ],
    /* Estado de la inscripción de una persona a un taller. */
    estadoInscripcion: [
        ['INSCRITA', 'Inscrita'],
        ['ESPERA', 'Lista de espera'],
        ['CANCELADA', 'Cancelada'],
        ['ASISTIO', 'Asistió']
    ],
    /* Momento de la valoración del profesional. */
    tipoValoracion: [
        ['PRE', 'Valoración previa'],
        ['SEGUIMIENTO', 'Valoración de seguimiento'],
        ['POST', 'Valoración posterior o de cierre']
    ],
    /* Fase B · SI-VIBA */
    frente: [
        ['FLORESER', 'FloreSer'],
        ['RENASER', 'RenaSer'],
        ['FENESER', 'FeneSer']
    ],
    estadoSolicitud: [
        ['RECIBIDA', 'Recibida'],
        ['CLASIFICADA', 'Clasificada'],
        ['EN_EVALUACION', 'En evaluación'],
        ['CONCEPTO_EMITIDO', 'Concepto emitido'],
        ['EN_PREPARACION', 'En preparación'],
        ['ACTIVA', 'Activa / en acompañamiento'],
        ['SEGUIMIENTO', 'En seguimiento'],
        ['CERRADA', 'Cerrada'],
        ['CANCELADA', 'Cancelada']
    ],
    rolApp: [
        ['ADMIN', 'Administración'],
        ['SALUD', 'Salud'],
        ['ACOMPANAMIENTO', 'Acompañamiento'],
        ['RECEPCION_FINANZAS', 'Recepción / Finanzas']
    ],
    conceptoEvaluacion: [
        ['FAVORABLE', 'Favorable'],
        ['FAVORABLE_CONDICIONADO', 'Favorable condicionado'],
        ['APLAZADO', 'Aplazado'],
        ['NO_FAVORABLE', 'No favorable'],
        ['PENDIENTE', 'Pendiente'],
        ['NO_APLICA', 'No aplica']
    ],
    tipoActividad: [
        ['PREPARACION', 'Preparación'],
        ['INTERVENCION', 'Intervención'],
        ['INTEGRACION', 'Integración'],
        ['SEGUIMIENTO', 'Seguimiento'],
        ['OTRO', 'Otro']
    ],
    viaAdministracion: [
        ['ORAL', 'Oral'],
        ['SUBLINGUAL', 'Sublingual'],
        ['INTRANASAL', 'Intranasal'],
        ['INYECTABLE', 'Inyectable'],
        ['OTRA', 'Otra'],
        ['NO_APLICA', 'No aplica']
    ],
    gravedadEvento: [
        ['LEVE', 'Leve'],
        ['MODERADA', 'Moderada'],
        ['GRAVE', 'Grave']
    ],
    medioPago: [
        ['TRANSFERENCIA_BANCOLOMBIA', 'Transferencia Bancolombia'],
        ['TRANSFERENCIA_LLAVE', 'Transferencia por llave'],
        ['BOLD', 'Bold'],
        ['PAYPAL', 'PayPal'],
        ['EFECTIVO', 'Efectivo']
    ],
    estadoPago: [
        ['REPORTADO', 'Reportado'],
        ['VERIFICADO', 'Verificado'],
        ['RECHAZADO', 'Rechazado']
    ],
    estadoCargo: [
        ['PENDIENTE', 'Pendiente'],
        ['PARCIAL', 'Parcial'],
        ['PAGADO', 'Pagado'],
        ['CONDONADO', 'Condonado']
    ],
    /* Aporte de referencia COP. El valor acordado se puede ajustar. */
    aporteReferencia: [
        ['KALMA', 1200000],
        ['ADAM', 1800000],
        ['ASA', 2000000],
        ['PSILOCAO', 480000],
        ['YAGE', 280000],
        ['VAL_SALUD', 250000],
        ['SESION_INFO', 150000],
        ['FENESER', 0]
    ],
    tipoEvaluacion: [
        ['VAL_SALUD', 'Valoración en Salud'],
        ['PRE_KALMA', 'Pre KALMA'],
        ['PRE_ASA', 'Pre ASA'],
        ['PRE_ADAM', 'Pre ADAM'],
        ['REVISION_FORM', 'Revisión de formulario'],
        ['OTRO', 'Otro']
    ],
    /* Oferta activa del Acta Fase A. MICRO queda fuera. */
    servicioActivo: [
        ['KALMA', 'KALMA'],
        ['ADAM', 'ADAM'],
        ['ASA', 'ASA'],
        ['PSILOCAO', 'Psilocao'],
        ['YAGE', 'Yagé'],
        ['VAL_SALUD', 'Valoración en Salud'],
        ['SESION_INFO', 'Sesión informativa'],
        ['FENESER', 'FeneSer']
    ],
    canalFormulario: [
        ['INTERNO', 'Interno'],
        ['UNIFICADO', 'Unificado'],
        ['FENESER', 'FeneSer']
    ],
    origenSolicitud: [
        ['INTERNO', 'Interno'],
        ['EXTERNO', 'Externo']
    ],
    sexoAlNacer: [
        ['FEM', 'Femenino'],
        ['MASC', 'Masculino'],
        ['INTERSEX', 'Intersexual']
    ],
    educacion: [
        ['NINGUNA', 'Ninguna'],
        ['PRIMARIA', 'Primaria'],
        ['SECUNDARIA', 'Secundaria'],
        ['TECNICA', 'Técnica / tecnológica'],
        ['UNIVERSITARIA', 'Universitaria'],
        ['POSGRADO', 'Posgrado'],
        ['OTRO', 'Otro']
    ],
    situacionLaboral: [
        ['EMPLEADO', 'Empleado'],
        ['INDEPENDIENTE', 'Independiente'],
        ['DESEMPLEADO', 'Desempleado'],
        ['ESTUDIANTE', 'Estudiante'],
        ['PENSIONADO', 'Pensionado'],
        ['HOGAR', 'Labores del hogar'],
        ['OTRO', 'Otro']
    ],
    estadoCivil: [
        ['SOLTERO', 'Soltero/a'],
        ['CASADO', 'Casado/a'],
        ['UNION', 'Unión libre'],
        ['SEPARADO', 'Separado/a'],
        ['DIVORCIADO', 'Divorciado/a'],
        ['VIUDO', 'Viudo/a'],
        ['OTRO', 'Otro']
    ],
    tipoDocumentoIngreso: [
        ['CC', 'Cédula de ciudadanía'],
        ['CE', 'Cédula de extranjería'],
        ['PA', 'Pasaporte'],
        ['PPT', 'Permiso por Protección Temporal (PPT)'],
        ['OTRO', 'Otro']
    ],
    generoIngreso: [
        ['MUJ', 'Mujer'],
        ['HOM', 'Hombre'],
        ['NB', 'Persona no binaria'],
        ['OTR', 'Otro']
    ],
    estadoCivilIngreso: [
        ['SOLTERO', 'Soltero/a sin pareja'],
        ['RELACION', 'En una relación de pareja sin convivencia'],
        ['UNION', 'En unión libre'],
        ['CASADO', 'Casado/a'],
        ['SEPARADO', 'Separado/a'],
        ['DIVORCIADO', 'Divorciado/a'],
        ['VIUDO', 'Viudo/a'],
        ['OTRO', 'Otra']
    ],
    educacionIngreso: [
        ['NINGUNA', 'Sin escolaridad formal'],
        ['PRIMARIA', 'Primaria'],
        ['SECUNDARIA', 'Secundaria o bachillerato'],
        ['TECNICO', 'Técnico'],
        ['TECNOLOGO', 'Tecnológico'],
        ['UNIVERSITARIA', 'Universitario'],
        ['ESPECIALIZACION', 'Especialización'],
        ['MAESTRIA', 'Maestría'],
        ['DOCTORADO', 'Doctorado']
    ],
    ocupacionIngreso: [
        ['EMPLEADO', 'Empleado/a'],
        ['INDEPENDIENTE', 'Trabajador/a independiente'],
        ['EMPRESARIO', 'Empresario/a'],
        ['ESTUDIANTE', 'Estudiante'],
        ['DESEMPLEADO', 'Desempleado/a o en búsqueda de empleo'],
        ['PENSIONADO', 'Pensionado/a o jubilado/a'],
        ['CUIDADO', 'Trabajo doméstico o de cuidado no remunerado'],
        ['INCAPACIDAD', 'Incapacidad laboral'],
        ['OTRO', 'Otra']
    ],
    comoConocio: [
        ['AMIGO', 'Recomendación de un amigo o familiar'],
        ['PROFESIONAL', 'Recomendación de un profesional de la salud'],
        ['INSTITUCION', 'Remisión de una institución de salud'],
        ['INSTAGRAM', 'Instagram'],
        ['FACEBOOK', 'Facebook'],
        ['WEB', 'Página web'],
        ['BUSQUEDA', 'Búsqueda en internet'],
        ['ACTIVIDAD', 'Conferencia, taller o actividad educativa'],
        ['PARTICIPO', 'Ya he participado en algún acompañamiento de la Fundación'],
        ['OTRA', 'Otra']
    ],
    servicioInteres: [
        ['ASA', 'ASA – Psilocibina'],
        ['ADAM', 'ADAM – MDMA'],
        ['KALMA', 'KALMA – Ketamina'],
        ['PSILOCAO', 'Psilocao'],
        ['YAGE', 'Yagé'],
        ['VAL_SALUD', 'Valoración en Salud'],
        ['SESION_INFO', 'Sesión informativa sobre los acompañamientos de ConscienciaVIBA'],
        ['SIN_CLARIDAD', 'Aún no tengo claridad sobre cuál acompañamiento es adecuado para mí'],
        ['OTRO', 'Otro']
    ],
    acompanamientoPrevio: [
        ['ASA', 'ASA'],
        ['ADAM', 'ADAM'],
        ['KALMA', 'KALMA'],
        ['PSILOCAO', 'Psilocao'],
        ['YAGE', 'Yagé'],
        ['MICRODOSIS', 'Microdosis'],
        ['VAL_SALUD', 'RenaSer – Valoración en Salud'],
        ['FENESER', 'FeneSer'],
        ['OTRO', 'Otro']
    ],
    servicioFeneserIngreso: [
        ['FENE_ASE', 'Asesoría para personas en final de vida'],
        ['FENE_FAM', 'Asesoría para acompañar la buena muerte de un ser querido'],
        ['SIN_CLARIDAD', 'Aún no tengo claridad sobre cuál acompañamiento necesito']
    ],
    relacionFeneser: [
        ['PAREJA', 'Pareja'],
        ['PADRE', 'Padre o madre'],
        ['HIJO', 'Hijo/a'],
        ['HERMANO', 'Hermano/a'],
        ['ABUELO', 'Abuelo/a'],
        ['NIETO', 'Nieto/a'],
        ['FAMILIAR', 'Otro familiar'],
        ['AMIGO', 'Amigo/a'],
        ['CUIDADOR', 'Cuidador/a'],
        ['PROFESIONAL', 'Profesional de la salud'],
        ['OTRA', 'Otra']
    ],
    destinatarioFeneser: [
        ['PERSONA', 'La persona que afronta el final de su vida'],
        ['YO', 'Yo, como familiar, cuidador o ser querido'],
        ['FAMILIA', 'Otros integrantes de la familia'],
        ['CUIDADORES', 'Otros cuidadores'],
        ['SIN_CLARIDAD', 'No tengo claridad y quisiera recibir orientación']
    ],
    conoceSolicitud: [
        ['SI', 'Sí'],
        ['NO', 'No'],
        ['NO_SEGURO', 'No estoy seguro/a'],
        ['NO_PUEDE', 'Su condición actual no le permite comprender o conocer esta solicitud']
    ],
    baseTercero: [
        ['SI', 'Sí'],
        ['NO', 'No'],
        ['REPRESENTACION', 'Cuento con una representación legal debidamente acreditada'],
        ['NO_PUEDE', 'Su condición actual no le permite expresar su autorización']
    ]
};
