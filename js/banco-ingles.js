// ============================================================
// BANCO DE PREGUNTAS · WORLD ENGLISH 2 (Third Edition)
// National Geographic Learning / Cengage + TED Talks
// ------------------------------------------------------------
// Formato compacto de cada pregunta:
//   [tema, nivel, enunciado, CORRECTA, distractor1, distractor2, distractor3, explicación]
// La respuesta correcta SIEMPRE va primero aquí; la app mezcla
// las opciones al armar cada cuestionario.
// Para agregar preguntas, añade una fila al arreglo DATA.
// ============================================================
(function () {
  "use strict";

  const T = {
    GPS: "Grammar - Present Simple vs Continuous",
    GPP: "Grammar - Simple Past vs Present Perfect",
    GPC: "Grammar - Past Continuous & Simple Past",
    GCS: "Grammar - Comparatives & Superlatives",
    GQ:  "Grammar - Quantifiers",
    GMA: "Grammar - Modals (Advice, Obligation, Ability)",
    GFF: "Grammar - Future Forms",
    GCO: "Grammar - Conditionals",
    GGI: "Grammar - Gerunds & Infinitives",
    GPV: "Grammar - Passive Voice",
    GUT: "Grammar - Used To",
    GRC: "Grammar - Relative Clauses",
    GTQ: "Grammar - Tag Questions",
    GPR: "Grammar - Prepositions & Articles",
    GAD: "Grammar - Adverbs, Too & Enough",
    GPH: "Grammar - Phrasal Verbs",
    VFN: "Vocabulary - Food & Nutrition",
    VCC: "Vocabulary - Culture & Communication",
    VCU: "Vocabulary - Cities & Urban Life",
    VHB: "Vocabulary - Health & Body",
    VCM: "Vocabulary - Challenges & Milestones",
    VPV: "Vocabulary - Possessions, Shopping & Money",
    VEN: "Vocabulary - Environment & Nature",
    VWC: "Vocabulary - Work & Careers",
    VTE: "Vocabulary - Travel & Exploration",
    VSP: "Vocabulary - Sports & Free Time",
    VTI: "Vocabulary - Technology & Innovation",
    VCO: "Vocabulary - Word Formation & Collocations",
    FLC: "Skills - Functional Language & Conversation",
    PSS: "Skills - Pronunciation & Speaking",
    RC:  "Skills - Reading Comprehension",
    EI:  "Skills - Error Identification",
    TED: "Skills - TED Talks & Critical Thinking"
  };

  const DATA = [
    // ===================== GRAMMAR: PRESENT SIMPLE vs CONTINUOUS =====================
    ["GPS","A2","My sister usually ______ to work by bus, but this week she ______ her bicycle.","goes / is riding","is going / rides","go / riding","went / is riding","Presente simple para rutinas habituales ('usually') y presente continuo para acciones temporales ('this week')."],
    ["GPS","A2","Quiet, please! The students ______ their listening exam right now.","are taking","take","took","have taken","La expresión 'right now' indica una acción en progreso en este preciso momento."],
    ["GPS","A2","Water ______ at 100 degrees Celsius under normal atmospheric pressure.","boils","is boiling","boiled","has boiled","Los hechos científicos y verdades generales van en presente simple."],
    ["GPS","B1","I ______ what you mean, even though I don't completely agree with your point.","understand","am understanding","understood","am understand","'Understand' es un verbo de estado (stative verb) y normalmente no se usa en tiempos continuos."],
    ["GPS","A2","How often ______ you go to the gym?","do","are","does","is","'How often' pregunta por frecuencia: se usa presente simple con el auxiliar 'do' para 'you'."],
    ["GPS","A2","Listen! Someone ______ at the door.","is knocking","knocks","knock","knocked","'Listen!' llama la atención sobre algo que ocurre ahora mismo: presente continuo."],
    ["GPS","A2","She ______ coffee; she prefers tea.","doesn't like","isn't liking","don't like","not likes","'Like' es verbo de estado; con 'she' el negativo es 'doesn't + verbo base'."],
    ["GPS","A2","I ______ for a new apartment these days because my lease ends soon.","am looking","look","looks","have look","'These days' indica una situación temporal en curso: presente continuo."],
    ["GPS","B1","My brother ______ in a bank, but at the moment he ______ from home.","works / is working","is working / works","work / working","worked / works","Situación permanente (trabajo) en presente simple; 'at the moment' (temporal) en presente continuo."],
    ["GPS","B1","This soup ______ delicious. Can I have the recipe?","tastes","is tasting","taste","tasting","'Taste' como verbo de percepción (tener sabor) es de estado: presente simple."],
    ["GPS","A2","We ______ dinner at 7 p.m. every day.","have","are having","has","having","'Every day' indica rutina: presente simple."],
    ["GPS","B1","Why ______ you ______ a coat? It's really hot today!","are / wearing","do / wear","does / wear","is / wearing","Se habla de lo que la persona lleva puesto en este momento: presente continuo."],
    ["GPS","A2","I ______ to this playlist right now—it's amazing!","am listening","listen","listens","listened","'Right now' = acción en progreso: presente continuo."],
    ["GPS","B1","The train to Arequipa ______ at 6:45 tomorrow morning, according to the timetable.","leaves","is leave","leaving","left","Para horarios fijos (timetables) se usa presente simple aunque se hable del futuro."],

    // ===================== GRAMMAR: SIMPLE PAST vs PRESENT PERFECT =====================
    ["GPP","A2","We ______ to Cusco three years ago during the winter break.","traveled","have traveled","travel","were traveling","'Three years ago' marca un tiempo pasado específico y terminado: pasado simple."],
    ["GPP","B1","______ you ever ______ a TED Talk about sustainable architecture?","Have / watched","Did / watched","Do / watch","Were / watching","Para experiencias de vida sin fecha exacta: 'Have + sujeto + ever + participio'."],
    ["GPP","B1","Carlos ______ in this software company since 2023.","has worked","worked","works","is working","Con 'since' + punto de inicio en el pasado se usa presente perfecto para acciones que continúan hoy."],
    ["GPP","A2","Have you sent the project report ______? The deadline is in ten minutes.","yet","already","ago","yesterday","'Yet' va al final de preguntas y oraciones negativas en presente perfecto."],
    ["GPP","B1","Thanks for inviting me to lunch, but I have ______ eaten.","already","yet","ever","since","'Already' se usa en afirmativas para indicar que algo ocurrió antes de lo esperado."],
    ["GPP","B1","I ______ my keys. I can't find them anywhere!","have lost","lose","am losing","was lose","Acción pasada con resultado presente (no las encuentro ahora): presente perfecto."],
    ["GPP","B1","How long ______ you ______ English? — Since I was twelve.","have / studied","did / study","do / study","were / studying","'How long' + respuesta con 'since' indica algo que empezó en el pasado y continúa: presente perfecto."],
    ["GPP","A2","When ______ you ______ your current job?","did / start","have / started","do / started","has / start","Las preguntas con 'When' piden un momento concreto del pasado: pasado simple."],
    ["GPP","A2","I have known my best friend ______ ten years.","for","since","ago","during","'For' + periodo de tiempo (ten years); 'since' + punto de inicio."],
    ["GPP","A2","They have lived in Trujillo ______ 2019.","since","for","ago","from","'Since' + punto de inicio en el tiempo (2019)."],
    ["GPP","A2","Have you finished your homework? — No, not ______.","yet","already","ever","just","'Not yet' = todavía no."],
    ["GPP","B1","I've ______ got home. I'm still taking off my shoes.","just","yet","ever","since","'Just' con presente perfecto indica una acción muy reciente."],
    ["GPP","A2","I have never ______ sushi before. What does it taste like?","tried","try","tryed","trying","Presente perfecto: have + participio pasado ('tried')."],
    ["GPP","B1","What's the most exciting place you've ______ visited?","ever","yet","already","since","Superlativo + presente perfecto + 'ever' para hablar de experiencias."],
    ["GPP","A2","Last weekend we ______ a fantastic concert in the park.","saw","have seen","see","have saw","'Last weekend' es un tiempo terminado: pasado simple."],
    ["GPP","B1","Where's Ana? — She ______ to the supermarket. She'll be back soon.","has gone","has been","went ago","is go","'Has gone' = fue y todavía está allá; 'has been' = fue y ya volvió."],

    // ===================== GRAMMAR: PAST CONTINUOUS & SIMPLE PAST =====================
    ["GPC","B1","While Maria ______ dinner, the lights suddenly went out.","was cooking","cooked","is cooking","has cooked","Pasado continuo para la acción larga interrumpida por otra en pasado simple."],
    ["GPC","B1","What ______ you ______ when I called you last night?","were / doing","did / doing","are / doing","have / done","Pregunta sobre una acción en desarrollo en un momento puntual del pasado."],
    ["GPC","A2","I ______ TV when my phone rang.","was watching","watched","am watching","have watched","Acción en progreso (pasado continuo) interrumpida por 'rang' (pasado simple)."],
    ["GPC","B1","At 8 p.m. yesterday, we ______ for the final exam.","were studying","study","are studying","have studied","Una hora exacta del pasado + acción en progreso: pasado continuo."],
    ["GPC","B1","She ______ her ankle while she was running in the marathon.","hurt","was hurting","hurts","has hurt","La acción corta que interrumpe va en pasado simple ('hurt' es irregular)."],
    ["GPC","A2","While I was walking home, I ______ an old friend.","met","was meeting","meet","have met","La acción breve que ocurre durante otra más larga va en pasado simple."],
    ["GPC","B1","The sun ______ and the birds were singing when we arrived at the beach.","was shining","shines","has shone","is shining","Para describir el escenario de una historia se usa pasado continuo."],
    ["GPC","A2","______ it raining when you left the office?","Was","Did","Were","Is","Pasado continuo con 'it': Was it + -ing?"],

    // ===================== GRAMMAR: COMPARATIVES & SUPERLATIVES =====================
    ["GCS","A2","Public transportation in Tokyo is much ______ than in many other megacities.","more punctual","punctualer","most punctual","the more punctual","Adjetivos largos forman el comparativo con 'more + adjetivo + than'."],
    ["GCS","A2","This is ______ documentary about ocean wildlife I have ever seen.","the most fascinating","the more fascinating","most fascinating","fascinatingest","Superlativo 'the most + adjetivo largo', a menudo con 'ever'."],
    ["GCS","B1","Living in the countryside isn't as ______ as living downtown.","noisy","noisier","noisiest","more noisy","La estructura 'as + adjetivo base + as' usa el adjetivo sin modificar."],
    ["GCS","A2","Lima is ______ city in Peru.","the largest","the larger","largest","the most large","Superlativo de adjetivo corto: the + adjetivo + -est."],
    ["GCS","A2","My new phone is ______ than my old one.","better","more good","gooder","best","'Good' es irregular: good → better → the best."],
    ["GCS","A2","Today is ______ day of the year so far.","the hottest","the hotest","hotter","the most hot","Adjetivos CVC duplican la consonante final: hot → the hottest."],
    ["GCS","B1","This exam was ______ difficult than I expected.","less","fewer","least","littler","'Less + adjetivo + than' expresa inferioridad."],
    ["GCS","B1","The Amazon River carries far ______ water than any other river in the world.","more","most","much","many","Comparativo de cantidad con incontable: 'more water than'. 'Far' intensifica el comparativo."],
    ["GCS","A2","Walking is not ______ fast ______ driving, but it's healthier.","as / as","so / than","more / than","as / than","Comparación de igualdad negativa: not as + adjetivo + as."],
    ["GCS","A2","This is the ______ restaurant in town; nobody likes it.","worst","baddest","worse","most bad","'Bad' es irregular: bad → worse → the worst."],
    ["GCS","B1","The ______ you practice, the ______ you'll become.","more / better","most / best","much / good","more / best","Estructura doble comparativa: The + comparativo..., the + comparativo..."],
    ["GCS","A2","Mount Everest is ______ mountain in the world.","the highest","the higher","highest","the most high","Superlativo de adjetivo corto con 'the': the highest."],
    ["GCS","B1","My sister is two years ______ than me.","older","elder","oldest","more old","Con 'than' se usa 'older'. 'Elder' solo va antes del sustantivo (my elder sister)."],
    ["GCS","A2","Online classes are ______ convenient than in-person classes for working students.","more","most","much","as","Adjetivo largo en comparativo: more convenient than."],
    ["GCS","B1","This laptop is ______ expensive one in the store.","the least","the less","least","less","Superlativo de inferioridad: the least + adjetivo."],

    // ===================== GRAMMAR: QUANTIFIERS =====================
    ["GQ","A2","How ______ sugar do you usually put in your morning coffee?","much","many","few","a few","'Sugar' es incontable: How much."],
    ["GQ","A2","We only have ______ minutes left before the presentation starts.","a few","a little","much","little","'Minutes' es contable plural: a few."],
    ["GQ","B1","There is very ______ traffic on Sundays, so we can drive straight to the beach.","little","few","many","several","'Traffic' es incontable; 'very little' expresa poca cantidad."],
    ["GQ","A2","There aren't ______ eggs left. We need to buy some.","any","some","much","a little","En oraciones negativas con contables plurales se usa 'any'."],
    ["GQ","A2","Would you like ______ water?","some","any","many","a few","En ofrecimientos (Would you like...?) se usa 'some', aunque sea pregunta."],
    ["GQ","A2","How ______ people came to the conference?","many","much","a lot","little","'People' es contable plural: How many."],
    ["GQ","A2","We have ______ milk—just enough for one cup of coffee.","a little","a few","many","few","'Milk' es incontable; 'a little' = un poco (suficiente)."],
    ["GQ","A2","______ student in the class has a laptop.","Every","All","Many","Most","'Every' va con sustantivo singular y verbo en singular (has)."],
    ["GQ","A2","There isn't ______ information about this topic online.","much","many","a few","few","'Information' es incontable: not much."],

    // ===================== GRAMMAR: MODALS =====================
    ["GMA","A2","If you want to improve your pronunciation, you ______ practice shadowing native speakers.","should","mustn't","have","ought","'Should' se usa para dar consejos o recomendaciones."],
    ["GMA","B1","Visitors ______ touch the ancient artifacts inside the museum; it's strictly prohibited.","must not","don't have to","should","might","'Must not' expresa prohibición; 'don't have to' indica falta de obligación."],
    ["GMA","B1","Tomorrow is a national holiday, so we ______ wake up early for class.","don't have to","mustn't","can't","shouldn't to","'Don't have to' indica que algo no es necesario."],
    ["GMA","A2","______ you help me carry these boxes, please?","Could","Must","Should","Have","'Could you...?' es la forma cortés de pedir un favor."],
    ["GMA","A2","When I was five, I ______ swim, but I couldn't ride a bike.","could","can","must","should","'Could' es el pasado de 'can' para habilidades."],
    ["GMA","A2","You look tired. You ______ go to bed early tonight.","should","mustn't","can't","don't have to","Consejo: should + verbo base."],
    ["GMA","A2","In Peru, drivers ______ drive on the right side of the road.","have to","don't have to","shouldn't","might not","'Have to' expresa una obligación externa (una norma)."],
    ["GMA","A2","You ______ smoke in the hospital. It's against the rules.","can't","don't have to","needn't","might","'Can't' expresa que algo no está permitido."],
    ["GMA","B1","I'm not sure yet, but I ______ go to the beach this weekend.","might","must","have to","should to","'Might' expresa posibilidad incierta."],
    ["GMA","B1","She ______ be at home—the lights are on and her car is outside.","must","can't","shouldn't","doesn't have to","'Must' para deducciones lógicas con mucha seguridad."],
    ["GMA","B1","That ______ be Juan on the phone. He's on a plane right now!","can't","must","should","has to","'Can't' para deducir que algo es imposible."],
    ["GMA","B1","You ______ to see a doctor about that cough.","ought","should","must","had","'Ought to' = should; es el único modal que lleva 'to'."],
    ["GMA","B1","Students ______ wear a uniform at this school; they can wear casual clothes.","don't have to","mustn't","have to","must","No es obligatorio llevar uniforme: don't have to."],
    ["GMA","B1","Will you come to the party? — Sorry, I ______ come; I have to work.","won't be able to","can't to","don't able to","am not able","Para habilidad/posibilidad en futuro se usa 'will (not) be able to'."],

    // ===================== GRAMMAR: FUTURE FORMS =====================
    ["GFF","A2","Look at those dark clouds! It ______ rain any minute now.","is going to","will","rains","rained","'Be going to' para predicciones basadas en evidencia presente."],
    ["GFF","B1","'The phone is ringing.' — 'Don't worry, I ______ answer it.'","will","am going to","am answering","answered","'Will' para decisiones espontáneas tomadas al momento de hablar."],
    ["GFF","A2","I ______ visit my grandparents next weekend. I've already bought the bus tickets.","am going to","will","visit","visited","Plan o intención decidida antes de hablar: be going to."],
    ["GFF","B1","We ______ a meeting with the client at 3 p.m. tomorrow; it's in my calendar.","are having","have had","had","having","Presente continuo para citas o arreglos futuros ya confirmados."],
    ["GFF","A2","I think robots ______ many routine jobs in the future.","will do","do","are doing","did","Predicción basada en opinión (I think): will + verbo."],
    ["GFF","A2","What ______ you going to study after high school?","are","do","will","have","Estructura: What + are + you + going to + verbo."],
    ["GFF","B1","By 2050, scientists predict that most cars ______ electric.","will be","are being","were","have been","Predicción futura: will be."],
    ["GFF","B1","Don't call me at 9; I ______ my presentation then.","will be giving","give","gave","have given","Futuro continuo: acción que estará en progreso en un momento futuro."],
    ["GFF","A2","The concert ______ at 8 p.m., so let's meet at 7:30.","starts","started","has started","starting","Eventos programados con horario fijo: presente simple."],

    // ===================== GRAMMAR: CONDITIONALS =====================
    ["GCO","B1","If cities ______ more bike lanes, more commuters will leave their cars at home.","build","will build","built","are building","Primer condicional: If + presente simple, will + verbo base."],
    ["GCO","A2","If it ______ tomorrow, we'll cancel the picnic.","rains","will rain","rained","raining","En la cláusula 'if' del primer condicional NO se usa 'will'."],
    ["GCO","A2","If you heat ice, it ______.","melts","melted","melting","has melt","Condicional cero (verdades generales): If + presente, presente."],
    ["GCO","B1","If I ______ a million dollars, I would travel around the world.","had","have","will have","would have","Segundo condicional (situación hipotética): If + pasado, would + verbo."],
    ["GCO","B1","If I were you, I ______ accept that job offer.","would","will","am","did","'If I were you, I would...' es la forma clásica de dar consejo."],
    ["GCO","B1","What will you do if you ______ the scholarship?","don't get","won't get","didn't got","not get","Primer condicional: la cláusula 'if' va en presente simple."],
    ["GCO","B1","Unless you study, you ______ the exam.","won't pass","don't pass","passed","would passed","'Unless' = if not. Estructura de primer condicional con will/won't."],
    ["GCO","A2","If plants don't get water, they ______.","die","died","would died","dying","Condicional cero para hechos generales."],
    ["GCO","B1","She would buy a house by the beach if she ______ enough money.","had","has","will have","would have","Segundo condicional: would + verbo / if + pasado simple."],

    // ===================== GRAMMAR: GERUNDS & INFINITIVES =====================
    ["GGI","B1","______ a second language opens doors to international job opportunities.","Learning","Learn","Learned","To learning","El gerundio (-ing) funciona como sujeto de la oración."],
    ["GGI","B1","She decided ______ an online course on data visualization.","to take","taking","take","took","'Decide' va seguido de infinitivo con 'to'."],
    ["GGI","A2","I enjoy ______ documentaries about wildlife.","watching","to watch","watch","watched","'Enjoy' va seguido de gerundio."],
    ["GGI","A2","We hope ______ you again soon.","to see","seeing","see","saw","'Hope' va seguido de infinitivo con 'to'."],
    ["GGI","B1","He's interested in ______ a new language.","learning","learn","to learn","learned","Después de una preposición (in) se usa gerundio."],
    ["GGI","B1","Remember ______ the lights before you leave.","to turn off","turning off","turn off","turned off","'Remember to + verbo' = acordarse de hacer algo (en el futuro)."],
    ["GGI","B1","Would you mind ______ the window?","opening","to open","open","opened","'Mind' va seguido de gerundio."],
    ["GGI","B1","I went to the store ______ some bread.","to buy","for buy","buying","for buying","El infinitivo con 'to' expresa propósito."],
    ["GGI","B1","She avoided ______ the question.","answering","to answer","answer","answered","'Avoid' va seguido de gerundio."],
    ["GGI","B1","They agreed ______ the project by Friday.","to finish","finishing","finish","finished","'Agree' va seguido de infinitivo con 'to'."],
    ["GGI","B1","I'm looking forward to ______ you at the conference.","meeting","meet","to meet","met","En 'look forward to', 'to' es preposición: va seguido de gerundio."],
    ["GGI","A2","Have you finished ______ the report?","writing","to write","write","wrote","'Finish' va seguido de gerundio."],

    // ===================== GRAMMAR: PASSIVE VOICE =====================
    ["GPV","B1","Thousands of tons of coffee ______ in South America every year.","are produced","produce","produced","is producing","Voz pasiva en presente: are + participio pasado."],
    ["GPV","A2","The Mona Lisa ______ by Leonardo da Vinci.","was painted","painted","is painting","has painting","Pasiva en pasado: was/were + participio; el agente se introduce con 'by'."],
    ["GPV","A2","English ______ in many countries around the world.","is spoken","speaks","is speaking","spoke","Pasiva en presente simple: is + participio (spoken)."],
    ["GPV","B1","The new bridge ______ next year.","will be built","will build","is built","builds","Pasiva en futuro: will be + participio."],
    ["GPV","B1","The thief ______ by the police last night.","was arrested","arrested","is arrested","has arrest","Pasiva en pasado simple: was + participio."],
    ["GPV","B1","Many old buildings in the city center ______ recently.","have been restored","have restored","were restoring","restore","Pasiva en presente perfecto: have been + participio."],
    ["GPV","B1","Choose the passive form of: 'Someone stole my bike.'","My bike was stolen.","My bike stole.","My bike is stealing.","My bike has stole.","Pasado simple activo → was/were + participio en pasiva."],
    ["GPV","A2","Most smartphones ______ in factories in Asia.","are made","make","are making","made","Pasiva en presente simple: are + participio (made)."],

    // ===================== GRAMMAR: USED TO =====================
    ["GUT","B1","When I was a child, I ______ spend summers at my grandparents' farm.","used to","use to","was used","am used to","'Used to + verbo base' expresa hábitos pasados que ya no ocurren."],
    ["GUT","B1","I ______ like vegetables, but now I love them.","didn't use to","don't use to","didn't used to","wasn't use to","En negativo, después de 'didn't' se escribe 'use to' (sin -d)."],
    ["GUT","A2","______ you use to play video games as a kid?","Did","Were","Do","Have","Pregunta: Did + sujeto + use to + verbo?"],
    ["GUT","A2","There ______ be a cinema here, but now it's a parking lot.","used to","use to","was used to","uses to","Situación pasada que ya no existe: used to."],
    ["GUT","A2","My grandfather used to ______ to work every day.","walk","walking","walked","walks","Después de 'used to' va el verbo en forma base."],

    // ===================== GRAMMAR: RELATIVE CLAUSES =====================
    ["GRC","B1","An entrepreneur is someone ______ starts a new business and takes financial risks.","who","which","where","whose","'Who' se refiere a personas."],
    ["GRC","B1","That is the co-working space ______ our development team meets every Friday.","where","who","which","when","'Where' introduce una cláusula relativa de lugar."],
    ["GRC","B1","This is the book ______ I told you about.","that","who","where","whose","'That/which' se refieren a cosas."],
    ["GRC","B1","I have a friend ______ father is a famous chef.","whose","who","which","where","'Whose' indica posesión (su padre)."],
    ["GRC","B1","Do you remember the day ______ we first met?","when","which","where","who","'When' introduce una cláusula relativa de tiempo."],
    ["GRC","B1","The phone ______ I bought last week has already broken.","which","who","where","whose","'Which' se refiere a cosas."],
    ["GRC","A2","Cusco is the city ______ I was born.","where","which","who","when","Lugar: where."],
    ["GRC","A2","A smartwatch is a device ______ tracks your heart rate.","that","who","where","whose","Para cosas se usa 'that' o 'which'."],

    // ===================== GRAMMAR: TAG QUESTIONS =====================
    ["GTQ","B1","You've already submitted your assignment, ______?","haven't you","didn't you","don't you","aren't you","Oración afirmativa con 'have' → tag negativa 'haven't you'."],
    ["GTQ","A2","It's a beautiful day, ______?","isn't it","is it","doesn't it","wasn't it","Afirmativa con 'is' → tag negativa 'isn't it'."],
    ["GTQ","A2","You don't eat meat, ______?","do you","don't you","are you","did you","Oración negativa → tag afirmativa con el mismo auxiliar."],
    ["GTQ","A2","She can speak French, ______?","can't she","can she","doesn't she","isn't she","Modal 'can' afirmativo → 'can't she'."],
    ["GTQ","B1","They went to the concert, ______?","didn't they","did they","weren't they","haven't they","Pasado simple afirmativo → 'didn't they'."],
    ["GTQ","B1","Let's take a break, ______?","shall we","will we","don't we","let's we","Con 'Let's...' la tag es 'shall we?'."],
    ["GTQ","B1","I'm late, ______?","aren't I","am not I","isn't I","don't I","Excepción: 'I am' → 'aren't I?'."],
    ["GTQ","B1","He won't be late, ______?","will he","won't he","is he","does he","Negativo con 'won't' → tag afirmativa 'will he?'."],

    // ===================== GRAMMAR: PREPOSITIONS & ARTICLES =====================
    ["GPR","A2","The meeting is ______ Monday ______ 10 a.m.","on / at","in / on","at / in","on / in","'On' para días; 'at' para horas."],
    ["GPR","A2","I was born ______ 2005.","in","on","at","since","'In' para años, meses y estaciones."],
    ["GPR","A2","She's ______ university student from Chile.","a","an","the","—","'University' empieza con sonido /ju/ (consonante), por eso 'a'."],
    ["GPR","A2","It takes ______ hour to get there by bus.","an","a","the","—","'Hour' empieza con sonido vocálico (la 'h' es muda), por eso 'an'."],
    ["GPR","B1","______ Andes Mountains run along the west coast of South America.","The","A","An","—","Las cordilleras (plural) llevan 'the'."],
    ["GPR","A2","We usually go to the beach ______ summer.","in","on","at","by","'In' + estaciones del año."],
    ["GPR","A2","My keys are ______ the table, next to the laptop.","on","in","at","into","'On' = sobre una superficie."],
    ["GPR","A2","I'll meet you ______ the entrance of the museum.","at","in","on","over","'At' para un punto específico de encuentro."],
    ["GPR","B1","We arrived ______ Lima late at night.","in","to","at","on","'Arrive in' + ciudad o país; 'arrive at' + lugar específico. Nunca 'arrive to'."],
    ["GPR","B1","She is good ______ math but bad ______ chemistry.","at / at","in / in","on / at","for / with","'Good at' y 'bad at' para habilidades."],
    ["GPR","A2","I'm afraid ______ spiders.","of","from","about","with","'Afraid of' = tener miedo de."],
    ["GPR","B1","Whether we go hiking depends ______ the weather.","on","of","from","in","'Depend on' es la colocación correcta."],

    // ===================== GRAMMAR: ADVERBS, TOO & ENOUGH =====================
    ["GAD","A2","Choose the correct sentence:","He is always late for meetings.","He always is late for meetings.","Always he is late for meetings.","He is late always for meetings.","Los adverbios de frecuencia van después del verbo 'to be' y antes de los demás verbos."],
    ["GAD","A2","This coffee is ______ hot to drink. Let's wait a minute.","too","enough","very much","so much","'Too + adjetivo' = demasiado (con resultado negativo)."],
    ["GAD","A2","He isn't old ______ to drive a car.","enough","too","very","so","'Adjetivo + enough' = lo suficientemente."],
    ["GAD","A2","I don't have ______ money to buy that car.","enough","too","very","so","'Enough + sustantivo' = suficiente."],
    ["GAD","A2","She speaks English very ______.","well","good","goodly","better than","'Well' es el adverbio de 'good'."],
    ["GAD","A2","Please drive ______; the road is wet.","carefully","careful","care","carefuly","El adverbio de modo se forma con -ly: carefully."],
    ["GAD","A2","I ______ go to the cinema—maybe once a year.","rarely","always","usually","often","'Rarely' = casi nunca."],
    ["GAD","A2","He ran ______ to catch the bus.","fast","fastly","fastest","more fastly","'Fast' es adjetivo y adverbio a la vez; 'fastly' no existe."],
    ["GAD","B1","The movie was ______ boring that I fell asleep.","so","such","too","very","'So + adjetivo + that' expresa consecuencia."],
    ["GAD","B1","It was ______ a good movie that we watched it twice.","such","so","too","very","'Such + a/an + adjetivo + sustantivo + that'."],

    // ===================== GRAMMAR: PHRASAL VERBS =====================
    ["GPH","B1","Can you ______ the music? I'm trying to study.","turn down","turn up","turn on","turn into","'Turn down' = bajar el volumen."],
    ["GPH","B1","I need to ______ this word in the dictionary.","look up","look after","look for","look out","'Look up' = buscar información (en un diccionario, internet)."],
    ["GPH","B1","Who ______ your cat when you travel?","looks after","looks up","looks into","looks out","'Look after' = cuidar."],
    ["GPH","B1","Don't ______! You're almost at the finish line.","give up","give away","give back","give off","'Give up' = rendirse."],
    ["GPH","B1","Please ______ the form and return it to reception.","fill out","fill up","fill into","fill off","'Fill out / fill in' = completar un formulario."],
    ["GPH","B1","Our flight ______ at 6 a.m., so we have to be at the airport by 4.","takes off","takes on","takes after","takes up","'Take off' = despegar."],
    ["GPH","B1","My son ______ his father; they look exactly alike.","takes after","takes off","takes up","takes over","'Take after' = parecerse a un familiar."],
    ["GPH","B1","We ran ______ of milk, so I'll go to the store.","out","away","off","over","'Run out of' = quedarse sin algo."],
    ["GPH","A2","I usually ______ at 6 a.m. on weekdays.","get up","get on","get over","get off","'Get up' = levantarse."],
    ["GPH","B1","It took her weeks to ______ the flu.","get over","get up","get off","get by","'Get over' = recuperarse de una enfermedad o situación difícil."],

    // ===================== VOCABULARY: FOOD & NUTRITION =====================
    ["VFN","A2","Foods that contain high amounts of vitamins, minerals, and fiber are considered ______.","nutritious","artificial","stale","tasteless","'Nutritious' describe alimentos ricos en nutrientes."],
    ["VFN","A2","To reduce plastic waste, many shoppers bring ______ bags to the grocery store.","reusable","disposable","fragile","temporary","'Reusable' = que se puede usar varias veces."],
    ["VFN","A2","Spinach, broccoli, and lettuce are green ______.","vegetables","dairy products","grains","seafood","Son verduras (vegetables)."],
    ["VFN","A2","Milk, cheese, and yogurt are ______ products.","dairy","grain","frozen","canned","'Dairy products' = productos lácteos."],
    ["VFN","B1","This bread is ______; it was baked a week ago.","stale","fresh","ripe","juicy","'Stale' = duro, viejo (pan)."],
    ["VFN","A2","Bananas turn yellow when they are ______.","ripe","raw","stale","spicy","'Ripe' = maduro (fruta)."],
    ["VFN","A2","Food that contains a lot of chili is ______.","spicy","bland","sour","sweet","'Spicy' = picante."],
    ["VFN","A2","Lemons have a ______ taste.","sour","sweet","salty","bland","'Sour' = ácido/agrio."],
    ["VFN","A2","A ______ is a list of instructions for preparing a dish.","recipe","receipt","menu","bill","'Recipe' = receta. No confundir con 'receipt' (recibo)."],
    ["VFN","A2","Could we have the ______, please? We'd like to pay.","check","recipe","menu","tip","'Check' (EE.UU.) o 'bill' (Reino Unido) = la cuenta."],
    ["VFN","A2","Fast food is often high in ______ and salt, which is bad for your health.","fat","fiber","vitamins","minerals","La comida rápida suele tener mucha grasa (fat) y sal."],
    ["VFN","A2","Ceviche is made with ______ fish marinated in lime juice.","raw","fried","grilled","roasted","El ceviche usa pescado crudo (raw) cocido en jugo de limón."],
    ["VFN","B1","Organic food is grown without chemical ______.","pesticides","flavors","recipes","portions","La agricultura orgánica no usa pesticidas químicos."],
    ["VFN","A2","Rice, wheat, and corn are ______.","grains","dairy","seafood","spices","'Grains' = cereales/granos."],

    // ===================== VOCABULARY: CULTURE & COMMUNICATION =====================
    ["VCC","A2","In many Asian cultures, bowing is a traditional way to ______ elders.","greet","ignore","interrupt","argue","'Greet' = saludar."],
    ["VCC","B1","Nonverbal communication includes facial expressions, posture, and ______.","gestures","grammar rules","essays","dictionaries","Los gestos son parte del lenguaje corporal."],
    ["VCC","B1","Shaking hands is a common ______ in business meetings.","custom","costume","accident","advertisement","'Custom' = costumbre. 'Costume' = disfraz."],
    ["VCC","A2","In some cultures, it is considered ______ to arrive late to a dinner party.","rude","polite","generous","punctual","'Rude' = descortés, maleducado."],
    ["VCC","A2","Saying 'please' and 'thank you' shows good ______.","manners","weather","grades","directions","'Good manners' = buenos modales."],
    ["VCC","A2","A person who speaks two languages fluently is ______.","bilingual","monolingual","illiterate","silent","'Bilingual' = que habla dos idiomas."],
    ["VCC","A2","When you don't understand a word, you can ask someone to ______ it.","explain","ignore","forget","delete","'Explain' = explicar."],
    ["VCC","B1","Making eye ______ shows that you are paying attention.","contact","touch","view","look","'Eye contact' = contacto visual."],
    ["VCC","A2","Emojis and texting have changed the way young people ______.","communicate","commute","compete","complain","'Communicate' = comunicarse."],
    ["VCC","B1","______ is very informal language used by a particular group, like 'cool' or 'awesome'.","Slang","Grammar","Accent","Dialogue","'Slang' = jerga."],
    ["VCC","B1","Her ______ tells me she is from Spain—she pronounces words differently.","accent","address","appearance","signature","'Accent' = acento (forma de pronunciar)."],
    ["VCC","B1","A ______ is a traditional story passed down through generations.","legend","receipt","headline","schedule","'Legend' = leyenda."],

    // ===================== VOCABULARY: CITIES & URBAN LIFE =====================
    ["VCU","B1","Heavy ______ during rush hour makes commuting stressful in large cities.","congestion","harvest","wildlife","silence","'Traffic congestion' = congestión vehicular."],
    ["VCU","B1","A ______ is someone who travels regularly between home and work.","commuter","tourist","pedestrian","pilot","'Commuter' = persona que se desplaza a diario al trabajo o estudio."],
    ["VCU","A2","A ______ is a person who is walking along the street, not driving.","pedestrian","commuter","passenger","resident","'Pedestrian' = peatón."],
    ["VCU","A2","People who live in an area are called its ______.","residents","tourists","visitors","strangers","'Residents' = residentes, habitantes."],
    ["VCU","A2","The city built a new ______ so people could walk safely next to the road.","sidewalk","skyscraper","parking lot","highway","'Sidewalk' = vereda/acera."],
    ["VCU","A2","A very tall building with many floors is a ______.","skyscraper","cottage","cabin","hut","'Skyscraper' = rascacielos."],
    ["VCU","A2","The ______ of Lima is about 10 million people.","population","pollution","location","position","'Population' = población."],
    ["VCU","A2","Big cities often suffer from air ______ caused by cars and factories.","pollution","population","decoration","celebration","'Air pollution' = contaminación del aire."],
    ["VCU","A2","The opposite of 'urban' is ______.","rural","modern","crowded","downtown","'Rural' = del campo."],
    ["VCU","A2","Downtown is very ______ during rush hour; there are people everywhere.","crowded","empty","peaceful","deserted","'Crowded' = lleno de gente, abarrotado."],
    ["VCU","B1","Roads, bridges, and public transportation are part of a city's ______.","infrastructure","atmosphere","agriculture","literature","'Infrastructure' = infraestructura."],
    ["VCU","B1","A ______ is a residential area on the edge of a city.","suburb","skyline","landmark","harbor","'Suburb' = zona residencial en las afueras."],
    ["VCU","B1","The Eiffel Tower is a famous ______ in Paris.","landmark","landscape","landlord","landfill","'Landmark' = lugar emblemático o punto de referencia."],

    // ===================== VOCABULARY: HEALTH & BODY =====================
    ["VHB","A2","Regular aerobic exercise helps strengthen your heart and improve blood ______.","circulation","pollution","decoration","instruction","'Blood circulation' = circulación sanguínea."],
    ["VHB","B1","Getting seven to eight hours of sleep each night helps your brain ______ from daily stress.","recover","suffer","complain","collapse","'Recover' = recuperarse."],
    ["VHB","A2","I have a ______; I think I ate something bad.","stomachache","sore throat","toothache","backache","'Stomachache' = dolor de estómago."],
    ["VHB","A2","I can't speak very well because I have a sore ______.","throat","back","knee","stomach","'Sore throat' = dolor de garganta."],
    ["VHB","A2","You have a high ______. Your temperature is 39°C.","fever","cough","injury","rash","'Fever' = fiebre."],
    ["VHB","B1","The doctor gave me a ______ for some antibiotics.","prescription","description","subscription","inscription","'Prescription' = receta médica."],
    ["VHB","A2","Eating a ______ diet means eating different kinds of healthy foods.","balanced","fried","heavy","junk","'Balanced diet' = dieta equilibrada."],
    ["VHB","B1","Too much stress can ______ your immune system.","weaken","strengthen","improve","boost","'Weaken' = debilitar."],
    ["VHB","A2","She broke her ______ playing soccer, so she can't walk.","leg","arm","finger","wrist","Sin poder caminar → se rompió la pierna (leg)."],
    ["VHB","A2","The ______ pumps blood through your body.","heart","lungs","liver","brain","'Heart' = corazón."],
    ["VHB","A2","Your ______ help you breathe.","lungs","kidneys","bones","muscles","'Lungs' = pulmones."],

    // ===================== VOCABULARY: CHALLENGES & MILESTONES =====================
    ["VCM","B1","Overcoming a major obstacle requires patience, effort, and ______.","perseverance","laziness","hesitation","boredom","'Perseverance' = perseverancia."],
    ["VCM","B1","Graduating from university is an important ______ in life.","milestone","mistake","obstacle","routine","'Milestone' = hito, momento importante."],
    ["VCM","A2","She finally ______ her goal of running a marathon.","achieved","failed","missed","lost","'Achieve a goal' = lograr una meta."],
    ["VCM","A2","Learning to drive was a big ______ for me; it was really difficult.","challenge","holiday","gift","shortcut","'Challenge' = reto, desafío."],
    ["VCM","B1","Don't be afraid of making mistakes; ______ is part of learning.","failure","luck","fame","wealth","'Failure' = fracaso."],
    ["VCM","B1","After years of hard work, she was ______ to manager.","promoted","fired","retired","hired","'Be promoted' = ser ascendido."],
    ["VCM","A2","He was very ______ after winning the gold medal.","proud","ashamed","bored","jealous","'Proud' = orgulloso."],
    ["VCM","B1","A person whose behavior others want to copy is a ______.","role model","beginner","stranger","spectator","'Role model' = modelo a seguir."],
    ["VCM","B1","Turning 18 is a ______ of passage in many cultures.","rite","right","write","ride","'Rite of passage' = rito de iniciación o transición."],

    // ===================== VOCABULARY: POSSESSIONS, SHOPPING & MONEY =====================
    ["VPV","B1","An old family photograph often has high ______ value even if it isn't worth much money.","sentimental","commercial","industrial","temporary","'Sentimental value' = valor emocional."],
    ["VPV","B1","My phone stopped working after two months, but it's still under ______.","warranty","discount","receipt","budget","'Warranty' = garantía."],
    ["VPV","A2","Keep the ______ in case you need to return the item.","receipt","recipe","refund","wallet","'Receipt' = recibo, comprobante."],
    ["VPV","B1","The store gave me a full ______ because the shirt was damaged.","refund","warranty","bargain","deposit","'Refund' = reembolso."],
    ["VPV","B1","This jacket was only $10. What a ______!","bargain","debt","loan","fee","'Bargain' = ganga."],
    ["VPV","B1","I'm saving money, so I made a monthly ______.","budget","bill","debt","tip","'Budget' = presupuesto."],
    ["VPV","A2","Can I pay by credit ______?","card","cash","coin","note","'Credit card' = tarjeta de crédito."],
    ["VPV","B1","If you borrow money from a bank, you get a ______.","loan","refund","salary","discount","'Loan' = préstamo."],
    ["VPV","B1","My grandmother's ring is a family ______ that has been passed down for generations.","heirloom","souvenir","bargain","gadget","'Heirloom' = reliquia familiar."],
    ["VPV","A2","I bought a keychain as a ______ of my trip to Machu Picchu.","souvenir","receipt","bill","loan","'Souvenir' = recuerdo de viaje."],
    ["VPV","A2","That designer bag is too ______; I can't afford it.","expensive","cheap","affordable","free","'Expensive' = caro. 'Afford' = poder pagar."],
    ["VPV","B1","Minimalists believe in owning ______ possessions.","fewer","much","a little","less of","Con contables en plural (possessions) se usa 'fewer'."],

    // ===================== VOCABULARY: ENVIRONMENT & NATURE =====================
    ["VEN","B1","Solar and wind power are examples of ______ energy sources.","renewable","exhaustible","toxic","fossil","'Renewable' = renovable."],
    ["VEN","B1","Deforestation destroys the natural ______ of thousands of animal species.","habitat","appliance","schedule","currency","'Habitat' = entorno natural de una especie."],
    ["VEN","A2","Recycling, reusing, and reducing help protect the ______.","environment","economy","entertainment","equipment","'Environment' = medio ambiente."],
    ["VEN","A2","Global ______ is the increase in Earth's average temperature.","warming","raining","freezing","drying","'Global warming' = calentamiento global."],
    ["VEN","A2","Many species are ______ because their habitats are disappearing.","endangered","dangerous","domestic","delighted","'Endangered' = en peligro de extinción."],
    ["VEN","A2","The dinosaurs became ______ about 66 million years ago.","extinct","endangered","alive","domestic","'Extinct' = extinto."],
    ["VEN","B1","A long period without rain is called a ______.","drought","flood","storm","hurricane","'Drought' = sequía."],
    ["VEN","A2","Heavy rains caused a ______ in the town; many houses were underwater.","flood","drought","earthquake","volcano","'Flood' = inundación."],
    ["VEN","B1","Cutting down large areas of trees is called ______.","deforestation","reforestation","irrigation","evaporation","'Deforestation' = deforestación."],
    ["VEN","A2","Plastic ______ in the ocean harms sea turtles and fish.","waste","energy","oxygen","habitat","'Plastic waste' = residuos plásticos."],
    ["VEN","B1","The Amazon rainforest is home to an incredible ______ of plants and animals.","variety","vacancy","vehicle","volume","'Variety' = variedad."],
    ["VEN","B1","We should ______ water by taking shorter showers.","conserve","waste","pollute","spill","'Conserve' = conservar, ahorrar."],
    ["VEN","B1","Carbon ______ are the gases released when we burn fossil fuels.","emissions","permissions","admissions","missions","'Emissions' = emisiones."],

    // ===================== VOCABULARY: WORK & CAREERS =====================
    ["VWC","A2","Before attending a job interview, you should update your ______ with your latest skills.","resume","receipt","recipe","novel","'Resume' (CV) = hoja de vida."],
    ["VWC","B1","Good teamwork depends on clear communication and mutual ______ among colleagues.","respect","envy","conflict","neglect","'Mutual respect' = respeto mutuo."],
    ["VWC","A2","I'm going to ______ for a job at a tech company.","apply","hire","employ","resign","'Apply for a job' = postular a un trabajo."],
    ["VWC","A2","The company decided to ______ ten new employees.","hire","apply","quit","retire","'Hire' = contratar."],
    ["VWC","A2","He wasn't happy at his job, so he decided to ______.","quit","hire","apply","promote","'Quit' = renunciar, dejar el trabajo."],
    ["VWC","A2","My ______ is $2,000 a month.","salary","fare","fee","tip","'Salary' = sueldo."],
    ["VWC","A2","Your ______ is the person who manages you at work.","boss","client","customer","colleague","'Boss' = jefe."],
    ["VWC","A2","A ______ is someone you work with.","colleague","competitor","stranger","neighbor","'Colleague' = colega, compañero de trabajo."],
    ["VWC","B1","Working from home is also called ______ work.","remote","manual","part","night","'Remote work' = trabajo remoto."],
    ["VWC","A2","A ______ job has fewer hours than a full-time job.","part-time","overtime","full-time","lifetime","'Part-time' = medio tiempo."],
    ["VWC","B1","An ______ is a student who works for a short time to gain experience.","intern","employer","owner","retiree","'Intern' = practicante."],
    ["VWC","B1","She has strong ______ skills; she can manage a team well.","leadership","spelling","driving","typing","'Leadership' = liderazgo."],
    ["VWC","A2","When people stop working because of their age, they ______.","retire","resign","recruit","relax","'Retire' = jubilarse."],
    ["VWC","A2","Your boss wants the report by Friday; that's the ______.","deadline","headline","timeline","guideline","'Deadline' = fecha límite."],

    // ===================== VOCABULARY: TRAVEL & EXPLORATION =====================
    ["VTE","A2","Make sure you check the expiration date on your ______ before booking an international flight.","passport","boarding pass","luggage","menu","El pasaporte es obligatorio en viajes internacionales."],
    ["VTE","A2","I'd like a ______ ticket, please. I'm coming back on Sunday.","round-trip","one-way","single","boarding","'Round-trip' = ida y vuelta."],
    ["VTE","A2","Your flight has been ______ because of the storm.","canceled","booked","boarded","packed","'Canceled' = cancelado."],
    ["VTE","A2","Please show your ______ pass at the gate.","boarding","passport","luggage","travel","'Boarding pass' = tarjeta de embarque."],
    ["VTE","A2","We ______ a room at a hotel near the beach.","booked","checked","landed","departed","'Book' = reservar."],
    ["VTE","A2","I always ______ my suitcase the night before a trip.","pack","board","land","check out","'Pack' = empacar, hacer la maleta."],
    ["VTE","A2","Machu Picchu is one of the most popular tourist ______ in South America.","destinations","departures","directions","decisions","'Destination' = destino."],
    ["VTE","B1","When you move to another country, you might experience culture ______.","shock","show","shop","shift","'Culture shock' = choque cultural."],
    ["VTE","A2","The plane will ______ in Bogotá at 10:30 p.m.","land","take off","board","pack","'Land' = aterrizar."],
    ["VTE","A2","A person who travels to discover unknown places is an ______.","explorer","employer","engineer","editor","'Explorer' = explorador."],
    ["VTE","A2","Excuse me, how do I get ______ the train station?","to","at","in","on","'Get to' + lugar = llegar a."],
    ["VTE","A2","Our hotel room has an amazing ______ of the ocean.","view","visit","voyage","vision","'View' = vista."],
    ["VTE","B1","Backpackers often stay in ______ because they are cheap.","hostels","hospitals","resorts","mansions","'Hostel' = albergue económico."],
    ["VTE","B1","A ______ is a long journey by sea or in space.","voyage","commute","errand","stroll","'Voyage' = travesía."],

    // ===================== VOCABULARY: SPORTS & FREE TIME =====================
    ["VSP","A2","In soccer, you can't touch the ball with your ______ unless you're the goalkeeper.","hands","feet","head","chest","Solo el arquero puede usar las manos."],
    ["VSP","A2","We ______ yoga every morning.","do","play","go","make","'Do' con actividades individuales sin pelota (yoga, karate)."],
    ["VSP","A2","My brother ______ tennis on weekends.","plays","does","goes","makes","'Play' con deportes de pelota o competencia."],
    ["VSP","A2","Let's ______ swimming this afternoon.","go","play","do","make","'Go' con actividades terminadas en -ing (swimming, running)."],
    ["VSP","A2","The final score was 2–2; it was a ______.","tie","win","loss","goal","'Tie' (EE.UU.) / 'draw' (Reino Unido) = empate."],
    ["VSP","A2","The ______ blew the whistle to end the match.","referee","spectator","coach","fan","'Referee' = árbitro."],
    ["VSP","A2","A ______ trains athletes and helps them improve.","coach","referee","fan","spectator","'Coach' = entrenador."],
    ["VSP","A2","My favorite ______ is reading; I do it every evening for fun.","hobby","chore","duty","task","'Hobby' = pasatiempo."],
    ["VSP","A2","Washing the dishes and doing laundry are household ______.","chores","hobbies","sports","leisure","'Chores' = tareas domésticas."],
    ["VSP","A2","Extreme sports like skydiving involve a lot of ______.","risk","rest","routine","silence","'Risk' = riesgo."],
    ["VSP","A2","The stadium was full of ______ cheering for their team.","fans","referees","coaches","judges","'Fans' = aficionados, hinchas."],

    // ===================== VOCABULARY: TECHNOLOGY & INNOVATION =====================
    ["VTI","A2","You need a strong Wi-Fi ______ to stream videos.","connection","collection","correction","conversation","'Connection' = conexión."],
    ["VTI","A2","Don't forget to ______ your files before turning off the computer.","save","spend","print","waste","'Save' = guardar."],
    ["VTI","A2","An ______ is a program you download to your phone.","app","charger","cable","screen","'App' = aplicación."],
    ["VTI","A2","My battery is low. Where's my ______?","charger","keyboard","mouse","speaker","'Charger' = cargador."],
    ["VTI","B1","An ______ is a new idea, method, or device.","innovation","invitation","imitation","inspection","'Innovation' = innovación."],
    ["VTI","A2","Artificial ______ allows computers to learn and make decisions.","intelligence","interest","influence","instruction","'Artificial intelligence' (AI) = inteligencia artificial."],
    ["VTI","A2","Create a strong ______ to protect your account.","password","keyboard","screenshot","download","'Password' = contraseña."],
    ["VTI","B1","Social media ______ like Instagram and TikTok are very popular among teenagers.","platforms","platters","plates","plans","'Platform' = plataforma."],
    ["VTI","B1","Smart home ______ can turn on your lights with a voice command.","devices","advices","divisions","decisions","'Device' = dispositivo."],

    // ===================== VOCABULARY: WORD FORMATION & COLLOCATIONS =====================
    ["VCO","B1","Thomas Edison is famous for the ______ of the phonograph.","invention","inventor","invent","inventive","Después de 'the' se necesita un sustantivo: invention."],
    ["VCO","B1","Can you ______ me a favor?","do","make","take","have","Colocación fija: 'do someone a favor'."],
    ["VCO","B1","I need to ______ a decision quickly.","make","do","have done","get","Colocación fija: 'make a decision'."],
    ["VCO","A2","She ______ a lot of mistakes in her first essay.","made","did","took","had","Colocación fija: 'make mistakes'."],
    ["VCO","A2","The opposite of 'patient' is ______.","impatient","unpatient","dispatient","nonpatient","Prefijo 'im-' delante de palabras que empiezan con p/m: impatient."],
    ["VCO","B1","The opposite of 'responsible' is ______.","irresponsible","unresponsible","inresponsible","disresponsible","Prefijo 'ir-' delante de palabras que empiezan con r."],
    ["VCO","A2","The noun form of 'decide' is ______.","decision","decidement","decidance","decisive","decide → decision."],
    ["VCO","A2","The adjective form of 'danger' is ______.","dangerous","dangerful","dangery","endanger","danger → dangerous."],
    ["VCO","A2","Can you ______ a photo of us in front of the cathedral?","take","make","do","have","Colocación fija: 'take a photo'."],
    ["VCO","A2","I'm very ______ in history documentaries.","interested","interesting","interest","interests","Adjetivo -ed describe cómo se siente una persona."],
    ["VCO","A2","The lecture was so ______ that half the students fell asleep.","boring","bored","bore","boredom","Adjetivo -ing describe la cosa que causa el sentimiento."],
    ["VCO","B1","She felt ______ after the long trip.","exhausted","exhausting","exhaust","exhaustion","Sentimiento de la persona → adjetivo -ed."],
    ["VCO","B1","We need to ______ attention to the instructions.","pay","put","make","do","Colocación fija: 'pay attention'."],
    ["VCO","A2","The adverb form of 'happy' is ______.","happily","happyly","happly","happiness","Adjetivos terminados en -y cambian a -ily."],

    // ===================== SKILLS: FUNCTIONAL LANGUAGE & CONVERSATION =====================
    ["FLC","A2","Which expression is best for polite small talk when meeting a classmate for the first time?","Where are you from, and what are you studying?","How much rent do you pay?","Why are you wearing that?","Give me your password.","Preguntar por origen y estudios es un tema neutro y amable."],
    ["FLC","B1","How can you politely disagree with someone during a class discussion?","I see your point, but I look at it a bit differently.","You're completely wrong.","Stop talking now.","That makes zero sense.","Reconocer la idea del otro antes de dar tu postura es la forma diplomática."],
    ["FLC","A2","Complete the instructions: 'First, plug in the device. ______, press the power button.'","Next","Finally","Although","However","'Next' o 'Then' introducen el paso intermedio de una secuencia."],
    ["FLC","A2","What do you say when you didn't hear someone clearly?","Sorry, could you repeat that?","Speak!","What's your problem?","I don't care.","Pedir que repitan de forma cortés: 'Could you repeat that?'"],
    ["FLC","A2","What is the most polite way to ask for something in a restaurant?","Could I have the menu, please?","Give me the menu.","Menu now.","I want menu.","'Could I have..., please?' es la petición cortés estándar."],
    ["FLC","A2","Your friend says, 'I passed my driving test!' What's an appropriate response?","Congratulations! That's great news!","Never mind.","Bless you!","Excuse me.","'Congratulations' = felicitaciones."],
    ["FLC","A2","Someone says, 'Thank you so much for your help.' You answer:","You're welcome.","Yes, I know.","Don't thank.","Same to you.","'You're welcome' = de nada."],
    ["FLC","A2","Which sentence makes a suggestion?","Why don't we go to the new café?","We must go café now.","You go café.","Going café, yes?","'Why don't we...?' y 'Let's...' sirven para sugerir."],
    ["FLC","B1","Which phrase shows strong agreement?","I couldn't agree more.","I'm not so sure about that.","I see it differently.","I disagree completely.","'I couldn't agree more' = estoy totalmente de acuerdo."],
    ["FLC","B1","Which phrase is used to ask for someone's opinion?","What do you think about...?","I think that...","In my opinion...","I'm sure that...","Las demás opciones expresan tu opinión; solo una la pide."],
    ["FLC","B1","You want to interrupt a meeting politely. What do you say?","Sorry to interrupt, but may I add something?","Be quiet, I'm talking.","Stop, listen to me.","Whatever, my turn.","Pedir disculpas antes de interrumpir es lo apropiado."],
    ["FLC","A2","Which expression is used to ask for directions?","Excuse me, how do I get to the bank?","Where's the bank, quickly!","Bank where?","Show me bank.","'Excuse me, how do I get to...?' es la forma estándar."],
    ["FLC","B1","A friend invites you to a party but you can't go. Which reply is most polite?","Thanks for inviting me, but I'm afraid I can't make it.","No, I don't want to.","Parties are boring.","Maybe, maybe not. Whatever.","Agradecer y usar 'I'm afraid I can't' suaviza el rechazo."],
    ["FLC","B1","Which connector introduces a contrasting idea?","However, ...","In addition, ...","For example, ...","As a result, ...","'However' = sin embargo (contraste)."],
    ["FLC","B1","Which connector shows a result?","Therefore, ...","Although ...","However, ...","For instance, ...","'Therefore' = por lo tanto (consecuencia)."],
    ["FLC","A2","Which phrase introduces an example?","For instance, ...","In conclusion, ...","Nevertheless, ...","Instead, ...","'For instance' = por ejemplo."],
    ["FLC","A2","On the phone: 'Sorry, Mr. Ramos isn't here right now. Can I ______ a message?'","take","make","do","give","Colocación telefónica: 'take a message'."],
    ["FLC","A2","Which phrase is appropriate to end a formal email?","Best regards,","See ya!","Bye bye!!","Later, dude.","'Best regards' o 'Kind regards' son cierres formales."],
    ["FLC","A2","You arrive at a hotel where you booked a room. What do you say?","Hi, I have a reservation under the name Pérez.","Give me a room.","Where's my bed?","I sleep here tonight, OK?","Es la forma estándar de hacer el check-in."],

    // ===================== SKILLS: PRONUNCIATION & SPEAKING =====================
    ["PSS","B1","In spoken English, which words are normally stressed in a sentence?","Content words (nouns, main verbs, adjectives)","Only prepositions and articles","Auxiliary verbs in affirmative sentences","Every syllable with equal force","El inglés es 'stress-timed': las palabras con contenido llevan el acento."],
    ["PSS","B1","When a speaker says 'turn_it_off' smoothly as if it were one word, what feature is happening?","Linking","Silent letters","Spelling shift","Capitalization","El 'linking' une consonante final con la vocal inicial siguiente."],
    ["PSS","B1","How is the '-ed' pronounced in 'worked'?","/t/","/d/","/ɪd/","/ed/ like in 'bed'","Después de sonidos sordos (k, p, s, sh, ch, f) el -ed suena /t/."],
    ["PSS","B1","How is the '-ed' pronounced in 'wanted'?","/ɪd/","/t/","/d/","/ed/ like in 'bed'","Después de /t/ o /d/ el -ed suena /ɪd/ (sílaba extra)."],
    ["PSS","B1","How is the '-ed' pronounced in 'played'?","/d/","/t/","/ɪd/","/ed/ like in 'bed'","Después de sonidos sonoros y vocales el -ed suena /d/."],
    ["PSS","A2","Which word has a silent letter?","knife","kitchen","basket","market","En 'knife' la 'k' es muda."],
    ["PSS","B1","Where is the stress in the word 'photographer'?","pho-TO-gra-pher","PHO-to-gra-pher","pho-to-GRA-pher","pho-to-gra-PHER","Se acentúa la segunda sílaba: phoTOgrapher."],
    ["PSS","A2","Where is the stress in 'computer'?","com-PU-ter","COM-pu-ter","com-pu-TER","Equal stress on all syllables","Se acentúa la segunda sílaba: comPUter."],
    ["PSS","A2","In fast, informal speech, 'going to' is often pronounced as:","gonna","wanna","gotta","kinda","'Gonna' = going to; 'wanna' = want to; 'gotta' = got to."],
    ["PSS","B1","Which word rhymes with 'through'?","blue","though","tough","rough","'Through' /θruː/ rima con 'blue' /bluː/."],
    ["PSS","A2","Which pair of words sounds exactly the same (homophones)?","write / right","walk / work","live / leave","ship / sheep","'Write' y 'right' se pronuncian /raɪt/."],
    ["PSS","B1","In Wh- questions (What, Where, Why), the intonation usually ______ at the end.","falls","rises","stays flat","disappears","Las preguntas Wh- suelen terminar con entonación descendente."],
    ["PSS","B1","In yes/no questions, the intonation usually ______ at the end.","rises","falls","stays flat","stops","Las preguntas de sí/no suelen terminar con entonación ascendente."],
    ["PSS","B1","Which word has the same long /iː/ sound as 'sheep'?","feet","fit","ship","bit","'Feet' tiene /iː/ largo; 'fit', 'ship', 'bit' tienen /ɪ/ corto."],
    ["PSS","B1","Good presenters use ______ to emphasize important ideas.","pauses","fillers like 'um'","a monotone voice","fast mumbling","Las pausas dan énfasis y tiempo al público para procesar."],

    // ===================== SKILLS: READING COMPREHENSION =====================
    ["RC","B1","Passage: 'Vertical farming grows crops in stacked layers indoors using LED lights and 90% less water than traditional farms.' What is a key advantage of vertical farming?","It saves a large amount of water.","It requires huge rural land areas.","It only works during summer.","It eliminates the need for electricity.","El texto dice que usa 90% menos agua."],
    ["RC","B1","Passage: 'Although digital maps have replaced paper maps for most drivers, understanding basic geography remains essential when batteries die.' What does the author suggest?","Basic geographic knowledge is still useful despite technology.","Paper maps are faster than GPS.","Drivers should never use smartphones.","Batteries last forever on road trips.","Saber orientarse sigue siendo útil cuando la tecnología falla."],
    ["RC","B1","Passage: 'Micro-habits—such as reading five pages a day—seem small at first, yet they compound into remarkable progress over a year.' What does 'compound' mean here?","Accumulate and grow over time","Disappear quickly","Become impossible","Stay completely flat","'Compound' = acumularse y crecer con el tiempo."],
    ["RC","B1","Passage: 'Citizen scientists help researchers by recording bird sightings in their neighborhoods via mobile apps.' How do regular people contribute to research?","By collecting and sharing local observations","By building satellites","By writing university laws","By funding laboratories","Registran avistamientos locales con apps."],
    ["RC","A2","Passage: 'Street markets not only offer fresh produce at fair prices, but they also serve as lively social hubs for neighbors.' What are the two benefits mentioned?","Affordable fresh food and community interaction","Free parking and luxury clothes","Late-night movies and quiet libraries","Imported electronics and fast Wi-Fi","Productos frescos a buen precio y punto de encuentro social."],
    ["RC","A2","Passage: 'Maria wakes up at 5 a.m. every day to practice the violin before school. She dreams of playing with a national orchestra.' Why does Maria wake up early?","To practice the violin","To go jogging","To study math","To cook breakfast","El texto lo dice explícitamente."],
    ["RC","B1","Passage: 'The coffee shop opened in 2015 with only three tables. Today it employs twenty people and has two branches.' What can we infer?","The business has grown successfully.","It closed in 2015.","It has always been big.","It only sells tea.","Pasó de 3 mesas a 20 empleados y 2 sucursales: creció."],
    ["RC","A2","Passage: 'Sleeping less than six hours a night can affect memory, mood, and concentration, research shows.' According to the text, lack of sleep can ______.","harm your ability to concentrate","improve your memory","make you taller","increase your salary","Menciona efectos negativos en memoria, ánimo y concentración."],
    ["RC","A2","Passage: 'Unlike most birds, penguins cannot fly. However, they are excellent swimmers, and some can dive deeper than 500 meters.' Which statement is TRUE?","Penguins are strong swimmers.","Penguins fly long distances.","Penguins avoid water.","Penguins cannot dive.","El texto dice que son excelentes nadadores."],
    ["RC","B1","Passage: 'Tom wanted to save money, so he stopped eating out and started cooking at home. After six months, he had saved enough for a trip to Brazil.' What was the result of Tom's decision?","He could afford a trip.","He became a professional chef.","He spent more money.","He moved to Brazil permanently.","Ahorró lo suficiente para viajar."],
    ["RC","B1","Passage: 'Bilingual people often switch between languages depending on who they are talking to. This is called code-switching.' What is code-switching?","Changing between languages in conversation","Writing computer code","Learning a third language","Forgetting your first language","Es alternar idiomas según el interlocutor."],
    ["RC","A2","Passage: 'The festival was supposed to take place outdoors, but due to heavy rain, organizers moved it to the city's convention center.' Why did the festival change location?","Because of bad weather","Because tickets sold out","Because the center was cheaper","Because the band canceled","'Due to heavy rain' = por la lluvia."],
    ["RC","B1","Passage: 'Many people believe goldfish have a three-second memory. In fact, studies show they can remember things for months.' The author's purpose is to ______.","correct a common myth","sell goldfish","explain how to feed fish","compare fish and dogs","'In fact' introduce el dato que corrige la creencia popular."],
    ["RC","B1","Passage: 'Lucía is a nurse. She works night shifts three times a week and studies for her master's degree on her days off.' What can we infer about Lucía?","She is busy and hardworking.","She works only during the day.","She has finished her studies.","She doesn't have a job.","Trabaja de noche y estudia en sus días libres."],
    ["RC","B1","Passage: 'Before the printing press, books were copied by hand, which made them rare and expensive.' Why were books expensive?","They had to be copied by hand.","Paper did not exist.","Nobody could read.","They were printed in gold.","'Which made them rare and expensive' se refiere a copiarlos a mano."],
    ["RC","B1","Passage: 'Remote work has given employees more flexibility, but some say it makes them feel isolated from their colleagues.' What disadvantage is mentioned?","Feeling isolated","Less flexibility","Longer commutes","Lower salaries","'Isolated' = aislado."],
    ["RC","A2","Passage: 'The museum is open Tuesday to Sunday, 9 a.m. to 5 p.m. Admission is free on the first Sunday of every month.' When can you visit for free?","On the first Sunday of the month","Every Monday","Every day after 5 p.m.","On Tuesdays","Lo indica la segunda oración."],
    ["RC","B1","Passage: 'Although the hike to the lagoon is challenging, the breathtaking view at the top makes the effort worthwhile.' What does 'worthwhile' mean?","Worth the time or effort","Very dangerous","Too expensive","Impossible to finish","'Worthwhile' = que vale la pena."],
    ["RC","B1","Passage: 'Bees pollinate about one-third of the crops we eat. Without them, foods like apples and almonds would become scarce.' What does 'scarce' mean?","In short supply; hard to find","Very cheap","Delicious","Frightening","'Scarce' = escaso."],
    ["RC","B1","Passage: 'Daniel moved from a small village to Lima. At first the noise and traffic bothered him, but now he enjoys the city's energy.' How have Daniel's feelings changed?","From negative to positive","From positive to negative","They haven't changed","He wants to leave immediately","Al inicio le molestaba; ahora disfruta la ciudad."],

    // ===================== SKILLS: ERROR IDENTIFICATION =====================
    ["EI","B1","Identify the grammatically CORRECT sentence:","She visited Lima last month.","She has visited Lima last month.","She did visited Lima last month.","She visiting Lima last month.","Con 'last month' se usa pasado simple."],
    ["EI","B1","Identify the grammatically CORRECT sentence:","There are many people in the auditorium.","There are much people in the auditorium.","There is many people in the auditorium.","There are a little people in the auditorium.","'People' es plural contable: are many."],
    ["EI","B1","Identify the grammatically CORRECT sentence:","He is taller than his brother.","He is more taller than his brother.","He is tallest than his brother.","He is tall than his brother.","Adjetivos cortos: -er sin 'more'."],
    ["EI","B1","Identify the grammatically CORRECT sentence:","I have lived here for five years.","I live here since five years.","I am living here for five years ago.","I lived here since five years.","Presente perfecto + 'for' + periodo."],
    ["EI","A2","Identify the grammatically CORRECT sentence:","She doesn't like coffee.","She don't like coffee.","She doesn't likes coffee.","She not like coffee.","Tercera persona: doesn't + verbo base."],
    ["EI","B1","Identify the grammatically CORRECT sentence:","If it rains, we will stay home.","If it will rain, we will stay home.","If it rains, we stay will home.","If it rained, we will stay home.","Primer condicional: If + presente, will + verbo."],
    ["EI","B1","Identify the grammatically CORRECT sentence:","I'm looking forward to seeing you.","I'm looking forward to see you.","I look forward see you.","I'm looking forward for seeing you.","'Look forward to' + gerundio."],
    ["EI","B1","Identify the grammatically CORRECT sentence:","Can you give me some advice?","Can you give me an advice?","Can you give me some advices?","Can you give me a few advice?","'Advice' es incontable: some advice, nunca 'an advice' ni 'advices'."],
    ["EI","B1","Identify the grammatically CORRECT sentence:","He used to play soccer when he was young.","He use to play soccer when he was young.","He used to playing soccer when he was young.","He was used play soccer when he was young.","Afirmativo: used to + verbo base."],
    ["EI","B1","Identify the grammatically CORRECT sentence:","The letter was written by my grandmother.","The letter was wrote by my grandmother.","The letter is write by my grandmother.","The letter has written by my grandmother.","Pasiva: was + participio (written)."],
    ["EI","A2","Find the error: 'She go to the gym every morning.'","go → goes","gym → gyms","every → all","morning → mornings","Tercera persona singular en presente simple lleva -s/-es."],
    ["EI","A2","Find the error: 'I didn't went to class yesterday.'","went → go","didn't → don't","class → classes","yesterday → tomorrow","Después de 'didn't' el verbo va en forma base."],
    ["EI","A2","Find the error: 'People is waiting outside.'","is → are","waiting → wait","outside → outsides","is → be","'People' es plural: are."],

    // ===================== SKILLS: TED TALKS & CRITICAL THINKING =====================
    ["TED","B1","When summarizing a TED Talk, what should you focus on first?","The speaker's core idea and main supporting examples","The color of the stage curtains","Every single filler word used","The exact duration in milliseconds","Un buen resumen sintetiza la tesis central y sus argumentos clave."],
    ["TED","B1","Which phrase best introduces evidence from a speaker or article?","According to the speaker, ...","By accident, ...","Without listening, ...","On the other hand, nobody...","'According to...' atribuye ideas o datos a una fuente."],
    ["TED","A2","TED's slogan describes talks as 'ideas worth ______'.","spreading","selling","hiding","forgetting","'Ideas worth spreading' = ideas que vale la pena difundir."],
    ["TED","B1","Which strategy helps a speaker connect emotionally with the audience?","Telling a personal story","Reading slides word for word","Avoiding eye contact","Speaking in a monotone","Las historias personales generan conexión y empatía."],
    ["TED","B1","What is a 'call to action' at the end of a talk?","An invitation for the audience to do something","A phone call during the talk","A list of references","The speaker's biography","Invita al público a actuar o cambiar algo."],
    ["TED","A2","Which is a FACT rather than an opinion?","Water freezes at 0°C.","Summer is the best season.","Cats are better than dogs.","Jazz is boring.","Un hecho se puede comprobar objetivamente."],
    ["TED","A2","Which statement is an OPINION?","Online learning is more enjoyable than classroom learning.","Peru is in South America.","The Earth orbits the Sun.","There are seven days in a week.","Una opinión expresa un juicio personal ('more enjoyable')."],
    ["TED","B1","When a speaker uses statistics like '70% of people...', the purpose is usually to ______.","support their argument with evidence","confuse the audience","fill time","entertain with jokes","Los datos sirven como evidencia."],
    ["TED","B1","Predicting a talk's content from its title before watching helps you ______.","activate background knowledge and understand better","skip the talk","memorize every word","ignore the speaker","Predecir activa conocimientos previos y mejora la comprensión."],
    ["TED","B1","Which question is best for critically evaluating a speaker's claim?","What evidence supports this idea?","What is the speaker wearing?","How tall is the speaker?","How many people are in the audience?","El pensamiento crítico examina la evidencia."],
    ["TED","A2","A good presentation usually has three parts: introduction, body, and ______.","conclusion","confusion","contribution","complication","Introducción, desarrollo y conclusión."],
    ["TED","A2","Which phrase signals that a speaker is summarizing?","To sum up, ...","First of all, ...","For example, ...","On the other hand, ...","'To sum up' = en resumen."]
  ];

  // ID estable basado en el texto (no cambia si reordenas o agregas preguntas)
  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(36);
  }

  const BANCO = DATA.map((r) => {
    const [key, level, q, correct, w1, w2, w3, explanation] = r;
    const topic = T[key] || key;
    const section = topic.split(" - ")[0];
    return {
      id: "we2-" + hash(q + "|" + correct),
      topic: topic,
      topicShort: topic.split(" - ").slice(1).join(" - ") || topic,
      section: section,
      level: level,
      q: q,
      options: [correct, w1, w2, w3],
      answer: 0,
      explanation: explanation
    };
  });

  window.BANCO_INGLES = BANCO;
})();
