/* MedCode Academy — knowledge base that fills every code page (chapter-level guidance + sibling codes + examples). */
(function () {
  const D = window.DATA;
  // per chapter: [clinical context EN, AR], [coding rule EN, AR], excludes note (EN)
  const C = [
    [['Infectious or parasitic disease caused by a bacterium, virus, fungus or parasite.', 'مرض معدٍ أو طفيلي سببه جرثومة أو فيروس أو فطر أو طفيلي.'], ['Add a code from B95–B97 to name the organism when the category does not already specify it.', 'أضف رمزًا من B95–B97 لتحديد الكائن المسبب إذا لم تحدده الفئة.'], 'Localised infections are coded to the relevant body-system chapter'],
    [['Abnormal growth of cells; behaviour (malignant, in situ, benign, uncertain) decides the code.', 'نمو غير طبيعي للخلايا؛ يحدد سلوك الورم (خبيث، موضعي، حميد، غير مؤكد) الرمز.'], ['Code the primary site first; secondary (metastatic) sites get their own C77–C79 codes. Use the morphology only to confirm behaviour.', 'رمّز الموضع الأولي أولًا وللانتقالات C77–C79 رموزها الخاصة. استخدم الشكل النسيجي لتأكيد السلوك.'], 'Neoplasm complicating pregnancy (O9-, O99.8); benign tumours of other chapters when specified'],
    [['Disorder of blood cells, clotting or immune mechanisms.', 'اضطراب في خلايا الدم أو التخثر أو الآليات المناعية.'], ['Code the type or cause of the anaemia/disorder; do not use a symptom code when a diagnosis is stated.', 'رمّز نوع الاضطراب أو سببه ولا تستخدم رمز عرض عند وجود تشخيص مذكور.'], 'Autoimmune disease NOS (M30–M36); transient neonatal blood disorders (P50–P61)'],
    [['Hormonal, nutritional or metabolic disorder.', 'اضطراب هرموني أو غذائي أو استقلابي.'], ['Use the 4th character to record complications (e.g. renal, eye, neurological) and code every documented one.', 'استخدم الرمز الرابع لتسجيل المضاعفات (كلوية أو عينية أو عصبية) ورمّز كل مضاعفة موثقة.'], 'Transitory neonatal endocrine disorders (P70–P74); complications of pregnancy (O-)'],
    [['Psychiatric or behavioural condition diagnosed by clinical criteria.', 'حالة نفسية أو سلوكية تُشخَّص بمعايير سريرية.'], ['Code only the diagnosis stated by the clinician; substance disorders need the substance (F10–F19) and the clinical state.', 'رمّز التشخيص الذي ذكره الطبيب فقط؛ واضطرابات المواد تتطلب تحديد المادة (F10–F19) والحالة السريرية.'], 'Symptoms and signs (R-) when no diagnosis is made'],
    [['Disease of the brain, spinal cord, nerves or neuromuscular junction.', 'مرض يصيب الدماغ أو النخاع أو الأعصاب أو الوصل العصبي العضلي.'], ['Code the underlying disease; sequence a dagger (†) cause before its asterisk (*) manifestation where both exist.', 'رمّز المرض الكامن، وقدّم رمز الخنجر (†) على رمز النجمة (*) عند وجودهما.'], 'Cerebrovascular disease (I60–I69); injuries (S-); neoplasms (C-, D-)'],
    [['Disorder of the eye, orbit or eyelid.', 'اضطراب في العين أو الحجاج أو الجفن.'], ['Record laterality (right, left, both) when the record states it.', 'سجّل الجانب (أيمن، أيسر، كلاهما) إذا ذكره السجل.'], 'Injuries (S05); neoplasms (C69, D31)'],
    [['Disorder of the external, middle or inner ear.', 'اضطراب في الأذن الخارجية أو الوسطى أو الداخلية.'], ['Use an extra code from Chapter I or X for the infection when documented.', 'أضف رمزًا من الفصل I أو X للعدوى عند توثيقها.'], 'Injuries (S00–S09); neoplasms (C-, D-)'],
    [['Disease of the heart or blood vessels.', 'مرض في القلب أو الأوعية الدموية.'], ['Hypertension with heart or kidney involvement has combination codes (I11–I13); do not code them separately.', 'لفرط الضغط مع إصابة القلب أو الكلى رموز مركبة (I11–I13) ولا تُرمَّز منفصلة.'], 'Complications of pregnancy (O-); congenital anomalies (Q20–Q28)'],
    [['Disease of the airways, lungs or pleura.', 'مرض في المجاري الهوائية أو الرئتين أو الجنبة.'], ['Add a code for the infectious agent (B95–B98) and for tobacco use or exposure where documented.', 'أضف رمزًا للعامل المعدي (B95–B98) وللتدخين أو التعرض عند توثيقه.'], 'Neonatal respiratory conditions (P22–P28); congenital malformations (Q30–Q34)'],
    [['Disease of the mouth, gut, liver, gallbladder or pancreas.', 'مرض في الفم أو الأمعاء أو الكبد أو المرارة أو البنكرياس.'], ['Code the most specific site and note any complication (obstruction, perforation, bleeding) in the 4th character.', 'رمّز الموضع الأدق ودوّن أي مضاعفة (انسداد، ثقب، نزف) في الرمز الرابع.'], 'Symptoms such as abdominal pain (R10) when a diagnosis is established'],
    [['Disorder of skin, hair, nails or subcutaneous tissue.', 'اضطراب في الجلد أو الشعر أو الأظافر أو النسيج تحت الجلد.'], ['Add a code from Chapter I for the organism when an infection is documented.', 'أضف رمزًا من الفصل I للكائن المسبب عند توثيق عدوى.'], 'Skin infections specific to a chapter I disease; neoplasms (C43–C44)'],
    [['Disorder of joints, bones, muscles or connective tissue.', 'اضطراب في المفاصل أو العظام أو العضلات أو النسيج الضام.'], ['Use the optional 5th character for the anatomical site when your coding rules require it.', 'استخدم الرمز الخامس الاختياري للموضع التشريحي إذا اشترطته قواعد الترميز.'], 'Injuries (S-, T-); compartment syndrome (T79.6)'],
    [['Disease of the kidneys, urinary tract or genital organs.', 'مرض في الكلى أو المسالك البولية أو الأعضاء التناسلية.'], ['Add a code for the infectious agent (B95–B98); for chronic kidney disease record the stage.', 'أضف رمزًا للعامل المعدي (B95–B98)، ولمرض الكلى المزمن سجّل المرحلة.'], 'Conditions of pregnancy (O-); neoplasms (C-, D-)'],
    [['Condition arising in pregnancy, labour or the six weeks after delivery.', 'حالة تنشأ في الحمل أو المخاض أو الأسابيع الستة بعد الولادة.'], ['Chapter XV codes take priority over other chapters for the mother; add Z3A for weeks of gestation.', 'رموز الفصل XV لها الأولوية للأم؛ وأضف Z3A لأسابيع الحمل.'], 'Maternal care for injuries (S-); obstetrical tetanus (A34)'],
    [['Condition that begins in the perinatal period (before, during or just after birth).', 'حالة تبدأ في الفترة المحيطة بالولادة (قبلها أو أثناءها أو بعدها مباشرة).'], ['Use only on the newborn’s record, and add the gestational age/birth-weight code when recorded.', 'تُستخدم في سجل المولود فقط، وأضف رمز عمر الحمل أو وزن الولادة عند تسجيله.'], 'Congenital malformations (Q-); tetanus neonatorum (A33)'],
    [['Structural or chromosomal abnormality present from birth.', 'شذوذ بنيوي أو صبغي موجود منذ الولادة.'], ['Code every documented anomaly; do not use them for acquired conditions.', 'رمّز كل شذوذ موثق ولا تستخدمها للحالات المكتسبة.'], 'Inborn errors of metabolism (E70–E88)'],
    [['Symptom, sign or abnormal finding without a confirmed diagnosis.', 'عرض أو علامة أو نتيجة غير طبيعية دون تشخيص مؤكد.'], ['Use only when no definitive diagnosis is made; never add a symptom that is integral to a coded disease.', 'تُستخدم فقط عند عدم وجود تشخيص نهائي ولا تضف عرضًا متضمَّنًا في مرض مرمّز.'], 'Symptoms that are routinely part of a confirmed disease'],
    [['Injury, poisoning or other consequence of an external cause.', 'إصابة أو تسمم أو عاقبة لسبب خارجي.'], ['Add an external-cause code (V01–Y98) for how, where and why; use the 7th-character style in ICD-10-CM for encounter type.', 'أضف رمز سبب خارجي (V01–Y98) للكيفية والمكان والسبب.'], 'Birth trauma (P10–P15); obstetric trauma (O70–O71)'],
    [['Describes the cause, intent or place of an injury or death.', 'يصف سبب الإصابة أو الوفاة أو نيتها أو مكان حدوثها.'], ['Never use as the principal diagnosis; always add it to an injury or poisoning code.', 'لا تُستخدم كتشخيص رئيسي بل تُضاف إلى رمز إصابة أو تسمم.'], 'Conditions that are not due to an external event'],
    [['Reason for contact with health services that is not a current disease (screening, history, vaccination).', 'سبب الاتصال بالخدمات الصحية وليس مرضًا حاليًا (فحص، قصة، تطعيم).'], ['Use as the first-listed code only for the encounter reasons the classification allows; otherwise add it as a secondary code.', 'تُستخدم كرمز أول فقط لأسباب الزيارة التي يسمح بها التصنيف، وإلا فتُضاف رمزًا ثانويًا.'], 'Current disease or injury: code the disease instead'],
    [['Provisional or special-purpose code (for example emerging diseases).', 'رمز مؤقت أو لأغراض خاصة (مثل الأمراض المستجدة).'], ['Follow the WHO emergency-use instructions for these codes.', 'اتبع تعليمات WHO للاستخدام الطارئ لهذه الرموز.'], 'Conditions with an established category elsewhere']
  ];
  const num = c => parseInt(String(c).slice(1, 3), 10);
  function enrich(e, code, v, ar, tEn, tAr) {
    const ci = D.chapterIndex(code), k = C[ci]; if (!k) return e;
    const ch = D.CH10[ci], base = String(code).split('.')[0], L = i => k[i][ar ? 1 : 0];
    const name = ar ? (tAr || tEn) : tEn;
    if (!e.definition && !e.fullName) e.definition = ar
      ? `${name} (${code}) رمز من ICD-10 ضمن الفصل ${ch[0]}: ${ch[3]} (${ch[1]}). ${L(0)}`
      : `${name} (${code}) is an ICD-10 code in Chapter ${ch[0]}: ${ch[2]} (${ch[1]}). ${L(0)}`;
    if (!e.clinical && !e.longDefinition) e.clinical = ar
      ? `السياق السريري: ${L(0)} يعتمد تحديد الرمز الدقيق على ما كتبه الطبيب في السجل: النوع، الموضع، الشدة، والمضاعفات.`
      : `Clinical context: ${L(0)} The exact code depends on what the clinician documents: type, site, severity and complications.`;
    if (!(e.inclusion || []).length) e.inclusion = [tEn];
    if (!(e.exclusion || []).length) e.exclusion = [k[2]];
    e.note = [L(1)].concat(e.note || []);
    if (!(e.children || []).length) { // sibling codes in the same block
      e.children = D.IDX10.filter(r => r.code !== base && r.code[0] === base[0] && Math.abs(num(r.code) - num(base)) <= 4).slice(0, 8).map(r => ({ code: r.code, title: ar ? r.ar : r.en, version: v }));
      e.relatedIsSiblings = true;
    }
    e.examples = [
      ar ? `سجل الطبيب: «${tAr || tEn}» → الرمز ${code}. تحقق من الفهرس الأبجدي ثم من القائمة الجدولية.` : `Chart note: “${tEn}” → assign ${code}. Look it up in the Alphabetical Index, then confirm in the Tabular List.`,
      ar ? `إذا لم يحدد السجل النوع أو الموضع، استخدم الرمز غير المحدد (‎.9‎) ولا تفترض تشخيصًا غير مكتوب.` : 'If the record gives no type or site, use the unspecified code (.9); never assume an undocumented diagnosis.'
    ];
    return e;
  }
  window.KB = { enrich };
})();
