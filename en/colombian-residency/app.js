(function () {
  'use strict';

  const ROUTES = {
    nomada: {
      key: 'nomada',
      name: 'Visa de Nómada Digital',
      type: 'Tipo V',
      typeClass: 'badge-navy',
      tagline: 'Para trabajar remotamente para una empresa o cliente del exterior mientras vives en Colombia.',
      gives: [
        'Vigencia de 6 meses a 2 años, según la decisión de la autoridad.',
        'Puedes incluir a tu cónyuge e hijos menores de 25 años.',
        'No autoriza trabajar para empresas colombianas ni recibir ingresos locales.'
      ],
      residencyTitle: 'No acumula hacia la residencia',
      residencyText: 'Es un permiso de visitante: te da estancia legal, pero estos años no cuentan para la Visa R. Si tu plan es quedarte a largo plazo, conviene planear el siguiente paso desde ahora.',
      residencyClass: 'residency-no',
      steps: [
        'Revisamos tu contrato o clientes, ingresos y nacionalidad.',
        'Preparamos tu expediente y tu carta de solicitud.',
        'Radicamos en SITAC y hacemos seguimiento hasta la visa.'
      ],
      price: '$540 USD',
      fees: 'Honorarios fijos. Tasas oficiales aprox.: $56 estudio + $183 expedición. Cédula y otros costos aparte.',
      wa: 'Hola Camila, quiero la Visa de Nómada Digital'
    },
    pensionado: {
      key: 'pensionado',
      name: 'Visa de Pensionado',
      type: 'Tipo M',
      typeClass: 'badge-green',
      tagline: 'Para vivir en Colombia con tu pensión, sin necesidad de trabajar localmente.',
      gives: [
        'Vigencia de 1 a 3 años, según decisión de la autoridad.',
        'Puedes incluir beneficiarios según el caso.',
        'No necesitas renunciar a tu pensión del exterior.'
      ],
      residencyTitle: 'Sí acumula hacia la residencia',
      residencyText: 'Con 5 años como titular de esta visa M puedes solicitar la Visa de Residente (R), siempre que mantengas la continuidad y los requisitos.',
      residencyClass: 'residency-yes',
      steps: [
        'Revisamos el monto de tu pensión y los documentos que la acreditan.',
        'Preparamos expediente, carta y soportes.',
        'Radicamos y acompañamos hasta la visa y la cédula.'
      ],
      price: '$540 USD',
      fees: 'Honorarios fijos. Tasas oficiales aprox.: $56 estudio + $279 expedición. Cédula y otros costos aparte.',
      wa: 'Hola Camila, quiero la Visa de Pensionado'
    },
    rentista: {
      key: 'rentista',
      name: 'Visa de Rentista',
      type: 'Tipo V',
      typeClass: 'badge-navy',
      tagline: 'Para vivir en Colombia con ingresos pasivos: arriendos, dividendos, anualidades o inversiones.',
      gives: [
        'Vigencia de 6 meses a 2 años, según decisión de la autoridad.',
        'Puedes incluir a tu cónyuge e hijos menores de 25 años.',
        'No permite trabajar para empresas colombianas.'
      ],
      residencyTitle: 'No acumula hacia la residencia',
      residencyText: 'Aunque te da estancia legal, esta visa no suma tiempo para la Visa R. Si tu meta es quedarte a largo plazo, revisamos juntos una ruta que sí acumule.',
      residencyClass: 'residency-no',
      steps: [
        'Revisamos que tus ingresos pasivos cumplan el monto requerido.',
        'Organizamos extractos, soportes y carta de solicitud.',
        'Radicamos en SITAC y hacemos seguimiento.'
      ],
      price: '$650 USD',
      fees: 'Honorarios fijos. Tasas oficiales aprox.: $56 estudio + $183 expedición. Cédula y otros costos aparte.',
      wa: 'Hola Camila, quiero la Visa de Rentista'
    },
    inversionista: {
      key: 'inversionista',
      name: 'Visa de Inversionista',
      type: 'Tipo M',
      typeClass: 'badge-green',
      tagline: 'Para vivir en Colombia invirtiendo en un inmueble o en inversión directa.',
      gives: [
        'Vigencia de 1 a 3 años, según decisión de la autoridad.',
        'Puedes incluir beneficiarios según el caso.',
        'La inversión debe cumplir los montos y formalidades de la norma.'
      ],
      residencyTitle: 'Sí acumula hacia la residencia',
      residencyText: 'Con 5 años como titular de esta visa M puedes solicitar la Visa de Residente (R).',
      residencyClass: 'residency-yes',
      steps: [
        'Revisamos el tipo de inversión, monto y soportes.',
        'Organizamos la evidencia del inmueble o inversión.',
        'Preparamos y radicamos tu solicitud.'
      ],
      price: '$760 USD',
      fees: 'Honorarios fijos. Tasas oficiales aprox.: $56 estudio + $279 expedición. Cédula y otros costos aparte.',
      wa: 'Hola Camila, quiero la Visa de Inversionista'
    },
    socio: {
      key: 'socio',
      name: 'Visa de Socio o Propietario',
      type: 'Tipo M',
      typeClass: 'badge-green',
      tagline: 'Para invertir en tu propia empresa colombiana y trabajar en ella.',
      gives: [
        'Vigencia de 1 a 3 años, según decisión de la autoridad.',
        'Debes acreditar la inversión mínima en la empresa.',
        'Trabajas legalmente en tu propio negocio.'
      ],
      residencyTitle: 'Sí acumula hacia la residencia',
      residencyText: 'Con 5 años como titular de esta visa M puedes solicitar la Visa de Residente (R).',
      residencyClass: 'residency-yes',
      steps: [
        'Revisamos tu empresa, participación y documentos societarios.',
        'Preparamos el soporte de inversión y la carta.',
        'Radicamos y acompañamos el trámite.'
      ],
      price: '$760 USD',
      fees: 'Honorarios fijos. Tasas oficiales aprox.: $56 estudio + $279 expedición. Cédula y otros costos aparte.',
      wa: 'Hola Camila, quiero la Visa de Socio o Propietario'
    },
    trabajador: {
      key: 'trabajador',
      name: 'Visa de Trabajador',
      type: 'Tipo M',
      typeClass: 'badge-green',
      tagline: 'Para trabajar con una empresa colombiana que te contrate.',
      gives: [
        'Vigencia de 1 a 3 años, según contrato y decisión de la autoridad.',
        'La visa queda atada a la empresa y al cargo aprobados.',
        'Puedes incluir beneficiarios según el caso.'
      ],
      residencyTitle: 'Sí acumula hacia la residencia',
      residencyText: 'Con 5 años como titular de esta visa M puedes solicitar la Visa de Residente (R).',
      residencyClass: 'residency-yes',
      steps: [
        'Revisamos el contrato y la idoneidad de la empresa.',
        'Preparamos los documentos del empleador y tuyos.',
        'Radicamos y hacemos seguimiento.'
      ],
      price: '$650 USD',
      fees: 'Honorarios fijos. Tasas oficiales aprox.: $56 estudio + $279 expedición. Cédula y otros costos aparte.',
      wa: 'Hola Camila, quiero la Visa de Trabajador'
    },
    profesional: {
      key: 'profesional',
      name: 'Visa de Profesional Independiente',
      type: 'Tipo M',
      typeClass: 'badge-green',
      tagline: 'Para trabajar por tu cuenta en Colombia como profesional independiente.',
      gives: [
        'Vigencia según la autoridad y tu actividad.',
        'Te permite trabajar en Colombia por tu cuenta.',
        'Puede incluir beneficiarios según el caso.'
      ],
      residencyTitle: 'Suele acumular hacia la residencia',
      residencyText: 'Si tu caso encaja en esta visa M, los años pueden sumar hacia la R. Confirmamos el tiempo aplicable en tu consulta.',
      residencyClass: 'residency-var',
      steps: [
        'Revisamos tu actividad, ingresos y soportes.',
        'Preparamos expediente y carta de solicitud.',
        'Radicamos y seguimos el estudio.'
      ],
      price: '$650 USD',
      fees: 'Honorarios fijos. Tasas oficiales aprox.: $56 estudio + $279 expedición. Cédula y otros costos aparte.',
      wa: 'Hola Camila, quiero la Visa de Profesional Independiente'
    },
    servicios: {
      key: 'servicios',
      name: 'Visa de Servicios, Proyecto o Labor',
      type: 'Tipo V',
      typeClass: 'badge-navy',
      tagline: 'Para prestar servicios especializados o realizar un proyecto puntual con una empresa colombiana.',
      gives: [
        'Vigencia de 6 meses a 2 años.',
        'Requiere un contrato o proyecto concreto en Colombia.',
        'No es una visa para trabajar de forma permanente.'
      ],
      residencyTitle: 'No acumula hacia la residencia',
      residencyText: 'En principio, esta visa V no suma tiempo para la R. Si tu plan es quedarte a largo plazo, revisamos alternativas desde tu consulta.',
      residencyClass: 'residency-no',
      steps: [
        'Revisamos el contrato, el proyecto y la empresa.',
        'Preparamos expediente y soportes.',
        'Radicamos y acompañamos hasta la respuesta.'
      ],
      price: '$650 USD',
      fees: 'Honorarios fijos. Tasas oficiales aprox.: $56 estudio + $183 expedición. Cédula y otros costos aparte.',
      wa: 'Hola Camila, quiero la Visa de Servicios o Proyecto'
    },
    conyuge: {
      key: 'conyuge',
      name: 'Visa de Cónyuge',
      type: 'Tipo M',
      typeClass: 'badge-green',
      tagline: 'Para vivir y trabajar en Colombia si estás casado/a con una persona colombiana.',
      gives: [
        'Te permite residir y trabajar en Colombia.',
        'Puedes incluir beneficiarios según el caso.',
        'La duración depende de la decisión de la autoridad.'
      ],
      residencyTitle: 'Sí acumula hacia la residencia',
      residencyText: 'Con 3 años como titular de esta visa M puedes solicitar la Visa de Residente (R), según las reglas actuales.',
      residencyClass: 'residency-yes',
      steps: [
        'Revisamos tu matrimonio y la documentación de tu pareja.',
        'Preparamos expediente y carta.',
        'Radicamos y te acompañamos hasta la cédula.'
      ],
      price: '$650 USD',
      fees: 'Honorarios fijos. Tasas oficiales aprox.: $56 estudio + $279 expedición. Cédula y otros costos aparte.',
      wa: 'Hola Camila, quiero la Visa de Cónyuge'
    },
    companero: {
      key: 'companero',
      name: 'Visa de Compañero Permanente',
      type: 'Tipo M',
      typeClass: 'badge-green',
      tagline: 'Para vivir y trabajar en Colombia con tu pareja colombiana sin necesidad de casarse.',
      gives: [
        'Te permite residir y trabajar en Colombia.',
        'Debe acreditarse la unión marital de hecho.',
        'Puedes incluir beneficiarios según el caso.'
      ],
      residencyTitle: 'Sí acumula hacia la residencia',
      residencyText: 'Esta visa M suma tiempo hacia la R. Revisamos contigo el tiempo exacto y la continuidad de tu caso.',
      residencyClass: 'residency-yes',
      steps: [
        'Revisamos la evidencia de la unión marital de hecho.',
        'Preparamos los documentos de ambos.',
        'Radicamos y hacemos seguimiento.'
      ],
      price: '$650 USD',
      fees: 'Honorarios fijos. Tasas oficiales aprox.: $56 estudio + $279 expedición. Cédula y otros costos aparte.',
      wa: 'Hola Camila, quiero la Visa de Compañero Permanente'
    },
    padre_madre: {
      key: 'padre_madre',
      name: 'Visa de Padre o Madre de Colombiano',
      type: 'Tipo M',
      typeClass: 'badge-green',
      tagline: 'Para vivir en Colombia si tu hijo o hija nació en Colombia.',
      gives: [
        'Te permite residir en Colombia.',
        'Puede incluir beneficiarios según el caso.',
        'Es una de las rutas más cortas hacia la residencia.'
      ],
      residencyTitle: 'Sí acumula hacia la residencia',
      residencyText: 'Con 2 años como titular de esta visa M puedes solicitar la Visa de Residente (R).',
      residencyClass: 'residency-yes',
      steps: [
        'Revisamos el registro de nacimiento colombiano de tu hijo/a.',
        'Preparamos expediente y soportes.',
        'Radicamos y acompañamos el proceso.'
      ],
      price: '$650 USD',
      fees: 'Honorarios fijos. Tasas oficiales aprox.: $56 estudio + $279 expedición. Cédula y otros costos aparte.',
      wa: 'Hola Camila, quiero la Visa de Padre o Madre de Colombiano'
    },
    mercosur: {
      key: 'mercosur',
      name: 'Visa Mercosur',
      type: 'Tipo M',
      typeClass: 'badge-green',
      tagline: 'Para argentinos, brasileños, uruguayos, paraguayos, bolivianos, ecuatorianos y peruanos que quieren vivir y trabajar en Colombia.',
      gives: [
        'Vigencia de 2 años.',
        'Te permite vivir y trabajar en Colombia.',
        'Se otorga una sola vez.',
        'Puedes incluir cónyuge e hijos menores de 25 años.'
      ],
      residencyTitle: 'Sí acumula hacia la residencia',
      residencyText: 'Los 2 años de esta visa M acumulan para solicitar la Visa R por tiempo acumulado. El plan es empalmar una con la otra.',
      residencyClass: 'residency-yes',
      steps: [
        'Confirmamos que tu nacionalidad califica.',
        'Preparamos el expediente y los antecedentes.',
        'Radicamos y coordinamos el siguiente paso hacia la R.'
      ],
      price: '$540 USD',
      fees: 'Honorarios fijos. Tasas oficiales aprox.: $56 estudio + $279 expedición. Cédula y otros costos aparte.',
      wa: 'Hola Camila, quiero la Visa Mercosur'
    },
    estudiante: {
      key: 'estudiante',
      name: 'Visa de Estudiante',
      type: 'Tipo V',
      typeClass: 'badge-navy',
      tagline: 'Para estudiar en Colombia en un programa académico.',
      gives: [
        'Permite permanecer en Colombia durante tus estudios.',
        'La vigencia depende del programa y de la decisión de la autoridad.',
        'No es una visa de trabajo.'
      ],
      residencyTitle: 'No acumula hacia la residencia',
      residencyText: 'Esta visa V no suma tiempo para la R. Si después de estudiar quieres quedarte en Colombia, hay que planear el paso a otra visa.',
      residencyClass: 'residency-no',
      steps: [
        'Revisamos tu carta de aceptación y los datos del programa.',
        'Preparamos tu expediente y soportes económicos.',
        'Radicamos y hacemos seguimiento.'
      ],
      price: '$350 USD',
      fees: 'Honorarios y tasas oficiales se confirman según tu programa y caso.',
      wa: 'Hola Camila, quiero la Visa de Estudiante'
    },
    religioso: {
      key: 'religioso',
      name: 'Visa de Religioso',
      type: 'Tipo V',
      typeClass: 'badge-navy',
      tagline: 'Para venir a Colombia con una entidad religiosa que te patrocine.',
      gives: [
        'Vigencia de hasta 2 años, según la autoridad.',
        'Requiere patrocinio de una entidad religiosa reconocida.',
        'El permiso de trabajo queda restringido a la actividad religiosa.'
      ],
      residencyTitle: 'No acumula hacia la residencia',
      residencyText: 'En principio, esta visa V no suma tiempo para la R. Si tu plan es quedarte a largo plazo, lo revisamos en consulta.',
      residencyClass: 'residency-no',
      steps: [
        'Revisamos la entidad patrocinadora y el vínculo.',
        'Preparamos expediente y carta.',
        'Radicamos y acompañamos el estudio.'
      ],
      price: '$650 USD',
      fees: 'Honorarios fijos. Tasas oficiales aprox.: $56 estudio + $183 expedición. Cédula y otros costos aparte.',
      wa: 'Hola Camila, quiero la Visa de Religioso'
    },
    visitante_ve: {
      key: 'visitante_ve',
      name: 'Visa de Visitante Especial para Venezolanos',
      type: 'Tipo V',
      typeClass: 'badge-navy',
      tagline: 'Ruta temporal para venezolanos sin PPT ni PEP que cumplieran los requisitos del programa.',
      gives: [
        'Duración de 2 años.',
        'No prorrogable.',
        'El plazo de solicitud venció el 4 de diciembre de 2026.'
      ],
      residencyTitle: 'No acumula hacia la residencia',
      residencyText: 'Es una visa V temporal y el plazo de este programa ya venció. Antes de pagar o radicar algo, revisemos qué alternativas reales tienes hoy.',
      residencyClass: 'residency-no',
      steps: [
        'Confirmamos tu situación migratoria actual.',
        'Revisamos si existe alguna ruta vigente para tu caso.',
        'Si no existe, te lo decimos con claridad antes de que pagues.'
      ],
      price: '$540 USD',
      fees: 'Tarifa histórica del servicio. No inicies pagos sin revisar la vigencia de esta ruta.',
      wa: 'Hola Camila, soy venezolano/a y quiero revisar mi caso'
    },
    r_acumulacion: {
      key: 'r_acumulacion',
      name: 'Visa de Residente (R) por tiempo acumulado',
      type: 'Tipo R',
      typeClass: 'badge-green',
      tagline: 'Para quien ya cumplió el tiempo requerido con una visa que acumula.',
      gives: [
        'Vigencia de 5 años.',
        'Te permite trabajar libremente en Colombia.',
        'Puedes incluir beneficiarios según el caso.',
        'Después de 5 años como residente se abre la opción de solicitar ciudadanía.'
      ],
      residencyTitle: 'Ya es la residencia',
      residencyText: 'La R se traspasa/renueva cada 5 años. No es automática: hay que mantener la residencia vigente y actualizar la cédula.',
      residencyClass: 'residency-yes',
      steps: [
        'Auditamos tu historial migratorio y la continuidad de tus visas.',
        'Preparamos tu carta y el expediente completo.',
        'Radicamos y seguimos hasta la aprobación y tu nueva cédula.'
      ],
      price: '$650 USD',
      fees: 'Honorarios fijos. Tasas oficiales aprox.: $56 estudio + $408 expedición. Cédula y otros costos aparte.',
      wa: 'Hola Camila, quiero la Visa de Residente por tiempo acumulado'
    },
    r_traspaso: {
      key: 'r_traspaso',
      name: 'Traspaso de Visa de Residente (R)',
      type: 'Renovación',
      typeClass: 'badge-amber',
      tagline: 'Para renovar tu residencia sin empezar de cero cuando se cumplen los 5 años de vigencia.',
      gives: [
        'Nueva vigencia de 5 años.',
        'No tienes que volver a demostrar los requisitos iniciales.',
        'Se revisa que no hayas permanecido fuera de Colombia más de 2 años.',
        'Después de la aprobación se actualiza la cédula de extranjería.'
      ],
      residencyTitle: 'Mantiene tu residencia vigente',
      residencyText: 'No es una visa nueva desde cero: es el traspaso de tu R. Si estuviste fuera del país más de 2 años, primero revisamos si el traspaso es viable.',
      residencyClass: 'residency-var',
      steps: [
        'Revisamos tu visa R, cédula y movimientos migratorios.',
        'Preparamos la carta y el expediente.',
        'Radicamos en SITAC y coordinamos la nueva cédula.'
      ],
      price: '$450 USD',
      fees: 'Honorarios fijos (confirmar tarifa vigente). Tasas oficiales: $56 estudio + $56 expedición + cédula aparte.',
      wa: 'Hola Camila, quiero hacer el traspaso de mi Visa de Residente'
    },
    excolombiano: {
      key: 'excolombiano',
      name: 'Visa de Residente para Excolombianos',
      type: 'Tipo R',
      typeClass: 'badge-green',
      tagline: 'Para quien renunció a la nacionalidad colombiana y quiere volver a vivir en Colombia.',
      gives: [
        'Vigencia de 5 años.',
        'Te permite trabajar en Colombia.',
        'No exige inversiones, familia ni empleo.',
        'Conservas tu nacionalidad actual.'
      ],
      residencyTitle: 'Ya es la residencia',
      residencyText: 'Es una Visa R directa. Después de 5 años se traspasa/renueva.',
      residencyClass: 'residency-yes',
      steps: [
        'Revisamos tu renuncia y documentos de nacionalidad.',
        'Preparamos tu expediente y carta.',
        'Radicamos y acompañamos hasta la cédula.'
      ],
      price: '$650 USD',
      fees: 'Honorarios fijos. Tasas oficiales aprox.: $56 estudio + $408 expedición. Cédula y otros costos aparte.',
      wa: 'Hola Camila, soy excolombiano/a y quiero volver a vivir en Colombia'
    },
    beneficiario: {
      key: 'beneficiario',
      name: 'Visa de Beneficiario',
      type: 'Dependiente',
      typeClass: 'badge-navy',
      tagline: 'Para acompañar a tu pareja o familiar que ya tiene una visa colombiana.',
      gives: [
        'Vigencia atada a la visa de tu familiar titular.',
        'Puede incluir pareja, hijos y otros familiares según el caso.',
        'No acumula tiempo propio hacia la residencia.'
      ],
      residencyTitle: 'No acumula por sí sola',
      residencyText: 'Depende de la visa de tu familiar titular. Si tu propio plan es quedarte a largo plazo, revisamos si te conviene otra visa.',
      residencyClass: 'residency-no',
      steps: [
        'Revisamos la visa y los documentos de tu familiar titular.',
        'Preparamos el expediente y los soportes del vínculo.',
        'Radicamos en conjunto.'
      ],
      price: '$300 USD',
      fees: 'Honorarios fijos por familiar. Tasas oficiales aparte, según la visa del titular.',
      wa: 'Hola Camila, quiero la Visa de Beneficiario'
    },
    procesos: {
      key: 'procesos',
      name: 'Visa para Procesos Judiciales o Administrativos',
      type: 'Tipo V',
      typeClass: 'badge-navy',
      tagline: 'Para permanecer legalmente en Colombia mientras avanza un proceso judicial, administrativo o comercial.',
      gives: [
        'Vigencia de 6 meses a 1 año, según decisión de la autoridad.',
        'Te permite permanecer identificado/a y con cédula.',
        'No autoriza trabajar ni acumula hacia la residencia.'
      ],
      residencyTitle: 'No acumula hacia la residencia',
      residencyText: 'Es una visa V de permanencia para tu proceso. No suma tiempo para la R.',
      residencyClass: 'residency-no',
      steps: [
        'Revisamos el proceso y las actuaciones que lo acreditan.',
        'Preparamos expediente y carta.',
        'Radicamos y hacemos seguimiento.'
      ],
      price: '$540 USD',
      fees: 'Honorarios fijos. Tasas oficiales aprox.: $56 estudio + $183 expedición. Cédula y otros costos aparte.',
      wa: 'Hola Camila, quiero revisar mi visa para un proceso judicial'
    }
  };

  const M_VISA_INFO = {
    m_pensionado: {
      routeKey: 'pensionado',
      years: 5,
      title: 'Pensionado',
      desc: 'Vivo de mi pensión del exterior.'
    },
    m_inversionista: {
      routeKey: 'inversionista',
      years: 5,
      title: 'Inversionista',
      desc: 'Invertí en un inmueble o en inversión directa en Colombia.'
    },
    m_socio: {
      routeKey: 'socio',
      years: 5,
      title: 'Socio o propietario',
      desc: 'Invertí en mi propia empresa colombiana y trabajo en ella.'
    },
    m_trabajador: {
      routeKey: 'trabajador',
      years: 5,
      title: 'Trabajador',
      desc: 'Tengo contrato con una empresa colombiana.'
    },
    m_profesional: {
      routeKey: 'profesional',
      years: 5,
      title: 'Profesional independiente',
      desc: 'Trabajo por mi cuenta en Colombia.',
      note: 'En tu caso confirmamos el tiempo aplicable y la continuidad de tu visa en la consulta.'
    },
    m_conyuge: {
      routeKey: 'conyuge',
      years: 3,
      title: 'Cónyuge',
      desc: 'Estoy casado/a con una persona colombiana.'
    },
    m_companero: {
      routeKey: 'companero',
      years: 5,
      title: 'Compañero permanente',
      desc: 'Tengo una unión marital de hecho con una persona colombiana.'
    },
    m_padre_madre: {
      routeKey: 'padre_madre',
      years: 2,
      title: 'Padre o madre de colombiano',
      desc: 'Mi hijo o hija es colombiano/a por nacimiento.'
    },
    m_mercosur: {
      routeKey: 'mercosur',
      years: 2,
      title: 'Mercosur',
      desc: 'Soy de Argentina, Brasil, Uruguay, Paraguay, Bolivia, Ecuador o Perú.'
    },
    m_otra: {
      routeKey: null,
      years: null,
      title: 'Otra / no estoy seguro',
      desc: 'Tengo una visa M, pero es otra o no sé cuál es.'
    }
  };

  const QUESTIONS = {
    situation: {
      field: 'situation',
      title: '¿Cuál de estas frases te describe mejor hoy?',
      options: [
        { value: 'no_visa', title: 'No tengo visa y quiero quedarme más tiempo' },
        { value: 'v_temp', title: 'Tengo una visa temporal' },
        { value: 'has_m', title: 'Ya vivo aquí con una visa tipo M (Migrante)' },
        { value: 'has_r', title: 'Ya soy residente y necesito renovar' },
        { value: 'abroad', title: 'Estoy fuera de Colombia y quiero venir a vivir' },
        { value: 'unsure', title: 'No estoy seguro de qué visa tengo' }
      ]
    },
    purpose: {
      field: 'purpose',
      kicker: 'Ahora, lo que quieres hacer',
      title: '¿Qué te gustaría hacer en Colombia?',
      help: 'Piensa en lo que quieres que sea posible en tu día a día. No necesitas saber el nombre de la visa.',
      twoCol: true,
      options: [
        { value: 'remoto', title: 'Trabajar remotamente para el exterior', desc: 'Empleado o dueño de una empresa extranjera.' },
        { value: 'pension', title: 'Recibo una pensión', desc: 'Quiero vivir en Colombia con mi jubilación.' },
        { value: 'rentas', title: 'Vivo de rentas o ingresos pasivos', desc: 'Arriendos, dividendos, anualidades o inversiones.' },
        { value: 'invertir', title: 'Quiero invertir en Colombia', desc: 'En un inmueble o en mi propia empresa.' },
        { value: 'trabajar', title: 'Quiero trabajar en Colombia', desc: 'Con una empresa, por mi cuenta o por proyecto.' },
        { value: 'estudiar', title: 'Quiero estudiar', desc: 'En un programa académico en Colombia.' },
        { value: 'familia', title: 'Quiero quedarme por mi pareja o familia', desc: 'Cónyuge, compañero permanente, padre/madre de colombiano o beneficiario.' },
        { value: 'mercosur', title: 'Soy de un país del Mercosur', desc: 'Argentina, Brasil, Uruguay, Paraguay, Bolivia, Ecuador o Perú.' },
        { value: 'especial', title: 'Mi caso es distinto', desc: 'Venezolano sin PPT, excolombiano, proceso judicial u otra situación.' },
        { value: 'nose', title: 'No estoy seguro', desc: 'Todavía no tengo claro qué quiero hacer o qué me aplica.' }
      ]
    },
    temp: {
      field: 'tempType',
      kicker: 'Tu permiso actual',
      title: '¿Qué visa temporal tienes hoy?',
      help: 'No necesitas el nombre exacto. Elige la que más se parezca.',
      options: [
        { value: 'nomada', title: 'Nómada Digital', desc: 'Trabajo remote para una empresa o cliente del exterior.' },
        { value: 'estudiante', title: 'Estudiante', desc: 'Estoy estudiando en Colombia.' },
        { value: 'servicios', title: 'Servicios, proyecto o labor', desc: 'Estoy trabajando en un proyecto puntual con una empresa colombiana.' },
        { value: 'religioso', title: 'Religioso', desc: 'Estoy vinculado/a a una entidad religiosa.' },
        { value: 'visitante_ve', title: 'Visitante especial para venezolanos', desc: 'Tengo o solicité esta visa especial.' },
        { value: 'otra', title: 'Otra / no estoy seguro', desc: 'Tengo una visa temporal, pero no sé cuál es o es distinta.' }
      ]
    },
    investType: {
      field: 'investType',
      kicker: 'Tu inversión',
      title: '¿Cómo te gustaría invertir en Colombia?',
      help: 'Si tienes dudas, elige la que más se acerque. En la consulta lo afinamos.',
      options: [
        { value: 'inmueble', title: 'En un inmueble', desc: 'Comprar casa, apartamento o propiedad para vivir o invertir.' },
        { value: 'empresa', title: 'En mi propia empresa', desc: 'Crear o invertir en un negocio donde voy a trabajar.' },
        { value: 'nose', title: 'No estoy seguro', desc: 'Quiero revisar cuál de las dos opciones me conviene.' }
      ]
    },
    workType: {
      field: 'workType',
      kicker: 'Tu forma de trabajar',
      title: '¿Cómo trabajarías en Colombia?',
      help: 'No necesitas tener el contrato todavía; solo queremos entender tu plan.',
      options: [
        { value: 'empresa', title: 'Empleado de una empresa colombiana', desc: 'Con contrato laboral y una empresa que me contrate.' },
        { value: 'independiente', title: 'Profesional independiente', desc: 'Trabajar por mi cuenta ofreciendo mis servicios.' },
        { value: 'proyecto', title: 'Servicios, obra o labor por proyecto', desc: 'Un contrato o proyecto puntual con una empresa.' },
        { value: 'nose', title: 'No estoy seguro', desc: 'Todavía no sé cómo sería mi trabajo aquí.' }
      ]
    },
    familyType: {
      field: 'familyType',
      kicker: 'Tu vínculo familiar',
      title: '¿Cuál es tu vínculo con Colombia?',
      help: 'Si tu caso es de pareja o hijos, elige la opción que mejor describa tu relación.',
      options: [
        { value: 'conyuge', title: 'Mi cónyuge es colombiano/a', desc: 'Estamos casados o casadas.' },
        { value: 'companero', title: 'Mi compañero/a permanente es colombiano/a', desc: 'Tenemos una unión marital de hecho, sin matrimonio.' },
        { value: 'padre_madre', title: 'Soy padre o madre de una persona colombiana', desc: 'Mi hijo o hija nació en Colombia.' },
        { value: 'beneficiario', title: 'Quiero acompañar a alguien que ya tiene visa', desc: 'Soy pareja o familiar de una persona con visa colombiana.' },
        { value: 'otro', title: 'Otra situación', desc: 'No estoy seguro de cómo encaja mi caso.' }
      ]
    },
    specialType: {
      field: 'specialType',
      kicker: 'Un caso particular',
      title: '¿Cuál de estas situaciones se parece más a la tuya?',
      help: 'Hay rutas que no encajan en las categorías más comunes. Elige la más cercana.',
      options: [
        { value: 'venezolano', title: 'Soy venezolano/a y estoy sin PPT ni permiso', desc: 'Quiero revisar qué opciones reales tengo hoy en Colombia.' },
        { value: 'excolombiano', title: 'Renuncié a la nacionalidad colombiana y quiero volver', desc: 'Quiero vivir otra vez en Colombia sin renunciar a mi nacionalidad actual.' },
        { value: 'judicial', title: 'Estoy en un proceso judicial o administrativo en Colombia', desc: 'Necesito permanecer legalmente mientras avanza mi proceso.' },
        { value: 'otro', title: 'Otra situación', desc: 'Mi caso es distinto o todavía no sé cómo explicarlo.' }
      ]
    },
    mType: {
      field: 'mType',
      kicker: 'Tu visa actual',
      title: '¿Cuál visa tipo M (Migrante) tienes?',
      help: 'Mira tu visa o tu cédula de extranjería. Con esto sabemos si ya puedes pasar a la Residente (R) o si tienes que renovar la misma visa.',
      twoCol: true,
      options: Object.keys(M_VISA_INFO).map(function (key) {
        return { value: key, title: M_VISA_INFO[key].title, desc: M_VISA_INFO[key].desc };
      })
    },
    mTime: {
      field: 'mTime',
      kicker: 'Tu tiempo en Colombia',
      title: '¿Cuánto tiempo llevas con esa visa M?',
      help: 'Cuenta el tiempo continuo como titular de esa visa M. Con esto vemos si ya puedes solicitar la Residente (R) o si tienes que renovar la misma visa.',
      options: [
        { value: 'menos2', title: 'Menos de 2 años', desc: 'Apenas empecé mi proceso.' },
        { value: '2a3', title: 'Entre 2 y 3 años', desc: 'Ya cumplí 2 años, pero todavía no llego a 3.' },
        { value: '3a5', title: 'Entre 3 y 5 años', desc: 'Ya cumplí 3 años, pero todavía no llego a 5.' },
        { value: '5mas', title: '5 años o más', desc: 'Ya cumplí el tiempo para solicitar la residencia.' },
        { value: 'nose', title: 'No estoy seguro', desc: 'Tengo varias visas o no recuerdo las fechas exactas.' }
      ]
    },
    rNeed: {
      field: 'rNeed',
      kicker: 'Tu residencia',
      title: '¿En qué momento está tu residencia?',
      help: 'La Visa R se renueva aproximadamente cada 5 años, pero las fechas y condiciones importan.',
      options: [
        { value: 'renovar', title: 'Está por vencer o ya me toca renovarla', desc: 'Quiero hacer el traspaso de mi residencia a tiempo.' },
        { value: 'vencida', title: 'Ya venció o estuve fuera del país un tiempo', desc: 'Necesito revisar si todavía puedo renovarla.' },
        { value: 'duda', title: 'No estoy seguro de cómo sigue', desc: 'Quiero entender qué debo hacer con mi residencia.' }
      ]
    }
  };

  const ANSWER_LABELS = {
    no_visa: 'Hoy no tengo visa',
    v_temp: 'Tengo una visa temporal',
    has_m: 'Ya vivo aquí con una visa tipo M (Migrante)',
    has_r: 'Ya soy residente',
    abroad: 'Estoy fuera de Colombia',
    unsure: 'No estoy seguro de mi visa',
    remoto: 'Quiero trabajar remoto',
    pension: 'Recibo una pensión',
    rentas: 'Vivo de rentas',
    invertir: 'Quiero invertir',
    trabajar: 'Quiero trabajar en Colombia',
    estudiar: 'Quiero estudiar',
    familia: 'Pareja o familia colombiana',
    mercosur: 'Vengo de un país Mercosur',
    especial: 'Mi caso es distinto',
    nose: 'Todavía no estoy seguro',
    nomada: 'Visa de Nómada Digital',
    estudiante: 'Visa de Estudiante',
    servicios: 'Visa de Servicios o Proyecto',
    religioso: 'Visa de Religioso',
    visitante_ve: 'Visitante especial para venezolanos',
    inmueble: 'Invertir en un inmueble',
    empresa: 'Invertir en mi empresa',
    independiente: 'Profesional independiente',
    proyecto: 'Servicios, obra o labor',
    conyuge: 'Cónyuge colombiano/a',
    companero: 'Compañero/a permanente',
    padre_madre: 'Padre o madre de colombiano',
    beneficiario: 'Beneficiario de una visa',
    venezolano: 'Venezolano/a sin PPT',
    excolombiano: 'Excolombiano/a',
    judicial: 'Proceso judicial o administrativo',
    menos2: 'Menos de 2 años',
    '2a3': 'Entre 2 y 3 años',
    '3a5': 'Entre 3 y 5 años',
    '5mas': '5 años o más',
    renovar: 'Renovar mi residencia',
    vencida: 'Mi residencia venció',
    duda: 'Tengo dudas sobre mi residencia',
    m_pensionado: 'Visa de Pensionado (M)',
    m_inversionista: 'Visa de Inversionista (M)',
    m_socio: 'Visa de Socio o Propietario (M)',
    m_trabajador: 'Visa de Trabajador (M)',
    m_profesional: 'Visa de Profesional Independiente (M)',
    m_conyuge: 'Visa de Cónyuge (M)',
    m_companero: 'Visa de Compañero Permanente (M)',
    m_padre_madre: 'Visa de Padre o Madre de Colombiano (M)',
    m_mercosur: 'Visa Mercosur (M)',
    m_otra: 'Otra visa M / no estoy seguro'
  };

  const state = {
    answers: {},
    trail: [],
    altKey: null,
    lastResult: null
  };

  const quizBody = document.getElementById('quiz-body');
  const progressLabel = document.getElementById('progress-label');
  const progressBar = document.getElementById('progress-bar');
  const progressTrack = document.getElementById('progress-track');
  const restartBtn = document.getElementById('restart');
  const bookingDialog = document.getElementById('booking-dialog');

  function escapeHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function getQuestion(field) {
    return QUESTIONS[field] || null;
  }

  function getNextQuestion() {
    const a = state.answers;
    if (!a.situation) return QUESTIONS.situation;
    if (a.situation === 'v_temp') return a.tempType ? null : QUESTIONS.temp;
    if (a.situation === 'has_m') {
      if (!a.mType) return QUESTIONS.mType;
      if (a.mType === 'm_otra') return null;
      return a.mTime ? null : QUESTIONS.mTime;
    }
    if (a.situation === 'has_r') return a.rNeed ? null : QUESTIONS.rNeed;
    if (!a.purpose) return QUESTIONS.purpose;
    if (a.purpose === 'invertir' && !a.investType) return QUESTIONS.investType;
    if (a.purpose === 'trabajar' && !a.workType) return QUESTIONS.workType;
    if (a.purpose === 'familia' && !a.familyType) return QUESTIONS.familyType;
    if (a.purpose === 'especial' && !a.specialType) return QUESTIONS.specialType;
    return null;
  }

  function totalStepsForCurrent() {
    const a = state.answers;
    if (!a.situation) return 3;
    if (a.situation === 'has_m') return 3;
    if (['v_temp', 'has_r'].includes(a.situation)) return 2;
    if (!a.purpose) return 3;
    if (['invertir', 'trabajar', 'familia', 'especial'].includes(a.purpose)) return 3;
    return 2;
  }

  function summaryChips() {
    const a = state.answers;
    const fields = ['situation', 'purpose', 'tempType', 'investType', 'workType', 'familyType', 'specialType', 'mType', 'mTime', 'rNeed'];
    const chips = [];
    fields.forEach(function (field) {
      const val = a[field];
      if (!val) return;
      const label = ANSWER_LABELS[val];
      if (!label) return;
      chips.push('<span class="summary-chip"><b>' + escapeHtml(label) + '</b></span>');
    });
    return chips.join('');
  }

  function precursorFor() {
    const sit = state.answers.situation;
    if (sit === 'no_visa') {
      return {
        title: 'Hoy puedes estar hasta 6 meses sin visa',
        text: 'Si tu país está exento, es un permiso de turismo (o su prórroga), según tu nacionalidad. No es residencia ni acumula para la R. Si quieres quedarte más tiempo, tu ruta empieza con esta visa:'
      };
    }
    if (sit === 'abroad') {
      return {
        title: 'Puedes venir sin visa por turismo',
        text: 'Si tu nacionalidad está exenta, puedes entrar por una estadía corta (normalmente 90 días, prorrogables hasta 180 días al año). Eso no es residencia ni acumula para la R. Para venir a vivir, tu ruta empieza con esta visa:'
      };
    }
    return null;
  }

  function routeResult(routeKey, extra) {
    return Object.assign({
      routeKey: routeKey,
      altKey: null,
      buyable: true,
      precursor: precursorFor(),
      headline: 'Tu ruta probable empieza con la ' + ROUTES[routeKey].name,
      intro: 'Según lo que nos contaste, esta es la visa que mejor encaja con tu plan. Puede haber más de una opción: en la consulta lo confirmamos.',
      note: 'Tu situación puede tener matices. Esta orientación no reemplaza la revisión de tu caso.'
    }, extra || {});
  }

  function consultOnly(extra) {
    return Object.assign({
      routeKey: null,
      altKey: null,
      consultOnly: true,
      precursor: precursorFor(),
      headline: 'No tienes que saberlo todo todavía',
      intro: 'No pasa nada si todavía no sabes qué visa te corresponde. En una consulta revisamos tu situación, tu tiempo en Colombia y tus opciones reales, sin que tengas que decidir antes.',
      note: 'Una conversación de una hora suele aclarar lo que horas de búsquedas no aclaran.'
    }, extra || {});
  }

  function renewalRouteView(base, years) {
    return Object.assign({}, base, {
      name: 'Renovación de ' + base.name,
      tagline: 'Para renovar tu ' + base.name + ' y mantener tu estancia legal y tu tiempo hacia la Residencia.',
      gives: [
        'Mantiene tu estancia legal en Colombia y tu cédula vigente.',
        'Conserva la continuidad de tus años como titular de esta visa M.',
        'La nueva vigencia depende de la decisión de la autoridad.'
      ],
      residencyTitle: 'Aún no cumples el tiempo para la R',
      residencyText: 'Con la ' + base.name + ' necesitas ' + years + ' años como titular para solicitar la Residente (R). Al renovar, ese tiempo sigue contando.',
      residencyClass: 'residency-var',
      steps: [
        'Revisamos las fechas de tu visa actual y tu continuidad en Colombia.',
        'Preparamos la solicitud de renovación con documentos actualizados.',
        'Radicamos en SITAC y acompañamos hasta la nueva visa y tu cédula.'
      ]
    });
  }

  function buildResult() {
    const a = state.answers;
    const sit = a.situation;

    if (sit === 'v_temp') {
      const map = {
        nomada: {
          headline: 'Tu visa actual ya te da estancia legal. Ahora pensemos qué sigue.',
          intro: 'La Visa de Nómada Digital es un permiso de visitante: te permite vivir en Colombia mientras trabajas para el exterior, pero no acumula hacia la residencia. Si quieres quedarte a largo plazo, conviene planear el paso a una visa M desde ahora.',
          note: 'No necesitas cambiarla hoy. Primero entendamos cuándo y cómo te conviene hacer el siguiente movimiento.'
        },
        estudiante: {
          headline: 'Tu visa de estudiante es tu base. Si quieres quedarte más tiempo, hay que planear el siguiente paso.',
          intro: 'La Visa de Estudiante es un permiso temporal que no acumula hacia la R. Si después de tus estudios quieres seguir en Colombia, necesitarás otra visa que sí te permita quedarte.',
          note: 'Podemos revisar tu caso antes de que tu visa actual esté por vencer.'
        },
        servicios: {
          headline: 'Tu visa de servicios te da una estadía temporal. Veamos cómo seguir si quieres quedarte.',
          intro: 'Esta visa V es para un proyecto o servicio puntual y no acumula hacia la residencia. Si tu plan es quedarte a largo plazo, revisamos qué visa M puede encajar contigo.',
          note: 'Si tu contrato se extiende o cambia, hay que revisar la estrategia antes de que venza la visa.'
        },
        religioso: {
          headline: 'Tu visa religiosa te da una base temporal. Si quieres quedarte a largo plazo, hay que planearlo.',
          intro: 'La Visa de Religioso es tipo V y no acumula hacia la R. Si tu proyecto en Colombia continúa, revisamos alternativas y tiempos.',
          note: 'Cada caso depende de la entidad patrocinadora y del tiempo que quieras quedarte.'
        },
        visitante_ve: {
          headline: 'Tu caso merece una revisión particular antes de dar el siguiente paso.',
          intro: 'El plazo de la Visa de Visitante Especial para venezolanos sin PPT venció el 4 de diciembre de 2026. Antes de pensar en una visa nueva, revisemos qué alternativas reales tienes hoy.',
          note: 'No pagues tasas ni inicies trámites sin confirmar primero si existe una ruta vigente.'
        },
        otra: {
          consultOnly: true,
          headline: 'Revisemos tu visa actual juntos',
          intro: 'Tienes una visa temporal, pero no estás seguro de cuál es o tu caso tiene particularidades. Antes de recomendarte un próximo paso, necesitamos entender qué permiso tienes hoy.',
          note: 'En la consulta revisamos tu visa actual y las opciones que sí te permitirían quedarte.'
        }
      };
      const info = map[a.tempType] || map.otra;
      if (info.consultOnly) return consultOnly({ headline: info.headline, intro: info.intro, note: info.note, precursor: null });
      const key = a.tempType === 'otra' ? null : a.tempType;
      if (!key) return consultOnly({ precursor: null });
      const route = ROUTES[key];
      return routeResult(key, {
        buyable: false,
        headline: info.headline,
        intro: info.intro,
        note: info.note,
        routeKey: key,
        precursor: null
      });
    }

    if (sit === 'has_m') {
      const info = M_VISA_INFO[a.mType];
      if (!info || !info.routeKey) {
        return consultOnly({
          precursor: null,
          headline: 'Revisemos qué visa M tienes',
          intro: 'Tienes una visa de Migrante, pero no estás seguro de cuál es o tu caso tiene particularidades. Antes de recomendarte un siguiente paso, necesitamos confirmar qué visa M tienes y sus fechas.',
          note: 'En la consulta revisamos tu visa actual, tu tiempo y si ya puedes pasar a la R o renovar la misma visa.'
        });
      }
      const base = ROUTES[info.routeKey];
      const years = info.years;
      if (a.mTime === 'nose') {
        return consultOnly({
          precursor: null,
          headline: 'Revisemos tu tiempo exacto con la ' + base.name,
          intro: 'Con la ' + base.name + ' necesitas ' + years + ' años como titular para solicitar la Residente (R). Como no tienes la fecha exacta, en la consulta revisamos tu historial y te decimos si ya puedes solicitar la R o si tienes que renovar la misma visa.',
          note: 'No necesitas recordar todas las fechas: con tu pasaporte y tu cédula podemos reconstruir tu línea de tiempo.'
        });
      }
      const timeRank = { menos2: 0, '2a3': 2, '3a5': 3, '5mas': 5 }[a.mTime] || 0;
      const qualifies = timeRank >= years;
      if (qualifies) {
        return routeResult('r_acumulacion', {
          buyable: true,
          headline: 'Ya puedes pasar a la Residente (R)',
          intro: 'Con al menos ' + years + ' años como titular de tu ' + base.name + ' ya cumples el tiempo para solicitar la Visa de Residente (R) por tiempo acumulado. Confirmamos que tu historial sea continuo y que tu visa M acumule para la R.',
          precursor: null,
          note: 'La residencia no se pide solo por cumplir años: importa la continuidad y el tipo de visa con el que contabas.'
        });
      }
      if (info.routeKey === 'mercosur') {
        return routeResult('mercosur', {
          buyable: false,
          routeBadge: 'Caso especial',
          offerKicker: 'Planifica el paso a la Residente',
          consultFees: 'Revisamos tus fechas y alternativas para llegar a los 2 años y solicitar la Residente sin vacíos. La consulta de $80 USD se abona si contratas el servicio.',
          consultNote: 'La Visa Mercosur no se renueva: planificamos el empalme con la R desde ahora.',
          headline: 'Tu Visa Mercosur no se renueva: el siguiente paso es la Residente (R)',
          intro: 'La Visa Mercosur se otorga una sola vez por 2 años. Cuando cumplas esos 2 años, puedes solicitar la Residente (R) por tiempo acumulado. Si tu visa está por vencer antes de ese plazo, en la consulta revisamos alternativas para cubrir el tiempo que falta.',
          precursor: null,
          note: 'No hay renovación de Mercosur: planificamos el paso a la R desde el día uno.'
        });
      }
      return routeResult(info.routeKey, {
        buyable: false,
        routeView: renewalRouteView(base, years),
        routeBadge: 'Tu siguiente paso',
        offerKicker: 'Renovar la misma visa',
        consultFees: 'Revisamos las fechas de tu visa, tu continuidad y los documentos para solicitar la renovación. La consulta de $80 USD se abona si contratas el servicio.',
        consultNote: 'La renovación no es automática: se solicita con documentos actualizados antes del vencimiento.',
        headline: 'Te toca renovar tu ' + base.name + ' (M)',
        intro: 'Llevas menos de ' + years + ' años con tu ' + base.name + '. Para solicitar la Residente (R) necesitas ' + years + ' años como titular de esta visa M. Mientras tanto, tienes que renovar la misma visa para mantener tu estancia legal y que tus años sigan contando.',
        precursor: null,
        note: info.note || 'Confirmamos tus fechas y documentos en la consulta antes de radicar.'
      });
    }

    if (sit === 'has_r') {
      const info = {
        renovar: {
          buyable: true,
          headline: 'Tu ruta es el Traspaso de tu Visa R',
          intro: 'Cuando tu residencia se acerca a su vencimiento, el traspaso permite actualizarla sin empezar de cero. Antes de iniciar revisamos tu visa, tus movimientos migratorios y que no te hayas alejado más de 2 años de Colombia.'
        },
        vencida: {
          buyable: false,
          headline: 'Antes de iniciar, revisemos si tu traspaso es viable',
          intro: 'Si tu residencia venció o estuviste fuera de Colombia un tiempo, primero hay que revisar tu caso con calma. Si el traspaso no es viable, te lo decimos antes de que pagues tasas.'
        },
        duda: {
          buyable: false,
          headline: 'Revisemos juntos tu renovación',
          intro: 'No tienes que entender solo esta etapa. En la consulta vemos las fechas de tu residencia y qué pasos siguen para mantenerla vigente.'
        }
      }[a.rNeed];
      return routeResult('r_traspaso', {
        buyable: info.buyable,
        headline: info.headline,
        intro: info.intro,
        precursor: null,
        note: 'El traspaso de la R también implica actualizar tu cédula de extranjería.'
      });
    }

    // No visa / abroad / unsure: route by purpose
    const purpose = a.purpose;
    if (purpose === 'remoto') return routeResult('nomada');
    if (purpose === 'pension') return routeResult('pensionado');
    if (purpose === 'rentas') {
      return routeResult('rentista', {
        note: 'La Visa de Rentista no acumula hacia la residencia. Si tu objetivo es quedarte a largo plazo, revisamos alternativas en tu consulta.'
      });
    }
    if (purpose === 'estudiar') {
      return routeResult('estudiante', {
        note: 'La Visa de Estudiante no acumula hacia la residencia. Si quieres quedarte después de estudiar, hay que planear el siguiente paso.'
      });
    }
    if (purpose === 'mercosur') return routeResult('mercosur');
    if (purpose === 'invertir') {
      if (a.investType === 'empresa') return routeResult('socio');
      if (a.investType === 'inmueble') return routeResult('inversionista');
      return routeResult('inversionista', {
        altKey: 'socio',
        headline: 'Tu ruta probable es la Visa de Inversionista',
        intro: 'Si inviertes en un inmueble o en inversión directa, esta es la visa que suele encajar. Si tu idea es invertir en tu propia empresa, la ruta cambia a Socio o Propietario.'
      });
    }
    if (purpose === 'trabajar') {
      if (a.workType === 'independiente') return routeResult('profesional');
      if (a.workType === 'proyecto') return routeResult('servicios');
      if (a.workType === 'empresa') return routeResult('trabajador');
      return routeResult('trabajador', {
        altKey: 'profesional',
        headline: 'Tu ruta probable es la Visa de Trabajador',
        intro: 'Si tienes un contrato con una empresa colombiana, esta es la visa que suele encajar. Si vas a trabajar por tu cuenta, la opción más cercana es Profesional Independiente.'
      });
    }
    if (purpose === 'familia') {
      if (a.familyType === 'conyuge') return routeResult('conyuge');
      if (a.familyType === 'companero') return routeResult('companero');
      if (a.familyType === 'padre_madre') return routeResult('padre_madre');
      if (a.familyType === 'beneficiario') return routeResult('beneficiario');
      return consultOnly({
        headline: 'Tu caso familiar necesita una revisión particular',
        intro: 'Cada vínculo familiar tiene requisitos y tiempos distintos. En la consulta revisamos tu situación concreta para identificar qué visa te corresponde y cuál es el mejor punto de partida.',
        note: 'No necesitas tener todos los documentos listos para la consulta.'
      });
    }
    if (purpose === 'especial') {
      if (a.specialType === 'excolombiano') return routeResult('excolombiano');
      if (a.specialType === 'judicial') return routeResult('procesos');
      if (a.specialType === 'venezolano') {
        return routeResult('visitante_ve', {
          buyable: false,
          headline: 'Tu caso necesita una revisión particular',
          intro: 'El plazo de la Visa de Visitante Especial para venezolanos sin PPT venció el 4 de diciembre de 2026. Antes de pensar en una visa nueva, revisemos qué alternativas reales tienes hoy.',
          note: 'No inicies pagos ni trámites sin confirmar primero si existe una ruta vigente para tu situación.'
        });
      }
      return consultOnly({ precursor: precursorFor() });
    }
    return consultOnly({ precursor: precursorFor() });
  }

  function renderProgress(isResult, totalSteps) {
    const done = state.trail.length;
    const progress = isResult ? 100 : Math.max(8, Math.round((done / Math.max(1, totalSteps)) * 100));
    progressBar.style.width = progress + '%';
    progressTrack.setAttribute('aria-valuenow', String(progress));
    if (isResult) progressLabel.textContent = 'Tu ruta está lista';
    else progressLabel.textContent = 'Paso ' + Math.min(done + 1, totalSteps) + ' de ' + totalSteps;
    restartBtn.hidden = state.trail.length === 0 && !isResult;
  }

  function renderQuestion(question) {
    const optionsHtml = question.options.map(function (o) {
      return '<button type="button" class="option-card" data-value="' + escapeHtml(o.value) + '" data-field="' + escapeHtml(question.field) + '">' +
        '<span class="option-marker" aria-hidden="true"></span>' +
        '<span class="option-text">' +
          '<span class="option-title">' + escapeHtml(o.title) + '</span>' +
          (o.desc ? '<span class="option-desc">' + escapeHtml(o.desc) + '</span>' : '') +
        '</span>' +
      '</button>';
    }).join('');
    quizBody.innerHTML =
      '<div class="question-head">' +
        (question.kicker ? '<p class="q-kicker">' + escapeHtml(question.kicker) + '</p>' : '') +
        '<h3 class="q-title">' + escapeHtml(question.title) + '</h3>' +
        (question.help ? '<p class="q-help">' + escapeHtml(question.help) + '</p>' : '') +
      '</div>' +
      '<div class="options-grid' + (question.twoCol ? ' two-col' : '') + '">' + optionsHtml + '</div>' +
      '<div class="quiz-actions">' +
        (state.trail.length ? '<button type="button" class="back-btn" data-action="back">← Volver a la pregunta anterior</button>' : '<span></span>') +
        '<p class="quiz-hint">Elige una opción para seguir.</p>' +
      '</div>';
  }

  function routeCardHtml(route, result) {
    const softKicker = result.offerKicker || 'Tu siguiente paso';
    const softFees = result.consultFees || 'Revisamos tu caso, tu visa actual y las opciones reales que tienes para quedarte. La consulta es 100% abonable si contratas tu visa.';
    const softNote = result.consultNote || 'Tu resultado del cuestionario se incluye para revisarlo con Camila.';
    const offerHtml = result.buyable
      ? '<div class="offer-box">' +
          '<p class="offer-kicker">' + escapeHtml(result.offerKicker || 'Tu siguiente paso con esta visa') + '</p>' +
          '<div class="offer-price"><strong>' + escapeHtml(route.price) + '</strong><span>honorarios fijos</span></div>' +
          '<p class="offer-fees">' + escapeHtml(route.fees) + '</p>' +
          '<div class="offer-actions">' +
            '<button type="button" class="btn btn-gold" data-action="start" data-route="' + escapeHtml(route.key) + '">Quiero empezar esta visa</button>' +
            '<button type="button" class="btn btn-outline offer-outline" data-action="consult" data-route="' + escapeHtml(route.key) + '">Prefiero consultar primero · $80</button>' +
          '</div>' +
          '<p class="offer-note">Consulta de $80 USD, 100% abonable si contratas tu visa. Tu resultado del cuestionario se incluye para revisarlo en la consulta.</p>' +
        '</div>'
      : '<div class="offer-box offer-box-soft">' +
          '<p class="offer-kicker">' + escapeHtml(softKicker) + '</p>' +
          '<div class="offer-price"><strong>$80 USD</strong><span>consulta migratoria</span></div>' +
          '<p class="offer-fees">' + escapeHtml(softFees) + '</p>' +
          '<div class="offer-actions">' +
            '<button type="button" class="btn btn-gold" data-action="consult" data-route="' + escapeHtml(route.key) + '">Reservar mi consulta</button>' +
          '</div>' +
          '<p class="offer-note">' + escapeHtml(softNote) + '</p>' +
        '</div>';

    let altHtml = '';
    if (result.altKey && ROUTES[result.altKey]) {
      const alt = ROUTES[result.altKey];
      altHtml = '<div class="alt-route">' +
        '<span><strong>También podría encajar contigo:</strong> ' + escapeHtml(alt.name) + '.</span>' +
        '<button type="button" class="alt-switch" data-switch-route="' + escapeHtml(alt.key) + '">Ver esa opción</button>' +
      '</div>';
    }

    return '<div class="route-card">' +
      '<div class="route-card-head">' +
        '<div class="route-badge-row">' +
          '<span class="badge ' + escapeHtml(route.typeClass) + '">' + escapeHtml(route.type) + '</span>' +
          '<span class="badge badge-gold">' + escapeHtml(result.routeBadge || 'Ruta probable') + '</span>' +
        '</div>' +
        '<h4 class="route-name">' + escapeHtml(route.name) + '</h4>' +
        '<p class="route-tagline">' + escapeHtml(route.tagline) + '</p>' +
      '</div>' +
      '<div class="route-body">' +
        '<div class="route-block">' +
          '<h4>Qué te da</h4>' +
          '<ul class="route-list">' + route.gives.map(function (x) { return '<li>' + escapeHtml(x) + '</li>'; }).join('') + '</ul>' +
        '</div>' +
        '<div class="route-block">' +
          '<div class="residency-box ' + escapeHtml(route.residencyClass) + '">' +
            '<strong>' + escapeHtml(route.residencyTitle) + '</strong>' +
            escapeHtml(route.residencyText) +
          '</div>' +
        '</div>' +
        '<div class="route-block">' +
          '<h4>Qué sigue</h4>' +
          '<ol class="steps-list">' + route.steps.map(function (x) { return '<li>' + escapeHtml(x) + '</li>'; }).join('') + '</ol>' +
        '</div>' +
        offerHtml +
        altHtml +
      '</div>' +
    '</div>';
  }

  function consultOnlyHtml(result) {
    return '<div class="route-card">' +
      '<div class="route-card-head">' +
        '<div class="route-badge-row"><span class="badge badge-gold">Orientación personalizada</span></div>' +
        '<h4 class="route-name">' + escapeHtml(result.headline) + '</h4>' +
        '<p class="route-tagline">' + escapeHtml(result.intro) + '</p>' +
      '</div>' +
      '<div class="route-body">' +
        '<div class="route-block">' +
          '<h4>Qué revisamos en tu consulta</h4>' +
          '<ul class="route-list">' +
            '<li>Tu situación actual en Colombia y tu nacionalidad.</li>' +
            '<li>Qué permisos tienes o has tenido, con fechas y continuidad.</li>' +
            '<li>Cuáles rutas reales existen para tu caso y cuáles no.</li>' +
            '<li>Cuál es el siguiente paso y qué documentos necesitas.</li>' +
          '</ul>' +
        '</div>' +
        '<div class="offer-box offer-box-soft">' +
          '<p class="offer-kicker">Consulta migratoria estratégica</p>' +
          '<div class="offer-price"><strong>$80 USD</strong><span>1 hora con Camila</span></div>' +
          '<p class="offer-fees">100% abonable si contratas tu visa. Sin compromiso de contratar y sin necesidad de tener todo claro antes de la llamada.</p>' +
          '<div class="offer-actions">' +
            '<button type="button" class="btn btn-gold" data-action="consult" data-route="">Reservar mi consulta</button>' +
          '</div>' +
          (result.note ? '<p class="offer-note">' + escapeHtml(result.note) + '</p>' : '') +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function renderResult(result) {
    let activeResult = Object.assign({}, result);
    if (state.altKey && ROUTES[state.altKey]) {
      const alt = ROUTES[state.altKey];
      activeResult = Object.assign({}, activeResult, {
        routeKey: alt.key,
        altKey: null,
        routeView: null,
        buyable: true,
        headline: 'También puede encajar contigo: ' + alt.name,
        intro: alt.tagline,
        note: 'Cambiamos a esta opción porque encaja con tu situación. Si tienes dudas, la consulta sirve para comparar las dos.'
      });
    }
    const route = activeResult.routeView || (activeResult.routeKey ? ROUTES[activeResult.routeKey] : null);
    state.lastResult = activeResult;

    const precursorHtml = activeResult.precursor
      ? '<div class="precursor-box">' +
          '<span class="precursor-icon" aria-hidden="true">i</span>' +
          '<div><strong>' + escapeHtml(activeResult.precursor.title) + '</strong>' + escapeHtml(activeResult.precursor.text) + '</div>' +
        '</div>'
      : '';

    const mainHtml = activeResult.consultOnly || !route
      ? consultOnlyHtml(activeResult)
      : routeCardHtml(route, activeResult);

    const consultSide = '<div class="consult-side">' +
      '<img class="small-photo" src="assets/camila-about.jpg" alt="Camila Ocampo">' +
      '<p class="eyebrow" style="margin-bottom:.3rem">¿Quieres revisarlo con Camila?</p>' +
      '<h4>Tu ruta orienta. La consulta te da certeza.</h4>' +
      '<p>En una videollamada de una hora revisamos tu caso, tu tiempo y los documentos para confirmar la mejor ruta.</p>' +
      '<p class="side-price">$80 <small>USD</small></p>' +
      '<button type="button" class="btn btn-navy" data-action="consult" data-route="' + escapeHtml(activeResult.routeKey || '') + '">Reservar mi consulta</button>' +
      '<p class="fine">100% abonable si contratas tu visa. Sin compromiso.</p>' +
    '</div>';

    const saveBox = '<div class="save-box">' +
      '<strong>Guarda tu ruta para tenerla a mano</strong>' +
      '<p>Te enviamos este resumen y los siguientes pasos a tu correo.</p>' +
      '<form class="save-form" data-save-form novalidate>' +
        '<input type="email" name="saveEmail" placeholder="tu@correo.com" aria-label="Tu correo electrónico" required>' +
        '<button type="submit">Enviar</button>' +
      '</form>' +
    '</div>';

    quizBody.innerHTML =
      '<div class="result-top">' + summaryChips() + '</div>' +
      '<div class="result-head">' +
        '<p class="q-kicker">Tu ruta</p>' +
        '<h3>' + escapeHtml(activeResult.headline) + '</h3>' +
        '<p>' + escapeHtml(activeResult.intro) + '</p>' +
      '</div>' +
      precursorHtml +
      '<div class="result-grid">' +
        '<div>' + mainHtml + (activeResult.note && !activeResult.consultOnly ? '<p class="result-note">' + escapeHtml(activeResult.note) + '</p>' : '') + '<p class="result-note">Esta orientación es general y no es una evaluación oficial de elegibilidad. La autoridad migratoria toma la decisión final.</p></div>' +
        '<aside class="result-aside">' + consultSide + saveBox + '</aside>' +
      '</div>';
  }

  function renderQuiz() {
    const question = getNextQuestion();
    if (question) {
      renderQuestion(question);
      renderProgress(false, totalStepsForCurrent());
    } else {
      const result = buildResult();
      renderResult(result);
      renderProgress(true, 3);
    }
  }

  function handleChoose(field, value) {
    state.answers[field] = value;
    state.trail.push({ field: field, value: value });
    state.altKey = null;
    state.lastResult = null;
    renderQuiz();
    const body = document.getElementById('quiz-body');
    if (body && body.scrollIntoView) {
      const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      body.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
    }
  }

  function goBack() {
    const last = state.trail.pop();
    if (!last) return;
    delete state.answers[last.field];
    state.altKey = null;
    state.lastResult = null;
    renderQuiz();
  }

  function resetQuiz() {
    state.answers = {};
    state.trail = [];
    state.altKey = null;
    state.lastResult = null;
    renderQuiz();
    const section = document.getElementById('camino');
    if (section && section.scrollIntoView) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function openBooking() {
    if (!bookingDialog) return;
    if (typeof bookingDialog.showModal === 'function') {
      if (!bookingDialog.open) bookingDialog.showModal();
    } else {
      bookingDialog.setAttribute('open', 'open');
    }
  }

  function closeBooking() {
    if (typeof bookingDialog.close === 'function' && bookingDialog.open) bookingDialog.close();
    else bookingDialog.removeAttribute('open');
  }

  // Events
  if (quizBody) {
    quizBody.addEventListener('click', function (e) {
      const opt = e.target.closest('.option-card');
      if (opt) {
        handleChoose(opt.getAttribute('data-field'), opt.getAttribute('data-value'));
        return;
      }
      const actionEl = e.target.closest('[data-action]');
      if (actionEl) {
        const action = actionEl.getAttribute('data-action');
        if (action === 'back') { goBack(); return; }
        if (action === 'start') { openBooking('start', actionEl.getAttribute('data-route')); return; }
        if (action === 'consult') { openBooking('consult', actionEl.getAttribute('data-route') || (state.lastResult && state.lastResult.routeKey) || ''); return; }
      }
      const switchEl = e.target.closest('[data-switch-route]');
      if (switchEl) {
        state.altKey = switchEl.getAttribute('data-switch-route');
        renderResult(buildResult());
        return;
      }
    });

    quizBody.addEventListener('submit', function (e) {
      const form = e.target.closest('[data-save-form]');
      if (!form) return;
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (!input || !input.value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
        if (input) input.reportValidity();
        return;
      }
      const msg = document.createElement('p');
      msg.className = 'save-success';
      msg.textContent = 'Listo. En la versión real te llegaría este resumen con tu ruta y los siguientes pasos.';
      form.replaceWith(msg);
    });
  }
  if (restartBtn) restartBtn.addEventListener('click', resetQuiz);

  document.querySelectorAll('[data-open-consult]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openBooking();
    });
  });

  document.getElementById('booking-close').addEventListener('click', closeBooking);
  bookingDialog.addEventListener('click', function (e) {
    if (e.target === bookingDialog) closeBooking();
  });

  // Hero form: captura real de leads (SOFI leadsCapture 0.115.17)
  (function () {
    const form = document.getElementById('hero-route-form');
    const success = document.getElementById('hero-form-success');
    const status = document.getElementById('hero-form-status');
    if (!form || !success) return;

    const submitBtn = form.querySelector('button[type="submit"]');
    const submitLabel = submitBtn ? submitBtn.textContent : '';
    const storyField = document.getElementById('hf-story');
    if (storyField) {
      const storyPlaceholder = storyField.getAttribute('placeholder') || '';
      if (storyPlaceholder) {
        storyField.addEventListener('focus', function () {
          storyField.removeAttribute('placeholder');
        });
      }
    }
    const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id'];
    const CLICK_KEYS = ['gclid', 'gbraid', 'wbraid', 'fbclid', 'ttclid', 'msclkid', 'li_fat_id'];
    let submitting = false;

    function newSubmissionId() {
      if (window.crypto && typeof window.crypto.randomUUID === 'function') {
        return window.crypto.randomUUID();
      }
      return 'sub-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12);
    }

    function setHidden(name, value) {
      let el = form.querySelector('input[type="hidden"][name="' + name + '"]');
      if (!el) {
        el = document.createElement('input');
        el.type = 'hidden';
        el.name = name;
        el.setAttribute('data-generated', '1');
        form.appendChild(el);
      }
      el.value = value == null ? '' : String(value);
    }

    function readAttribution() {
      const p = new URLSearchParams(window.location.search);
      const utm = {};
      const clickIds = {};
      UTM_KEYS.forEach(function (k) {
        const v = p.get(k);
        if (v) utm[k] = v.slice(0, 200);
      });
      CLICK_KEYS.forEach(function (k) {
        const v = p.get(k);
        if (v) clickIds[k] = v.slice(0, 300);
      });
      return {
        landing: window.location.pathname || '/',
        url: window.location.href,
        referrer: document.referrer || '',
        utm: utm,
        clickIds: clickIds,
        at: new Date().toISOString()
      };
    }

    function persistAttribution() {
      const current = readAttribution();
      const hasIds = Object.keys(current.utm).length > 0 || Object.keys(current.clickIds).length > 0;
      let first = null;
      let last = null;
      try { first = JSON.parse(window.localStorage.getItem('cp_first_touch') || 'null'); } catch (e) {}
      try { last = JSON.parse(window.localStorage.getItem('cp_last_touch') || 'null'); } catch (e) {}
      if (!first) first = current;
      if (hasIds || !last) last = current;
      try {
        window.localStorage.setItem('cp_first_touch', JSON.stringify(first));
        window.localStorage.setItem('cp_last_touch', JSON.stringify(last));
      } catch (e) {}
      return { first: first, last: last };
    }

    const attribution = persistAttribution();
    const submissionInput = form.querySelector('input[name="submissionId"]');
    if (submissionInput) submissionInput.value = newSubmissionId();
    const isLocalTest = /^http:$/.test(window.location.protocol) && /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname);

    function prepareLeadFields() {
      setHidden('referrer', document.referrer || '');
      if (isLocalTest) {
        setHidden('redirect', window.location.origin + window.location.pathname + '#formulario');
      }
      setHidden('submissionId', submissionInput && submissionInput.value ? submissionInput.value : newSubmissionId());
      setHidden('firstTouch', JSON.stringify(attribution.first || {}));
      setHidden('lastTouch', JSON.stringify(attribution.last || {}));
      const touch = attribution.last || attribution.first || { utm: {}, clickIds: {} };
      UTM_KEYS.forEach(function (k) { setHidden(k, (touch.utm && touch.utm[k]) || ''); });
      CLICK_KEYS.forEach(function (k) { setHidden(k, (touch.clickIds && touch.clickIds[k]) || ''); });

      const storyEl = document.getElementById('hf-story');
      const story = storyEl ? storyEl.value.trim().slice(0, 1800) : '';
      const meta = {
        pageVariant: 'colombian-residency-v1',
        formVariant: 'hero',
        formId: 'colombian-residency-hero',
        heroDetalle: story,
        submittedAt: new Date().toISOString()
      };
      setHidden('meta', JSON.stringify(meta));
    }

    function showStatus(message) {
      if (status) status.textContent = message || '';
    }

    function showSuccess() {
      form.style.display = 'none';
      success.hidden = false;
      showStatus('');
    }

    function errorMessage(code) {
      return ({
        correo: 'Check your email: it does not look like a valid address. Please correct it and try again.',
        producto: 'We could not identify the selected service. Reload the page and try again.',
        consentimiento: 'Please tick the consent box so we can reply to you.',
        limite: 'The information sent is too long. Please shorten it and try again.',
        datos: 'Please check the form details and try again.',
        server: 'We could not save your details right now. Please try again in a few minutes.'
      })[code] || 'We could not save your details. Please try again in a few minutes.';
    }

    const params = new URLSearchParams(window.location.search);
    if (params.get('lead') === 'ok' && params.get('form') !== 'ruta') {
      showSuccess();
    } else if (params.get('error')) {
      const code = params.get('error');
      showStatus(errorMessage(code));
      if (code === 'correo') {
        const emailEl = document.getElementById('hf-correo');
        if (emailEl) emailEl.focus();
      } else if (code === 'consentimiento') {
        const consentEl = document.getElementById('hf-consent');
        if (consentEl) consentEl.focus();
      }
    }

    form.addEventListener('submit', function (e) {
      if (submitting) { e.preventDefault(); return; }
      submitting = true;
      prepareLeadFields();
      showStatus('');
      if (submitBtn) {
        submitBtn.setAttribute('aria-busy', 'true');
        submitBtn.textContent = 'Sending…';
      }
    });

    window.addEventListener('pageshow', function (ev) {
      if (!ev.persisted) return;
      submitting = false;
      if (submitBtn) {
        submitBtn.removeAttribute('aria-busy');
        submitBtn.textContent = submitLabel;
      }
      if (submissionInput) submissionInput.value = newSubmissionId();
    });
  })();

  // Floating WhatsApp: aparece a los 4 s o al hacer scroll, como en las landings del sitio.
  (function () {
    const b = document.getElementById('waFloat');
    if (!b) return;
    const show = function () { b.classList.add('show'); };
    setTimeout(show, 4000);
    window.addEventListener('scroll', function () { if (window.scrollY > 400) show(); }, { passive: true });
  })();

  // Selector de ruta por situación (#mapa)
  (function () {
    'use strict';
    const root = document.getElementById('cp-camino-legal');
    if (!root) return;

    const CP_TIEMPO_SOLICITUD = '≈ 30 days documents + ≈ 30 days approval';
    const CP_SOL_R = CP_TIEMPO_SOLICITUD;
    const CP_SOL_NAC = '1 year to 1.5 years.';
    const CP_DUR_V = '6 months to 2 years (depending on the authority).';
    const CP_DUR_M = '1 to 3 years (depending on the authority).';
    const CP_DUR_M_MERCOSUR = '2 years (non-renewable).';
    const CP_DUR_R = '5 years; transferable upon expiry.';
    const CP_DUR_NAC = 'Permanent (does not expire).';
    const CP_NAC_GENERAL = 'After 5 years with a Resident (R) visa (2 years for Spanish nationals, spouses or parents of Colombians; 1 year for Latin American and Caribbean nationals).';
    const CP_NAC_PAREJA = 'After 2 years with a Resident (R) visa (1 year for Latin American and Caribbean nationals).';
    const CP_NAC_MERCOSUR = 'After 1 year with a Resident (R) visa.';

    function cpCostosM() {
      return {
        tasas: [
          { label: 'Study', valor: '$56 USD' },
          { label: 'Issuance (M)', valor: '$279 USD' },
          { label: 'Foreigner ID', valor: '$294.000 COP' }
        ]
      };
    }
    function cpCostosV() {
      return {
        tasas: [
          { label: 'Study', valor: '$56 USD' },
          { label: 'Issuance (V)', valor: '$183 USD' },
          { label: 'Foreigner ID', valor: '$294.000 COP' }
        ]
      };
    }
    function cpCostosR() {
      return {
        tasas: [
          { label: 'Study', valor: '$56 USD' },
          { label: 'Issuance (R)', valor: '$408 USD' },
          { label: 'Foreigner ID', valor: '$294.000 COP' }
        ]
      };
    }
    function cpCostosRangoM() {
      return {
        tasas: [
          { label: 'Study', valor: '$56 USD' },
          { label: 'Issuance (M)', valor: '$279 USD' },
          { label: 'Foreigner ID', valor: '$294.000 COP' }
        ],
        nota: 'Depending on the M visa you choose.'
      };
    }

    function cpPasoR(anios, desc) {
      return {
        badge: 'Step 2 · The key step',
        titulo: 'Resident (R) Visa',
        desc: desc || 'Lets you live legally in Colombia as a resident. It must be transferred every 5 years.',
        requisito: 'After ' + anios + ' years with an M visa',
        solicitud: CP_SOL_R,
        duracion: CP_DUR_R,
        costos: cpCostosR()
      };
    }
    function cpPasoNacionalidad(tiempo, desc) {
      return {
        badge: 'Step 3 · The goal',
        titulo: 'Colombian nationality',
        desc: desc || 'You can apply for nationality; if granted, you get a Colombian passport.',
        requisito: tiempo,
        solicitud: CP_SOL_NAC,
        duracion: CP_DUR_NAC,
        costos: {
          tasas: [
            { label: 'Study and issuance', valor: '$808.558 COP' }
          ]
        }
      };
    }

    const PERFILES = {
      inversionista: {
        titulo: 'Route: Investor or Business Owner',
        status: 'Route to R visa and nationality',
        isAmber: false,
        featuredStep: 1,
        steps: [
          {
            badge: 'Step 1 · First visa',
            titulo: 'Investor or Business Owner M Visa',
            desc: 'Lets you live legally in Colombia by investing in property, through direct investment, or in your own company.',
            solicitud: CP_TIEMPO_SOLICITUD,
            duracion: CP_DUR_M,
            costos: cpCostosM()
          },
          cpPasoR(5),
          cpPasoNacionalidad(CP_NAC_GENERAL)
        ]
      },
      pensionado: {
        titulo: 'Route: Pensioner',
        status: 'Route to R visa and nationality',
        isAmber: false,
        featuredStep: 1,
        steps: [
          {
            badge: 'Step 1 · First visa',
            titulo: 'Pensioner M Visa',
            desc: 'To live in Colombia on your foreign pension, without working locally.',
            solicitud: CP_TIEMPO_SOLICITUD,
            duracion: CP_DUR_M,
            costos: cpCostosM()
          },
          cpPasoR(5),
          cpPasoNacionalidad(CP_NAC_GENERAL)
        ]
      },
      trabajo: {
        titulo: 'Route: Work or Independent',
        status: 'Route to R visa and nationality',
        isAmber: false,
        featuredStep: 1,
        steps: [
          {
            badge: 'Step 1 · First visa',
            titulo: 'Worker or Independent M Visa',
            desc: 'Lets you live and work legally in Colombia with an employment contract or by working independently.',
            solicitud: CP_TIEMPO_SOLICITUD,
            duracion: CP_DUR_M,
            costos: cpCostosM()
          },
          cpPasoR(5),
          cpPasoNacionalidad(CP_NAC_GENERAL)
        ]
      },
      pareja_casados: {
        titulo: 'Route: Colombian Spouse/Partner (Married)',
        status: 'Shortest route · 3 years to R visa',
        isAmber: false,
        featuredStep: 1,
        steps: [
          {
            badge: 'Step 1 · First visa',
            titulo: 'Spouse M Visa',
            desc: 'Lets you live and work legally in Colombia; your marriage to a Colombian shortens the route to R.',
            solicitud: CP_TIEMPO_SOLICITUD,
            duracion: CP_DUR_M,
            costos: cpCostosM()
          },
          cpPasoR(3, 'You can apply after 3 years as the holder of a Spouse M visa. It must be transferred every 5 years.'),
          cpPasoNacionalidad(CP_NAC_PAREJA, 'Your tie to Colombia also reduces the domicile period with an R visa.')
        ]
      },
      pareja_union_libre: {
        titulo: 'Route: Colombian Spouse/Partner (Civil Union)',
        status: 'Route to R visa and nationality',
        isAmber: false,
        featuredStep: 1,
        steps: [
          {
            badge: 'Step 1 · First visa',
            titulo: 'Permanent Partner M Visa',
            desc: 'For couples in a declared civil union who want to live legally in Colombia.',
            solicitud: CP_TIEMPO_SOLICITUD,
            duracion: CP_DUR_M,
            costos: cpCostosM()
          },
          cpPasoR(5, 'After 5 years as the holder of a Permanent Partner M visa, you can apply for R. It must be transferred every 5 years.'),
          cpPasoNacionalidad(CP_NAC_PAREJA, 'Your tie to Colombia also reduces the domicile period with an R visa.')
        ]
      },
      familia: {
        titulo: 'Route: Parent of a Colombian Child',
        status: 'Fast route · 2 years to R visa',
        isAmber: false,
        featuredStep: 1,
        steps: [
          {
            badge: 'Step 1 · First visa',
            titulo: 'Parent M Visa',
            desc: 'Lets you live and work legally in Colombia with your Colombian child.',
            solicitud: CP_TIEMPO_SOLICITUD,
            duracion: CP_DUR_M,
            costos: cpCostosM()
          },
          cpPasoR(2, 'One of the fastest routes: after 2 years with a Parent M visa you can apply for R. It must be transferred every 5 years.'),
          cpPasoNacionalidad(CP_NAC_PAREJA, 'Having a Colombian child also reduces the domicile period with an R visa.')
        ]
      },
      nomada: {
        titulo: 'Route: Digital Nomad (V Visa)',
        status: 'Temporary visa · does not count toward R visa',
        isAmber: true,
        featuredStep: 1,
        dashedStep: 2,
        steps: [
          {
            badge: 'Step 1 · Your current visa',
            titulo: 'Digital Nomad V Visa',
            desc: 'Lets you live in Colombia while working remotely for clients or companies abroad.',
            regla: 'Usually granted no more than 2 times (with exceptions) and does not count toward the R visa.',
            solicitud: CP_TIEMPO_SOLICITUD,
            duracion: CP_DUR_V,
            costos: cpCostosV()
          },
          {
            badge: 'Step 2 · Required change',
            titulo: 'Move to an M visa to accumulate time',
            desc: 'The V visa does not add years toward R. To stay long term, you must switch to an M visa that accumulates time. Examples: Spouse or Permanent Partner visa (if you have a Colombian partner), Parent of a Colombian, Investor, Business Owner, Worker, Independent Professional or Pensioner.',
            hint: 'E.g.: Colombian partner (marriage or civil union), Colombian child, investment or company, work or pension.',
            solicitud: CP_TIEMPO_SOLICITUD,
            duracion: CP_DUR_M,
            costos: cpCostosRangoM()
          },
          cpPasoR('2, 3 or 5', 'Once you have held your M visa for the required time (2, 3 or 5 years depending on the type), you can apply for the R visa. It must be transferred every 5 years.'),
          cpPasoNacionalidad(CP_NAC_GENERAL)
        ]
      },
      rentista: {
        titulo: 'Route: Rentista (V Visa)',
        status: 'Temporary visa · does not count toward R visa',
        isAmber: true,
        featuredStep: 1,
        dashedStep: 2,
        steps: [
          {
            badge: 'Step 1 · Your current visa',
            titulo: 'Rentista V Visa',
            desc: 'To live in Colombia on passive income: rent, dividends, annuities or investments.',
            regla: 'Usually granted no more than 2 times (with exceptions) and does not count toward the R visa.',
            solicitud: CP_TIEMPO_SOLICITUD,
            duracion: CP_DUR_V,
            costos: cpCostosV()
          },
          {
            badge: 'Step 2 · Required change',
            titulo: 'Move to an M visa to accumulate time',
            desc: 'The Rentista visa does not add years toward R. To stay long term, you must switch to an M visa that accumulates time. Examples: Spouse or Permanent Partner visa (if you have a Colombian partner), Parent of a Colombian, Investor, Business Owner, Worker, Independent Professional or Pensioner.',
            hint: 'E.g.: Colombian partner (marriage or civil union), Colombian child, investment or company, work or pension.',
            solicitud: CP_TIEMPO_SOLICITUD,
            duracion: CP_DUR_M,
            costos: cpCostosRangoM()
          },
          cpPasoR('2, 3 or 5', 'Once you have held your M visa for the required time (2, 3 or 5 years depending on the type), you can apply for the R visa. It must be transferred every 5 years.'),
          cpPasoNacionalidad(CP_NAC_GENERAL)
        ]
      },
      mercosur: {
        titulo: 'Fast route: Mercosur Citizen',
        status: 'Fast route · 2 years to R visa',
        isAmber: false,
        featuredStep: 1,
        steps: [
          {
            badge: 'Step 1 · First visa',
            titulo: 'Mercosur M Visa',
            desc: 'Granted for 2 years to citizens of Mercosur countries and not renewable: your next step is directly the R visa.',
            solicitud: CP_TIEMPO_SOLICITUD,
            duracion: CP_DUR_M_MERCOSUR,
            costos: cpCostosM()
          },
          cpPasoR(2, 'After 2 years with your Mercosur visa, you can apply for the R visa. It must be transferred every 5 years.'),
          cpPasoNacionalidad(CP_NAC_MERCOSUR, 'As a Latin American national by birth, you qualify for the shortest R-visa domicile period.')
        ]
      },
      estudiante: {
        titulo: 'Route: Student (V Visa)',
        status: 'Temporary visa · does not count toward R visa',
        isAmber: true,
        featuredStep: 1,
        dashedStep: 2,
        steps: [
          {
            badge: 'Step 1 · Your current visa',
            titulo: 'Student V Visa',
            desc: 'To study in Colombia in an academic program. Validity depends on the program and on the authority’s decision.',
            regla: 'Usually granted no more than 2 times (with exceptions) and does not count toward the R visa.',
            solicitud: CP_TIEMPO_SOLICITUD,
            duracion: 'Depending on the program and the authority’s decision.',
            costos: cpCostosV()
          },
          {
            badge: 'Step 2 · Required change',
            titulo: 'Move to an M visa to accumulate time',
            desc: 'The V visa does not add years toward R. To stay long term, you must switch to an M visa that accumulates time. Examples: Spouse or Permanent Partner visa (if you have a Colombian partner), Parent of a Colombian, Investor, Business Owner, Worker, Independent Professional or Pensioner.',
            hint: 'E.g.: Colombian partner (marriage or civil union), Colombian child, investment or company, work or pension.',
            solicitud: CP_TIEMPO_SOLICITUD,
            duracion: CP_DUR_M,
            costos: cpCostosRangoM()
          },
          cpPasoR('2, 3 or 5', 'Once you have held your M visa for the required time (2, 3 or 5 years depending on the type), you can apply for the R visa. It must be transferred every 5 years.'),
          cpPasoNacionalidad(CP_NAC_GENERAL)
        ]
      },
      sin_visa: {
        titulo: 'Route: Stay up to 6 months a year',
        status: 'Temporary stay · does not count toward R visa',
        isAmber: true,
        featuredStep: 1,
        aviso: 'The 6 months reset on January 1 each year. This route does not count toward the R visa.',
        steps: [
          {
            badge: 'Step 1 · Enter or apply for a tourist visa',
            titulo: 'Enter visa-free or apply for a tourist visa',
            desc: 'If your country is exempt (most of the Americas, Europe, Japan, Australia and a few others), you enter without a visa. If not, you apply for a tourist visa. In both cases the initial permit lasts 3 months.',
            hint: 'Does your country need a tourist visa? <a href="https://www.abogadosdemigracion.com.co/sala-de-prensa/guia-completa-de-la-visa-de-turismo-para-colombia-2026-requisitos-costos-y-proceso" target="_blank" rel="noopener">Check this guide</a>.',
            duracion: '3 months.',
            costos: {
              tasas: [
                { label: 'If your country is exempt', valor: '$0 USD' },
                { label: 'Tourist visa: study', valor: '$56 USD' },
                { label: 'Tourist visa: issuance', valor: '$82 USD' }
              ]
            }
          },
          {
            badge: 'Step 2 · Extension',
            titulo: 'Apply for a 3-month extension',
            desc: 'Before your initial permit expires, you apply for an extension to complete up to 6 months in the year. The route ends there.',
            duracion: '3 additional months (up to 6 months per year).',
            costos: {
              tasas: [
                { label: 'Permanence Extension (PTP)', valor: '$150.000 COP' }
              ]
            }
          }
        ]
      }
    };

    const CP_REQUISITOS = {
      'Investor or Business Owner M Visa': [
        'BanRep registration of direct investment in your name over 650 SMLMV (≈ <span data-cop="1253034900">$358,625 USD</span>), or property title certificate (in your name only) for at least 350 SMLMV (≈ <span data-cop="674711100">$193,106 USD</span>) + BanRep purchase registration.',
        '3 months of bank statements proving sufficient funds to stay in the country.',
        'Proof that the investment is maintained if you have held this visa before.',
        'Health coverage in Colombia: accidents, illness, hospitalization and repatriation during your stay.'
      ],
      'Pensioner M Visa': [
        'Pension certificate for ≥ 3 minimum monthly wages (≈ <span data-cop="5783238">$1,655 USD</span>/month), issued less than 3 months ago by the competent authority or your consulate, apostilled and translated if applicable.',
        'Criminal background certificate from the country where you lived for the last 3 years, apostilled and officially translated.',
        'Medical certificate of physical and psychological fitness, issued by a Colombian authority or by your country’s authority.',
        'Health coverage in Colombia: insurance covering accidents, illness, hospitalization and repatriation during your stay.'
      ],
      'Worker or Independent M Visa': [
        'Contract summary in the official Foreign Ministry format, with clear start and end dates (we recommend indefinite, conditioned on the visa).',
        'Motivation letter from the legal representative: your qualifications, role, experience and why the position cannot be filled by a Colombian.',
        'Company bank statements (6 months) with a monthly average ≥ 100 SMLMV (≈ <span data-cop="192774600">$55,173 USD</span>/month).',
        'Apostilled university degree (or experience certificates) and, if your profession is regulated, the professional council license.'
      ],
      'Spouse M Visa': [
        'Colombian civil marriage certificate (both sides), certified copy of the original, issued less than 3 months ago.',
        'Colombian ID of your Colombian spouse.',
        'Proof of a genuine relationship: 4 to 8 dated photos taken on different occasions + social media and chat screenshots.',
        'Life together: tickets, hotel reservations, transfers, joint accounts or contracts.',
        'Motivation letter signed by your Colombian spouse, based on the facts of your relationship.',
        'Authenticated special power of attorney signed by your spouse authorizing you to apply for the visa.',
        'Migration records for both of you, issued by Migración Colombia.',
        'Married outside Colombia? The marriage certificate must be apostilled, officially translated and registered in Colombia before filing — we handle that too.'
      ],
      'Permanent Partner M Visa': [
        'Public deed, court judgment or conciliation record declaring the civil union, issued less than 3 months ago — formalized more than 1 year before the application.',
        'Colombian ID of your Colombian partner.',
        'Proof of a genuine relationship: 4 to 8 dated photos taken on different occasions + social media and chats.',
        'Life together: tickets, hotels, transfers, joint accounts or contracts.',
        'Motivation letter signed by your partner, based on the facts of your relationship.',
        'Authenticated special power of attorney signed by your partner authorizing you to apply for the visa.',
        'Migration records for both of you, issued by Migración Colombia.'
      ],
      'Parent M Visa': [
        'Colombian birth certificate of your child, with nationality annotation and presence in the database (plus prior records if there are other annotations).',
        'Application letter according to your case: signed by the Colombian parent (minor), by both parents (both foreigners), or by the adult child with fingerprint + ID.',
        'Proof of visa and domicile at the time of birth: the Foreign Ministry checks this and will abstain if there are inconsistencies.',
        'Migration records of the foreign parent (and the Colombian parent if applicable), from Migración Colombia.',
        'Financial solvency: 6 months of bank statements with average balances and sources of income.'
      ],
      'Mercosur M Visa': [
        'Nationality of a member country: valid passport from Argentina, Brazil, Uruguay, Paraguay, Bolivia, Ecuador or Peru.',
        'Application letter: what you will do in Colombia and how you will support yourself.',
        'Criminal background certificate from the country where you lived for the last 3 years, apostilled and translated into Spanish.'
      ],
      'Digital Nomad V Visa': [
        'Approved nationality: your country must be on the official list (USA, Canada, EU, UK, Latin America and 100+ more). We verify it in the consultation.',
        '6 months of bank statements with recurring income above 3 minimum monthly wages (≈ <span data-cop="5783238">$1,655 USD</span>/month).',
        'Employment letter (Spanish or English) with contract, role, salary, seniority — ideally stating that the work is remote from Colombia.',
        'Current contract or, if you own the company, proof of ownership (equivalent to a certificate of existence and legal representation).',
        'International health insurance for 1 or 2 years: emergencies, accidents, hospitalization and repatriation.'
      ],
      'Rentista V Visa': [
        'Certificate of passive income for ≥ 10 minimum monthly wages (≈ <span data-cop="19277460">$5,517 USD</span>/month) (from a public entity, company or recognized financial institution, or property rental income), issued less than 3 months ago, apostilled.',
        '6 months of bank statements showing the regular deposit of that income.',
        'Criminal background certificate from the country where you lived for the last 3 years, apostilled and officially translated.',
        'Health insurance covering your stay: emergencies, accidents, hospitalization and repatriation.'
      ],
      'Student V Visa': [
        'Acceptance letter from the academic program in Colombia.',
        'Complete program details: institution, duration and schedule.',
        '3 months of bank statements with at least 10 minimum monthly wages (≈ <span data-cop="19277460">$5,517 USD</span>/month) to cover your stay and studies.',
        'Valid passport and any other documents confirmed by the authority; we review them in your consultation.'
      ],
      'Enter visa-free or apply for a tourist visa': [
        'Your country must be visa-exempt (most of the Americas, Europe, Japan, Australia and a few others); if not, apply for a tourist visa.',
        'Not sure if your country needs a tourist visa? <a href="https://www.abogadosdemigracion.com.co/sala-de-prensa/guia-completa-de-la-visa-de-turismo-para-colombia-2026-requisitos-costos-y-proceso" target="_blank" rel="noopener">Check this guide</a>.',
        'Valid passport and compliance with tourist entry conditions.',
        'It is not residency and does not count toward the R visa.'
      ],
      'Apply for a 3-month extension': [
        'Apply before your initial 3-month permit expires.',
        'Passport and supporting documents depending on your case; we review them in your consultation.',
        'You complete up to 6 months per year; the counter resets on January 1 each year.'
      ],
      'Move to an M visa to accumulate time': [
        'The requirements of the M visa you choose: Spouse/Partner, Colombian Child, Investor/Business Owner, Work/Independent or Pensioner.',
        'You can see the details of each one in the routes of this selector.'
      ],
      'Resident (R) Visa': [
        'Visas and permits for the entire period, always valid and without gaps.',
        'Updated migration movement certificate from Migración Colombia.',
        'Resident application letter: source of self-support and how the conditions of your previous visas are maintained.',
        'Copy of your foreigner ID for judicial verification.',
        'If your M visa was a Spouse visa: a letter from your partner confirming cohabitation, their ID and an authenticated special power of attorney.'
      ],
      'Colombian nationality': [
        'Valid R visa and continuous domicile in Colombia (1, 2 or 5 years depending on your nationality or tie).',
        'Knowledge exam and other Foreign Ministry requirements, unless exempt.',
        'Identity documents and apostilled supporting documents; specific requirements are confirmed in your consultation.'
      ]
    };

    Object.keys(PERFILES).forEach(function (key) {
      PERFILES[key].steps.forEach(function (step) {
        if (CP_REQUISITOS[step.titulo]) step.requisitos = CP_REQUISITOS[step.titulo];
      });
    });

    const photoGrid = document.getElementById('cp-photo-grid');
    const photoCards = Array.prototype.slice.call(root.querySelectorAll('.cp-photo-card'));
    const parejaToggle = document.getElementById('cp-pareja-toggle');
    const parejaBtns = Array.prototype.slice.call(root.querySelectorAll('.cp-pill-opt'));
    const mercosurBtn = document.getElementById('cp-mercosur-btn');
    const rentistaBtn = document.getElementById('cp-rentista-btn');
    const estudianteBtn = document.getElementById('cp-estudiante-btn');
    const sinVisaBtn = document.getElementById('cp-sin-visa-btn');
    const panel = document.getElementById('cp-result-panel');
    const resTitle = document.getElementById('cp-res-title');
    const stepsGrid = document.getElementById('cp-steps-grid');
    const faqRoute = document.getElementById('cp-faq-route');
    const routeWarning = document.getElementById('cp-route-warning');
    const emailCta = document.getElementById('cp-email-cta');
    const emailForm = document.getElementById('cp-route-email-form');
    const emailStatus = document.getElementById('cp-route-status');
    const emailSuccess = document.getElementById('cp-route-success');
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let activeBase = null;
    let parejaType = null;
    let activeRouteKey = null;
    let activeRouteData = null;
    let fadeTimer = null;

    const clockIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>';
    const hourglassIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2h12M6 22h12M7 2v4a5 5 0 0 0 5 5 5 5 0 0 0 5-5V2M7 22v-4a5 5 0 0 1 5-5 5 5 0 0 1 5 5v4"/></svg>';
    const calendarIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>';
    const costIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>';

    function cpInfoRow(icon, label, value) {
      return '<div class="cp-info-row">' +
        '<span class="cp-info-icon" aria-hidden="true">' + icon + '</span>' +
        '<div class="cp-info-content">' +
          '<span class="cp-info-label">' + label + '</span>' +
          '<span class="cp-info-value">' + value + '</span>' +
        '</div>' +
      '</div>';
    }

    function renderStep(step, idx, data) {
      let cardClass = 'cp-step-card';
      if (data.featuredStep === idx + 1) cardClass += ' cp-card-featured';
      if (data.dashedStep === idx + 1) cardClass += ' cp-card-dashed';
      let costHtml;
      if (step.costos) {
        costHtml = '';
        if (step.costos.tasas && step.costos.tasas.length) {
          costHtml += '<div class="cp-cost-group">' +
            '<span class="cp-cost-group-title">Government fees</span>' +
            step.costos.tasas.map(function (row) {
              return '<div class="cp-cost-row"><span>' + row.label + '</span><strong>' + row.valor + '</strong></div>';
            }).join('') +
            (step.costos.nota ? '<span class="cp-cost-sub">' + step.costos.nota + '</span>' : '') +
          '</div>';
        }
      } else {
        costHtml = '<span class="cp-info-value">' + (step.costoNota || 'Confirmed in your consultation.') + '</span>' +
          (step.costoSub ? '<span class="cp-cost-sub">' + step.costoSub + '</span>' : '');
      }
      return '<article class="' + cardClass + '">' +
        '<span class="cp-step-num" aria-hidden="true">' + (idx + 1) + '</span>' +
        '<h3>' + step.titulo + '</h3>' +
        (step.hint ? '<p class="cp-step-hint">' + step.hint + '</p>' : '') +
        '<div class="cp-info-rows">' +
          (step.requisito ? cpInfoRow(hourglassIcon, 'Time to apply', step.requisito) : '') +
          (step.solicitud ? cpInfoRow(clockIcon, 'Processing time', step.solicitud) : '') +
          (step.duracion ? cpInfoRow(calendarIcon, 'Duration', step.duracion) : '') +
          '<div class="cp-info-row">' +
            '<span class="cp-info-icon" aria-hidden="true">' + costIcon + '</span>' +
            '<div class="cp-info-content">' +
              '<span class="cp-info-label">Costs</span>' +
              costHtml +
            '</div>' +
          '</div>' +
        '</div>' +
      '</article>';
    }

    function renderProfile(animate) {
      const key = activeBase === 'pareja' ? (parejaType ? 'pareja_' + parejaType : null) : activeBase;
      const data = key ? PERFILES[key] : null;
      if (!data) {
        if (fadeTimer) { window.clearTimeout(fadeTimer); fadeTimer = null; }
        panel.classList.remove('cp-fading');
        panel.hidden = true;
        activeRouteKey = null;
        activeRouteData = null;
        if (routeWarning) routeWarning.hidden = true;
        if (emailCta) emailCta.hidden = true;
        return;
      }
      panel.hidden = false;
      const update = function () {
        activeRouteKey = key;
        activeRouteData = data;
        if (emailCta) {
          emailCta.hidden = false;
          if (emailForm) emailForm.hidden = false;
          if (emailSuccess) emailSuccess.hidden = true;
          if (emailStatus) emailStatus.textContent = '';
        }
        resTitle.textContent = data.titulo;
        stepsGrid.classList.toggle('cp-steps-2', data.steps.length === 2);
        stepsGrid.classList.toggle('cp-steps-4', data.steps.length === 4);
        stepsGrid.innerHTML = data.steps.map(function (step, idx) { return renderStep(step, idx, data); }).join('');
        if (routeWarning) {
          routeWarning.hidden = !data.aviso;
          routeWarning.textContent = data.aviso || '';
        }
        if (faqRoute) {
          faqRoute.classList.toggle('cp-faq-route-2', data.steps.length === 2);
          faqRoute.classList.toggle('cp-faq-route-4', data.steps.length === 4);
          faqRoute.innerHTML = data.steps.map(function (step) {
            return '<div class="cp-faq-route-item"><strong>' + step.titulo + '</strong><p>' + step.desc + '</p>' +
              (step.regla ? '<p class="cp-faq-rule"><strong>V visa rule:</strong> ' + step.regla + '</p>' : '') +
              (step.requisitos && step.requisitos.length
                ? '<ul class="cp-faq-req-list">' + step.requisitos.map(function (req) { return '<li>' + req + '</li>'; }).join('') + '</ul>'
                : '') +
              '</div>';
          }).join('');
          faqRoute.hidden = false;
        }
        if (window.cpFx && window.cpFx.rates) window.cpFx.apply();
      };
      if (fadeTimer) { window.clearTimeout(fadeTimer); fadeTimer = null; }
      if (animate && !reduceMotion) {
        panel.classList.add('cp-fading');
        fadeTimer = window.setTimeout(function () {
          update();
          panel.classList.remove('cp-fading');
          fadeTimer = null;
        }, 140);
      } else {
        update();
        panel.classList.remove('cp-fading');
      }
    }

    function setSelectionUI() {
      const extraButtons = {
        sin_visa: sinVisaBtn
      };
      const isExtra = activeBase === 'sin_visa';
      photoGrid.classList.toggle('cp-has-selection', activeBase !== null && !isExtra);
      photoCards.forEach(function (card) {
        const selected = card.getAttribute('data-profile') === activeBase;
        card.classList.toggle('cp-selected', selected);
        card.setAttribute('aria-pressed', String(selected));
      });
      Object.keys(extraButtons).forEach(function (key) {
        const btn = extraButtons[key];
        if (!btn) return;
        btn.classList.toggle('cp-selected', activeBase === key);
        btn.setAttribute('aria-pressed', String(activeBase === key));
      });
      if (parejaToggle) parejaToggle.classList.toggle('cp-visible', activeBase === 'pareja');
      parejaBtns.forEach(function (btn) {
        const selected = btn.getAttribute('data-pareja') === parejaType;
        btn.classList.toggle('cp-active', selected);
        btn.setAttribute('aria-pressed', String(selected));
      });
    }

    photoCards.forEach(function (card) {
      card.addEventListener('click', function () {
        activeBase = card.getAttribute('data-profile') || 'inversionista';
        if (activeBase === 'pareja') parejaType = null;
        setSelectionUI();
        renderProfile(true);
      });
    });
    parejaBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        parejaType = btn.getAttribute('data-pareja') || 'casados';
        setSelectionUI();
        renderProfile(true);
      });
    });
    if (mercosurBtn) {
      mercosurBtn.addEventListener('click', function () {
        activeBase = 'mercosur';
        setSelectionUI();
        renderProfile(true);
      });
    }
    if (rentistaBtn) {
      rentistaBtn.addEventListener('click', function () {
        activeBase = 'rentista';
        setSelectionUI();
        renderProfile(true);
      });
    }
    if (estudianteBtn) {
      estudianteBtn.addEventListener('click', function () {
        activeBase = 'estudiante';
        setSelectionUI();
        renderProfile(true);
      });
    }
    if (sinVisaBtn) {
      sinVisaBtn.addEventListener('click', function () {
        activeBase = 'sin_visa';
        setSelectionUI();
        renderProfile(true);
      });
    }

    // CTA: enviar la ruta seleccionada al correo (SOFI leadsCapture 0.115.17)
    (function () {
      if (!emailForm || !emailCta) return;
      const ROUTE_UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id'];
      const ROUTE_CLICK_KEYS = ['gclid', 'gbraid', 'wbraid', 'fbclid', 'ttclid', 'msclkid', 'li_fat_id'];
      const submitBtn = emailForm.querySelector('button[type="submit"]');
      const submitLabel = submitBtn ? submitBtn.textContent : '';
      let routeSubmitting = false;

      function newId() {
        if (window.crypto && typeof window.crypto.randomUUID === 'function') return window.crypto.randomUUID();
        return 'sub-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12);
      }
      function setField(name, value) {
        let el = emailForm.querySelector('input[type="hidden"][name="' + name + '"]');
        if (!el) {
          el = document.createElement('input');
          el.type = 'hidden';
          el.name = name;
          emailForm.appendChild(el);
        }
        el.value = value == null ? '' : String(value);
      }
      function readTouch() {
        const p = new URLSearchParams(window.location.search);
        const utm = {};
        const clickIds = {};
        ROUTE_UTM_KEYS.forEach(function (k) { const v = p.get(k); if (v) utm[k] = v.slice(0, 200); });
        ROUTE_CLICK_KEYS.forEach(function (k) { const v = p.get(k); if (v) clickIds[k] = v.slice(0, 300); });
        return {
          landing: window.location.pathname || '/',
          url: window.location.href,
          referrer: document.referrer || '',
          utm: utm,
          clickIds: clickIds,
          at: new Date().toISOString()
        };
      }
      let routeFirst = null;
      let routeLast = null;
      try { routeFirst = JSON.parse(window.localStorage.getItem('cp_first_touch') || 'null'); } catch (e) {}
      try { routeLast = JSON.parse(window.localStorage.getItem('cp_last_touch') || 'null'); } catch (e) {}
      const currentTouch = readTouch();
      const hasIds = Object.keys(currentTouch.utm).length > 0 || Object.keys(currentTouch.clickIds).length > 0;
      if (!routeFirst) routeFirst = currentTouch;
      if (hasIds || !routeLast) routeLast = currentTouch;
      try {
        window.localStorage.setItem('cp_first_touch', JSON.stringify(routeFirst));
        window.localStorage.setItem('cp_last_touch', JSON.stringify(routeLast));
      } catch (e) {}
      const isLocalTest = /^http:$/.test(window.location.protocol) && /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname);
      const submissionInput = emailForm.querySelector('input[type="hidden"][name="submissionId"]');
      if (submissionInput) submissionInput.value = newId();

      function routePlainText(value) {
        const tmp = document.createElement('div');
        tmp.innerHTML = String(value == null ? '' : value);
        return (tmp.textContent || '').replace(/\s+/g, ' ').trim();
      }

      function routeSummary(data) {
        const intro = 'I want to receive this route by email with all the details: ' + routePlainText(data.titulo) + '.';
        const steps = data.steps.map(function (s, i) {
          return (i + 1) + ') ' + routePlainText(s.titulo) + ': ' + routePlainText(s.desc);
        }).join(' ');
        return (intro + ' ' + steps + (data.aviso ? ' ' + routePlainText(data.aviso) : '')).slice(0, 1900);
      }

      // Atribución de producto del formulario de ruta: primera visa de la ruta elegida (meta.route.key).
      // Rutas sin productId propio en SOFI usan ONE-ON-ONE-CONSULTATION como fallback temporal.
      const ROUTE_PRODUCT = {
        inversionista: 'M-INVERSIONISTA-INMUEBLE',
        socio: 'M-SOCIO',
        pensionado: 'PEN',
        trabajo: 'M-WORKER',
        trabajador: 'M-WORKER',
        profesional: 'M-PROF-INDEP',
        servicios: 'V-SERVICIOS',
        pareja_casados: 'CON',
        conyuge: 'CON',
        pareja_union_libre: 'ONE-ON-ONE-CONSULTATION',
        companero: 'ONE-ON-ONE-CONSULTATION',
        familia: 'M-PADRE-MADRE-COLOMBIANO',
        padre_madre: 'M-PADRE-MADRE-COLOMBIANO',
        nomada: 'VND-EMP',
        rentista: 'T-RENTISTA',
        mercosur: 'MERCOSUR',
        estudiante: 'V-STUDENT-COL',
        religioso: 'V-RELIGIOSO',
        visitante_ve: 'V-VE',
        r_acumulacion: 'R-TIME-ACCUMULATION',
        r_traspaso: 'R-TRASPASO',
        excolombiano: 'ONE-ON-ONE-CONSULTATION',
        beneficiario: 'BENEFICIARIO',
        procesos: 'ONE-ON-ONE-CONSULTATION',
        sin_visa: 'ONE-ON-ONE-CONSULTATION'
      };
      function routeProductFor(routeKey) {
        return ROUTE_PRODUCT[routeKey] || 'ONE-ON-ONE-CONSULTATION';
      }

      function prepareRouteFields() {
        if (!activeRouteData) return;
        setField('producto', routeProductFor(activeRouteKey));
        setField('referrer', document.referrer || '');
        if (isLocalTest) setField('redirect', window.location.origin + window.location.pathname + '?form=ruta#mapa');
        setField('submissionId', (submissionInput && submissionInput.value) ? submissionInput.value : newId());
        setField('firstTouch', JSON.stringify(routeFirst || {}));
        setField('lastTouch', JSON.stringify(routeLast || {}));
        const touch = routeLast || routeFirst || { utm: {}, clickIds: {} };
        ROUTE_UTM_KEYS.forEach(function (k) { setField(k, (touch.utm && touch.utm[k]) || ''); });
        ROUTE_CLICK_KEYS.forEach(function (k) { setField(k, (touch.clickIds && touch.clickIds[k]) || ''); });
        setField('nombre', '');
        setField('mensaje', routeSummary(activeRouteData));
        const routeMeta = {
          key: activeRouteKey,
          titulo: routePlainText(activeRouteData.titulo),
          aviso: activeRouteData.aviso ? routePlainText(activeRouteData.aviso) : null,
          steps: activeRouteData.steps.map(function (s) {
            const costos = s.costos && s.costos.tasas ? {
              tasas: s.costos.tasas.map(function (t) {
                return { label: routePlainText(t.label), valor: routePlainText(t.valor) };
              }),
              nota: routePlainText(s.costos.nota || '')
            } : null;
            return {
              titulo: routePlainText(s.titulo),
              desc: routePlainText(s.desc),
              requisito: s.requisito ? routePlainText(s.requisito) : null,
              solicitud: s.solicitud ? routePlainText(s.solicitud) : null,
              duracion: s.duracion ? routePlainText(s.duracion) : null,
              costos: costos,
              regla: s.regla ? routePlainText(s.regla) : null,
              requisitos: (s.requisitos || []).map(routePlainText).filter(Boolean)
            };
          })
        };
        setField('meta', JSON.stringify({
          pageVariant: 'colombian-residency-v1',
          formVariant: 'route-email',
          formId: 'colombian-residency-ruta',
          route: routeMeta,
          submittedAt: new Date().toISOString()
        }));
      }

      emailForm.addEventListener('submit', function (e) {
        if (routeSubmitting) { e.preventDefault(); return; }
        e.preventDefault();
        if (!emailForm.reportValidity() || !activeRouteData) return;
        routeSubmitting = true;
        prepareRouteFields();
        if (emailStatus) emailStatus.textContent = '';
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.setAttribute('aria-busy', 'true');
          submitBtn.textContent = 'Sending…';
        }
        const payload = {};
        new FormData(emailForm).forEach(function (value, key) {
          if (!(key in payload)) payload[key] = value;
        });
        fetch(emailForm.action, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(payload)
        }).then(function (r) {
          return r.json().catch(function () { return {}; }).then(function (j) {
            if (!r.ok || !j.ok) throw new Error(j.error || 'server_error');
            return j;
          });
        }).then(function (j) {
          const routeStatus = j && j.routeEmail ? j.routeEmail : '';
          if (routeStatus === 'sent' || routeStatus === 'already_sent') {
            if (emailForm) emailForm.hidden = true;
            if (emailSuccess) {
              emailSuccess.hidden = false;
              const titleEl = document.getElementById('cp-route-success-title');
              const textEl = document.getElementById('cp-route-success-text');
              if (titleEl) titleEl.textContent = 'Done. Check your inbox.';
              if (textEl) textEl.textContent = 'We sent you this full route with steps, timelines, costs and requirements.';
            }
          } else if (routeStatus === 'failed' || routeStatus === 'skipped') {
            if (emailForm) emailForm.hidden = true;
            if (emailSuccess) emailSuccess.hidden = true;
            if (emailStatus) emailStatus.textContent = 'We received your details, but we could not send the email automatically. We will write to you by email.';
          } else {
            if (emailForm) emailForm.hidden = true;
            if (emailSuccess) {
              emailSuccess.hidden = false;
              const titleEl = document.getElementById('cp-route-success-title');
              const textEl = document.getElementById('cp-route-success-text');
              if (titleEl) titleEl.textContent = 'Done. We received your request.';
              if (textEl) textEl.textContent = 'We will write to you by email.';
            }
          }
          if (submissionInput) submissionInput.value = newId();
        }).catch(function () {
          if (emailStatus) emailStatus.textContent = 'We could not save your details right now. Please try again in a few minutes.';
        }).finally(function () {
          routeSubmitting = false;
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.removeAttribute('aria-busy');
            submitBtn.textContent = submitLabel;
          }
        });
      });

      window.addEventListener('pageshow', function (ev) {
        if (!ev.persisted) return;
        routeSubmitting = false;
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.removeAttribute('aria-busy');
          submitBtn.textContent = submitLabel;
        }
        if (submissionInput) submissionInput.value = newId();
      });
    })();

    setSelectionUI();
  })();

  // Conversor en tiempo real: umbrales COP → USD (mismos endpoints que la calculadora de sala de prensa)
  (function () {
    const endpoints = [
      'https://api.exchangerate-api.com/v4/latest/USD',
      'https://open.er-api.com/v6/latest/USD'
    ];
    const note = document.getElementById('cp-fx-note');
    if (!document.querySelector('[data-cop]')) return;
    function formatUsd(amount) {
      return '$' + Math.round(amount).toLocaleString('en-US') + ' USD';
    }
    const fx = {
      rates: null,
      apply: function () {
        const cop = Number(fx.rates && fx.rates.COP);
        if (!cop) return;
        document.querySelectorAll('[data-cop]').forEach(function (el) {
          const copAmount = Number(el.getAttribute('data-cop'));
          if (copAmount) el.textContent = formatUsd(copAmount / cop);
        });
        if (note) {
          note.textContent = 'USD amounts approximate at today\'s exchange rate · 1 USD = ' + Math.round(cop).toLocaleString('en-US') + ' COP.';
        }
      }
    };
    window.cpFx = fx;
    function tryLoad(index) {
      if (index >= endpoints.length) return;
      fetch(endpoints[index], { cache: 'no-store' })
        .then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
        .then(function (data) {
          if (!data || !data.rates || !data.rates.COP) throw new Error('no COP');
          fx.rates = data.rates;
          fx.apply();
        })
        .catch(function () { tryLoad(index + 1); });
    }
    tryLoad(0);
  })();

  // Start (el cuestionario fue retirado; se conserva solo si existe #quiz-body)
  if (quizBody) renderQuiz();
})();
