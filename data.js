/* Temario consolidado de las dos guías aportadas. Los capítulos se consignan por contenido, no por número. */
const BOOKS=[
 {id:'rou',author:'Rouvière y Delmas',title:'Anatomía humana',edition:'Tomo 1 · Cabeza y cuello',area:'Anatomía',color:'#207ca4',alternatives:'Gray para estudiantes · Netter · Norton · Testut-Latarjet · Chiapasco (anatomía quirúrgica)'},
 {id:'lang',author:'Sadler · Langman',title:'Embriología médica',edition:'Desarrollo craneofacial',area:'Embriología',color:'#8465c0',alternatives:'Moore · Embriología clínica'},
 {id:'gomez',author:'Gómez de Ferraris y Campos',title:'Histología, embriología e ingeniería tisular bucodental',edition:'Tejidos y desarrollo dental',area:'Histología',color:'#b46d8b',alternatives:'',},
 {id:'guy',author:'Guyton y Hall',title:'Tratado de fisiología médica',edition:'Fisiología y bioquímica',area:'Fisiología',color:'#368a83',alternatives:'Costanzo · Fisiología'},
 {id:'lie',author:'Liébana Ureña',title:'Microbiología oral',edition:'Infecciones e inmunología',area:'Microbiología',color:'#758d45',alternatives:''},
 {id:'good',author:'Goodman & Gilman',title:'Las bases farmacológicas de la terapéutica',edition:'Farmacología aplicada',area:'Farmacología',color:'#d08b3c',alternatives:'Espinosa Meléndez · Farmacología y terapéutica en odontología · Tripathi'},
 {id:'mal',author:'Stanley F. Malamed',title:'Manual de anestesia local',edition:'Anestesia odontológica',area:'Anestesia',color:'#af795d',alternatives:'Hupp · Cirugía oral y maxilofacial contemporánea'},
 {id:'white',author:'White y Pharoah',title:'Radiología oral: principios e interpretación',edition:'Imagenología oral',area:'Imagenología',color:'#5580aa',alternatives:'Koenig · Goaz · Urzúa · Hupp'},
 {id:'nev',author:'Neville y cols.',title:'Patología oral y maxilofacial',edition:'Patología bucal',area:'Patología',color:'#bb6374',alternatives:'Regezi · Raspall'},
 {id:'little',author:'Little y Falace',title:'Manejo odontológico del paciente médicamente comprometido',edition:'Medicina interna aplicada',area:'Medicina interna',color:'#4b9c80',alternatives:'Harrison · Castellanos · Laskin'},
 {id:'hupp',author:'Hupp, Ellis y Tucker',title:'Cirugía oral y maxilofacial contemporánea',edition:'Cirugía · Peterson',area:'Cirugía oral',color:'#327ca0',alternatives:'Gay Escoda y Berini · Chiapasco · Donado · López-Cedrún · Navarro Vila · Laskin'},
 {id:'fon',author:'Raymond J. Fonseca',title:'Oral and Maxillofacial Surgery',edition:'Trauma e infecciones complejas',area:'Cirugía maxilofacial',color:'#6253a0',alternatives:'Hupp · Gay Escoda'},
 {id:'atls',author:'American College of Surgeons',title:'ATLS · Soporte Vital Avanzado en Trauma',edition:'Evaluación inicial del trauma',area:'Trauma',color:'#447893',alternatives:''},
 {id:'practice',author:'Preparación complementaria',title:'Práctica, inglés y entrevista',edition:'UCE · UNAM',area:'Competencias',color:'#6c8397',alternatives:'Artículos científicos propios · material de práctica clínica'}
];
// id, libro, universidad (A=ambas, U=UCE, M=UNAM), lectura, alcance, preguntas (enunciado, respuesta, distractores, explicación)
const RAW=[
['a1','rou','A','Osteología craneofacial','Cráneo, fosas craneales, órbita, cavidad nasal, maxilar, mandíbula, contrafuertes y macizo facial.',[
['En la arquitectura del tercio medio facial, ¿qué contrafuerte se extiende desde la región canina del maxilar hacia el hueso frontal?','Nasomaxilar','Cigomaticomaxilar|Pterigomaxilar|Mandibular lateral','El contrafuerte nasomaxilar transmite cargas desde el sector anterior del maxilar hacia la región frontal.'],
['¿Qué estructura comunica la órbita con la fosa craneal media y transmite el nervio óptico?','Conducto óptico','Fisura orbitaria inferior|Foramen oval|Conducto mandibular','El conducto óptico transmite el II par y la arteria oftálmica.']]],
['a2','rou','A','Miología cervicofacial','Músculos de expresión facial, masticación, suprahioideos, infrahioideos y cuello.',[
['¿Cuál es el nervio motor principal de los músculos de la masticación?','División mandibular del trigémino (V3)','Facial (VII)|Hipogloso (XII)|Glosofaríngeo (IX)','Los músculos masticadores reciben fibras motoras de V3.'],
['¿Qué músculo eleva principalmente la mandíbula?','Masetero','Platisma|Buccinador|Digástrico','El masetero es un potente elevador mandibular.']]],
['a3','rou','A','Articulación temporomandibular','Cóndilo, fosa mandibular, eminencia, disco, cápsula, ligamentos y biomecánica.',[
['¿Qué tejido predomina en las superficies articulares de la ATM?','Fibrocartílago','Cartílago elástico|Cartílago hialino exclusivamente|Músculo liso','La ATM presenta superficies fibrosas/fibrocartilaginosas, a diferencia de muchas articulaciones sinoviales.'],
['¿Qué movimiento ocurre principalmente en el compartimento superior de la ATM?','Traslación','Rotación pura|Pronación|Supinación','La traslación ocurre principalmente entre disco y temporal.']]],
['a4','rou','A','Vascularización y linfáticos','Carótida externa y ramas maxilar, facial y lingual; venas, plexos y cadenas ganglionares.',[
['¿De qué sistema arterial procede la arteria maxilar?','Carótida externa','Carótida interna|Subclavia|Vertebral','La maxilar es una rama terminal de la carótida externa.'],
['¿A qué grupo drena frecuentemente el extremo anterior de la lengua?','Submentonianos','Preauriculares|Occipitales|Poplíteos','La punta de la lengua suele drenar al grupo submentoniano.']]],
['a5','rou','A','Pares craneales','Origen, trayecto y distribución de los 12 pares; énfasis V, VII, IX, X, XI y XII.',[
['¿Qué división del trigémino atraviesa el foramen oval?','V3','V1|V2|VII','El nervio mandibular sale por el foramen oval.'],
['¿Qué nervio inerva la mayor parte de la musculatura intrínseca de la lengua?','Hipogloso (XII)','Facial (VII)|Vago (X)|Óptico (II)','El hipogloso es motor de la mayoría de músculos linguales.']]],
['a6','rou','A','Topografía y glándulas salivales','Espacios aponeuróticos de cabeza y cuello, suelo oral, glándulas salivales y relaciones quirúrgicas.',[
['¿Dónde desemboca el conducto parotídeo?','Vestíbulo oral frente al segundo molar superior','Carúncula sublingual|Fosa tonsilar|Paladar duro','El conducto de Stenon atraviesa el buccinador y desemboca frente al segundo molar superior.'],
['¿Qué músculo separa principalmente los espacios sublingual y submandibular?','Milohioideo','Masetero|Temporal|Esternocleidomastoideo','El milohioideo constituye el diafragma muscular del suelo oral.']]],
['e1','lang','M','Desarrollo craneofacial','Arcos, bolsas y hendiduras faríngeas, formación de cara y paladar, fisuras labiopalatinas.',[
['¿De qué arco faríngeo derivan los músculos masticadores?','Primer arco','Segundo|Tercero|Cuarto','El primer arco se asocia al trigémino y musculatura masticadora.'],
['¿Qué procesos forman gran parte del paladar secundario?','Procesos palatinos laterales','Procesos mandibulares|Prominencias nasales laterales|Arcos segundo y tercero','Los procesos palatinos laterales se elevan y fusionan.']]],
['h1','gomez','M','Odontogénesis y tejidos dentarios','Estadios de desarrollo dental, esmalte, dentina, cemento, pulpa y periodonto.',[
['¿Qué células producen el esmalte?','Ameloblastos','Odontoblastos|Cementoblastos|Osteoclastos','Los ameloblastos derivan del epitelio dental y forman esmalte.'],
['¿Qué estructura origina la pulpa dental y los odontoblastos?','Papila dental','Folículo dental|Epitelio externo|Lámina vestibular','La papila dental da origen a dentina y pulpa.']]],
['h2','gomez','M','Histología oral y reparación','Mucosa, hueso alveolar, glándulas salivales, reparación ósea y cicatrización.',[
['¿Qué epitelio predomina en mucosa masticatoria?','Plano estratificado queratinizado o paraqueratinizado','Cilíndrico simple|Cúbico simple|Transicional','Encía y paladar duro soportan fricción y suelen presentar queratinización.'],
['¿Qué células participan en la resorción del hueso?','Osteoclastos','Osteoblastos|Ameloblastos|Fibroblastos','Los osteoclastos son células multinucleadas especializadas en resorción.']]],
['f1','guy','A','Fisiología celular y nerviosa','Transporte de membrana, potencial de acción, sinapsis, transmisión neuromuscular, vías del dolor y SNA.',[
['¿Qué ion entra predominantemente durante la fase ascendente del potencial de acción neuronal clásico?','Sodio','Potasio|Cloruro|Fosfato','La apertura de canales de sodio dependientes de voltaje causa despolarización.'],
['¿Qué neurotransmisor actúa en la unión neuromuscular esquelética?','Acetilcolina','Dopamina|Serotonina|GABA','La acetilcolina activa receptores nicotínicos de la placa motora.']]],
['f2','guy','A','Cardiovascular','Ciclo cardíaco, gasto cardíaco, regulación de presión arterial.',[
['¿Cómo se calcula el gasto cardíaco?','Frecuencia cardíaca × volumen sistólico','Presión arterial × frecuencia|Volumen sistólico / frecuencia|Resistencia × presión','El gasto representa el volumen bombeado por minuto.'],
['¿Qué receptores detectan cambios de presión arterial en el seno carotídeo?','Barorreceptores','Fotorreceptores|Nociceptores|Osmorreceptores','Los barorreceptores detectan cambios de distensión arterial.']]],
['f3','guy','A','Sangre y hemostasia','Hemostasia primaria, coagulación, fibrinólisis, grupos sanguíneos, TP, TTP, INR y plaquetas.',[
['¿Qué elemento participa principalmente en la hemostasia primaria?','Plaquetas','Eritrocitos|Eosinófilos|Linfocitos B','La adhesión y agregación plaquetaria forman el tapón primario.'],
['¿Qué prueba se asocia principalmente con la vía extrínseca y común?','Tiempo de protrombina (TP)','Tiempo de sangría|Hemoglobina|Recuento de neutrófilos','El TP explora la vía extrínseca y común de coagulación.']]],
['f4','guy','M','Respiración y equilibrio ácido-base','Intercambio gaseoso, ventilación, equilibrio ácido-base.',[
['¿Cuál es el principal mecanismo inmediato para compensar una acidosis metabólica?','Aumento de ventilación alveolar','Disminución de ventilación|Aumento del CO₂|Cese de filtración renal','La hiperventilación reduce la presión parcial de CO₂.'],
['¿Dónde ocurre la mayor parte del intercambio gaseoso pulmonar?','Alvéolos','Tráquea|Bronquios principales|Pleura','La membrana alveolocapilar permite difusión de gases.']]],
['f5','guy','M','Endocrinología y metabolismo','Eje hipotálamo-hipófisis-suprarrenal, glucosa, calcio, fósforo y remodelado óseo.',[
['¿Qué hormona disminuye típicamente la glucemia?','Insulina','Glucagón|Cortisol|Adrenalina','La insulina facilita captación y almacenamiento de glucosa.'],
['¿Qué hormona aumenta el calcio sérico mediante múltiples mecanismos?','Parathormona','Insulina|Aldosterona|Melatonina','La PTH participa en la regulación del calcio.']]],
['m1','lie','M','Microbiota e infección odontogénica','Microbiota normal y patógena, infecciones mixtas, aerobios y anaerobios.',[
['¿Cómo se caracteriza habitualmente la microbiología de una infección odontogénica profunda?','Polimicrobiana','Siempre viral|Siempre monomicrobiana|Siempre fúngica','Las infecciones odontogénicas suelen involucrar flora mixta.'],
['¿Qué significa anaerobio estricto?','No tolera oxígeno molecular para crecer','Depende del oxígeno|Se reproduce solo en sangre|Es un virus','Los anaerobios estrictos se desarrollan en ausencia de oxígeno.']]],
['m2','lie','M','Inmunología e inflamación','Inmunidad innata/adaptativa, hipersensibilidad, anafilaxia e inflamación aguda y crónica.',[
['¿Qué células predominan típicamente en la inflamación bacteriana aguda?','Neutrófilos','Eritrocitos|Melanocitos|Osteoblastos','Los neutrófilos son efectores tempranos de la respuesta inflamatoria aguda.'],
['¿Qué tipo de hipersensibilidad corresponde a la anafilaxia clásica mediada por IgE?','Tipo I','Tipo II|Tipo III|Tipo IV','La reacción inmediata IgE-mediada es tipo I.']]],
['m3','lie','A','Esterilización y control de infecciones','Desinfección, antisepsia, esterilización, bioseguridad y control de infección.',[
['¿Qué proceso elimina todas las formas viables de microorganismos, incluidas esporas bacterianas?','Esterilización','Limpieza|Antisepsia|Desinfección de bajo nivel','La esterilización busca eliminar todas las formas viables.'],
['¿Qué variable del autoclave se combina con tiempo y vapor saturado para esterilizar?','Temperatura','Color del instrumental|Iluminación|pH del metal','El vapor saturado a temperatura adecuada durante un tiempo validado permite esterilizar.']]],
['p1','good','M','Farmacocinética y farmacodinamia','Absorción, distribución, metabolismo, excreción, efectos y receptores.',[
['¿Qué describe la farmacocinética?','Lo que el organismo hace al fármaco','Lo que el fármaco hace al organismo|El diagnóstico radiológico|La anatomía de receptores exclusivamente','Incluye absorción, distribución, metabolismo y eliminación.'],
['¿Qué concepto expresa la concentración necesaria para lograr un efecto determinado?','Potencia','Eficacia máxima|Biodisponibilidad absoluta exclusivamente|Semivida','La potencia se relaciona con la dosis o concentración que produce un efecto.']]],
['p2','good','A','Dolor y analgésicos','Vías del dolor, AINEs, opioides y corticosteroides: mecanismos, indicaciones, dosis y efectos adversos (consultar edición).',[
['¿Cuál es el mecanismo principal de los AINEs clásicos?','Inhibición de ciclooxigenasas','Activación de receptores nicotínicos|Bloqueo de receptores H1 únicamente|Inhibición de pared bacteriana','La inhibición de COX reduce la síntesis de prostaglandinas.'],
['¿Con qué receptor se relaciona gran parte de la analgesia de opioides clásicos?','Receptor μ opioide','Receptor de insulina|Receptor nicotínico|Receptor de aldosterona','El receptor μ participa en analgesia y otros efectos de opioides.']]],
['p3','good','A','Antimicrobianos y prescripción','Betalactámicos, inhibidores, macrólidos, lincosamidas, cefalosporinas, metronidazol, quinolonas e interacciones. Profilaxis según guías vigentes.',[
['¿Cuál es el mecanismo de acción de los betalactámicos?','Interferencia en síntesis de pared bacteriana','Inhibición de COX|Bloqueo de canal de sodio neuronal|Agonismo opioide','Los betalactámicos actúan sobre proteínas de unión a penicilina.'],
['¿Por qué es importante estudiar interacciones antes de prescribir?','Pueden modificar eficacia o toxicidad','Siempre eliminan efectos adversos|No existen entre medicamentos dentales|Solo afectan suplementos','Las interacciones pueden alterar exposición y respuesta farmacológica.']]],
['n1','mal','A','Farmacología de anestésicos locales','Amidas y ésteres, mecanismo, vasoconstrictores, propiedades y límites de dosis según libro.',[
['¿Qué canales bloquean principalmente los anestésicos locales?','Canales de sodio dependientes de voltaje','Canales de cloruro exclusivamente|Receptores de insulina|Canales de calcio intestinales exclusivamente','Bloquean la propagación del potencial de acción.'],
['¿Cuál de los siguientes pertenece al grupo amida?','Lidocaína','Procaína|Benzocaína|Tetracaína','La lidocaína es un anestésico local tipo amida.']]],
['n2','mal','A','Técnicas y complicaciones anestésicas','Bloqueos, infiltración, anatomía aplicada, complicaciones locales y toxicidad sistémica.',[
['¿Qué nervio se busca bloquear en la técnica mandibular convencional?','Alveolar inferior','Infraorbitario|Facial troncal|Hipogloso','El nervio alveolar inferior entra en el foramen mandibular e inerva dientes inferiores.'],
['¿Cuál es una finalidad de aspirar antes de depositar anestésico cuando corresponde?','Detectar posible ubicación intravascular','Aumentar la acidez|Medir presión arterial|Eliminar toda toxicidad','La aspiración ayuda a detectar inyección intravascular potencial; no sustituye medidas de seguridad.']]],
['i1','white','A','Física radiológica y radioprotección','Rayos X, formación de la imagen, radiobiología y radioprotección.',[
['¿Qué principio guía la solicitud de una exposición radiográfica?','Justificación y optimización','Exposición máxima sistemática|Exposición sin indicación|Repetición de rutina','La imagen debe aportar beneficio clínico y optimizarse la exposición.'],
['¿Qué tejido suele ser más radiopaco en una imagen dental?','Esmalte','Pulpa|Aire|Tejido adiposo','El esmalte mineralizado atenúa más el haz.']]],
['i2','white','A','Interpretación radiográfica','Periapical, oclusal, panorámica, Waters, Caldwell y Towne; anatomía normal y patológica.',[
['¿Qué imagen muestra de forma global ambos maxilares y las arcadas?','Panorámica','Bitewing localizada|Radiografía de mano|Ecografía','La panorámica permite una visión general de los maxilares.'],
['¿Por qué conviene reconocer estructuras anatómicas normales?','Evita confundir variantes o superposiciones con patología','Elimina la necesidad de historia clínica|Confirma cualquier tumor|Hace innecesaria toda otra imagen','El conocimiento de normalidad es base del diagnóstico radiológico.']]],
['i3','white','A','CBCT y tomografía médica','Cortes axiales, coronales, sagitales, reconstrucción tridimensional y ventanas.',[
['¿Qué plano divide el cuerpo en porciones superior e inferior?','Axial','Coronal|Sagital|Oblicuo exclusivamente','El plano axial es transversal.'],
['¿Qué modalidad es especialmente útil para detalles óseos dentomaxilofaciales tridimensionales?','CBCT','Fotografía convencional|Electrocardiograma|Espirometría','La CBCT permite valorar estructuras óseas en tres dimensiones.']]],
['t1','nev','A','Lesiones de tejidos blandos','Lesiones reactivas, infecciosas, inmunológicas, potencialmente malignas y carcinoma escamoso.',[
['¿Qué hallazgo histológico define el carcinoma escamocelular invasivo?','Invasión del estroma por células epiteliales malignas','Epitelio íntegro sin atipia|Edema aislado|Aumento de saliva','La invasión a través de la membrana basal distingue carcinoma invasivo.'],
['¿Qué término describe una lesión oral traumática de tejido fibroso reactivo?','Fibroma irritativo','Ameloblastoma|Odontoma|Quiste dentígero','El fibroma irritativo es una hiperplasia fibrosa reactiva.']]],
['t2','nev','A','Lesiones óseas y quistes','Lesiones radiolúcidas, radiopacas y mixtas; quistes odontogénicos y no odontogénicos, clínica e histología.',[
['¿Qué quiste se asocia típicamente a la corona de un diente no erupcionado?','Quiste dentígero','Quiste radicular|Quiste nasopalatino|Quiste epidermoide','El quiste dentígero se relaciona con la corona de un diente incluido.'],
['¿Qué quiste inflamatorio se asocia con frecuencia al ápice de un diente no vital?','Quiste radicular','Quiste dentígero|Mucocele|Ránula','El quiste radicular deriva de inflamación apical crónica.']]],
['t3','nev','A','Tumores odontogénicos y lesiones fibro-óseas','Ameloblastoma, odontoma, mixoma, lesiones fibro-óseas, tumores benignos y malignos.',[
['¿Qué lesión odontogénica es típicamente un tumor epitelial benigno localmente agresivo?','Ameloblastoma','Mucocele|Fibroma irritativo|Sialolitiasis','El ameloblastoma suele mostrar comportamiento local invasivo.'],
['¿Qué lesión contiene tejidos dentarios maduros organizados o desorganizados?','Odontoma','Meningioma|Lipoma|Hemangioma','El odontoma está formado por tejidos dentarios.']]],
['t4','nev','M','Patología de glándulas salivales','Sialolitiasis, mucocele, ránula, adenoma pleomorfo y carcinoma mucoepidermoide.',[
['¿Qué término describe un mucocele del suelo de boca?','Ránula','Épulis|Odontoma|Leucoplasia','La ránula se origina habitualmente en relación con la glándula sublingual.'],
['¿Cuál es un tumor benigno salival común?','Adenoma pleomorfo','Carcinoma escamocelular|Osteosarcoma|Melanoma','El adenoma pleomorfo es un tumor benigno de glándulas salivales.']]],
['l1','little','A','Evaluación médica preoperatoria','Historia, exploración, signos vitales, laboratorio, clasificación ASA y riesgo.',[
['¿Qué describe ASA en el contexto preoperatorio?','Estado físico sistémico del paciente','Clasificación de terceros molares|Grado radiográfico de furca|Estadio histológico dental','ASA clasifica el estado físico antes de anestesia.'],
['¿Qué información es prioritaria en la anamnesis preoperatoria?','Enfermedades, medicación, alergias y antecedentes relevantes','Solo edad|Solo grupo sanguíneo|Solo profesión','La anamnesis permite identificar riesgos individuales.']]],
['l2','little','A','Hipertensión, cardiopatía y endocarditis','Hipertensión, cardiopatía isquémica, riesgo perioperatorio, profilaxis de endocarditis y guías vigentes.',[
['¿Qué factor es esencial al valorar si procede profilaxis de endocarditis?','Riesgo cardíaco específico y tipo de procedimiento según guía vigente','Toda extracción requiere profilaxis|Solo edad del paciente|Presión arterial aislada','La indicación depende de condiciones cardíacas y procedimientos definidos por guías.']]],
['l3','little','A','Diabetes y trastornos tiroideos','Glucemia, complicaciones perioperatorias, hipotiroidismo e hipertiroidismo; consideraciones según guías.',[
['¿Qué dato ayuda a valorar control glucémico de semanas a meses?','Hemoglobina glucosilada (HbA1c)','TP|Creatina cinasa|Grupo ABO','La HbA1c refleja la exposición promedio a glucosa en meses recientes.']]],
['l4','little','M','Nefropatía y hepatopatía','Implicaciones sistémicas, metabolismo y eliminación farmacológica y evaluación perioperatoria.',[
['¿Qué función suele estimarse mediante la tasa de filtración glomerular?','Función renal','Función tiroidea|Función pulmonar|Secreción salival','La TFG estima la capacidad de filtración renal.']]],
['l5','little','M','Anticoagulación y antiagregación','Control hemostático, riesgo hemorrágico y trombótico; manejo individualizado con guías.',[
['¿Qué prueba se usa habitualmente para vigilar el efecto de antagonistas de vitamina K?','INR','HbA1c|TSH|Bilirrubina','El INR estandariza el tiempo de protrombina, útil en ese contexto.']]],
['l6','little','M','MRONJ y osteorradionecrosis','Factores de riesgo, diagnóstico diferencial, prevención y consideraciones en pacientes con terapia ósea o radiación.',[
['¿Qué antecedente es esencial al estudiar osteorradionecrosis maxilar?','Radioterapia a región que incluye el hueso afectado','Tratamiento ortodóntico aislado|Alergia estacional|Miopía','La exposición a radiación en el área constituye un antecedente clave.']]],
['l7','little','M','Urgencias médicas','Síncope, hipoglucemia, crisis asmática, convulsión, crisis hipertensiva y soporte vital básico.',[
['¿Qué equipo permite identificar un ritmo desfibrilable y orientar la descarga en paro?','DEA','Tensiómetro manual|Oxímetro solamente|Estetoscopio','El desfibrilador externo automático analiza el ritmo.']]],
['s1','hupp','A','Preparación quirúrgica','Asepsia, antisepsia, preparación del campo, instrumental, lavado y vestimenta.',[
['¿Para qué se emplea una barrera estéril durante cirugía?','Mantener un campo protegido de contaminación','Reemplazar la esterilización|Suprimir el sangrado|Aumentar presión arterial','La barrera estéril ayuda a preservar el campo preparado.']]],
['s2','hupp','A','Tiempos operatorios y colgajos','Diéresis, incisión, colgajos, levantamiento mucoperióstico, osteotomía, odontosección, exéresis y sutura.',[
['¿Qué finalidad general tiene un colgajo mucoperióstico?','Facilitar acceso y preservar tejidos para reposición','Eliminar todo periostio definitivamente|Sustituir anestesia|Evitar cualquier incisión','Permite acceso quirúrgico con posibilidad de reposición y cierre.'],
['¿Qué significa síntesis en los tiempos operatorios?','Aproximación y cierre de tejidos','Sección ósea|Extracción dental|Anestesia','La síntesis comprende la aproximación de tejidos.']]],
['s3','hupp','A','Exodoncia simple y compleja','Técnicas, principios biomecánicos, accidentes y complicaciones intra y posoperatorias.',[
['¿Qué objetivo tiene la odontosección en una extracción compleja?','Facilitar la retirada en segmentos y reducir obstáculos','Eliminar toda necesidad de evaluación|Reemplazar toda irrigación|Aumentar traumatismo intencional','La división del diente puede facilitar la extracción conservadora.']]],
['s4','hupp','A','Dientes retenidos','Terceros molares, Pell y Gregory, Winter y caninos retenidos.',[
['¿Qué describe la clasificación de Winter en terceros molares?','Angulación del tercer molar respecto al segundo','Tamaño de quistes|Grado de lesión pulpar|Densidad ósea absoluta','Winter considera la angulación del diente retenido.'],
['¿Qué evalúa Pell y Gregory en terceros molares inferiores?','Relación con rama mandibular y profundidad','Solo angulación|Tipo histológico|Grado periodontal','Evalúa espacio disponible y profundidad.']]],
['s5','hupp','A','Complicaciones quirúrgicas','Hemorragia, alveolitis, comunicación bucosinusal, lesión nerviosa y complicaciones postoperatorias.',[
['¿Qué estructura anatómica es especialmente relevante en extracciones de molares superiores?','Seno maxilar','Seno cavernoso directamente|Conducto óptico|Fosa posterior','La proximidad de raíces al seno maxilar puede tener importancia quirúrgica.']]],
['s6','hupp','A','Cirugía preprotésica, implantes y biopsias','Tejidos blandos y duros, implantología inicial y biopsia incisional, excisional y por punción (UNAM).',[
['¿Qué distingue una biopsia incisional de una excisional?','La incisional toma una porción representativa','La incisional siempre elimina toda lesión|No obtiene tejido|Es exclusivamente radiográfica','La incisional obtiene parte representativa; la excisional busca retirar toda la lesión.']]],
['s7','hupp','A','Trauma dentoalveolar','Manejo inicial del trauma dentoalveolar y facial, evaluación, estructuras afectadas.',[
['¿Qué término describe la salida completa de un diente de su alvéolo?','Avulsión','Intrusión|Concusión|Subluxación','En la avulsión el diente sale totalmente del alvéolo.']]],
['c1','fon','A','Infecciones orocervicofaciales','Espacios primarios y secundarios, propagación, drenaje y valoración de hospitalización; angina de Ludwig, mediastinitis y seno cavernoso.',[
['¿Qué factor anatómico explica gran parte de la diseminación odontogénica a espacios faciales?','Relación de raíces, inserciones musculares y fascias','Color del diente|Forma de la corona exclusivamente|Cantidad de restauraciones','Las relaciones anatómicas guían la dirección de propagación.'],
['¿Qué región se afecta característicamente en la angina de Ludwig?','Espacios del suelo de boca','Únicamente paladar duro|Meato acústico externo|Articulación de rodilla','Es una infección profunda del suelo oral con relevancia para vía aérea.']]],
['c2','fon','M','Fracturas de cara','Mandibulares, cigomático-malares, orbitarias, nasales y Le Fort I, II y III.',[
['¿Qué patrón de Le Fort se describe habitualmente como piramidal?','Le Fort II','Le Fort I|Le Fort III|Fractura aislada nasal','Le Fort II presenta un patrón piramidal clásico.'],
['¿Qué estructura es relevante al valorar sensibilidad del labio inferior en trauma mandibular?','Nervio alveolar inferior/mentoniano','Nervio óptico|Nervio accesorio|Nervio olfatorio','Su trayecto se relaciona con mandíbula y sensibilidad del labio inferior.']]],
['c3','atls','M','Evaluación inicial del politrauma','ABCDE y manejo inicial de vía aérea en trauma facial.',[
['¿Qué representa la A del esquema ABCDE de evaluación inicial?','Vía aérea con protección cervical','Auscultación cardíaca exclusivamente|Anamnesis completa|Antibioticoterapia','La A se refiere a valorar vía aérea y protección cervical.']]],
['x1','practice','U','Habilidades clínicas prácticas','Diseño de colgajos, destreza, osteotomía, sutura y resolución de casos. Registrar prácticas en simuladores o contexto supervisado.',[
['Al evaluar un cierre quirúrgico, ¿qué principio es importante?','Aproximación adecuada sin tensión excesiva','Tensión máxima siempre|Ausencia de valoración tisular|Ignorar bordes','Una tensión excesiva puede comprometer los tejidos.']]],
['x2','practice','A','Inglés científico','Lectura crítica de artículos, metodología, resultados y conclusiones; vocabulario odontológico.',[
['In a randomized trial, what is the purpose of random allocation?','To reduce systematic allocation bias','To guarantee identical results|To eliminate all uncertainty|To replace informed consent','Randomization reduces systematic differences between groups in expectation.'],
['What does “confidence interval” refer to?','An interval estimate reflecting statistical uncertainty','A list of references|A clinical diagnosis|The study sample size itself','A confidence interval expresses uncertainty around an estimate under its assumptions.']]],
['x3','practice','U','Entrevista académica','Trayectoria, motivación, disponibilidad, experiencia rural y rotaciones hospitalarias.',[
['¿Qué debe priorizar una respuesta sobre tu experiencia clínica?','Ejemplo concreto, aprendizaje y reflexión honesta','Inventar procedimientos|Memorizar respuestas ajenas|Ocultar limitaciones','Las respuestas basadas en experiencias reales demuestran reflexión y responsabilidad.']]]
];
// Refuerzo aplicado y de razonamiento (original, no examen oficial).
const APPLIED=[
['a1','En una fractura que compromete el piso orbitario, ¿qué estructura ósea forma gran parte de ese piso?','Maxilar','Lámina perpendicular del etmoides|Porción petrosa temporal|Vómer','El maxilar constituye gran parte del piso orbitario.'],
['a2','Un paciente presenta dificultad para protruir la mandíbula después de una lesión muscular. ¿Qué músculo participa especialmente en ese movimiento?','Pterigoideo lateral','Digástrico posterior|Temporal posterior|Estilohioideo','La contracción bilateral del pterigoideo lateral contribuye a la protrusión.'],
['a3','En la apertura oral normal, ¿qué combinación de movimientos articulares es necesaria?','Rotación y traslación','Rotación y pronación|Traslación y supinación|Flexión aislada','La apertura combina rotación en el compartimento inferior y traslación en el superior.'],
['a4','La lesión traumática de una rama de la arteria maxilar en la profundidad de la mandíbula comprometería el territorio de cuál de estas ramas?','Arteria alveolar inferior','Arteria occipital|Arteria tiroidea superior|Arteria faríngea ascendente','La alveolar inferior nace de la maxilar y entra en el conducto mandibular.'],
['a5','Se encuentra pérdida sensitiva del labio superior y ala nasal después de una fractura del tercio medio. ¿Qué nervio es compatible con esta distribución?','Infraorbitario (V2)','Mentoniano (V3)|Lingual (V3)|Auriculotemporal (V3)','La distribución descrita corresponde al infraorbitario.'],
['a6','Una lesión del nervio lingual en el suelo oral altera principalmente la sensibilidad general de ¿qué territorio?','Dos tercios anteriores de la lengua','Tercio posterior de la lengua|Paladar blando|Pabellón auricular','El nervio lingual de V3 transmite sensibilidad general de los dos tercios anteriores.'],
['e1','Un defecto de fusión de procesos palatinos laterales puede provocar principalmente ¿qué alteración?','Fisura del paladar secundario','Agenesia mandibular aislada|Microdoncia generalizada|Anquilosis de ATM','La fusión de los procesos palatinos es fundamental en la formación del paladar secundario.'],
['h1','La vaina epitelial radicular de Hertwig participa de forma principal en ¿qué proceso?','Determinación de la forma y desarrollo radicular','Secreción de esmalte coronario maduro|Formación de la papila óptica|Queratinización gingival','La vaina guía la formación de la raíz e induce diferenciación de odontoblastos radiculares.'],
['h2','Después de una lesión ósea, ¿qué célula sintetiza principalmente matriz ósea nueva?','Osteoblasto','Osteoclasto|Odontoclasto|Ameloblasto','Los osteoblastos producen osteoide y participan en la mineralización.'],
['f1','Si se bloquean canales de sodio dependientes de voltaje de un axón sensitivo, ¿qué fenómeno se altera principalmente?','Propagación del potencial de acción','Síntesis de hemoglobina|Contracción del músculo liso vascular por mecanismos hormonales|Filtración glomerular','La despolarización propagada depende de la entrada de sodio por estos canales.'],
['f2','Una disminución marcada del volumen sistólico con frecuencia cardíaca constante produce ¿qué cambio inicial en el gasto cardíaco?','Disminución','Aumento proporcional|Permanece idéntico|Se convierte en presión de pulso','El gasto es el producto de frecuencia y volumen sistólico.'],
['f3','Un paciente presenta un recuento plaquetario reducido con TP normal. ¿Qué componente de la hemostasia puede estar más directamente comprometido?','Formación del tapón plaquetario primario','Síntesis eritrocitaria únicamente|Fibrinólisis exclusivamente|Transporte de oxígeno por hemoglobina','Las plaquetas son esenciales para la hemostasia primaria.'],
['f4','Si disminuye la ventilación alveolar sin cambiar la producción metabólica de CO₂, ¿qué tendencia se espera inicialmente?','Aumento de PaCO₂','Disminución de PaCO₂|Aumento inmediato del pH por pérdida de CO₂|Ausencia de cambio gaseoso','La hipoventilación reduce eliminación de CO₂.'],
['f5','¿Qué proceso es estimulado por el glucagón durante un ayuno?','Producción hepática de glucosa','Captación periférica de glucosa mediada por insulina|Síntesis de glucógeno como efecto principal|Secreción de parathormona directamente','El glucagón estimula glucogenólisis y gluconeogénesis hepáticas.'],
['m1','¿Por qué puede resultar limitada la interpretación de un cultivo superficial en una infección profunda?','Puede reflejar colonización y no toda la microbiota del foco','Todas las muestras superficiales son estériles|Siempre identifica anaerobios profundos|La flora oral nunca coloniza mucosas','Las muestras superficiales pueden no representar el foco profundo.'],
['m2','Un mecanismo dependiente de anticuerpos IgE sensibiliza mastocitos. ¿Qué evento explica muchos síntomas inmediatos tras reexposición?','Liberación de mediadores como histamina','Activación exclusiva de linfocitos citotóxicos tardíos|Inhibición de degranulación|Resorción ósea directa','La degranulación mastocitaria libera mediadores de respuesta inmediata.'],
['m3','Si un instrumental entra en contacto con tejido estéril, ¿qué característica debe garantizar el reprocesamiento antes de reutilizarlo?','Esterilidad mediante un proceso validado','Solo ausencia de suciedad visible|Solo desinfección de bajo nivel|Solo secado ambiental','Los instrumentos críticos requieren esterilización mediante procesos apropiados y validados.'],
['p1','Dos fármacos alcanzan el mismo efecto máximo, pero uno requiere menor concentración para un efecto dado. ¿En qué difieren principalmente?','Potencia','Eficacia máxima|Identidad de receptores necesariamente|Vía de administración necesariamente','Con similar eficacia máxima, la menor concentración efectiva expresa mayor potencia.'],
['p2','Al estudiar el riesgo digestivo de AINEs, ¿qué función fisiológica de las prostaglandinas debe recordarse?','Protección de mucosa gástrica','Activación de receptores nicotínicos exclusivamente|Síntesis de insulina por acción directa|Formación de esmalte','Las prostaglandinas contribuyen a protección, perfusión y secreción mucosa gástrica.'],
['p3','La resistencia bacteriana mediada por betalactamasas implica principalmente ¿qué mecanismo?','Hidrólisis del anillo betalactámico','Mayor captación de glucosa|Activación de receptores opioides|Inhibición de ciclooxigenasa','Las betalactamasas pueden inactivar antibióticos betalactámicos por hidrólisis.'],
['n1','¿Qué propiedad explica que un anestésico local deba atravesar la membrana neuronal antes de actuar sobre el canal de sodio?','La fracción no ionizada favorece el paso a través de membranas','La fracción ionizada siempre difunde libremente por lípidos|El fármaco debe unirse a hemoglobina|El mecanismo requiere inhibir COX','El equilibrio entre formas ionizada y no ionizada influye en difusión y acción.'],
['n2','¿Cuál de estos territorios corresponde principalmente al nervio mentoniano?','Piel del mentón y labio inferior','Dientes maxilares posteriores|Mucosa palatina posterior|Músculos masticatorios','El nervio mentoniano es una rama terminal sensitiva del alveolar inferior.'],
['i1','Al comparar dos imágenes, ¿qué ocurre si el haz atraviesa una estructura de mayor atenuación, en condiciones equivalentes?','Menos fotones llegan al receptor','Aumentan siempre los fotones transmitidos|La estructura se vuelve necesariamente radiolúcida|Desaparece la relación con el grosor','La atenuación reduce la intensidad del haz transmitido.'],
['i2','Una radiolucidez apical en una sola imagen no basta para establecer una etiología. ¿Qué información mejora la interpretación?','Correlación con pruebas pulpares, clínica y otras proyecciones cuando se indiquen','Solo el tamaño de la corona|Solo el color de la película|Únicamente la edad del tubo radiográfico','La interpretación debe integrarse con hallazgos clínicos.'],
['i3','¿Por qué revisar una lesión en planos multiplanares y no solo en una reconstrucción 3D?','Los cortes permiten evaluar límites y relaciones sin depender de umbrales de renderizado','Los planos eliminan todos los artefactos|La 3D muestra siempre mejor tejidos blandos|El corte axial sustituye la anamnesis','Las reconstrucciones pueden perder detalles dependiendo de segmentación y renderizado.'],
['t1','Una muestra presenta displasia epitelial sin invasión del estroma. ¿Qué característica impide llamarla carcinoma invasivo?','Ausencia de invasión a través de la membrana basal','Presencia de atipia|Aumento de mitosis|Cambio en maduración epitelial','La displasia implica alteraciones epiteliales sin invasión estromal.'],
['t2','La diferenciación entre quiste radicular y granuloma periapical requiere considerar especialmente ¿qué limitación?','La radiografía por sí sola no establece con certeza la histología','Todo quiste es radiopaco|Todo granuloma tiene esmalte|La edad determina siempre el diagnóstico','Ambas entidades pueden tener presentaciones radiográficas similares.'],
['t3','Un odontoma compuesto se caracteriza típicamente por ¿qué hallazgo?','Pequeñas estructuras similares a dientes','Proliferación exclusiva de células acinares|Ausencia de tejido dental mineralizado|Tejido salival ductal infiltrativo','Los odontomas compuestos suelen mostrar dentículos.'],
['t4','Una lesión del labio inferior contiene extravasación de moco rodeada de tejido de granulación, sin revestimiento epitelial verdadero. ¿Qué diagnóstico histológico encaja mejor?','Mucocele por extravasación','Quiste dentígero|Adenoma pleomorfo|Carcinoma escamocelular','La extravasación de moco genera una pseudocavidad sin epitelio de revestimiento.'],
['l1','¿Por qué un ASA aislado no sustituye la valoración preoperatoria integral?','No incorpora por sí solo todos los riesgos del procedimiento y circunstancias clínicas','ASA mide exclusivamente hemoglobina|ASA siempre predice la duración exacta de la cirugía|ASA es una prueba de coagulación','La clasificación del estado físico es una parte de la valoración de riesgo.'],
['l2','¿Qué dato permite distinguir estratificación del riesgo de endocarditis de la mera existencia de hipertensión?','Antecedente cardíaco específico y naturaleza del procedimiento','Presencia de una restauración dental|La frecuencia cardíaca aislada|La marca del tensiómetro','La profilaxis se estudia según condiciones cardíacas concretas y procedimientos definidos.'],
['l3','¿Cuál es una limitación de utilizar HbA1c para valorar el estado inmediato de glucosa?','No mide directamente la glucemia del momento','Solo mide sodio sérico|Siempre equivale a glucosa capilar exacta|No refleja ningún periodo previo','HbA1c informa sobre exposición promedio, no sobre una medición instantánea.'],
['l4','¿Por qué revisar la función renal al estudiar el uso de ciertos medicamentos?','La eliminación disminuida puede aumentar exposición farmacológica','La función renal solo afecta absorción intestinal|La TFG predice todas las alergias|La función renal no modifica concentraciones','La depuración renal influye en la exposición de fármacos eliminados por esa vía.'],
['l5','¿Qué diferencia conceptual existe entre anticoagulantes y antiagregantes?','Actúan predominantemente sobre mecanismos distintos de hemostasia','Todos actúan solo sobre eritrocitos|Ambos son antibióticos|Ambos actúan exclusivamente sobre la presión arterial','Los anticoagulantes interfieren en coagulación; los antiagregantes afectan función plaquetaria.'],
['l6','¿Cuál de estos antecedentes es especialmente relevante al diferenciar MRONJ de osteorradionecrosis?','Uso de terapias antirresortivas o antiangiogénicas frente a radiación maxilar previa','Número de obturaciones|Uso de seda dental|Edad dental exclusivamente','La historia de exposiciones ayuda a orientar el diagnóstico diferencial.'],
['l7','¿Por qué una alteración del nivel de conciencia en consulta requiere evaluación sistemática?','Puede tener múltiples etiologías y comprometer funciones vitales','Siempre es un síncope benigno|Siempre equivale a hipoglucemia|No requiere valorar respiración','Una alteración de conciencia no identifica por sí sola una causa.'],
['s1','¿En qué se diferencia antisepsia de esterilización?','Antisepsia se aplica a tejidos vivos; esterilización busca eliminar formas microbianas viables','Ambas se aplican solo a instrumental|Antisepsia siempre elimina esporas|Esterilización se aplica a piel viva','Son procesos con objetivos y aplicaciones diferentes.'],
['s2','Un colgajo diseñado sin considerar su irrigación presenta mayor riesgo de ¿qué complicación?','Compromiso vascular y necrosis tisular','Aumento inmediato de formación de esmalte|Síntesis de cemento acelerada|Mejor perfusión necesariamente','El diseño debe considerar aporte sanguíneo y preservación tisular.'],
['s3','¿Qué característica anatómica de una raíz puede incrementar la complejidad de la exodoncia?','Curvatura radicular pronunciada','Ausencia total de raíz|Corona perfectamente simétrica|Esmalte de mayor brillo','La anatomía radicular y su relación con estructuras vecinas influyen en la complejidad.'],
['s4','En Pell y Gregory, ¿qué describe la posición C?','El punto más alto del tercer molar se sitúa por debajo de la línea cervical del segundo molar','El tercer molar se ubica a nivel del plano oclusal|No existe relación con profundidad|La rama mandibular ofrece espacio completo','Las posiciones A, B y C se relacionan con profundidad respecto al segundo molar.'],
['s5','Tras una cirugía mandibular se identifica una alteración sensitiva en mentón y labio inferior. ¿Qué mecanismo merece consideración anatómica?','Compromiso del nervio alveolar inferior o mentoniano','Lesión exclusiva del nervio facial motor|Lesión del nervio troclear|Disfunción del nervio accesorio','El territorio corresponde a ramas sensitivas de V3.'],
['s6','¿Por qué es importante seleccionar una zona representativa al realizar una biopsia incisional?','La muestra debe reflejar características relevantes de la lesión','Para impedir toda interpretación histológica|Para eliminar la necesidad de diagnóstico diferencial|Para seleccionar únicamente tejido sano distante','La representatividad influye en la utilidad diagnóstica de la muestra.'],
['s7','En traumatología dentoalveolar, ¿qué diferencia la subluxación de la luxación lateral?','La subluxación implica movilidad aumentada sin desplazamiento; la luxación lateral implica desplazamiento','Ambas implican avulsión completa|Subluxación significa fractura radicular siempre|Luxación lateral no altera posición','El desplazamiento de la pieza es una característica distintiva.'],
['c1','Una infección que alcanza un espacio profundo del cuello puede adquirir gravedad particular por ¿qué relación anatómica?','Continuidad de espacios fasciales y proximidad de vía aérea','Separación absoluta entre todos los espacios|Ausencia de estructuras vasculares profundas|Aislamiento completo del mediastino','Las fascias delimitan vías potenciales de propagación a regiones críticas.'],
['c2','En una fractura del complejo cigomaticomaxilar, ¿qué hallazgo anatómico puede explicar disminución de sensibilidad del territorio infraorbitario?','Compromiso del canal o foramen infraorbitario','Fractura aislada de rama mandibular contralateral|Lesión del conducto hipogloso|Afectación del foramen espinoso exclusivamente','El nervio infraorbitario recorre el canal del mismo nombre.'],
['c3','En una evaluación primaria ABCDE, ¿por qué se priorizan alteraciones de vía aérea y respiración antes de estudios de imagen detallados?','Amenazan funciones vitales de forma inmediata','El examen radiográfico no tiene utilidad|La evaluación clínica elimina todos los riesgos|El diagnóstico anatómico siempre es innecesario','La evaluación primaria prioriza amenazas inmediatas a la vida.'],
['x1','En una práctica de sutura, ¿qué criterio permite valorar además de la mera aproximación de bordes?','Equilibrio de tensión, manejo atraumático y estabilidad','Número máximo de puntos independientemente del tejido|Aplicación de fuerza máxima|Presencia sistemática de isquemia','La evaluación técnica incluye cuidado tisular y estabilidad del cierre.'],
['x2','In a clinical study, what is the difference between statistical significance and clinical importance?','A statistically significant effect may be too small to be clinically meaningful','They always mean the same thing|Clinical importance is determined only by sample size|A p-value measures effect size directly','Statistical significance and clinical relevance address different questions.'],
['x3','Si te preguntan por una limitación durante un procedimiento de tu experiencia, ¿qué respuesta refleja mejor criterio profesional?','Describir cómo reconociste la limitación, pediste apoyo y aprendiste','Afirmar que nunca necesitas ayuda|Inventar datos favorables|Evitar toda reflexión','La autorreflexión y el reconocimiento de límites son importantes en formación clínica.']
];
for(const [id,...question] of APPLIED){const row=RAW.find(r=>r[0]===id);if(row)row[5].push(question)}
const TOPICS=RAW.map(([id,book,school,title,scope,q])=>({id,book,school,title,scope,questions:q.map(([text,answer,wrong,why],i)=>({id:id+'-'+i,text,answer,wrong:wrong.split('|'),why,topic:id}))}));
// Catálogo bibliográfico completo de las guías. Se distinguen las obras del mismo autor;
// Goaz y White corresponde a la referencia a ediciones anteriores incluida en la guía UCE.
const SUBJECTS=['Anatomía','Embriología','Histología','Fisiología','Microbiología','Farmacología','Anestesia','Imagenología','Patología','Medicina interna','Cirugía oral','Cirugía maxilofacial','Trauma','Competencias'];
const EXTRABOOKS=[
['gray','Drake y cols. (Gray)','Gray. Anatomía para estudiantes','Anatomía','U','#207ca4','Anatomía regional y correlaciones clínicas de cabeza y cuello.','a1 a2 a3 a4 a5 a6'],
['netter','Frank H. Netter','Atlas de anatomía humana','Anatomía','U','#207ca4','Reconocimiento visual: láminas de cráneo, mandíbula, músculos, vasos, nervios y espacios de cabeza y cuello.','a1 a2 a3 a4 a5 a6'],
['chi_an','Matteo Chiapasco','Procedimientos de cirugía oral respetando la anatomía','Anatomía','U','#207ca4','Relaciones anatómicas de riesgo, acceso quirúrgico, estructuras neurovasculares y espacios.','a1 a2 a3 a4 a5 a6'],
['testut','Testut y Latarjet','Compendio de anatomía descriptiva','Anatomía','U','#207ca4','Descripción anatómica clásica, accidentes óseos, inserciones, trayectos y relaciones.','a1 a2 a3 a4 a5 a6'],
['norton','Neil S. Norton','Netter. Anatomía de cabeza y cuello para odontólogos','Anatomía','M','#207ca4','Anatomía regional aplicada a odontología: identificación de estructuras y relaciones clínicas.','a1 a2 a3 a4 a5 a6'],
['moore','Moore y cols.','Embriología clínica','Embriología','M','#8465c0','Desarrollo de arcos faríngeos, cara, paladar y correlaciones con alteraciones congénitas.','e1'],
['costanzo','Linda S. Costanzo','Fisiología','Fisiología','U','#368a83','Integración de mecanismos fisiológicos, esquemas y razonamiento de causas y consecuencias.','f1 f2 f3'],
['espinosa','M. T. Espinosa Meléndez','Farmacología y terapéutica en odontología','Farmacología','U','#d08b3c','Aplicación odontológica de analgesia, antiinflamatorios, antibióticos, interacciones y seguridad.','p2 p3'],
['tripathi','K. D. Tripathi','Farmacología en odontología','Farmacología','M','#d08b3c','Principios farmacológicos y grupos de medicamentos relevantes en odontología; anestesia local.','p1 p2 p3 n1'],
['koenig','Lisa J. Koenig','Diagnóstico por imagen: oral y maxilofacial','Imagenología','U','#5580aa','Atlas diagnóstico: patrones de imagen, anatomía, diagnósticos diferenciales y relaciones tridimensionales.','i2 i3'],
['goaz','Paul W. Goaz y White','Radiología oral: principios e interpretación (referencia Goaz)','Imagenología','U','#5580aa','Fundamentos y lectura de imágenes en la edición referida por la guía. Si posees White y Pharoah, es la misma línea de obra; se puede excluir esta ficha del cronograma.','i1 i2 i3'],
['urzua','R. Urzúa','Técnicas radiográficas dentales y maxilofaciales','Imagenología','U','#5580aa','Técnica, geometría, errores de posicionamiento, proyecciones y radioprotección.','i1 i2 i3'],
['regezi','Regezi, Sciubba y Jordan','Patología bucal: correlaciones clinicopatológicas','Patología','A','#bb6374','Correlación entre presentación clínica, radiografía, histopatología y diagnóstico diferencial.','t1 t2 t3 t4'],
['raspall','Guillermo Raspall','Patología quirúrgica de la cara, boca, cabeza y cuello','Patología','U','#bb6374','Patología con enfoque quirúrgico, lesiones de tejidos blandos y óseas, quistes y tumores.','t1 t2 t3 t4'],
['harrison','Jameson y cols. (Harrison)','Principios de medicina interna','Medicina interna','U','#4b9c80','Fisiopatología y manifestaciones sistémicas de hipertensión, endocarditis, diabetes y alteraciones tiroideas.','l2 l3'],
['castellanos','J. L. Castellanos Suárez y cols.','Medicina en odontología: manejo dental de pacientes con enfermedades sistémicas','Medicina interna','U','#4b9c80','Anamnesis, riesgo odontológico y consideraciones de atención dental en enfermedades sistémicas.','l1 l2 l3'],
['laskin','Laskin y Abubaker','Manual clínico de cirugía oral y maxilofacial','Medicina interna','U','#4b9c80','Evaluación quirúrgica del paciente, manejo de enfermedades sistémicas y complicaciones perioperatorias.','l1 l2 l3 s1 s2 s3 s4 s5 c1'],
['gay','Gay Escoda y Berini Aytés','Tratado de cirugía bucal','Cirugía oral','A','#327ca0','Técnica quirúrgica detallada, indicaciones, anatomía aplicada, retenciones, complicaciones e infecciones.','s1 s2 s3 s4 s5 s6 s7 c1'],
['chi_man','Matteo Chiapasco','Manual ilustrado de cirugía oral','Cirugía oral','U','#327ca0','Estudio de secuencias ilustradas, identificación de instrumental, colgajos, extracción, sutura y complicaciones.','s1 s2 s3 s4 s5 s6'],
['chi_tac','Matteo Chiapasco','Tácticas y técnicas en cirugía oral','Cirugía oral','M','#327ca0','Elección de abordajes y técnicas: anatomía de riesgo, exodoncia, retenidos, biopsias y procedimientos preprotésicos.','s1 s2 s3 s4 s5 s6'],
['donado','M. Donado Rodríguez','Cirugía bucal: patología y técnica','Cirugía oral','U','#327ca0','Correlación patología-técnica; diagnóstico, principios quirúrgicos, exodoncia y complicaciones.','s1 s2 s3 s4 s5 s6 c1'],
['lopez','J. L. López-Cedrún','Atlas de procedimientos en cirugía oral','Cirugía oral','U','#327ca0','Repaso visual de diseño de accesos, instrumental, tiempos quirúrgicos y sutura.','s1 s2 s3 s4 s5 s6'],
['navarro','C. Navarro Vila','Cirugía oral','Cirugía oral','U','#327ca0','Revisión clínica y técnica de cirugía oral, exodoncia, retenidos, complicaciones y trauma dentoalveolar.','s1 s2 s3 s4 s5 s6 s7 c1']
];
const CORE_IDS=new Set(BOOKS.map(b=>b.id));
const BOOK_FOCUS={
 rou:'Descripción y relaciones anatómicas; usa atlas para comprobar lo que lees.',
 lang:'Mecanismos embriológicos y correlaciones craneofaciales.',
 gomez:'Identificación histológica y origen de los tejidos.',
 guy:'Mecanismos fisiológicos y sus consecuencias clínicas.',
 lie:'Microbiota, inflamación, respuesta inmune y control de infecciones.',
 good:'Mecanismos, farmacocinética, farmacodinamia y riesgos. Verificar dosis en la edición y guías vigentes.',
 mal:'Farmacología específica, anatomía de la anestesia, técnica y complicaciones.',
 white:'Principios de radiación y correlación anatómica y patológica de las imágenes.',
 nev:'Clínica, imagen, histología y diagnóstico diferencial.',
 little:'Contexto clínico dental del paciente sistémicamente comprometido.',
 hupp:'Fundamentos quirúrgicos, evaluación, exodoncia y complicaciones.',
 fon:'Infecciones profundas, trauma y cirugía maxilofacial.',
 atls:'Evaluación primaria y conceptos de estabilización inicial.',
 practice:'Actividades prácticas, lectura científica y preparación de entrevista.'
};
for(const b of BOOKS){b.focus=BOOK_FOCUS[b.id];b.core=true;b.school=b.id==='lang'||b.id==='gomez'||b.id==='lie'||b.id==='fon'||b.id==='atls'?'M':'A'}
const originalTopics=[...TOPICS];
for(const [id,author,title,area,school,color,focus,refs] of EXTRABOOKS){
  BOOKS.push({id,author,title,area,school,color,focus,edition:'Edición de tu ejemplar',core:false,alternatives:''});
  for(const ref of refs.split(' ')){
    const source=originalTopics.find(t=>t.id===ref);if(!source)throw Error('Lectura sin fuente: '+ref);
    const itemId=id+'_'+source.id;
    // La evaluación es temática: se reutiliza el concepto cuando lo cubren varias obras.
    TOPICS.push({...source,id:itemId,book:id,school,canonical:source.id,area:BOOKS.find(b=>b.id===source.book).area,questions:source.questions.map(q=>({...q,id:itemId+'_'+q.id,topic:itemId,canonical:q.id}))});
  }
}
// Referencias cruzadas de los libros que la guía incorpora en más de una materia.
for(const [id,refs] of [['hupp','i1 i2 i3 n1 n2 c1 c2'],['fon','c3'],['gomez','e1']]){
 for(const ref of refs.split(' ')){
  const source=originalTopics.find(t=>t.id===ref), itemId=id+'_'+ref;
  TOPICS.push({...source,id:itemId,book:id,canonical:ref,area:BOOKS.find(b=>b.id===source.book).area,school:id==='gomez'?'M':source.school,questions:source.questions.map(q=>({...q,id:itemId+'_'+q.id,topic:itemId,canonical:q.id}))});
 }
}
// Preserva el orden de materias y el orden de los libros dentro de cada materia.
BOOKS.sort((a,b)=>SUBJECTS.indexOf(a.area)-SUBJECTS.indexOf(b.area));
for(const t of TOPICS){t.canonical=t.canonical||t.id;t.area=t.area||BOOKS.find(b=>b.id===t.book).area;for(const q of t.questions)q.canonical=q.canonical||q.id;}
TOPICS.sort((a,b)=>BOOKS.findIndex(x=>x.id===a.book)-BOOKS.findIndex(x=>x.id===b.book));
const countUniqueQuestions=()=>new Set(TOPICS.flatMap(t=>t.questions).map(q=>q.canonical)).size;
