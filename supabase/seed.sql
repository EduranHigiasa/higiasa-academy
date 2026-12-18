-- ARCHIVO GENERADO por scripts/build-seed.mjs. No editar a mano.
-- Datos de prueba FICTICIOS. Contraseña de todas las cuentas de prueba: ver README (solo local).
set session_replication_role = default;
begin;

insert into public.app_settings(id) values (1) on conflict do nothing;
insert into public.topics(code,label,is_mandatory,position) values
 ('a','Derechos y obligaciones laborales de mujeres y hombres',true,1),
 ('b','Igualdad de género',true,2),
 ('c','Erradicación de la violencia y no discriminación laboral',true,3),
 ('d','Igualdad de oportunidades, inclusión y conciliación laboral y familiar',true,4),
 ('complementario','Igualdad salarial y trabajo de igual valor (tema complementario)',false,5)
on conflict do nothing;
insert into public.normative_rules(period_year,min_hours,max_hours,mandatory_topics,execution_start,execution_end,report_deadline,legal_basis,source,effective_date,verification_status,notes) values
 (2025,40,null,array['a','b','c','d'],'2025-01-01','2025-12-31','2027-01-31',
  'Acuerdo Ministerial MDT-2025-006 (texto original, mínimo 40 horas anuales).',
  'Boletines de firmas y del Ministerio (fuentes secundarias). Pendiente cotejo con texto oficial.',null,'pendiente_validacion',
  'PENDIENTE DE VALIDACIÓN JURÍDICA: si la reforma (10 a 40 h) aplica al periodo 2025. Se configura la regla anterior (mínimo 40 h). El plazo de reporte en el SUT hasta el 31/01/2027 proviene de fuentes secundarias.'),
 (2026,10,40,array['a','b','c','d'],'2026-01-01','2026-12-31','2027-02-28',
  'Acuerdo Ministerial MDT-2025-006, reformado por el Acuerdo Ministerial MTDH-2026-049 (art. 3, literales a) a d)).',
  'Boletines de firmas y del Ministerio (fuentes secundarias). RO No. 429: fecha y texto íntegro pendientes de cotejo.','2026-11-30','verificado',
  'Carga horaria entre 10 y 40 horas según planificación del empleador. Carácter anual, continuo y obligatorio. Plazo de reporte SUT: 28/02/2027.')
on conflict do nothing;

insert into public.privacy_notices(version,title,content_md,controller_info,processor_info,is_current,published_at) values ('1.0','Aviso de privacidad de HIGIASA ACADEMY','## 1. ¿Quién trata sus datos?

- **Responsable del tratamiento:** la empresa empleadora a la que usted pertenece, identificada por su razón social y RUC al momento del registro. Cada empresa decide la finalidad del tratamiento de los datos de su personal.
- **Encargado del tratamiento:** HIGIASA S.A. (Quito, Ecuador), operador de la plataforma HIGIASA ACADEMY, que trata los datos por cuenta y según instrucciones de cada empresa, en virtud del contrato o cláusula de encargo correspondiente.

Este aviso se emite en el marco de la Ley Orgánica de Protección de Datos Personales del Ecuador y su normativa secundaria.

## 2. ¿Para qué usamos sus datos?

1. Identificarle y vincularle con la empresa a la que pertenece.
2. Gestionar su participación en la capacitación anual obligatoria en igualdad salarial (Acuerdo Ministerial MDT-2025-006, reformado por el Acuerdo Ministerial MTDH-2026-049): avance, evaluaciones, horas reconocidas y capacitaciones externas.
3. Emitir y permitir la verificación pública de su certificado (la verificación muestra solo nombre, curso, horas, fecha y estado).
4. Permitir a su empresa preparar la información de capacitación que debe reportar al Ministerio a través del Sistema Único de Trabajo (SUT).
5. Mantener la seguridad de la plataforma y un registro de auditoría de accesos y cambios.

## 3. ¿Qué datos tratamos?

Nombres, apellidos, tipo y número de identificación, correo electrónico, cargo, área o departamento, condición (trabajador, miembro del directorio, representante legal u otro participante) y, **solo si usted decide informarlo**, su sexo.

**Sobre el campo "sexo":** es opcional. Se usa exclusivamente con fines estadísticos de igualdad (por ejemplo, conocer la cobertura de la capacitación entre mujeres y hombres). No condiciona su participación ni su certificado.

No usamos cámara, biometría ni datos de geolocalización. El tiempo activo se registra a partir de su interacción con el curso, sin datos innecesarios del dispositivo.

## 4. ¿Con quién se comparten?

- Con el administrador designado por su empresa (solo datos de personas de esa empresa).
- Con HIGIASA S.A. como encargado, para operar la plataforma.
- La información para el SUT la presenta su empresa; HIGIASA ACADEMY no solicita ni almacena credenciales del SUT.

No vendemos ni cedemos sus datos a terceros con fines comerciales.

## 5. ¿Cuánto tiempo se conservan?

Durante el tiempo necesario para cumplir las finalidades indicadas y las obligaciones de su empleador. Los plazos se configuran en la plataforma por tipo de registro y están **pendientes de validación jurídica**.

## 6. Sus derechos

Usted puede ejercer sus derechos de **acceso, rectificación, eliminación, oposición y portabilidad** mediante el formulario "Derechos del titular" disponible en la plataforma. Su solicitud queda registrada y es atendida por su empresa (responsable) con apoyo de HIGIASA S.A. (encargado).

## 7. Seguridad

Aplicamos control de acceso por roles, separación estricta de la información entre empresas, cifrado en tránsito, almacenamiento privado de archivos con enlaces temporales, autenticación multifactor para administradores y registro de auditoría.

## 8. Cambios a este aviso

Este aviso está versionado. Si cambia, se le pedirá aceptar la nueva versión; queda registrada la fecha, hora y versión aceptada.

> Texto en revisión: este aviso es una versión inicial y está sujeto a validación por el área jurídica de cada empresa responsable.
',
 'Responsable del tratamiento: el empleador (empresa) al que pertenece la persona participante, identificado por su razón social y RUC en el registro.',
 'Encargado del tratamiento: HIGIASA S.A., operador de la plataforma HIGIASA ACADEMY (Quito, Ecuador), conforme al contrato o cláusula de encargo suscrito con cada empresa.',false,'2026-12-16 00:00:00-05')
on conflict do nothing;

insert into public.retention_policies(entity,description,retention_months,legal_basis,status) values
 ('memberships','Registros de participación por empresa y periodo',84,'PENDIENTE DE VALIDACIÓN JURÍDICA','pendiente_validacion'),
 ('certificates','Certificados emitidos y su historial de revocación',84,'PENDIENTE DE VALIDACIÓN JURÍDICA','pendiente_validacion'),
 ('external_trainings','Capacitaciones externas y su evidencia',84,'PENDIENTE DE VALIDACIÓN JURÍDICA','pendiente_validacion'),
 ('audit_log','Registro de auditoría de accesos y cambios',60,'PENDIENTE DE VALIDACIÓN JURÍDICA','pendiente_validacion'),
 ('data_subject_requests','Solicitudes de derechos del titular',60,'PENDIENTE DE VALIDACIÓN JURÍDICA','pendiente_validacion')
on conflict do nothing;
insert into public.certificate_settings(id,issuer_name,issuer_ruc,signer_name,signer_title) values
 (1,'HIGIASA S.A.',null,'Ana Lucía Paredes Romo (dato ficticio de prueba)','Responsable de Capacitación') on conflict do nothing;

insert into public.sut_column_mappings(export_key,position,field_key,column_label) values
 ('matriz_participantes',1,'id_type','Tipo de identificación'),
 ('matriz_participantes',2,'id_number','Número de identificación'),
 ('matriz_participantes',3,'last_names','Apellidos'),
 ('matriz_participantes',4,'first_names','Nombres'),
 ('matriz_participantes',5,'position','Cargo'),
 ('matriz_participantes',6,'department','Área'),
 ('matriz_participantes',7,'condition','Condición'),
 ('matriz_participantes',8,'course_hours','Horas curso en línea'),
 ('matriz_participantes',9,'external_hours','Horas capacitaciones externas validadas'),
 ('matriz_participantes',10,'total_hours','Horas totales'),
 ('matriz_participantes',11,'planned_hours','Horas planificadas'),
 ('matriz_participantes',12,'topics','Temas (literales art. 3)'),
 ('matriz_participantes',13,'start_date','Fecha de inicio'),
 ('matriz_participantes',14,'end_date','Fecha de finalización'),
 ('matriz_participantes',15,'score','Calificación final'),
 ('matriz_participantes',16,'certificate_code','Código de certificado'),
 ('matriz_participantes',17,'traffic_light','Estado de cumplimiento')
on conflict do nothing;

insert into public.courses(id,code,title,description,modality,planned_hours) values ('c0000000-0000-4000-8000-000000000001','IS-2026',
 'Igualdad salarial, equidad de género y prevención de la discriminación en el entorno laboral',
 'Curso virtual asincrónico de 10 horas (5 módulos de 120 minutos) alineado con los literales a) a d) del art. 3 del Acuerdo Ministerial MDT-2025-006 reformado por el Acuerdo Ministerial MTDH-2026-049.',
 'Virtual asincrónica',10) on conflict do nothing;

insert into public.modules(id,course_id,position,code,title,topic_code,description,objectives,minutes_plan,instructional_rationale,summary_md,glossary,references_list,video_script,legal_status)
values ('d0000000-0000-4000-8000-000000000001','c0000000-0000-4000-8000-000000000001',1,'M1','Derechos y obligaciones laborales de mujeres y hombres','a','Este módulo presenta el marco normativo que sustenta la igualdad laboral en Ecuador, incluido el Acuerdo Ministerial MDT-2025-006 reformado y su capacitación obligatoria. Revisa los derechos comunes y específicos de mujeres y hombres, y las obligaciones del empleador, del directorio, del representante legal y de las personas trabajadoras, con ejemplos del sector industrial y petrolero.','["Al finalizar, la persona participante podrá describir la jerarquía del marco normativo de la igualdad laboral en Ecuador y el papel de los Convenios 100, 111, 156 y 190 de la OIT.","Al finalizar, la persona participante podrá explicar las características, destinatarios, modalidades y temas obligatorios de la capacitación establecida en el Acuerdo MDT-2025-006 reformado.","Al finalizar, la persona participante podrá distinguir los derechos laborales comunes de los derechos específicos vinculados con la maternidad, la paternidad, la lactancia y el cuidado.","Al finalizar, la persona participante podrá identificar las obligaciones del empleador, del directorio, del representante legal y de las personas trabajadoras en materia de igualdad.","Al finalizar, la persona participante podrá analizar situaciones laborales del sector industrial y petrolero para detectar prácticas que vulneran derechos y proponer alternativas conformes con la normativa.","Al finalizar, la persona participante podrá aplicar el principio de corresponsabilidad en decisiones cotidianas de organización del trabajo."]'::jsonb,'{"lectura":55,"casos":30,"actividades":15,"evaluacion":20}'::jsonb,'Los 120 minutos se distribuyen según el esfuerzo cognitivo de cada actividad. Las cinco lecciones suman alrededor de 4.500 palabras de texto técnico-jurídico; a una velocidad de 150-180 palabras por minuto, su lectura directa toma entre 25 y 30 minutos, a los que se agrega el tiempo para revisar tablas, releer conceptos normativos, consultar el glosario y ver el video de 5-7 minutos; por ello se asignan 55 minutos (11 por lección). Los tres casos prácticos requieren leer un contexto de 150-250 palabras, analizar opciones, decidir y procesar la retroalimentación, lo que justifica unos 10 minutos por caso (30 en total). La actividad de reflexión, aplicada al propio puesto, demanda 15 minutos para pensar y redactar una respuesta con sentido. La evaluación final de 20 preguntas de opción múltiple se calcula en aproximadamente un minuto por pregunta (20 minutos), incluido el tiempo de lectura de enunciados y revisión de respuestas.','## Resumen del módulo

**El marco normativo funciona por capas.** La Constitución de la República del Ecuador reconoce la igualdad y la no discriminación; los Convenios 100, 111, 156 y 190 de la OIT fijan estándares sobre igual remuneración por trabajo de igual valor, no discriminación, responsabilidades familiares y violencia y acoso; el Código del Trabajo y la Ley Orgánica para la Igualdad Salarial entre Mujeres y Hombres desarrollan derechos y obligaciones; y los reglamentos, como el Acuerdo Ministerial MDT-2025-006, indican cómo cumplirlos. Ninguna política interna ni contrato puede reducir esos derechos.

**La capacitación es obligatoria.** El Acuerdo MDT-2025-006, reformado por el Acuerdo MTDH-2026-049 (suscrito el 30 de noviembre de 2026 y publicado en el Registro Oficial No. 429), establece una capacitación anual, continua y obligatoria de 10 a 40 horas para todas las personas trabajadoras, los miembros del directorio y el representante legal. Puede ser presencial, virtual o híbrida, sincrónica o asincrónica, y debe cubrir: a) derechos y obligaciones laborales; b) igualdad de género; c) erradicación de la violencia y no discriminación; y d) igualdad de oportunidades, inclusión y conciliación. Se reconocen horas de otras capacitaciones obligatorias solo si cubren esos temas. No capacitar es infracción grave.

**Los derechos comunes son iguales para todas las personas:** acceso al empleo sin discriminación, igual remuneración por trabajo de igual valor (incluidos bonos y beneficios), condiciones seguras con EPP adecuado, formación y promoción por mérito, jornada y descanso, seguridad social, libertad de asociación y trato digno.

**Los derechos específicos protegen el embarazo, la maternidad, la paternidad, la lactancia y el cuidado.** Su finalidad es que tener o cuidar hijas e hijos no excluya del empleo. La corresponsabilidad exige que mujeres y hombres compartan el cuidado y que la empresa lo facilite.

**Las obligaciones son compartidas, pero no iguales.** El empleador debe pagar igual por trabajo de igual valor, no discriminar, capacitar, prevenir la violencia, proteger la maternidad y la paternidad y garantizar condiciones seguras. El directorio y el representante legal orientan esas decisiones. Las personas trabajadoras deben respetar, participar en la capacitación, cumplir las políticas y no encubrir la discriminación; quienes supervisan tienen una responsabilidad reforzada.','[{"term":"Trabajo de igual valor","definition":"Trabajo que, aunque tenga distinto nombre o contenido, exige un nivel equivalente de competencias, esfuerzo, responsabilidad y condiciones de trabajo, por lo que debe recibir igual remuneración."},{"term":"Remuneración","definition":"Conjunto de pagos que recibe la persona trabajadora por su trabajo: sueldo, bonos, comisiones, horas suplementarias y extraordinarias, viáticos y otros beneficios."},{"term":"Discriminación laboral","definition":"Distinción, exclusión o preferencia basada en condiciones personales, como el sexo o las responsabilidades familiares, que anula o altera la igualdad de oportunidades o de trato en el empleo."},{"term":"Derechos comunes","definition":"Derechos laborales que corresponden por igual a mujeres y hombres, como el acceso al empleo sin discriminación, la seguridad social o el descanso."},{"term":"Derechos específicos","definition":"Derechos vinculados con el embarazo, el parto, la lactancia y el cuidado, que buscan evitar que la maternidad o la paternidad excluyan del empleo."},{"term":"Corresponsabilidad","definition":"Reparto equitativo de las responsabilidades de cuidado entre mujeres y hombres, y entre familias, empresas y Estado."},{"term":"Irrenunciabilidad","definition":"Principio según el cual la persona trabajadora no puede renunciar válidamente a sus derechos laborales, aunque lo acepte por escrito."},{"term":"Valoración de puestos","definition":"Proceso técnico que compara puestos según criterios objetivos para determinar su valor relativo y sustentar la estructura salarial."},{"term":"Infracción grave","definition":"Calificación que el Acuerdo MDT-2025-006 reformado asigna, entre otros supuestos, a la falta de capacitación obligatoria; los montos de sanción están pendientes de validación jurídica en este curso."},{"term":"Directorio","definition":"Órgano colegiado de gobierno de la empresa que aprueba estrategias, presupuestos y políticas; sus miembros son destinatarios de la capacitación obligatoria."},{"term":"Representante legal","definition":"Persona que representa jurídicamente a la empresa frente a terceros y autoridades; es destinataria de la capacitación obligatoria."},{"term":"Equipo de protección personal (EPP)","definition":"Elementos que protegen a la persona trabajadora frente a riesgos del puesto; deben ajustarse a distintas tallas y contexturas para proteger eficazmente."}]'::jsonb,'[{"citation":"Acuerdo Ministerial MDT-2025-006. Reglamento para operativizar las obligaciones de la Ley Orgánica para la Igualdad Salarial entre Mujeres y Hombres.","status":"verificado","note":"Norma base del curso; establece la capacitación obligatoria."},{"citation":"Acuerdo Ministerial MTDH-2026-049, suscrito el 30 de noviembre de 2026, publicado en el Registro Oficial No. 429.","status":"verificado","note":"Reforma el Acuerdo MDT-2025-006, incluido su artículo 3 sobre temas obligatorios; deroga el Acuerdo MDT-2025-185."},{"citation":"Constitución de la República del Ecuador.","status":"verificado","note":"Citada de forma general: igualdad, no discriminación y principios del derecho al trabajo."},{"citation":"Código del Trabajo del Ecuador.","status":"verificado","note":"Citado de forma general: derechos y obligaciones laborales, licencias de maternidad y paternidad, lactancia. Las duraciones y condiciones concretas deben verificarse en la norma vigente."},{"citation":"Organización Internacional del Trabajo. Convenio 100 sobre igualdad de remuneración.","status":"verificado","note":"Igual remuneración entre mujeres y hombres por trabajo de igual valor."},{"citation":"Organización Internacional del Trabajo. Convenio 111 sobre la discriminación (empleo y ocupación).","status":"verificado","note":"No discriminación en el acceso al empleo, la formación y las condiciones de trabajo."},{"citation":"Organización Internacional del Trabajo. Convenio 156 sobre los trabajadores con responsabilidades familiares.","status":"verificado","note":"Base de la corresponsabilidad y la conciliación."},{"citation":"Organización Internacional del Trabajo. Convenio 190 sobre la violencia y el acoso.","status":"verificado","note":"Derecho a un mundo del trabajo libre de violencia y acoso."},{"citation":"Ley Orgánica para la Igualdad Salarial entre Mujeres y Hombres.","status":"pendiente_validacion","note":"Citada de forma general; verificar texto vigente y datos de publicación."},{"citation":"Normativa de seguridad social aplicable a las prestaciones de maternidad.","status":"pendiente_validacion","note":"Mencionada de forma general; identificar instrumento y disposiciones vigentes."}]'::jsonb,'[Pantalla: logotipo de HIGIASA ACADEMY. Título: "Módulo 1 — Derechos y obligaciones laborales de mujeres y hombres". Música suave.]

NARRACIÓN: Bienvenida, bienvenido al Módulo 1. En los próximos minutos vamos a responder tres preguntas: de dónde nacen los derechos laborales, qué derechos tenemos todas y todos, y qué obligaciones nos corresponden según nuestro rol.

[Pantalla: animación de una pirámide de cinco niveles que se va armando de abajo hacia arriba.]

NARRACIÓN: Imagine una pirámide. En la cima está la Constitución de la República del Ecuador, que reconoce la igualdad y la no discriminación. Luego vienen los convenios de la OIT: el 100, sobre igual remuneración por trabajo de igual valor; el 111, sobre no discriminación; el 156, sobre responsabilidades familiares; y el 190, sobre violencia y acoso. Después, las leyes, como el Código del Trabajo y la Ley Orgánica para la Igualdad Salarial. Más abajo, los reglamentos. Y en la base, las políticas y los contratos de cada empresa. La regla es clara: lo que está abajo no puede reducir lo que está arriba.

[Pantalla: documento estilizado con el texto "Acuerdo MDT-2025-006 reformado por el Acuerdo MTDH-2026-049". Íconos de calendario, reloj y grupo de personas.]

NARRACIÓN: El Acuerdo Ministerial MDT-2025-006, reformado por el Acuerdo MTDH-2026-049, establece una capacitación anual, continua y obligatoria, de entre 10 y 40 horas al año. ¿Quiénes la reciben? Todas las personas trabajadoras, los miembros del directorio y el representante legal. Puede ser presencial, virtual o híbrida. Y debe cubrir cuatro temas: derechos y obligaciones laborales; igualdad de género; erradicación de la violencia y no discriminación; e igualdad de oportunidades, inclusión y conciliación. No capacitar es una infracción grave.

[Pantalla: escena ilustrada de una planta industrial. Una soldadora y un soldador con el mismo casco y el mismo overol.]

NARRACIÓN: Los derechos comunes son los mismos para mujeres y hombres: acceso al empleo sin discriminación, igual remuneración por trabajo de igual valor —y eso incluye bonos y viáticos—, equipo de protección adecuado a cada cuerpo, formación, ascensos por mérito, descanso y seguridad social.

[Pantalla: íconos de embarazo, biberón y un padre cargando a un bebé.]

NARRACIÓN: Además, existen derechos específicos que protegen el embarazo, la maternidad, la paternidad y la lactancia. No son privilegios: evitan que tener o cuidar hijas e hijos se convierta en causa de exclusión. Y aquí aparece una palabra clave: corresponsabilidad. El cuidado no es "ayuda" de los hombres; es una responsabilidad compartida.

[Pantalla: tabla con tres columnas: Empleador, Directorio y representante legal, Personas trabajadoras.]

NARRACIÓN: ¿Y las obligaciones? El empleador debe pagar igual por trabajo de igual valor, no discriminar, capacitar, prevenir la violencia y garantizar condiciones seguras. El directorio y el representante legal aprueban políticas y recursos, y dan ejemplo. Las personas trabajadoras deben respetar, participar y no encubrir. Y quienes supervisan tienen un rol reforzado, porque deciden cada día quién hace horas suplementarias, quién viaja o quién asciende.

[Pantalla: pregunta destacada: "¿Qué decisión de hoy puede revisar con estos criterios?"]

NARRACIÓN: Le invitamos a continuar con las lecciones, resolver los casos y completar la reflexión. Recuerde: la igualdad se juega en decisiones concretas. Nos vemos en el siguiente módulo.

[Pantalla: cierre con logotipo de HIGIASA ACADEMY.]','borrador');

insert into public.lessons(module_id,position,title,kind,estimated_minutes,content_md,case_public,case_feedback) values
('d0000000-0000-4000-8000-000000000001',1,'1.1 El marco normativo de la igualdad laboral en Ecuador','lectura',11,'## Por qué empezar por las normas

En una planta industrial o en un campo petrolero, casi todas las decisiones sobre personas se toman bajo presión: hay que cubrir un turno, definir quién sube a supervisión, fijar el salario de un nuevo técnico o decidir quién viaja a una locación remota. Si quien decide no conoce el marco jurídico, es fácil que una práctica "de toda la vida" termine vulnerando derechos. Esta lección le ofrece un mapa para ubicar de dónde nacen los derechos y obligaciones laborales de mujeres y hombres, y cómo se relacionan entre sí.

## Las capas del sistema normativo

Las normas laborales no funcionan como piezas sueltas, sino como capas. Cada capa debe respetar a la que está por encima.

| Nivel | Instrumento | Qué aporta en la práctica |
|---|---|---|
| 1 | Constitución de la República del Ecuador | Reconoce la igualdad y la no discriminación, el derecho al trabajo en condiciones dignas y los principios que protegen a las personas trabajadoras. |
| 2 | Convenios internacionales del trabajo (OIT) | Fijan estándares mínimos sobre igualdad de remuneración, no discriminación, responsabilidades familiares y violencia y acoso. |
| 3 | Leyes: Código del Trabajo y Ley Orgánica para la Igualdad Salarial entre Mujeres y Hombres | Desarrollan derechos y obligaciones concretas de empleadores y trabajadores. |
| 4 | Reglamentos y acuerdos ministeriales, como el Acuerdo Ministerial MDT-2025-006 | Indican cómo se cumplen en la práctica las obligaciones de la ley. |
| 5 | Reglamento interno, políticas, contratos individuales y colectivos | Aterrizan las reglas en cada empresa; nunca pueden reducir derechos reconocidos en los niveles superiores. |

La regla de oro es sencilla: **un contrato, una política interna o una costumbre de la empresa no pueden quitar lo que la ley o la Constitución reconocen**. Si un reglamento interno contradice un derecho legal, prevalece el derecho legal.

## Principios que conviene recordar

Además de las reglas específicas, el derecho laboral ecuatoriano se apoya en principios generales que orientan su interpretación:

- **Igualdad y no discriminación.** Nadie puede recibir un trato menos favorable por su sexo, identidad de género, estado civil, embarazo, responsabilidades familiares u otras condiciones personales que no tienen relación con la capacidad para el trabajo.
- **Irrenunciabilidad de los derechos.** La persona trabajadora no puede renunciar válidamente a sus derechos laborales, aunque firme un documento que diga lo contrario.
- **Interpretación favorable.** Cuando existe duda razonable sobre el alcance de una norma laboral, se aplica en el sentido más favorable a la persona trabajadora.
- **Trabajo digno.** El trabajo debe realizarse en condiciones que respeten la salud, la seguridad y la dignidad de las personas.

Estos principios no son declaraciones abstractas: sirven para resolver casos reales. Por ejemplo, si una supervisora pide a un operador que "firme que renuncia a sus vacaciones para no perder el bono", ese documento no elimina el derecho a las vacaciones.

## Los convenios de la OIT que orientan este curso

Cuatro convenios de la Organización Internacional del Trabajo atraviesan todo el programa:

1. **Convenio 100, sobre igualdad de remuneración.** Establece el principio de igual remuneración entre mujeres y hombres por un trabajo de igual valor. La clave está en la palabra *valor*: no se exige que los puestos sean idénticos, sino que se comparen por sus exigencias (conocimientos, esfuerzo, responsabilidad y condiciones de trabajo).
2. **Convenio 111, sobre la discriminación en el empleo y la ocupación.** Prohíbe distinciones, exclusiones o preferencias que anulen o alteren la igualdad de oportunidades o de trato en el acceso al empleo, la formación, la promoción y las condiciones de trabajo.
3. **Convenio 156, sobre trabajadores con responsabilidades familiares.** Busca que mujeres y hombres con personas a su cargo puedan trabajar sin ser discriminados y conciliando sus obligaciones laborales y familiares.
4. **Convenio 190, sobre la violencia y el acoso en el mundo del trabajo.** Reconoce el derecho de toda persona a un mundo del trabajo libre de violencia y acoso, incluida la violencia y el acoso por razón de género.

## La Ley Orgánica para la Igualdad Salarial y su reglamento

La **Ley Orgánica para la Igualdad Salarial entre Mujeres y Hombres** busca garantizar que mujeres y hombres reciban igual remuneración por trabajo de igual valor y que las empresas adopten medidas para prevenir la discriminación. Para operativizar sus obligaciones, la autoridad laboral expidió el **Acuerdo Ministerial MDT-2025-006**, *Reglamento para operativizar las obligaciones de la Ley Orgánica para la Igualdad Salarial entre Mujeres y Hombres*. Ese reglamento fue reformado por el **Acuerdo Ministerial MTDH-2026-049**, suscrito el 30 de noviembre de 2026, vigente desde su suscripción y publicado en el Registro Oficial No. 429. La reforma, además, derogó el Acuerdo MDT-2025-185.

En la lección siguiente revisaremos con detalle lo que este reglamento reformado dispone sobre la capacitación obligatoria, que es precisamente la razón de ser de este curso.

## Cómo leer una obligación sin perderse

Cuando lea una norma laboral, hágase tres preguntas:

- **¿Quién está obligado?** El empleador, la persona trabajadora, el directorio, el representante legal o todos.
- **¿Qué conducta se exige o se prohíbe?** Pagar, capacitar, no discriminar, informar, prevenir, abstenerse.
- **¿Cómo se demuestra el cumplimiento?** Registros, actas, certificados, políticas aprobadas, nóminas, evaluaciones de puestos.

Ejemplo práctico: en *Metalmecánica del Pichincha Cía. Ltda.* (empresa ficticia), la jefatura de talento humano quiere demostrar que cumple con la igualdad salarial. Aplicando las tres preguntas, identifica que el obligado es el empleador, que la conducta es pagar igual por trabajo de igual valor y que la evidencia es una valoración de puestos documentada junto con la nómina. Sin la valoración, la empresa no tiene cómo justificar diferencias salariales entre un soldador y una soldadora con el mismo cargo.

## Una advertencia honesta

Este curso cita normas de forma general cuando no es indispensable señalar un artículo. Cuando se menciona un artículo concreto distinto del artículo 3 reformado del Acuerdo MDT-2025-006, se indica que la referencia está pendiente de validación jurídica. Del mismo modo, cuando hablemos de sanciones, le diremos lo que sí está establecido —por ejemplo, que la falta de capacitación es una infracción grave— y que los montos específicos están pendientes de validación jurídica. Así evitamos repetir cifras que circulan sin fuente y que pueden inducir a error.

## Idea clave

El marco normativo funciona como una pirámide: la Constitución y los convenios internacionales fijan los principios; las leyes y reglamentos los concretan; y la empresa los aplica en sus políticas y contratos sin poder reducirlos. Conocer esa estructura le permite identificar cuándo una práctica cotidiana necesita revisarse.',null,null),
('d0000000-0000-4000-8000-000000000001',2,'1.2 El Acuerdo MDT-2025-006 reformado y la capacitación obligatoria','lectura',11,'## Qué regula este acuerdo

El **Acuerdo Ministerial MDT-2025-006** contiene el Reglamento para operativizar las obligaciones de la Ley Orgánica para la Igualdad Salarial entre Mujeres y Hombres. En términos sencillos, traduce los mandatos de la ley en acciones que el empleador debe ejecutar. Una de esas acciones, reforzada por el **Acuerdo Ministerial MTDH-2026-049**, es la capacitación en igualdad, equidad y no discriminación.

Esta lección se limita a lo que el reglamento reformado establece de manera expresa. Le recomendamos usarla como guía de verificación interna.

## Características de la capacitación

La capacitación tiene cuatro rasgos que conviene memorizar:

- **Anual:** se planifica y se ejecuta cada año.
- **Continua:** no es un evento aislado; forma parte de un proceso de formación sostenido.
- **Obligatoria:** no depende de la voluntad del empleador ni de la persona trabajadora.
- **Con carga horaria definida:** entre **10 y 40 horas anuales**, según la planificación del empleador.

El rango de 10 a 40 horas da flexibilidad. Una empresa pequeña de servicios puede planificar el mínimo, mientras que una operadora con alta rotación, turnos rotativos y personal en locaciones remotas puede necesitar más horas para llegar a todos los grupos. Lo importante es que la decisión esté planificada y documentada.

## ¿Quiénes deben capacitarse?

En el sector privado, los destinatarios son:

1. **Todas las personas trabajadoras**, sin distinción de cargo, área, tipo de contrato o lugar de trabajo.
2. **Los miembros del directorio.**
3. **El representante legal.**

Este punto suele sorprender. Muchas empresas asumen que la formación en igualdad es "para el personal operativo". El reglamento reformado deja claro que quienes toman las decisiones de mayor impacto —aprobar presupuestos, políticas salariales, ascensos y estructuras— también deben formarse. Tiene sentido: un sesgo en la cúpula se multiplica en toda la organización.

## Modalidades permitidas

La capacitación puede ser **presencial, virtual o híbrida**, y **sincrónica o asincrónica**. Esta flexibilidad es útil en sectores como el petrolero, donde parte del personal trabaja por jornadas especiales en campo y otra parte en oficinas urbanas.

| Situación | Modalidad sugerida |
|---|---|
| Personal de campo con conectividad limitada | Presencial en campamento o asincrónica descargable |
| Personal administrativo en Quito o Guayaquil | Virtual asincrónica, complementada con talleres |
| Directorio y representante legal | Sesiones sincrónicas breves más módulos asincrónicos |
| Contratistas permanentes en planta | Híbrida, coordinada con seguridad industrial |

Este curso, por ejemplo, es virtual y asincrónico: usted avanza a su ritmo y la plataforma registra su progreso.

## Los temas obligatorios

El **artículo 3 reformado** del Acuerdo MDT-2025-006 establece, en sus literales a) a d), los temas que la capacitación debe cubrir:

- **a)** Derechos y obligaciones laborales de mujeres y hombres.
- **b)** Igualdad de género.
- **c)** Erradicación de la violencia y no discriminación laboral.
- **d)** Igualdad de oportunidades, inclusión y conciliación laboral y familiar.

Además, el empleador puede incluir **otros temas relacionados con el trabajo de igual valor**, según sus necesidades. Este módulo corresponde al literal a); el siguiente, al literal b).

## Reconocimiento de otras capacitaciones

El reglamento reformado permite reconocer las horas de otras capacitaciones obligatorias —por ejemplo, las relacionadas con el **Plan de Igualdad** o con el **Protocolo de prevención de discriminación, violencia y acoso laboral**— siempre que cubran los contenidos de los literales a) a d). La condición es de fondo: no basta con que la capacitación tenga un nombre parecido; debe abordar efectivamente esos temas.

Ejemplo ficticio: *Petroandes Servicios S.A.* dictó un taller de cuatro horas sobre su protocolo de prevención del acoso. Si ese taller desarrolló el literal c), sus horas pueden computarse para ese tema. Pero si solo explicó el procedimiento de denuncia sin tratar derechos laborales ni igualdad de género, no cubre los literales a) y b), y la empresa deberá completarlos.

## Consecuencias del incumplimiento

La falta de capacitación se califica como **infracción grave**. Los montos de las sanciones aplicables están pendientes de validación jurídica en este curso, por lo que no se indican cifras. Lo que sí debe quedar claro es que el incumplimiento no es una falta menor ni un asunto opcional.

## Cómo preparar la evidencia

Aunque el reglamento no detalla en este curso un formato específico de registro, cualquier empleador prudente conserva evidencia razonable de lo ejecutado. Como buena práctica de gestión, considere:

- La planificación anual con la carga horaria definida y su justificación.
- La lista de destinatarios, incluidos directorio y representante legal.
- Los contenidos desarrollados, relacionados con cada literal del artículo 3 reformado.
- Los registros de participación y finalización de cada persona.
- Las capacitaciones reconocidas de otros programas, con la explicación de qué literal cubren.

Estas medidas son recomendaciones de buena gestión, no requisitos formales adicionales.

## Errores frecuentes

- **Capacitar solo a mandos medios.** Deja fuera al personal operativo, al directorio o al representante legal.
- **Hacer una charla única de una hora.** No alcanza el mínimo anual de 10 horas.
- **Cubrir solo acoso laboral.** Omite derechos laborales, igualdad de género o conciliación.
- **Olvidar al personal de campo o en turnos rotativos.** La obligación alcanza a todas las personas trabajadoras.

## Idea clave

La capacitación del Acuerdo MDT-2025-006 reformado es anual, continua y obligatoria; dura entre 10 y 40 horas; alcanza a todo el personal, al directorio y al representante legal; y debe cubrir los cuatro temas del artículo 3 reformado. Su omisión es una infracción grave.',null,null),
('d0000000-0000-4000-8000-000000000001',3,'1.3 Derechos laborales comunes a mujeres y hombres','lectura',11,'## Un punto de partida: los mismos derechos

La mayoría de los derechos laborales son **comunes**: corresponden por igual a mujeres y hombres, sin importar el cargo o el sector. El problema rara vez está en la letra de la norma; suele estar en cómo se aplican esos derechos en la práctica diaria. Esta lección repasa los derechos comunes con ejemplos del sector industrial y petrolero, y muestra dónde suelen aparecer las desigualdades.

## Derecho a la igualdad de acceso al empleo

Toda persona tiene derecho a participar en un proceso de selección en igualdad de condiciones. Esto implica que:

- Los requisitos del puesto deben estar relacionados con las tareas reales.
- No se pueden pedir pruebas de embarazo ni preguntar por planes de tener hijos.
- No se debe preguntar por el estado civil o las responsabilidades familiares como criterio de selección.
- Los anuncios no deben dirigirse a un solo sexo, salvo que exista una razón objetiva y legítima.

Ejemplo ficticio: un anuncio que dice "se busca operador de montacargas, varón, menor de 30 años" restringe sin justificación. La versión correcta describe las competencias: licencia correspondiente, experiencia en bodega y conocimiento de normas de seguridad.

## Derecho a igual remuneración por trabajo de igual valor

Este derecho es el núcleo de la Ley Orgánica para la Igualdad Salarial entre Mujeres y Hombres y del Convenio 100 de la OIT. Implica que, si dos puestos tienen igual valor, deben recibir igual remuneración, aunque tengan nombres distintos o los ocupen personas de distinto sexo.

¿Cómo se determina el valor? Se analizan criterios objetivos, por ejemplo:

| Criterio | Pregunta orientadora |
|---|---|
| Competencias | ¿Qué conocimientos, formación y experiencia requiere el puesto? |
| Esfuerzo | ¿Qué exigencias físicas, mentales o emocionales implica? |
| Responsabilidad | ¿Qué recursos, personas, equipos o resultados dependen del puesto? |
| Condiciones | ¿En qué entorno se trabaja: ruido, altura, turnos, aislamiento? |

La remuneración comprende no solo el sueldo base, sino también bonos, comisiones, horas suplementarias y extraordinarias, viáticos y otros beneficios. Una brecha frecuente aparece en los componentes variables: si los bonos de campo se asignan siempre a hombres porque "las mujeres no van a campo", se genera una diferencia que hay que revisar.

## Derecho a condiciones de trabajo seguras y dignas

Toda persona trabajadora tiene derecho a desempeñarse en un ambiente que proteja su salud y su integridad. En la industria y en el sector petrolero esto incluye:

- **Equipos de protección personal adecuados a cada cuerpo.** Un overol, unos guantes o un arnés diseñados solo para tallas masculinas no protegen bien a una trabajadora; un EPP mal ajustado también es un riesgo.
- **Instalaciones sanitarias y de descanso suficientes** para mujeres y hombres en campamentos, plantas y talleres.
- **Evaluación de riesgos con perspectiva de género**, que considere, por ejemplo, la exposición a agentes químicos durante el embarazo o la ergonomía para distintas contexturas.

## Derecho a la formación y a la promoción

El acceso a cursos, certificaciones y ascensos debe basarse en el mérito y en criterios conocidos por todo el personal. Una práctica que reproduce desigualdades es ofrecer las certificaciones técnicas solo a quienes "ya están en campo", cuando las mujeres no fueron consideradas para esos puestos desde el inicio. Así se forma un círculo: sin certificación no hay ascenso, y sin ascenso no hay certificación.

## Derecho a la jornada, el descanso y las vacaciones

La jornada, los descansos y las vacaciones están regulados en el Código del Trabajo y corresponden a todas las personas trabajadoras. En jornadas especiales o rotativas, frecuentes en el sector petrolero, la organización del tiempo debe respetar los límites legales y los descansos compensatorios. Ninguna persona debe ser presionada para renunciar a su descanso, y la disponibilidad permanente no puede convertirse en criterio implícito de evaluación.

## Derecho a la seguridad social

Mujeres y hombres tienen derecho a ser afiliados a la seguridad social desde el inicio de la relación laboral. La afiliación protege frente a enfermedad, maternidad, riesgos del trabajo, invalidez, vejez y muerte, en los términos de la normativa de seguridad social.

## Derecho a la libertad de asociación

Toda persona trabajadora puede organizarse, afiliarse a una organización de trabajadores y participar en la negociación colectiva sin represalias. La participación de mujeres en comités de empresa, comités de seguridad y salud y directivas sindicales enriquece la toma de decisiones y ayuda a que las necesidades de todo el personal se representen.

## Derecho a un trato digno y libre de violencia

Este derecho se vincula con el Convenio 190 de la OIT. Toda persona tiene derecho a trabajar sin ser objeto de insultos, humillaciones, acoso sexual o laboral. Será desarrollado en profundidad en el Módulo 3, pero conviene recordar desde ahora que es un derecho común, no un beneficio para un grupo específico.

## Dónde se esconden las desigualdades

Los derechos comunes pueden aplicarse de forma desigual sin que nadie lo note. Revise estas señales de alerta:

- Diferencias salariales entre personas con el mismo cargo que nadie puede explicar con criterios objetivos.
- Puestos operativos ocupados solo por hombres y puestos administrativos ocupados solo por mujeres.
- Mujeres que no reciben bonos de campo, horas suplementarias o viáticos por decisiones de asignación.
- Comités internos sin presencia femenina.
- EPP disponible en una sola gama de tallas.

## Idea clave

Los derechos laborales comunes son iguales para mujeres y hombres. La igualdad real depende de cómo se aplican: en la selección, en la remuneración total, en el equipo de protección, en la formación, en los ascensos y en la organización de la jornada.',null,null),
('d0000000-0000-4000-8000-000000000001',4,'1.4 Derechos específicos, protección de la maternidad y corresponsabilidad','lectura',11,'## Por qué existen derechos específicos

Además de los derechos comunes, el ordenamiento laboral reconoce **derechos específicos** vinculados con el embarazo, el parto, la lactancia y el cuidado de hijas e hijos. No son privilegios: responden a necesidades biológicas o de cuidado que, si no se protegen, terminan convirtiéndose en causas de exclusión del empleo. Su finalidad es que la maternidad y la paternidad no sean un obstáculo para trabajar.

Esta lección presenta esos derechos de forma general, tal como están reconocidos en el Código del Trabajo y en la normativa de seguridad social. No se indican aquí duraciones, porcentajes ni números de artículo: cuando necesite aplicar un caso concreto, consulte con el área legal o de talento humano de su empresa la norma vigente.

## Protección del embarazo

La mujer embarazada goza de una protección reforzada frente al despido y frente a cualquier trato desfavorable por su estado. En la práctica, esto significa que:

- El embarazo no puede ser motivo para terminar la relación laboral, negar una renovación, reducir funciones o excluir de ascensos.
- No se puede exigir prueba de embarazo para contratar ni para mantener el empleo.
- La empresa debe evaluar los riesgos del puesto para la trabajadora embarazada y adoptar medidas de adecuación cuando sea necesario, por ejemplo, reubicarla temporalmente fuera de exposiciones a sustancias peligrosas, vibraciones o cargas físicas intensas, sin disminuir su remuneración.

Ejemplo ficticio: en *Planta Norte*, una técnica de laboratorio que manipula solventes informa que está embarazada. La respuesta adecuada no es "mandarla a casa" ni cambiarla a un puesto de menor categoría, sino revisar con seguridad y salud ocupacional qué tareas implican riesgo y asignarle temporalmente funciones compatibles de su mismo nivel.

## Licencia de maternidad

La trabajadora tiene derecho a una **licencia de maternidad remunerada** por el nacimiento de su hija o hijo, en los términos establecidos en el Código del Trabajo y en la normativa de seguridad social. Durante ese período mantiene su relación laboral y, al regresar, tiene derecho a reincorporarse a su puesto.

## Licencia de paternidad

El padre trabajador tiene derecho a una **licencia de paternidad remunerada** por el nacimiento de su hija o hijo, también en los términos de la ley. Esta licencia no es un "favor" que se concede si la operación lo permite: es un derecho. Negarla o desalentarla ("aquí los hombres no se toman eso") reproduce la idea de que el cuidado es solo responsabilidad de las mujeres.

## Lactancia

La madre trabajadora tiene derecho a un **permiso de lactancia** que le permite reducir su jornada durante el período previsto por la ley, sin pérdida de remuneración. Complementariamente, es una buena práctica —y en algunos casos una exigencia normativa que debe verificarse— contar con un **espacio adecuado para la extracción y conservación de leche materna**: un lugar privado, higiénico, con refrigeración, que no sea un baño.

En operaciones remotas, la lactancia requiere planificación: coordinar la jornada, el transporte y la posibilidad de un rol de turnos compatible. El objetivo no es excluir a la trabajadora de campo, sino encontrar alternativas que respeten su derecho y su carrera.

## Otros derechos vinculados al cuidado

La normativa laboral reconoce también otros permisos relacionados con el cuidado de familiares, por ejemplo, en situaciones de enfermedad grave o discapacidad de hijas o hijos, así como licencias en casos de adopción. Las condiciones concretas deben verificarse en la norma vigente. Lo importante para este módulo es comprender su lógica: proteger a quienes cuidan para que no pierdan su empleo por hacerlo.

## Corresponsabilidad: del "ayudar" al "compartir"

El **Convenio 156 de la OIT** parte de una idea clave: las responsabilidades familiares corresponden tanto a mujeres como a hombres. Cuando las empresas diseñan sus políticas pensando que solo las mujeres cuidan, ocurren dos efectos negativos:

1. Las mujeres cargan con la mayor parte del trabajo de cuidado y ven limitada su carrera.
2. Los hombres encuentran barreras culturales para ejercer su paternidad y su rol de cuidado.

La **corresponsabilidad** significa que el cuidado se comparte entre mujeres y hombres, y también entre familias, empresas y Estado. Para una empresa del sector industrial o petrolero, promoverla puede incluir:

- Comunicar activamente que la licencia de paternidad es un derecho y facilitar su uso.
- Aplicar las medidas de flexibilidad a mujeres y hombres por igual.
- Evitar programar reuniones clave en horarios incompatibles con responsabilidades de cuidado cuando existen alternativas.
- Considerar las responsabilidades familiares al planificar rotaciones, sin que eso se traduzca en excluir a nadie de oportunidades.

## Lo que la empresa no debe hacer

| Práctica | Por qué es problemática |
|---|---|
| Preguntar en la entrevista si la candidata planea tener hijos | Es discriminatoria y no guarda relación con la capacidad para el puesto. |
| Retirar a una trabajadora de un proyecto al regresar de su licencia | Puede constituir represalia y afectar su carrera. |
| Negar o desalentar la licencia de paternidad | Vulnera un derecho y refuerza estereotipos. |
| Asumir que una madre no querrá viajar a campo | Sustituye la decisión de la trabajadora por un prejuicio. |
| Ofrecer el permiso de lactancia "a cambio" de reducir el sueldo | Contradice el carácter remunerado del permiso. |

## Idea clave

Los derechos específicos protegen el embarazo, el parto, la lactancia y el cuidado. La corresponsabilidad exige que mujeres y hombres compartan el cuidado y que la empresa facilite ese reparto. Ante un caso concreto, verifique siempre la norma vigente y no aplique cifras que no estén respaldadas.',null,null),
('d0000000-0000-4000-8000-000000000001',5,'1.5 Obligaciones del empleador y de las personas trabajadoras','lectura',11,'## La igualdad como responsabilidad compartida

Hablar de derechos sin hablar de obligaciones deja la mitad del cuadro sin pintar. En materia de igualdad, el empleador tiene la mayor responsabilidad porque organiza el trabajo, fija salarios y toma decisiones sobre las personas. Pero las personas trabajadoras —incluidas jefaturas, supervisores y miembros del directorio— también tienen deberes concretos. Esta lección los organiza para que pueda reconocerlos en su propio puesto.

## Obligaciones del empleador

### 1. Garantizar igual remuneración por trabajo de igual valor

El empleador debe asegurar que su política salarial no genere diferencias injustificadas entre mujeres y hombres. Para ello, conviene contar con una **valoración objetiva de puestos**, criterios claros para fijar salarios y bonos, y una revisión periódica de la nómina por sexo. Si existe una diferencia, debe poder explicarse con criterios objetivos como la antigüedad, el desempeño medido de forma transparente o las condiciones del puesto.

### 2. No discriminar en ninguna etapa de la relación laboral

La prohibición de discriminar abarca la selección, la contratación, la asignación de tareas, la formación, la evaluación, la promoción, la remuneración y la terminación. Una decisión que parece neutral —por ejemplo, exigir disponibilidad total para ascender— puede tener un efecto desproporcionado sobre quienes cuidan, y debe revisarse.

### 3. Capacitar conforme al Acuerdo MDT-2025-006 reformado

Como vimos en la lección 1.2, el empleador debe planificar y ejecutar una capacitación anual, continua y obligatoria de entre 10 y 40 horas, para todo el personal, el directorio y el representante legal, cubriendo los cuatro temas del artículo 3 reformado. Su omisión es una infracción grave.

### 4. Prevenir la violencia y el acoso

En línea con el Convenio 190 de la OIT, el empleador debe adoptar medidas para prevenir, atender y sancionar la violencia y el acoso, incluidos los basados en el género. El tema se profundiza en el Módulo 3.

### 5. Proteger la maternidad, la paternidad y la lactancia

Respetar las licencias, el permiso de lactancia y la protección del embarazo; adecuar el puesto cuando existan riesgos; y facilitar el regreso al trabajo sin represalias.

### 6. Brindar condiciones seguras para todas las personas

Proveer EPP adecuado a distintas tallas y contexturas, instalaciones sanitarias y de descanso suficientes, y una evaluación de riesgos que considere las diferencias entre mujeres y hombres.

### 7. Cumplir con la seguridad social y las obligaciones laborales generales

Afiliar a las personas trabajadoras, pagar oportunamente la remuneración y los beneficios de ley, y respetar la jornada, los descansos y las vacaciones.

## El papel del directorio y del representante legal

El directorio aprueba estrategias, presupuestos y políticas; el representante legal responde por la empresa frente a las autoridades. Por eso el reglamento reformado los incluye entre los destinatarios de la capacitación. Algunas decisiones que están en sus manos:

- Aprobar recursos para la valoración de puestos y la revisión salarial.
- Incorporar indicadores de igualdad en los informes de gestión.
- Exigir que las políticas de selección y ascenso sean transparentes.
- Dar ejemplo: si la alta dirección minimiza la igualdad, el resto de la organización también lo hará.

## Obligaciones de las personas trabajadoras

### 1. Respetar a sus compañeras y compañeros

Toda persona trabajadora debe tratar a los demás con respeto, sin comentarios, bromas ni conductas discriminatorias o violentas. Esto incluye los grupos de mensajería de la empresa, el campamento y el transporte de personal.

### 2. Participar en la capacitación

La capacitación es obligatoria también desde el punto de vista de la persona trabajadora. Completarla de forma activa, y no solo "hacer clic", es parte de su responsabilidad.

### 3. Cumplir las políticas internas

Las políticas de igualdad, el protocolo de prevención de la violencia y el acoso y el reglamento interno forman parte de las reglas de trabajo.

### 4. No tolerar ni encubrir

Quien presencia una situación de discriminación o acoso no debería mirar hacia otro lado. Cuando corresponda, debe usar los canales internos que la empresa haya establecido.

## Obligaciones reforzadas de quienes supervisan

Las jefaturas y supervisiones tienen un papel decisivo porque traducen las políticas en decisiones diarias: quién trabaja horas suplementarias, quién viaja, quién recibe una tarea visible o quién es recomendado para un ascenso.

| Decisión cotidiana | Pregunta de control |
|---|---|
| Asignar horas suplementarias | ¿Se ofrecen con un criterio rotativo y conocido por todo el equipo? |
| Proponer candidaturas para ascenso | ¿Consideré a todas las personas que cumplen el perfil? |
| Evaluar el desempeño | ¿Uso indicadores medibles o impresiones personales? |
| Asignar trabajo de campo | ¿Pregunté a la persona o asumí su respuesta? |
| Responder a un comentario sexista | ¿Intervine o lo dejé pasar? |

## Un ejemplo integrador

En *Petroandes Servicios S.A.* (ficticia), una supervisora de mantenimiento nota que los bonos por disponibilidad se han asignado durante un año solo a técnicos varones. Revisa los registros y descubre que nadie ofreció la disponibilidad a las dos técnicas del área porque "seguro no podían". La supervisora establece un rol rotativo abierto a todo el personal calificado, informa a talento humano para revisar si corresponde corregir diferencias pasadas y comunica el criterio por escrito. Cumple así su obligación de no discriminar y ayuda al empleador a cumplir la suya.

## Idea clave

El empleador tiene la responsabilidad principal: pagar igual por trabajo de igual valor, no discriminar, capacitar, prevenir la violencia, proteger la maternidad y la paternidad, y garantizar condiciones seguras. El directorio y el representante legal orientan esas decisiones. Las personas trabajadoras, y especialmente quienes supervisan, deben respetar, participar, cumplir las políticas y no encubrir la discriminación.',null,null),
('d0000000-0000-4000-8000-000000000001',6,'Caso 1: El bono de campo que nunca llegó','caso',10,'Andrea Cevallos es ingeniera de producción en Petroandes Servicios S.A., una empresa ficticia que presta servicios de mantenimiento a pozos en la Amazonía. Trabaja en la oficina de operaciones de Quito con el mismo cargo y nivel que sus colegas Diego y Ramiro. Al revisar un reporte de nómina, Andrea nota que ellos reciben un bono por rotación en campo que ella nunca ha recibido. Pregunta a su jefe, el ingeniero Patricio Mena, y él responde con naturalidad: "No te mandamos a campo porque el campamento no tiene habitaciones para mujeres y, además, pensamos que con tu hija pequeña no te convenía". Andrea nunca fue consultada. Tiene la certificación técnica requerida y ha manifestado en dos evaluaciones su interés en ganar experiencia de campo, porque es un requisito para postular a superintendente. El campamento efectivamente tiene un solo módulo de dormitorios y un baño compartido. Patricio debe responder a la solicitud formal de Andrea, que pide ser incluida en la rotación.','{"context":"Andrea Cevallos es ingeniera de producción en Petroandes Servicios S.A., una empresa ficticia que presta servicios de mantenimiento a pozos en la Amazonía. Trabaja en la oficina de operaciones de Quito con el mismo cargo y nivel que sus colegas Diego y Ramiro. Al revisar un reporte de nómina, Andrea nota que ellos reciben un bono por rotación en campo que ella nunca ha recibido. Pregunta a su jefe, el ingeniero Patricio Mena, y él responde con naturalidad: \"No te mandamos a campo porque el campamento no tiene habitaciones para mujeres y, además, pensamos que con tu hija pequeña no te convenía\". Andrea nunca fue consultada. Tiene la certificación técnica requerida y ha manifestado en dos evaluaciones su interés en ganar experiencia de campo, porque es un requisito para postular a superintendente. El campamento efectivamente tiene un solo módulo de dormitorios y un baño compartido. Patricio debe responder a la solicitud formal de Andrea, que pide ser incluida en la rotación.","decision_prompt":"¿Qué debería hacer Patricio, como jefe inmediato, frente a la solicitud de Andrea?","options":["Incluir a Andrea en la rotación, coordinar con la gerencia y seguridad la adecuación de dormitorios y baños, y pedir a talento humano revisar la diferencia de bonos.","Explicar a Andrea que, mientras no haya infraestructura, no puede ir a campo, y ofrecerle a cambio un curso de liderazgo.","Preguntarle a Andrea si está segura de dejar a su hija y, si insiste, enviarla a campo sin cambiar nada en el campamento."]}'::jsonb,'[{"consequence":"Andrea se incorpora a la rotación tras una adecuación básica del campamento. Talento humano revisa la asignación del bono y establece un criterio rotativo y abierto. Andrea cumple el requisito para postular a superintendente.","feedback":"Es la mejor respuesta. Corrige la exclusión, que se basaba en un supuesto sobre sus responsabilidades familiares y en una carencia de infraestructura que es responsabilidad del empleador. Además, atiende el efecto salarial: el bono es parte de la remuneración y su asignación desigual afecta el principio de igual remuneración por trabajo de igual valor.","is_best":true},{"consequence":"Andrea sigue sin experiencia de campo ni bono. La diferencia salarial se mantiene y su carrera queda estancada. El problema de infraestructura no se resuelve y afecta a futuras contrataciones.","feedback":"La falta de instalaciones adecuadas no justifica excluir a una trabajadora: proveerlas es obligación del empleador. Un curso no compensa la pérdida del bono ni el requisito de ascenso. La medida mantiene una situación discriminatoria.","is_best":false},{"consequence":"Andrea se siente cuestionada por su maternidad. Va a campo en condiciones inadecuadas de privacidad y seguridad, lo que genera incomodidad y riesgos. La diferencia de bonos pasados no se revisa.","feedback":"Cuestionar a una trabajadora por su maternidad refuerza estereotipos y no corresponde a la jefatura: la decisión sobre su vida familiar es de ella. Enviarla sin adecuar las instalaciones traslada a la trabajadora un problema que el empleador debe resolver.","is_best":false}]'::jsonb),
('d0000000-0000-4000-8000-000000000001',7,'Caso 2: Capacitación solo para el personal operativo','caso',10,'Metalmecánica del Pichincha Cía. Ltda., una empresa ficticia con 180 trabajadores en el sur de Quito, prepara su planificación anual de formación. La jefa de talento humano, Verónica Paredes, propone un programa de 12 horas sobre los cuatro temas del artículo 3 reformado del Acuerdo MDT-2025-006. El gerente general, que es también representante legal, revisa la propuesta y pide dos cambios: primero, que la capacitación se dicte solo al personal de planta y bodega, "que es donde están los problemas"; segundo, que el directorio y la gerencia queden exentos porque "no tienen tiempo y ya conocen el tema". Además, sugiere computar como parte de las horas un taller de cuatro horas sobre seguridad industrial dictado el año anterior, que trató uso de EPP y manejo de químicos, pero no abordó igualdad ni no discriminación. Verónica sabe que la planta trabaja en tres turnos y que parte del personal de bodega tiene conectividad limitada. Debe presentar la versión final de la planificación en la próxima reunión de gerencia.','{"context":"Metalmecánica del Pichincha Cía. Ltda., una empresa ficticia con 180 trabajadores en el sur de Quito, prepara su planificación anual de formación. La jefa de talento humano, Verónica Paredes, propone un programa de 12 horas sobre los cuatro temas del artículo 3 reformado del Acuerdo MDT-2025-006. El gerente general, que es también representante legal, revisa la propuesta y pide dos cambios: primero, que la capacitación se dicte solo al personal de planta y bodega, \"que es donde están los problemas\"; segundo, que el directorio y la gerencia queden exentos porque \"no tienen tiempo y ya conocen el tema\". Además, sugiere computar como parte de las horas un taller de cuatro horas sobre seguridad industrial dictado el año anterior, que trató uso de EPP y manejo de químicos, pero no abordó igualdad ni no discriminación. Verónica sabe que la planta trabaja en tres turnos y que parte del personal de bodega tiene conectividad limitada. Debe presentar la versión final de la planificación en la próxima reunión de gerencia.","decision_prompt":"¿Cómo debería Verónica ajustar la planificación?","options":["Aceptar los cambios para no confrontar a la gerencia y registrar las 12 horas más las 4 horas del taller de seguridad.","Mantener el programa de 12 horas para todo el personal, incluir al directorio y al representante legal con una modalidad flexible, y no computar el taller de seguridad.","Incluir a todo el personal, pero reducir el programa a 6 horas y completar las restantes con el taller de seguridad."]}'::jsonb,'[{"consequence":"La empresa capacita solo a una parte del personal y computa horas que no cubren los temas exigidos. Ante una verificación, la planificación evidencia incumplimientos de destinatarios y contenidos.","feedback":"El reglamento reformado incluye a todas las personas trabajadoras, a los miembros del directorio y al representante legal. Solo se reconocen horas de otras capacitaciones obligatorias si cubren los literales a) a d); un taller de seguridad industrial sin esos contenidos no califica.","is_best":false},{"consequence":"La planificación cumple con destinatarios, carga horaria y temas. El directorio y el gerente completan los módulos en modalidad virtual asincrónica y sesiones breves sincrónicas, compatibles con sus agendas.","feedback":"Es la mejor respuesta. Respeta la carga horaria anual de 10 a 40 horas, alcanza a todos los destinatarios del sector privado y usa la flexibilidad de modalidades que permite el reglamento. Evita computar horas que no cubren los temas obligatorios.","is_best":true},{"consequence":"Todos participan, pero el programa no alcanza el mínimo anual de 10 horas en los temas exigidos, porque el taller de seguridad no trata igualdad ni no discriminación.","feedback":"Ampliar los destinatarios es correcto, pero la carga horaria debe estar entre 10 y 40 horas y las horas reconocidas de otros programas deben cubrir efectivamente los literales a) a d). La opción mantiene un incumplimiento.","is_best":false}]'::jsonb),
('d0000000-0000-4000-8000-000000000001',8,'Caso 3: La licencia de paternidad del soldador','caso',10,'Javier Toapanta es soldador calificado en Planta Norte, una planta ficticia de fabricación de tanques de almacenamiento para la industria petrolera. Su pareja dará a luz en tres semanas y Javier informa a su supervisor, Hernán Lasso, que tomará la licencia de paternidad. Hernán está preocupado: la planta tiene un pedido urgente y Javier es uno de los dos soldadores certificados para una técnica especial. En una conversación informal, Hernán le dice: "Mira, la licencia está bien para los de oficina; aquí los hombres de verdad no dejan botado el trabajo. Si te la tomas, olvídate del ascenso a jefe de cuadrilla". Javier se siente presionado y comenta la situación con una compañera del comité de empresa. En el equipo hay además una soldadora, Mayra Chicaiza, que está a pocas semanas de completar la certificación en esa técnica, pero su examen fue postergado dos veces por falta de cupo. El jefe de producción, enterado del problema, pide a Hernán una propuesta para cubrir el pedido.','{"context":"Javier Toapanta es soldador calificado en Planta Norte, una planta ficticia de fabricación de tanques de almacenamiento para la industria petrolera. Su pareja dará a luz en tres semanas y Javier informa a su supervisor, Hernán Lasso, que tomará la licencia de paternidad. Hernán está preocupado: la planta tiene un pedido urgente y Javier es uno de los dos soldadores certificados para una técnica especial. En una conversación informal, Hernán le dice: \"Mira, la licencia está bien para los de oficina; aquí los hombres de verdad no dejan botado el trabajo. Si te la tomas, olvídate del ascenso a jefe de cuadrilla\". Javier se siente presionado y comenta la situación con una compañera del comité de empresa. En el equipo hay además una soldadora, Mayra Chicaiza, que está a pocas semanas de completar la certificación en esa técnica, pero su examen fue postergado dos veces por falta de cupo. El jefe de producción, enterado del problema, pide a Hernán una propuesta para cubrir el pedido.","decision_prompt":"¿Qué debería proponer Hernán al jefe de producción?","options":["Pedir a Javier que postergue la licencia hasta terminar el pedido, a cambio de un día libre adicional.","Respetar la licencia, retractarse del comentario sobre el ascenso, y planificar con producción la cobertura: reprogramar entregas parciales, reasignar al otro soldador certificado y acelerar la certificación de Mayra.","Respetar la licencia, pero registrar en la evaluación de desempeño de Javier que \"priorizó asuntos personales sobre la producción\"."]}'::jsonb,'[{"consequence":"Javier acepta por temor a perder el ascenso. Su familia pierde el apoyo en los primeros días tras el nacimiento y el equipo aprende que ejercer ese derecho tiene costo.","feedback":"La licencia de paternidad es un derecho y no se negocia a cambio de compensaciones informales. Presionar para postergarla vulnera el derecho y contradice la corresponsabilidad promovida por el Convenio 156 de la OIT.","is_best":false},{"consequence":"Javier toma su licencia sin represalias. El pedido se entrega con un ajuste acordado con el cliente y la planta reduce su dependencia de dos personas al certificar a Mayra.","feedback":"Es la mejor respuesta. Garantiza el derecho, elimina la amenaza de represalia y trata la cobertura como un problema de planificación del empleador. Además, fortalece la organización al ampliar las competencias del equipo con criterio de igualdad.","is_best":true},{"consequence":"Javier toma la licencia, pero su evaluación afecta su candidatura al ascenso. El comité de empresa observa la anotación como represalia y el clima laboral se deteriora.","feedback":"Permitir la licencia y luego penalizarla en la evaluación es una forma de represalia. El ejercicio de un derecho no puede afectar negativamente la evaluación ni las oportunidades de promoción.","is_best":false}]'::jsonb),
('d0000000-0000-4000-8000-000000000001',9,'Actividad de reflexión: derechos y obligaciones en mi puesto','reflexion',15,'Piense en su puesto y en su área de trabajo (planta, campo, taller, bodega u oficina). 1) Identifique un derecho laboral común y un derecho específico (maternidad, paternidad, lactancia o cuidado) que se apliquen en su entorno y describa si se ejercen con normalidad o si existen barreras. 2) Señale una obligación que usted tiene en materia de igualdad según su rol (persona trabajadora, supervisión, directorio o representación legal). 3) Proponga una acción concreta y realizable en los próximos tres meses para mejorar el cumplimiento de esa obligación.

**Pautas:** Una buena respuesta describe situaciones reales sin identificar a personas, distingue con claridad entre derecho común y derecho específico, relaciona la obligación con su rol concreto y plantea una acción específica (qué, quién, cuándo) en lugar de intenciones generales. Evite citar cifras o plazos legales que no haya verificado. La actividad no se califica con nota; la plataforma registra su entrega.',null,null);

insert into public.questions(module_id,statement,options,correct_index,justification,topic,difficulty,legal_source) values
('d0000000-0000-4000-8000-000000000001','Según el marco normativo ecuatoriano, ¿qué ocurre si una política interna de la empresa reduce un derecho laboral reconocido en la ley?','["La política prevalece porque fue aprobada por la empresa.","Prevalece el derecho reconocido en la ley sobre la política interna.","Se aplica la política si la persona trabajadora la firmó.","Se aplica la norma más reciente, sea cual sea su nivel."]'::jsonb,1,'Las normas inferiores, como las políticas internas, no pueden reducir derechos reconocidos en normas superiores. La firma de la persona trabajadora no convalida la renuncia a derechos (irrenunciabilidad), y la fecha no altera la jerarquía.','Jerarquía normativa','baja','Constitución de la República del Ecuador; Código del Trabajo'),
('d0000000-0000-4000-8000-000000000001','¿Qué convenio de la OIT establece el principio de igual remuneración entre mujeres y hombres por un trabajo de igual valor?','["Convenio 111.","Convenio 156.","Convenio 190.","Convenio 100."]'::jsonb,3,'El Convenio 100 trata la igualdad de remuneración. El 111 aborda la discriminación en el empleo, el 156 las responsabilidades familiares y el 190 la violencia y el acoso.','Convenios OIT','baja','Convenio 100 de la OIT'),
('d0000000-0000-4000-8000-000000000001','¿Cuál es la carga horaria anual de la capacitación obligatoria según el Acuerdo MDT-2025-006 reformado?','["Entre 10 y 40 horas, según la planificación del empleador.","Exactamente 20 horas para todo el personal.","Entre 4 y 10 horas, según el tamaño de la empresa.","Al menos 40 horas para personal directivo."]'::jsonb,0,'El reglamento reformado fija una carga de entre 10 y 40 horas anuales según la planificación del empleador. Las demás opciones inventan cantidades o diferencias que la norma no establece.','Capacitación obligatoria','baja','Acuerdo Ministerial MDT-2025-006, reformado por el Acuerdo Ministerial MTDH-2026-049'),
('d0000000-0000-4000-8000-000000000001','En el sector privado, ¿quiénes son destinatarios de la capacitación obligatoria?','["Solo el personal operativo y administrativo.","Solo las jefaturas y supervisiones.","Todas las personas trabajadoras, los miembros del directorio y el representante legal.","Solo quienes tienen contrato indefinido."]'::jsonb,2,'El reglamento reformado incluye a todas las personas trabajadoras, a los miembros del directorio y al representante legal, sin limitarse por cargo o tipo de contrato.','Destinatarios','baja','Acuerdo Ministerial MDT-2025-006, reformado por el Acuerdo Ministerial MTDH-2026-049'),
('d0000000-0000-4000-8000-000000000001','¿Cuál de los siguientes NO es uno de los temas obligatorios del artículo 3 reformado del Acuerdo MDT-2025-006?','["Igualdad de género.","Erradicación de la violencia y no discriminación laboral.","Gestión financiera y control presupuestario.","Derechos y obligaciones laborales de mujeres y hombres."]'::jsonb,2,'Los literales a) a d) son: derechos y obligaciones laborales; igualdad de género; erradicación de la violencia y no discriminación; e igualdad de oportunidades, inclusión y conciliación. La gestión financiera no figura entre ellos.','Temas obligatorios','media','Acuerdo Ministerial MDT-2025-006, reformado por el Acuerdo Ministerial MTDH-2026-049'),
('d0000000-0000-4000-8000-000000000001','Una empresa quiere computar las horas de su taller sobre el Protocolo de prevención de discriminación, violencia y acoso laboral. ¿Cuándo es posible?','["Cuando el taller cubre efectivamente los contenidos de los literales a) a d) del artículo 3 reformado.","Siempre, porque cualquier capacitación obligatoria se reconoce automáticamente.","Solo si el taller fue dictado por una institución pública.","Nunca, porque las horas de otros programas no se reconocen."]'::jsonb,0,'El reglamento reformado permite reconocer horas de otras capacitaciones obligatorias, como las del Plan de Igualdad o del Protocolo, siempre que cubran los literales a) a d). El reconocimiento no es automático ni depende de quién dicte el taller.','Reconocimiento de horas','media','Acuerdo Ministerial MDT-2025-006, reformado por el Acuerdo Ministerial MTDH-2026-049'),
('d0000000-0000-4000-8000-000000000001','¿Cómo califica el Acuerdo MDT-2025-006 reformado la falta de capacitación obligatoria?','["Como una recomendación sin consecuencias.","Como una infracción leve que solo genera un llamado de atención.","Como una falta que se subsana con un compromiso verbal.","Como una infracción grave."]'::jsonb,3,'La falta de capacitación se califica como infracción grave. Los montos de las sanciones están pendientes de validación jurídica en este curso.','Consecuencias','baja','Acuerdo Ministerial MDT-2025-006, reformado por el Acuerdo Ministerial MTDH-2026-049'),
('d0000000-0000-4000-8000-000000000001','¿Qué modalidades admite el reglamento reformado para la capacitación?','["Solo presencial y sincrónica.","Presencial, virtual o híbrida; sincrónica o asincrónica.","Solo virtual, para facilitar el registro.","Presencial o virtual, pero siempre sincrónica."]'::jsonb,1,'El reglamento reformado permite modalidades presencial, virtual o híbrida, y sincrónica o asincrónica, lo que facilita llegar a personal de campo y de oficina.','Modalidades','baja','Acuerdo Ministerial MDT-2025-006, reformado por el Acuerdo Ministerial MTDH-2026-049'),
('d0000000-0000-4000-8000-000000000001','Dos puestos con nombres distintos ("analista de calidad" y "técnico de procesos") exigen competencias, esfuerzo, responsabilidad y condiciones equivalentes. ¿Qué implica el principio de trabajo de igual valor?','["Que deben recibir igual remuneración aunque los puestos tengan nombres distintos.","Que la remuneración puede variar libremente porque los nombres son distintos.","Que solo se comparan puestos con el mismo nombre en el organigrama.","Que la empresa debe fusionar ambos puestos en uno solo."]'::jsonb,0,'El principio del Convenio 100 compara el valor del trabajo según criterios objetivos, no la denominación del cargo. No exige fusionar puestos, sino remunerarlos igual si su valor es equivalente.','Igual valor','media','Convenio 100 de la OIT; Ley Orgánica para la Igualdad Salarial entre Mujeres y Hombres'),
('d0000000-0000-4000-8000-000000000001','En una operadora de servicios petroleros, los bonos de rotación en campo se asignan solo a hombres porque "las mujeres no van a campo". ¿Cuál es el análisis correcto?','["Es válido, porque los bonos no forman parte de la remuneración.","Es válido si las mujeres no reclamaron el bono.","Debe revisarse, porque los bonos integran la remuneración y su asignación basada en un estereotipo puede generar discriminación.","Es válido si los bonos se pagan con fondos de un contrato con el cliente."]'::jsonb,2,'La remuneración incluye componentes variables como bonos. Excluir a las mujeres por un supuesto sobre su disponibilidad es una práctica discriminatoria que afecta la igualdad salarial, independientemente del origen de los fondos o de si hubo reclamo.','Remuneración total','media','Convenio 100 de la OIT; Convenio 111 de la OIT'),
('d0000000-0000-4000-8000-000000000001','¿Cuál de estas prácticas en un proceso de selección para operador de planta es discriminatoria?','["Exigir la licencia o certificación requerida para operar el equipo.","Preguntar a la candidata si planea tener hijos en los próximos años.","Evaluar conocimientos de normas de seguridad industrial.","Verificar experiencia previa en puestos similares."]'::jsonb,1,'Preguntar por planes de maternidad no guarda relación con la capacidad para el puesto y constituye discriminación por sexo y responsabilidades familiares. Las demás opciones son requisitos objetivos vinculados al trabajo.','Acceso al empleo','media','Convenio 111 de la OIT; Constitución de la República del Ecuador'),
('d0000000-0000-4000-8000-000000000001','Una técnica de laboratorio que manipula solventes informa que está embarazada. ¿Cuál es la actuación más adecuada del empleador?','["Enviarla a su casa sin remuneración hasta el parto.","Trasladarla a un puesto de menor categoría y remuneración.","Mantenerla en su puesto sin cambios para no tratarla diferente.","Evaluar los riesgos y asignarle temporalmente funciones compatibles de su mismo nivel, sin reducir su remuneración."]'::jsonb,3,'La protección del embarazo exige evaluar riesgos y adecuar el puesto cuando sea necesario, sin desmejorar la categoría ni la remuneración. Mantenerla expuesta ignora el riesgo; enviarla a casa o degradarla constituye trato desfavorable.','Protección del embarazo','media','Código del Trabajo; Convenio 111 de la OIT'),
('d0000000-0000-4000-8000-000000000001','¿Qué describe mejor el concepto de corresponsabilidad en el cuidado?','["Que las mujeres cuidan y los hombres colaboran cuando pueden.","Que el cuidado corresponde exclusivamente a la familia.","Que la empresa asume todo el cuidado de las hijas e hijos del personal.","Que el cuidado se comparte entre mujeres y hombres, y también entre familias, empresas y Estado."]'::jsonb,3,'La corresponsabilidad implica un reparto equitativo del cuidado entre mujeres y hombres y entre los distintos actores sociales. No se reduce a la "ayuda" masculina ni traslada todo el cuidado a un solo actor.','Corresponsabilidad','media','Convenio 156 de la OIT'),
('d0000000-0000-4000-8000-000000000001','Un supervisor le dice a un soldador que, si toma su licencia de paternidad, "se olvide del ascenso". ¿Cómo debe calificarse esta conducta?','["Como una sugerencia válida por necesidades de producción.","Como una presión indebida que puede constituir represalia por el ejercicio de un derecho.","Como una decisión legítima de la jefatura sobre ascensos.","Como un tema personal que no involucra al empleador."]'::jsonb,1,'La licencia de paternidad es un derecho. Condicionar oportunidades de ascenso a no ejercerlo es una presión indebida que puede constituir represalia, y compromete la responsabilidad del empleador por los actos de sus mandos.','Licencia de paternidad','media','Código del Trabajo; Convenio 156 de la OIT'),
('d0000000-0000-4000-8000-000000000001','¿Por qué el Acuerdo MDT-2025-006 reformado incluye al directorio y al representante legal entre los destinatarios de la capacitación?','["Porque deben dictar personalmente la capacitación al resto del personal.","Porque así se reduce la carga horaria del personal operativo.","Porque son destinatarios expresos en el sector privado y sus decisiones sobre políticas, presupuestos y salarios inciden en la igualdad.","Porque solo ellos responden ante la autoridad laboral."]'::jsonb,2,'La norma los incluye expresamente como destinatarios en el sector privado. Su formación es relevante porque aprueban políticas y recursos que afectan la igualdad. No se les exige dictar la capacitación ni reduce la carga del resto.','Destinatarios','alta','Acuerdo Ministerial MDT-2025-006, reformado por el Acuerdo Ministerial MTDH-2026-049'),
('d0000000-0000-4000-8000-000000000001','Una empresa dictó una charla de una hora sobre acoso laboral a todo su personal y la registró como cumplimiento anual. ¿Cuál es el problema principal?','["No alcanza el mínimo anual de 10 horas ni cubre todos los temas de los literales a) a d).","La charla debió ser presencial obligatoriamente.","El acoso laboral no forma parte de los temas de la capacitación.","Solo debía dirigirse a mujeres."]'::jsonb,0,'La carga horaria mínima es de 10 horas anuales y deben cubrirse los cuatro temas del artículo 3 reformado. La modalidad virtual también es válida, el literal c) sí incluye violencia y no discriminación, y la capacitación es para todas las personas.','Cumplimiento','media','Acuerdo Ministerial MDT-2025-006, reformado por el Acuerdo Ministerial MTDH-2026-049'),
('d0000000-0000-4000-8000-000000000001','Una persona trabajadora firmó un documento en el que "renuncia" a su permiso de lactancia para conservar un bono de productividad. ¿Qué efecto tiene?','["Es válido, porque fue una decisión voluntaria.","El documento no elimina el derecho, por el principio de irrenunciabilidad de los derechos laborales.","Es válido si fue firmado ante talento humano.","Es válido solo durante el primer mes."]'::jsonb,1,'Los derechos laborales son irrenunciables; un documento firmado no los extingue. Además, condicionar un bono a renunciar al permiso de lactancia es una práctica discriminatoria.','Irrenunciabilidad','alta','Constitución de la República del Ecuador; Código del Trabajo'),
('d0000000-0000-4000-8000-000000000001','Una supervisora descubre que, durante un año, las horas suplementarias de su área se ofrecieron solo a técnicos varones porque "seguro las técnicas no podían". ¿Cuál es la respuesta más completa?','["Establecer un rol rotativo abierto a todo el personal calificado, documentar el criterio e informar a talento humano para evaluar si corresponde corregir diferencias pasadas.","Mantener el sistema, ya que nadie reclamó.","Ofrecer las horas solo a las técnicas durante el próximo año para compensar.","Eliminar las horas suplementarias del área."]'::jsonb,0,'La respuesta corrige la causa (un supuesto estereotipado), establece un criterio transparente y atiende el posible efecto salarial pasado. Excluir ahora a los hombres reproduce la desigualdad, y eliminar las horas no resuelve el problema.','Obligaciones de supervisión','alta','Convenio 100 de la OIT; Convenio 111 de la OIT'),
('d0000000-0000-4000-8000-000000000001','Un campamento petrolero solo tiene dormitorios y baños compartidos, y por eso la empresa no asigna mujeres a campo. ¿Qué análisis es correcto?','["La exclusión es válida mientras no existan instalaciones separadas.","La responsabilidad de adecuar las instalaciones recae en las trabajadoras.","La exclusión es válida si se compensa con un bono menor.","Proveer instalaciones adecuadas es obligación del empleador; la carencia no justifica excluir a las mujeres de oportunidades."]'::jsonb,3,'Garantizar condiciones seguras y dignas para todas las personas es obligación del empleador. Usar la falta de infraestructura para excluir a las mujeres convierte una omisión de la empresa en una barrera discriminatoria.','Condiciones de trabajo','alta','Convenio 111 de la OIT; Código del Trabajo'),
('d0000000-0000-4000-8000-000000000001','Según la reforma introducida por el Acuerdo Ministerial MTDH-2026-049, ¿cuál de estas afirmaciones es correcta?','["Fue publicado en el Registro Oficial No. 429 y entró en vigencia un año después.","Derogó el Acuerdo MDT-2025-006 en su totalidad.","Fue suscrito el 30 de noviembre de 2026, rige desde su suscripción y derogó el Acuerdo MDT-2025-185.","Eliminó la obligación de capacitar al representante legal."]'::jsonb,2,'El Acuerdo MTDH-2026-049 reformó (no derogó) el Acuerdo MDT-2025-006; rige desde su suscripción el 30 de noviembre de 2026, fue publicado en el Registro Oficial No. 429 y derogó el Acuerdo MDT-2025-185. Mantiene al representante legal como destinatario.','Reforma normativa','alta','Acuerdo Ministerial MTDH-2026-049');

insert into public.modules(id,course_id,position,code,title,topic_code,description,objectives,minutes_plan,instructional_rationale,summary_md,glossary,references_list,video_script,legal_status)
values ('d0000000-0000-4000-8000-000000000002','c0000000-0000-4000-8000-000000000001',2,'M2','Igualdad de género','b','Este módulo desarrolla los conceptos que permiten analizar el trabajo con perspectiva de género: sexo, género, roles, estereotipos y sesgos inconscientes. Examina la segregación ocupacional en la industria y el sector petrolero, el uso de lenguaje e imágenes inclusivos y la diferencia entre igualdad formal e igualdad sustantiva, con herramientas para liderar y decidir con perspectiva de género.','["Al finalizar, la persona participante podrá diferenciar los conceptos de sexo, género, identidad de género, roles de género y estereotipos, aplicándolos a situaciones laborales.","Al finalizar, la persona participante podrá reconocer sesgos inconscientes frecuentes en la selección, asignación de tareas, evaluación, promoción y remuneración.","Al finalizar, la persona participante podrá analizar la segregación ocupacional horizontal y vertical en el sector industrial y petrolero a partir de datos desagregados por sexo.","Al finalizar, la persona participante podrá reformular comunicaciones e imágenes de la empresa con criterios de lenguaje inclusivo y claro.","Al finalizar, la persona participante podrá distinguir entre igualdad formal e igualdad sustantiva, y entre discriminación directa e indirecta.","Al finalizar, la persona participante podrá aplicar una guía de preguntas con perspectiva de género para evaluar decisiones de gestión."]'::jsonb,'{"lectura":55,"casos":30,"actividades":15,"evaluacion":20}'::jsonb,'La distribución de los 120 minutos responde a la naturaleza conceptual y aplicada del módulo. Las cinco lecciones reúnen alrededor de 4.500 palabras; a 150-180 palabras por minuto, su lectura directa demanda entre 27 y 32 minutos, y se suma tiempo para analizar tablas comparativas, aplicar las herramientas propuestas (prueba de la inversión, lista de verificación del lenguaje, guía de cinco preguntas), revisar el glosario y ver el video de 5-7 minutos; por eso se asignan 55 minutos, 11 por lección. Los tres casos prácticos exigen leer el contexto, identificar sesgos o estereotipos en juego, elegir una opción y reflexionar sobre la retroalimentación: unos 10 minutos por caso, 30 en total. La actividad de reflexión, que pide examinar decisiones y comunicaciones del propio puesto, requiere 15 minutos. La evaluación de 20 preguntas de opción múltiple se estima en un minuto por pregunta, es decir, 20 minutos.','## Resumen del módulo

**Sexo y género son conceptos distintos.** El sexo se refiere a características biológicas; el género, a las expectativas y comportamientos que la sociedad atribuye a las personas según su sexo. La identidad de género es la vivencia interna del género, y la orientación sexual se refiere a la atracción afectiva y sexual. La Constitución de la República del Ecuador prohíbe la discriminación por estas condiciones.

**Roles y estereotipos limitan y presionan.** Los roles de género asignan tradicionalmente el trabajo productivo a los hombres y el de cuidado a las mujeres, lo que genera la doble jornada. Los estereotipos ("el campo no es para mujeres", "un hombre que cuida no está comprometido") pueden convertirse en prejuicios y luego en discriminación. La prueba de la inversión ayuda a detectarlos.

**Los sesgos inconscientes influyen en todo el ciclo laboral.** Afinidad, confirmación, efecto halo, atribución, doble estándar y penalización por maternidad afectan la selección, las tareas, la evaluación, la promoción y la remuneración. Se reducen cambiando procesos: criterios previos, entrevistas estructuradas, paneles diversos, evidencia y revisión de patrones.

**La segregación ocupacional es horizontal y vertical.** En la industria y el petróleo, las mujeres se concentran en áreas administrativas y en niveles bajos, mientras operaciones y alta dirección son mayoritariamente masculinas. Se alimenta de estereotipos, infraestructura inadecuada, organización del tiempo y requisitos que se autoalimentan. Se aborda con diagnóstico desagregado, revisión de requisitos, adecuación de instalaciones y rutas de carrera visibles.

**El lenguaje y las imágenes comunican quién pertenece.** Sustantivos colectivos, cargos en femenino y desdoblamientos moderados hacen visible a todo el personal; las imágenes deben mostrar diversidad en roles técnicos y de liderazgo. La comunicación inclusiva debe acompañarse de prácticas igualitarias.

**La igualdad formal no basta.** Aplicar las mismas reglas a todas las personas puede producir resultados desiguales (discriminación indirecta). La igualdad sustantiva exige remover obstáculos, considerar el cuidado y, cuando corresponda, adoptar acciones afirmativas. El liderazgo con perspectiva de género decide con datos, transparencia y corresponsabilidad.','[{"term":"Sexo","definition":"Conjunto de características biológicas con las que se clasifica a las personas, habitualmente como mujeres u hombres."},{"term":"Género","definition":"Conjunto de ideas, expectativas, comportamientos y valores que una sociedad atribuye a las personas según su sexo; es una construcción social que puede cambiar."},{"term":"Identidad de género","definition":"Vivencia interna e individual del género tal como cada persona la siente, que puede corresponder o no con el sexo asignado al nacer."},{"term":"Roles de género","definition":"Tareas y funciones que una sociedad asigna de forma diferenciada a mujeres y hombres, como el trabajo productivo y el de cuidado."},{"term":"Estereotipo de género","definition":"Idea simplificada y generalizada sobre cómo son o deben comportarse las personas por ser mujeres u hombres."},{"term":"Sesgo inconsciente","definition":"Preferencia o asociación automática y no deliberada que influye en cómo percibimos y evaluamos a las personas."},{"term":"Segregación ocupacional","definition":"Distribución desigual de mujeres y hombres entre ocupaciones o áreas (horizontal) y entre niveles jerárquicos (vertical)."},{"term":"Techo de cristal","definition":"Barreras invisibles que impiden a mujeres calificadas acceder a los cargos de mayor jerarquía."},{"term":"Igualdad formal","definition":"Aplicación de las mismas normas y reglas a todas las personas, sin distinciones explícitas."},{"term":"Igualdad sustantiva","definition":"Igualdad real de oportunidades y de ejercicio de derechos, que exige remover obstáculos y considerar las diferentes situaciones de partida."},{"term":"Discriminación indirecta","definition":"Efecto desproporcionadamente perjudicial para un grupo que produce una regla o práctica aparentemente neutral, sin justificación objetiva."},{"term":"Perspectiva de género","definition":"Forma de análisis que examina cómo una situación, decisión o política afecta de manera distinta a mujeres y hombres."}]'::jsonb,'[{"citation":"Constitución de la República del Ecuador.","status":"verificado","note":"Citada de forma general: igualdad formal y material, no discriminación por sexo, identidad de género y orientación sexual, y acciones afirmativas."},{"citation":"Organización Internacional del Trabajo. Convenio 100 sobre igualdad de remuneración.","status":"verificado","note":"Base para analizar el valor de ocupaciones feminizadas y masculinizadas."},{"citation":"Organización Internacional del Trabajo. Convenio 111 sobre la discriminación (empleo y ocupación).","status":"verificado","note":"Prohíbe distinciones, exclusiones o preferencias que alteren la igualdad de oportunidades y de trato."},{"citation":"Organización Internacional del Trabajo. Convenio 156 sobre los trabajadores con responsabilidades familiares.","status":"verificado","note":"Fundamento de la consideración de las responsabilidades de cuidado en la organización del trabajo."},{"citation":"Organización Internacional del Trabajo. Convenio 190 sobre la violencia y el acoso.","status":"verificado","note":"Relevante para comunicaciones, bromas e imágenes que generan ambientes hostiles."},{"citation":"Acuerdo Ministerial MDT-2025-006. Reglamento para operativizar las obligaciones de la Ley Orgánica para la Igualdad Salarial entre Mujeres y Hombres.","status":"verificado","note":"El literal b) del artículo 3 reformado establece la igualdad de género como tema obligatorio de capacitación."},{"citation":"Acuerdo Ministerial MTDH-2026-049, suscrito el 30 de noviembre de 2026, publicado en el Registro Oficial No. 429.","status":"verificado","note":"Reforma el Acuerdo MDT-2025-006."},{"citation":"Código del Trabajo del Ecuador.","status":"verificado","note":"Citado de forma general en relación con la no discriminación en el empleo."},{"citation":"Ley Orgánica para la Igualdad Salarial entre Mujeres y Hombres.","status":"pendiente_validacion","note":"Citada de forma general; verificar texto vigente."}]'::jsonb,'[Pantalla: logotipo de HIGIASA ACADEMY. Título: "Módulo 2 — Igualdad de género". Música suave.]

NARRACIÓN: Bienvenida, bienvenido al Módulo 2. Hoy vamos a ponernos unos lentes nuevos: los de la perspectiva de género. No para ver cosas que no existen, sino para notar lo que a veces pasa desapercibido en nuestras decisiones diarias.

[Pantalla: dos columnas animadas. A la izquierda "Sexo: biológico". A la derecha "Género: social y cultural".]

NARRACIÓN: Empecemos por dos palabras que a menudo se confunden. El sexo se refiere a características biológicas. El género, a lo que la sociedad espera de nosotros por ser mujeres u hombres. Que una mujer pueda gestar es biológico. Que se espere que sea siempre ella quien deje el trabajo para cuidar es una expectativa de género. Y las expectativas se pueden cambiar.

[Pantalla: frases en globos de diálogo que aparecen y se tachan: "El campo no es para mujeres", "Los hombres no piden permiso para cuidar".]

NARRACIÓN: Los estereotipos son ideas simplificadas sobre cómo son o deben ser las personas. Limitan a quienes podrían ocupar un puesto y presionan a quienes sienten que deben comportarse de cierta manera. Una herramienta simple: la prueba de la inversión. ¿Diría o haría lo mismo si la persona fuera de otro sexo? Si la respuesta es no, hay un estereotipo en juego.

[Pantalla: ícono de un cerebro con flechas que representan atajos. Lista breve: afinidad, confirmación, doble estándar.]

NARRACIÓN: Además, todas las personas tenemos sesgos inconscientes: atajos mentales que nos hacen preferir a quien se parece a nosotros o exigir más pruebas a ciertos grupos. La solución no es sentirse culpable, sino cambiar los procesos: criterios definidos antes de evaluar, entrevistas estructuradas, paneles diversos y decisiones basadas en evidencia.

[Pantalla: organigrama ficticio coloreado. Las áreas operativas en un color, las administrativas en otro. Leyenda: "Datos ficticios".]

NARRACIÓN: Cuando miramos un organigrama con estos lentes, a veces aparece la segregación ocupacional: mujeres concentradas en áreas administrativas y pocas en operaciones o en la alta dirección. Esto se alimenta de estereotipos, de campamentos sin instalaciones adecuadas y de requisitos que nunca se ofrecieron a todas las personas.

[Pantalla: un anuncio "Se buscan soldadores, hombre" se transforma en "Se busca personal con experiencia en soldadura".]

NARRACIÓN: El lenguaje y las imágenes también cuentan. Nombrar a todas las personas, usar cargos en femenino cuando corresponde y mostrar diversidad en los roles técnicos ayuda a que todas y todos se sientan parte. Pero ojo: cambiar las palabras sin cambiar las prácticas no es suficiente.

[Pantalla: dos escaleras. En una, todas las personas reciben la misma escalera aunque parten de alturas distintas. En la otra, se ajusta la base para que todas lleguen.]

NARRACIÓN: Por último, la diferencia entre igualdad formal y sustantiva. La formal aplica las mismas reglas a todas las personas. La sustantiva se pregunta si esas reglas producen oportunidades reales. Una regla aparentemente neutral puede excluir a un grupo: eso es discriminación indirecta.

[Pantalla: lista de cinco preguntas para decidir con perspectiva de género.]

NARRACIÓN: Liderar con perspectiva de género es preguntarse, antes de decidir, a quién afecta una medida, si tiene efectos distintos en mujeres y hombres, si deja en desventaja a quienes cuidan, qué datos la sustentan y cómo se va a monitorear. Le invitamos a continuar con las lecciones y los casos. Nos vemos en el siguiente módulo.

[Pantalla: cierre con logotipo de HIGIASA ACADEMY.]','borrador');

insert into public.lessons(module_id,position,title,kind,estimated_minutes,content_md,case_public,case_feedback) values
('d0000000-0000-4000-8000-000000000002',1,'2.1 Sexo, género, roles y estereotipos: conceptos para el trabajo','lectura',11,'## Por qué importan las palabras precisas

Muchas discusiones sobre igualdad se estancan porque las personas usan las mismas palabras con significados distintos. Cuando un gerente dice "aquí no hay problema de género, tratamos a todos igual" y una trabajadora responde "el problema es que el trabajo está pensado para hombres", ambos pueden tener parte de razón, pero hablan de cosas diferentes. Esta lección le da un vocabulario común para analizar situaciones laborales con rigor.

## Sexo y género: no son sinónimos

- **Sexo** se refiere a las características biológicas (anatómicas, fisiológicas, cromosómicas) con las que se clasifica a las personas, habitualmente como mujeres u hombres.
- **Género** se refiere al conjunto de ideas, expectativas, comportamientos y valores que una sociedad atribuye a las personas según su sexo. Es una construcción social y cultural: cambia entre épocas, lugares y grupos.

Un ejemplo sencillo: que una mujer pueda gestar es una característica asociada al sexo. Que se espere que sea ella quien deje de trabajar para cuidar a los hijos es una expectativa de género. La primera es biológica; la segunda es social y, por tanto, puede transformarse.

En el trabajo, esta distinción es decisiva. La mayoría de las diferencias de trato entre mujeres y hombres en una empresa no se explican por el sexo, sino por expectativas de género: quién "sirve" para mandar, quién "aguanta" el campo, quién "es más ordenada" para la bodega.

## Identidad de género y orientación sexual

Para completar el vocabulario:

- **Identidad de género** es la vivencia interna e individual del género tal como cada persona la siente, que puede corresponder o no con el sexo asignado al nacer.
- **Orientación sexual** se refiere a la atracción afectiva y sexual hacia otras personas.

La Constitución de la República del Ecuador reconoce la igualdad y prohíbe la discriminación, entre otras razones, por sexo, identidad de género y orientación sexual. En la empresa, esto significa que ninguna de estas condiciones puede ser motivo de exclusión, burla o trato desfavorable.

## Roles de género

Los **roles de género** son las tareas y funciones que una sociedad asigna de forma diferenciada a mujeres y hombres. Tradicionalmente se han distinguido:

| Tipo de rol | Descripción | Asignación tradicional |
|---|---|---|
| Productivo | Trabajo remunerado que genera bienes, servicios o ingresos | Asociado a los hombres |
| Reproductivo o de cuidado | Cuidado de hijas, hijos, personas mayores o enfermas; tareas del hogar | Asociado a las mujeres |
| Comunitario | Participación en organizaciones sociales, gremiales o barriales | Liderazgo asociado a hombres; apoyo asociado a mujeres |

Hoy la mayoría de las mujeres desempeña roles productivos, pero muchas siguen cargando con la mayor parte del trabajo de cuidado. Esto genera la llamada **doble jornada**: la jornada laboral más la jornada de cuidado no remunerada. Cuando una empresa organiza horarios, reuniones o rotaciones sin considerar esta realidad, puede estar afectando de manera desproporcionada a sus trabajadoras.

## Estereotipos de género

Un **estereotipo** es una idea simplificada y generalizada sobre cómo son o cómo deben comportarse las personas de un grupo. Los estereotipos de género atribuyen capacidades, intereses o actitudes a las personas solo por ser mujeres u hombres.

Algunos estereotipos frecuentes en el sector industrial y petrolero:

- "Las mujeres no tienen fuerza para el trabajo de planta."
- "Los hombres no saben organizar ni cuidar detalles."
- "Las mujeres son más emocionales; no sirven para supervisar cuadrillas."
- "Un hombre que pide permiso para cuidar a su hijo no está comprometido."
- "El campo es muy duro para una mujer."

Los estereotipos tienen dos efectos dañinos. Primero, **limitan**: impiden que personas competentes accedan a puestos para los que están calificadas. Segundo, **presionan**: obligan a las personas a comportarse según lo que se espera de ellas, por ejemplo, un supervisor que no se atreve a pedir licencia de paternidad por temor a ser visto como "débil".

## Del estereotipo a la discriminación

El recorrido suele ser el siguiente:

1. **Estereotipo:** "Las mujeres no aguantan el campo."
2. **Prejuicio:** una valoración negativa basada en el estereotipo: "Contratar mujeres para campo es un riesgo."
3. **Discriminación:** una conducta concreta: no considerar a mujeres en la convocatoria para técnicos de campo.

Romper la cadena en cualquiera de sus eslabones evita el daño. La forma más eficaz es basar las decisiones en **requisitos objetivos del puesto** y no en suposiciones sobre grupos.

## Estereotipos que también afectan a los hombres

La perspectiva de género no se ocupa solo de las mujeres. Los mandatos de masculinidad tradicional —no mostrar vulnerabilidad, asumir riesgos innecesarios, priorizar siempre el trabajo sobre la familia— tienen consecuencias en la salud y la seguridad. En operaciones de alto riesgo, un trabajador que no reporta una lesión o que omite un procedimiento para "demostrar que puede" pone en peligro su vida y la de su equipo.

## Una herramienta práctica: la prueba de la inversión

Ante una decisión o un comentario, pregúntese: **¿diría o haría lo mismo si la persona fuera de otro sexo?** Si la respuesta es no, probablemente está operando un estereotipo. Por ejemplo: "¿Le preguntaría a un candidato varón cómo organizará el cuidado de sus hijos si lo enviamos a campo?" Si no se lo preguntaría, tampoco corresponde preguntárselo a una candidata.

## Idea clave

El sexo es biológico; el género es social y puede cambiar. Los roles y estereotipos de género asignan tareas y capacidades según el sexo, limitan oportunidades y presionan a mujeres y hombres. Distinguir estos conceptos permite identificar cuándo una decisión laboral se basa en una suposición y no en un requisito real del puesto.',null,null),
('d0000000-0000-4000-8000-000000000002',2,'2.2 Sesgos inconscientes en las decisiones laborales','lectura',11,'## Decidimos menos racionalmente de lo que creemos

Toda persona toma cientos de decisiones al día usando atajos mentales. Esos atajos son útiles para actuar rápido, pero también nos llevan a errores sistemáticos. Cuando esos errores se basan en asociaciones aprendidas sobre grupos de personas, hablamos de **sesgos inconscientes** o implícitos. Lo importante de esta lección es entender que tener sesgos no convierte a nadie en "mala persona": los aprendemos del entorno. Lo que sí es responsabilidad de cada quien es reconocerlos y reducir su impacto en decisiones que afectan a otras personas.

## Qué es un sesgo inconsciente

Un **sesgo inconsciente** es una preferencia o asociación automática, no deliberada, que influye en cómo percibimos y evaluamos a las personas. A diferencia del prejuicio consciente, quien tiene el sesgo normalmente no se da cuenta de que lo tiene y puede, incluso, defender sinceramente la igualdad.

## Sesgos frecuentes en el entorno laboral

| Sesgo | En qué consiste | Ejemplo en industria o petróleo |
|---|---|---|
| Afinidad | Preferir a quienes se parecen a nosotros | El superintendente recomienda para ascenso a quien comparte su trayectoria y aficiones. |
| Confirmación | Buscar datos que confirmen lo que ya creemos | Se recuerdan los errores de la única ingeniera del turno y se olvidan los de sus colegas. |
| Efecto halo | Generalizar una impresión positiva a todo el desempeño | Un técnico seguro al hablar es considerado buen líder sin evidencia de resultados. |
| Atribución | Explicar los logros de unos por mérito y los de otros por suerte o ayuda | "Él resolvió la falla por su experiencia; ella tuvo suerte con el manual." |
| Doble estándar | Exigir más pruebas de competencia a un grupo | A una candidata se le piden más certificaciones que a un candidato para el mismo puesto. |
| Penalización por maternidad | Asumir menor compromiso de las madres | No se propone a una jefa de bodega para un proyecto porque "tiene hijos pequeños". |

## Dónde aparecen los sesgos

Los sesgos se cuelan en todo el ciclo de vida laboral:

- **Reclutamiento:** descripciones de puestos con lenguaje masculino, búsqueda de candidatos solo en redes cercanas, filtros por "presencia".
- **Entrevistas:** preguntas distintas según el sexo, valoración del "encaje cultural" sin definirlo.
- **Asignación de tareas:** a las mujeres se les encargan tareas de organización, actas o atención de visitas; a los hombres, tareas técnicas visibles.
- **Evaluación del desempeño:** comentarios sobre la personalidad de las mujeres ("es muy directa", "le falta carácter") y sobre los resultados de los hombres.
- **Promoción:** los ascensos se deciden en conversaciones informales donde algunas personas no están presentes.
- **Remuneración:** negociaciones salariales individuales en las que se premia a quien negocia de forma más agresiva y se penaliza a las mujeres que lo hacen.

## Estrategias para reducir el impacto de los sesgos

No basta con "proponerse" no tener sesgos. Las organizaciones que avanzan son las que **cambian los procesos** para que las decisiones dependan menos de impresiones. Algunas estrategias concretas:

1. **Definir criterios antes de evaluar.** Establecer por escrito los requisitos y el peso de cada criterio antes de revisar hojas de vida o candidaturas.
2. **Entrevistas estructuradas.** Hacer las mismas preguntas, en el mismo orden, a todas las personas candidatas, y calificar con una rúbrica.
3. **Paneles diversos.** Incluir a personas de distinto sexo, área y trayectoria en los comités de selección y promoción.
4. **Evidencia en las evaluaciones.** Exigir que cada calificación de desempeño se sustente en hechos y resultados medibles.
5. **Revisión de patrones.** Analizar periódicamente quién recibe tareas visibles, capacitación, horas suplementarias y ascensos, desagregando por sexo.
6. **Pausa deliberada.** Ante decisiones importantes, tomarse un momento para preguntarse: ¿qué evidencia tengo? ¿aplicaría el mismo criterio a otra persona?
7. **Anonimizar cuando sea posible.** Por ejemplo, revisar pruebas técnicas sin conocer el nombre de quien las rindió.

## Un ejemplo de proceso rediseñado

*Petroandes Servicios S.A.* (empresa ficticia) notó que, durante varios años, ninguna mujer había sido promovida a supervisora de pozo, aunque varias cumplían el perfil técnico. Al revisar el proceso, descubrió que las promociones se decidían por recomendación directa del superintendente, sin convocatoria abierta. La empresa cambió el procedimiento: publicó la vacante internamente, definió una rúbrica con criterios técnicos y de liderazgo, conformó un panel de tres personas de distinto sexo y área, y exigió que cada calificación se justificara por escrito. En el siguiente proceso, el grupo de candidaturas fue más amplio y la decisión pudo sustentarse con evidencia. El cambio no consistió en "elegir a una mujer", sino en garantizar que todas las personas calificadas fueran consideradas con los mismos criterios.

## Sesgos y seguridad

En operaciones de riesgo, los sesgos también afectan la seguridad. Si se asume que solo cierto perfil de persona "sabe" de un equipo, se pueden ignorar alertas legítimas de otras personas. Una cultura de seguridad sólida requiere escuchar a todas las personas con la misma atención, independientemente de su sexo, edad o cargo.

## Idea clave

Los sesgos inconscientes son atajos mentales que todas las personas tenemos y que influyen en la selección, la asignación de tareas, la evaluación, la promoción y la remuneración. Reducir su impacto exige criterios definidos de antemano, procesos estructurados, paneles diversos, decisiones basadas en evidencia y revisión periódica de patrones.',null,null),
('d0000000-0000-4000-8000-000000000002',3,'2.3 Segregación ocupacional en la industria y el sector petrolero','lectura',11,'## Un mapa que dice mucho

Si se dibuja el organigrama de muchas empresas industriales y petroleras marcando con un color a las mujeres y con otro a los hombres, suele aparecer un patrón: las mujeres se concentran en áreas administrativas, financieras, de talento humano o de laboratorio, y son pocas en operaciones, mantenimiento, perforación o en la alta dirección. Ese patrón tiene nombre: **segregación ocupacional**. Esta lección explica qué es, por qué ocurre y cómo puede abordarse desde la empresa.

Nota: los ejemplos numéricos de esta lección son **ficticios** y se usan solo para ilustrar conceptos. No representan estadísticas reales del sector.

## Dos formas de segregación

- **Segregación horizontal:** mujeres y hombres se concentran en distintos tipos de ocupaciones o áreas. Ejemplo: el área de mantenimiento mecánico casi solo tiene hombres y el área de facturación casi solo mujeres.
- **Segregación vertical:** mujeres y hombres se distribuyen de manera desigual en los niveles jerárquicos. Ejemplo: hay muchas analistas, pocas jefas y casi ninguna gerente o miembro del directorio.

Ambas formas suelen combinarse y tienen efectos salariales, porque las áreas y los niveles ocupados mayoritariamente por hombres tienden a tener más bonos, horas suplementarias, viáticos y oportunidades de ascenso.

## Metáforas que ayudan a entender

- **Techo de cristal:** barreras invisibles que impiden que mujeres calificadas lleguen a los cargos de mayor jerarquía. No hay una regla escrita que lo prohíba, pero en la práctica no llegan.
- **Suelo pegajoso:** factores que mantienen a muchas mujeres en puestos de base, con poca movilidad, por ejemplo, la falta de formación técnica o la carga de cuidado.
- **Paredes de cristal:** barreras que impiden moverse entre áreas, por ejemplo, de administración a operaciones, que suele ser la vía de ascenso en el sector.
- **Tubería que gotea:** imagen de cómo, en cada etapa de la carrera, se pierde una proporción de mujeres, hasta que en los niveles altos quedan muy pocas.

## Por qué ocurre en el sector

La segregación no es resultado de una sola causa. En la industria y el petróleo suelen combinarse:

1. **Estereotipos sobre la fuerza física y el riesgo.** Aunque gran parte del trabajo actual es tecnificado, persiste la idea de que "es trabajo de hombres".
2. **Infraestructura pensada para hombres.** Campamentos sin dormitorios ni baños adecuados, EPP en tallas únicas, uniformes que no se ajustan.
3. **Organización del tiempo.** Rotaciones largas en locaciones remotas, difíciles de conciliar con el cuidado si no existe corresponsabilidad.
4. **Redes informales.** Las oportunidades circulan en espacios donde las mujeres tienen menos presencia.
5. **Requisitos de experiencia que se autoalimentan.** Para ascender se exige experiencia de campo, pero a las mujeres no se les ofrece esa experiencia.
6. **Ausencia de referentes.** Cuando no hay mujeres en ciertos cargos, a otras les cuesta imaginarse allí y a quienes deciden les cuesta imaginarlas.

## Un ejemplo ficticio para analizar

*Metalmecánica del Pichincha Cía. Ltda.* revisa su distribución de personal (datos ficticios):

| Área | Mujeres | Hombres | ¿Acceso a bono de turno? |
|---|---|---|---|
| Producción y soldadura | 3 | 57 | Sí |
| Mantenimiento | 1 | 18 | Sí |
| Control de calidad | 9 | 6 | No |
| Administración y finanzas | 14 | 4 | No |
| Jefaturas y gerencia | 2 | 11 | Variable |

¿Qué revela la tabla? Primero, segregación horizontal: producción y mantenimiento son casi exclusivamente masculinos; administración, mayoritariamente femenina. Segundo, segregación vertical: pocas mujeres en jefaturas. Tercero, un posible efecto salarial: el bono de turno se concentra en áreas masculinizadas. La pregunta siguiente es si control de calidad, por ejemplo, tiene un valor equivalente a otros puestos técnicos que sí reciben bonos.

## Qué puede hacer la empresa

La segregación no se corrige de un día para otro, pero sí se puede actuar de forma planificada:

- **Diagnosticar:** desagregar por sexo la plantilla por área, nivel, salario, bonos, capacitación y ascensos.
- **Revisar requisitos:** eliminar exigencias que no corresponden al puesto (por ejemplo, "sexo masculino" o requisitos físicos no justificados técnicamente).
- **Abrir el reclutamiento:** difundir vacantes técnicas en espacios donde estén mujeres con formación técnica, y redactar anuncios inclusivos.
- **Formar para la movilidad:** programas de formación técnica y de liderazgo abiertos, con atención especial a quienes han tenido menos acceso.
- **Adecuar infraestructura:** dormitorios, baños, vestuarios y EPP para todas las personas.
- **Crear rutas de carrera visibles:** que todo el personal conozca qué se necesita para ascender y cómo obtener la experiencia requerida.
- **Promover referentes:** visibilizar a mujeres en cargos técnicos y a hombres en áreas tradicionalmente feminizadas.

## Segregación y trabajo de igual valor

La segregación se conecta directamente con la igualdad salarial. Cuando una ocupación está feminizada, existe el riesgo de que se le asigne menor valor por inercia histórica, no por sus exigencias reales. Por eso, el principio de igual remuneración por trabajo de igual valor del Convenio 100 de la OIT invita a comparar puestos distintos con criterios objetivos.

## Idea clave

La segregación ocupacional distribuye de forma desigual a mujeres y hombres entre áreas (horizontal) y niveles (vertical). En el sector industrial y petrolero se alimenta de estereotipos, infraestructura inadecuada, organización del tiempo y requisitos que se autoalimentan. Diagnosticar con datos, revisar requisitos, adecuar instalaciones y abrir rutas de carrera son pasos concretos para reducirla.',null,null),
('d0000000-0000-4000-8000-000000000002',4,'2.4 Lenguaje e imágenes inclusivos en la comunicación de la empresa','lectura',11,'## La comunicación también organiza el trabajo

Lo que una empresa escribe y muestra transmite mensajes sobre quién pertenece a cada espacio. Un anuncio que pide "operarios", un manual ilustrado solo con hombres o una señal que dice "Solo personal masculino" en el ingreso a una bodega comunican, aunque no sea la intención, que ciertas personas no son bienvenidas. Esta lección ofrece criterios prácticos para que la comunicación interna y externa sea precisa, respetuosa e inclusiva, sin volverse forzada ni ilegible.

## Por qué importa el lenguaje

El lenguaje influye en cómo nos imaginamos a las personas. Si todos los cargos técnicos se nombran en masculino, es más probable que quien lee imagine a un hombre en ese puesto. Esto tiene efectos concretos:

- Las personas pueden no postular a vacantes que perciben como "no para ellas".
- Quienes seleccionan pueden reforzar, sin advertirlo, la imagen de un candidato "típico".
- Las trabajadoras que ocupan puestos técnicos pueden sentirse invisibles.

## Principios para un lenguaje inclusivo y claro

El objetivo es nombrar a todas las personas sin sacrificar la claridad. Algunas pautas:

1. **Use sustantivos colectivos o genéricos.** "El personal", "el equipo de mantenimiento", "la jefatura", "la supervisión", "la gerencia", "las personas trabajadoras".
2. **Nombre los cargos en femenino cuando corresponda.** "La ingeniera de perforación", "la supervisora de planta", "la jefa de bodega", "la operadora".
3. **Use desdoblamientos con moderación.** "Trabajadoras y trabajadores" es útil en mensajes clave, pero repetirlo en cada frase dificulta la lectura.
4. **Reformule para evitar el masculino innecesario.** En lugar de "los interesados deben enviar su hoja de vida", escriba "quienes tengan interés deben enviar su hoja de vida".
5. **Evite expresiones que refuerzan estereotipos.** "Trabajo para hombres de verdad", "tareas de señoritas", "no seas niña", "pórtate como hombre".
6. **Evite tratamientos asimétricos.** No se refiera a los hombres por su cargo o apellido ("el ingeniero Salazar") y a las mujeres por su nombre o un diminutivo ("Anita").

## Ejemplos de reformulación

| En lugar de... | Prefiera... |
|---|---|
| Se buscan operarios con experiencia en soldadura | Se busca personal con experiencia en soldadura |
| Los supervisores deben reportar los incidentes | Las supervisiones deben reportar los incidentes / Quien supervise debe reportar |
| Reunión de jefes de área | Reunión de jefaturas de área |
| El trabajador deberá usar su EPP | Toda persona que ingrese deberá usar su EPP |
| Las chicas de contabilidad | El equipo de contabilidad |
| Hombre al agua (en un procedimiento de emergencia) | Persona al agua |

## Las imágenes también hablan

Fotografías, ilustraciones, íconos y videos transmiten mensajes con gran fuerza. Revise:

- **Manuales y procedimientos:** ¿aparecen mujeres y hombres operando equipos, usando EPP y liderando?
- **Señalética:** ¿los pictogramas de seguridad muestran solo figuras masculinas? Existen alternativas neutras.
- **Material de reclutamiento:** ¿las fotos de las vacantes técnicas muestran solo hombres y las de oficina solo mujeres?
- **Presentaciones al directorio o a clientes:** ¿quién aparece como experto o vocero?
- **Uso del cuerpo:** evite imágenes que sexualicen o cosifiquen, como calendarios con mujeres en poses sugerentes en talleres o vestidores. Ese tipo de material no solo es inapropiado: puede contribuir a un ambiente hostil.

## Comunicación interna cotidiana

El lenguaje inclusivo no se limita a documentos oficiales. Incluye:

- **Los grupos de mensajería del área.** Los memes o "chistes" que ridiculizan a mujeres, a hombres que cuidan o a personas LGBTI deterioran el clima laboral y pueden constituir conductas de acoso.
- **Las charlas de seguridad de cinco minutos.** La forma en que se explica un procedimiento puede incluir o excluir: "Cuando ustedes, compañeras y compañeros, ingresen al área confinada...".
- **Las reuniones.** Observe quién habla, a quién se interrumpe y a quién se le atribuyen las ideas.
- **El reconocimiento.** Cuando se felicita públicamente a un equipo, ¿se reconoce a todas las personas que contribuyeron?

## Errores comunes al intentar ser inclusivos

- **Exceso de desdoblamientos** que vuelven el texto ilegible.
- **Usar símbolos no normativos** en documentos formales, que pueden dificultar la lectura y la accesibilidad para lectores de pantalla. Para comunicaciones oficiales, prefiera recursos como sustantivos colectivos y reformulaciones.
- **Cambiar solo el lenguaje sin cambiar las prácticas.** Un anuncio inclusivo para un puesto con requisitos discriminatorios sigue siendo discriminatorio.

## Una lista de verificación rápida

Antes de publicar un comunicado, anuncio o procedimiento, pregúntese:

1. ¿Nombra a todas las personas a quienes se dirige?
2. ¿Usa cargos en femenino cuando se refiere a mujeres?
3. ¿Evita expresiones o imágenes que refuercen estereotipos?
4. ¿Las imágenes muestran diversidad en roles técnicos y de liderazgo?
5. ¿El texto sigue siendo claro y fácil de leer?

## Idea clave

El lenguaje y las imágenes influyen en quién se siente parte de cada espacio de trabajo. Use sustantivos colectivos, cargos en femenino cuando corresponda y desdoblamientos con moderación; revise fotos, señalética y material de reclutamiento; y recuerde que la comunicación inclusiva debe acompañarse de prácticas igualitarias.',null,null),
('d0000000-0000-4000-8000-000000000002',5,'2.5 Igualdad formal, igualdad sustantiva y liderazgo con perspectiva de género','lectura',11,'## Tratar igual no siempre es lograr igualdad

Imagine que una empresa establece que "cualquier persona puede postular a supervisora o supervisor de campo". La regla es igual para todas las personas. Sin embargo, el campamento no tiene dormitorios para mujeres, el EPP solo viene en tallas grandes y el requisito de experiencia de campo nunca se ofreció a las trabajadoras. ¿Hay igualdad? En la letra, sí; en la realidad, no. Esta lección explica la diferencia entre **igualdad formal** e **igualdad sustantiva**, y cómo el liderazgo puede cerrar esa brecha.

## Igualdad formal

La **igualdad formal** (o igualdad ante la ley) consiste en que las normas y reglas se apliquen por igual a todas las personas, sin distinciones. Es un punto de partida imprescindible: elimina reglas abiertamente discriminatorias, como "solo hombres" en un anuncio de empleo.

Su límite es que no considera las diferencias de punto de partida ni los obstáculos que enfrentan ciertos grupos. Una regla neutral puede producir resultados desiguales.

## Igualdad sustantiva

La **igualdad sustantiva** (o igualdad real) busca que mujeres y hombres tengan efectivamente las mismas oportunidades y puedan ejercer sus derechos en la práctica. Para lograrla, a veces es necesario:

- **Remover obstáculos** que afectan a un grupo (por ejemplo, adecuar instalaciones o EPP).
- **Considerar las responsabilidades de cuidado** en la organización del trabajo, para mujeres y hombres.
- **Adoptar medidas temporales de acción afirmativa** para corregir desigualdades históricas, como programas de formación técnica dirigidos a grupos subrepresentados.

La Constitución de la República del Ecuador reconoce la igualdad formal, la igualdad material y la posibilidad de adoptar medidas de acción afirmativa en favor de quienes se encuentren en situación de desigualdad.

## Discriminación directa e indirecta

La diferencia entre igualdad formal y sustantiva ayuda a entender dos tipos de discriminación:

| Tipo | Qué es | Ejemplo |
|---|---|---|
| Directa | Trato menos favorable explícito por razón de sexo u otra condición | "No contratamos mujeres para mantenimiento." |
| Indirecta | Regla aparentemente neutral que perjudica de manera desproporcionada a un grupo sin justificación objetiva | Exigir disponibilidad para viajar sin previo aviso como requisito para cualquier ascenso administrativo, cuando el puesto no lo necesita. |

La discriminación indirecta es la más difícil de detectar porque nadie tuvo "mala intención". Por eso es importante revisar el **efecto** de las reglas, no solo su redacción.

## Equidad: el camino hacia la igualdad

Se suele usar la palabra **equidad** para referirse a las medidas que consideran las diferencias de situación para llegar a la igualdad. Ejemplo: ofrecer la misma capacitación técnica a todas las personas, pero en horarios compatibles con distintos turnos y responsabilidades, para que todas puedan asistir. La equidad es el medio; la igualdad de derechos y oportunidades es el fin.

## Liderazgo con perspectiva de género

La **perspectiva de género** es una forma de analizar la realidad preguntándose cómo una situación, decisión o política afecta de manera distinta a mujeres y hombres. Aplicada al liderazgo, implica incorporar esa pregunta en las decisiones cotidianas.

Un liderazgo con perspectiva de género:

1. **Pregunta antes de asumir.** No decide por las personas qué pueden o quieren hacer.
2. **Revisa datos desagregados.** Analiza por sexo quién recibe capacitación, bonos, horas suplementarias, ascensos y quién deja la empresa.
3. **Distribuye oportunidades de forma transparente.** Usa criterios conocidos y rotación en las tareas visibles.
4. **Cuida la palabra y el ejemplo.** No tolera bromas sexistas e interviene cuando ocurren.
5. **Promueve la corresponsabilidad.** Facilita que los hombres usen licencias y medidas de conciliación, y no penaliza a quien cuida.
6. **Escucha a todas las personas.** En reuniones y en temas de seguridad, valora los aportes sin importar quién los haga.

## Decisiones con perspectiva de género: una guía de cinco preguntas

Antes de aprobar una política, un horario, una estructura salarial o un proyecto, el directorio, la gerencia o una jefatura pueden aplicar estas preguntas:

1. ¿A quiénes afecta esta decisión y cómo se distribuyen por sexo?
2. ¿Podría tener un efecto distinto en mujeres y hombres, aunque sea neutral en su redacción?
3. ¿Hay personas con responsabilidades de cuidado que quedarían en desventaja?
4. ¿Qué datos tengo para sustentarla y cuáles me faltan?
5. ¿Cómo voy a monitorear sus resultados?

Ejemplo ficticio: la gerencia de operaciones de *Petroandes Servicios S.A.* propone que las reuniones de planificación semanal se trasladen a las 18:30 para no interrumpir la jornada. Al aplicar las cinco preguntas, detecta que afectaría a quienes tienen responsabilidades de cuidado, mayoritariamente mujeres del área de planificación, y también a dos padres que retiran a sus hijos de la escuela. Decide mantener la reunión dentro de la jornada, con una duración más corta y una agenda enviada con anticipación.

## El papel del directorio y del representante legal

Las decisiones de mayor impacto sobre la igualdad se toman en la alta dirección: presupuestos, estructuras salariales, criterios de ascenso, metas e indicadores. Por eso es relevante que el Acuerdo MDT-2025-006 reformado incluya al directorio y al representante legal entre los destinatarios de la capacitación. Algunas acciones a su alcance:

- Incluir indicadores de igualdad en los reportes periódicos de gestión.
- Aprobar recursos para la valoración de puestos y la adecuación de instalaciones.
- Garantizar la diversidad en comités de selección y en el propio directorio cuando sea posible.
- Pedir explicaciones cuando los datos muestren brechas persistentes.

## Idea clave

La igualdad formal aplica las mismas reglas a todas las personas; la igualdad sustantiva busca que esas reglas produzcan oportunidades reales. Para lograrla hay que detectar la discriminación indirecta, remover obstáculos y, cuando corresponda, adoptar medidas de acción afirmativa. El liderazgo con perspectiva de género convierte esa meta en decisiones concretas basadas en datos, transparencia y corresponsabilidad.',null,null),
('d0000000-0000-4000-8000-000000000002',6,'Caso 1: La terna para la jefatura de mantenimiento','caso',10,'En Planta Norte, una planta ficticia de procesamiento de gas, se abrió la vacante de jefatura de mantenimiento eléctrico. El gerente de planta, Rodrigo Andrade, pidió al superintendente, Fausto Vinueza, que propusiera una terna. Fausto presentó a tres técnicos varones con quienes trabaja hace años: "Son de confianza, saben cómo hacemos las cosas aquí". La analista de talento humano, Lucía Jaramillo, revisó la base de datos y encontró que Gabriela Montenegro, ingeniera eléctrica con ocho años en la planta, cumple todos los requisitos técnicos del perfil, tiene la certificación en sistemas de alta tensión y obtuvo las mejores calificaciones de desempeño del área en los dos últimos años. Cuando Lucía preguntó por qué no fue considerada, Fausto respondió: "Gabriela es muy buena técnica, pero la jefatura exige carácter para manejar a la cuadrilla, y los muchachos no le van a hacer caso". La empresa no tiene un procedimiento escrito para ascensos; históricamente se deciden por recomendación del superintendente. Rodrigo debe definir cómo continuar el proceso.','{"context":"En Planta Norte, una planta ficticia de procesamiento de gas, se abrió la vacante de jefatura de mantenimiento eléctrico. El gerente de planta, Rodrigo Andrade, pidió al superintendente, Fausto Vinueza, que propusiera una terna. Fausto presentó a tres técnicos varones con quienes trabaja hace años: \"Son de confianza, saben cómo hacemos las cosas aquí\". La analista de talento humano, Lucía Jaramillo, revisó la base de datos y encontró que Gabriela Montenegro, ingeniera eléctrica con ocho años en la planta, cumple todos los requisitos técnicos del perfil, tiene la certificación en sistemas de alta tensión y obtuvo las mejores calificaciones de desempeño del área en los dos últimos años. Cuando Lucía preguntó por qué no fue considerada, Fausto respondió: \"Gabriela es muy buena técnica, pero la jefatura exige carácter para manejar a la cuadrilla, y los muchachos no le van a hacer caso\". La empresa no tiene un procedimiento escrito para ascensos; históricamente se deciden por recomendación del superintendente. Rodrigo debe definir cómo continuar el proceso.","decision_prompt":"¿Qué debería hacer Rodrigo, gerente de planta, para continuar el proceso de selección?","options":["Aceptar la terna de Fausto, porque el superintendente conoce mejor que nadie a su equipo.","Incluir a Gabriela en la terna como cuarta candidata, sin cambiar la forma de decidir.","Abrir una convocatoria interna con requisitos definidos, una rúbrica técnica y de liderazgo, y un panel diverso que justifique por escrito su decisión."]}'::jsonb,'[{"consequence":"Se designa a uno de los tres técnicos. Gabriela percibe que su desempeño no cuenta para ascender y empieza a buscar empleo fuera. El patrón de ascensos por afinidad se consolida.","feedback":"La terna refleja un sesgo de afinidad y un estereotipo sobre el liderazgo femenino (\"le falta carácter\"). Aceptarla sin criterios objetivos excluye a una candidata calificada y expone a la empresa a decisiones discriminatorias.","is_best":false},{"consequence":"Gabriela es entrevistada, pero la decisión vuelve a tomarla Fausto según su criterio personal. Se elige a uno de los técnicos sin que quede claro por qué.","feedback":"Incluirla es un avance, pero si la decisión sigue dependiendo de impresiones personales, el sesgo se mantiene. La igualdad requiere cambiar el proceso, no solo ampliar la lista.","is_best":false},{"consequence":"Se postulan cinco personas, incluida Gabriela. El panel evalúa con la misma rúbrica y entrevistas estructuradas. La decisión se sustenta con evidencia y la planta adopta el procedimiento para futuros ascensos.","feedback":"Es la mejor respuesta. Reduce el impacto de los sesgos de afinidad y de los estereotipos sobre el liderazgo, garantiza que todas las personas calificadas sean consideradas y deja un procedimiento transparente que beneficia a toda la organización.","is_best":true}]'::jsonb),
('d0000000-0000-4000-8000-000000000002',7,'Caso 2: El anuncio y el afiche de seguridad','caso',10,'Metalmecánica del Pichincha Cía. Ltda., empresa ficticia, necesita contratar seis técnicos de soldadura y montaje para un nuevo contrato con una operadora petrolera. El área de comunicación preparó un anuncio para redes sociales: "Se buscan soldadores. Requisitos: hombre de 20 a 35 años, buena presencia, disponibilidad inmediata y espíritu guerrero para trabajos pesados". La imagen muestra a un hombre musculoso con careta de soldar. Al mismo tiempo, el departamento de seguridad diseñó un afiche para el taller con el título "Hombre precavido vale por dos", ilustrado con figuras masculinas. La jefa de talento humano, Paola Guerrero, recibe ambos materiales para aprobación. Sabe que en la ciudad existe un instituto técnico con mujeres egresadas en soldadura y que dos soldadoras de la empresa han comentado que no se sienten representadas en los materiales internos. El gerente insiste en publicar ese mismo día porque el contrato inicia pronto y teme quedarse sin personal para la primera fase del montaje.','{"context":"Metalmecánica del Pichincha Cía. Ltda., empresa ficticia, necesita contratar seis técnicos de soldadura y montaje para un nuevo contrato con una operadora petrolera. El área de comunicación preparó un anuncio para redes sociales: \"Se buscan soldadores. Requisitos: hombre de 20 a 35 años, buena presencia, disponibilidad inmediata y espíritu guerrero para trabajos pesados\". La imagen muestra a un hombre musculoso con careta de soldar. Al mismo tiempo, el departamento de seguridad diseñó un afiche para el taller con el título \"Hombre precavido vale por dos\", ilustrado con figuras masculinas. La jefa de talento humano, Paola Guerrero, recibe ambos materiales para aprobación. Sabe que en la ciudad existe un instituto técnico con mujeres egresadas en soldadura y que dos soldadoras de la empresa han comentado que no se sienten representadas en los materiales internos. El gerente insiste en publicar ese mismo día porque el contrato inicia pronto y teme quedarse sin personal para la primera fase del montaje.","decision_prompt":"¿Qué debería hacer Paola con el anuncio y el afiche?","options":["Aprobar ambos materiales tal como están porque el plazo es corto y el mensaje se entiende.","Corregir el anuncio con requisitos basados en competencias y lenguaje inclusivo, difundirlo también en el instituto técnico, y ajustar el afiche a \"Persona precavida vale por dos\" con figuras diversas.","Cambiar solo la imagen del anuncio por una soldadora, mantener los requisitos y publicar el afiche sin cambios."]}'::jsonb,'[{"consequence":"El anuncio solo atrae postulantes hombres jóvenes, excluyendo a soldadoras calificadas y a técnicos con experiencia mayores de 35 años. El afiche refuerza la idea de que el taller es un espacio masculino.","feedback":"El anuncio contiene requisitos discriminatorios (sexo, edad, \"buena presencia\") que no se relacionan con las tareas, y el lenguaje y la imagen refuerzan estereotipos. La urgencia no justifica publicar una convocatoria excluyente.","is_best":false},{"consequence":"El anuncio se publica pocas horas después. Se reciben postulaciones de soldadoras y soldadores de distintas edades con certificación. El afiche renovado es bien recibido en el taller.","feedback":"Es la mejor respuesta. Elimina requisitos sin relación con el puesto, amplía la base de candidaturas y usa lenguaje e imágenes que nombran a todas las personas, sin retrasar significativamente la contratación.","is_best":true},{"consequence":"El anuncio muestra a una mujer, pero sigue exigiendo ser hombre de 20 a 35 años. La contradicción genera críticas en redes sociales y el afiche continúa excluyendo.","feedback":"Cambiar la imagen sin cambiar los requisitos es un cambio superficial: la convocatoria sigue siendo discriminatoria. La comunicación inclusiva debe acompañarse de prácticas igualitarias.","is_best":false}]'::jsonb),
('d0000000-0000-4000-8000-000000000002',8,'Caso 3: Una regla neutral para el ascenso','caso',10,'Petroandes Servicios S.A., empresa ficticia, aprobó una nueva política: para postular a cualquier cargo de coordinación, incluidos los administrativos de la oficina de Quito, se exige haber completado al menos dos rotaciones de 21 días en campo durante el último año. La gerencia explica que la regla es igual para todas las personas y busca que la coordinación "conozca la operación". Seis meses después, el área de talento humano revisa los datos: de las catorce personas que cumplieron el requisito, trece son hombres. Varias analistas de planificación y finanzas con alto desempeño no pudieron hacer las rotaciones porque nunca fueron programadas, porque el campamento no tenía espacios para mujeres o porque tienen responsabilidades de cuidado. También dos analistas varones que son padres solos quedaron fuera. Para los cargos de coordinación administrativa, el conocimiento de la operación podría adquirirse con visitas técnicas cortas y formación específica. El directorio pide a la gerencia general una recomendación.','{"context":"Petroandes Servicios S.A., empresa ficticia, aprobó una nueva política: para postular a cualquier cargo de coordinación, incluidos los administrativos de la oficina de Quito, se exige haber completado al menos dos rotaciones de 21 días en campo durante el último año. La gerencia explica que la regla es igual para todas las personas y busca que la coordinación \"conozca la operación\". Seis meses después, el área de talento humano revisa los datos: de las catorce personas que cumplieron el requisito, trece son hombres. Varias analistas de planificación y finanzas con alto desempeño no pudieron hacer las rotaciones porque nunca fueron programadas, porque el campamento no tenía espacios para mujeres o porque tienen responsabilidades de cuidado. También dos analistas varones que son padres solos quedaron fuera. Para los cargos de coordinación administrativa, el conocimiento de la operación podría adquirirse con visitas técnicas cortas y formación específica. El directorio pide a la gerencia general una recomendación.","decision_prompt":"¿Qué debería recomendar la gerencia general al directorio?","options":["Mantener la política porque es igual para todas las personas y no menciona el sexo.","Eliminar todo requisito de conocimiento de campo para cualquier cargo de coordinación.","Diferenciar los requisitos según el cargo: mantener la rotación para coordinaciones operativas, ofrecer visitas técnicas y formación para las administrativas, y adecuar el campamento y la programación para que todas las personas puedan rotar."]}'::jsonb,'[{"consequence":"La coordinación administrativa sigue integrada casi solo por hombres. Personal calificado con responsabilidades de cuidado abandona la empresa y la brecha se profundiza.","feedback":"La regla es formalmente neutral, pero produce un efecto desproporcionado sobre mujeres y personas cuidadoras sin una justificación objetiva para los cargos administrativos. Es un ejemplo típico de discriminación indirecta.","is_best":false},{"consequence":"Se pierde un requisito que sí es pertinente para las coordinaciones operativas, lo que genera riesgos en la gestión de pozos y malestar en el personal de campo.","feedback":"La respuesta corrige el efecto excluyente, pero desconoce que para ciertos cargos operativos la experiencia de campo sí es un requisito objetivo. La igualdad sustantiva exige ajustar las reglas a las necesidades reales de cada puesto.","is_best":false},{"consequence":"Las coordinaciones administrativas se abren a personal calificado de ambos sexos. Las rotaciones operativas se programan de forma transparente y el campamento se adecúa. El directorio incorpora indicadores para monitorear el efecto.","feedback":"Es la mejor respuesta. Aplica la perspectiva de género: identifica el efecto desigual, conserva solo los requisitos justificados, remueve obstáculos y establece seguimiento con datos. Así se avanza de la igualdad formal a la sustantiva.","is_best":true}]'::jsonb),
('d0000000-0000-4000-8000-000000000002',9,'Actividad de reflexión: mirar mi entorno con perspectiva de género','reflexion',15,'Elija una decisión, práctica o comunicación habitual de su área (por ejemplo, cómo se asignan las horas suplementarias o los viajes a campo, cómo se redactan los anuncios, quién habla en las reuniones o cómo se reparten las tareas visibles). 1) Descríbala brevemente. 2) Aplique la prueba de la inversión y la guía de cinco preguntas de la lección 2.5: ¿afecta de manera distinta a mujeres y hombres? ¿hay algún estereotipo o sesgo en juego? 3) Indique si se trata de un problema de igualdad formal o sustantiva. 4) Proponga un cambio concreto que usted podría impulsar desde su rol.

**Pautas:** Una buena respuesta describe una situación real sin identificar a personas, usa con precisión los conceptos del módulo (estereotipo, sesgo, segregación, discriminación indirecta, igualdad sustantiva), se apoya en hechos observables y no en opiniones generales, y propone un cambio específico y realista. No es necesario citar normas ni cifras. La actividad no se califica con nota; la plataforma registra su entrega.',null,null);

insert into public.questions(module_id,statement,options,correct_index,justification,topic,difficulty,legal_source) values
('d0000000-0000-4000-8000-000000000002','¿Cuál de las siguientes afirmaciones describe correctamente la diferencia entre sexo y género?','["El sexo es social y el género es biológico.","Sexo y género son sinónimos en el ámbito laboral.","El sexo se refiere a características biológicas y el género a expectativas sociales atribuidas según el sexo.","El género se refiere únicamente a la orientación sexual."]'::jsonb,2,'El sexo alude a características biológicas; el género, a construcciones sociales y culturales. No son sinónimos y el género no equivale a la orientación sexual.','Sexo y género','baja',null),
('d0000000-0000-4000-8000-000000000002','Que se espere que sea la trabajadora, y no su pareja, quien deje el empleo para cuidar a un hijo enfermo es un ejemplo de:','["Una expectativa o rol de género.","Una característica biológica del sexo.","Una obligación establecida en el contrato de trabajo.","Una medida de acción afirmativa."]'::jsonb,0,'Asignar el cuidado a la mujer es una expectativa social (rol de género), no una característica biológica ni una obligación contractual o una acción afirmativa.','Roles de género','baja',null),
('d0000000-0000-4000-8000-000000000002','¿Qué es un estereotipo de género?','["Una norma legal que regula el trabajo de mujeres y hombres.","Un dato estadístico sobre la composición del personal.","Una decisión de la empresa basada en el desempeño.","Una idea simplificada y generalizada sobre cómo son o deben comportarse las personas por su sexo."]'::jsonb,3,'Un estereotipo es una creencia simplificada y generalizada atribuida a un grupo. No es una norma, un dato ni una decisión basada en desempeño.','Estereotipos','baja',null),
('d0000000-0000-4000-8000-000000000002','Un superintendente cree que "las mujeres no aguantan el campo" y, por eso, no incluye a ninguna en la convocatoria para técnicos de campo. ¿En qué eslabón de la cadena se encuentra la exclusión de la convocatoria?','["Estereotipo.","Discriminación.","Prejuicio.","Rol productivo."]'::jsonb,1,'La creencia es el estereotipo, la valoración negativa es el prejuicio y la conducta concreta de excluir a las mujeres de la convocatoria es la discriminación.','Estereotipo, prejuicio y discriminación','media','Convenio 111 de la OIT'),
('d0000000-0000-4000-8000-000000000002','¿Qué plantea la "prueba de la inversión" para detectar estereotipos?','["Invertir el orden de las preguntas en una entrevista.","Preguntarse si diría o haría lo mismo si la persona fuera de otro sexo.","Revisar si la persona invirtió en su formación profesional.","Comparar el salario actual con el de hace cinco años."]'::jsonb,1,'La prueba consiste en cambiar mentalmente el sexo de la persona y verificar si la decisión o el comentario se mantendría; si no, probablemente interviene un estereotipo.','Herramientas','baja',null),
('d0000000-0000-4000-8000-000000000002','Un jefe recomienda para ascenso a un técnico que estudió en su misma universidad y comparte sus aficiones, sin revisar a otras personas calificadas. ¿Qué sesgo se evidencia principalmente?','["Sesgo de confirmación.","Efecto halo.","Sesgo de atribución.","Sesgo de afinidad."]'::jsonb,3,'El sesgo de afinidad lleva a preferir a quienes se parecen a nosotros. La confirmación busca datos que validen creencias previas; el halo generaliza una impresión positiva; la atribución explica logros de forma distinta según el grupo.','Sesgos inconscientes','media',null),
('d0000000-0000-4000-8000-000000000002','En una evaluación se lee: "Él resolvió la falla gracias a su experiencia; ella tuvo suerte de encontrar la solución en el manual". ¿Qué sesgo refleja?','["Sesgo de atribución.","Sesgo de afinidad.","Penalización por maternidad.","Efecto halo."]'::jsonb,0,'El sesgo de atribución explica los logros de unas personas por mérito y los de otras por suerte o ayuda externa, lo que ocurre en el ejemplo.','Sesgos inconscientes','media',null),
('d0000000-0000-4000-8000-000000000002','¿Cuál de estas medidas reduce de forma más eficaz el impacto de los sesgos inconscientes en la selección?','["Confiar en la intuición de la persona con más experiencia.","Pedir a los evaluadores que intenten no tener sesgos.","Definir criterios por escrito antes de evaluar y usar entrevistas estructuradas con rúbrica.","Entrevistar solo a personas recomendadas por el equipo."]'::jsonb,2,'Los sesgos se reducen cambiando los procesos: criterios previos, mismas preguntas y rúbricas. La intuición, la buena voluntad o las recomendaciones informales no corrigen los sesgos y pueden reforzarlos.','Reducción de sesgos','baja',null),
('d0000000-0000-4000-8000-000000000002','En una empresa petrolera, las mujeres se concentran en finanzas y talento humano, mientras que perforación y mantenimiento son casi exclusivamente masculinos. Esto es un ejemplo de:','["Segregación vertical.","Techo de cristal.","Igualdad sustantiva.","Segregación horizontal."]'::jsonb,3,'La segregación horizontal es la concentración de mujeres y hombres en distintas áreas u ocupaciones. La vertical se refiere a niveles jerárquicos y el techo de cristal a barreras para llegar a los cargos altos.','Segregación ocupacional','media',null),
('d0000000-0000-4000-8000-000000000002','¿Qué describe la metáfora del "techo de cristal"?','["La falta de ventanas en las oficinas administrativas.","La concentración de mujeres en puestos de base sin movilidad.","Las barreras invisibles que impiden a mujeres calificadas llegar a los cargos de mayor jerarquía.","La transparencia en la publicación de salarios."]'::jsonb,2,'El techo de cristal alude a barreras no escritas que frenan el acceso a la alta dirección. La concentración en puestos de base se describe como suelo pegajoso.','Segregación ocupacional','media',null),
('d0000000-0000-4000-8000-000000000002','¿Cuál de las siguientes expresiones es una alternativa inclusiva y clara para "Se buscan operarios con experiencia en soldadura"?','["Se busca personal con experiencia en soldadura.","Se buscan operarios(as)(es) con experiencia en soldadura.","Se buscan hombres y mujeres operarios, operarias, con experiencia en soldadura, soldadores y soldadoras.","Se buscan operarios, también se aceptan señoritas."]'::jsonb,0,'El sustantivo colectivo "personal" incluye a todas las personas sin afectar la claridad. Las otras opciones recargan el texto, usan símbolos poco legibles o expresan una inclusión condescendiente.','Lenguaje inclusivo','baja',null),
('d0000000-0000-4000-8000-000000000002','En las comunicaciones internas se nombra a los hombres por su cargo ("el ingeniero Salazar") y a las mujeres por su nombre de pila o un diminutivo ("Anita"). ¿Cuál es el problema?','["Ninguno, es una costumbre de cortesía.","Es un tratamiento asimétrico que resta autoridad profesional a las mujeres.","Solo es problema si la persona reclama formalmente.","Afecta únicamente a documentos dirigidos a clientes."]'::jsonb,1,'El tratamiento asimétrico transmite menor reconocimiento profesional a las mujeres y refuerza jerarquías de género, con independencia de que exista un reclamo o del destinatario del documento.','Lenguaje inclusivo','media',null),
('d0000000-0000-4000-8000-000000000002','Una empresa publica un anuncio con lenguaje inclusivo e imagen de una soldadora, pero mantiene el requisito "sexo masculino". ¿Qué conclusión es correcta?','["La convocatoria sigue siendo discriminatoria, porque el requisito excluye a las mujeres sin justificación.","La convocatoria es inclusiva gracias al lenguaje y la imagen.","El requisito es válido si el anuncio es atractivo.","La imagen anula el efecto del requisito."]'::jsonb,0,'La comunicación inclusiva no sustituye prácticas igualitarias. Un requisito de sexo sin justificación objetiva es discriminatorio aunque el anuncio use lenguaje e imágenes inclusivas.','Lenguaje y prácticas','media','Convenio 111 de la OIT'),
('d0000000-0000-4000-8000-000000000002','¿Qué distingue a la igualdad sustantiva de la igualdad formal?','["La sustantiva elimina las normas escritas.","La formal se aplica solo al sector público.","La sustantiva busca que las personas tengan oportunidades reales, considerando obstáculos y puntos de partida distintos.","La formal permite reglas distintas para cada sexo."]'::jsonb,2,'La igualdad formal aplica las mismas reglas a todas las personas; la sustantiva busca resultados de igualdad real removiendo obstáculos. No elimina normas ni se limita a un sector.','Igualdad formal y sustantiva','media','Constitución de la República del Ecuador'),
('d0000000-0000-4000-8000-000000000002','Una política exige a todo aspirante a coordinación administrativa haber hecho rotaciones largas en campo, aunque el cargo no lo requiere, y casi solo hombres logran cumplirlo. ¿Cómo se califica?','["Discriminación directa, porque menciona expresamente el sexo.","Posible discriminación indirecta, porque una regla aparentemente neutral produce un efecto desproporcionado sin justificación objetiva.","Igualdad sustantiva, porque la regla es la misma para todos.","Acción afirmativa en favor del personal de campo."]'::jsonb,1,'La regla no menciona el sexo (no es directa), pero perjudica de forma desproporcionada a mujeres y personas cuidadoras sin justificación para el cargo: rasgos típicos de la discriminación indirecta.','Discriminación indirecta','alta','Convenio 111 de la OIT'),
('d0000000-0000-4000-8000-000000000002','¿Cuál de estas medidas puede considerarse una acción afirmativa legítima orientada a la igualdad sustantiva?','["Reservar los ascensos exclusivamente a hombres para equilibrar la plantilla.","Pagar menos a las mujeres en formación técnica.","Eliminar los requisitos técnicos de todos los puestos.","Un programa temporal de formación técnica dirigido a grupos subrepresentados en las áreas operativas."]'::jsonb,3,'La acción afirmativa es una medida temporal para corregir desigualdades de un grupo en situación de desventaja, sin eliminar requisitos objetivos. Las demás opciones discriminan o desconocen exigencias reales del puesto.','Acción afirmativa','alta','Constitución de la República del Ecuador'),
('d0000000-0000-4000-8000-000000000002','Según el Acuerdo MDT-2025-006 reformado, ¿en qué literal del artículo 3 se ubica el tema "Igualdad de género"?','["Literal a).","Literal d).","Literal b).","Literal c)."]'::jsonb,2,'El artículo 3 reformado establece: a) derechos y obligaciones laborales; b) igualdad de género; c) erradicación de la violencia y no discriminación; d) igualdad de oportunidades, inclusión y conciliación.','Temas obligatorios','media','Acuerdo Ministerial MDT-2025-006, reformado por el Acuerdo Ministerial MTDH-2026-049'),
('d0000000-0000-4000-8000-000000000002','La gerencia propone trasladar las reuniones de planificación a las 18:30. Aplicando la guía de cinco preguntas con perspectiva de género, ¿cuál es el análisis más adecuado?','["La medida es neutral porque aplica a todo el equipo por igual.","Solo debe consultarse a las mujeres del equipo.","La decisión corresponde a la gerencia y no requiere análisis.","Debe evaluarse si afecta de forma distinta a quienes tienen responsabilidades de cuidado, revisar datos y buscar alternativas dentro de la jornada."]'::jsonb,3,'La perspectiva de género examina efectos diferenciados aun en medidas neutrales, considera a mujeres y hombres con responsabilidades de cuidado y exige datos y seguimiento. Consultar solo a mujeres o no analizar ignora ese enfoque.','Decisiones con perspectiva de género','alta','Convenio 156 de la OIT'),
('d0000000-0000-4000-8000-000000000002','Un gerente argumenta: "En mi área no hay problema de género; aplicamos las mismas reglas a todos". Los datos muestran que las tareas visibles y las horas suplementarias se asignan casi siempre a hombres. ¿Qué respuesta refleja mejor un liderazgo con perspectiva de género?','["Aceptar el argumento, porque las reglas son iguales.","Revisar con datos desagregados cómo se asignan esas oportunidades y establecer criterios transparentes y rotativos.","Asignar en adelante todas las tareas visibles solo a mujeres.","Esperar a que alguna trabajadora presente un reclamo formal."]'::jsonb,1,'Aplicar las mismas reglas no garantiza igualdad de resultados. El liderazgo con perspectiva de género analiza datos y corrige procesos con criterios transparentes, sin reproducir la exclusión a la inversa ni esperar reclamos.','Liderazgo','alta',null),
('d0000000-0000-4000-8000-000000000002','Un trabajador de mantenimiento no reporta una lesión leve para "no parecer débil" ante su cuadrilla. Desde la perspectiva de género, ¿cómo se interpreta esta situación?','["Como el efecto de un mandato de masculinidad tradicional que puede afectar la salud y la seguridad.","Como una decisión personal sin relación con el género.","Como una muestra de compromiso que la empresa debe premiar.","Como un problema que solo concierne al área médica."]'::jsonb,0,'Los mandatos de masculinidad tradicional (no mostrar vulnerabilidad, asumir riesgos) también son estereotipos de género y, en operaciones de riesgo, comprometen la seguridad. La perspectiva de género también se ocupa de los hombres.','Estereotipos y seguridad','alta',null);

insert into public.modules(id,course_id,position,code,title,topic_code,description,objectives,minutes_plan,instructional_rationale,summary_md,glossary,references_list,video_script,legal_status)
values ('d0000000-0000-4000-8000-000000000003','c0000000-0000-4000-8000-000000000001',3,'M3','Erradicación de la violencia y no discriminación laboral','c','Este módulo desarrolla el tema obligatorio c) del artículo 3 reformado del Acuerdo Ministerial MDT-2025-006. Explica cómo reconocer la violencia, el acoso y la discriminación en el entorno industrial y petrolero, qué deben hacer el empleador y las jefaturas para prevenirlos y cómo actuar frente a un caso con confidencialidad y sin represalias.','["Al finalizar, la persona participante podrá identificar las formas de violencia y acoso laboral y sexual descritas en el Convenio 190 de la OIT en situaciones propias de plantas, talleres y campamentos.","Al finalizar, la persona participante podrá diferenciar la discriminación directa, indirecta e interseccional de los requisitos inherentes a un puesto de trabajo.","Al finalizar, la persona participante podrá explicar las obligaciones preventivas del empleador, incluido el Protocolo de prevención y la capacitación anual obligatoria.","Al finalizar, la persona participante podrá aplicar los pasos de actuación y denuncia respetando la confidencialidad, el debido proceso y la prohibición de represalias.","Al finalizar, la persona participante podrá seleccionar estrategias de intervención como testigo y como jefatura ante situaciones de violencia o discriminación."]'::jsonb,'{"lectura":50,"casos":30,"actividades":15,"evaluacion":25}'::jsonb,'Las cuatro lecciones suman cerca de 3.700 palabras de texto técnico-normativo. A una velocidad de lectura comprensiva de 150 a 180 palabras por minuto, la lectura lineal tomaría entre 21 y 25 minutos; se asignan 50 minutos porque el contenido exige lectura de estudio: pausas para revisar tablas, relacionar los conceptos con la propia operación y tomar notas, lo que duplica aproximadamente el tiempo de lectura simple. Los tres casos prácticos reciben 10 minutos cada uno (30 en total), tiempo suficiente para leer un contexto de unas 200 palabras, analizar tres alternativas, elegir y revisar la retroalimentación de cada consecuencia. La actividad de reflexión dispone de 15 minutos para que la persona redacte una respuesta aplicada a su puesto. La evaluación de 20 preguntas de opción múltiple recibe 25 minutos, a razón de algo más de un minuto por pregunta, considerando que varias presentan situaciones que requieren análisis. La distribución total suma exactamente 120 minutos.','## Resumen del módulo 3

Este módulo abordó el tema obligatorio **c) Erradicación de la violencia y no discriminación laboral**, previsto en el artículo 3 reformado del Acuerdo Ministerial MDT-2025-006.

**Violencia y acoso.** El Convenio 190 de la OIT los define como comportamientos y prácticas inaceptables, o amenazas de ellos, que se manifiestan una sola vez o de forma repetida y que causan o pueden causar daño físico, psicológico, sexual o económico, incluida la violencia por razón de género. El ámbito es amplio: además de la planta o el pozo, comprende campamentos, transporte, eventos, comunicaciones digitales y trayectos. Protege a cualquier persona, sin importar su tipo de contrato, y reconoce que la violencia puede provenir de terceros.

**Acoso laboral y acoso sexual.** El primero es un comportamiento hostil que menoscaba la dignidad o aísla a una persona; el segundo es cualquier conducta sexual no deseada, sea como chantaje o como ambiente hostil.

**Discriminación.** Puede ser directa (trato desfavorable explícito), indirecta (reglas aparentemente neutrales que perjudican a un grupo sin justificación real) o interseccional (varios factores que se combinan). Los requisitos inherentes y objetivos del puesto, aplicados a todas las personas y evaluados individualmente, no son discriminación.

**Prevención.** El empleador debe gestionar el Protocolo de prevención de discriminación, violencia y acoso laboral, integrar estos riesgos en la seguridad y salud en el trabajo y capacitar a todas las personas trabajadoras, al directorio y al representante legal. La capacitación es anual, continua y obligatoria, entre 10 y 40 horas anuales, y su falta es infracción grave. Las jefaturas deben dar ejemplo, intervenir, escuchar, derivar y proteger, sin investigar por su cuenta ni disuadir.

**Actuación.** Ante un caso: priorizar la seguridad, registrar los hechos, buscar apoyo y denunciar por los canales configurados por la empresa. Los procesos deben respetar confidencialidad, celeridad, no revictimización, debido proceso, imparcialidad y no represalias. Los testigos pueden distraer, delegar, documentar, dirigirse a quien agrede y acompañar después.

> Reconocer, prevenir, actuar y proteger: cuatro verbos que todas las personas de la organización deben poner en práctica.','[{"term":"Violencia y acoso en el mundo del trabajo","definition":"Comportamientos y prácticas inaceptables, o amenazas de ellos, que se manifiestan una vez o de forma repetida y que causan o pueden causar daño físico, psicológico, sexual o económico, según el Convenio 190 de la OIT."},{"term":"Acoso laboral","definition":"Conducta hostil, reiterada o de especial gravedad, dirigida contra una persona o grupo, que menoscaba su dignidad, la aísla o la desacredita en el trabajo. Puede ser descendente, horizontal o ascendente."},{"term":"Acoso sexual","definition":"Conducta de naturaleza sexual no deseada que afecta la dignidad de la persona; se presenta como chantaje (quid pro quo) o como ambiente hostil."},{"term":"Violencia por razón de género","definition":"Violencia y acoso dirigidos contra las personas por su sexo o género, o que afectan de manera desproporcionada a personas de un sexo o género determinado."},{"term":"Discriminación directa","definition":"Trato menos favorable dado de manera explícita a una persona por una característica protegida, como el sexo, la etnia o la discapacidad."},{"term":"Discriminación indirecta","definition":"Regla, criterio o práctica aparentemente neutral que coloca en desventaja particular a un grupo y que no está justificada por una necesidad real y proporcional del puesto."},{"term":"Discriminación interseccional","definition":"Discriminación que resulta de la combinación de varios factores, como sexo, etnia y condición socioeconómica, que se refuerzan entre sí."},{"term":"Protocolo de prevención","definition":"Instrumento del empleador para prevenir y atender la discriminación, la violencia y el acoso laboral, que establece definiciones, canales, procedimiento, medidas de protección y garantías."},{"term":"Represalia","definition":"Cualquier consecuencia negativa contra una persona por haber denunciado de buena fe o por haber participado como testigo en un proceso."},{"term":"Revictimización","definition":"Daño adicional que sufre una persona afectada por la forma en que se gestiona su caso, por ejemplo, al obligarla a repetir su relato, confrontarla con el agresor o cuestionar su conducta."},{"term":"Medida de protección","definition":"Acción inmediata y temporal que adopta el empleador para resguardar a la persona denunciante y la integridad del proceso, sin que constituya sanción anticipada ni perjuicio para quien denuncia."},{"term":"Testigo activo","definition":"Persona que presencia una situación de violencia o acoso y decide intervenir de forma segura, por ejemplo, distrayendo, delegando, documentando, dirigiéndose a quien agrede o acompañando después."}]'::jsonb,'[{"citation":"Ministerio del Trabajo del Ecuador. Acuerdo Ministerial MDT-2025-006, Reglamento para operativizar las obligaciones de la Ley Orgánica para la Igualdad Salarial entre Mujeres y Hombres.","status":"verificado","note":"Norma base de la capacitación obligatoria; el tema c) corresponde a este módulo."},{"citation":"Acuerdo Ministerial MTDH-2026-049, reforma al Acuerdo Ministerial MDT-2025-006 (suscrito el 30 de noviembre de 2026; Registro Oficial No. 429).","status":"verificado","note":"Reforma el artículo 3 (temas a) a d)) y reconoce horas de capacitación sobre el Protocolo de prevención si cubren dichos temas."},{"citation":"Organización Internacional del Trabajo. Convenio 190 sobre la eliminación de la violencia y el acoso en el mundo del trabajo.","status":"verificado","note":"Definición, ámbito de aplicación, personas protegidas y medidas preventivas del empleador."},{"citation":"Organización Internacional del Trabajo. Convenio 111 sobre la discriminación (empleo y ocupación).","status":"verificado","note":"Concepto de discriminación y excepción de las calificaciones exigidas para un empleo determinado."},{"citation":"Constitución de la República del Ecuador.","status":"verificado","note":"Principios de igualdad y no discriminación, citados de forma general."},{"citation":"Código del Trabajo del Ecuador.","status":"verificado","note":"Marco general de las relaciones laborales, citado sin artículos específicos."},{"citation":"Organización Internacional del Trabajo. Recomendación 206 sobre la violencia y el acoso.","status":"pendiente_validacion","note":"Complementa el Convenio 190 con orientaciones prácticas; su uso en este módulo es referencial."},{"citation":"Código Orgánico Integral Penal (COIP) del Ecuador, en lo relativo a delitos contra la integridad sexual.","status":"pendiente_validacion","note":"Se menciona de forma general la posibilidad de que algunos hechos constituyan delito; requiere validación jurídica."},{"citation":"Ley Orgánica para la Igualdad Salarial entre Mujeres y Hombres.","status":"pendiente_validacion","note":"Ley que el Acuerdo Ministerial MDT-2025-006 operativiza; no se citan artículos específicos."}]'::jsonb,'[ESCENA 1 – 0:00 a 0:40. Pantalla: planos generales de una planta industrial y un campamento petrolero. Texto en pantalla: «Módulo 3. Erradicación de la violencia y no discriminación laboral».]
NARRACIÓN: La violencia en el trabajo rara vez empieza con un golpe. Empieza con un apodo, con una «broma» repetida, con un mensaje fuera de horario. En este módulo aprenderemos a reconocerla, prevenirla y actuar frente a ella.

[ESCENA 2 – 0:40 a 1:50. Pantalla: infografía con la definición del Convenio 190 y cuatro íconos: físico, psicológico, sexual, económico.]
NARRACIÓN: El Convenio 190 de la OIT define la violencia y el acoso como comportamientos inaceptables, o amenazas de ellos, que ocurren una sola vez o de manera repetida y que causan o pueden causar daño físico, psicológico, sexual o económico. Un solo hecho grave basta. Y lo que importa es el efecto en la persona, no si quien lo hizo dice que era una broma.

[ESCENA 3 – 1:50 a 2:40. Pantalla: mapa animado con íconos de planta, bus, comedor, dormitorio, teléfono móvil.]
NARRACIÓN: El mundo del trabajo es más amplio que el puesto. Incluye el comedor, el vestidor, el campamento, el bus de personal, los eventos y los grupos de mensajería. Y protege a todas las personas: personal de planta, contratistas, pasantes y postulantes.

[ESCENA 4 – 2:40 a 3:40. Pantalla: dos columnas, «Directa» e «Indirecta», con ejemplos ilustrados: aviso «solo varones» y EPP de talla única.]
NARRACIÓN: La discriminación puede ser directa, como un aviso que pide «solo varones», o indirecta, como entregar equipos de protección en una sola talla que no ajusta a muchas mujeres. Pregúntese siempre: ¿a quién deja afuera esta regla y es realmente necesaria?

[ESCENA 5 – 3:40 a 4:40. Pantalla: una supervisora conversando con un trabajador; listado «Lo que sí / Lo que no».]
NARRACIÓN: El empleador debe gestionar el Protocolo de prevención y capacitar cada año a todo el personal, al directorio y al representante legal. Las jefaturas son la primera línea: dan ejemplo, intervienen, escuchan, derivan y protegen. No investigan por su cuenta, no disuaden y nunca trasladan a quien denuncia a una condición peor.

[ESCENA 6 – 4:40 a 5:40. Pantalla: animación de las cinco D: distraer, delegar, documentar, dirigirse, después acompañar.]
NARRACIÓN: Si usted es testigo, no es parte del silencio. Puede distraer, delegar en alguien con autoridad, documentar, decir que esa conducta no es aceptable y, después, acompañar a la persona afectada.

[ESCENA 7 – 5:40 a 6:30. Pantalla: íconos de candado (confidencialidad) y escudo (no represalias). Texto: «Los canales de denuncia de su empresa se muestran en la plataforma».]
NARRACIÓN: Si vive una situación de violencia, priorice su seguridad, registre lo ocurrido y denuncie por los canales que su empresa ha configurado, que encontrará en la lección correspondiente. Todo proceso debe garantizar confidencialidad, debido proceso y ausencia de represalias.

[CIERRE – 6:30 a 6:50. Pantalla: logotipo de HIGIASA ACADEMY.]
NARRACIÓN: Reconocer, prevenir, actuar y proteger. Una organización sin violencia se construye todos los días, desde cada puesto.','borrador');

insert into public.lessons(module_id,position,title,kind,estimated_minutes,content_md,case_public,case_feedback) values
('d0000000-0000-4000-8000-000000000003',1,'3.1 Violencia y acoso en el mundo del trabajo: conceptos, formas y espacios','lectura',13,'## Por qué hablar de violencia en el trabajo

La violencia laboral rara vez empieza con un golpe. Casi siempre comienza con conductas que se toleran porque "así ha sido siempre": un apodo humillante en la cuadrilla, un comentario sobre el cuerpo de una compañera en el comedor del campamento, un supervisor que grita frente a todos o un mensaje insinuante enviado de madrugada. Cuando estas conductas se normalizan, escalan, y terminan afectando la salud de las personas, la seguridad de la operación y el clima de toda la organización.

En el sector industrial y petrolero el riesgo tiene rasgos propios: equipos mayoritariamente masculinos, jerarquías muy marcadas, jornadas largas, turnos rotativos, aislamiento geográfico, convivencia prolongada en campamentos y presencia constante de contratistas. Ninguno de estos factores causa violencia por sí mismo, pero todos pueden facilitarla si la organización no actúa de manera preventiva.

## Qué entiende el Convenio 190 de la OIT por violencia y acoso

El **Convenio 190 de la OIT sobre la eliminación de la violencia y el acoso en el mundo del trabajo** ofrece el marco internacional de referencia. Define la violencia y el acoso como un conjunto de comportamientos y prácticas inaceptables, o de amenazas de tales comportamientos y prácticas, ya sea que se manifiesten **una sola vez o de manera repetida**, que tengan por objeto, causen o sean susceptibles de causar un **daño físico, psicológico, sexual o económico**. Incluye expresamente la violencia y el acoso por razón de género.

De esta definición se desprenden tres ideas prácticas:

1. **No hace falta repetición para que exista violencia.** Un solo hecho grave, como un tocamiento no consentido, basta.
2. **Importa el efecto, no solo la intención.** La frase "era una broma" no elimina el daño causado.
3. **El daño puede ser económico.** Negar turnos, horas extra o bonos como castigo también es una forma de violencia.

## Formas frecuentes de violencia y acoso

| Forma | Ejemplos en el entorno industrial o petrolero |
|---|---|
| Física | Empujones, bloqueo del paso en una pasarela, lanzar herramientas, sujetar a alguien contra su voluntad |
| Psicológica | Gritos, insultos, humillaciones públicas en la charla de seguridad, amenazas de despido, aislamiento deliberado de una persona del equipo |
| Sexual | Comentarios sobre el cuerpo, chistes sexuales, exhibir pornografía en el cuarto de control, tocamientos, propuestas insistentes, condicionar beneficios a favores sexuales |
| Económica | Asignar sistemáticamente menos horas extra, retener viáticos, negar la rotación que corresponde como represalia |
| Digital | Difundir fotos sin consentimiento en grupos de mensajería, mensajes insistentes fuera de horario, burlas en redes sociales sobre un compañero |

## Acoso laboral y acoso sexual: dos figuras distintas

**Acoso laboral** es el comportamiento hostil, reiterado o de especial gravedad, dirigido contra una persona o un grupo, que menoscaba su dignidad, la aísla, la desacredita o la empuja a abandonar el puesto. Puede ser descendente (de jefatura a trabajador), horizontal (entre pares) o ascendente (de un equipo contra su jefatura).

**Acoso sexual** es toda conducta de naturaleza sexual no deseada. Suele presentarse de dos formas:

- **Chantaje o "quid pro quo":** quien tiene poder condiciona un beneficio (contratación, renovación, cambio de turno, ascenso) o evita un perjuicio a cambio de un favor sexual.
- **Ambiente hostil:** conductas sexuales que vuelven el entorno intimidante u ofensivo, aunque no exista una petición directa: calendarios con desnudos en el taller, comentarios constantes, miradas lascivas en el comedor.

El acoso sexual puede afectar a cualquier persona, pero de forma desproporcionada afecta a mujeres, sobre todo en ocupaciones donde son minoría. Por eso el Convenio 190 pide abordar la violencia con **perspectiva de género**.

## Dónde ocurre: el "mundo del trabajo" es más que el lugar de trabajo

El Convenio 190 adopta una noción amplia. La violencia y el acoso que deben prevenirse son los que ocurren **durante el trabajo, en relación con el trabajo o como resultado de él**, por ejemplo:

- en la planta, el pozo, la bodega o la oficina;
- en lugares donde se paga a la persona, donde descansa o come, y en vestidores e instalaciones sanitarias;
- en desplazamientos, viajes, capacitaciones y eventos relacionados con el trabajo, incluida la fiesta de fin de año;
- en las comunicaciones de trabajo, incluidas las realizadas por medios digitales;
- en el alojamiento proporcionado por el empleador, como los campamentos;
- en los trayectos entre el domicilio y el lugar de trabajo.

Esto es especialmente relevante para quienes viven varios días en un campamento: el dormitorio, la sala de recreación y el transporte en buseta forman parte del mundo del trabajo.

## A quiénes protege

La protección no depende del tipo de contrato. Alcanza a trabajadores con cualquier modalidad contractual, personas en formación, pasantes y aprendices, personas cuyo empleo ha terminado, voluntarios, postulantes a un empleo y también a quienes ejercen la autoridad del empleador. Además, la violencia puede provenir de **terceros**: personal de contratistas, clientes, proveedores, fiscalizadores o miembros de la comunidad.

## Señales de alerta para reconocerla a tiempo

- Una persona que antes participaba deja de hablar en reuniones o pide cambiar de cuadrilla sin explicación.
- Aumento de ausencias, errores o incidentes de seguridad en alguien que antes era confiable.
- Bromas recurrentes dirigidas siempre a la misma persona.
- Grupos de mensajería donde circulan imágenes o comentarios sobre compañeras.
- Una jefatura que solo asigna tareas degradantes o imposibles a una persona concreta.

> La violencia que se tolera se convierte en norma. Reconocerla con precisión es el primer paso para prevenirla.

## Idea clave para su puesto

Pregúntese siempre: ¿esta conducta es no deseada?, ¿afecta la dignidad, la salud o las condiciones de trabajo de alguien?, ¿ocurre en un espacio o canal vinculado al trabajo? Si la respuesta es sí, está frente a una situación que la organización debe atender, sin importar el cargo de quien la comete.',null,null),
('d0000000-0000-4000-8000-000000000003',2,'3.2 Discriminación laboral: directa, indirecta e interseccional','lectura',12,'## Qué es discriminar en el trabajo

Discriminar es dar un **trato diferente y desfavorable** a una persona, sin una justificación objetiva y razonable, por una característica personal que no tiene relación con su capacidad para hacer el trabajo. También se discrimina cuando se aplica la misma regla a personas en situaciones distintas y eso produce un resultado desigual.

La **Constitución de la República del Ecuador** reconoce la igualdad formal y material y prohíbe la discriminación por razones como etnia, lugar de nacimiento, edad, sexo, identidad de género, identidad cultural, estado civil, idioma, religión, ideología, filiación política, condición socioeconómica, condición migratoria, orientación sexual, estado de salud, portar VIH, discapacidad o diferencia física, entre otras. En el plano internacional, el **Convenio 111 de la OIT** sobre la discriminación en el empleo y la ocupación obliga a promover la igualdad de oportunidades y de trato en el acceso al empleo, la formación profesional y las condiciones de trabajo.

## Discriminación directa

Ocurre cuando una persona recibe un trato menos favorable **de manera explícita** por una característica protegida. Es la más fácil de identificar.

Ejemplos:

- Un aviso de empleo para técnico instrumentista que dice "solo varones".
- Descartar a una postulante para operadora de planta porque está embarazada.
- No renovar el contrato de un trabajador después de que comunicó que vive con VIH.
- Negar el ascenso a supervisor a un trabajador "porque ya pasa de los cincuenta".

## Discriminación indirecta

Es más sutil. Se produce cuando una regla, criterio o práctica **aparentemente neutral** coloca en desventaja particular a un grupo de personas y no está justificada por una necesidad real del puesto, o cuando existe otra forma menos perjudicial de lograr el mismo objetivo.

Ejemplos:

- Exigir una estatura mínima para operar un montacargas, cuando la cabina es regulable y la estatura no tiene relación con la seguridad.
- Programar todas las capacitaciones de certificación técnica fuera del horario y en otra ciudad, lo que excluye de hecho a quienes tienen responsabilidades de cuidado.
- Otorgar el bono de desempeño solo a quienes no tuvieron ninguna ausencia en el año, incluyendo las ausencias por licencias legales.
- Entregar equipos de protección personal en una sola talla "estándar", lo que deja a muchas mujeres y personas de contextura pequeña con equipos que no ajustan y que, por tanto, no protegen.

La pregunta útil para detectarla es: **¿a quién deja afuera esta regla y es realmente necesaria tal como está redactada?**

## Requisitos inherentes al puesto: lo que no es discriminación

El Convenio 111 aclara que las distinciones basadas en las **calificaciones exigidas para un empleo determinado** no se consideran discriminación. Exigir una licencia profesional para conducir un tanquero, una certificación para trabajos en altura o una evaluación médica ocupacional vinculada a riesgos concretos del puesto es legítimo, siempre que:

- el requisito responda a una tarea real y esencial;
- se aplique a todas las personas por igual;
- sea proporcional al riesgo que busca controlar;
- se evalúe a la persona individualmente y no por estereotipos sobre su grupo.

Decir "las mujeres no aguantan el campo" es un estereotipo. Exigir que quien ocupe el puesto apruebe una prueba de aptitud física relacionada con las tareas reales, aplicada a todos, es un requisito objetivo.

## Discriminación interseccional

Algunas personas enfrentan varias formas de discriminación al mismo tiempo, y esas formas se refuerzan entre sí. Una trabajadora indígena, madre soltera y con estudios técnicos puede encontrar barreras que no viven ni las mujeres mestizas de la empresa ni los hombres indígenas. Mirar cada factor por separado no basta: hay que preguntarse cómo se combinan.

## Otras conductas relacionadas

- **Discriminación por asociación:** tratar peor a alguien por su vínculo con otra persona, por ejemplo, al trabajador que tiene un hijo con discapacidad.
- **Discriminación por error:** tratar peor a alguien por una característica que se le atribuye equivocadamente.
- **Órdenes de discriminar:** la jefatura que instruye a Talento Humano "no me mandes mujeres para este proyecto" también incurre en discriminación, aunque no ejecute directamente la decisión.

## Cómo se ve en la práctica: casos ficticios breves

**Planta Norte (ficticio).** La jefatura de mantenimiento asigna los trabajos de calibración, mejor valorados para el ascenso, siempre a los mismos técnicos varones, y a la única técnica le asigna inventarios. No hay una regla escrita; hay un patrón. Eso puede constituir discriminación y además afecta la trayectoria salarial de la trabajadora.

**Petroandes Servicios S.A. (ficticio).** Un coordinador de campo bromea sobre el acento de un ayudante kichwa y lo deja fuera del grupo de mensajería del turno, por donde llegan las instrucciones. La exclusión tiene efectos operativos y de seguridad, y combina discriminación con acoso.

## Medidas que sí funcionan

1. Revisar perfiles de puesto, avisos y requisitos con la pregunta "¿es esencial?".
2. Documentar los criterios con los que se asignan horas extra, turnos, capacitaciones y ascensos.
3. Analizar periódicamente datos desagregados por sexo y otras variables, con enfoque de mejora y sin exponer a personas.
4. Adaptar equipos de protección, instalaciones sanitarias y dormitorios a la diversidad real de la plantilla.
5. Capacitar a jefaturas para que reconozcan sus propios sesgos.

> Tratar igual a quienes están en situaciones distintas también puede producir desigualdad. La igualdad material exige mirar los resultados.

## Idea clave para su puesto

Antes de aplicar o proponer un criterio, pregúntese si podría explicarlo con argumentos objetivos frente a cualquier persona afectada. Si la única justificación es "siempre se ha hecho así" o una creencia sobre un grupo, es momento de revisarlo.',null,null),
('d0000000-0000-4000-8000-000000000003',3,'3.3 Prevención: el Protocolo, las obligaciones del empleador y el papel de las jefaturas','lectura',13,'## Prevenir es más eficaz que sancionar

Una organización que solo reacciona cuando llega una denuncia ya llegó tarde: hay una persona dañada, un equipo afectado y, muchas veces, una pérdida de confianza difícil de recuperar. La prevención busca que la violencia y la discriminación **no ocurran**, y que, si ocurren, se detecten y atiendan pronto.

El **Convenio 190 de la OIT** propone un enfoque **inclusivo, integrado y con perspectiva de género**. En términos prácticos, pide que el empleador adopte medidas apropiadas y acordes con su grado de control, entre ellas: contar con una política sobre violencia y acoso elaborada en consulta con las personas trabajadoras; tener en cuenta la violencia y los riesgos psicosociales en la gestión de la seguridad y salud en el trabajo; identificar peligros y evaluar riesgos, con participación de los trabajadores, y proporcionar información y capacitación.

## El Protocolo de prevención en el marco ecuatoriano

En Ecuador, el **Protocolo de prevención de discriminación, violencia y acoso laboral** es uno de los instrumentos que el empleador debe gestionar. El Acuerdo Ministerial MDT-2025-006, reformado por el Acuerdo Ministerial MTDH-2026-049, reconoce que las horas de capacitación sobre el Protocolo y sobre el Plan de Igualdad pueden contabilizarse dentro de la capacitación anual obligatoria, **siempre que cubran los temas de los literales a) a d)** del artículo 3 reformado.

Los contenidos mínimos exactos y los procedimientos formales que el Protocolo debe tener según la normativa vigente deben verificarse con el área jurídica de cada empresa. Lo que sigue son **buenas prácticas** ampliamente reconocidas para que un protocolo sea útil y no un documento archivado:

| Elemento | Qué debería lograr |
|---|---|
| Declaración de compromiso | Que la alta dirección exprese tolerancia cero de manera visible y firmada |
| Definiciones claras | Que cualquier persona sepa qué conductas son violencia, acoso o discriminación, con ejemplos del propio entorno |
| Ámbito amplio | Que cubra campamentos, transporte, eventos, medios digitales y personal de contratistas |
| Canales de denuncia | Varios canales accesibles, incluso uno que no pase por la cadena de mando directa |
| Procedimiento | Etapas, responsables y tiempos internos conocidos de antemano |
| Medidas de protección | Acciones inmediatas para proteger a quien denuncia sin perjudicarla |
| Garantías | Confidencialidad, no represalias, debido proceso y no revictimización |
| Seguimiento | Revisión periódica, indicadores internos y lecciones aprendidas |

## La capacitación como medida preventiva obligatoria

El Acuerdo Ministerial MDT-2025-006, reformado, establece que la capacitación es **anual, continua y obligatoria**, con una carga horaria **entre 10 y 40 horas anuales** según la planificación del empleador, y que en el sector privado debe llegar a **todas las personas trabajadoras, a los miembros del directorio y al representante legal**. La falta de capacitación se califica como **infracción grave**; las sanciones específicas están pendientes de validación jurídica.

La inclusión del directorio y del representante legal no es un detalle: la cultura de una organización se define en la cúpula. Si quienes toman las decisiones no conocen el problema, difícilmente asignarán recursos para resolverlo.

## Gestión del riesgo psicosocial en operaciones industriales

La violencia también se previene desde la organización del trabajo. Algunas medidas concretas:

- **Evaluar los riesgos** de cada frente: campamentos con pocas mujeres, turnos nocturnos con supervisión reducida, trabajos en solitario, contacto con comunidades o clientes.
- **Diseñar espacios seguros:** dormitorios con cerradura, baños y vestidores diferenciados y bien iluminados, rutas de transporte que no dejen a una persona sola con otra al final del recorrido.
- **Incluir a contratistas:** exigir en los contratos el cumplimiento de la política y la participación de su personal en las capacitaciones.
- **Normas de convivencia digital:** reglas para los grupos de mensajería del trabajo y horarios razonables de comunicación.
- **Integrar el tema en las charlas de seguridad**, igual que se habla de bloqueo y etiquetado o de espacios confinados.

## Responsabilidades de las jefaturas

Supervisores, coordinadores, jefes de turno y gerentes son la primera línea de prevención. Su conducta enseña más que cualquier política escrita.

**Lo que se espera de una jefatura:**

1. **Dar ejemplo:** no hacer ni festejar chistes sexistas, racistas u homofóbicos.
2. **Intervenir a tiempo:** cortar una conducta inapropiada en el momento, con firmeza y respeto.
3. **Escuchar sin juzgar:** cuando alguien se acerca a contar algo, agradecer la confianza y no minimizar.
4. **Derivar correctamente:** informar por los canales establecidos y orientar a la persona sobre cómo presentar su denuncia.
5. **Proteger:** evitar que la persona afectada quede expuesta a quien señala, coordinando con Talento Humano.
6. **Guardar reserva:** compartir la información solo con quienes deben conocerla.

**Lo que una jefatura no debe hacer:**

- Disuadir: "piénsalo bien, vas a dañar la carrera de él".
- Investigar por su cuenta, interrogar a testigos o confrontar a las partes.
- Proponer una "conciliación" informal entre la víctima y la persona señalada.
- Cambiar de puesto, turno o campamento a la persona que denunció sin su acuerdo.
- Ignorar el tema porque la persona señalada es "un excelente técnico".

> Una jefatura que calla frente a la violencia comunica a todo el equipo que esa conducta está permitida.

## Rol del directorio y de la representación legal

Quienes dirigen la empresa deben asegurar que el Protocolo exista, se conozca y funcione; asignar presupuesto para capacitación y adecuación de instalaciones; pedir informes periódicos sobre la gestión de casos, sin datos que identifiquen a las personas, y garantizar que ninguna persona, por alto que sea su cargo, quede fuera del alcance de las reglas.

## Idea clave para su puesto

La prevención es tarea de todos, pero se exige con mayor intensidad a quien tiene personas a su cargo. Si usted supervisa a otros, su silencio también es una decisión.',null,null),
('d0000000-0000-4000-8000-000000000003',4,'3.4 Cómo actuar: rutas de denuncia, confidencialidad, no represalias y rol de testigos','lectura',12,'## Qué hacer si usted vive una situación de violencia, acoso o discriminación

No existe una única forma correcta de reaccionar. Cada persona tiene su propio tiempo y sus propias circunstancias. Sin embargo, algunos pasos ayudan a proteger su bienestar y a que la organización pueda actuar.

1. **Priorice su seguridad.** Si existe un riesgo inmediato, aléjese, busque a una persona de confianza y pida apoyo al personal de seguridad física o al supervisor de guardia. En un campamento, no se quede a solas con la persona agresora.
2. **Registre lo ocurrido lo antes posible.** Anote fecha, hora, lugar, qué se dijo o se hizo, quiénes estaban presentes y cómo se sintió. Conserve mensajes, correos, audios o capturas de pantalla sin alterarlos.
3. **Busque apoyo.** Puede hablar con una persona de confianza, con el servicio médico o de bienestar de la empresa, o con un representante de los trabajadores.
4. **Presente su denuncia por los canales establecidos.** Usted puede hacerlo aunque no tenga todas las pruebas; la organización tiene el deber de recibirla y gestionarla.

**Los canales de denuncia de su empresa se muestran al final de esta lección; fueron configurados por su empleador.**

Además de los canales internos, las personas trabajadoras conservan su derecho a acudir a la autoridad laboral y, cuando los hechos puedan constituir un delito, a las autoridades de justicia. Las vías externas y sus requisitos deben consultarse con asesoría jurídica (referencia pendiente de validación jurídica).

## Qué ocurre después de una denuncia: principios del proceso

Aunque cada empresa define su procedimiento en el Protocolo, un proceso adecuado se guía por principios ampliamente reconocidos:

| Principio | En la práctica |
|---|---|
| **Confidencialidad** | La información se comparte solo con quienes intervienen en la gestión del caso. Los expedientes se guardan con acceso restringido. |
| **Celeridad y debida diligencia** | La denuncia se atiende sin demoras injustificadas y con seriedad, aunque la persona señalada tenga un cargo alto. |
| **No revictimización** | No se obliga a la persona a repetir su relato una y otra vez, ni se la confronta con la persona señalada, ni se cuestiona su forma de vestir o de actuar. |
| **Debido proceso** | La persona señalada conoce los hechos, puede presentar su versión y no se la sanciona sin un análisis objetivo. |
| **Imparcialidad** | Quien investiga no tiene relación de amistad, parentesco o subordinación con las partes. |
| **Protección** | Se adoptan medidas inmediatas, como separar turnos o frentes de trabajo, priorizando que la persona denunciante no salga perjudicada. |
| **No represalias** | Nadie puede sufrir consecuencias negativas por denunciar de buena fe o por participar como testigo. |

## Confidencialidad: un deber de todos

La confidencialidad no es solo responsabilidad del área de Talento Humano. Cualquier persona que conozca un caso, sea testigo, compañero o jefatura, debe abstenerse de comentarlo en el comedor, en el bus o en los grupos de mensajería. Difundir detalles de una denuncia puede exponer a la víctima, contaminar la investigación y vulnerar el derecho a la defensa de la persona señalada.

La confidencialidad tampoco significa silencio absoluto: la persona afectada puede buscar apoyo, y quienes gestionan el caso deben compartir lo estrictamente necesario para proteger y resolver.

## No represalias: la garantía que hace funcionar todo el sistema

Si denunciar trae consecuencias negativas, nadie volverá a hacerlo. Son represalias, entre otras:

- trasladar a la persona denunciante a un frente más lejano o a un turno menos deseable sin su consentimiento;
- excluirla de horas extra, capacitaciones o proyectos;
- evaluarla negativamente de forma repentina;
- aislarla socialmente, hacer comentarios sobre "los que causan problemas" o difundir rumores;
- no renovar su contrato por haber denunciado.

Las represalias pueden provenir de la jefatura, de los compañeros o del entorno de la persona señalada. La organización debe vigilar activamente que no ocurran, también semanas o meses después de cerrado el caso.

## El rol de los testigos: no ser parte del silencio

La mayoría de situaciones de acoso ocurre delante de otras personas. Lo que hagan los testigos marca la diferencia. Una herramienta útil es la de las **cinco D**:

1. **Distraer:** interrumpir la situación de forma indirecta, por ejemplo, llamando a la persona afectada para una tarea: "Ana, te necesitan en el cuarto de control".
2. **Delegar:** pedir ayuda a alguien con autoridad, como el jefe de turno o el supervisor de seguridad.
3. **Documentar:** anotar lo ocurrido o conservar evidencia, siempre respetando la voluntad de la persona afectada y sin difundirla.
4. **Dirigirse:** decir claramente que la conducta no es aceptable, si es seguro hacerlo: "Eso no se dice, compañero".
5. **Después, acompañar:** acercarse a la persona afectada, preguntarle cómo está, ofrecer apoyo y ofrecerse como testigo.

No todas las D son adecuadas en todo momento. Lo importante es no mirar hacia otro lado y no reírse de la "broma".

## Si usted es la persona señalada

Recibir una denuncia es difícil. Lo adecuado es colaborar con el proceso, presentar su versión con respeto, abstenerse de contactar a la persona denunciante o a los testigos para influir en ellos y cumplir las medidas de protección que se dispongan. Cualquier acción de presión puede constituir una nueva falta.

## Idea clave para su puesto

Usted no necesita tener certeza absoluta para hablar. La organización necesita conocer los hechos para actuar. Conozca los canales de su empresa, respete la confidencialidad y nunca castigue a quien se atreve a denunciar.',null,null),
('d0000000-0000-4000-8000-000000000003',5,'Caso 1: Mensajes de madrugada en el campamento','caso',10,'Petroandes Servicios S.A. (empresa ficticia) opera un campamento en un bloque de la Amazonía donde trabajan unas ochenta personas en rotación; solo seis son mujeres. Daniela, técnica de laboratorio de 24 años, llegó hace tres semanas. Una noche, en la sala de recreación, le cuenta a su compañero Jorge que Raúl, jefe de turno de producción, le escribe por mensajería casi todas las noches después de las once: primero le preguntaba si estaba cómoda en el campamento; ahora le envía comentarios sobre su cuerpo y le insiste en que vaya a «conversar» a su habitación. Daniela le muestra a Jorge algunos mensajes. Le dice que no quiere «hacer problema» porque su contrato es a prueba y Raúl tiene mucha influencia con la gerencia de campo; además, le pide a Jorge que no le cuente a nadie. Jorge conoce a Raúl desde hace años y lo considera buen compañero. Sabe que la empresa tiene un Protocolo de prevención y canales de denuncia, pero nunca los ha usado. Al día siguiente, Raúl hace un comentario en voz alta en el comedor: «la nueva del laboratorio ya se está adaptando bien», y varios se ríen.','{"context":"Petroandes Servicios S.A. (empresa ficticia) opera un campamento en un bloque de la Amazonía donde trabajan unas ochenta personas en rotación; solo seis son mujeres. Daniela, técnica de laboratorio de 24 años, llegó hace tres semanas. Una noche, en la sala de recreación, le cuenta a su compañero Jorge que Raúl, jefe de turno de producción, le escribe por mensajería casi todas las noches después de las once: primero le preguntaba si estaba cómoda en el campamento; ahora le envía comentarios sobre su cuerpo y le insiste en que vaya a «conversar» a su habitación. Daniela le muestra a Jorge algunos mensajes. Le dice que no quiere «hacer problema» porque su contrato es a prueba y Raúl tiene mucha influencia con la gerencia de campo; además, le pide a Jorge que no le cuente a nadie. Jorge conoce a Raúl desde hace años y lo considera buen compañero. Sabe que la empresa tiene un Protocolo de prevención y canales de denuncia, pero nunca los ha usado. Al día siguiente, Raúl hace un comentario en voz alta en el comedor: «la nueva del laboratorio ya se está adaptando bien», y varios se ríen.","decision_prompt":"¿Qué debería hacer Jorge?","options":["Escuchar a Daniela sin juzgarla, explicarle que lo que describe es acoso sexual, informarle sobre los canales de denuncia y las garantías de confidencialidad y no represalias, ofrecerle acompañamiento y ofrecerse como testigo; además, no reírse del comentario en el comedor y marcar distancia.","Hablar directamente con Raúl, como amigo, para pedirle que deje de escribirle a Daniela y así evitar que el asunto llegue a la gerencia.","Respetar el pedido de Daniela de no decir nada y aconsejarle que bloquee el número de Raúl y que trate de no cruzarse con él hasta que termine su periodo de prueba."]}'::jsonb,'[{"consequence":"Daniela se siente respaldada. Con información clara sobre la confidencialidad y la prohibición de represalias, decide presentar la denuncia con los mensajes como respaldo. La empresa adopta medidas de protección, como separar los turnos y evitar que Raúl tenga autoridad sobre ella mientras se gestiona el caso.","feedback":"Es la mejor opción. Respeta la autonomía de Daniela, le da información para decidir y no deja que el miedo a perder el empleo la paralice. El rol del testigo es acompañar y apoyar, no reemplazar a la víctima ni callar. Reírse del comentario en el comedor habría reforzado el ambiente hostil.","is_best":true},{"consequence":"Raúl se molesta, niega todo y deduce que Daniela habló. En los días siguientes empieza a asignarle tareas incómodas y a comentar que «la nueva es conflictiva». Daniela queda más expuesta y sin ninguna medida de protección.","feedback":"La intención es buena, pero confrontar por cuenta propia a la persona señalada sin el consentimiento de la víctima puede generar represalias y deja el problema fuera del sistema que tiene el deber de actuar. Los asuntos de acoso no se resuelven «entre amigos».","is_best":false},{"consequence":"Daniela bloquea el número, pero Raúl empieza a buscarla en persona durante el turno nocturno. Ella pide cambiarse de rotación, pierde horas extra y, finalmente, renuncia antes de terminar el periodo de prueba.","feedback":"Respetar la voluntad de la víctima es importante, pero no significa dejarla sola ni sin información. Recomendarle que evite al agresor traslada toda la carga a ella. Jorge debió informarle sus derechos y los canales disponibles para que decidiera con conocimiento.","is_best":false}]'::jsonb),
('d0000000-0000-4000-8000-000000000003',6,'Caso 2: Bromas sobre el acento en la planta','caso',10,'En Metalmecánica del Pichincha Cía. Ltda. (empresa ficticia), la línea de soldadura del turno de la tarde está a cargo de la supervisora Verónica. Hace dos meses ingresó Segundo, un soldador calificado de Otavalo, kichwa hablante. Desde su llegada, dos compañeros imitan su acento cada vez que habla en la charla de cinco minutos, lo llaman con un apodo que hace referencia a su origen y lo excluyeron del grupo de mensajería del turno, por donde se envían los cambios de orden de producción. La semana pasada Segundo soldó una pieza con una especificación antigua porque no recibió el cambio; el error se detectó en control de calidad. Hoy Segundo se acerca a Verónica, visiblemente afectado, y le dice que ya no aguanta, que ha pensado en renunciar y que no quiere «meter en problemas» a nadie, pero que necesita que esto pare. Verónica ha escuchado algunas de las imitaciones y, alguna vez, sonrió sin decir nada. El jefe de planta le ha pedido que cuide la productividad del turno, que viene bajando.','{"context":"En Metalmecánica del Pichincha Cía. Ltda. (empresa ficticia), la línea de soldadura del turno de la tarde está a cargo de la supervisora Verónica. Hace dos meses ingresó Segundo, un soldador calificado de Otavalo, kichwa hablante. Desde su llegada, dos compañeros imitan su acento cada vez que habla en la charla de cinco minutos, lo llaman con un apodo que hace referencia a su origen y lo excluyeron del grupo de mensajería del turno, por donde se envían los cambios de orden de producción. La semana pasada Segundo soldó una pieza con una especificación antigua porque no recibió el cambio; el error se detectó en control de calidad. Hoy Segundo se acerca a Verónica, visiblemente afectado, y le dice que ya no aguanta, que ha pensado en renunciar y que no quiere «meter en problemas» a nadie, pero que necesita que esto pare. Verónica ha escuchado algunas de las imitaciones y, alguna vez, sonrió sin decir nada. El jefe de planta le ha pedido que cuide la productividad del turno, que viene bajando.","decision_prompt":"¿Cómo debería actuar Verónica como supervisora?","options":["Reunir al turno, explicar que las bromas se acabaron y pedir a los dos compañeros que se disculpen públicamente con Segundo frente a todos, para cerrar el tema ese mismo día.","Agradecer a Segundo la confianza, reconocer que lo que describe es acoso y discriminación, orientarlo sobre los canales de denuncia y, con independencia de lo que él decida, reportar la situación a Talento Humano según el Protocolo, incorporarlo de inmediato a los canales de comunicación del turno y dejar claro ante el equipo que las burlas por origen o idioma no se toleran.","Explicarle a Segundo que son bromas propias de la planta, que no lo hacen con mala intención y que debería integrarse más al grupo; a la vez, pedir que lo agreguen al chat para evitar nuevos errores de calidad."]}'::jsonb,'[{"consequence":"Los compañeros se disculpan de mala gana. Segundo se siente expuesto ante todo el turno. En los días siguientes, el trato hacia él se vuelve frío y las burlas continúan cuando la supervisora no está presente.","feedback":"Cortar la conducta es necesario, pero exponer públicamente a la persona afectada y forzar una disculpa improvisada puede revictimizarla y no sustituye el procedimiento del Protocolo. Tampoco se analizan las consecuencias de la exclusión del canal de comunicación.","is_best":false},{"consequence":"Segundo se siente escuchado. Talento Humano gestiona el caso con reserva y aplica medidas. Segundo vuelve a recibir las órdenes de producción, el riesgo de errores de calidad baja y el equipo entiende que la supervisora no tolerará esas conductas.","feedback":"Es la mejor opción. La supervisora actúa en tres frentes: escucha y orienta a la persona afectada, deriva el caso por la vía formal y corrige de inmediato una condición de trabajo discriminatoria. Además, reconoce implícitamente que su silencio anterior contribuyó al problema y lo corrige.","is_best":true},{"consequence":"El error operativo se corrige, pero Segundo concluye que la empresa no lo protege. Su desempeño cae, presenta ausencias por problemas de salud y, meses después, renuncia. Otros trabajadores de origen indígena dejan de postular a la planta.","feedback":"Minimizar la conducta como «bromas» normaliza el acoso y la discriminación por origen étnico e idioma. Lo que importa es el efecto en la persona, no la intención de quien bromea. Resolver solo el problema operativo deja intacta la causa.","is_best":false}]'::jsonb),
('d0000000-0000-4000-8000-000000000003',7,'Caso 3: La medida de protección que parecía razonable','caso',10,'En la estación de bombeo de Oleoducto Andino Servicios S.A. (empresa ficticia), Carolina, operadora de consola con cinco años de antigüedad, presentó una denuncia por acoso sexual contra Hernán, coordinador de mantenimiento con quien coincide en el turno. Talento Humano recibió la denuncia e inició el procedimiento previsto en el Protocolo. Mientras se desarrolla la investigación, el gerente de operaciones, Luis, debe decidir una medida de protección inmediata. Hernán es el único coordinador con experiencia en el sistema de bombas de esa estación y Luis teme que su salida afecte la operación. El asistente de Luis le sugiere trasladar a Carolina, «por su propio bien», a una estación más remota con un turno nocturno, donde no tendría contacto con Hernán. Carolina tiene un hijo pequeño y su red de cuidado está en la ciudad cercana a la estación actual. Algunos compañeros ya comentan en voz baja que «Carolina está causando problemas» y que el turno está tenso. Luis también recibe la llamada de un amigo de Hernán, otro gerente, que le pide «no exagerar».','{"context":"En la estación de bombeo de Oleoducto Andino Servicios S.A. (empresa ficticia), Carolina, operadora de consola con cinco años de antigüedad, presentó una denuncia por acoso sexual contra Hernán, coordinador de mantenimiento con quien coincide en el turno. Talento Humano recibió la denuncia e inició el procedimiento previsto en el Protocolo. Mientras se desarrolla la investigación, el gerente de operaciones, Luis, debe decidir una medida de protección inmediata. Hernán es el único coordinador con experiencia en el sistema de bombas de esa estación y Luis teme que su salida afecte la operación. El asistente de Luis le sugiere trasladar a Carolina, «por su propio bien», a una estación más remota con un turno nocturno, donde no tendría contacto con Hernán. Carolina tiene un hijo pequeño y su red de cuidado está en la ciudad cercana a la estación actual. Algunos compañeros ya comentan en voz baja que «Carolina está causando problemas» y que el turno está tenso. Luis también recibe la llamada de un amigo de Hernán, otro gerente, que le pide «no exagerar».","decision_prompt":"¿Qué medida de protección debería adoptar Luis?","options":["Trasladar a Carolina a la estación remota con turno nocturno, porque así se evita el contacto entre ambos sin afectar la operación del sistema de bombas.","Mantener a ambos en el mismo turno hasta que termine la investigación, para no anticipar culpabilidades, y pedirles que mantengan una relación estrictamente profesional.","Adoptar una medida que no perjudique a Carolina: reorganizar los turnos o asignar temporalmente a Hernán otro frente, con apoyo técnico remoto si es necesario; consultar a Carolina sobre la medida; recordar al equipo la confidencialidad y la prohibición de represalias, y no ceder a presiones externas."]}'::jsonb,'[{"consequence":"Carolina pierde su red de cuidado, ve afectada su vida familiar y percibe el traslado como castigo por haber denunciado. Otras trabajadoras concluyen que denunciar trae consecuencias y dejan de usar los canales. La empresa queda expuesta a un reclamo por represalia.","feedback":"Trasladar a la persona denunciante a una condición menos favorable y sin su consentimiento es una represalia, aunque se presente como protección. Las medidas deben recaer, en lo posible, sobre la persona señalada o sobre la organización del trabajo, nunca en perjuicio de quien denuncia.","is_best":false},{"consequence":"Carolina debe seguir trabajando a pocos metros de Hernán, lo que le genera ansiedad y afecta su concentración en la consola. Los comentarios de pasillo aumentan. La empresa no cumple su deber de proteger mientras investiga.","feedback":"El respeto a la presunción de inocencia no impide adoptar medidas de protección. Mantener a las partes juntas expone a la denunciante a riesgo, revictimización y presión. Las medidas cautelares no son sanciones, sino acciones para proteger y preservar la investigación.","is_best":false},{"consequence":"Carolina conserva su puesto, turno y red de cuidado. La operación se sostiene con ajustes temporales. Los comentarios en el turno se reducen cuando la gerencia deja claro que no se tolerarán represalias, y la investigación avanza sin interferencias.","feedback":"Es la mejor opción. Protege a la denunciante sin trasladarle costos, respeta el debido proceso de la persona señalada porque no la sanciona anticipadamente y resguarda la integridad de la investigación. Rechazar la presión de otro gerente también es parte de la debida diligencia.","is_best":true}]'::jsonb),
('d0000000-0000-4000-8000-000000000003',8,'Actividad de reflexión: el silencio en mi entorno de trabajo','reflexion',15,'Piense en su área de trabajo: planta, taller, campamento, bodega u oficina. Describa una conducta que se tolere habitualmente y que, después de este módulo, usted reconoce como una posible forma de violencia, acoso o discriminación (sin mencionar nombres reales). Explique por qué se ha normalizado, qué efecto puede tener en las personas y en la operación, y qué acción concreta podría tomar usted desde su rol actual, como compañero, testigo, jefatura, miembro del directorio o representante legal, para prevenirla o atenderla.

**Pautas:** Una buena respuesta: 1) describe una conducta concreta y observable, no una idea general; 2) la relaciona con alguna de las formas estudiadas (física, psicológica, sexual, económica, digital o discriminación directa o indirecta); 3) identifica por qué se tolera, por ejemplo jerarquías, «bromas», aislamiento o miedo a represalias; 4) propone al menos una acción realista, coherente con su rol y con el Protocolo de su empresa; 5) respeta la confidencialidad y no identifica a personas reales. Extensión sugerida: 150 a 300 palabras. La actividad no se califica con nota; se registra la entrega.',null,null);

insert into public.questions(module_id,statement,options,correct_index,justification,topic,difficulty,legal_source) values
('d0000000-0000-4000-8000-000000000003','Según el Convenio 190 de la OIT, ¿cuál de las siguientes afirmaciones sobre la violencia y el acoso en el mundo del trabajo es correcta?','["Pueden configurarse con un solo hecho, si causa o puede causar daño físico, psicológico, sexual o económico.","Solo se configuran cuando la conducta se repite durante un periodo prolongado de tiempo.","Solo se configuran cuando existe intención demostrada de causar un daño a la víctima.","Solo comprenden las agresiones físicas que dejan lesiones visibles en la persona afectada."]'::jsonb,0,'El Convenio 190 reconoce que la violencia y el acoso pueden manifestarse una sola vez o de manera repetida y abarcan daños físicos, psicológicos, sexuales o económicos. No exige repetición, intención demostrada ni lesiones físicas.','Concepto de violencia y acoso','baja','Convenio 190 de la OIT'),
('d0000000-0000-4000-8000-000000000003','Un técnico difunde en el grupo de mensajería del turno una foto de una compañera tomada sin su consentimiento en el vestidor del campamento. ¿Cómo debe calificarse esta conducta?','["Como un asunto privado, porque ocurrió en un grupo de mensajería y no en el puesto de trabajo.","Como una falta leve, porque no hubo contacto físico ni agresión directa a la compañera.","Como un conflicto personal que deben resolver entre ellos sin intervención de la empresa.","Como violencia y acoso sexual en el mundo del trabajo, que la empresa debe atender."]'::jsonb,3,'El Convenio 190 incluye las comunicaciones de trabajo por medios digitales, los vestidores y el alojamiento del empleador dentro del mundo del trabajo. La difusión de imágenes íntimas sin consentimiento es una forma grave de violencia sexual.','Violencia digital y ámbito','media','Convenio 190 de la OIT'),
('d0000000-0000-4000-8000-000000000003','¿Qué caracteriza al acoso sexual en su modalidad de chantaje o «quid pro quo»?','["La existencia de chistes de contenido sexual que circulan en el taller sin dirigirse a nadie.","El condicionamiento de un beneficio laboral, o la amenaza de un perjuicio, a un favor sexual.","La exhibición de calendarios con desnudos en las áreas comunes de la planta industrial.","Los comentarios reiterados entre pares sobre la vida sentimental de una compañera."]'::jsonb,1,'El chantaje sexual supone que alguien con poder condiciona un beneficio (contrato, turno, ascenso) o evita un perjuicio a cambio de un favor sexual. Las demás opciones describen principalmente un ambiente hostil.','Acoso sexual','baja',null),
('d0000000-0000-4000-8000-000000000003','¿Cuál de las siguientes situaciones es un ejemplo de discriminación indirecta?','["Publicar un aviso de empleo para técnico de instrumentación dirigido «solo a varones».","Despedir a una trabajadora inmediatamente después de que comunicó su embarazo.","Excluir del bono anual a quienes tuvieron ausencias, incluidas las licencias legales.","Negar un ascenso a un trabajador porque supera cierta edad que la jefatura prefiere."]'::jsonb,2,'Un criterio aparentemente neutral (cero ausencias) que incluye licencias legales afecta en mayor medida a quienes las usan, por ejemplo, por maternidad o paternidad, sin justificación real. Las otras opciones son discriminación directa.','Discriminación indirecta','media','Convenio 111 de la OIT'),
('d0000000-0000-4000-8000-000000000003','Según el Convenio 111 de la OIT, ¿cuándo una distinción en el acceso a un puesto NO se considera discriminación?','["Cuando la jefatura considera que un grupo de personas se adapta mejor al trabajo de campo.","Cuando se basa en las calificaciones exigidas para ese empleo, aplicadas objetivamente a todos.","Cuando la mayoría del equipo de trabajo prefiere compañeros de un determinado perfil.","Cuando la empresa siempre ha contratado a personas de un mismo sexo para ese cargo."]'::jsonb,1,'El Convenio 111 excluye de la noción de discriminación las distinciones basadas en las calificaciones exigidas para un empleo determinado. Las preferencias, la costumbre o los estereotipos no son justificación válida.','Requisitos inherentes','media','Convenio 111 de la OIT'),
('d0000000-0000-4000-8000-000000000003','Una trabajadora indígena, madre soltera, enfrenta barreras para acceder a capacitaciones que no viven ni las mujeres mestizas ni los hombres indígenas de la empresa. ¿Qué concepto describe mejor esta situación?','["Discriminación interseccional, por la combinación de varios factores que se refuerzan.","Discriminación por asociación, por su vínculo con otra persona de un grupo protegido.","Discriminación por error, por una característica que se le atribuye de forma equivocada.","Acoso laboral ascendente, porque proviene del equipo hacia una persona con autoridad."]'::jsonb,0,'La discriminación interseccional surge de la combinación de factores, en este caso sexo, etnia y responsabilidades de cuidado, que generan una desventaja específica.','Discriminación interseccional','media',null),
('d0000000-0000-4000-8000-000000000003','¿Qué temas obligatorios establece el artículo 3 reformado del Acuerdo Ministerial MDT-2025-006 para la capacitación?','["Seguridad industrial, primeros auxilios, manejo de sustancias químicas peligrosas, prevención de incendios y respuesta ante emergencias.","Derecho tributario, contratación pública, cumplimiento normativo, protección de datos personales y prevención de lavado de activos.","Liderazgo, comunicación efectiva, trabajo en equipo, gestión de conflictos laborales y negociación colectiva con sindicatos.","Derechos y obligaciones laborales; igualdad de género; erradicación de la violencia y no discriminación; e igualdad de oportunidades, inclusión y conciliación."]'::jsonb,3,'El artículo 3 reformado establece los temas a) a d): derechos y obligaciones laborales de mujeres y hombres; igualdad de género; erradicación de la violencia y no discriminación laboral; e igualdad de oportunidades, inclusión y conciliación laboral y familiar.','Marco de la capacitación','baja','Acuerdo Ministerial MDT-2025-006, reformado por el Acuerdo Ministerial MTDH-2026-049'),
('d0000000-0000-4000-8000-000000000003','En el sector privado, ¿quiénes deben recibir la capacitación obligatoria según el Acuerdo Ministerial MDT-2025-006, reformado?','["Solo las jefaturas y el personal del área de Talento Humano de la empresa.","Solo las trabajadoras, por ser las principales destinatarias de las medidas de igualdad.","Todas las personas trabajadoras, los miembros del directorio y el representante legal.","Solo el personal con contrato indefinido que supere el periodo de prueba."]'::jsonb,2,'La norma establece como destinatarios en el sector privado a todos los trabajadores, a los miembros del directorio y al representante legal.','Destinatarios de la capacitación','baja','Acuerdo Ministerial MDT-2025-006, reformado por el Acuerdo Ministerial MTDH-2026-049'),
('d0000000-0000-4000-8000-000000000003','¿Cómo califica la normativa la falta de la capacitación obligatoria por parte del empleador?','["Como infracción grave; las sanciones específicas requieren validación jurídica.","Como simple observación administrativa sin consecuencias para el empleador.","Como infracción leve que se subsana con una carta de compromiso posterior.","Como falta que solo se sanciona si existe una denuncia de violencia en la empresa."]'::jsonb,0,'El Acuerdo Ministerial MDT-2025-006, reformado, califica la falta de capacitación como infracción grave. Los montos de sanción no se detallan en este curso porque están pendientes de validación jurídica.','Consecuencias del incumplimiento','baja','Acuerdo Ministerial MDT-2025-006, reformado por el Acuerdo Ministerial MTDH-2026-049'),
('d0000000-0000-4000-8000-000000000003','Un jefe de turno recibe el relato de una operadora que dice ser acosada por un compañero. ¿Cuál es la actuación correcta de la jefatura?','["Citar a ambas partes a una reunión para que lleguen a un acuerdo y eviten un proceso formal.","Escuchar sin juzgar, orientar sobre los canales, informar según el Protocolo y coordinar protección.","Interrogar a los testigos del turno para determinar por sí mismo si el relato es cierto.","Pedirle que lo piense bien antes de denunciar, porque podría afectar la carrera del compañero."]'::jsonb,1,'La jefatura debe escuchar, orientar, derivar por la vía formal y coordinar medidas de protección. No debe conciliar informalmente, investigar por su cuenta ni disuadir a la persona.','Responsabilidades de jefaturas','media',null),
('d0000000-0000-4000-8000-000000000003','Durante la investigación de una denuncia de acoso, la gerencia traslada a la trabajadora denunciante a un turno nocturno en otra estación, sin su consentimiento, «para protegerla». ¿Cómo se califica esta medida?','["Como medida adecuada, porque separa a las partes y protege la continuidad operativa.","Como medida neutral, porque la investigación aún no ha concluido y no hay culpables.","Como posible represalia, porque coloca a la denunciante en una condición menos favorable.","Como sanción disciplinaria válida, porque la denuncia generó tensión en el equipo."]'::jsonb,2,'Las medidas de protección no deben perjudicar a quien denuncia. Trasladarla sin su acuerdo a una condición peor puede constituir represalia y desalienta futuras denuncias.','No represalias','alta','Convenio 190 de la OIT'),
('d0000000-0000-4000-8000-000000000003','¿Qué significa el principio de no revictimización en la gestión de una denuncia?','["Que la persona denunciante debe presentar pruebas documentales antes de ser escuchada.","Que la persona señalada no puede conocer los hechos de los que se le acusa.","Que el caso debe resolverse en una sola reunión, sin importar su complejidad.","Que se evita que la persona afectada repita su relato, sea confrontada o vea cuestionada su conducta."]'::jsonb,3,'La no revictimización evita daños adicionales por la forma de gestionar el caso: repeticiones innecesarias, careos con el agresor o juicios sobre la víctima. No elimina el debido proceso de la persona señalada.','Principios del proceso','media',null),
('d0000000-0000-4000-8000-000000000003','Un ingeniero de una empresa contratista acosa reiteradamente a una supervisora de la operadora en el pozo. ¿Qué afirmación es correcta?','["La operadora no puede intervenir, porque el agresor no es su trabajador.","Solo la empresa contratista es competente para gestionar la situación.","La supervisora debe tolerarlo, porque el contrato con la contratista es estratégico.","La operadora debe actuar, porque la violencia de terceros está comprendida en el Convenio 190."]'::jsonb,3,'El Convenio 190 reconoce que la violencia puede involucrar a terceros, como contratistas o clientes. El empleador debe proteger a su personal y puede exigir a sus contratistas el cumplimiento de su política.','Violencia de terceros','alta','Convenio 190 de la OIT'),
('d0000000-0000-4000-8000-000000000003','Usted presencia en el comedor cómo un compañero hace comentarios sexuales a una pasante, que se ve incómoda. Según la estrategia de las cinco D, ¿cuál es un ejemplo de «distraer»?','["Interrumpir pidiéndole a la pasante que lo acompañe a revisar una tarea pendiente.","Grabar la escena y compartirla en el grupo del área para que todos lo sepan.","Esperar a que termine el turno y comentarlo con otros compañeros en el bus.","Reírse para quitarle tensión al momento y evitar que el compañero se moleste."]'::jsonb,0,'Distraer es interrumpir indirectamente la situación para cortar la dinámica. Difundir la grabación vulnera la voluntad y la intimidad de la persona; comentar en el bus viola la confidencialidad, y reírse refuerza la conducta.','Rol de testigos','baja',null),
('d0000000-0000-4000-8000-000000000003','¿Cuál de las siguientes prácticas vulnera el deber de confidencialidad en un caso de acoso?','["Que el comité encargado guarde el expediente con acceso restringido a sus integrantes.","Que un testigo comente los detalles del caso en el grupo de mensajería del turno.","Que la persona afectada busque apoyo en el servicio médico o de bienestar de la empresa.","Que se informe a la persona señalada sobre los hechos para que presente su versión."]'::jsonb,1,'Difundir detalles en grupos de mensajería expone a la víctima y contamina la investigación. Las demás prácticas son compatibles con la confidencialidad y el debido proceso.','Confidencialidad','media',null),
('d0000000-0000-4000-8000-000000000003','Una empresa entrega cascos, arneses y overoles en una sola talla «estándar». Varias técnicas indican que el arnés no ajusta. ¿Qué análisis es el más adecuado?','["No existe problema, porque todas las personas reciben exactamente el mismo equipo.","Es una decisión de compras ajena a los temas de igualdad y no discriminación.","La práctica puede ser discriminación indirecta y además un riesgo de seguridad que debe corregirse.","Las técnicas deben adaptar el equipo por su cuenta, ajustando las correas con cinta."]'::jsonb,2,'Una práctica aparentemente neutral que deja a un grupo sin protección efectiva produce un resultado desigual y genera riesgo. La igualdad material exige adaptar los equipos a la diversidad de la plantilla.','Discriminación indirecta en EPP','alta','Convenio 111 de la OIT'),
('d0000000-0000-4000-8000-000000000003','Respecto del Protocolo de prevención de discriminación, violencia y acoso laboral, ¿qué reconoce el Acuerdo Ministerial MDT-2025-006, reformado?','["Que el Protocolo reemplaza totalmente la capacitación anual obligatoria en todos los casos.","Que el Protocolo solo es exigible a empresas del sector público.","Que las horas de capacitación sobre el Protocolo pueden reconocerse si cubren los temas de los literales a) a d).","Que el Protocolo es opcional para empresas con menos personal femenino."]'::jsonb,2,'La reforma reconoce horas de otras capacitaciones obligatorias, como las del Plan de Igualdad o del Protocolo de prevención, siempre que cubran los temas de los literales a) a d).','Protocolo y capacitación','alta','Acuerdo Ministerial MDT-2025-006, reformado por el Acuerdo Ministerial MTDH-2026-049'),
('d0000000-0000-4000-8000-000000000003','¿Por qué el Convenio 190 incluye los trayectos entre el domicilio y el trabajo y el alojamiento proporcionado por el empleador?','["Porque en esos espacios también pueden producirse violencia y acoso vinculados al trabajo.","Porque el empleador es responsable de todo lo que ocurra en la vida privada de su personal.","Porque solo así se pueden calcular las horas extra del personal de campamento.","Porque los trayectos y alojamientos son los únicos espacios donde ocurre el acoso."]'::jsonb,0,'El Convenio adopta una noción amplia del mundo del trabajo: comprende situaciones que ocurren durante el trabajo, en relación con él o como resultado de él, incluidos trayectos y alojamiento del empleador.','Ámbito del mundo del trabajo','media','Convenio 190 de la OIT'),
('d0000000-0000-4000-8000-000000000003','Un supervisor de planta afirma: «Si nadie ha presentado una denuncia formal, no tengo por qué hacer nada sobre las bromas racistas que escucho en mi turno». ¿Qué respuesta es la correcta?','["Es correcto, porque la jefatura solo actúa cuando existe un expediente abierto.","Es correcto, siempre que las bromas no afecten la productividad del turno.","Es correcto, porque intervenir sin denuncia vulnera la presunción de inocencia.","Es incorrecto, porque la jefatura debe intervenir y derivar el caso aunque no exista denuncia."]'::jsonb,3,'La prevención exige que las jefaturas intervengan ante conductas inapropiadas que conocen, aunque no exista denuncia. Su silencio comunica que esas conductas están permitidas.','Deber de intervención','alta',null),
('d0000000-0000-4000-8000-000000000003','¿Cuál es el paso más recomendable para una persona que acaba de sufrir un hecho de acoso y piensa denunciar más adelante?','["Borrar los mensajes recibidos para evitar que otras personas los vean.","Registrar fecha, lugar, hechos y testigos, y conservar sin alterar los mensajes y evidencias.","Esperar a reunir varios testigos antes de contarle a cualquier persona lo sucedido.","Publicar lo ocurrido en redes sociales para presionar a la empresa a actuar."]'::jsonb,1,'Registrar los hechos y conservar la evidencia ayuda a que la organización pueda actuar. No es necesario tener testigos para denunciar, y exponer el caso públicamente puede afectar a la propia persona y al proceso.','Cómo actuar','media',null);

insert into public.modules(id,course_id,position,code,title,topic_code,description,objectives,minutes_plan,instructional_rationale,summary_md,glossary,references_list,video_script,legal_status)
values ('d0000000-0000-4000-8000-000000000004','c0000000-0000-4000-8000-000000000001',4,'M4','Igualdad de oportunidades, inclusión y conciliación laboral y familiar','d','Este módulo desarrolla el tema obligatorio d) del artículo 3 reformado del Acuerdo Ministerial MDT-2025-006. Ofrece herramientas para garantizar igualdad de oportunidades en el reclutamiento, la promoción y la capacitación; para incluir a personas con discapacidad y a una plantilla diversa, y para conciliar el trabajo con las responsabilidades familiares en operaciones con turnos rotativos y campamentos.','["Al finalizar, la persona participante podrá diseñar requisitos de puesto, avisos y entrevistas libres de sesgos, basados en las tareas reales del cargo.","Al finalizar, la persona participante podrá identificar fenómenos como la segregación horizontal y vertical, el techo de cristal y la penalización por cuidado en los procesos de promoción y capacitación.","Al finalizar, la persona participante podrá proponer ajustes razonables y medidas de accesibilidad para personas con discapacidad en entornos industriales.","Al finalizar, la persona participante podrá explicar los principios del Convenio 156 de la OIT y la diferencia entre conciliación y corresponsabilidad.","Al finalizar, la persona participante podrá seleccionar medidas organizacionales de conciliación aplicables a turnos rotativos y campamentos petroleros."]'::jsonb,'{"lectura":50,"casos":30,"actividades":15,"evaluacion":25}'::jsonb,'Las cuatro lecciones suman alrededor de 3.800 palabras con tablas comparativas y ejemplos aplicados. A 150 a 180 palabras por minuto, una lectura lineal tomaría entre 21 y 25 minutos; se asignan 50 minutos porque se espera una lectura de estudio, con pausas para contrastar los ejemplos con los procesos de selección, capacitación y planificación de turnos de la propia empresa, lo que aproximadamente duplica el tiempo de lectura simple. Los tres casos prácticos se planifican a 10 minutos cada uno (30 en total) para leer el contexto, analizar tres alternativas y revisar las consecuencias y la retroalimentación. La actividad de reflexión dispone de 15 minutos para elaborar una propuesta concreta aplicada al área de trabajo. La evaluación de 20 preguntas recibe 25 minutos, algo más de un minuto por pregunta, considerando que varias plantean situaciones de análisis. El total suma exactamente 120 minutos.','## Resumen del módulo 4

Este módulo abordó el tema obligatorio **d) Igualdad de oportunidades, inclusión y conciliación laboral y familiar**, previsto en el artículo 3 reformado del Acuerdo Ministerial MDT-2025-006.

**Reclutamiento y selección.** La igualdad de oportunidades empieza en la puerta de entrada. Los perfiles deben basarse en tareas reales y no en características personales; los avisos deben ser inclusivos y difundirse en canales diversos; las entrevistas deben ser estructuradas, con criterios definidos de antemano, y evitar preguntas sobre embarazo, estado civil, hijos, religión u otras características ajenas al puesto. Los paneles diversos y las decisiones documentadas reducen los sesgos de afinidad, halo, estereotipo y confirmación.

**Promoción y capacitación.** Las trayectorias se frenan por la segregación horizontal y vertical, el techo de cristal, el suelo pegajoso y la penalización por cuidado. Para contrarrestarlos se requieren criterios públicos de acceso a capacitación y ascensos, evaluaciones basadas en evidencias, revisión de datos desagregados y programas de mentoría y patrocinio. Estas decisiones tienen efectos salariales y se vinculan con el principio de igual remuneración por trabajo de igual valor del Convenio 100 de la OIT.

**Inclusión.** El modelo social de la discapacidad ubica el problema en las barreras del entorno. Los ajustes razonables, como alarmas luminosas, software accesible o rampas, permiten trabajar en igualdad. La seguridad debe garantizarse evaluando el puesto, no excluyendo por suposiciones, y la información de salud es confidencial. La diversidad étnica, etaria, sexual, de género y migratoria exige respeto y la eliminación de barreras actitudinales.

**Conciliación y corresponsabilidad.** El Convenio 156 de la OIT protege a trabajadoras y trabajadores con responsabilidades familiares frente a la discriminación y establece que esas responsabilidades no son, por sí mismas, causa justificada de terminación. La corresponsabilidad implica que hombres y mujeres compartan el cuidado. En turnos rotativos y campamentos, son clave la planificación anticipada, el intercambio de turnos con reglas claras, los protocolos de emergencias familiares, la conectividad y los espacios de lactancia.

> Igualdad de oportunidades, inclusión y conciliación son condiciones para que todo el talento pueda ingresar, permanecer y crecer en la organización.','[{"term":"Igualdad de oportunidades","definition":"Condición en la que todas las personas que cumplen los requisitos reales de un puesto tienen las mismas posibilidades de acceder a él, desarrollarse y ser promovidas, sin barreras por características personales."},{"term":"Entrevista estructurada","definition":"Entrevista de selección en la que se formulan las mismas preguntas, en el mismo orden, a todas las personas candidatas, con criterios de calificación definidos antes de comenzar."},{"term":"Sesgo de afinidad","definition":"Tendencia a valorar mejor a las personas que se parecen a uno mismo por origen, formación, intereses o forma de ser."},{"term":"Segregación horizontal","definition":"Concentración de mujeres u hombres en determinadas áreas, ocupaciones o sectores de actividad."},{"term":"Segregación vertical","definition":"Disminución de la presencia de un grupo a medida que se asciende en la jerarquía de la organización."},{"term":"Techo de cristal","definition":"Conjunto de barreras invisibles y no escritas que impiden a personas calificadas, con frecuencia mujeres, acceder a cargos de dirección."},{"term":"Modelo social de la discapacidad","definition":"Enfoque que entiende la discapacidad como resultado de la interacción entre una persona con una deficiencia y las barreras del entorno, y no como un problema exclusivamente individual."},{"term":"Ajuste razonable","definition":"Modificación o adaptación necesaria y adecuada del puesto, el entorno o la forma de trabajo que permite a una persona con discapacidad desempeñarse en igualdad de condiciones, sin imponer una carga desproporcionada."},{"term":"Barrera actitudinal","definition":"Prejuicio, suposición o conducta, incluida la sobreprotección, que limita la participación de una persona por su condición."},{"term":"Conciliación","definition":"Posibilidad de armonizar la vida laboral con la vida familiar y personal mediante medidas organizacionales y derechos laborales."},{"term":"Corresponsabilidad","definition":"Reparto equitativo de las tareas de cuidado entre mujeres y hombres, y entre familias, empresas y Estado."},{"term":"Responsabilidades familiares","definition":"Obligaciones de cuidado hacia hijos a cargo y otros miembros directos de la familia que necesitan atención, en el sentido del Convenio 156 de la OIT."}]'::jsonb,'[{"citation":"Ministerio del Trabajo del Ecuador. Acuerdo Ministerial MDT-2025-006, Reglamento para operativizar las obligaciones de la Ley Orgánica para la Igualdad Salarial entre Mujeres y Hombres.","status":"verificado","note":"Norma base de la capacitación obligatoria; el tema d) corresponde a este módulo."},{"citation":"Acuerdo Ministerial MTDH-2026-049, reforma al Acuerdo Ministerial MDT-2025-006 (suscrito el 30 de noviembre de 2026; Registro Oficial No. 429).","status":"verificado","note":"Reforma el artículo 3 y define los temas obligatorios a) a d)."},{"citation":"Organización Internacional del Trabajo. Convenio 156 sobre los trabajadores con responsabilidades familiares.","status":"verificado","note":"Principios de no discriminación y conciliación para personas con responsabilidades familiares."},{"citation":"Organización Internacional del Trabajo. Convenio 111 sobre la discriminación (empleo y ocupación).","status":"verificado","note":"Igualdad de oportunidades y de trato en el acceso al empleo, la formación y las condiciones de trabajo."},{"citation":"Organización Internacional del Trabajo. Convenio 100 sobre igualdad de remuneración.","status":"verificado","note":"Principio de igual remuneración por trabajo de igual valor, vinculado al acceso equitativo a promociones y capacitación."},{"citation":"Constitución de la República del Ecuador.","status":"verificado","note":"Principios de igualdad, no discriminación y derecho al trabajo, citados de forma general."},{"citation":"Código del Trabajo del Ecuador.","status":"verificado","note":"Marco general de licencias, permisos y condiciones de trabajo, citado sin artículos específicos."},{"citation":"Ley Orgánica de Discapacidades del Ecuador y su normativa de aplicación.","status":"pendiente_validacion","note":"Obligaciones de inclusión laboral de personas con discapacidad; su alcance y requisitos concretos requieren validación jurídica."},{"citation":"Organización Internacional del Trabajo. Recomendación 165 sobre los trabajadores con responsabilidades familiares.","status":"pendiente_validacion","note":"Complementa el Convenio 156 con orientaciones sobre medidas de conciliación; uso referencial."},{"citation":"Ley Orgánica para la Igualdad Salarial entre Mujeres y Hombres.","status":"pendiente_validacion","note":"Ley que el Acuerdo Ministerial MDT-2025-006 operativiza; no se citan artículos específicos."}]'::jsonb,'[ESCENA 1 – 0:00 a 0:40. Pantalla: imágenes de una planta industrial, un campamento petrolero y una oficina de operaciones. Texto: «Módulo 4. Igualdad de oportunidades, inclusión y conciliación laboral y familiar».]
NARRACIÓN: El talento está repartido en toda la sociedad. Las oportunidades, no siempre. En este módulo veremos cómo lograr que todas las personas puedan ingresar, crecer y permanecer en la organización.

[ESCENA 2 – 0:40 a 1:50. Pantalla: un perfil de puesto tachado («varón, 25 a 35 años, buena presencia») que se transforma en uno basado en competencias.]
NARRACIÓN: La igualdad empieza en el perfil del puesto. Requisitos como «varón» o «buena presencia» no describen el trabajo; describen prejuicios. Defina las tareas reales, use avisos inclusivos y aplique entrevistas estructuradas: las mismas preguntas y los mismos criterios para todas las personas. Y nunca pregunte por embarazo, hijos o estado civil.

[ESCENA 3 – 1:50 a 2:50. Pantalla: una escalera corporativa con un techo transparente; íconos de certificaciones técnicas.]
NARRACIÓN: Entrar no basta. Las trayectorias se frenan por la segregación, el techo de cristal y la penalización por cuidado. Publique las vacantes internas, use criterios claros para asignar capacitaciones y revise quién accede a ellas. Recuerde que estas decisiones afectan la remuneración y el principio de igual pago por trabajo de igual valor.

[ESCENA 4 – 2:50 a 4:00. Pantalla: técnico con audífono en planta; aparece una alarma luminosa. Texto: «Modelo social: eliminar barreras».]
NARRACIÓN: La discapacidad aparece cuando el entorno pone barreras. Una alarma luminosa, un lector de pantalla o una rampa son ajustes razonables que permiten trabajar en igualdad. La seguridad se garantiza evaluando el puesto y haciendo ajustes, no excluyendo por suposiciones. Y la información de salud es confidencial.

[ESCENA 5 – 4:00 a 5:20. Pantalla: calendario de rotaciones, un padre en videollamada desde el campamento, una sala de lactancia.]
NARRACIÓN: El Convenio 156 de la OIT protege a trabajadoras y trabajadores con responsabilidades familiares: esas responsabilidades no deben ser motivo de discriminación ni, por sí mismas, causa para terminar la relación de trabajo. En operaciones con turnos y campamentos, la previsibilidad es clave: calendarios anticipados, intercambio de turnos con reglas claras, protocolo de emergencias familiares, conectividad y espacios de lactancia.

[ESCENA 6 – 5:20 a 6:10. Pantalla: un supervisor varón tomando su permiso de paternidad; texto «Corresponsabilidad».]
NARRACIÓN: Conciliación no es solo un tema de mujeres. La corresponsabilidad significa que hombres y mujeres comparten el cuidado. Cuando los líderes usan y promueven estos permisos, toda la cultura cambia.

[CIERRE – 6:10 a 6:30. Pantalla: logotipo de HIGIASA ACADEMY.]
NARRACIÓN: Igualdad de oportunidades, inclusión y conciliación: condiciones para que todo el talento pueda dar lo mejor de sí.','borrador');

insert into public.lessons(module_id,position,title,kind,estimated_minutes,content_md,case_public,case_feedback) values
('d0000000-0000-4000-8000-000000000004',1,'4.1 Igualdad de oportunidades en el reclutamiento y la selección','lectura',13,'## La igualdad empieza antes del primer día de trabajo

Muchas desigualdades que luego se observan en una empresa, como áreas sin mujeres, jefaturas homogéneas o brechas salariales, se originan en la puerta de entrada. Si el proceso de reclutamiento filtra a ciertos grupos desde el inicio, ningún programa posterior podrá corregir del todo esa desventaja.

La **igualdad de oportunidades** significa que todas las personas que cumplen los requisitos reales de un puesto tengan las mismas posibilidades de acceder a él, ser evaluadas con los mismos criterios y ser elegidas por su mérito. El **Convenio 111 de la OIT** incluye expresamente el acceso al empleo dentro de los ámbitos donde debe garantizarse la igualdad de oportunidades y de trato, y la **Constitución de la República del Ecuador** reconoce el derecho al trabajo en condiciones de igualdad y sin discriminación.

## Paso 1: un perfil de puesto basado en tareas reales

El perfil es el filtro más poderoso del proceso. Un perfil mal diseñado puede excluir a muchas personas sin que nadie lo note.

**Preguntas para revisar cada requisito:**

- ¿Qué tareas esenciales realiza la persona en este puesto?
- ¿Qué conocimientos, certificaciones y habilidades son indispensables para esas tareas?
- ¿El requisito se refiere a la capacidad para hacer el trabajo o a una característica personal?
- ¿Existe una forma alternativa de cumplir la misma función, por ejemplo con ayudas mecánicas?

| Requisito problemático | Alternativa centrada en el puesto |
|---|---|
| "Varón, entre 25 y 35 años" | "Experiencia comprobable en mantenimiento de bombas centrífugas" |
| "Buena presencia" | "Atención cordial al cliente interno y externo" |
| "Fuerza física para trabajo pesado" | "Capacidad para manipular cargas con apoyo de equipos de izaje, según evaluación ocupacional del puesto" |
| "Disponibilidad total, sin compromisos familiares" | "Disponibilidad para trabajar en el esquema de rotación del proyecto" |
| "Residencia en Quito" | "Disponibilidad para trasladarse al lugar de trabajo" |

## Paso 2: avisos de empleo inclusivos

- Use lenguaje neutro o mencione ambos géneros cuando sea natural: "se busca persona técnica en electricidad industrial" o "técnico o técnica".
- Describa las condiciones reales del puesto, incluidas las rotaciones y el campamento, sin dramatizarlas ni presentarlas como "trabajo para hombres".
- Incluya una declaración de igualdad de oportunidades y la posibilidad de solicitar ajustes durante el proceso.
- Difunda la vacante en canales diversos: institutos técnicos, universidades, organizaciones de mujeres en ingeniería, bolsas de empleo para personas con discapacidad y comunidades de las zonas de influencia.

## Paso 3: entrevistas estructuradas

La entrevista libre es donde más operan los sesgos. Se recomienda que la entrevista sea **estructurada**: las mismas preguntas, en el mismo orden, para todas las personas candidatas, con criterios de calificación definidos antes de comenzar.

**Preguntas que deben evitarse**, porque no se relacionan con la capacidad para el puesto y pueden dar lugar a decisiones discriminatorias:

- ¿Está casada? ¿Piensa tener hijos? ¿Está embarazada?
- ¿Quién cuida a sus hijos cuando usted trabaja?
- ¿Cuál es su religión o su orientación política?
- ¿Tiene alguna enfermedad? (salvo la evaluación médica ocupacional pertinente, realizada por personal de salud y con reserva)

**Preguntas adecuadas**, centradas en competencias:

- "Describa una ocasión en la que detectó una falla en un equipo rotativo. ¿Qué hizo?"
- "Este puesto trabaja en rotación con estadía en campamento. ¿Tiene alguna pregunta sobre esas condiciones?"
- "¿Qué procedimiento sigue antes de ingresar a un espacio confinado?"

Note la diferencia: preguntar si la persona puede cumplir el esquema de trabajo es legítimo y se hace a todas las personas por igual; preguntar por su vida familiar asume que solo ciertas personas tendrán dificultades.

## Paso 4: paneles diversos y decisiones documentadas

- Integre paneles de selección con personas de distinto género y áreas.
- Califique por separado antes de deliberar, para evitar que la opinión de la persona de mayor jerarquía arrastre al resto.
- Documente las razones de la decisión con base en los criterios definidos.
- Si una persona candidata solicita retroalimentación, ofrézcala de forma objetiva.

## Los sesgos más frecuentes en la selección

- **Sesgo de afinidad:** preferir a quien se parece a uno mismo, estudió en la misma universidad o comparte aficiones.
- **Efecto halo:** dejar que una característica positiva, como la seguridad al hablar, opaque la evaluación de las competencias técnicas.
- **Estereotipos de género:** asumir que una mujer no querrá trabajar en campo o que un hombre no será adecuado para un cargo administrativo o de bienestar.
- **Sesgo de confirmación:** buscar en la entrevista datos que confirmen la primera impresión.

## Ejemplo ficticio: Planta Norte

En Planta Norte (empresa ficticia), las vacantes de operador de caldero siempre se cubrían con varones referidos por el propio personal. Al revisar el proceso, Talento Humano reemplazó el requisito de "fuerza física" por una evaluación ocupacional relacionada con las tareas reales, publicó la vacante en institutos técnicos y aplicó entrevistas estructuradas. En el siguiente proceso, por primera vez llegaron candidatas a la terna final y una de ellas obtuvo la mejor calificación técnica. La empresa adecuó vestidores y baños antes de su ingreso.

> La pregunta no es si una persona "encaja" con el equipo actual, sino si puede hacer el trabajo y aportar a lo que el equipo necesita.

## Idea clave para su puesto

Si participa en procesos de selección, cada requisito, pregunta y decisión debe poder explicarse por las tareas reales del puesto. Si no participa, puede contribuir refiriendo a personas diversas y rechazando comentarios como "ese puesto no es para ella".',null,null),
('d0000000-0000-4000-8000-000000000004',2,'4.2 Promoción, capacitación y desarrollo profesional sin sesgos','lectura',12,'## Entrar no basta: hay que poder crecer

Una empresa puede contratar con equidad y, aun así, reproducir desigualdades si las oportunidades de crecimiento se distribuyen de forma desigual. Las trayectorias profesionales se construyen con decisiones pequeñas y cotidianas: quién va al curso de certificación, quién reemplaza al supervisor en vacaciones, a quién se le asigna el proyecto visible, a quién se considera "con potencial".

Estas decisiones tienen consecuencias salariales. El **Convenio 100 de la OIT** establece el principio de **igual remuneración por trabajo de igual valor**, y la normativa ecuatoriana sobre igualdad salarial busca que las diferencias de remuneración respondan a criterios objetivos. Si una persona no accede a capacitaciones o ascensos por razones de género u otras condiciones, su remuneración futura también se verá afectada.

## Fenómenos que frenan las trayectorias

- **Segregación horizontal:** concentración de mujeres u hombres en ciertas áreas. Por ejemplo, mujeres en administración, laboratorio o bienestar, y hombres en operaciones y mantenimiento.
- **Segregación vertical:** a medida que se sube en la jerarquía, disminuye la presencia de ciertos grupos.
- **Techo de cristal:** barreras invisibles, no escritas, que impiden a personas calificadas llegar a cargos de dirección.
- **Suelo pegajoso:** dificultad para salir de los puestos de menor remuneración, a menudo vinculada a cargas de cuidado y falta de acceso a capacitación.
- **Penalización por cuidado:** percepción de que quien usa licencias, permisos o pide flexibilidad está "menos comprometido".

## Capacitación con acceso equitativo

La capacitación técnica, como certificaciones en soldadura, control de pozos, trabajo en altura, instrumentación o manejo de grúas, es una puerta hacia mejores puestos. Para que esa puerta esté abierta a todas las personas:

1. **Defina criterios públicos de selección** para cada programa: antigüedad, desempeño, plan de carrera, necesidades del área.
2. **Planifique con anticipación** y en horarios compatibles con las rotaciones; evite que la única opción sea en días de descanso.
3. **Considere modalidades virtuales o híbridas** cuando el contenido lo permita.
4. **Revise quién se capacita**, con datos desagregados por sexo, área y otras variables relevantes, para detectar patrones.
5. **No excluya a quien regresa de una licencia** por maternidad, paternidad, enfermedad u otra causa. Al contrario, planifique su reincorporación con una actualización técnica.

## Promociones basadas en evidencia

Las decisiones de ascenso son vulnerables a los sesgos, sobre todo cuando dependen de la opinión de una sola persona. Buenas prácticas:

| Práctica | Para qué sirve |
|---|---|
| Publicar internamente las vacantes | Que todas las personas interesadas puedan postular, no solo las que la jefatura tiene en mente |
| Criterios y ponderaciones definidos de antemano | Evitar ajustar el perfil a una persona ya elegida |
| Comités con integrantes diversos | Contrastar percepciones y reducir el sesgo individual |
| Evaluaciones de desempeño con evidencias | Basarse en resultados y conductas observables, no en impresiones |
| Revisión de resultados por sexo | Detectar si algún grupo se queda sistemáticamente atrás |

## Evaluación del desempeño: cuidado con el lenguaje

Los estudios sobre evaluación del desempeño muestran que las mismas conductas a veces se describen de forma distinta según quién las realiza: un hombre firme es visto como "líder", mientras una mujer con la misma conducta es vista como "conflictiva". Para evitarlo:

- Describa hechos concretos: "redujo en el trimestre los tiempos de parada de la línea 2" en lugar de "es muy dedicado".
- Evalúe los resultados del periodo efectivamente trabajado, sin castigar las ausencias por licencias legales.
- Evite comentarios sobre personalidad, apariencia o vida personal.

## Mentoría y patrocinio

La **mentoría** consiste en acompañar a una persona con orientación y consejo; el **patrocinio** va más allá: una persona con influencia recomienda activamente a otra para oportunidades concretas. En entornos industriales, donde muchas oportunidades se deciden por recomendación informal, los programas de mentoría y patrocinio para grupos subrepresentados ayudan a equilibrar el acceso a redes de contacto.

## Ejemplo ficticio: Metalmecánica del Pichincha

En Metalmecánica del Pichincha Cía. Ltda. (empresa ficticia), una revisión interna mostró que, en tres años, ninguna trabajadora había sido enviada a la certificación de soldadura avanzada, aunque varias tenían evaluaciones de desempeño altas. La razón era informal: los cupos los asignaba el jefe de taller entre "los que siempre se quedan hasta tarde". La empresa estableció criterios públicos, programó los cursos dentro de la jornada y abrió postulaciones. Al año siguiente, el grupo certificado fue mixto y dos trabajadoras accedieron a puestos de mayor categoría.

> Lo que no se mide no se puede corregir. Revisar quién accede a las oportunidades es tan importante como crearlas.

## Idea clave para su puesto

Si usted asigna tareas, cupos de capacitación o recomienda ascensos, pregúntese: ¿con qué criterio lo hago?, ¿lo podría explicar a todo el equipo?, ¿estoy considerando a todas las personas que cumplen el perfil o solo a las de siempre?',null,null),
('d0000000-0000-4000-8000-000000000004',3,'4.3 Inclusión laboral: personas con discapacidad y diversidad en la organización','lectura',13,'## De la igualdad formal a la inclusión real

La inclusión va más allá de contratar a personas de grupos históricamente excluidos. Una organización inclusiva es aquella en la que esas personas **pueden trabajar en condiciones de igualdad, participar, ser escuchadas y desarrollarse**. Incluir no es "hacer un favor": es reconocer derechos y aprovechar el talento de una plantilla diversa.

La **Constitución de la República del Ecuador** reconoce la igualdad material y la prohibición de discriminación por discapacidad, etnia, identidad cultural, orientación sexual, identidad de género, edad, condición migratoria y estado de salud, entre otras. La normativa ecuatoriana sobre discapacidades establece además obligaciones específicas de inclusión laboral para los empleadores; su alcance concreto y sus requisitos deben consultarse con el área jurídica de la empresa (referencia pendiente de validación jurídica).

## Inclusión de personas con discapacidad

### Del modelo médico al modelo social

Tradicionalmente se veía la discapacidad como un problema individual de salud que la persona debía "superar". El **modelo social** propone otra mirada: la discapacidad surge de la interacción entre una persona con una deficiencia y las **barreras** del entorno, físicas, de comunicación, tecnológicas o de actitud. Si se eliminan las barreras, la participación es posible.

### Ajustes razonables

Un **ajuste razonable** es una modificación o adaptación necesaria y adecuada del puesto, del entorno o de la forma de trabajo para que una persona con discapacidad pueda desempeñarse en igualdad de condiciones, sin imponer una carga desproporcionada.

Ejemplos en el sector industrial y petrolero:

| Situación | Ajuste posible |
|---|---|
| Trabajador con discapacidad auditiva en planta | Alarmas con señal luminosa y vibratoria, comunicación escrita en las charlas de seguridad, intérprete de lengua de señas en capacitaciones clave |
| Analista con discapacidad visual en oficina de operaciones | Software lector de pantalla, documentos en formatos accesibles |
| Técnico que usa silla de ruedas en área administrativa del campo | Rampas, baño accesible, escritorio a altura adecuada, ubicación en planta baja |
| Persona con discapacidad psicosocial | Instrucciones claras por escrito, pausas planificadas, un punto de contacto estable en la jefatura |

### Seguridad industrial inclusiva

Un error frecuente es descartar a una persona con discapacidad "por seguridad" sin evaluar el puesto concreto. La evaluación correcta analiza **las tareas reales y los riesgos del puesto**, y determina qué ajustes permiten que la persona trabaje de forma segura. La decisión debe ser individual y apoyarse en el criterio del servicio de salud ocupacional, no en suposiciones.

Además, los planes de emergencia deben considerar a todas las personas: rutas de evacuación accesibles, alarmas perceptibles por distintos sentidos y personas designadas para apoyar la evacuación de quien lo necesite.

### Confidencialidad de la información de salud

La información sobre la condición de salud o discapacidad de una persona es reservada. Solo debe conocerla el personal que la necesita para implementar ajustes o garantizar la seguridad, y la persona decide qué desea compartir con su equipo.

## Diversidad en sus distintas dimensiones

- **Diversidad étnica y cultural.** En muchas operaciones petroleras trabajan personas de pueblos y nacionalidades de las zonas de influencia. La inclusión implica respetar su idioma y cultura, ofrecer información comprensible y evitar estereotipos o bromas sobre su origen.
- **Diversidad etaria.** Equipos con personas jóvenes y con trayectoria larga se benefician de la transferencia de conocimiento. Descartar por edad, en cualquier sentido, desperdicia talento.
- **Orientación sexual e identidad de género.** Toda persona tiene derecho a trabajar sin ocultar quién es por miedo a burlas o exclusión. Respetar el nombre y los pronombres con los que una persona se identifica, y no hacer comentarios sobre su vida privada, son prácticas básicas.
- **Condición migratoria y nacionalidad.** Las personas trabajadoras extranjeras tienen los mismos derechos laborales y no deben ser asignadas sistemáticamente a las tareas menos deseables.
- **Personas que viven con VIH u otras condiciones de salud.** No pueden ser excluidas por su diagnóstico; la información es confidencial.

## Barreras actitudinales: las más difíciles de ver

Las barreras físicas se ven; las de actitud, no tanto. Son frases como "no creo que pueda", "mejor no lo mandemos al campo, por su bien" o "no entendería las instrucciones". La sobreprotección también excluye: decidir por la persona qué puede o no puede hacer le quita oportunidades.

## Medidas organizacionales para la inclusión

1. Revisar la accesibilidad de instalaciones, documentos y plataformas digitales.
2. Incluir en la inducción información sobre diversidad e inclusión.
3. Formar a las jefaturas en ajustes razonables y comunicación inclusiva.
4. Crear un procedimiento claro para solicitar ajustes, con respuesta oportuna y reserva.
5. Escuchar a las personas: grupos de afinidad, encuestas de clima con preguntas sobre inclusión.

## Ejemplo ficticio: Petroandes Servicios

En Petroandes Servicios S.A. (empresa ficticia), un técnico de mantenimiento perdió parcialmente la audición. La primera reacción de su jefe fue trasladarlo a bodega. Tras una evaluación del puesto con salud ocupacional, se instalaron alarmas luminosas en su área, se acordaron señales manuales con su cuadrilla y se le entregaron radios con vibración. Continuó en su puesto con su experiencia intacta.

> La pregunta correcta no es "¿puede esta persona hacer el trabajo como siempre se ha hecho?", sino "¿qué necesitamos cambiar para que pueda hacerlo?".

## Idea clave para su puesto

La inclusión se construye con decisiones concretas: un documento accesible, una alarma visible, una broma que no se repite, una oportunidad que no se niega por suposiciones.',null,null),
('d0000000-0000-4000-8000-000000000004',4,'4.4 Conciliación y corresponsabilidad: Convenio 156, turnos rotativos y campamentos','lectura',12,'## Trabajo y familia no son mundos separados

Las personas no dejan de ser madres, padres, hijas, hijos o cuidadores cuando ingresan a la planta o suben al campamento. Las responsabilidades de cuidado, de niños, personas adultas mayores, personas con discapacidad o familiares enfermos, influyen en la disponibilidad, la salud y la permanencia en el empleo. Cuando la organización ignora esta realidad, el costo recae sobre todo en quienes asumen la mayor parte del cuidado, que con frecuencia son mujeres, y esto se traduce en abandono de carreras técnicas, menor acceso a ascensos y brechas salariales.

## Qué propone el Convenio 156 de la OIT

El **Convenio 156 de la OIT sobre los trabajadores con responsabilidades familiares** busca crear igualdad efectiva de oportunidades y de trato entre trabajadoras y trabajadores. Sus ideas centrales son:

- Las personas con responsabilidades hacia hijos a su cargo y hacia otros miembros directos de su familia que necesiten cuidado deben poder ejercer su derecho a trabajar **sin ser discriminadas** y, en la medida de lo posible, **sin conflicto entre sus responsabilidades familiares y profesionales**.
- Las **responsabilidades familiares no deben constituir, por sí mismas, una causa justificada para terminar la relación de trabajo**.
- Se deben tener en cuenta las necesidades de estas personas en las condiciones de empleo y en los servicios de apoyo.
- El Convenio se aplica **por igual a hombres y mujeres**.

## Conciliación y corresponsabilidad: dos conceptos complementarios

- **Conciliación** es la posibilidad de armonizar la vida laboral, familiar y personal.
- **Corresponsabilidad** es el reparto equitativo de las tareas de cuidado entre mujeres y hombres, y también entre familias, empresas y Estado.

Una política que solo ofrece medidas de conciliación a las mujeres refuerza la idea de que el cuidado es "cosa de ellas". Por eso es importante que los hombres también usen los permisos y medidas disponibles, y que nadie sea penalizado por hacerlo.

## Licencias y permisos: lo que la empresa debe garantizar

La legislación ecuatoriana reconoce licencias y permisos vinculados a la maternidad, la paternidad, la lactancia y el cuidado. Sus duraciones y condiciones específicas deben consultarse en la normativa vigente con el área jurídica (referencia pendiente de validación jurídica). Desde la gestión organizacional, lo esencial es:

- informar a todas las personas sobre los permisos a los que tienen derecho;
- facilitar su uso sin trámites innecesarios;
- planificar el reemplazo para no sobrecargar al equipo;
- garantizar que el uso de un permiso no afecte evaluaciones, bonos, ascensos ni acceso a capacitación.

## El reto particular de los turnos rotativos y los campamentos

En el sector petrolero y en muchas operaciones industriales, el trabajo se organiza en esquemas de rotación con varios días seguidos en campo y un periodo de descanso, o en turnos rotativos de día y de noche. Estos esquemas tienen beneficios, como bloques largos de descanso, pero también generan tensiones:

- ausencia prolongada del hogar y dificultad para atender emergencias familiares;
- conectividad limitada en campamentos alejados;
- dificultad para continuar la lactancia durante la estadía en campo;
- cambios de rotación de último momento que desarman la organización familiar;
- fatiga acumulada que reduce la calidad del tiempo en casa.

## Medidas organizacionales aplicables

| Medida | Ejemplo de aplicación |
|---|---|
| Planificación anticipada de rotaciones | Publicar el calendario con varias semanas de anticipación y limitar los cambios de último momento |
| Intercambio de turnos entre pares | Procedimiento simple y aprobado para cambiar turnos cuando hay compromisos familiares |
| Protocolo de emergencias familiares | Reglas claras para salir del campamento ante una emergencia grave en la familia, con transporte coordinado |
| Conectividad en campamento | Acceso razonable a internet o telefonía en horarios de descanso para mantener contacto con la familia |
| Espacios para la lactancia | Ambientes privados, higiénicos y con refrigeración para la extracción y conservación de leche, en planta y en campamento |
| Flexibilidad en puestos que lo permiten | Horarios escalonados o trabajo remoto parcial en funciones administrativas |
| Reincorporación planificada | Plan de regreso tras licencias, con actualización técnica y sin pérdida de proyectos |
| Cultura de corresponsabilidad | Jefaturas varones que usan y promueven los permisos de paternidad y cuidado |

## Lo que no se debe hacer

- Preguntar en una entrevista si la persona tiene hijos para "evaluar su disponibilidad".
- Excluir a una madre o padre de proyectos en campo asumiendo que "no podrá".
- Negar sistemáticamente cambios de turno a quien tiene responsabilidades familiares.
- Considerar el uso de permisos como falta de compromiso en la evaluación de desempeño.
- Organizar reuniones importantes o capacitaciones obligatorias siempre fuera de la jornada.

## Ejemplo ficticio: Oleoducto Andino Servicios

En Oleoducto Andino Servicios S.A. (empresa ficticia), varios técnicos con hijos pequeños pedían cambios de rotación de forma informal, lo que generaba favoritismos y conflictos. La empresa creó un sistema de intercambio de turnos con reglas claras, publicó el calendario con anticipación y habilitó una sala de lactancia en el campamento. La rotación de personal calificado disminuyó y el número de solicitudes de última hora se redujo.

> La conciliación no es un beneficio para unas pocas personas: es una condición para que todo el talento pueda permanecer y crecer en la organización.

## Idea clave para su puesto

Si planifica turnos o dirige equipos, la previsibilidad es una de las medidas de conciliación más poderosas y menos costosas. Si usted tiene responsabilidades de cuidado, conocer y usar sus permisos, sea mujer u hombre, contribuye a una cultura de corresponsabilidad.',null,null),
('d0000000-0000-4000-8000-000000000004',5,'Caso 1: La mejor candidata para operar la grúa','caso',10,'Petroandes Servicios S.A. (empresa ficticia) abrió una vacante de operador u operadora de grúa para un proyecto de perforación en la Amazonía, con un esquema de rotación y estadía en campamento. Talento Humano aplicó entrevistas estructuradas y una prueba práctica en simulador y en campo. Mariela, operadora certificada con experiencia en una empresa de construcción, obtuvo la calificación más alta del proceso; el segundo lugar lo ocupó Fabián, con una calificación algo menor. En la reunión de decisión, el gerente del proyecto, Ricardo, manifiesta sus dudas: el campamento no tiene baños ni dormitorios separados para mujeres, «los muchachos son bruscos» y teme que ella «no se adapte» o que «haya problemas». Propone contratar a Fabián y «tener en cuenta a Mariela para una vacante en la base de Quito más adelante». La jefa de Talento Humano, Andrea, recuerda que la empresa se ha comprometido con la igualdad de oportunidades, pero también sabe que el proyecto empieza en tres semanas y que adecuar las instalaciones tiene un costo.','{"context":"Petroandes Servicios S.A. (empresa ficticia) abrió una vacante de operador u operadora de grúa para un proyecto de perforación en la Amazonía, con un esquema de rotación y estadía en campamento. Talento Humano aplicó entrevistas estructuradas y una prueba práctica en simulador y en campo. Mariela, operadora certificada con experiencia en una empresa de construcción, obtuvo la calificación más alta del proceso; el segundo lugar lo ocupó Fabián, con una calificación algo menor. En la reunión de decisión, el gerente del proyecto, Ricardo, manifiesta sus dudas: el campamento no tiene baños ni dormitorios separados para mujeres, «los muchachos son bruscos» y teme que ella «no se adapte» o que «haya problemas». Propone contratar a Fabián y «tener en cuenta a Mariela para una vacante en la base de Quito más adelante». La jefa de Talento Humano, Andrea, recuerda que la empresa se ha comprometido con la igualdad de oportunidades, pero también sabe que el proyecto empieza en tres semanas y que adecuar las instalaciones tiene un costo.","decision_prompt":"¿Qué decisión debería tomar la empresa?","options":["Contratar a Fabián para no retrasar el proyecto y ofrecer a Mariela una vacante administrativa en Quito, que es un entorno más cómodo para ella.","Contratar a Mariela por su calificación y, antes de su ingreso, adecuar baños, vestidores y dormitorios con privacidad y seguridad; además, reforzar con la cuadrilla las normas de convivencia y la política contra el acoso.","Contratar a Mariela, pero sin hacer cambios en el campamento, explicándole que deberá adaptarse a las condiciones existentes como cualquier otro trabajador."]}'::jsonb,'[{"consequence":"Mariela rechaza la oferta, porque no corresponde a su perfil. La empresa pierde a la candidata mejor calificada y refuerza la idea de que el campo «no es para mujeres». Queda expuesta a un reclamo por discriminación en el acceso al empleo.","feedback":"Descartar a la mejor candidata por su sexo y por la falta de instalaciones adecuadas es discriminación. La carencia de baños o dormitorios es un problema de la empresa que debe resolver, no una razón para excluir a una persona calificada.","is_best":false},{"consequence":"Mariela se incorpora al proyecto en la fecha prevista con instalaciones adecuadas, que también benefician a otras trabajadoras y visitantes. La cuadrilla recibe una charla sobre convivencia. La empresa cumple con la igualdad de oportunidades y amplía su base de talento para futuros proyectos.","feedback":"Es la mejor opción. La decisión se basa en el mérito demostrado con criterios objetivos. La empresa asume su responsabilidad de adecuar el entorno y prevenir riesgos de acoso, en lugar de trasladar a la candidata las consecuencias de esas carencias.","is_best":true},{"consequence":"Mariela ingresa, pero comparte baños y vestidores sin privacidad. Se producen situaciones incómodas y un episodio de acoso en el área de duchas. Al poco tiempo, solicita su salida del proyecto y la empresa enfrenta una denuncia.","feedback":"Contratar sin adecuar las condiciones no es igualdad real. Tratar igual a personas en situaciones distintas puede generar desigualdad y exponer a riesgos. La igualdad de oportunidades exige garantizar condiciones dignas y seguras para todas las personas.","is_best":false}]'::jsonb),
('d0000000-0000-4000-8000-000000000004',6,'Caso 2: Las alarmas que Wilson no escucha','caso',10,'Wilson trabaja desde hace doce años como técnico de mantenimiento en la planta de tratamiento de crudo de Refinadora del Litoral S.A. (empresa ficticia). Es uno de los técnicos más experimentados y forma a los nuevos ingresos. Tras una enfermedad, Wilson perdió buena parte de su capacidad auditiva y recibió la calificación de discapacidad correspondiente. Al reincorporarse, su jefe, el ingeniero Patricio, expresa su preocupación en la reunión de coordinación: en la planta las alarmas de emergencia son sonoras, el ruido ambiental es alto y teme que Wilson no se entere a tiempo de una evacuación. Un coordinador propone trasladarlo de forma definitiva a la bodega de repuestos, «donde no corre peligro». Otro sugiere que se acoja a una jubilación anticipada. Wilson, informado de estas opciones por un compañero, dice que quiere seguir en su puesto y que en sus doce años ha aprendido a leer la planta «con los ojos». Salud ocupacional aún no ha evaluado el puesto. La gerencia pide una decisión rápida porque se acerca una parada programada de mantenimiento.','{"context":"Wilson trabaja desde hace doce años como técnico de mantenimiento en la planta de tratamiento de crudo de Refinadora del Litoral S.A. (empresa ficticia). Es uno de los técnicos más experimentados y forma a los nuevos ingresos. Tras una enfermedad, Wilson perdió buena parte de su capacidad auditiva y recibió la calificación de discapacidad correspondiente. Al reincorporarse, su jefe, el ingeniero Patricio, expresa su preocupación en la reunión de coordinación: en la planta las alarmas de emergencia son sonoras, el ruido ambiental es alto y teme que Wilson no se entere a tiempo de una evacuación. Un coordinador propone trasladarlo de forma definitiva a la bodega de repuestos, «donde no corre peligro». Otro sugiere que se acoja a una jubilación anticipada. Wilson, informado de estas opciones por un compañero, dice que quiere seguir en su puesto y que en sus doce años ha aprendido a leer la planta «con los ojos». Salud ocupacional aún no ha evaluado el puesto. La gerencia pide una decisión rápida porque se acerca una parada programada de mantenimiento.","decision_prompt":"¿Cómo debería proceder la empresa?","options":["Trasladar a Wilson a la bodega de repuestos de forma definitiva, porque la seguridad está primero y allí no estará expuesto a riesgos de la planta.","Sugerirle a Wilson que se acoja a una jubilación anticipada, ya que tiene muchos años en la empresa y así se evitan riesgos y costos de adaptación.","Pedir a salud ocupacional una evaluación del puesto con participación de Wilson, implementar ajustes razonables como alarmas luminosas y dispositivos vibratorios, señales manuales acordadas con la cuadrilla y un apoyo designado para evacuación, y mantenerlo en su puesto con reserva sobre su información de salud."]}'::jsonb,'[{"consequence":"Wilson pierde su rol técnico y de formador, y lo vive como una degradación. La planta pierde a uno de sus técnicos más experimentados justo antes de la parada. El clima del equipo se resiente y otros trabajadores ocultan problemas de salud por temor a ser trasladados.","feedback":"Decidir por la persona, sin evaluar el puesto ni consultar, es una forma de exclusión basada en suposiciones. La seguridad es prioritaria, pero debe garantizarse con ajustes, no con la exclusión automática.","is_best":false},{"consequence":"Wilson se siente presionado y rechaza la sugerencia. La relación con su jefatura se deteriora. La empresa se expone a un reclamo por discriminación por discapacidad y pierde la transferencia de conocimiento que Wilson aportaba.","feedback":"Presionar a una persona para que deje su empleo por su discapacidad es discriminatorio. La salida no debe ser el primer recurso; la empresa debe explorar los ajustes razonables que permitan su permanencia.","is_best":false},{"consequence":"Con los ajustes instalados, Wilson participa en la parada de mantenimiento y sigue formando a los nuevos técnicos. Las alarmas luminosas mejoran además la seguridad de todo el personal en zonas de ruido alto. El equipo percibe que la empresa cuida a su gente.","feedback":"Es la mejor opción. Aplica el modelo social de la discapacidad: identifica las barreras del entorno y las elimina mediante ajustes razonables. La decisión es individual, se basa en una evaluación técnica, considera la voluntad de Wilson y resguarda la confidencialidad.","is_best":true}]'::jsonb),
('d0000000-0000-4000-8000-000000000004',7,'Caso 3: El cambio de rotación que nadie quiere aprobar','caso',10,'En Oleoducto Andino Servicios S.A. (empresa ficticia), el personal de operación de las estaciones trabaja en un esquema de rotación con estadía en campamento. Esteban, operador de estación desde hace seis años, es padre de dos niños pequeños; su pareja, también trabajadora, acaba de iniciar un tratamiento médico que durará algunos meses y no puede hacerse cargo sola del cuidado. Esteban solicita a su coordinadora, Gabriela, que le permita ajustar temporalmente su rotación o intercambiar turnos con un compañero, Luis, que ya ha manifestado que está dispuesto. Gabriela duda: teme que otros pidan lo mismo, la empresa no tiene un procedimiento escrito para intercambios y, en una ocasión anterior, el gerente comentó en una reunión que «quien tiene problemas en casa debería buscar otro trabajo». Además, un compañero de Esteban bromea diciendo que «eso le toca a la mujer» y que él debería «ponerse firme». Gabriela sabe que Esteban es un operador confiable y que perderlo sería costoso para la estación, donde cuesta mucho cubrir vacantes calificadas.','{"context":"En Oleoducto Andino Servicios S.A. (empresa ficticia), el personal de operación de las estaciones trabaja en un esquema de rotación con estadía en campamento. Esteban, operador de estación desde hace seis años, es padre de dos niños pequeños; su pareja, también trabajadora, acaba de iniciar un tratamiento médico que durará algunos meses y no puede hacerse cargo sola del cuidado. Esteban solicita a su coordinadora, Gabriela, que le permita ajustar temporalmente su rotación o intercambiar turnos con un compañero, Luis, que ya ha manifestado que está dispuesto. Gabriela duda: teme que otros pidan lo mismo, la empresa no tiene un procedimiento escrito para intercambios y, en una ocasión anterior, el gerente comentó en una reunión que «quien tiene problemas en casa debería buscar otro trabajo». Además, un compañero de Esteban bromea diciendo que «eso le toca a la mujer» y que él debería «ponerse firme». Gabriela sabe que Esteban es un operador confiable y que perderlo sería costoso para la estación, donde cuesta mucho cubrir vacantes calificadas.","decision_prompt":"¿Qué debería hacer Gabriela?","options":["Aprobar el intercambio con Luis, verificando que se cumplan los requisitos técnicos y de descanso del turno, documentar la decisión y proponer a la gerencia un procedimiento escrito de intercambio de turnos aplicable a todo el personal; además, corregir el comentario de que el cuidado «le toca a la mujer».","Negar la solicitud porque no existe un procedimiento escrito y aprobarla podría generar una ola de pedidos similares en la estación.","Aprobar el intercambio de manera informal, sin registrarlo, y pedirle a Esteban que no lo comente con nadie para evitar que otros compañeros pidan lo mismo."]}'::jsonb,'[{"consequence":"Esteban puede acompañar a su familia durante el tratamiento sin perder su empleo. La operación no se afecta porque Luis cubre el turno. La propuesta de procedimiento reduce los favoritismos y da reglas claras para futuras solicitudes. El equipo recibe un mensaje claro sobre corresponsabilidad.","feedback":"Es la mejor opción. Aplica el espíritu del Convenio 156: las responsabilidades familiares no deben ser causa de exclusión, y se buscan soluciones compatibles con la operación. También convierte una decisión individual en una política equitativa y promueve la corresponsabilidad de los hombres en el cuidado.","is_best":true},{"consequence":"Esteban se ve obligado a pedir días sin remuneración y, finalmente, presenta su renuncia. La estación pierde a un operador calificado y tarda meses en cubrir la vacante. Otros trabajadores con responsabilidades de cuidado dejan de pedir apoyo y aumenta el ausentismo.","feedback":"La ausencia de un procedimiento no justifica negar una solución viable que no afecta la operación. Negarla sistemáticamente penaliza a quien tiene responsabilidades familiares y contradice los principios de conciliación y no discriminación.","is_best":false},{"consequence":"El intercambio funciona al inicio, pero un cambio no registrado genera confusión en el control de asistencia y en la planificación del descanso. Otros compañeros se enteran y perciben favoritismo. La coordinadora queda expuesta por una decisión no documentada.","feedback":"La intención de ayudar es correcta, pero la informalidad genera inequidad y riesgos operativos. La conciliación debe gestionarse con reglas transparentes que se apliquen a todas las personas por igual.","is_best":false}]'::jsonb),
('d0000000-0000-4000-8000-000000000004',8,'Actividad de reflexión: una medida concreta para mi área','reflexion',15,'Analice su área de trabajo (planta, campamento, taller, bodega, oficina o directorio) e identifique una barrera concreta que limite la igualdad de oportunidades, la inclusión de personas con discapacidad o diversas, o la conciliación entre el trabajo y las responsabilidades familiares. Describa la barrera, a quiénes afecta y por qué existe. Luego proponga una medida organizacional específica y realista para reducirla, indicando quién debería impulsarla, qué recursos requiere y cómo se sabría si funcionó.

**Pautas:** Una buena respuesta: 1) identifica una barrera observable, por ejemplo un requisito de perfil, un horario de capacitación, una instalación inaccesible o una regla de rotación; 2) explica a qué grupo afecta y cómo; 3) relaciona la situación con algún concepto del módulo, como discriminación indirecta, ajuste razonable, corresponsabilidad o segregación; 4) propone una medida concreta, con responsable y recursos; 5) sugiere un indicador sencillo para verificar el resultado; 6) no identifica a personas reales. Extensión sugerida: 150 a 300 palabras. La actividad no se califica con nota; se registra la entrega.',null,null);

insert into public.questions(module_id,statement,options,correct_index,justification,topic,difficulty,legal_source) values
('d0000000-0000-4000-8000-000000000004','¿Cuál de los siguientes requisitos de un aviso de empleo para técnico de mantenimiento está centrado en el puesto y no en características personales?','["Varón entre 25 y 35 años, con buena presencia y residencia en la ciudad.","Persona soltera, sin compromisos familiares y con disponibilidad total.","Experiencia comprobable en mantenimiento de bombas centrífugas y equipos rotativos.","Persona joven, de contextura fuerte, preferiblemente egresada de colegio militar."]'::jsonb,2,'Solo la experiencia técnica se relaciona con las tareas del puesto. Sexo, edad, estado civil, apariencia o contextura son características personales que no describen la capacidad para el trabajo.','Perfil de puesto','baja','Convenio 111 de la OIT'),
('d0000000-0000-4000-8000-000000000004','¿Qué caracteriza a una entrevista estructurada?','["Se formulan las mismas preguntas, en el mismo orden, con criterios de calificación definidos de antemano.","Cada entrevistador formula las preguntas que considere más oportunas según la persona candidata.","Se conversa libremente para conocer la vida personal y familiar de la persona candidata.","La persona de mayor jerarquía del panel decide sola, después de una conversación informal."]'::jsonb,0,'La entrevista estructurada reduce los sesgos porque aplica las mismas preguntas y criterios a todas las personas candidatas.','Selección sin sesgos','baja',null),
('d0000000-0000-4000-8000-000000000004','En una entrevista para un puesto con rotación en campamento, ¿cuál es la pregunta adecuada?','["¿Tiene hijos pequeños que dependan de usted y que podrían dificultar su trabajo?","¿Su pareja está de acuerdo con que usted pase varios días fuera de casa?","¿Piensa formar una familia en los próximos años, ahora que está recién casada?","Este puesto trabaja en rotación con estadía en campamento: ¿tiene preguntas sobre esas condiciones?"]'::jsonb,3,'Informar las condiciones del puesto y preguntar por ellas a todas las personas es legítimo. Indagar sobre hijos, pareja o planes familiares no se relaciona con la capacidad y puede llevar a decisiones discriminatorias.','Entrevistas','media','Convenio 156 de la OIT'),
('d0000000-0000-4000-8000-000000000004','¿Qué describe el sesgo de afinidad en un proceso de selección?','["La tendencia a valorar a una persona solo por sus certificaciones técnicas.","La preferencia por candidatos que se parecen a quien evalúa por origen, formación o intereses.","La aplicación de pruebas prácticas idénticas a todas las personas candidatas.","La revisión de los datos de selección desagregados por sexo y por área."]'::jsonb,1,'El sesgo de afinidad consiste en favorecer a quienes se parecen a uno mismo, lo que tiende a reproducir equipos homogéneos.','Sesgos','baja',null),
('d0000000-0000-4000-8000-000000000004','En una empresa industrial, casi todas las mujeres trabajan en administración, laboratorio y bienestar, mientras que operaciones y mantenimiento son áreas casi exclusivamente masculinas. ¿Qué fenómeno describe esta situación?','["Techo de cristal, porque las mujeres no llegan a cargos de dirección.","Suelo pegajoso, porque las mujeres permanecen en puestos de menor remuneración.","Efecto halo, porque se valora a las personas por una sola característica.","Segregación horizontal, por la concentración de cada sexo en determinadas áreas."]'::jsonb,3,'La segregación horizontal es la concentración de mujeres u hombres en ciertas áreas u ocupaciones. El techo de cristal y el suelo pegajoso se refieren a la movilidad vertical.','Segregación ocupacional','media',null),
('d0000000-0000-4000-8000-000000000004','Una ingeniera regresa de su licencia de maternidad y su jefe la excluye del curso de certificación «porque estará muy ocupada con el bebé». ¿Cómo se califica esta decisión?','["Como una medida de protección adecuada que favorece a la trabajadora.","Como una decisión de gestión neutral que corresponde a la jefatura.","Como penalización por cuidado y posible discriminación en el acceso a la capacitación.","Como una práctica aceptable si la trabajadora no reclama formalmente."]'::jsonb,2,'Excluir de oportunidades de desarrollo por responsabilidades familiares, sin consultar a la persona, es penalización por cuidado y puede ser discriminatorio. La reincorporación debe planificarse con acceso a capacitación.','Capacitación y licencias','media','Convenio 156 de la OIT'),
('d0000000-0000-4000-8000-000000000004','¿Por qué el acceso desigual a capacitación y ascensos se relaciona con la igualdad salarial?','["Porque la capacitación técnica no influye en la categoría ni en la remuneración.","Porque limita la progresión hacia puestos mejor remunerados y puede generar brechas.","Porque la ley exige que todas las personas reciban el mismo salario sin importar su cargo.","Porque los ascensos dependen exclusivamente de la antigüedad en la empresa."]'::jsonb,1,'Si un grupo accede menos a capacitación y ascensos, su remuneración futura será menor. Esto se relaciona con el principio de igual remuneración por trabajo de igual valor del Convenio 100, que no implica salarios idénticos para cargos distintos.','Promoción e igualdad salarial','media','Convenio 100 de la OIT'),
('d0000000-0000-4000-8000-000000000004','¿Cuál es una buena práctica para que los ascensos se decidan con equidad?','["Publicar las vacantes internas y definir criterios y ponderaciones antes de evaluar.","Dejar que cada jefatura elija libremente a su sucesor según su confianza personal.","Ascender siempre a quien más horas extra ha trabajado durante el año.","Ajustar el perfil del puesto a la persona que la gerencia ya tiene en mente."]'::jsonb,0,'Publicar vacantes y fijar criterios previos permite que todas las personas interesadas postulen y reduce la influencia de sesgos individuales.','Promoción','baja',null),
('d0000000-0000-4000-8000-000000000004','En una evaluación de desempeño, un trabajador firme en las reuniones es descrito como «buen líder», mientras que una trabajadora con la misma conducta es descrita como «conflictiva». ¿Qué medida corrige mejor este problema?','["Eliminar las evaluaciones de desempeño para evitar cualquier tipo de sesgo.","Pedir a la trabajadora que modere su conducta para no generar conflictos.","Basar la evaluación en hechos y resultados observables, sin juicios sobre la personalidad.","Asignar la evaluación únicamente a jefaturas del mismo sexo que la persona evaluada."]'::jsonb,2,'Describir hechos y resultados concretos reduce la influencia de los estereotipos de género en el lenguaje de la evaluación. Las demás opciones no corrigen el sesgo o lo trasladan a la trabajadora.','Evaluación del desempeño','alta',null),
('d0000000-0000-4000-8000-000000000004','Según el modelo social de la discapacidad, ¿dónde se ubica principalmente el problema que limita la participación laboral?','["En la falta de esfuerzo de la persona para adaptarse al puesto de trabajo.","En el diagnóstico médico, que determina qué puede o no puede hacer la persona.","En la decisión de la persona de solicitar o no un certificado de discapacidad.","En las barreras físicas, de comunicación y de actitud del entorno."]'::jsonb,3,'El modelo social sostiene que la discapacidad resulta de la interacción entre la persona y las barreras del entorno; eliminarlas hace posible la participación.','Modelo social','media',null),
('d0000000-0000-4000-8000-000000000004','¿Qué es un ajuste razonable?','["Una adaptación necesaria del puesto o del entorno para que una persona con discapacidad trabaje en igualdad, sin carga desproporcionada.","Una reducción del salario proporcional a las tareas que la persona con discapacidad no puede realizar.","Un traslado automático de la persona con discapacidad a un puesto administrativo de menor riesgo.","Un beneficio voluntario que la empresa otorga solo cuando le sobra presupuesto."]'::jsonb,0,'El ajuste razonable es una modificación adecuada y necesaria que permite trabajar en igualdad de condiciones, sin imponer una carga desproporcionada.','Ajustes razonables','baja',null),
('d0000000-0000-4000-8000-000000000004','Un técnico de planta pierde parte de su audición. ¿Cuál es la actuación correcta de la empresa?','["Trasladarlo de inmediato a bodega, porque la seguridad está primero.","Evaluar el puesto con salud ocupacional y con él, e implementar ajustes como alarmas luminosas.","Sugerirle una jubilación anticipada para evitar riesgos y costos de adaptación.","Mantenerlo en su puesto sin cambios y pedirle que esté más atento a las alarmas."]'::jsonb,1,'La decisión debe basarse en una evaluación individual del puesto, con participación de la persona, y en ajustes razonables que garanticen su seguridad, sin excluirla por suposiciones ni dejarla expuesta a riesgos.','Seguridad industrial inclusiva','media',null),
('d0000000-0000-4000-8000-000000000004','Una jefatura decide no enviar al campo a un ingeniero con discapacidad física «por su propio bien», sin preguntarle ni evaluar el puesto. ¿Qué tipo de barrera representa esta decisión?','["Barrera arquitectónica, porque el campamento no cuenta con rampas.","Barrera actitudinal, por sobreprotección basada en suposiciones.","Barrera tecnológica, porque faltan programas accesibles en el campo.","Barrera de comunicación, porque no existe intérprete en el proyecto."]'::jsonb,1,'La sobreprotección que decide por la persona sin evaluar ni consultar es una barrera actitudinal: limita oportunidades a partir de suposiciones sobre lo que la persona puede hacer.','Barreras actitudinales','alta',null),
('d0000000-0000-4000-8000-000000000004','¿Quién debe conocer la información sobre la condición de salud o discapacidad de una persona trabajadora?','["Todo el equipo de trabajo, para que sepa cómo tratarla en el día a día.","Todas las jefaturas de la empresa, para planificar futuros traslados.","Los compañeros de cuadrilla, aunque la persona no haya dado su autorización.","Solo el personal que la necesita para implementar ajustes o garantizar la seguridad."]'::jsonb,3,'La información de salud es reservada. Solo debe conocerla quien la necesita para fines concretos, y la persona decide qué compartir con su equipo.','Confidencialidad de datos de salud','media',null),
('d0000000-0000-4000-8000-000000000004','Según el Convenio 156 de la OIT, ¿qué afirmación sobre las responsabilidades familiares es correcta?','["No constituyen, por sí mismas, una causa justificada para terminar la relación de trabajo.","Solo protegen a las trabajadoras que tienen hijos menores a su cargo.","Permiten al empleador reducir la remuneración de quien las tiene.","Justifican excluir a la persona de trabajos en campo sin consultarla."]'::jsonb,0,'El Convenio 156 establece que las responsabilidades familiares no deben constituir, por sí mismas, causa justificada para terminar la relación de trabajo, y se aplica por igual a hombres y mujeres.','Convenio 156','baja','Convenio 156 de la OIT'),
('d0000000-0000-4000-8000-000000000004','¿Cuál es la diferencia entre conciliación y corresponsabilidad?','["Son sinónimos y se refieren a los permisos de maternidad que otorga la empresa.","La conciliación es obligatoria y la corresponsabilidad está prohibida en el sector privado.","La conciliación armoniza trabajo y vida familiar; la corresponsabilidad reparte el cuidado entre mujeres y hombres, familias, empresas y Estado.","La conciliación aplica solo a hombres y la corresponsabilidad solo a mujeres trabajadoras."]'::jsonb,2,'La conciliación busca armonizar las esferas laboral y familiar; la corresponsabilidad asegura que el cuidado se reparta de forma equitativa, evitando que las medidas recaigan solo en las mujeres.','Conciliación y corresponsabilidad','alta','Convenio 156 de la OIT'),
('d0000000-0000-4000-8000-000000000004','En una operación petrolera con rotaciones, ¿cuál de las siguientes medidas favorece más la conciliación con un costo organizacional bajo?','["Cambiar las rotaciones según las necesidades de cada semana, sin aviso previo.","Prohibir el uso de teléfonos y de internet en el campamento en horas de descanso.","Concentrar las capacitaciones obligatorias en los días de descanso del personal.","Publicar el calendario de rotaciones con varias semanas de anticipación."]'::jsonb,3,'La previsibilidad permite a las familias organizarse y tiene un costo bajo. Las demás medidas dificultan la conciliación.','Turnos rotativos','media',null),
('d0000000-0000-4000-8000-000000000004','Un operador solicita intercambiar turnos con un compañero dispuesto para cuidar a su familia durante un tratamiento médico. No existe procedimiento escrito. ¿Cuál es la respuesta más adecuada de la coordinación?','["Negarlo para evitar que otros trabajadores presenten pedidos similares.","Aprobarlo verificando los requisitos técnicos y de descanso, documentarlo y proponer un procedimiento general.","Aprobarlo de manera informal y pedir que no se comente con el resto del equipo.","Recomendarle que su pareja asuma el cuidado, porque esa tarea le corresponde a ella."]'::jsonb,1,'La solución documentada y viable respeta el Convenio 156 y la corresponsabilidad, y proponer un procedimiento general evita favoritismos. Negar sin razón operativa, actuar de forma informal o asignar el cuidado a la mujer son prácticas inadecuadas.','Intercambio de turnos','alta','Convenio 156 de la OIT'),
('d0000000-0000-4000-8000-000000000004','¿Qué indica el Acuerdo Ministerial MDT-2025-006, reformado, sobre la modalidad de la capacitación obligatoria?','["Que debe ser exclusivamente presencial y sincrónica en las instalaciones del empleador.","Que solo puede impartirse en línea mediante plataformas certificadas por el Estado.","Que puede ser presencial, virtual o híbrida, y sincrónica o asincrónica.","Que solo es válida si se realiza en una única jornada de 40 horas consecutivas."]'::jsonb,2,'La norma permite modalidades presencial, virtual o híbrida, sincrónica o asincrónica, con una carga horaria entre 10 y 40 horas anuales según la planificación del empleador.','Modalidad de la capacitación','media','Acuerdo Ministerial MDT-2025-006, reformado por el Acuerdo Ministerial MTDH-2026-049'),
('d0000000-0000-4000-8000-000000000004','Una empresa ofrece medidas de flexibilidad horaria y permisos de cuidado solo a sus trabajadoras, bajo el argumento de que «son ellas quienes cuidan». ¿Cuál es el análisis más acertado?','["Reproduce el estereotipo de que el cuidado es tarea femenina y contradice la corresponsabilidad.","Es una buena práctica, porque protege a quienes asumen la mayor parte del cuidado.","Es indiferente, porque los hombres no suelen solicitar este tipo de medidas.","Es correcta, porque el Convenio 156 se aplica únicamente a las mujeres."]'::jsonb,0,'El Convenio 156 se aplica por igual a hombres y mujeres. Limitar las medidas a las mujeres refuerza la división sexual del cuidado y puede perjudicar su trayectoria profesional.','Corresponsabilidad','alta','Convenio 156 de la OIT');

insert into public.modules(id,course_id,position,code,title,topic_code,description,objectives,minutes_plan,instructional_rationale,summary_md,glossary,references_list,video_script,legal_status)
values ('d0000000-0000-4000-8000-000000000005','c0000000-0000-4000-8000-000000000001',5,'M5','Igualdad salarial y trabajo de igual valor','complementario','Este módulo complementario profundiza en el principio de igual remuneración por trabajo de igual valor y en las herramientas prácticas para aplicarlo en empresas industriales y petroleras: valoración de puestos con factores neutrales, análisis de los componentes de la remuneración, lectura de tablas salariales y transparencia. También aclara el papel del directorio y del representante legal en la construcción de una cultura de cumplimiento.','["Al finalizar, la persona participante podrá explicar el principio de igual remuneración por trabajo de igual valor y diferenciarlo de la idea de ''igual salario por el mismo puesto''.","Al finalizar, la persona participante podrá distinguir entre brecha salarial bruta y brecha salarial ajustada, e interpretar ejemplos ficticios de cálculo sin confundir correlación con discriminación.","Al finalizar, la persona participante podrá aplicar los cuatro factores neutrales de valoración de puestos (competencias, esfuerzo, responsabilidad y condiciones de trabajo) para comparar dos puestos de contenido distinto.","Al finalizar, la persona participante podrá identificar sesgos en la asignación de componentes variables de la remuneración, como bonos, horas extra, beneficios de campo y viáticos.","Al finalizar, la persona participante podrá analizar una tabla salarial de la empresa para detectar diferencias que requieren justificación objetiva.","Al finalizar, la persona participante podrá describir las responsabilidades del directorio, del representante legal y de las jefaturas en una cultura de cumplimiento en igualdad salarial."]'::jsonb,'{"lectura":55,"casos":30,"actividades":15,"evaluacion":20}'::jsonb,'Las cinco lecciones suman aproximadamente 4.300 palabras de texto técnico; a una velocidad de lectura comprensiva de 150 a 180 palabras por minuto, con pausas para interpretar las tablas de ejemplo, se requieren unos 55 minutos (11 minutos por lección). Los tres casos prácticos demandan 10 minutos cada uno: leer el contexto, contrastar las opciones con los factores de valoración y revisar las consecuencias y la retroalimentación de la opción elegida, lo que suma 30 minutos. La actividad de reflexión, de 15 minutos, pide a la persona aplicar los factores neutrales a su propio puesto o a un puesto que supervise, lo que exige escritura breve y análisis personal. La evaluación final de 20 preguntas se calcula en unos 60 segundos por pregunta, 20 minutos en total, incluyendo la lectura de enunciados con datos ficticios. La distribución prioriza la lectura porque el tema introduce conceptos técnicos de remuneraciones, pero reserva la mitad del tiempo para aplicación y verificación.','## Resumen del módulo 5

**Igual remuneración por trabajo de igual valor.** El Convenio 100 de la OIT amplía la igualdad salarial más allá del ''mismo puesto'': dos trabajos distintos que tienen igual valor deben recibir igual remuneración, salvo que una diferencia se justifique con criterios objetivos y no relacionados con el sexo. En Ecuador, este principio se enmarca en la Constitución, el Código del Trabajo y la Ley Orgánica para la Igualdad Salarial entre Mujeres y Hombres, cuyo reglamento (Acuerdo Ministerial MDT-2025-006, reformado por el Acuerdo MTDH-2026-049) permite incluir temas de trabajo de igual valor en la capacitación anual obligatoria.

**La remuneración es más que el básico.** Incluye bonos, horas extra, bonificaciones de campo o de rotación, beneficios en especie y asignaciones por encargo. Las brechas suelen esconderse en los componentes más discrecionales.

**Brecha bruta y brecha ajustada.** La brecha bruta compara promedios generales y revela, entre otras cosas, segregación ocupacional; la ajustada compara personas en situación similar y señala diferencias más difíciles de justificar. Ambas son indicadores que deben investigarse, no veredictos. Calcular con promedio y mediana, y por remuneración total, ofrece una imagen más completa.

**Valoración de puestos con factores neutrales.** Competencias, esfuerzo, responsabilidad y condiciones de trabajo permiten comparar puestos distintos con la misma regla. Los sesgos más comunes son sobrevalorar la fuerza física, invisibilizar habilidades de coordinación y cuidado, y confundir el puesto con la persona o con su título.

**Asignación de componentes variables.** Metas escritas, listas de disponibilidad para horas extra, bonificaciones definidas por la condición de trabajo, viáticos por destino y encargos formalizados reducen la discrecionalidad. Las licencias protegidas no deben penalizar bonos.

**Transparencia y lectura de la tabla salarial.** Transparencia es conocer cómo se fija la remuneración, no exponer sueldos individuales. Al leer una tabla, verifique que puestos de igual valor estén en el mismo nivel, la composición por sexo de cada nivel, la ubicación dentro de la banda y las excepciones.

**Cultura de cumplimiento.** El directorio y el representante legal, destinatarios obligatorios de la capacitación, aprueban políticas, piden informes, asignan recursos y garantizan la capacitación anual, cuya falta se califica como infracción grave. La igualdad salarial se construye en decisiones cotidianas y documentadas.','[{"term":"Trabajo de igual valor","definition":"Trabajo que, aunque tenga tareas o denominación distintas, exige un nivel equivalente de competencias, esfuerzo y responsabilidad y se realiza en condiciones de trabajo comparables, según una valoración objetiva."},{"term":"Remuneración total","definition":"Conjunto de pagos y beneficios que una persona recibe por causa del empleo: sueldo básico, bonos, horas extra, bonificaciones, beneficios en especie y otras asignaciones."},{"term":"Brecha salarial bruta","definition":"Diferencia porcentual entre la remuneración promedio (o mediana) de hombres y mujeres de una organización, sin ajustar por puesto, antigüedad ni jornada."},{"term":"Brecha salarial ajustada","definition":"Diferencia de remuneración entre mujeres y hombres que persiste al comparar personas con características similares (mismo nivel de valoración, antigüedad, jornada)."},{"term":"Segregación ocupacional","definition":"Concentración de mujeres y hombres en ocupaciones distintas (segregación horizontal) o en niveles jerárquicos distintos (segregación vertical)."},{"term":"Valoración de puestos","definition":"Proceso sistemático que analiza el contenido de los puestos, no a sus ocupantes, para determinar su valor relativo y agruparlos en niveles."},{"term":"Factores neutrales de valoración","definition":"Criterios aplicados por igual a todos los puestos (competencias, esfuerzo, responsabilidad y condiciones de trabajo) definidos de forma que no favorezcan características asociadas a un solo sexo."},{"term":"Discriminación indirecta","definition":"Situación en que una regla o práctica aparentemente neutral produce un resultado desfavorable para un grupo sin estar justificada por una necesidad real y proporcionada."},{"term":"Banda salarial","definition":"Rango de remuneración, con un mínimo, un punto medio y un máximo, asignado a un nivel de la estructura salarial de la empresa."},{"term":"Transparencia salarial","definition":"Práctica de dar a conocer la estructura salarial, los criterios de ubicación y progresión y las reglas de los componentes variables, respetando la confidencialidad de los datos individuales."},{"term":"Encargo de funciones","definition":"Asignación temporal y formal a una persona de las funciones de otro puesto, generalmente superior, que puede conllevar una asignación adicional según la política de la empresa."},{"term":"Cultura de cumplimiento","definition":"Conjunto de valores, políticas y prácticas mediante el cual una organización toma decisiones con criterios conocidos, las documenta, las revisa y corrige lo que no se sostiene."}]'::jsonb,'[{"citation":"Organización Internacional del Trabajo. Convenio 100 sobre igualdad de remuneración.","status":"verificado","note":"Fundamento del principio de igual remuneración por trabajo de igual valor y de la definición amplia de remuneración."},{"citation":"Organización Internacional del Trabajo. Convenio 111 sobre la discriminación (empleo y ocupación).","status":"verificado","note":"Marco de no discriminación en el empleo y la ocupación, aplicable a la asignación de oportunidades y componentes de la remuneración."},{"citation":"Organización Internacional del Trabajo. Convenio 156 sobre los trabajadores con responsabilidades familiares.","status":"verificado","note":"Relevante para analizar prácticas de horas extra, disponibilidad y rotación que afectan a personas con responsabilidades de cuidado."},{"citation":"Organización Internacional del Trabajo. Convenio 190 sobre la violencia y el acoso.","status":"verificado","note":"Marco complementario para entornos de trabajo libres de violencia y represalias, incluido frente a consultas sobre remuneración."},{"citation":"Constitución de la República del Ecuador.","status":"verificado","note":"Citada de forma general: principio de igualdad y no discriminación."},{"citation":"Código del Trabajo del Ecuador.","status":"verificado","note":"Citado de forma general: regulación de la relación laboral, la remuneración y las horas suplementarias y extraordinarias."},{"citation":"Acuerdo Ministerial MDT-2025-006, Reglamento para operativizar las obligaciones de la Ley Orgánica para la Igualdad Salarial entre Mujeres y Hombres.","status":"verificado","note":"Norma base de la capacitación anual, continua y obligatoria; permite incluir otros temas sobre trabajo de igual valor."},{"citation":"Acuerdo Ministerial MTDH-2026-049, reforma al Acuerdo Ministerial MDT-2025-006 (Registro Oficial No. 429).","status":"verificado","note":"Reforma el art. 3 (temas obligatorios a) a d)), vigente desde su suscripción el 30 de noviembre de 2026; deroga el Acuerdo MDT-2025-185."},{"citation":"Ley Orgánica para la Igualdad Salarial entre Mujeres y Hombres.","status":"pendiente_validacion","note":"Citada de forma general; las obligaciones específicas aplicables a cada empresa deben validarse con el área jurídica."},{"citation":"Organización Internacional del Trabajo. Guías sobre igualdad salarial y evaluación de puestos de trabajo sin discriminación por razón de género.","status":"pendiente_validacion","note":"Referencia metodológica para los factores neutrales de valoración; validar título, edición y año antes de su publicación."}]'::jsonb,'GUION DE VIDEO — Módulo 5: Igualdad salarial y trabajo de igual valor (duración estimada: 6 minutos)

[ESCENA 1 — 0:00-0:40]
PANTALLA: Logo de HIGIASA ACADEMY. Título del módulo sobre fondo de una planta industrial y un campo petrolero (imágenes genéricas).
NARRACIÓN: "Bienvenida, bienvenido al módulo 5. Hoy hablaremos de una pregunta sencilla y a la vez exigente: ¿cómo sabemos si dos trabajos distintos valen lo mismo? Y si valen lo mismo, ¿por qué a veces se pagan diferente?"

[ESCENA 2 — 0:40-1:40]
PANTALLA: Texto animado: "Mismo trabajo" se transforma en "Trabajo de igual valor". Iconos del Convenio 100 de la OIT y del marco ecuatoriano (Constitución, Código del Trabajo, Ley Orgánica para la Igualdad Salarial, Acuerdo MDT-2025-006 reformado por el MTDH-2026-049).
NARRACIÓN: "El Convenio 100 de la OIT establece la igual remuneración por trabajo de igual valor. No basta con pagar igual a dos personas con el mismo cargo: también deben compararse puestos diferentes que exigen competencias, esfuerzo y responsabilidad equivalentes. En Ecuador, este principio se enmarca en la Constitución, el Código del Trabajo y la Ley Orgánica para la Igualdad Salarial entre Mujeres y Hombres, cuyo reglamento permite incluir estos temas en la capacitación anual obligatoria."

[ESCENA 3 — 1:40-2:40]
PANTALLA: Gráfico de barras con datos rotulados ''EJEMPLO FICTICIO''. Primero, promedio general de hombres y mujeres; luego, desagregado por niveles.
NARRACIÓN: "La brecha salarial bruta compara promedios generales. La brecha ajustada compara personas en situaciones similares. En este ejemplo ficticio, la mayor parte de la brecha se explica porque pocas mujeres llegan a los niveles altos, pero en un nivel intermedio persiste una diferencia entre puestos de igual valor. Ese es el punto que hay que investigar. Recuerde: la brecha es un indicador, no un veredicto."

[ESCENA 4 — 2:40-3:50]
PANTALLA: Dos tarjetas: ''Operador/a de montacargas'' y ''Asistente de control de calidad''. Aparecen los cuatro factores con puntuaciones ficticias que suman 14 en ambos casos.
NARRACIÓN: "Para comparar, usamos cuatro factores neutrales: competencias, esfuerzo, responsabilidad y condiciones de trabajo. Cuidado con los sesgos: el esfuerzo no es solo físico; también es mental y emocional. Y la responsabilidad no es solo supervisar personas: también es liberar un lote que llegará a miles de consumidores. En este ejemplo, ambos puestos obtienen el mismo puntaje."

[ESCENA 5 — 3:50-4:50]
PANTALLA: Tabla de remuneración total de dos personas con el mismo puesto en un campo petrolero (datos ficticios). Se resaltan horas extra y bono por metas.
NARRACIÓN: "La remuneración es más que el sueldo básico. En este ejemplo ficticio, el básico y la bonificación de campo son iguales, pero las horas extra y el bono no. ¿Se ofrecieron por igual? ¿Una licencia redujo indebidamente un bono? Las brechas suelen esconderse en los componentes variables. Listas de disponibilidad, metas escritas y bonificaciones definidas por la condición de trabajo ayudan a evitarlas."

[ESCENA 6 — 4:50-5:30]
PANTALLA: Tabla de bandas salariales ficticia; se resaltan la columna de composición por sexo y la ubicación dentro de la banda.
NARRACIÓN: "Al leer la tabla salarial, verifique que los puestos de igual valor estén en el mismo nivel, observe cuántas mujeres y hombres hay en cada nivel y dónde se ubican dentro de la banda. La transparencia salarial consiste en conocer los criterios, no en exponer los sueldos de cada persona."

[ESCENA 7 — 5:30-6:10]
PANTALLA: Iconos de directorio, representante legal y equipo de trabajo. Texto: ''Capacitación anual obligatoria — su falta es infracción grave''.
NARRACIÓN: "El directorio y el representante legal también son destinatarios de esta capacitación, porque allí se aprueban las políticas y los recursos. Su tarea es pedir informes, decidir con base en datos y asegurar el cumplimiento, incluida la capacitación anual, cuya falta se califica como infracción grave. La igualdad salarial se construye en decisiones cotidianas. Continúe ahora con las lecciones, los casos prácticos y la evaluación."
PANTALLA FINAL: Logo de HIGIASA ACADEMY.','borrador');

insert into public.lessons(module_id,position,title,kind,estimated_minutes,content_md,case_public,case_feedback) values
('d0000000-0000-4000-8000-000000000005',1,'5.1 Igual remuneración por trabajo de igual valor: el principio y su alcance','lectura',11,'## Del ''mismo trabajo'' al ''trabajo de igual valor''

Durante mucho tiempo, la igualdad salarial se entendió de forma estrecha: si dos personas ocupan exactamente el mismo cargo y hacen exactamente las mismas tareas, deben ganar lo mismo. Esa regla es necesaria, pero insuficiente. En la práctica, mujeres y hombres suelen concentrarse en ocupaciones distintas dentro de una misma empresa, y la diferencia salarial más persistente no aparece entre dos soldadores, sino entre un puesto mayoritariamente masculino y otro mayoritariamente femenino que exigen un nivel de competencias, esfuerzo y responsabilidad comparable.

El **Convenio 100 de la Organización Internacional del Trabajo (OIT)**, sobre igualdad de remuneración, amplió el enfoque: la remuneración debe ser igual cuando el **trabajo es de igual valor**, aunque el contenido de las tareas sea diferente. Este principio obliga a mirar el *valor* del trabajo y no solo su *nombre*.

> Idea clave: dos puestos distintos pueden tener el mismo valor. Si lo tienen, la diferencia de pago debe poder explicarse con criterios objetivos y no relacionados con el sexo de quienes los ocupan.

## El marco ecuatoriano en términos generales

En Ecuador, el principio de igualdad y no discriminación está reconocido en la **Constitución de la República del Ecuador**, y el **Código del Trabajo** regula la relación laboral y la remuneración. La **Ley Orgánica para la Igualdad Salarial entre Mujeres y Hombres** desarrolla específicamente el mandato de igualdad remunerativa, y el **Acuerdo Ministerial MDT-2025-006**, reformado por el **Acuerdo Ministerial MTDH-2026-049**, reglamenta varias de sus obligaciones, entre ellas la capacitación anual, continua y obligatoria que usted está cursando.

Ese reglamento establece que, además de los cuatro temas obligatorios (derechos y obligaciones laborales; igualdad de género; erradicación de la violencia y no discriminación laboral; e igualdad de oportunidades, inclusión y conciliación), el empleador puede incluir **otros temas sobre trabajo de igual valor según sus necesidades**. Este módulo responde a esa posibilidad: no reemplaza a los temas obligatorios, sino que los complementa con herramientas de remuneraciones.

Las obligaciones específicas de la Ley Orgánica para la Igualdad Salarial que se apliquen a su empresa deben ser revisadas con el área legal; en este módulo la citamos de forma general.

## Qué significa ''remuneración'' para este principio

Un error frecuente es comparar únicamente el sueldo básico. El enfoque del Convenio 100 considera la remuneración en sentido amplio: el salario o sueldo ordinario y **cualquier otro emolumento** pagado directa o indirectamente, en dinero o en especie, por causa del empleo. En una empresa industrial o petrolera esto incluye, por ejemplo:

- sueldo básico de la tabla salarial;
- bonos por desempeño, producción o metas;
- pago de horas suplementarias y extraordinarias;
- bonificaciones por trabajo en campo, en turnos rotativos o en condiciones especiales;
- beneficios en especie (alimentación, transporte, vivienda en campamento, seguros privados);
- asignaciones por función o por responsabilidad adicional.

Si una empresa iguala el sueldo básico pero los bonos discrecionales se asignan mayoritariamente a hombres, la desigualdad sigue existiendo; solo se trasladó a otro componente.

## Diferencias legítimas y diferencias que requieren revisión

El principio no exige que todas las personas ganen lo mismo. Admite diferencias basadas en **criterios objetivos, conocidos y aplicados por igual**, por ejemplo:

| Criterio | Ejemplo de uso legítimo | Señal de alerta |
|---|---|---|
| Desempeño medido | Bono según metas definidas antes del período | Metas que solo se fijan para ciertos equipos |
| Antigüedad | Escala por años de servicio aplicada a todo el personal | Interrupciones por maternidad que ''reinician'' el conteo |
| Condiciones de trabajo | Bonificación por turno nocturno o rotación en campo | Bonificación que se niega a mujeres que sí rotan |
| Competencias certificadas | Plus por certificación técnica exigida en el puesto | Certificación exigida que el puesto no necesita |

La pregunta de control es siempre la misma: **¿este criterio se relaciona con el trabajo y se aplica igual a todas las personas, o termina favoreciendo sistemáticamente a un grupo?**

## Discriminación directa e indirecta en la remuneración

La **discriminación directa** ocurre cuando se paga menos explícitamente por razón del sexo: por ejemplo, una regla que fija un sueldo inferior a las ''auxiliares'' que a los ''auxiliares''. Hoy es poco común en documentos formales, pero puede aparecer en prácticas informales.

La **discriminación indirecta** es más difícil de ver. Se produce cuando una regla aparentemente neutral produce un resultado desfavorable para un grupo y no está justificada por una necesidad real del puesto. Ejemplo ficticio: una empresa paga un bono de ''disponibilidad total'' a quienes aceptan quedarse sin aviso previo después de su jornada. Formalmente está abierto a todos, pero las personas con responsabilidades de cuidado, mayoritariamente mujeres, rara vez pueden aceptarlo. Si el bono no responde a una necesidad operativa real, o si existen formas alternativas de cubrir esa necesidad, la regla merece revisión. Aquí se conecta con el **Convenio 156 de la OIT**, sobre trabajadores con responsabilidades familiares.

## Por qué importa en industria y sector petrolero

En plantas industriales y operaciones de campo, la segregación ocupacional suele ser marcada: los puestos operativos y de mantenimiento son mayoritariamente masculinos, y los administrativos, de bodega, de servicios de campamento o de apoyo, con más presencia femenina. Además, buena parte de la remuneración total proviene de componentes variables (horas extra, bonos de campo, rotación). Ambas características hacen que este sector sea especialmente propenso a brechas que no se notan en la tabla de sueldos básicos.

## Aplicación inmediata

Antes de pasar a la siguiente lección, piense en dos puestos de su área con distinta composición por sexo. Pregúntese: ¿alguien ha comparado formalmente su valor? ¿Las diferencias de pago se explican por factores del trabajo o por costumbre? Esta reflexión será la base de las herramientas que veremos a continuación.',null,null),
('d0000000-0000-4000-8000-000000000005',2,'5.2 Brecha salarial: conceptos, cálculo e interpretación responsable','lectura',11,'## Qué es la brecha salarial

La **brecha salarial de género** es la diferencia entre la remuneración promedio (o mediana) de los hombres y la de las mujeres, expresada normalmente como porcentaje de la remuneración masculina. Es un **indicador**, no un veredicto: muestra que existe una diferencia, pero no explica por sí solo su causa.

En este módulo **no utilizamos cifras reales** de ningún país ni empresa. Todos los números que siguen son **ejemplos ficticios** construidos para aprender a calcular e interpretar.

## Brecha bruta y brecha ajustada

**Brecha bruta (o no ajustada).** Compara el promedio de todas las mujeres con el promedio de todos los hombres de la organización, sin considerar puesto, antigüedad ni jornada. Refleja tanto la posible discriminación como la segregación ocupacional (mujeres y hombres en puestos distintos).

**Brecha ajustada.** Compara a mujeres y hombres con características similares: mismo nivel de puesto, mismo grupo de valoración, antigüedad parecida, misma jornada. La diferencia que persiste después de este ajuste es la que más preocupa, porque es más difícil de explicar con factores objetivos.

Ambas son útiles. La brecha bruta ayuda a ver si las mujeres están subrepresentadas en los puestos mejor pagados; la ajustada ayuda a detectar si, a igual valor, se les paga menos.

## Cómo se calcula: ejemplo ficticio

*Ejemplo ficticio — Metalmecánica del Pichincha Cía. Ltda.*

| Grupo | Personas | Remuneración mensual promedio (USD, ficticia) |
|---|---|---|
| Hombres | 40 | 1.250 |
| Mujeres | 20 | 1.000 |

Fórmula: **Brecha = (promedio hombres − promedio mujeres) ÷ promedio hombres × 100**

Cálculo: (1.250 − 1.000) ÷ 1.250 × 100 = **20 % de brecha bruta (dato ficticio)**.

Ahora se desagrega por nivel de valoración:

| Nivel de valoración | Hombres (prom. USD) | Mujeres (prom. USD) | Brecha en el nivel |
|---|---|---|---|
| Nivel 1 | 800 (8 personas) | 800 (12 personas) | 0 % |
| Nivel 2 | 1.100 (20 personas) | 1.045 (6 personas) | 5 % |
| Nivel 3 | 1.700 (12 personas) | 1.700 (2 personas) | 0 % |

*(Datos ficticios con fines didácticos.)*

Interpretación: la mayor parte de la brecha bruta se explica porque las mujeres se concentran en el nivel 1 y casi no llegan al nivel 3 (**segregación vertical**). Sin embargo, en el nivel 2 aparece una diferencia del 5 % entre personas que ocupan puestos del mismo valor. Esa diferencia debe investigarse: ¿se debe a antigüedad, a bonos, a horas extra, o a una negociación individual distinta al ingreso?

## Promedio o mediana

El **promedio** se ve afectado por valores extremos: un solo gerente con remuneración alta puede elevar el promedio masculino. La **mediana** (el valor central cuando se ordenan las remuneraciones) es más estable. Una buena práctica es calcular ambas y reportar si cuentan historias distintas.

## Qué incluir en el cálculo

Para que el indicador sea útil, hay que decidir y documentar qué componentes se incluyen:

1. **Solo sueldo básico**: útil para revisar la tabla salarial.
2. **Remuneración total**: sueldo más bonos, horas extra, bonificaciones de campo y beneficios en especie valorados. Suele revelar brechas que el básico oculta.
3. **Remuneración por hora**: necesaria cuando hay jornadas parciales o distintos regímenes de turnos, para no confundir menos horas con menor pago por hora.

Si la brecha en remuneración total es mucho mayor que en sueldo básico, el problema probablemente está en los componentes variables (lección 5.4).

## Errores comunes de interpretación

- **''No hay brecha porque la tabla es igual para todos.''** La tabla puede ser neutral y aun así existir brecha por ubicación en la tabla, bonos o acceso a horas extra.
- **''La brecha bruta prueba discriminación.''** No necesariamente; puede reflejar segregación ocupacional, que igualmente es un problema de igualdad de oportunidades, pero requiere otras medidas (reclutamiento, promoción, formación).
- **''Con pocas personas no se puede analizar nada.''** Con grupos pequeños no conviene sacar conclusiones estadísticas, pero sí revisar caso por caso si cada diferencia tiene justificación.
- **''La brecha ajustada es cero, entonces todo está bien.''** Si las mujeres no acceden a los niveles altos, existe un problema de trayectoria que también debe atenderse.

## Confidencialidad y uso de los datos

El análisis de brechas maneja datos personales sensibles. Debe realizarlo personal autorizado, con datos agregados cuando se comunique, y evitando que se identifique la remuneración de una persona concreta sin necesidad. La transparencia (lección 5.5) se refiere a criterios y resultados agregados, no a exponer la nómina individual.

## De la cifra a la acción

Un diagnóstico de brecha solo tiene sentido si conduce a decisiones: revisar la ubicación de personas en la tabla, corregir criterios de bonos, abrir procesos de promoción, o ajustar remuneraciones que no tienen justificación objetiva. Documentar el análisis, las causas encontradas y las medidas adoptadas es parte de una gestión responsable y de la cultura de cumplimiento que veremos al final del módulo.',null,null),
('d0000000-0000-4000-8000-000000000005',3,'5.3 Valoración de puestos con factores neutrales','lectura',11,'## Para qué sirve valorar puestos

Para saber si dos trabajos son ''de igual valor'' se necesita un método que los compare con la misma regla. La **valoración de puestos** analiza el contenido de cada puesto (no a la persona que lo ocupa) y le asigna un valor relativo. El resultado permite agrupar puestos en niveles o bandas y vincularlos con la tabla salarial.

Un sistema de valoración bien diseñado es **analítico** (descompone el puesto en factores), **neutral al género** (no premia características asociadas tradicionalmente a un sexo ni ignora las asociadas al otro) y **transparente** (sus criterios son conocidos y verificables).

## Los cuatro factores de referencia

La práctica internacional, recogida en guías de la OIT sobre valoración neutral de puestos, utiliza cuatro grandes factores:

### 1. Competencias (calificaciones)
Conocimientos, formación, experiencia y habilidades necesarias para desempeñar el puesto. Incluye habilidades técnicas, pero también **habilidades interpersonales y de organización**, que suelen subestimarse: atender reclamos, coordinar agendas complejas, manejar información confidencial.

### 2. Esfuerzo
Exigencia física, mental y emocional. El esfuerzo físico de cargar materiales es fácil de reconocer; el **esfuerzo mental** de la concentración sostenida o el **esfuerzo emocional** de tratar con personas en situaciones tensas suelen quedar fuera si el sistema no los nombra expresamente.

### 3. Responsabilidad
Sobre personas (supervisión), sobre recursos (equipos, materiales, dinero), sobre información y sobre la seguridad y el bienestar de otras personas. Un puesto que no supervisa personal puede tener una responsabilidad alta sobre información crítica o sobre la seguridad de terceros.

### 4. Condiciones de trabajo
Entorno físico (ruido, temperatura, exposición a sustancias, trabajo en altura o en campo remoto) y entorno psicosocial (presión de tiempo, aislamiento, turnos rotativos). Deben valorarse las condiciones reales del puesto, no supuestos.

## Fuentes frecuentes de sesgo en la valoración

| Sesgo | Cómo se manifiesta | Corrección |
|---|---|---|
| Sobrevalorar la fuerza física | Se da mucho peso al esfuerzo físico y poco al mental o emocional | Incluir subfactores de esfuerzo mental y emocional con pesos razonados |
| Invisibilizar habilidades ''blandas'' | Coordinación, atención o cuidado se consideran ''naturales'' y no se puntúan | Describir esas habilidades como competencias exigidas |
| Confundir puesto con persona | Se valora a quien ocupa el cargo, no el cargo | Valorar a partir de la descripción del puesto |
| Títulos inflados | ''Jefe de bodega'' frente a ''asistente de bodega'' con tareas similares | Valorar contenido, no denominación |
| Ponderaciones heredadas | Pesos fijados hace años sin revisión | Revisar ponderaciones con un comité diverso |

## Ejemplo ficticio de comparación

*Ejemplo ficticio — Planta Norte de una empresa alimenticia.* Se comparan dos puestos: **Operador/a de montacargas** (ocupado mayoritariamente por hombres) y **Asistente de control de calidad** (ocupado mayoritariamente por mujeres). Escala de 1 a 5 por factor; todos los factores pesan igual en este ejemplo simplificado.

| Factor | Operador/a de montacargas | Asistente de control de calidad |
|---|---|---|
| Competencias | 3 (licencia y entrenamiento en equipo) | 4 (formación técnica en análisis y normas de inocuidad) |
| Esfuerzo | 4 (físico y concentración en maniobras) | 3 (mental sostenido, físico moderado) |
| Responsabilidad | 3 (equipo y seguridad en patio) | 4 (liberación de lotes; impacto en seguridad del consumidor) |
| Condiciones de trabajo | 4 (ruido, polvo, exterior) | 3 (frío en cámaras, exposición a reactivos) |
| **Total** | **14** | **14** |

*(Puntuaciones ficticias con fines didácticos.)*

Ambos puestos obtienen el mismo puntaje: en este ejemplo serían de **igual valor**. Si la empresa paga al operador un sueldo básico mayor, debe poder justificar la diferencia con un criterio objetivo distinto del valor del puesto (por ejemplo, una condición de mercado documentada y temporal). Si no puede, la diferencia es una señal de posible desigualdad.

## Pasos para un proceso de valoración

1. **Conformar un comité** con personas de distintas áreas, niveles y de ambos sexos, que conozcan los puestos.
2. **Actualizar las descripciones de puesto** con tareas reales, verificadas con quienes los ocupan y sus jefaturas.
3. **Definir factores, subfactores y niveles** con descripciones claras para cada puntuación.
4. **Asignar ponderaciones** y justificar por escrito por qué cada factor pesa lo que pesa.
5. **Valorar** cada puesto, primero de manera individual y luego en consenso.
6. **Agrupar en niveles** y comparar con la remuneración actual para identificar diferencias.
7. **Documentar y revisar periódicamente**, especialmente cuando cambian procesos, tecnología o estructura.

## Límites del método

La valoración de puestos no es una fórmula mágica: depende de la calidad de las descripciones y de la imparcialidad del comité. Tampoco fija por sí misma el salario, que también considera la capacidad de la empresa y la negociación. Su utilidad principal es ofrecer una **base objetiva y verificable** para comparar puestos y explicar diferencias. Sin ella, la afirmación ''estos puestos no son comparables'' queda sin sustento.',null,null),
('d0000000-0000-4000-8000-000000000005',4,'5.4 Componentes de la remuneración y sesgos en su asignación','lectura',11,'## La remuneración total es más que el sueldo básico

En empresas industriales y del sector petrolero, una parte importante de lo que una persona recibe proviene de componentes adicionales al sueldo de la tabla. Por eso, revisar la igualdad salarial solo en el básico deja fuera precisamente los espacios donde las decisiones son más discrecionales. Esta lección recorre los componentes más comunes y los sesgos que pueden aparecer en cada uno.

Importante: el tratamiento legal, tributario y de seguridad social de cada componente (por ejemplo, si forma parte o no de la remuneración para ciertos cálculos) depende de la normativa vigente y de la naturaleza del pago; esos aspectos deben validarse con el área legal y de nómina. Aquí nos concentramos en la **equidad en su asignación**.

## Bonos por desempeño, producción o metas

**Riesgos de sesgo:**
- Metas definidas solo para áreas operativas, mientras las áreas de apoyo no tienen un esquema de bono equivalente.
- Evaluaciones de desempeño subjetivas, donde se valoran rasgos (''liderazgo firme'', ''disponibilidad'') en lugar de resultados.
- Prorrateos que penalizan ausencias protegidas, como licencias por maternidad o paternidad, reduciendo el bono como si fueran faltas injustificadas.

**Buenas prácticas:** metas escritas al inicio del período, indicadores medibles, criterios de prorrateo que no castiguen licencias protegidas, y revisión por una segunda instancia antes del pago.

## Horas suplementarias y extraordinarias

El pago de horas extra se rige por el Código del Trabajo. El sesgo no está en la tarifa, sino en **quién accede a ellas**.

**Riesgos de sesgo:**
- Asignación informal por cercanía con la jefatura.
- Supuestos como ''ella tiene hijos, no le va a interesar'', que excluyen a mujeres sin preguntarles.
- Programación con avisos de último minuto que, en la práctica, solo pueden aceptar personas sin responsabilidades de cuidado.

**Buenas prácticas:** listas de disponibilidad voluntaria, rotación transparente, registro de ofrecimientos y de aceptaciones o rechazos, y programación anticipada cuando la operación lo permite.

## Beneficios de campo y campamento

En operaciones petroleras y proyectos remotos son comunes las bonificaciones por trabajo en campo, por régimen de rotación (por ejemplo, ciclos de días de trabajo y días de descanso definidos por la empresa) y los beneficios en especie: alimentación, alojamiento, transporte aéreo o terrestre, equipos de comunicación.

**Riesgos de sesgo:**
- Bonificación de campo pagada solo a puestos técnicos, aunque personal de servicios de campamento, enfermería o logística también trabaje en las mismas condiciones.
- Exclusión de mujeres de las rotaciones de campo con el argumento de ''falta de instalaciones adecuadas'', en lugar de adecuar las instalaciones.
- Diferencias en categoría de alojamiento o transporte que no responden al puesto.

**Buenas prácticas:** definir la bonificación por la **condición de trabajo** (lugar, aislamiento, régimen) y no por el título del cargo; adecuar instalaciones para todas las personas; documentar los criterios.

## Viáticos y gastos de viaje

Los viáticos, en general, buscan **cubrir gastos** generados por el desplazamiento por trabajo, no remunerar el trabajo. Aun así, pueden generar inequidad.

**Riesgos de sesgo:**
- Montos diferenciados por persona y no por destino o tipo de viaje.
- Asignación preferente de viajes de representación o capacitación a ciertos grupos, lo que afecta la visibilidad y la trayectoria profesional.

**Buenas prácticas:** tabla de viáticos por destino y tipo de comisión, aplicada por igual; registro de quién viaja y por qué.

## Asignaciones por función y encargos

Cuando una persona asume temporalmente funciones de un puesto superior (un ''encargo''), es frecuente que reciba una asignación adicional. Un sesgo habitual es que a las mujeres se les pida cubrir funciones sin formalizar el encargo y, por lo tanto, sin la asignación correspondiente.

**Buena práctica:** todo encargo se formaliza por escrito, con fechas y con la asignación que corresponda según la política de la empresa.

## Ejemplo ficticio: el básico es igual, el total no

*Ejemplo ficticio — Petroandes Servicios S.A., bloque de operación en la Amazonía.*

| Componente (USD mensuales, ficticios) | Técnico de instrumentación (H) | Técnica de instrumentación (M) |
|---|---|---|
| Sueldo básico | 1.400 | 1.400 |
| Bonificación de campo | 300 | 300 |
| Horas extra promedio | 280 | 60 |
| Bono por metas | 150 | 90 |
| **Total** | **2.130** | **1.850** |

*(Datos ficticios con fines didácticos.)*

Ambas personas ocupan el mismo puesto, con igual básico y bonificación de campo. La diferencia se concentra en horas extra y bono por metas. Preguntas que debe hacerse la empresa: ¿se ofrecieron las horas extra a ambas personas por igual? ¿La técnica tuvo una licencia que redujo indebidamente su bono? ¿Las metas fueron las mismas? Si las respuestas muestran un trato distinto sin justificación, la empresa debe corregir el criterio y, cuando corresponda, la diferencia.

## Lista de verificación rápida

- ¿Cada componente tiene una política escrita con criterios objetivos?
- ¿Se conoce quién decide y con qué información?
- ¿Se registran ofrecimientos, aceptaciones y rechazos (horas extra, rotaciones, viajes)?
- ¿Las licencias protegidas están excluidas de las penalizaciones?
- ¿Se analiza periódicamente la distribución de cada componente por sexo y por nivel?

Si alguna respuesta es ''no'', allí hay una oportunidad de mejora concreta.',null,null),
('d0000000-0000-4000-8000-000000000005',5,'5.5 Transparencia salarial, lectura de la tabla salarial y cultura de cumplimiento','lectura',11,'## Transparencia salarial: qué es y qué no es

La **transparencia salarial** consiste en que las personas trabajadoras conozcan **cómo se determina** la remuneración: la estructura de niveles o bandas, los criterios para ubicar a alguien en una banda, las reglas de los componentes variables y los mecanismos para consultar o pedir revisión. No significa publicar el sueldo de cada persona con su nombre; el respeto a la confidencialidad de los datos personales sigue siendo indispensable.

La transparencia reduce las brechas porque disminuye la discrecionalidad, permite detectar errores y genera confianza. Cuando nadie conoce los criterios, las diferencias se explican con rumores y las personas que negocian menos, o a las que se les ofrece menos, quedan en desventaja.

## Cómo leer una tabla salarial: ejemplo ficticio

*Ejemplo ficticio — Metalmecánica del Pichincha Cía. Ltda., tabla de bandas salariales (USD mensuales, ficticios).*

| Nivel | Puestos de referencia | Mínimo de banda | Punto medio | Máximo de banda | Personas (H/M) |
|---|---|---|---|---|---|
| 1 | Auxiliar de producción; Auxiliar de bodega; Asistente administrativo/a | 800 | 900 | 1.000 | 18 / 14 |
| 2 | Operador/a de máquina CNC; Asistente de control de calidad; Asistente contable | 1.000 | 1.150 | 1.300 | 22 / 9 |
| 3 | Técnico/a de mantenimiento; Analista de calidad; Analista de talento humano | 1.300 | 1.500 | 1.700 | 10 / 4 |
| 4 | Supervisor/a de turno; Jefe/a de bodega | 1.700 | 1.950 | 2.200 | 6 / 1 |

*(Datos ficticios con fines didácticos.)*

### Pasos para interpretar la tabla

1. **Verifique que puestos de igual valor estén en el mismo nivel.** En el nivel 2 conviven el operador/a de CNC y el asistente de control de calidad; eso indica que la valoración los consideró equivalentes.
2. **Revise la composición por sexo de cada nivel.** Las mujeres disminuyen a medida que sube el nivel (14, 9, 4, 1). Esto sugiere segregación vertical y debe analizarse junto con los procesos de promoción.
3. **Ubique a las personas dentro de la banda.** Pregunte: dentro del nivel 2, ¿los hombres están cerca del máximo y las mujeres cerca del mínimo? Si así fuera, se necesita conocer el criterio (antigüedad, desempeño, certificaciones).
4. **Compare con la remuneración total.** Una tabla de básicos equilibrada puede ocultar diferencias en bonos y horas extra (lección 5.4).
5. **Busque excepciones.** Personas fuera de banda (por encima del máximo o por debajo del mínimo) requieren una justificación documentada.

### Ejemplo de hallazgo ficticio

En el nivel 2, el promedio de los operadores es USD 1.240 y el de las asistentes de control de calidad, USD 1.060 (datos ficticios). Ambos puestos tienen igual valor. La empresa revisa y encuentra que los operadores ingresaron con un sueldo negociado más alto y que no existe un criterio escrito de ubicación en banda. Medidas razonables: definir criterios de ubicación, revisar las remuneraciones que no se justifican y planificar ajustes.

## Comunicación responsable

Una buena comunicación sobre remuneraciones:

- explica la estructura de bandas y los criterios de ubicación y progresión;
- informa las reglas de bonos, horas extra y bonificaciones antes de que se apliquen;
- ofrece un canal para consultas y solicitudes de revisión, con respuesta fundamentada;
- comunica resultados agregados de los análisis de brecha y las medidas adoptadas;
- evita represalias contra quien pregunta o pide revisión.

Las jefaturas necesitan preparación para responder preguntas sobre remuneración sin evasivas ni comentarios que reproduzcan estereotipos (''es que ellos tienen familia que mantener'').

## El rol del directorio y del representante legal

El reglamento de la Ley Orgánica para la Igualdad Salarial establece que, en el sector privado, la capacitación anual está dirigida a **todos los trabajadores, a los miembros del directorio y al representante legal**. No es casual: las decisiones que más influyen en la igualdad salarial se toman en esos niveles.

**El directorio** puede:
- aprobar una política de remuneraciones con criterios objetivos y neutrales;
- solicitar informes periódicos de brecha salarial y de distribución de componentes variables;
- asignar presupuesto para corregir diferencias injustificadas;
- dar seguimiento a las medidas y a los indicadores.

**El representante legal**, como responsable de la gestión de la empresa, debe:
- asegurar que las políticas se apliquen en la práctica;
- garantizar que se cumpla la capacitación anual obligatoria; su falta se califica como **infracción grave** (las sanciones específicas están pendientes de validación jurídica);
- dotar a talento humano de herramientas para valorar puestos y analizar remuneraciones;
- responder a las alertas con decisiones documentadas.

## Cultura de cumplimiento

Cumplir no es solo evitar sanciones. Una **cultura de cumplimiento** en igualdad salarial significa que las decisiones sobre pago se toman con criterios conocidos, se documentan, se revisan y se corrigen cuando no se sostienen. Sus pilares son:

1. **Liderazgo visible**: el directorio y la gerencia hablan del tema y piden resultados.
2. **Políticas claras**: remuneración, bonos, horas extra, campo y viáticos con reglas escritas.
3. **Datos y revisión periódica**: análisis de brecha y de componentes, con responsables.
4. **Formación continua**: la capacitación anual, que puede ser presencial, virtual o híbrida, sincrónica o asincrónica.
5. **Canales de consulta y mejora**: espacios para preguntar sin temor.
6. **Rendición de cuentas**: medidas con plazos internos definidos por la propia empresa y seguimiento.

La igualdad salarial se construye en decisiones cotidianas: cómo se fija un sueldo de ingreso, a quién se ofrece una hora extra, qué se considera ''responsabilidad''. Cada persona, desde su puesto, tiene un papel en esa construcción.',null,null),
('d0000000-0000-4000-8000-000000000005',6,'Caso 1: Dos puestos distintos, ¿igual valor? (Planta industrial)','caso',10,'Metalmecánica del Pichincha Cía. Ltda. (empresa ficticia) opera una planta en el sur de Quito. En el área de producción trabajan doce operadores de prensa, todos hombres; en el laboratorio, cinco asistentes de control dimensional, todas mujeres. Las asistentes miden piezas con instrumentos de precisión, interpretan planos, registran no conformidades y pueden detener un lote si detectan fallas; su error puede provocar la devolución de un pedido completo. Los operadores manejan prensas hidráulicas, cumplen normas de seguridad estrictas y trabajan con ruido y calor. Los operadores ganan un sueldo básico mensual ficticio de USD 1.150 y las asistentes de USD 950. Una de las asistentes, Lucía, presenta una consulta escrita a Talento Humano: pregunta por qué existe esa diferencia si, según ella, su trabajo exige igual o mayor preparación y responsabilidad. La jefa de Talento Humano, Andrea, revisa los archivos y descubre que los sueldos se fijaron hace años, que no existe una valoración de puestos documentada y que la diferencia ''siempre ha sido así''. El gerente de planta le sugiere responder que ''son trabajos distintos y no se pueden comparar''.','{"context":"Metalmecánica del Pichincha Cía. Ltda. (empresa ficticia) opera una planta en el sur de Quito. En el área de producción trabajan doce operadores de prensa, todos hombres; en el laboratorio, cinco asistentes de control dimensional, todas mujeres. Las asistentes miden piezas con instrumentos de precisión, interpretan planos, registran no conformidades y pueden detener un lote si detectan fallas; su error puede provocar la devolución de un pedido completo. Los operadores manejan prensas hidráulicas, cumplen normas de seguridad estrictas y trabajan con ruido y calor. Los operadores ganan un sueldo básico mensual ficticio de USD 1.150 y las asistentes de USD 950. Una de las asistentes, Lucía, presenta una consulta escrita a Talento Humano: pregunta por qué existe esa diferencia si, según ella, su trabajo exige igual o mayor preparación y responsabilidad. La jefa de Talento Humano, Andrea, revisa los archivos y descubre que los sueldos se fijaron hace años, que no existe una valoración de puestos documentada y que la diferencia ''siempre ha sido así''. El gerente de planta le sugiere responder que ''son trabajos distintos y no se pueden comparar''.","decision_prompt":"¿Qué debería hacer Andrea, como responsable de Talento Humano?","options":["Responder a Lucía que la consulta será analizada, conformar un comité diverso para valorar ambos puestos con factores neutrales (competencias, esfuerzo, responsabilidad y condiciones de trabajo) y presentar los resultados y una propuesta de ajuste a la gerencia.","Seguir la sugerencia del gerente y responder que se trata de puestos distintos, por lo que la diferencia salarial es legítima.","Subir de inmediato el sueldo de Lucía a USD 1.150, sin revisar los demás puestos, para cerrar el tema rápidamente.","Pedir a Lucía que retire su consulta escrita y conversarlo de manera informal para evitar que quede un registro."]}'::jsonb,'[{"consequence":"La valoración ficticia da a ambos puestos un puntaje equivalente. La gerencia aprueba ubicar los dos puestos en el mismo nivel y un plan de ajuste gradual del sueldo de las asistentes. Lucía recibe una respuesta fundamentada y el resto del personal percibe que las consultas se atienden con seriedad.","feedback":"Es la mejor opción. El principio de igual remuneración por trabajo de igual valor (Convenio 100 de la OIT) exige comparar el valor del trabajo aunque las tareas sean distintas. La afirmación ''no se pueden comparar'' solo se sostiene si una valoración objetiva lo demuestra. Documentar el proceso y responder por escrito fortalece la cultura de cumplimiento.","is_best":true},{"consequence":"Lucía recibe una respuesta sin sustento. El malestar se extiende en el laboratorio, dos asistentes buscan empleo en otra empresa y la diferencia sin justificación objetiva se mantiene, con el riesgo de que la empresa no pueda explicarla ante una revisión.","feedback":"Que dos puestos tengan tareas distintas no significa que tengan distinto valor. Sin una valoración documentada, la empresa no puede demostrar que la diferencia responde a criterios objetivos y no al sexo de quienes ocupan cada puesto.","is_best":false},{"consequence":"Lucía queda conforme, pero sus cuatro compañeras, con el mismo puesto, siguen ganando menos. Se genera una nueva diferencia entre personas del mismo puesto y la causa estructural (falta de valoración) permanece.","feedback":"Corregir solo el caso de quien reclamó crea nuevas inequidades. La igualdad salarial requiere revisar el puesto y aplicar el mismo criterio a todas las personas que lo ocupan.","is_best":false},{"consequence":"Lucía se siente presionada y desconfía de Talento Humano. La consulta queda sin respuesta y la empresa pierde la evidencia de que actuó de buena fe; el clima laboral se deteriora.","feedback":"Desalentar las consultas o evitar dejar registro es contrario a la transparencia y puede percibirse como represalia. Las consultas sobre remuneración deben recibir una respuesta fundamentada.","is_best":false}]'::jsonb),
('d0000000-0000-4000-8000-000000000005',7,'Caso 2: Horas extra y rotación en campo (Campo petrolero)','caso',10,'Petroandes Servicios S.A. (empresa ficticia) presta servicios de mantenimiento en un bloque petrolero de la Amazonía, con un régimen de rotación definido por la empresa. En la cuadrilla de instrumentación trabajan siete técnicos y dos técnicas, todos con el mismo puesto, sueldo básico y bonificación de campo. Al revisar la nómina del último semestre, la analista de compensaciones, Gabriela, nota que la remuneración total de las técnicas es en promedio bastante menor que la de sus compañeros (datos ficticios internos). La diferencia proviene casi por completo de las horas extra. Al consultar con el supervisor de la cuadrilla, Marco, este explica que asigna las horas extra ''a quien está más a mano'' y que no se las ofrece a las técnicas porque ''el trabajo nocturno en planta de procesos es pesado'' y porque ''una de ellas tiene un hijo pequeño en Quito''. Ninguna de las dos técnicas ha rechazado horas extra; simplemente nunca se las ofrecieron. Además, el campamento no tiene un baño cercano a la planta de procesos adecuado para mujeres, lo que Marco menciona como otra razón.','{"context":"Petroandes Servicios S.A. (empresa ficticia) presta servicios de mantenimiento en un bloque petrolero de la Amazonía, con un régimen de rotación definido por la empresa. En la cuadrilla de instrumentación trabajan siete técnicos y dos técnicas, todos con el mismo puesto, sueldo básico y bonificación de campo. Al revisar la nómina del último semestre, la analista de compensaciones, Gabriela, nota que la remuneración total de las técnicas es en promedio bastante menor que la de sus compañeros (datos ficticios internos). La diferencia proviene casi por completo de las horas extra. Al consultar con el supervisor de la cuadrilla, Marco, este explica que asigna las horas extra ''a quien está más a mano'' y que no se las ofrece a las técnicas porque ''el trabajo nocturno en planta de procesos es pesado'' y porque ''una de ellas tiene un hijo pequeño en Quito''. Ninguna de las dos técnicas ha rechazado horas extra; simplemente nunca se las ofrecieron. Además, el campamento no tiene un baño cercano a la planta de procesos adecuado para mujeres, lo que Marco menciona como otra razón.","decision_prompt":"¿Qué debería recomendar Gabriela a la gerencia de operaciones?","options":["Mantener la práctica actual, porque el supervisor conoce mejor la operación y busca proteger a las técnicas.","Establecer una lista de disponibilidad voluntaria y un sistema de rotación transparente para ofrecer horas extra a todo el equipo, registrar ofrecimientos y respuestas, adecuar las instalaciones sanitarias y capacitar al supervisor en criterios no discriminatorios.","Pagar a las técnicas un bono compensatorio equivalente a las horas extra que no trabajaron, sin cambiar la forma de asignarlas."]}'::jsonb,'[{"consequence":"Las técnicas siguen recibiendo menos remuneración total por el mismo puesto. Una de ellas solicita traslado a otra empresa. La diferencia se profundiza cada mes y la empresa no puede justificarla con un criterio objetivo.","feedback":"La intención ''protectora'' basada en estereotipos (que el trabajo nocturno es demasiado pesado para mujeres, o que una madre no querrá horas extra) es una forma de discriminación. Las personas deben decidir por sí mismas si aceptan horas extra ofrecidas en igualdad de condiciones.","is_best":false},{"consequence":"Las técnicas se inscriben en la lista; una acepta horas extra con frecuencia y la otra lo hace en los ciclos que le resultan compatibles con sus responsabilidades familiares. La brecha en remuneración total se reduce y la empresa cuenta con registros que demuestran un trato igualitario.","feedback":"Es la mejor opción. Ataca la causa (asignación discrecional y sesgada) y no solo el síntoma. Adecuar las instalaciones elimina una barrera material, y el registro de ofrecimientos permite verificar la igualdad de acceso. Respeta además la autonomía de quienes tienen responsabilidades familiares (Convenio 156 de la OIT).","is_best":true},{"consequence":"La diferencia económica se reduce temporalmente, pero el personal masculino considera injusto el bono, el supervisor sigue asignando con el mismo criterio y las técnicas continúan excluidas de experiencias de trabajo en planta de procesos.","feedback":"Compensar sin corregir el criterio de asignación crea un pago sin fundamento objetivo y mantiene la exclusión. La solución debe garantizar igualdad de acceso a las oportunidades, no solo igualar cifras.","is_best":false}]'::jsonb),
('d0000000-0000-4000-8000-000000000005',8,'Caso 3: El informe de brecha llega al directorio (Planta industrial y campo)','caso',10,'Andina Energía y Montajes S.A. (empresa ficticia) tiene una planta de fabricación de estructuras en Guayaquil y personal en dos campos petroleros. Por primera vez, Talento Humano presenta al directorio un análisis interno de remuneraciones. Los resultados, ficticios, muestran: una brecha bruta importante, explicada en buena parte porque casi no hay mujeres en supervisión; una brecha ajustada pequeña en sueldos básicos; y una diferencia mayor en la bonificación de campo, que se paga a puestos técnicos pero no al personal de enfermería ni de logística de campamento, mayoritariamente femenino, que trabaja en el mismo lugar y bajo el mismo régimen de rotación. Además, el informe señala que el 40 % del personal (dato ficticio) no completó la capacitación anual sobre igualdad salarial del año. Un miembro del directorio, Esteban, propone ''tomar nota'' del informe y revisarlo el próximo año, porque ''la brecha ajustada es pequeña y la empresa cumple la ley''. El representante legal, Rodrigo, debe proponer una respuesta.','{"context":"Andina Energía y Montajes S.A. (empresa ficticia) tiene una planta de fabricación de estructuras en Guayaquil y personal en dos campos petroleros. Por primera vez, Talento Humano presenta al directorio un análisis interno de remuneraciones. Los resultados, ficticios, muestran: una brecha bruta importante, explicada en buena parte porque casi no hay mujeres en supervisión; una brecha ajustada pequeña en sueldos básicos; y una diferencia mayor en la bonificación de campo, que se paga a puestos técnicos pero no al personal de enfermería ni de logística de campamento, mayoritariamente femenino, que trabaja en el mismo lugar y bajo el mismo régimen de rotación. Además, el informe señala que el 40 % del personal (dato ficticio) no completó la capacitación anual sobre igualdad salarial del año. Un miembro del directorio, Esteban, propone ''tomar nota'' del informe y revisarlo el próximo año, porque ''la brecha ajustada es pequeña y la empresa cumple la ley''. El representante legal, Rodrigo, debe proponer una respuesta.","decision_prompt":"¿Qué debería proponer el representante legal al directorio?","options":["Aceptar la propuesta de Esteban: la brecha ajustada es pequeña y basta con revisar el tema el próximo año.","Pedir que Talento Humano elimine del informe los datos de bonificación de campo, porque generan controversia, y aprobar solo un plan de capacitación.","Proponer un plan con responsables y plazos internos: redefinir la bonificación de campo según la condición de trabajo y no el título del puesto, revisar los procesos de promoción a supervisión, completar la capacitación anual obligatoria del personal pendiente y presentar avances periódicos al directorio."]}'::jsonb,'[{"consequence":"Las diferencias en la bonificación de campo y la falta de mujeres en supervisión se mantienen. La capacitación incompleta continúa, lo que expone a la empresa a una infracción grave. El personal de campamento percibe que su trabajo vale menos.","feedback":"Una brecha ajustada pequeña en el básico no significa que no haya problemas: el informe muestra una inequidad clara en un componente variable y una barrera de promoción. Además, la falta de capacitación se califica como infracción grave; postergar la respuesta no es una opción responsable.","is_best":false},{"consequence":"El directorio pierde información relevante para decidir. La inequidad en la bonificación sigue sin atención y, si sale a la luz, la empresa queda en una posición de falta de transparencia y buena fe.","feedback":"Ocultar hallazgos contradice la transparencia y la cultura de cumplimiento. El rol del directorio es recibir información completa y decidir con base en ella.","is_best":false},{"consequence":"El directorio aprueba el plan y asigna presupuesto. La bonificación de campo se extiende al personal que trabaja bajo las mismas condiciones, se abre un programa de formación para supervisión con participación equilibrada y la capacitación se completa. El directorio recibe un seguimiento periódico de indicadores.","feedback":"Es la mejor opción. Integra los hallazgos del informe con decisiones concretas, aplica criterios objetivos a los componentes variables, atiende la segregación vertical y asegura el cumplimiento de la capacitación anual obligatoria, cuya omisión es infracción grave. Muestra el liderazgo que se espera del representante legal y del directorio.","is_best":true}]'::jsonb),
('d0000000-0000-4000-8000-000000000005',9,'Actividad de reflexión: valore su propio puesto','reflexion',15,'Elija su propio puesto (o, si supervisa personas o integra el directorio, un puesto de su área o empresa) y otro puesto de la misma organización con distinta composición por sexo. Para cada uno, describa brevemente lo que exige en los cuatro factores neutrales: competencias, esfuerzo (físico, mental y emocional), responsabilidad y condiciones de trabajo. Luego responda: ¿considera que ambos puestos tienen un valor similar o distinto? ¿Qué componentes de la remuneración (bonos, horas extra, bonificaciones de campo, viáticos, encargos) podrían estar asignándose de forma desigual en su entorno? Proponga una acción concreta y realista que usted podría impulsar o apoyar desde su rol.

**Pautas:** Una buena respuesta: (1) describe tareas reales de ambos puestos, sin referirse a las personas que los ocupan; (2) considera también el esfuerzo mental y emocional y las habilidades de coordinación o atención, no solo la fuerza física o los títulos; (3) distingue entre una diferencia justificada por criterios objetivos y una que se explica por costumbre o estereotipos; (4) evita incluir sueldos o datos personales identificables de compañeras o compañeros; (5) propone una acción concreta acorde con su rol (por ejemplo, solicitar criterios escritos para asignar horas extra, proponer actualizar descripciones de puesto, o pedir al directorio un informe de distribución de bonos). No se califica con nota; se registra la entrega.',null,null);

insert into public.questions(module_id,statement,options,correct_index,justification,topic,difficulty,legal_source) values
('d0000000-0000-4000-8000-000000000005','¿Qué establece el principio de igual remuneración por trabajo de igual valor?','["Que solo deben ganar lo mismo quienes ocupan exactamente el mismo cargo","Que todas las personas de la empresa deben recibir el mismo sueldo","Que trabajos distintos de igual valor deben recibir igual remuneración","Que la remuneración depende únicamente de la antigüedad de cada persona"]'::jsonb,2,'El Convenio 100 de la OIT extiende la igualdad de remuneración a trabajos de contenido distinto pero de igual valor. No exige sueldos idénticos para todos ni se limita al mismo cargo, y la antigüedad es solo uno de los criterios objetivos posibles.','Principio de igual valor','baja','Convenio 100 de la OIT'),
('d0000000-0000-4000-8000-000000000005','¿Qué instrumento internacional de la OIT se refiere específicamente a la igualdad de remuneración?','["Convenio 100","Convenio 156","Convenio 190","Convenio 111"]'::jsonb,0,'El Convenio 100 trata la igualdad de remuneración. El 111 aborda la discriminación en el empleo y la ocupación, el 156 a trabajadores con responsabilidades familiares y el 190 la violencia y el acoso.','Marco internacional','baja','Convenio 100 de la OIT'),
('d0000000-0000-4000-8000-000000000005','Según el enfoque del Convenio 100, ¿qué debe considerarse al comparar la remuneración?','["Solo el sueldo básico registrado en la tabla salarial","Solo los pagos en dinero, excluyendo los beneficios en especie","Solo los pagos fijos, excluyendo bonos y horas extra","El sueldo básico y cualquier otro pago o beneficio por causa del empleo"]'::jsonb,3,'El concepto de remuneración del Convenio 100 es amplio: incluye el salario ordinario y cualquier otro emolumento pagado directa o indirectamente, en dinero o en especie. Limitarse al básico o a pagos fijos oculta brechas en los componentes variables.','Concepto de remuneración','media','Convenio 100 de la OIT'),
('d0000000-0000-4000-8000-000000000005','En el reglamento de la Ley Orgánica para la Igualdad Salarial, ¿cómo se ubica un módulo sobre trabajo de igual valor?','["Reemplaza al tema obligatorio de igualdad de género","Es un tema adicional que el empleador puede incluir según sus necesidades","Es el único tema obligatorio para el directorio","Solo puede impartirse de forma presencial y sincrónica"]'::jsonb,1,'El Acuerdo MDT-2025-006, reformado por el MTDH-2026-049, fija cuatro temas obligatorios (literales a) a d)) y permite agregar otros temas sobre trabajo de igual valor según las necesidades del empleador. No reemplaza los obligatorios y la modalidad puede ser presencial, virtual o híbrida.','Marco reglamentario','media','Acuerdo Ministerial MDT-2025-006 reformado por el Acuerdo Ministerial MTDH-2026-049'),
('d0000000-0000-4000-8000-000000000005','¿Quiénes son destinatarios de la capacitación anual obligatoria en el sector privado?','["Todos los trabajadores, los miembros del directorio y el representante legal","Solo el personal de Talento Humano y las jefaturas","Solo las trabajadoras y quienes supervisan personal femenino","Solo el representante legal y los miembros del directorio"]'::jsonb,0,'El reglamento reformado establece que, en el sector privado, la capacitación se dirige a todos los trabajadores, a los miembros del directorio y al representante legal.','Destinatarios','baja','Acuerdo Ministerial MDT-2025-006 reformado por el Acuerdo Ministerial MTDH-2026-049'),
('d0000000-0000-4000-8000-000000000005','¿Cómo se califica la falta de la capacitación anual obligatoria?','["Como una recomendación sin consecuencias","Como una falta leve que solo genera un llamado de atención","Como un asunto interno que no tiene calificación legal","Como una infracción grave"]'::jsonb,3,'La normativa reglamentaria califica la falta de capacitación como infracción grave. Las sanciones específicas están pendientes de validación jurídica.','Cumplimiento','baja','Acuerdo Ministerial MDT-2025-006 reformado por el Acuerdo Ministerial MTDH-2026-049'),
('d0000000-0000-4000-8000-000000000005','¿Qué diferencia a la brecha salarial bruta de la brecha salarial ajustada?','["La bruta compara promedios generales; la ajustada compara personas en situación similar","La bruta incluye bonos; la ajustada solo incluye el sueldo básico","La bruta se calcula con la mediana; la ajustada, con el promedio","La bruta es obligatoria; la ajustada es solo para empresas grandes"]'::jsonb,0,'La brecha bruta compara el promedio o la mediana de todas las mujeres y todos los hombres; la ajustada controla factores como el nivel de valoración, la antigüedad o la jornada. La diferencia no está en los componentes incluidos ni en la medida de tendencia central.','Brecha salarial','media',null),
('d0000000-0000-4000-8000-000000000005','Ejemplo ficticio: los hombres de una empresa ganan en promedio USD 1.250 y las mujeres USD 1.000. ¿Cuál es la brecha bruta calculada sobre el promedio masculino?','["25 %","12,5 %","20 %","15 %"]'::jsonb,2,'(1.250 − 1.000) ÷ 1.250 × 100 = 20 %. El 25 % resultaría de dividir entre el promedio femenino, que no es la fórmula usada en el módulo.','Cálculo de brecha','media',null),
('d0000000-0000-4000-8000-000000000005','Ejemplo ficticio: una empresa tiene brecha bruta alta, pero dentro de cada nivel de valoración la brecha es casi nula. ¿Qué es lo más probable?','["Las mujeres se concentran en niveles de menor valoración (segregación vertical)","La empresa no tiene ningún problema de igualdad que atender","Se cometió necesariamente un error de cálculo en la brecha bruta","A las mujeres se les paga menos dentro de cada nivel"]'::jsonb,0,'Si la brecha desaparece dentro de cada nivel, la diferencia general se explica por la distribución de mujeres y hombres entre niveles. Es un problema de igualdad de oportunidades (promoción, acceso) que también requiere atención.','Interpretación de brecha','alta',null),
('d0000000-0000-4000-8000-000000000005','¿Por qué se recomienda calcular también la mediana además del promedio?','["Porque la mediana siempre muestra una brecha menor","Porque la mediana es la única medida aceptada por la normativa","Porque la mediana es menos sensible a valores extremos","Porque la mediana permite identificar el sueldo de cada persona"]'::jsonb,2,'El promedio puede distorsionarse por unas pocas remuneraciones muy altas o muy bajas; la mediana es más estable. No necesariamente muestra una brecha menor ni identifica sueldos individuales.','Medidas estadísticas','media',null),
('d0000000-0000-4000-8000-000000000005','¿Cuáles son los cuatro factores de referencia para una valoración de puestos neutral al género?','["Antigüedad, título académico, edad y desempeño","Fuerza física, horario, ubicación y jerarquía","Mercado, negociación, presupuesto y antigüedad","Competencias, esfuerzo, responsabilidad y condiciones de trabajo"]'::jsonb,3,'La valoración analítica neutral usa competencias, esfuerzo, responsabilidad y condiciones de trabajo. Las otras opciones mezclan características de la persona o factores externos que no describen el valor del puesto.','Valoración de puestos','baja',null),
('d0000000-0000-4000-8000-000000000005','Un sistema de valoración asigna mucho peso al esfuerzo físico y no incluye el esfuerzo mental ni el emocional. ¿Qué efecto puede tener?','["Ninguno, porque el esfuerzo físico es el único medible","Subvalorar puestos con alta exigencia mental o emocional, a menudo ocupados por mujeres","Sobrevalorar los puestos administrativos frente a los operativos","Mejorar la neutralidad, porque el esfuerzo físico es objetivo"]'::jsonb,1,'Omitir el esfuerzo mental y emocional es un sesgo clásico: favorece puestos tradicionalmente masculinos y subvalora otros con exigencias igualmente reales, como la concentración sostenida o la atención a personas.','Sesgos en valoración','media',null),
('d0000000-0000-4000-8000-000000000005','En un proceso de valoración de puestos, ¿qué se debe valorar?','["El desempeño de la persona que ocupa el puesto","La denominación o el título del cargo","El sueldo que el puesto tiene actualmente","El contenido del puesto según una descripción actualizada"]'::jsonb,3,'Se valora el puesto, no a la persona ni su título. Partir del sueldo actual reproduciría las diferencias existentes en lugar de evaluarlas.','Valoración de puestos','media',null),
('d0000000-0000-4000-8000-000000000005','Ejemplo ficticio: dos puestos obtienen el mismo puntaje en una valoración neutral, pero uno de ellos tiene un sueldo básico mayor. ¿Qué corresponde?','["Que la empresa justifique la diferencia con un criterio objetivo o la corrija","Mantener la diferencia, porque los puestos tienen tareas distintas","Reducir el sueldo del puesto mejor pagado de forma inmediata","Repetir la valoración hasta que los puntajes sean distintos"]'::jsonb,0,'Igual puntaje indica igual valor. La diferencia de pago solo se sostiene si existe un criterio objetivo, documentado y no relacionado con el sexo; de lo contrario, debe corregirse, normalmente elevando la remuneración menor y no reduciendo la otra.','Igual valor','alta','Convenio 100 de la OIT'),
('d0000000-0000-4000-8000-000000000005','Un supervisor no ofrece horas extra a una técnica porque ''tiene un hijo pequeño y no le va a interesar''. ¿Cómo se califica esta práctica?','["Es una medida de protección adecuada","Es un trato basado en estereotipos que limita su acceso a remuneración","Es aceptable si el supervisor tiene buena intención","Es correcta porque las horas extra son voluntarias"]'::jsonb,1,'Excluir a una persona sin preguntarle, por suposiciones sobre sus responsabilidades familiares, es un trato discriminatorio basado en estereotipos. Que las horas extra sean voluntarias significa que la persona decide, no que se le niegue la oportunidad. Se relaciona con los Convenios 111 y 156 de la OIT.','Horas extra y sesgos','media','Convenios 111 y 156 de la OIT'),
('d0000000-0000-4000-8000-000000000005','Ejemplo ficticio: en un campamento petrolero, la bonificación de campo se paga a técnicos, pero no al personal de enfermería que trabaja en el mismo lugar y bajo el mismo régimen de rotación. ¿Qué buena práctica corrige mejor esta situación?','["Eliminar la bonificación de campo para todo el personal","Definir la bonificación según la condición de trabajo y no según el título del puesto","Pagar a enfermería un bono distinto con otro nombre","Mantener la regla, porque enfermería no es un puesto técnico"]'::jsonb,1,'Si la bonificación compensa una condición de trabajo (lugar remoto, aislamiento, rotación), debe pagarse a quienes la viven, sin importar el título del cargo. Cambiar el nombre del pago no corrige el criterio, y eliminarla no atiende la inequidad.','Beneficios de campo','alta',null),
('d0000000-0000-4000-8000-000000000005','Una política de bonos reduce el bono anual de las personas que tomaron licencia por maternidad o paternidad, como si fueran faltas injustificadas. ¿Qué se debe hacer?','["Mantenerla, porque esas personas trabajaron menos días","Aplicarla solo a la licencia por paternidad","Revisarla para que las licencias protegidas no se penalicen","Sustituir el bono por un aumento general"]'::jsonb,2,'Penalizar licencias protegidas como si fueran ausencias injustificadas genera discriminación indirecta, especialmente contra mujeres. Los criterios de prorrateo deben excluirlas de las penalizaciones; el tratamiento específico debe validarse con el área legal.','Bonos y licencias','media',null),
('d0000000-0000-4000-8000-000000000005','¿Qué significa transparencia salarial en el contexto de este módulo?','["Publicar la nómina completa con el nombre y sueldo de cada persona","Permitir que cada jefatura fije sueldos según su criterio","Dar a conocer la estructura salarial, los criterios de ubicación y las reglas de pago","Informar sobre remuneraciones solo a los miembros del directorio"]'::jsonb,2,'La transparencia consiste en conocer cómo se determina la remuneración, respetando la confidencialidad de los datos individuales. No implica exponer sueldos con nombre ni limitar la información al directorio.','Transparencia salarial','baja',null),
('d0000000-0000-4000-8000-000000000005','Al revisar una tabla de bandas salariales ficticia, observa que en un mismo nivel los hombres se ubican cerca del máximo y las mujeres cerca del mínimo. ¿Cuál es el paso más adecuado?','["Concluir que la tabla es neutral porque todos están dentro de la banda","Mover a todas las personas al punto medio sin análisis","Eliminar las bandas para evitar comparaciones","Verificar qué criterio explica la ubicación y corregir lo que no se justifique"]'::jsonb,3,'Estar dentro de la banda no garantiza equidad. Hay que conocer el criterio de ubicación (antigüedad, desempeño, certificaciones) y corregir diferencias sin justificación objetiva. Mover a todos sin análisis o eliminar bandas no atiende la causa.','Lectura de tabla salarial','alta',null),
('d0000000-0000-4000-8000-000000000005','Ante un informe que muestra inequidades en un componente variable y capacitación incompleta, ¿qué conducta refleja mejor el rol del directorio y del representante legal?','["Tomar nota y revisar el tema el año siguiente","Aprobar un plan con responsables y seguimiento, y asegurar la capacitación pendiente","Retirar del informe los datos que generan controversia","Delegar todo a Talento Humano sin pedir informes posteriores"]'::jsonb,1,'El directorio y el representante legal deben decidir con base en información completa, asignar recursos, dar seguimiento y garantizar la capacitación anual obligatoria, cuya falta se califica como infracción grave. Postergar, ocultar o delegar sin seguimiento contradice una cultura de cumplimiento.','Rol del directorio','alta','Acuerdo Ministerial MDT-2025-006 reformado por el Acuerdo Ministerial MTDH-2026-049');

insert into public.companies(id,legal_name,ruc,city,responsible_admin_name) values ('11111111-1111-4111-8111-111111111111','Petroandes Servicios S.A. (ficticia)','1790011223001','Quito','Gabriela Torres Ponce');
insert into public.company_registration_codes(company_id,code) values ('11111111-1111-4111-8111-111111111111','EMP-PETRO-2026');
insert into public.company_period_plans(company_id,period_year,planned_hours) values ('11111111-1111-4111-8111-111111111111',2026,20),('11111111-1111-4111-8111-111111111111',2025,40);

insert into public.companies(id,legal_name,ruc,city,responsible_admin_name) values ('22222222-2222-4222-8222-222222222222','Metalmecánica del Pichincha Cía. Ltda. (ficticia)','1790099887001','Sangolquí','Diego Almeida Ruiz');
insert into public.company_registration_codes(company_id,code) values ('22222222-2222-4222-8222-222222222222','EMP-METAL-2026');
insert into public.company_period_plans(company_id,period_year,planned_hours) values ('22222222-2222-4222-8222-222222222222',2026,10),('22222222-2222-4222-8222-222222222222',2025,40);

insert into public.company_registration_codes(id,company_id,code,active,revoked_at,revoke_reason) values ('33333333-3333-4333-8333-333333333333','11111111-1111-4111-8111-111111111111','EMP-PETRO-REVOC',false,now(),'Código de prueba revocado');

insert into public.company_complaint_channels(company_id,name,description,contact,position) values
 ('11111111-1111-4111-8111-111111111111','Comité de ética (dato ficticio de prueba)','Recepción confidencial de denuncias de discriminación, violencia y acoso laboral.','etica@petroandes-ficticia.test',1),
 ('11111111-1111-4111-8111-111111111111','Buzón físico confidencial (dato ficticio de prueba)','Ubicado junto a la garita de ingreso de la Planta Norte.',null,2);

insert into auth.users(instance_id,id,aud,role,email,encrypted_password,email_confirmed_at,raw_app_meta_data,raw_user_meta_data,created_at,updated_at,confirmation_token,recovery_token,email_change_token_new,email_change,email_change_token_current,phone_change,phone_change_token,reauthentication_token)
values ('00000000-0000-0000-0000-000000000000','aaaaaaaa-0000-4000-8000-000000000001','authenticated','authenticated','superadmin@higiasa-academy.test',extensions.crypt('Demo#Higiasa2026',extensions.gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now(),'','','','','','','','');
insert into auth.identities(id,user_id,provider_id,identity_data,provider,last_sign_in_at,created_at,updated_at)
values (gen_random_uuid(),'aaaaaaaa-0000-4000-8000-000000000001','aaaaaaaa-0000-4000-8000-000000000001','{"sub":"aaaaaaaa-0000-4000-8000-000000000001","email":"superadmin@higiasa-academy.test","email_verified":true}'::jsonb,'email',now(),now(),now());
insert into public.profiles(id,first_names,last_names,id_type,id_number,email,platform_role) values ('aaaaaaaa-0000-4000-8000-000000000001','Sofía','Mena Andrade','cedula','1751871094','superadmin@higiasa-academy.test','superadmin');
insert into public.privacy_acceptances(user_id,notice_id,version) select 'aaaaaaaa-0000-4000-8000-000000000001',id,version from public.privacy_notices where is_current;
insert into public.privacy_consents(user_id,company_id,notice_id,notice_version,notice_hash,scope,granted,granted_at,source)
select 'aaaaaaaa-0000-4000-8000-000000000001',null,id,version,public.privacy_notice_hash(id),'informacion_obligatoria',true,now(),'registro' from public.privacy_notices where is_current;

insert into auth.users(instance_id,id,aud,role,email,encrypted_password,email_confirmed_at,raw_app_meta_data,raw_user_meta_data,created_at,updated_at,confirmation_token,recovery_token,email_change_token_new,email_change,email_change_token_current,phone_change,phone_change_token,reauthentication_token)
values ('00000000-0000-0000-0000-000000000000','aaaaaaaa-0000-4000-8000-000000000002','authenticated','authenticated','admin.petroandes@higiasa-academy.test',extensions.crypt('Demo#Higiasa2026',extensions.gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now(),'','','','','','','','');
insert into auth.identities(id,user_id,provider_id,identity_data,provider,last_sign_in_at,created_at,updated_at)
values (gen_random_uuid(),'aaaaaaaa-0000-4000-8000-000000000002','aaaaaaaa-0000-4000-8000-000000000002','{"sub":"aaaaaaaa-0000-4000-8000-000000000002","email":"admin.petroandes@higiasa-academy.test","email_verified":true}'::jsonb,'email',now(),now(),now());
insert into public.profiles(id,first_names,last_names,id_type,id_number,email,platform_role) values ('aaaaaaaa-0000-4000-8000-000000000002','Gabriela','Torres Ponce','cedula','1701950287','admin.petroandes@higiasa-academy.test','usuario');
insert into public.privacy_acceptances(user_id,notice_id,version) select 'aaaaaaaa-0000-4000-8000-000000000002',id,version from public.privacy_notices where is_current;
insert into public.privacy_consents(user_id,company_id,notice_id,notice_version,notice_hash,scope,granted,granted_at,source)
select 'aaaaaaaa-0000-4000-8000-000000000002','11111111-1111-4111-8111-111111111111',id,version,public.privacy_notice_hash(id),'informacion_obligatoria',true,now(),'registro' from public.privacy_notices where is_current;

insert into auth.users(instance_id,id,aud,role,email,encrypted_password,email_confirmed_at,raw_app_meta_data,raw_user_meta_data,created_at,updated_at,confirmation_token,recovery_token,email_change_token_new,email_change,email_change_token_current,phone_change,phone_change_token,reauthentication_token)
values ('00000000-0000-0000-0000-000000000000','aaaaaaaa-0000-4000-8000-000000000003','authenticated','authenticated','admin.metalmecanica@higiasa-academy.test',extensions.crypt('Demo#Higiasa2026',extensions.gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now(),'','','','','','','','');
insert into auth.identities(id,user_id,provider_id,identity_data,provider,last_sign_in_at,created_at,updated_at)
values (gen_random_uuid(),'aaaaaaaa-0000-4000-8000-000000000003','aaaaaaaa-0000-4000-8000-000000000003','{"sub":"aaaaaaaa-0000-4000-8000-000000000003","email":"admin.metalmecanica@higiasa-academy.test","email_verified":true}'::jsonb,'email',now(),now(),now());
insert into public.profiles(id,first_names,last_names,id_type,id_number,email,platform_role) values ('aaaaaaaa-0000-4000-8000-000000000003','Diego','Almeida Ruiz','cedula','1712029477','admin.metalmecanica@higiasa-academy.test','usuario');
insert into public.privacy_acceptances(user_id,notice_id,version) select 'aaaaaaaa-0000-4000-8000-000000000003',id,version from public.privacy_notices where is_current;
insert into public.privacy_consents(user_id,company_id,notice_id,notice_version,notice_hash,scope,granted,granted_at,source)
select 'aaaaaaaa-0000-4000-8000-000000000003','22222222-2222-4222-8222-222222222222',id,version,public.privacy_notice_hash(id),'informacion_obligatoria',true,now(),'registro' from public.privacy_notices where is_current;

insert into auth.users(instance_id,id,aud,role,email,encrypted_password,email_confirmed_at,raw_app_meta_data,raw_user_meta_data,created_at,updated_at,confirmation_token,recovery_token,email_change_token_new,email_change,email_change_token_current,phone_change,phone_change_token,reauthentication_token)
values ('00000000-0000-0000-0000-000000000000','aaaaaaaa-0000-4000-8000-000000000101','authenticated','authenticated','participante1@higiasa-academy.test',extensions.crypt('Demo#Higiasa2026',extensions.gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now(),'','','','','','','','');
insert into auth.identities(id,user_id,provider_id,identity_data,provider,last_sign_in_at,created_at,updated_at)
values (gen_random_uuid(),'aaaaaaaa-0000-4000-8000-000000000101','aaaaaaaa-0000-4000-8000-000000000101','{"sub":"aaaaaaaa-0000-4000-8000-000000000101","email":"participante1@higiasa-academy.test","email_verified":true}'::jsonb,'email',now(),now(),now());
insert into public.profiles(id,first_names,last_names,id_type,id_number,email,platform_role) values ('aaaaaaaa-0000-4000-8000-000000000101','Andrea','Villacís Mora','cedula','1737917193','participante1@higiasa-academy.test','usuario');
insert into public.privacy_acceptances(user_id,notice_id,version) select 'aaaaaaaa-0000-4000-8000-000000000101',id,version from public.privacy_notices where is_current;
insert into public.privacy_consents(user_id,company_id,notice_id,notice_version,notice_hash,scope,granted,granted_at,source)
select 'aaaaaaaa-0000-4000-8000-000000000101','11111111-1111-4111-8111-111111111111',id,version,public.privacy_notice_hash(id),'informacion_obligatoria',true,now(),'registro' from public.privacy_notices where is_current;
insert into public.privacy_consents(user_id,company_id,notice_id,notice_version,notice_hash,scope,granted,granted_at,source)
select 'aaaaaaaa-0000-4000-8000-000000000101','11111111-1111-4111-8111-111111111111',id,version,public.privacy_notice_hash(id),'dato_sexo',true,now(),'registro' from public.privacy_notices where is_current;

insert into auth.users(instance_id,id,aud,role,email,encrypted_password,email_confirmed_at,raw_app_meta_data,raw_user_meta_data,created_at,updated_at,confirmation_token,recovery_token,email_change_token_new,email_change,email_change_token_current,phone_change,phone_change_token,reauthentication_token)
values ('00000000-0000-0000-0000-000000000000','aaaaaaaa-0000-4000-8000-000000000102','authenticated','authenticated','participante2@higiasa-academy.test',extensions.crypt('Demo#Higiasa2026',extensions.gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now(),'','','','','','','','');
insert into auth.identities(id,user_id,provider_id,identity_data,provider,last_sign_in_at,created_at,updated_at)
values (gen_random_uuid(),'aaaaaaaa-0000-4000-8000-000000000102','aaaaaaaa-0000-4000-8000-000000000102','{"sub":"aaaaaaaa-0000-4000-8000-000000000102","email":"participante2@higiasa-academy.test","email_verified":true}'::jsonb,'email',now(),now(),now());
insert into public.profiles(id,first_names,last_names,id_type,id_number,email,platform_role) values ('aaaaaaaa-0000-4000-8000-000000000102','Carlos','Guamán Tapia','cedula','1747996385','participante2@higiasa-academy.test','usuario');
insert into public.privacy_acceptances(user_id,notice_id,version) select 'aaaaaaaa-0000-4000-8000-000000000102',id,version from public.privacy_notices where is_current;
insert into public.privacy_consents(user_id,company_id,notice_id,notice_version,notice_hash,scope,granted,granted_at,source)
select 'aaaaaaaa-0000-4000-8000-000000000102','11111111-1111-4111-8111-111111111111',id,version,public.privacy_notice_hash(id),'informacion_obligatoria',true,now(),'registro' from public.privacy_notices where is_current;
insert into public.privacy_consents(user_id,company_id,notice_id,notice_version,notice_hash,scope,granted,granted_at,source)
select 'aaaaaaaa-0000-4000-8000-000000000102','11111111-1111-4111-8111-111111111111',id,version,public.privacy_notice_hash(id),'dato_sexo',true,now(),'registro' from public.privacy_notices where is_current;

insert into auth.users(instance_id,id,aud,role,email,encrypted_password,email_confirmed_at,raw_app_meta_data,raw_user_meta_data,created_at,updated_at,confirmation_token,recovery_token,email_change_token_new,email_change,email_change_token_current,phone_change,phone_change_token,reauthentication_token)
values ('00000000-0000-0000-0000-000000000000','aaaaaaaa-0000-4000-8000-000000000103','authenticated','authenticated','participante3@higiasa-academy.test',extensions.crypt('Demo#Higiasa2026',extensions.gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now(),'','','','','','','','');
insert into auth.identities(id,user_id,provider_id,identity_data,provider,last_sign_in_at,created_at,updated_at)
values (gen_random_uuid(),'aaaaaaaa-0000-4000-8000-000000000103','aaaaaaaa-0000-4000-8000-000000000103','{"sub":"aaaaaaaa-0000-4000-8000-000000000103","email":"participante3@higiasa-academy.test","email_verified":true}'::jsonb,'email',now(),now(),now());
insert into public.profiles(id,first_names,last_names,id_type,id_number,email,platform_role) values ('aaaaaaaa-0000-4000-8000-000000000103','María José','Cevallos Ruiz','cedula','1758075574','participante3@higiasa-academy.test','usuario');
insert into public.privacy_acceptances(user_id,notice_id,version) select 'aaaaaaaa-0000-4000-8000-000000000103',id,version from public.privacy_notices where is_current;
insert into public.privacy_consents(user_id,company_id,notice_id,notice_version,notice_hash,scope,granted,granted_at,source)
select 'aaaaaaaa-0000-4000-8000-000000000103','11111111-1111-4111-8111-111111111111',id,version,public.privacy_notice_hash(id),'informacion_obligatoria',true,now(),'registro' from public.privacy_notices where is_current;
insert into public.privacy_consents(user_id,company_id,notice_id,notice_version,notice_hash,scope,granted,granted_at,source)
select 'aaaaaaaa-0000-4000-8000-000000000103','11111111-1111-4111-8111-111111111111',id,version,public.privacy_notice_hash(id),'dato_sexo',true,now(),'registro' from public.privacy_notices where is_current;

insert into auth.users(instance_id,id,aud,role,email,encrypted_password,email_confirmed_at,raw_app_meta_data,raw_user_meta_data,created_at,updated_at,confirmation_token,recovery_token,email_change_token_new,email_change,email_change_token_current,phone_change,phone_change_token,reauthentication_token)
values ('00000000-0000-0000-0000-000000000000','aaaaaaaa-0000-4000-8000-000000000104','authenticated','authenticated','participante4@higiasa-academy.test',extensions.crypt('Demo#Higiasa2026',extensions.gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now(),'','','','','','','','');
insert into auth.identities(id,user_id,provider_id,identity_data,provider,last_sign_in_at,created_at,updated_at)
values (gen_random_uuid(),'aaaaaaaa-0000-4000-8000-000000000104','aaaaaaaa-0000-4000-8000-000000000104','{"sub":"aaaaaaaa-0000-4000-8000-000000000104","email":"participante4@higiasa-academy.test","email_verified":true}'::jsonb,'email',now(),now(),now());
insert into public.profiles(id,first_names,last_names,id_type,id_number,email,platform_role) values ('aaaaaaaa-0000-4000-8000-000000000104','Jorge','Paredes León','cedula','1708154768','participante4@higiasa-academy.test','usuario');
insert into public.privacy_acceptances(user_id,notice_id,version) select 'aaaaaaaa-0000-4000-8000-000000000104',id,version from public.privacy_notices where is_current;
insert into public.privacy_consents(user_id,company_id,notice_id,notice_version,notice_hash,scope,granted,granted_at,source)
select 'aaaaaaaa-0000-4000-8000-000000000104','11111111-1111-4111-8111-111111111111',id,version,public.privacy_notice_hash(id),'informacion_obligatoria',true,now(),'registro' from public.privacy_notices where is_current;
insert into public.privacy_consents(user_id,company_id,notice_id,notice_version,notice_hash,scope,granted,granted_at,source)
select 'aaaaaaaa-0000-4000-8000-000000000104','11111111-1111-4111-8111-111111111111',id,version,public.privacy_notice_hash(id),'dato_sexo',true,now(),'registro' from public.privacy_notices where is_current;

insert into auth.users(instance_id,id,aud,role,email,encrypted_password,email_confirmed_at,raw_app_meta_data,raw_user_meta_data,created_at,updated_at,confirmation_token,recovery_token,email_change_token_new,email_change,email_change_token_current,phone_change,phone_change_token,reauthentication_token)
values ('00000000-0000-0000-0000-000000000000','aaaaaaaa-0000-4000-8000-000000000105','authenticated','authenticated','participante5@higiasa-academy.test',extensions.crypt('Demo#Higiasa2026',extensions.gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now(),'','','','','','','','');
insert into auth.identities(id,user_id,provider_id,identity_data,provider,last_sign_in_at,created_at,updated_at)
values (gen_random_uuid(),'aaaaaaaa-0000-4000-8000-000000000105','aaaaaaaa-0000-4000-8000-000000000105','{"sub":"aaaaaaaa-0000-4000-8000-000000000105","email":"participante5@higiasa-academy.test","email_verified":true}'::jsonb,'email',now(),now(),now());
insert into public.profiles(id,first_names,last_names,id_type,id_number,email,platform_role) values ('aaaaaaaa-0000-4000-8000-000000000105','Lucía','Chiriboga Vela','cedula','1718233958','participante5@higiasa-academy.test','usuario');
insert into public.privacy_acceptances(user_id,notice_id,version) select 'aaaaaaaa-0000-4000-8000-000000000105',id,version from public.privacy_notices where is_current;
insert into public.privacy_consents(user_id,company_id,notice_id,notice_version,notice_hash,scope,granted,granted_at,source)
select 'aaaaaaaa-0000-4000-8000-000000000105','11111111-1111-4111-8111-111111111111',id,version,public.privacy_notice_hash(id),'informacion_obligatoria',true,now(),'registro' from public.privacy_notices where is_current;

insert into auth.users(instance_id,id,aud,role,email,encrypted_password,email_confirmed_at,raw_app_meta_data,raw_user_meta_data,created_at,updated_at,confirmation_token,recovery_token,email_change_token_new,email_change,email_change_token_current,phone_change,phone_change_token,reauthentication_token)
values ('00000000-0000-0000-0000-000000000000','aaaaaaaa-0000-4000-8000-000000000106','authenticated','authenticated','participante6@higiasa-academy.test',extensions.crypt('Demo#Higiasa2026',extensions.gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now(),'','','','','','','','');
insert into auth.identities(id,user_id,provider_id,identity_data,provider,last_sign_in_at,created_at,updated_at)
values (gen_random_uuid(),'aaaaaaaa-0000-4000-8000-000000000106','aaaaaaaa-0000-4000-8000-000000000106','{"sub":"aaaaaaaa-0000-4000-8000-000000000106","email":"participante6@higiasa-academy.test","email_verified":true}'::jsonb,'email',now(),now(),now());
insert into public.profiles(id,first_names,last_names,id_type,id_number,email,platform_role) values ('aaaaaaaa-0000-4000-8000-000000000106','Pedro','Salazar Ortiz','cedula','1728313147','participante6@higiasa-academy.test','usuario');
insert into public.privacy_acceptances(user_id,notice_id,version) select 'aaaaaaaa-0000-4000-8000-000000000106',id,version from public.privacy_notices where is_current;
insert into public.privacy_consents(user_id,company_id,notice_id,notice_version,notice_hash,scope,granted,granted_at,source)
select 'aaaaaaaa-0000-4000-8000-000000000106','11111111-1111-4111-8111-111111111111',id,version,public.privacy_notice_hash(id),'informacion_obligatoria',true,now(),'registro' from public.privacy_notices where is_current;
insert into public.privacy_consents(user_id,company_id,notice_id,notice_version,notice_hash,scope,granted,granted_at,source)
select 'aaaaaaaa-0000-4000-8000-000000000106','11111111-1111-4111-8111-111111111111',id,version,public.privacy_notice_hash(id),'dato_sexo',true,now(),'registro' from public.privacy_notices where is_current;

insert into auth.users(instance_id,id,aud,role,email,encrypted_password,email_confirmed_at,raw_app_meta_data,raw_user_meta_data,created_at,updated_at,confirmation_token,recovery_token,email_change_token_new,email_change,email_change_token_current,phone_change,phone_change_token,reauthentication_token)
values ('00000000-0000-0000-0000-000000000000','aaaaaaaa-0000-4000-8000-000000000107','authenticated','authenticated','participante7@higiasa-academy.test',extensions.crypt('Demo#Higiasa2026',extensions.gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now(),'','','','','','','','');
insert into auth.identities(id,user_id,provider_id,identity_data,provider,last_sign_in_at,created_at,updated_at)
values (gen_random_uuid(),'aaaaaaaa-0000-4000-8000-000000000107','aaaaaaaa-0000-4000-8000-000000000107','{"sub":"aaaaaaaa-0000-4000-8000-000000000107","email":"participante7@higiasa-academy.test","email_verified":true}'::jsonb,'email',now(),now(),now());
insert into public.profiles(id,first_names,last_names,id_type,id_number,email,platform_role) values ('aaaaaaaa-0000-4000-8000-000000000107','Verónica','Ayala Benítez','cedula','1738392339','participante7@higiasa-academy.test','usuario');
insert into public.privacy_acceptances(user_id,notice_id,version) select 'aaaaaaaa-0000-4000-8000-000000000107',id,version from public.privacy_notices where is_current;
insert into public.privacy_consents(user_id,company_id,notice_id,notice_version,notice_hash,scope,granted,granted_at,source)
select 'aaaaaaaa-0000-4000-8000-000000000107','22222222-2222-4222-8222-222222222222',id,version,public.privacy_notice_hash(id),'informacion_obligatoria',true,now(),'registro' from public.privacy_notices where is_current;
insert into public.privacy_consents(user_id,company_id,notice_id,notice_version,notice_hash,scope,granted,granted_at,source)
select 'aaaaaaaa-0000-4000-8000-000000000107','22222222-2222-4222-8222-222222222222',id,version,public.privacy_notice_hash(id),'dato_sexo',true,now(),'registro' from public.privacy_notices where is_current;

insert into auth.users(instance_id,id,aud,role,email,encrypted_password,email_confirmed_at,raw_app_meta_data,raw_user_meta_data,created_at,updated_at,confirmation_token,recovery_token,email_change_token_new,email_change,email_change_token_current,phone_change,phone_change_token,reauthentication_token)
values ('00000000-0000-0000-0000-000000000000','aaaaaaaa-0000-4000-8000-000000000108','authenticated','authenticated','participante8@higiasa-academy.test',extensions.crypt('Demo#Higiasa2026',extensions.gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now(),'','','','','','','','');
insert into auth.identities(id,user_id,provider_id,identity_data,provider,last_sign_in_at,created_at,updated_at)
values (gen_random_uuid(),'aaaaaaaa-0000-4000-8000-000000000108','aaaaaaaa-0000-4000-8000-000000000108','{"sub":"aaaaaaaa-0000-4000-8000-000000000108","email":"participante8@higiasa-academy.test","email_verified":true}'::jsonb,'email',now(),now(),now());
insert into public.profiles(id,first_names,last_names,id_type,id_number,email,platform_role) values ('aaaaaaaa-0000-4000-8000-000000000108','Luis','Quishpe Caiza','cedula','1748471529','participante8@higiasa-academy.test','usuario');
insert into public.privacy_acceptances(user_id,notice_id,version) select 'aaaaaaaa-0000-4000-8000-000000000108',id,version from public.privacy_notices where is_current;
insert into public.privacy_consents(user_id,company_id,notice_id,notice_version,notice_hash,scope,granted,granted_at,source)
select 'aaaaaaaa-0000-4000-8000-000000000108','22222222-2222-4222-8222-222222222222',id,version,public.privacy_notice_hash(id),'informacion_obligatoria',true,now(),'registro' from public.privacy_notices where is_current;
insert into public.privacy_consents(user_id,company_id,notice_id,notice_version,notice_hash,scope,granted,granted_at,source)
select 'aaaaaaaa-0000-4000-8000-000000000108','22222222-2222-4222-8222-222222222222',id,version,public.privacy_notice_hash(id),'dato_sexo',true,now(),'registro' from public.privacy_notices where is_current;

insert into auth.users(instance_id,id,aud,role,email,encrypted_password,email_confirmed_at,raw_app_meta_data,raw_user_meta_data,created_at,updated_at,confirmation_token,recovery_token,email_change_token_new,email_change,email_change_token_current,phone_change,phone_change_token,reauthentication_token)
values ('00000000-0000-0000-0000-000000000000','aaaaaaaa-0000-4000-8000-000000000109','authenticated','authenticated','participante9@higiasa-academy.test',extensions.crypt('Demo#Higiasa2026',extensions.gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now(),'','','','','','','','');
insert into auth.identities(id,user_id,provider_id,identity_data,provider,last_sign_in_at,created_at,updated_at)
values (gen_random_uuid(),'aaaaaaaa-0000-4000-8000-000000000109','aaaaaaaa-0000-4000-8000-000000000109','{"sub":"aaaaaaaa-0000-4000-8000-000000000109","email":"participante9@higiasa-academy.test","email_verified":true}'::jsonb,'email',now(),now(),now());
insert into public.profiles(id,first_names,last_names,id_type,id_number,email,platform_role) values ('aaaaaaaa-0000-4000-8000-000000000109','Fernanda','Rivadeneira Paz','cedula','1758550717','participante9@higiasa-academy.test','usuario');
insert into public.privacy_acceptances(user_id,notice_id,version) select 'aaaaaaaa-0000-4000-8000-000000000109',id,version from public.privacy_notices where is_current;
insert into public.privacy_consents(user_id,company_id,notice_id,notice_version,notice_hash,scope,granted,granted_at,source)
select 'aaaaaaaa-0000-4000-8000-000000000109','22222222-2222-4222-8222-222222222222',id,version,public.privacy_notice_hash(id),'informacion_obligatoria',true,now(),'registro' from public.privacy_notices where is_current;
insert into public.privacy_consents(user_id,company_id,notice_id,notice_version,notice_hash,scope,granted,granted_at,source)
select 'aaaaaaaa-0000-4000-8000-000000000109','22222222-2222-4222-8222-222222222222',id,version,public.privacy_notice_hash(id),'dato_sexo',true,now(),'registro' from public.privacy_notices where is_current;

insert into auth.users(instance_id,id,aud,role,email,encrypted_password,email_confirmed_at,raw_app_meta_data,raw_user_meta_data,created_at,updated_at,confirmation_token,recovery_token,email_change_token_new,email_change,email_change_token_current,phone_change,phone_change_token,reauthentication_token)
values ('00000000-0000-0000-0000-000000000000','aaaaaaaa-0000-4000-8000-000000000110','authenticated','authenticated','participante10@higiasa-academy.test',extensions.crypt('Demo#Higiasa2026',extensions.gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now(),'','','','','','','','');
insert into auth.identities(id,user_id,provider_id,identity_data,provider,last_sign_in_at,created_at,updated_at)
values (gen_random_uuid(),'aaaaaaaa-0000-4000-8000-000000000110','aaaaaaaa-0000-4000-8000-000000000110','{"sub":"aaaaaaaa-0000-4000-8000-000000000110","email":"participante10@higiasa-academy.test","email_verified":true}'::jsonb,'email',now(),now(),now());
insert into public.profiles(id,first_names,last_names,id_type,id_number,email,platform_role) values ('aaaaaaaa-0000-4000-8000-000000000110','Ricardo','Endara Vinueza','cedula','1708629900','participante10@higiasa-academy.test','usuario');
insert into public.privacy_acceptances(user_id,notice_id,version) select 'aaaaaaaa-0000-4000-8000-000000000110',id,version from public.privacy_notices where is_current;
insert into public.privacy_consents(user_id,company_id,notice_id,notice_version,notice_hash,scope,granted,granted_at,source)
select 'aaaaaaaa-0000-4000-8000-000000000110','22222222-2222-4222-8222-222222222222',id,version,public.privacy_notice_hash(id),'informacion_obligatoria',true,now(),'registro' from public.privacy_notices where is_current;
insert into public.privacy_consents(user_id,company_id,notice_id,notice_version,notice_hash,scope,granted,granted_at,source)
select 'aaaaaaaa-0000-4000-8000-000000000110','22222222-2222-4222-8222-222222222222',id,version,public.privacy_notice_hash(id),'dato_sexo',true,now(),'registro' from public.privacy_notices where is_current;

insert into public.company_admins(company_id,user_id) values ('11111111-1111-4111-8111-111111111111','aaaaaaaa-0000-4000-8000-000000000002');

insert into public.company_admins(company_id,user_id) values ('22222222-2222-4222-8222-222222222222','aaaaaaaa-0000-4000-8000-000000000003');

insert into public.memberships(id,user_id,company_id,period_year,position,department,sex,condition,status,reviewed_by,reviewed_at)
values ('bbbbbbbb-0000-4000-8000-000000000001','aaaaaaaa-0000-4000-8000-000000000101','11111111-1111-4111-8111-111111111111',2026,'Supervisora de seguridad industrial','HSE','mujer','trabajador','aprobado','aaaaaaaa-0000-4000-8000-000000000002',now());

insert into public.memberships(id,user_id,company_id,period_year,position,department,sex,condition,status,reviewed_by,reviewed_at)
values ('bbbbbbbb-0000-4000-8000-000000000002','aaaaaaaa-0000-4000-8000-000000000102','11111111-1111-4111-8111-111111111111',2026,'Operador de planta','Operaciones','hombre','trabajador','aprobado','aaaaaaaa-0000-4000-8000-000000000002',now());

insert into public.memberships(id,user_id,company_id,period_year,position,department,sex,condition,status,reviewed_by,reviewed_at)
values ('bbbbbbbb-0000-4000-8000-000000000003','aaaaaaaa-0000-4000-8000-000000000103','11111111-1111-4111-8111-111111111111',2026,'Gerente General','Gerencia','mujer','representante_legal','aprobado','aaaaaaaa-0000-4000-8000-000000000002',now());

insert into public.memberships(id,user_id,company_id,period_year,position,department,sex,condition,status,reviewed_by,reviewed_at)
values ('bbbbbbbb-0000-4000-8000-000000000004','aaaaaaaa-0000-4000-8000-000000000104','11111111-1111-4111-8111-111111111111',2026,'Miembro del directorio','Directorio','hombre','directorio','aprobado','aaaaaaaa-0000-4000-8000-000000000002',now());

insert into public.memberships(id,user_id,company_id,period_year,position,department,sex,condition,status,reviewed_by,reviewed_at)
values ('bbbbbbbb-0000-4000-8000-000000000005','aaaaaaaa-0000-4000-8000-000000000105','11111111-1111-4111-8111-111111111111',2026,'Analista de nómina','Talento Humano',null,'trabajador','pendiente',null,null);

insert into public.memberships(id,user_id,company_id,period_year,position,department,sex,condition,status,reviewed_by,reviewed_at)
values ('bbbbbbbb-0000-4000-8000-000000000006','aaaaaaaa-0000-4000-8000-000000000106','11111111-1111-4111-8111-111111111111',2026,'Técnico de mantenimiento','Mantenimiento','hombre','trabajador','pendiente',null,null);

insert into public.memberships(id,user_id,company_id,period_year,position,department,sex,condition,status,reviewed_by,reviewed_at)
values ('bbbbbbbb-0000-4000-8000-000000000007','aaaaaaaa-0000-4000-8000-000000000107','22222222-2222-4222-8222-222222222222',2026,'Jefa de producción','Producción','mujer','trabajador','aprobado','aaaaaaaa-0000-4000-8000-000000000003',now());

insert into public.memberships(id,user_id,company_id,period_year,position,department,sex,condition,status,reviewed_by,reviewed_at)
values ('bbbbbbbb-0000-4000-8000-000000000008','aaaaaaaa-0000-4000-8000-000000000108','22222222-2222-4222-8222-222222222222',2026,'Soldador','Producción','hombre','trabajador','aprobado','aaaaaaaa-0000-4000-8000-000000000003',now());

insert into public.memberships(id,user_id,company_id,period_year,position,department,sex,condition,status,reviewed_by,reviewed_at)
values ('bbbbbbbb-0000-4000-8000-000000000009','aaaaaaaa-0000-4000-8000-000000000109','22222222-2222-4222-8222-222222222222',2026,'Presidenta del directorio','Directorio','prefiero_no_informar','directorio','aprobado','aaaaaaaa-0000-4000-8000-000000000003',now());

insert into public.memberships(id,user_id,company_id,period_year,position,department,sex,condition,status,reviewed_by,reviewed_at)
values ('bbbbbbbb-0000-4000-8000-000000000010','aaaaaaaa-0000-4000-8000-000000000110','22222222-2222-4222-8222-222222222222',2026,'Bodeguero','Logística','hombre','trabajador','pendiente',null,null);

commit;
