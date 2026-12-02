/* MedCode Academy — educational content (English / Arabic). Edit freely.
   Pairs are written [English, Arabic]. */
(function () {
  /* ---------- groups used by the "Category" filter ---------- */
  const GROUPS = {
    inf: ['Infections & immune', 'العدوى والمناعة'], onc: ['Cancer & blood', 'الأورام والدم'], end: ['Endocrine & metabolic', 'الغدد والتمثيل الغذائي'],
    mnt: ['Mental & nervous', 'النفسية والعصبية'], sns: ['Eye & ear', 'العين والأذن'], hl: ['Heart & lungs', 'القلب والرئتان'], dig: ['Digestive', 'الجهاز الهضمي'],
    msk: ['Skin, bones & joints', 'الجلد والعظام والمفاصل'], gu: ['Urinary & reproductive', 'البولي والتناسلي'], peri: ['Pregnancy & newborn', 'الحمل وحديثو الولادة'], oth: ['Symptoms, injury & other', 'أعراض وإصابات وأخرى']
  };
  /* ---------- chapters [id, range, English, Arabic, group] ---------- */
  const CH10 = [
    ['I', 'A00–B99', 'Certain infectious and parasitic diseases', 'بعض الأمراض المعدية والطفيلية', 'inf'],
    ['II', 'C00–D48', 'Neoplasms', 'الأورام', 'onc'],
    ['III', 'D50–D89', 'Diseases of the blood and blood-forming organs and certain disorders involving the immune mechanism', 'أمراض الدم والأعضاء المكونة للدم وبعض اضطرابات الجهاز المناعي', 'onc'],
    ['IV', 'E00–E90', 'Endocrine, nutritional and metabolic diseases', 'أمراض الغدد الصماء والتغذية والتمثيل الغذائي', 'end'],
    ['V', 'F00–F99', 'Mental and behavioural disorders', 'الاضطرابات النفسية والسلوكية', 'mnt'],
    ['VI', 'G00–G99', 'Diseases of the nervous system', 'أمراض الجهاز العصبي', 'mnt'],
    ['VII', 'H00–H59', 'Diseases of the eye and adnexa', 'أمراض العين وملحقاتها', 'sns'],
    ['VIII', 'H60–H95', 'Diseases of the ear and mastoid process', 'أمراض الأذن والناتئ الخشائي', 'sns'],
    ['IX', 'I00–I99', 'Diseases of the circulatory system', 'أمراض الجهاز الدوراني', 'hl'],
    ['X', 'J00–J99', 'Diseases of the respiratory system', 'أمراض الجهاز التنفسي', 'hl'],
    ['XI', 'K00–K93', 'Diseases of the digestive system', 'أمراض الجهاز الهضمي', 'dig'],
    ['XII', 'L00–L99', 'Diseases of the skin and subcutaneous tissue', 'أمراض الجلد والنسيج تحت الجلد', 'msk'],
    ['XIII', 'M00–M99', 'Diseases of the musculoskeletal system and connective tissue', 'أمراض الجهاز العضلي الهيكلي والنسيج الضام', 'msk'],
    ['XIV', 'N00–N99', 'Diseases of the genitourinary system', 'أمراض الجهاز البولي التناسلي', 'gu'],
    ['XV', 'O00–O99', 'Pregnancy, childbirth and the puerperium', 'الحمل والولادة والنفاس', 'peri'],
    ['XVI', 'P00–P96', 'Certain conditions originating in the perinatal period', 'بعض الحالات التي تنشأ في الفترة المحيطة بالولادة', 'peri'],
    ['XVII', 'Q00–Q99', 'Congenital malformations, deformations and chromosomal abnormalities', 'التشوهات الخلقية والشذوذات الصبغية', 'peri'],
    ['XVIII', 'R00–R99', 'Symptoms, signs and abnormal clinical and laboratory findings, not elsewhere classified', 'الأعراض والعلامات والنتائج السريرية والمخبرية غير الطبيعية غير المصنفة في موضع آخر', 'oth'],
    ['XIX', 'S00–T98', 'Injury, poisoning and certain other consequences of external causes', 'الإصابات والتسمم وبعض عواقب الأسباب الخارجية', 'oth'],
    ['XX', 'V01–Y98', 'External causes of morbidity and mortality', 'الأسباب الخارجية للمراضة والوفيات', 'oth'],
    ['XXI', 'Z00–Z99', 'Factors influencing health status and contact with health services', 'العوامل المؤثرة في الحالة الصحية والاتصال بالخدمات الصحية', 'oth'],
    ['XXII', 'U00–U99', 'Codes for special purposes', 'رموز للأغراض الخاصة', 'oth']
  ];
  // chapter index (0-based) for an ICD-10 code
  function chapterIndex(code) {
    code = String(code || '').toUpperCase(); if (!code) return -1;
    const l = code[0], n = parseInt(code.slice(1, 3), 10) || 0;
    if (l === 'A' || l === 'B') return 0; if (l === 'C') return 1; if (l === 'D') return n < 50 ? 1 : 2;
    const m = { E: 3, F: 4, G: 5, I: 8, J: 9, K: 10, L: 11, M: 12, N: 13, O: 14, P: 15, Q: 16, R: 17, S: 18, T: 18, V: 19, W: 19, X: 19, Y: 19, Z: 20, U: 21 };
    if (l === 'H') return n < 60 ? 6 : 7; return m[l] ?? -1;
  }
  const chapterOf = code => { const i = chapterIndex(code); return i < 0 ? null : CH10[i]; };

  const parse = s => s.trim().split('\n').map(l => { const [c, e, a] = l.split('|'); return { code: c.trim(), en: e.trim(), ar: (a || '').trim() }; });
  const IDX10 = parse(`
A08|Viral and other specified intestinal infections|العدوى المعوية الفيروسية وغيرها من العدوى المعوية المحددة
A09|Diarrhoea and gastroenteritis of presumed infectious origin|الإسهال والتهاب المعدة والأمعاء المفترض أنه معدٍ
A15|Respiratory tuberculosis, bacteriologically and histologically confirmed|السل التنفسي المؤكد جرثوميًا ونسيجيًا
A41|Other sepsis|الإنتان (تسمم الدم) الآخر
A90|Dengue fever [classical dengue]|حمى الضنك
B15|Acute hepatitis A|التهاب الكبد الحاد A
B16|Acute hepatitis B|التهاب الكبد الحاد B
B18|Chronic viral hepatitis|التهاب الكبد الفيروسي المزمن
B20|HIV disease resulting in infectious and parasitic diseases|داء فيروس نقص المناعة البشرية المؤدي إلى أمراض معدية وطفيلية
C18|Malignant neoplasm of colon|ورم خبيث في القولون
C34|Malignant neoplasm of bronchus and lung|ورم خبيث في القصبات والرئة
C50|Malignant neoplasm of breast|ورم خبيث في الثدي
C61|Malignant neoplasm of prostate|ورم خبيث في البروستاتا
C91|Lymphoid leukaemia|ابيضاض الدم اللمفاوي
D50|Iron deficiency anaemia|فقر الدم بعوز الحديد
D64|Other anaemias|فقر الدم الآخر
E03|Other hypothyroidism|قصور الغدة الدرقية الآخر
E05|Thyrotoxicosis [hyperthyroidism]|التسمم الدرقي (فرط نشاط الغدة الدرقية)
E10|Type 1 diabetes mellitus|داء السكري من النوع الأول
E11|Type 2 diabetes mellitus|داء السكري من النوع الثاني
E14|Unspecified diabetes mellitus|داء السكري غير المحدد
E55|Vitamin D deficiency|نقص فيتامين د
E66|Obesity|السمنة
E78|Disorders of lipoprotein metabolism and other lipidaemias|اضطرابات استقلاب البروتينات الشحمية وفرط شحميات الدم الأخرى
F20|Schizophrenia|الفصام
F32|Depressive episode|النوبة الاكتئابية
F41|Other anxiety disorders|اضطرابات القلق الأخرى
G20|Parkinson disease|داء باركنسون
G30|Alzheimer disease|داء ألزهايمر
G35|Multiple sclerosis|التصلب المتعدد
G40|Epilepsy|الصرع
G43|Migraine|الشقيقة (الصداع النصفي)
G44|Other headache syndromes|متلازمات الصداع الأخرى
H25|Senile cataract|الساد الشيخي (الماء الأبيض)
H40|Glaucoma|الزرق (الغلوكوما)
H66|Suppurative and unspecified otitis media|التهاب الأذن الوسطى القيحي وغير المحدد
I10|Essential (primary) hypertension|فرط ضغط الدم الأساسي (الأولي)
I20|Angina pectoris|الذبحة الصدرية
I21|Acute myocardial infarction|احتشاء عضلة القلب الحاد
I25|Chronic ischaemic heart disease|مرض القلب الإقفاري المزمن
I26|Pulmonary embolism|الصمة الرئوية
I48|Atrial fibrillation and flutter|الرجفان والرفرفة الأذينية
I50|Heart failure|قصور القلب
I63|Cerebral infarction|الاحتشاء الدماغي
I64|Stroke, not specified as haemorrhage or infarction|السكتة الدماغية غير المحددة كنزف أو احتشاء
I83|Varicose veins of lower extremities|دوالي الأطراف السفلية
J00|Acute nasopharyngitis [common cold]|التهاب البلعوم الأنفي الحاد (الزكام)
J02|Acute pharyngitis|التهاب البلعوم الحاد
J03|Acute tonsillitis|التهاب اللوزتين الحاد
J06|Acute upper respiratory infections of multiple and unspecified sites|عدوى الجهاز التنفسي العلوي الحادة متعددة المواضع وغير المحددة
J18|Pneumonia, organism unspecified|ذات الرئة، العامل المسبب غير محدد
J20|Acute bronchitis|التهاب القصبات الحاد
J30|Vasomotor and allergic rhinitis|التهاب الأنف الحركي الوعائي والتحسسي
J44|Other chronic obstructive pulmonary disease|مرض الانسداد الرئوي المزمن الآخر
J45|Asthma|الربو
J46|Status asthmaticus|الحالة الربوية
J96|Respiratory failure, not elsewhere classified|الفشل التنفسي غير المصنف في موضع آخر
K21|Gastro-oesophageal reflux disease|داء الارتجاع المعدي المريئي
K25|Gastric ulcer|قرحة المعدة
K29|Gastritis and duodenitis|التهاب المعدة والاثني عشر
K35|Acute appendicitis|التهاب الزائدة الدودية الحاد
K50|Crohn disease [regional enteritis]|داء كرون
K51|Ulcerative colitis|التهاب القولون التقرحي
K52|Other noninfective gastroenteritis and colitis|التهاب المعدة والأمعاء والقولون غير المعدي الآخر
K74|Fibrosis and cirrhosis of liver|التليف وتشمع الكبد
K80|Cholelithiasis|حصيات المرارة
K81|Cholecystitis|التهاب المرارة
K85|Acute pancreatitis|التهاب البنكرياس الحاد
L20|Atopic dermatitis|التهاب الجلد التأتبي
L40|Psoriasis|الصدفية
L50|Urticaria|الشرى
M05|Seropositive rheumatoid arthritis|التهاب المفاصل الروماتويدي إيجابي المصل
M17|Gonarthrosis [arthrosis of knee]|فصال الركبة
M54|Dorsalgia|ألم الظهر
M81|Osteoporosis without current pathological fracture|هشاشة العظام بدون كسر مرضي حالي
N18|Chronic kidney disease|مرض الكلى المزمن
N20|Calculus of kidney and ureter|حصاة الكلية والحالب
N39|Other disorders of urinary system|اضطرابات الجهاز البولي الأخرى
N40|Hyperplasia of prostate|تضخم البروستاتا
O00|Ectopic pregnancy|الحمل خارج الرحم
O03|Spontaneous abortion|الإجهاض العفوي
O14|Gestational [pregnancy-induced] hypertension with significant proteinuria|فرط ضغط الدم الحملي مع بيلة بروتينية
O24|Diabetes mellitus in pregnancy|داء السكري في الحمل
O80|Single spontaneous delivery|الولادة العفوية المفردة
P07|Disorders related to short gestation and low birth weight, not elsewhere classified|اضطرابات قصر مدة الحمل ونقص وزن الولادة
P22|Respiratory distress of newborn|الضائقة التنفسية عند حديث الولادة
P59|Neonatal jaundice from other and unspecified causes|يرقان حديثي الولادة من أسباب أخرى وغير محددة
Q21|Congenital malformations of cardiac septa|التشوهات الخلقية في حواجز القلب
Q90|Down syndrome|متلازمة داون
R05|Cough|السعال
R07|Pain in throat and chest|ألم الحلق والصدر
R10|Abdominal and pelvic pain|ألم البطن والحوض
R50|Fever of other and unknown origin|الحمى من أصل آخر ومجهول
R51|Headache|الصداع
S06|Intracranial injury|إصابة داخل القحف
S72|Fracture of femur|كسر عظم الفخذ
U07|COVID-19 (U07.1 virus identified; U07.2 virus not identified)|كوفيد-19 (U07.1 فيروس محدد؛ U07.2 فيروس غير محدد)
Z00|General examination and investigation of persons without complaint and reported diagnosis|الفحص العام للأشخاص بدون شكوى أو تشخيص مبلغ عنه
Z23|Need for immunization against single bacterial diseases|الحاجة إلى التمنيع ضد الأمراض الجرثومية المفردة
Z34|Supervision of normal pregnancy|متابعة الحمل الطبيعي`);
  const IDX10b = parse(`
A00|Cholera|الكوليرا
A01|Typhoid and paratyphoid fevers|الحمى التيفية وشبه التيفية
A03|Shigellosis|الشيغيلات (الزحار العصوي)
A06|Amoebiasis|داء الأميبات
A16|Respiratory tuberculosis, not confirmed bacteriologically or histologically|السل التنفسي غير المؤكد جرثوميًا أو نسيجيًا
A37|Whooping cough|السعال الديكي
A46|Erysipelas|الحمرة
A54|Gonococcal infection|العدوى بالمكورات البنية
A80|Acute poliomyelitis|شلل الأطفال الحاد
B01|Varicella [chickenpox]|الحماق (جدري الماء)
B05|Measles|الحصبة
B06|Rubella [German measles]|الحصبة الألمانية
B19|Unspecified viral hepatitis|التهاب الكبد الفيروسي غير المحدد
B26|Mumps|النكاف
B50|Plasmodium falciparum malaria|الملاريا المنجلية
B54|Unspecified malaria|الملاريا غير المحددة
B86|Scabies|الجرب
C16|Malignant neoplasm of stomach|ورم خبيث في المعدة
C22|Malignant neoplasm of liver and intrahepatic bile ducts|ورم خبيث في الكبد والقنوات الصفراوية داخل الكبد
C25|Malignant neoplasm of pancreas|ورم خبيث في البنكرياس
C43|Malignant melanoma of skin|الورم الميلانيني الخبيث في الجلد
C53|Malignant neoplasm of cervix uteri|ورم خبيث في عنق الرحم
C56|Malignant neoplasm of ovary|ورم خبيث في المبيض
C64|Malignant neoplasm of kidney, except renal pelvis|ورم خبيث في الكلية ما عدا الحويضة
C67|Malignant neoplasm of bladder|ورم خبيث في المثانة
C73|Malignant neoplasm of thyroid gland|ورم خبيث في الغدة الدرقية
C81|Hodgkin lymphoma|ليمفوما هودجكن
C90|Multiple myeloma and malignant plasma cell neoplasms|الورم النقوي المتعدد وأورام البلازما الخبيثة
C92|Myeloid leukaemia|ابيضاض الدم النقوي
D25|Leiomyoma of uterus|الورم العضلي الأملس في الرحم
D56|Thalassaemia|الثلاسيميا
D57|Sickle-cell disorders|اضطرابات الخلايا المنجلية
D69|Purpura and other haemorrhagic conditions|الفرفرية والحالات النزفية الأخرى
E04|Other nontoxic goitre|الدراق غير السمي الآخر
E86|Volume depletion|نقص الحجم (الجفاف)
E87|Other disorders of fluid, electrolyte and acid-base balance|اضطرابات السوائل والشوارد والتوازن الحمضي القاعدي الأخرى
F10|Mental and behavioural disorders due to use of alcohol|اضطرابات نفسية وسلوكية بسبب تعاطي الكحول
F17|Mental and behavioural disorders due to use of tobacco|اضطرابات نفسية وسلوكية بسبب تعاطي التبغ
F31|Bipolar affective disorder|الاضطراب العاطفي ثنائي القطب
F40|Phobic anxiety disorders|اضطرابات القلق الرهابي
F42|Obsessive-compulsive disorder|اضطراب الوسواس القهري
F43|Reaction to severe stress, and adjustment disorders|الاستجابة للكرب الشديد واضطرابات التكيف
F84|Pervasive developmental disorders|اضطرابات النمو الشاملة
F90|Hyperkinetic disorders|الاضطرابات فرط الحركة
G47|Sleep disorders|اضطرابات النوم
G80|Cerebral palsy|الشلل الدماغي
G81|Hemiplegia|الشلل النصفي
H10|Conjunctivitis|التهاب الملتحمة
H52|Disorders of refraction and accommodation|اضطرابات الانكسار والتكيف
I11|Hypertensive heart disease|مرض القلب الناتج عن فرط ضغط الدم
I12|Hypertensive renal disease|مرض الكلى الناتج عن فرط ضغط الدم
I34|Nonrheumatic mitral valve disorders|اضطرابات الصمام التاجي غير الروماتيزمية
I42|Cardiomyopathy|اعتلال عضلة القلب
I49|Other cardiac arrhythmias|اضطرابات النظم القلبية الأخرى
I60|Subarachnoid haemorrhage|النزف تحت العنكبوتية
I61|Intracerebral haemorrhage|النزف داخل الدماغ
I70|Atherosclerosis|تصلب الشرايين
I80|Phlebitis and thrombophlebitis|التهاب الوريد والتهاب الوريد الخثاري
I82|Other venous embolism and thrombosis|الصمة والخثار الوريدي الآخر
J01|Acute sinusitis|التهاب الجيوب الأنفية الحاد
J04|Acute laryngitis and tracheitis|التهاب الحنجرة والرغامى الحاد
J10|Influenza due to other identified influenza virus|الإنفلونزا بفيروس إنفلونزا آخر محدد
J11|Influenza, virus not identified|الإنفلونزا، الفيروس غير محدد
J15|Bacterial pneumonia, not elsewhere classified|ذات الرئة الجرثومية غير المصنفة في موضع آخر
J21|Acute bronchiolitis|التهاب القصيبات الحاد
J32|Chronic sinusitis|التهاب الجيوب الأنفية المزمن
J35|Chronic diseases of tonsils and adenoids|الأمراض المزمنة في اللوزتين واللحمية
K02|Dental caries|نخر الأسنان
K40|Inguinal hernia|الفتق الإربي
K57|Diverticular disease of intestine|داء الرتوج المعوية
K58|Irritable bowel syndrome|متلازمة القولون العصبي
K70|Alcoholic liver disease|مرض الكبد الكحولي
K76|Other diseases of liver|أمراض الكبد الأخرى
K92|Other diseases of digestive system|أمراض الجهاز الهضمي الأخرى
L02|Cutaneous abscess, furuncle and carbuncle|خراج جلدي ودمل وجمرة
L03|Cellulitis|التهاب النسيج الخلوي
L30|Other dermatitis|التهاب الجلد الآخر
L70|Acne|حب الشباب
M10|Gout|النقرس
M16|Coxarthrosis [arthrosis of hip]|فصال الورك
M19|Other arthrosis|الفصال الآخر
M32|Systemic lupus erythematosus|الذئبة الحمامية الجهازية
M47|Spondylosis|التقسط (داء الفقار)
M51|Other intervertebral disc disorders|اضطرابات الأقراص بين الفقرية الأخرى
M79|Other soft tissue disorders, not elsewhere classified|اضطرابات النسج الرخوة الأخرى غير المصنفة في موضع آخر
N30|Cystitis|التهاب المثانة
N41|Inflammatory diseases of prostate|الأمراض الالتهابية للبروستاتا
N80|Endometriosis|بطانة الرحم المهاجرة
N92|Excessive, frequent and irregular menstruation|الطمث الغزير والمتكرر وغير المنتظم
N95|Menopausal and other perimenopausal disorders|اضطرابات سن اليأس وما حوله
O13|Gestational [pregnancy-induced] hypertension without significant proteinuria|فرط ضغط الدم الحملي بدون بيلة بروتينية
O21|Excessive vomiting in pregnancy|القيء المفرط في الحمل
O42|Premature rupture of membranes|التمزق المبكر للأغشية
O60|Preterm labour and delivery|المخاض والولادة المبكرة
O82|Single delivery by caesarean section|الولادة المفردة بعملية قيصرية
P36|Bacterial sepsis of newborn|إنتان جرثومي عند حديث الولادة
Q20|Congenital malformations of cardiac chambers and connexions|التشوهات الخلقية في حجرات القلب وتوصيلاتها
Q65|Congenital deformities of hip|التشوهات الخلقية في الورك
R00|Abnormalities of heart beat|اضطرابات ضربات القلب
R06|Abnormalities of breathing|اضطرابات التنفس
R11|Nausea and vomiting|الغثيان والقيء
R12|Heartburn|حرقة المعدة
R42|Dizziness and giddiness|الدوخة والدوار
R55|Syncope and collapse|الغشي والانهيار
R56|Convulsions, not elsewhere classified|التشنجات غير المصنفة في موضع آخر
R60|Oedema, not elsewhere classified|الوذمة غير المصنفة في موضع آخر
S01|Open wound of head|جرح مفتوح في الرأس
S02|Fracture of skull and facial bones|كسر الجمجمة وعظام الوجه
S42|Fracture of shoulder and upper arm|كسر الكتف والعضد
S52|Fracture of forearm|كسر الساعد
S82|Fracture of lower leg, including ankle|كسر أسفل الساق بما فيها الكاحل
T78|Adverse effects, not elsewhere classified|التأثيرات الضارة غير المصنفة في موضع آخر
T81|Complications of procedures, not elsewhere classified|مضاعفات الإجراءات غير المصنفة في موضع آخر
W19|Unspecified fall|سقوط غير محدد
Z01|Other special examination and investigation of persons without complaint or reported diagnosis|فحوص خاصة أخرى للأشخاص بدون شكوى أو تشخيص مبلغ عنه
Z03|Medical observation and evaluation for suspected diseases and conditions|الملاحظة والتقييم الطبي للأمراض المشتبه بها
Z51|Other medical care|رعاية طبية أخرى
Z72|Problems related to lifestyle|مشكلات متعلقة بنمط الحياة
Z86|Personal history of certain other diseases|تاريخ شخصي لأمراض أخرى معينة`);
  const IDX = IDX10.concat(IDX10b).sort((a, b) => a.code.localeCompare(b.code));

  const exc = ['Diabetes mellitus in malnutrition (E12.-)', 'Neonatal diabetes mellitus (P70.2)', 'Diabetes mellitus in pregnancy, childbirth and the puerperium (O24.-)', 'Glycosuria: NOS (R81), renal (E74.8)', 'Impaired glucose tolerance (R73.0)', 'Postsurgical hypoinsulinaemia (E89.1)'];
  const DM = [['0', 'With coma'], ['1', 'With ketoacidosis'], ['2', 'With renal complications'], ['3', 'With ophthalmic complications'], ['4', 'With neurological complications'], ['5', 'With peripheral circulatory complications'], ['6', 'With other specified complications'], ['7', 'With multiple complications'], ['8', 'With unspecified complications'], ['9', 'Without complications']];
  const DETAIL = {
    '10:E11': { def: 'Type 2 diabetes mellitus is a chronic condition characterised by insulin resistance and relative insulin deficiency.', clin: 'A metabolic disorder in which the body cannot properly use insulin, leading to high blood sugar levels.', inc: ['Diabetes (mellitus) (nonobese) (obese): adult-onset, maturity-onset, nonketotic, stable', 'Non-insulin-dependent diabetes of the young'], exc, kids: DM.map(([n, t]) => ['E11.' + n, t]) },
    '10:E10': { def: 'Type 1 diabetes mellitus results from destruction of insulin-producing cells, so insulin must be given.', clin: 'An autoimmune-type disorder with absolute insulin deficiency, usually starting in childhood or young adulthood.', inc: ['Diabetes (mellitus): insulin-dependent, juvenile-onset, ketosis-prone'], exc, kids: DM.map(([n, t]) => ['E10.' + n, t]) },
    '10:E14': { def: 'Diabetes mellitus without further specification of its type.', clin: 'Use only when the record does not say whether the diabetes is type 1, type 2 or another type.', inc: ['Diabetes mellitus NOS'], exc, kids: DM.map(([n, t]) => ['E14.' + n, t]) },
    '10:I10': { def: 'Essential (primary) hypertension is persistently raised arterial blood pressure with no identifiable secondary cause.', clin: 'High blood pressure without a single underlying cause, a major risk factor for stroke, heart and kidney disease.', inc: ['High blood pressure', 'Hypertension (arterial) (benign) (essential) (malignant) (primary) (systemic)'], exc: ['Hypertension involving vessels of brain (I60–I69)', 'Hypertension involving vessels of eye (H35.0)'], kids: [] },
    '10:I21': { def: 'Acute myocardial infarction is death of heart muscle caused by a sudden reduction of blood flow, within four weeks of onset.', clin: 'Typically presents with chest pain; diagnosed by ECG changes and raised cardiac troponin.', inc: ['Cardiac infarction, myocardial infarction specified as acute or with a stated duration of 4 weeks (28 days) or less from onset'], exc: ['Certain current complications following acute myocardial infarction (I23.-)', 'Old myocardial infarction (I25.2)'], kids: [['I21.0', 'Acute transmural myocardial infarction of anterior wall'], ['I21.1', 'Acute transmural myocardial infarction of inferior wall'], ['I21.4', 'Acute subendocardial myocardial infarction'], ['I21.9', 'Acute myocardial infarction, unspecified']] },
    '10:J45': { def: 'Asthma is a chronic inflammatory disease of the airways causing recurrent wheeze, breathlessness and cough.', clin: 'Reversible airflow obstruction triggered by allergens, infection, exercise or irritants.', inc: ['Allergic (non-allergic) asthma'], exc: ['Chronic obstructive asthma (J44.-)', 'Status asthmaticus (J46)'], kids: [['J45.0', 'Predominantly allergic asthma'], ['J45.1', 'Nonallergic asthma'], ['J45.8', 'Mixed asthma'], ['J45.9', 'Asthma, unspecified']] }
  };
  const FIRST = ['E10', 'E11', 'E14', 'I10', 'I21', 'J45'];

  /* ---------- lessons ---------- */
  const MODULES = [['Module 1: ICD-10 Basics', 'الوحدة 1: أساسيات ICD-10'], ['Module 2: Structure & Rules', 'الوحدة 2: البنية والقواعد'], ['Module 3: Clinical Coding', 'الوحدة 3: الترميز السريري'], ['Module 4: Special Categories', 'الوحدة 4: فئات خاصة']];
  const L = (id, m, lv, min, th, t, d, p, ex, qz, body) => ({ id, m, v: '10', lv, min, th, t, d, p, ex: ex || [], qz: qz || 'basics', body });
  const LESSONS = [
    L('what-is-icd', 0, 0, 8, 'icd10', ['What is ICD?', 'ما هو ICD؟'], ['The purpose and history of the International Classification of Diseases.', 'الغرض من التصنيف الدولي للأمراض وتاريخه.'], [
      ['ICD is the WHO standard for recording diseases, injuries and causes of death.', 'ICD هو معيار منظمة الصحة العالمية لتسجيل الأمراض والإصابات وأسباب الوفاة.'],
      ['It lets countries compare health statistics, manage billing and track outbreaks.', 'يتيح للدول مقارنة الإحصاءات الصحية وإدارة الفوترة وتتبع الفاشيات.'],
      ['Every diagnosis is turned into a short alphanumeric code that computers can count.', 'يُحوَّل كل تشخيص إلى رمز قصير أبجدي رقمي يمكن للحاسوب عدّه.']]),
    L('intro-icd10', 0, 0, 15, 'icd10', ['Introduction to ICD-10', 'مقدمة في ICD-10'], ['Overview of ICD-10: history and structure.', 'نظرة عامة على ICD-10: تاريخه وبنيته.'], [
      ['ICD-10 is the 10th revision, endorsed by the World Health Assembly in 1990.', 'ICD-10 هو المراجعة العاشرة التي أقرتها جمعية الصحة العالمية عام 1990.'],
      ['Codes are alphanumeric: one letter followed by numbers, for example E11.9.', 'الرموز أبجدية رقمية: حرف يليه أرقام، مثل E11.9.'],
      ['It groups diseases into 22 chapters by body system or type.', 'يصنف الأمراض في 22 فصلًا حسب الجهاز أو النوع.']],
      [['E11.9', 'Type 2 diabetes mellitus without complications'], ['I10', 'Essential (primary) hypertension'], ['J45.9', 'Asthma, unspecified']], 'basics',
      ['ICD-10 is the 10th revision of the International Classification of Diseases, developed by the World Health Organization (WHO) to provide a standardized system for coding and classifying diseases and health problems.', 'ICD-10 هو المراجعة العاشرة للتصنيف الدولي للأمراض، وضعته منظمة الصحة العالمية (WHO) لتوفير نظام موحد لترميز وتصنيف الأمراض والمشكلات الصحية.']),
    L('structure10', 0, 0, 12, 'icd10', ['ICD-10 Structure', 'بنية ICD-10'], ['Chapters, blocks, categories and subcategories.', 'الفصول والكتل والفئات والفئات الفرعية.'], [
      ['Hierarchy: chapter, block, 3-character category, then the 4th character.', 'التسلسل: فصل ثم كتلة ثم فئة من 3 رموز ثم الرمز الرابع.'],
      ['The decimal point always follows the third character.', 'تأتي الفاصلة العشرية دائمًا بعد الرمز الثالث.'],
      ['E11.9 = chapter IV letter E, category 11, subcategory .9 (without complications).', 'E11.9 = الحرف E من الفصل IV، الفئة 11، الفئة الفرعية 9. (بدون مضاعفات).']],
      [['E11', 'Category (3 characters)'], ['E11.9', 'Subcategory (4 characters)']]),
    L('categories10', 0, 1, 14, 'icd10', ['ICD-10 Categories', 'فئات ICD-10'], ['Learn what each chapter letter covers.', 'تعرّف على ما يغطيه حرف كل فصل.'], [
      ['A–B infections, C–D neoplasms and blood, E endocrine, F mental, G nervous system.', 'A–B العدوى، C–D الأورام والدم، E الغدد، F النفسية، G الجهاز العصبي.'],
      ['I circulatory, J respiratory, K digestive, N genitourinary, O pregnancy.', 'I الدوراني، J التنفسي، K الهضمي، N البولي التناسلي، O الحمل.'],
      ['R symptoms, S–T injury, V–Y external causes, Z health-status factors.', 'R الأعراض، S–T الإصابات، V–Y الأسباب الخارجية، Z عوامل الحالة الصحية.']]),
    L('conventions', 0, 1, 12, 'icd10', ['Coding Conventions', 'اصطلاحات الترميز'], ['NOS, NEC, includes, excludes and dagger-asterisk.', 'NOS وNEC وملاحظات التضمين والاستبعاد والخنجر والنجمة.'], [
      ['NOS means not otherwise specified; NEC means not elsewhere classified.', 'NOS تعني غير محدد بخلاف ذلك؛ NEC تعني غير مصنف في موضع آخر.'],
      ['Dagger (†) marks the underlying cause and asterisk (*) the manifestation.', 'الخنجر (†) يدل على السبب الكامن والنجمة (*) على المظهر.'],
      ['Includes and Excludes notes define the boundaries of a category.', 'ملاحظات يتضمن ويستبعد تحدد حدود الفئة.']]),
    L('volumes', 1, 0, 12, 'icd10', ['The Three Volumes of ICD-10', 'مجلدات ICD-10 الثلاثة'], ['Tabular List, Instruction Manual and Alphabetical Index.', 'القائمة الجدولية ودليل التعليمات والفهرس الأبجدي.'], [
      ['Volume 1 is the Tabular List: all codes with their notes.', 'المجلد 1 هو القائمة الجدولية: كل الرموز مع ملاحظاتها.'],
      ['Volume 2 is the Instruction Manual with the coding rules.', 'المجلد 2 هو دليل التعليمات وفيه قواعد الترميز.'],
      ['Volume 3 is the Alphabetical Index used to find a code quickly.', 'المجلد 3 هو الفهرس الأبجدي المستخدم للوصول السريع إلى الرمز.']]),
    L('index-use', 1, 1, 15, 'icd10', ['Using the Alphabetical Index', 'استخدام الفهرس الأبجدي'], ['A four-step routine for finding the right code.', 'روتين من أربع خطوات للوصول إلى الرمز الصحيح.'], [
      ['Pick the main term (the condition), not the body part or the adjective.', 'اختر المصطلح الرئيسي (الحالة) وليس العضو أو الصفة.'],
      ['Read the indented subterms, and follow “see” and “see also” notes.', 'اقرأ المصطلحات الفرعية المزاحة واتبع إشارات «انظر» و«انظر أيضًا».'],
      ['Always confirm the code in the Tabular List before using it.', 'تحقق دائمًا من الرمز في القائمة الجدولية قبل استخدامه.']],
      [['Diabetes, type 2', '→ E11.-'], ['Hypertension, essential', '→ I10']]),
    L('characters', 1, 1, 14, 'icd10', ['Fourth and Fifth Characters', 'الرمز الرابع والخامس'], ['How subcategories add detail to a 3-character category.', 'كيف تضيف الفئات الفرعية تفاصيل إلى الفئة ذات الأحرف الثلاثة.'], [
      ['The 4th character (after the point) adds detail such as site, type or complication.', 'الرمز الرابع (بعد الفاصلة) يضيف تفاصيل كالموضع أو النوع أو المضاعفة.'],
      ['.8 usually means “other specified” and .9 means “unspecified”.', 'الرمز 8. يعني عادةً «محدد آخر» والرمز 9. يعني «غير محدد».'],
      ['A few chapters, such as M (musculoskeletal), add an optional 5th character for the site.', 'بعض الفصول مثل M (العضلي الهيكلي) تضيف رمزًا خامسًا اختياريًا للموضع.']],
      [['E11.2', 'Type 2 diabetes with renal complications'], ['J45.9', 'Asthma, unspecified']]),
    L('blocks', 1, 1, 12, 'icd10', ['Blocks and Code Ranges', 'الكتل ونطاقات الرموز'], ['How each chapter is divided into blocks.', 'كيف يُقسَّم كل فصل إلى كتل.'], [
      ['A block is a range of related 3-character categories inside a chapter.', 'الكتلة نطاق من الفئات ذات الأحرف الثلاثة المترابطة داخل الفصل.'],
      ['Example: E10–E14 is the block “Diabetes mellitus” in chapter IV.', 'مثال: E10–E14 هي كتلة «داء السكري» في الفصل IV.'],
      ['Blocks help you browse to the right area before choosing a code.', 'تساعدك الكتل على الوصول إلى المنطقة الصحيحة قبل اختيار الرمز.']],
      [['E10–E14', 'Diabetes mellitus'], ['I20–I25', 'Ischaemic heart diseases']]),
    L('mortality', 1, 2, 18, 'icd10', ['Mortality and Morbidity Coding', 'ترميز الوفيات والمراضة'], ['Underlying cause of death and the main condition.', 'السبب الكامن للوفاة والحالة الرئيسية.'], [
      ['Mortality coding selects the underlying cause: the condition that started the chain of events leading to death.', 'يختار ترميز الوفيات السبب الكامن: الحالة التي بدأت سلسلة الأحداث المؤدية للوفاة.'],
      ['Morbidity coding records the main condition treated during a health-care episode.', 'يسجّل ترميز المراضة الحالة الرئيسية التي عولجت خلال نوبة الرعاية الصحية.'],
      ['The death certificate lists causes in order, from the direct cause back to the underlying one.', 'تسرد شهادة الوفاة الأسباب بالترتيب من السبب المباشر رجوعًا إلى السبب الكامن.']]),
    L('neuro', 2, 1, 25, 'brain', ['Chapter 1: Diseases of the Nervous System', 'الفصل 1: أمراض الجهاز العصبي'], ['Classification and coding of neurological disorders.', 'تصنيف وترميز الاضطرابات العصبية.'], [
      ['ICD-10 chapter VI covers G00–G99.', 'الفصل VI في ICD-10 يغطي G00–G99.'],
      ['Stroke is not here: cerebral infarction (I63) belongs to the circulatory chapter.', 'السكتة ليست هنا: الاحتشاء الدماغي (I63) يتبع فصل الجهاز الدوراني.'],
      ['Code the type of epilepsy or migraine when it is documented.', 'رمّز نوع الصرع أو الشقيقة عند توثيقه.']],
      [['G43', 'Migraine'], ['G40', 'Epilepsy'], ['G30', 'Alzheimer disease']], 'neuro'),
    L('circ', 2, 1, 22, 'heart', ['Chapter 2: Diseases of the Circulatory System', 'الفصل 2: أمراض الجهاز الدوراني'], ['ICD codes for cardiovascular diseases.', 'رموز ICD لأمراض القلب والأوعية.'], [
      ['ICD-10 chapter IX covers I00–I99.', 'الفصل IX في ICD-10 يغطي I00–I99.'],
      ['Essential hypertension is I10; heart failure is I50.', 'فرط ضغط الدم الأساسي I10؛ وقصور القلب I50.'],
      ['Acute myocardial infarction is I21, with the 4th character giving the wall involved.', 'احتشاء عضلة القلب الحاد I21 ويحدد الرمز الرابع الجدار المصاب.']],
      [['I10', 'Essential (primary) hypertension'], ['I21.0', 'Acute transmural MI of anterior wall'], ['I50', 'Heart failure']], 'cardio'),
    L('resp', 2, 1, 20, 'lungs', ['Chapter 3: Diseases of the Respiratory System', 'الفصل 3: أمراض الجهاز التنفسي'], ['Coding respiratory conditions with ICD-10.', 'ترميز الحالات التنفسية باستخدام ICD-10.'], [
      ['ICD-10 chapter X covers J00–J99.', 'الفصل X في ICD-10 يغطي J00–J99.'],
      ['Asthma is J45; COPD is J44; status asthmaticus is J46.', 'الربو J45؛ والانسداد الرئوي المزمن J44؛ والحالة الربوية J46.'],
      ['Pneumonia with no organism named is J18.9.', 'ذات الرئة بدون ذكر العامل المسبب هي J18.9.']],
      [['J45', 'Asthma'], ['J44', 'Other chronic obstructive pulmonary disease'], ['J18.9', 'Pneumonia, organism unspecified']], 'resp'),
    L('digest', 2, 1, 20, 'gut', ['Chapter 4: Diseases of the Digestive System', 'الفصل 4: أمراض الجهاز الهضمي'], ['Coding stomach, bowel, liver and gallbladder disease.', 'ترميز أمراض المعدة والأمعاء والكبد والمرارة.'], [
      ['ICD-10 chapter XI covers K00–K93.', 'الفصل XI في ICD-10 يغطي K00–K93.'],
      ['Acute appendicitis is K35; Crohn disease is K50; cholelithiasis is K80.', 'التهاب الزائدة الحاد K35؛ داء كرون K50؛ حصيات المرارة K80.'],
      ['Infectious gastroenteritis sits in chapter I (A09), not here.', 'التهاب المعدة والأمعاء المعدي في الفصل I (A09) وليس هنا.']],
      [['K35', 'Acute appendicitis'], ['K21', 'Gastro-oesophageal reflux disease'], ['K50', 'Crohn disease']], 'digest'),
    L('endo', 2, 1, 18, 'drop', ['Chapter 5: Endocrine and Metabolic Diseases', 'الفصل 5: أمراض الغدد والتمثيل الغذائي'], ['Diabetes, thyroid and nutritional disorders.', 'السكري والغدة الدرقية واضطرابات التغذية.'], [
      ['ICD-10 chapter IV covers E00–E90.', 'الفصل IV في ICD-10 يغطي E00–E90.'],
      ['Type 1 diabetes is E10; type 2 diabetes is E11; unspecified is E14.', 'السكري من النوع الأول E10؛ والنوع الثاني E11؛ وغير المحدد E14.'],
      ['Add the 4th character for complications, such as E11.2 for renal complications.', 'أضف الرمز الرابع للمضاعفات مثل E11.2 للمضاعفات الكلوية.']],
      [['E11.9', 'Type 2 diabetes mellitus without complications'], ['E66', 'Obesity'], ['E03', 'Other hypothyroidism']], 'endo'),
    L('infect', 2, 1, 20, 'virus', ['Chapter 6: Infectious Diseases', 'الفصل 6: الأمراض المعدية'], ['Coding infections and the organisms behind them.', 'ترميز العدوى والكائنات المسببة لها.'], [
      ['ICD-10 chapter I covers A00–B99.', 'الفصل I في ICD-10 يغطي A00–B99.'],
      ['Use an additional code (B95–B97) to name the organism when the category asks for it.', 'استخدم رمزًا إضافيًا (B95–B97) لتسمية الكائن المسبب عندما تطلب الفئة ذلك.'],
      ['COVID-19 uses the emergency code U07.1 (virus identified).', 'يستخدم كوفيد-19 رمز الطوارئ U07.1 (الفيروس محدد).']],
      [['A09', 'Diarrhoea and gastroenteritis of presumed infectious origin'], ['A08.0', 'Rotaviral enteritis'], ['U07.1', 'COVID-19, virus identified']], 'infect'),
    L('gu', 2, 1, 18, 'kidney', ['Chapter 7: Genitourinary System', 'الفصل 7: الجهاز البولي التناسلي'], ['Kidney, urinary tract and reproductive conditions.', 'حالات الكلى والمسالك البولية والجهاز التناسلي.'], [
      ['ICD-10 chapter XIV covers N00–N99.', 'الفصل XIV في ICD-10 يغطي N00–N99.'],
      ['Urinary tract infection, site not specified, is N39.0.', 'عدوى المسالك البولية غير محددة الموضع هي N39.0.'],
      ['Chronic kidney disease is N18; kidney and ureter stones are N20.', 'مرض الكلى المزمن N18؛ وحصاة الكلية والحالب N20.']],
      [['N39.0', 'Urinary tract infection, site not specified'], ['N18', 'Chronic kidney disease'], ['N40', 'Hyperplasia of prostate']]),
    L('preg', 2, 1, 20, 'person', ['Chapter 8: Pregnancy, Childbirth and the Puerperium', 'الفصل 8: الحمل والولادة والنفاس'], ['Obstetric coding rules and common codes.', 'قواعد الترميز التوليدي والرموز الشائعة.'], [
      ['ICD-10 chapter XV covers O00–O99.', 'الفصل XV في ICD-10 يغطي O00–O99.'],
      ['O codes take priority over codes from other chapters in a pregnant patient.', 'تُعطى رموز O الأولوية على رموز الفصول الأخرى لدى الحامل.'],
      ['Ectopic pregnancy is O00; a tubal pregnancy is O00.1.', 'الحمل خارج الرحم O00؛ والحمل الأنبوبي O00.1.']],
      [['O00.1', 'Tubal pregnancy'], ['O24', 'Diabetes mellitus in pregnancy'], ['O80', 'Single spontaneous delivery']]),
    L('neoplasm', 3, 2, 22, 'lungs', ['Neoplasms (Cancer Coding)', 'الأورام (ترميز السرطان)'], ['Code primary, secondary and in-situ tumours.', 'ترميز الأورام الأولية والثانوية والموضعية.'], [
      ['ICD-10 chapter II covers C00–D48.', 'الفصل II في ICD-10 يغطي C00–D48.'],
      ['Code the primary site first, then any secondary (metastatic) sites.', 'رمّز الموضع الأولي أولًا ثم أي مواضع ثانوية (انتقالية).'],
      ['Lung cancer is C34; breast cancer is C50.', 'سرطان الرئة C34؛ وسرطان الثدي C50.']],
      [['C34', 'Malignant neoplasm of bronchus and lung'], ['C50', 'Malignant neoplasm of breast']]),
    L('injury', 3, 2, 20, 'heart', ['Injury, Poisoning and External Causes', 'الإصابات والتسمم والأسباب الخارجية'], ['Describe the injury and how it happened.', 'وصف الإصابة وكيفية حدوثها.'], [
      ['Injury codes (S–T) describe the nature of the injury.', 'رموز الإصابة (S–T) تصف طبيعة الإصابة.'],
      ['External-cause codes (V–Y) describe how and where it happened.', 'رموز الأسباب الخارجية (V–Y) تصف كيف وأين حدثت.'],
      ['Never use an external-cause code as the main diagnosis.', 'لا تستخدم رمز سبب خارجي كتشخيص رئيسي أبدًا.']],
      [['S72', 'Fracture of femur'], ['S06', 'Intracranial injury']]),
    L('symptoms', 3, 1, 15, 'brain', ['Symptoms, Signs and Abnormal Findings', 'الأعراض والعلامات والنتائج غير الطبيعية'], ['When to use R codes.', 'متى تستخدم رموز R.'], [
      ['Use a symptom code only when no definitive diagnosis has been made.', 'استخدم رمز العرض فقط عندما لا يوجد تشخيص نهائي.'],
      ['Do not code a symptom that is routinely part of a confirmed diagnosis.', 'لا ترمّز عرضًا يُعد جزءًا اعتياديًا من تشخيص مؤكد.'],
      ['Fever of unknown origin is R50; chest pain is R07.4.', 'الحمى مجهولة السبب R50؛ ألم الصدر R07.4.']],
      [['R50', 'Fever of other and unknown origin'], ['R07.4', 'Chest pain, unspecified']]),
    L('factors', 3, 1, 15, 'drop', ['Factors Influencing Health Status (Z codes)', 'العوامل المؤثرة في الحالة الصحية (رموز Z)'], ['Screening, vaccination and follow-up visits.', 'الفحص والتطعيم وزيارات المتابعة.'], [
      ['Z00–Z99 describe reasons for contact that are not an illness or injury.', 'Z00–Z99 تصف أسباب الاتصال التي ليست مرضًا أو إصابة.'],
      ['Routine antenatal supervision uses Z34.', 'متابعة الحمل الروتينية تستخدم Z34.'],
      ['History codes (Z80–Z99) record past conditions that affect care.', 'رموز التاريخ (Z80–Z99) تسجل حالات سابقة تؤثر في الرعاية.']],
      [['Z00', 'General examination without complaint'], ['Z23', 'Need for immunization against single bacterial diseases']]),
    L('mental', 3, 2, 22, 'brain', ['Mental and Behavioural Disorders', 'الاضطرابات النفسية والسلوكية'], ['Coding psychiatric diagnoses.', 'ترميز التشخيصات النفسية.'], [
      ['ICD-10 chapter V covers F00–F99.', 'الفصل V في ICD-10 يغطي F00–F99.'],
      ['Depressive episode is F32; anxiety disorders are F40–F41.', 'النوبة الاكتئابية F32؛ واضطرابات القلق F40–F41.'],
      ['Diagnostic criteria sit in WHO guidelines, not in the code list itself.', 'معايير التشخيص موجودة في إرشادات المنظمة وليست في قائمة الرموز.']],
      [['F32', 'Depressive episode'], ['F41', 'Other anxiety disorders']]),
    L('guidelines', 3, 2, 18, 'icd10', ['Coding Guidelines and Best Practices', 'إرشادات الترميز وأفضل الممارسات'], ['A step-by-step routine for accurate code selection.', 'روتين خطوة بخطوة لاختيار الرمز بدقة.'], [
      ['Find the term in the index, then always verify it in the tabular list.', 'ابحث عن المصطلح في الفهرس ثم تحقق منه دائمًا في القائمة الجدولية.'],
      ['Code to the highest level of specificity the documentation supports.', 'رمّز إلى أعلى مستوى من التحديد تدعمه الوثائق.'],
      ['Query the clinician when documentation is unclear instead of guessing.', 'استفسر من الطبيب عند غموض التوثيق بدل التخمين.']])
  ];

  /* ---------- quizzes ---------- */
  const Q = (v, q, o, a, e) => ({ v, q, o, a, e });
  const QUIZ_QS = {
    cardio: [
      Q('10', ['Which ICD-10 chapter covers diseases of the circulatory system?', 'أي فصل في ICD-10 يغطي أمراض الجهاز الدوراني؟'], ['VII (H00–H59)', 'IX (I00–I99)', 'X (J00–J99)', 'XI (K00–K93)'], 1, ['Chapter IX covers I00–I99.', 'الفصل IX يغطي I00–I99.']),
      Q('10', ['Which ICD-10 code is essential (primary) hypertension?', 'ما رمز ICD-10 لفرط ضغط الدم الأساسي (الأولي)؟'], ['I10', 'I15', 'I20', 'I25'], 0, ['I10 is essential hypertension; I15 is secondary hypertension.', 'I10 فرط ضغط الدم الأساسي؛ أما I15 فهو الثانوي.']),
      Q('10', ['Which ICD-10 category is acute myocardial infarction?', 'أي فئة في ICD-10 هي احتشاء عضلة القلب الحاد؟'], ['I20', 'I21', 'I25', 'I50'], 1, ['I21 is acute MI; I20 is angina and I25 chronic ischaemic heart disease.', 'I21 احتشاء حاد؛ I20 ذبحة وI25 مرض إقفاري مزمن.']),
      Q('10', ['Which ICD-10 category is heart failure?', 'أي فئة في ICD-10 هي قصور القلب؟'], ['I42', 'I48', 'I50', 'I10'], 2, ['I50 is heart failure; I42 is cardiomyopathy.', 'I50 قصور القلب؛ I42 اعتلال عضلة القلب.']),
      Q('10', ['Which ICD-10 category is atrial fibrillation and flutter?', 'أي فئة في ICD-10 هي الرجفان والرفرفة الأذينية؟'], ['I48', 'I26', 'I21', 'I10'], 0, ['I48 is atrial fibrillation and flutter; I26 is pulmonary embolism.', 'I48 الرجفان والرفرفة الأذينية؛ I26 الصمة الرئوية.'])
    ],
    resp: [
      Q('10', ['Which ICD-10 chapter covers respiratory diseases?', 'أي فصل في ICD-10 يغطي أمراض الجهاز التنفسي؟'], ['IX (I00–I99)', 'X (J00–J99)', 'XI (K00–K93)', 'XVIII (R00–R99)'], 1, ['Chapter X is J00–J99.', 'الفصل X هو J00–J99.']),
      Q('10', ['Which ICD-10 category is asthma?', 'أي فئة في ICD-10 هي الربو؟'], ['J44', 'J45', 'J18', 'J20'], 1, ['J45 is asthma; J44 is other COPD.', 'J45 الربو؛ J44 الانسداد الرئوي المزمن الآخر.']),
      Q('10', ['Which ICD-10 category is chronic obstructive pulmonary disease?', 'أي فئة في ICD-10 هي مرض الانسداد الرئوي المزمن؟'], ['J30', 'J45', 'J44', 'J96'], 2, ['J44 covers other COPD.', 'J44 يغطي الانسداد الرئوي المزمن الآخر.']),
      Q('10', ['Which code is pneumonia, organism unspecified?', 'ما رمز ذات الرئة غير محددة العامل المسبب؟'], ['J18.9', 'J20.9', 'J06.9', 'J15.9'], 0, ['J18.9 is pneumonia, unspecified; J15.9 is bacterial pneumonia, unspecified.', 'J18.9 ذات الرئة غير المحددة؛ J15.9 ذات رئة جرثومية غير محددة.']),
      Q('10', ['Which ICD-10 category is acute bronchitis?', 'أي فئة في ICD-10 هي التهاب القصبات الحاد؟'], ['J20', 'J18', 'J45', 'J00'], 0, ['J20 is acute bronchitis.', 'J20 التهاب القصبات الحاد.'])
    ],
    neuro: [
      Q('10', ['Which ICD-10 chapter covers diseases of the nervous system?', 'أي فصل في ICD-10 يغطي أمراض الجهاز العصبي؟'], ['V (F00–F99)', 'VI (G00–G99)', 'VII (H00–H59)', 'XVIII (R00–R99)'], 1, ['Chapter VI is G00–G99.', 'الفصل VI هو G00–G99.']),
      Q('10', ['Which ICD-10 category is migraine?', 'أي فئة في ICD-10 هي الشقيقة؟'], ['G40', 'G43', 'G44', 'G45'], 1, ['G43 is migraine; G40 epilepsy; G45 transient cerebral ischaemic attacks.', 'G43 الشقيقة؛ G40 الصرع؛ G45 نوبات نقص التروية الدماغية العابرة.']),
      Q('10', ['In which ICD-10 chapter is cerebral infarction (ischaemic stroke) classified?', 'في أي فصل من ICD-10 يُصنف الاحتشاء الدماغي (السكتة الإقفارية)؟'], ['VI (G00–G99)', 'IX (I00–I99)', 'XVIII (R00–R99)', 'V (F00–F99)'], 1, ['Stroke (I63) sits in the circulatory chapter, not the nervous-system chapter.', 'السكتة (I63) في فصل الجهاز الدوراني وليس العصبي.']),
      Q('10', ['Which ICD-10 category is Alzheimer disease?', 'أي فئة في ICD-10 هي داء ألزهايمر؟'], ['G20', 'G30', 'G35', 'F03'], 1, ['G30 is Alzheimer disease; G20 is Parkinson disease.', 'G30 داء ألزهايمر؛ G20 داء باركنسون.']),
      Q('10', ['Which ICD-10 category is epilepsy?', 'أي فئة في ICD-10 هي الصرع؟'], ['G40', 'G43', 'G20', 'G35'], 0, ['G40 is epilepsy.', 'G40 الصرع.'])
    ],
    digest: [
      Q('10', ['Which ICD-10 chapter covers diseases of the digestive system?', 'أي فصل في ICD-10 يغطي أمراض الجهاز الهضمي؟'], ['X (J00–J99)', 'XI (K00–K93)', 'XIV (N00–N99)', 'I (A00–B99)'], 1, ['Chapter XI is K00–K93.', 'الفصل XI هو K00–K93.']),
      Q('10', ['Which ICD-10 category is acute appendicitis?', 'أي فئة في ICD-10 هي التهاب الزائدة الدودية الحاد؟'], ['K29', 'K35', 'K50', 'K80'], 1, ['K35 is acute appendicitis.', 'K35 التهاب الزائدة الحاد.']),
      Q('10', ['Which ICD-10 category is gastro-oesophageal reflux disease?', 'أي فئة في ICD-10 هي داء الارتجاع المعدي المريئي؟'], ['K21', 'K25', 'K29', 'K52'], 0, ['K21 is GERD.', 'K21 هو داء الارتجاع.']),
      Q('10', ['Which ICD-10 category is Crohn disease?', 'أي فئة في ICD-10 هي داء كرون؟'], ['K50', 'K51', 'K52', 'K58'], 0, ['K50 is Crohn disease; K51 is ulcerative colitis.', 'K50 داء كرون؛ K51 التهاب القولون التقرحي.']),
      Q('10', ['Which ICD-10 category is cholelithiasis (gallstones)?', 'أي فئة في ICD-10 هي حصيات المرارة؟'], ['K80', 'K81', 'K85', 'K74'], 0, ['K80 is cholelithiasis; K81 is cholecystitis.', 'K80 حصيات المرارة؛ K81 التهاب المرارة.'])
    ],
    endo: [
      Q('10', ['Which ICD-10 chapter covers endocrine, nutritional and metabolic diseases?', 'أي فصل في ICD-10 يغطي أمراض الغدد والتغذية والتمثيل الغذائي؟'], ['III (D50–D89)', 'IV (E00–E90)', 'V (F00–F99)', 'XI (K00–K93)'], 1, ['Chapter IV is E00–E90.', 'الفصل IV هو E00–E90.']),
      Q('10', ['Which ICD-10 category is type 1 diabetes mellitus?', 'أي فئة في ICD-10 هي داء السكري من النوع الأول؟'], ['E10', 'E11', 'E14', 'E66'], 0, ['E10 is type 1 diabetes mellitus.', 'E10 داء السكري من النوع الأول.']),
      Q('10', ['Which ICD-10 category is type 2 diabetes mellitus?', 'أي فئة في ICD-10 هي داء السكري من النوع الثاني؟'], ['E10', 'E11', 'E14', 'E66'], 1, ['E11 is type 2; E14 is unspecified diabetes.', 'E11 النوع الثاني؛ E14 السكري غير المحدد.']),
      Q('10', ['Which ICD-10 category is thyrotoxicosis (hyperthyroidism)?', 'أي فئة في ICD-10 هي التسمم الدرقي (فرط نشاط الغدة الدرقية)؟'], ['E03', 'E05', 'E66', 'E55'], 1, ['E05 is thyrotoxicosis; E03 is other hypothyroidism.', 'E05 التسمم الدرقي؛ E03 قصور الغدة الدرقية الآخر.']),
      Q('10', ['Which ICD-10 category is obesity?', 'أي فئة في ICD-10 هي السمنة؟'], ['E66', 'E10', 'E55', 'E78'], 0, ['E66 is obesity.', 'E66 السمنة.'])
    ],
    infect: [
      Q('10', ['Which ICD-10 chapter covers certain infectious and parasitic diseases?', 'أي فصل في ICD-10 يغطي بعض الأمراض المعدية والطفيلية؟'], ['I (A00–B99)', 'II (C00–D48)', 'X (J00–J99)', 'XVIII (R00–R99)'], 0, ['Chapter I is A00–B99.', 'الفصل I هو A00–B99.']),
      Q('10', ['Which ICD-10 category is dengue fever?', 'أي فئة في ICD-10 هي حمى الضنك؟'], ['A90', 'A09', 'B05', 'B50'], 0, ['A90 is dengue fever; B50 is falciparum malaria.', 'A90 حمى الضنك؛ B50 الملاريا المنجلية.']),
      Q('10', ['Which ICD-10 category is acute hepatitis B?', 'أي فئة في ICD-10 هي التهاب الكبد الحاد B؟'], ['B15', 'B16', 'B18', 'B19'], 1, ['B15 is hepatitis A, B16 is hepatitis B.', 'B15 التهاب الكبد A وB16 التهاب الكبد B.']),
      Q('10', ['Which ICD-10 category is other sepsis?', 'أي فئة في ICD-10 هي الإنتان الآخر؟'], ['A41', 'A09', 'A15', 'B20'], 0, ['A41 is other sepsis.', 'A41 الإنتان الآخر.']),
      Q('10', ['Which ICD-10 category is respiratory tuberculosis, bacteriologically and histologically confirmed?', 'أي فئة في ICD-10 هي السل التنفسي المؤكد جرثوميًا ونسيجيًا؟'], ['A15', 'A16', 'A37', 'J18'], 0, ['A15 is confirmed; A16 is not confirmed.', 'A15 مؤكد؛ A16 غير مؤكد.'])
    ],
    basics: [
      Q('0', ['Which organisation publishes the ICD?', 'أي جهة تنشر التصنيف الدولي للأمراض ICD؟'], ['World Health Organization', 'UNICEF', 'World Bank', 'Centers for Disease Control and Prevention'], 0, ['The ICD is maintained by the WHO.', 'تتولى منظمة الصحة العالمية صيانة ICD.']),
      Q('10', ['How many chapters does ICD-10 have?', 'كم فصلًا في ICD-10؟'], ['18', '21', '22', '26'], 2, ['ICD-10 has 22 chapters (I–XXII).', 'ICD-10 فيه 22 فصلًا (I–XXII).']),
      Q('10', ['In which year was ICD-10 endorsed by the World Health Assembly?', 'في أي عام أقرّت جمعية الصحة العالمية ICD-10؟'], ['1948', '1975', '1990', '2022'], 2, ['ICD-10 was endorsed in 1990.', 'أُقر ICD-10 عام 1990.']),
      Q('10', ['In ICD-10, what does an asterisk (*) code show?', 'في ICD-10، ماذا يدل رمز النجمة (*)؟'], ['The underlying cause', 'A manifestation of a disease', 'An obsolete code', 'An optional extension'], 1, ['The dagger (†) marks the cause; the asterisk (*) marks the manifestation.', 'الخنجر (†) للسبب والنجمة (*) للمظهر.']),
      Q('10', ['Which letter starts the codes for “Factors influencing health status”?', 'أي حرف تبدأ به رموز «العوامل المؤثرة في الحالة الصحية»؟'], ['R', 'S', 'Z', 'U'], 2, ['Chapter XXI (Z00–Z99).', 'الفصل XXI (Z00–Z99).'])
    ]
  };
  const QUIZZES = [
    { id: 'cardio', d: 0, min: 10, th: 'heart', t: ['Cardiovascular Diseases', 'أمراض القلب والأوعية'], s: ['Test your knowledge of cardiovascular disorders.', 'اختبر معرفتك بأمراض القلب والأوعية.'] },
    { id: 'resp', d: 1, min: 15, th: 'lungs', t: ['Respiratory Diseases', 'الأمراض التنفسية'], s: ['Quiz on respiratory system and ICD codes.', 'اختبار عن الجهاز التنفسي ورموز ICD.'] },
    { id: 'neuro', d: 2, min: 20, th: 'brain', t: ['Neurological Disorders', 'الاضطرابات العصبية'], s: ['Advanced quiz on neurological conditions.', 'اختبار متقدم عن الحالات العصبية.'] },
    { id: 'digest', d: 3, min: 15, th: 'gut', t: ['Digestive System', 'الجهاز الهضمي'], s: ['Mixed questions on digestive diseases.', 'أسئلة متنوعة عن أمراض الجهاز الهضمي.'] },
    { id: 'endo', d: 0, min: 10, th: 'drop', t: ['Endocrine and Metabolic', 'الغدد والتمثيل الغذائي'], s: ['Diabetes, thyroid and metabolic codes.', 'رموز السكري والغدة الدرقية والتمثيل الغذائي.'] },
    { id: 'infect', d: 1, min: 10, th: 'virus', t: ['Infectious Diseases', 'الأمراض المعدية'], s: ['Codes for common infections.', 'رموز العدوى الشائعة.'] },
    { id: 'basics', d: 0, min: 10, th: 'icd10', t: ['ICD-10 Basics', 'أساسيات ICD-10'], s: ['History, structure and conventions of the ICD.', 'تاريخ ICD وبنيته واصطلاحاته.'] },
    { id: 'exam10', d: 4, min: 30, th: 'icd10', exam: '10', t: ['ICD-10 Full Exam', 'امتحان ICD-10 الشامل'], s: ['Comprehensive exam covering ICD-10.', 'امتحان شامل يغطي ICD-10.'] }
  ];
  const ALLQ = Object.values(QUIZ_QS).flat();
  const questionsFor = qz => qz.exam ? ALLQ.slice(0, 40) : (QUIZ_QS[qz.id] || []);
  const DIFF = [['Easy', 'سهل', 'easy'], ['Medium', 'متوسط', 'med'], ['Hard', 'صعب', 'hard'], ['Mixed', 'متنوع', 'mixed'], ['Exam', 'امتحان', 'exam']];

  /* ---------- medical cases ---------- */
  const C = (id, cat, sp, diff, kid, min, t, d, vg, qs) => ({ id, cat, sp, diff, v: '10', kid, min, t, d, vg, qs });
  const O = (c, n) => ({ c, n });
  const CASES = [
    C('tonsillitis', 'peds', ['ENT', 'الأنف والأذن والحنجرة'], 0, 'child', 10, ['A 7-year-old girl with fever and sore throat', 'طفلة عمرها 7 سنوات مع حمى والتهاب حلق'], ['A 7-year-old girl presents with fever, sore throat and swollen tonsils.', 'طفلة عمرها 7 سنوات تعاني من حمى والتهاب حلق وتضخم اللوزتين.'],
      ['A 7-year-old girl has had fever (38.9 °C) and a sore throat for two days. Examination shows swollen, red tonsils with exudate and tender anterior cervical nodes. She has no cough.', 'طفلة عمرها 7 سنوات تعاني منذ يومين من حمى (38.9 درجة) والتهاب حلق. يظهر الفحص لوزتين متورمتين حمراوين مع إفراز وعقدًا عنقية أمامية مؤلمة، ولا يوجد سعال.'], [
        { q: ['Select the ICD-10 code for acute tonsillitis, unspecified.', 'اختر رمز ICD-10 لالتهاب اللوزتين الحاد غير المحدد.'], o: [O('J03.9', 'Acute tonsillitis, unspecified'), O('J02.9', 'Acute pharyngitis, unspecified'), O('J35.0', 'Chronic tonsillitis'), O('J01.9', 'Acute sinusitis, unspecified')], a: 0, e: ['The tonsils are the site and the course is acute, so J03.9.', 'اللوزتان هما الموضع والسير حاد، لذلك J03.9.'] },
        { q: ['A rapid antigen test confirms group A Streptococcus. Which code is most specific?', 'يؤكد اختبار المستضد السريع المكورات العقدية من المجموعة A. ما الرمز الأكثر تحديدًا؟'], o: [O('J03.0', 'Streptococcal tonsillitis'), O('J03.9', 'Acute tonsillitis, unspecified'), O('J02.0', 'Streptococcal pharyngitis'), O('J36', 'Peritonsillar abscess')], a: 0, e: ['J03.0 names the organism; use B95.- if you also need to identify the agent.', 'J03.0 يحدد العامل المسبب؛ ويمكن إضافة B95.- لتحديد الكائن.'] }]),
    C('ami', 'cardio', ['Cardiology', 'أمراض القلب'], 1, 'elder', 15, ['A 65-year-old man with chest pain', 'رجل عمره 65 عامًا مع ألم في الصدر'], ['A 65-year-old man presents with chest pain and shortness of breath.', 'رجل عمره 65 عامًا يعاني من ألم في الصدر وضيق في التنفس.'],
      ['A 65-year-old man presents with crushing central chest pain radiating to the left arm, with shortness of breath for 40 minutes. The ECG shows ST elevation in leads V1–V4 and troponin is raised.', 'رجل عمره 65 عامًا يعاني منذ 40 دقيقة من ألم صدري ضاغط مركزي ينتشر إلى الذراع اليسرى مع ضيق تنفس. يظهر تخطيط القلب ارتفاعًا في ST في الاشتقاقات V1–V4 والتروبونين مرتفع.'], [
        { q: ['Select the ICD-10 category for acute myocardial infarction.', 'اختر فئة ICD-10 لاحتشاء عضلة القلب الحاد.'], o: [O('I21', 'Acute myocardial infarction'), O('I20', 'Angina pectoris'), O('I25', 'Chronic ischaemic heart disease'), O('I50', 'Heart failure')], a: 0, e: ['I21 is acute myocardial infarction.', 'I21 هو احتشاء عضلة القلب الحاد.'] },
        { q: ['Which code fits an acute transmural (ST-elevation) infarction of the anterior wall?', 'أي رمز يناسب احتشاءً حادًا عبر الجدار (ارتفاع ST) في الجدار الأمامي؟'], o: [O('I21.0', 'Acute transmural myocardial infarction of anterior wall'), O('I21.4', 'Acute subendocardial myocardial infarction'), O('I20.0', 'Unstable angina'), O('I25.2', 'Old myocardial infarction')], a: 0, e: ['I21.0 is the anterior-wall transmural infarction.', 'I21.0 هو الاحتشاء عبر الجدار الأمامي.'] }]),
    C('ectopic', 'ob', ['Obstetrics', 'التوليد'], 2, 'woman', 20, ['A pregnant woman with abdominal pain', 'امرأة حامل مع ألم في البطن'], ['A pregnant woman presents with lower abdominal pain and bleeding.', 'امرأة حامل تعاني من ألم أسفل البطن ونزف.'],
      ['A 29-year-old woman at 7 weeks of amenorrhoea has sudden lower abdominal pain and vaginal bleeding. Ultrasound shows an empty uterus and a mass in the right fallopian tube. She is haemodynamically stable.', 'امرأة عمرها 29 عامًا في الأسبوع السابع من انقطاع الطمث تعاني من ألم مفاجئ أسفل البطن ونزف مهبلي. يظهر الإيكو رحمًا فارغًا وكتلة في البوق الأيمن. حالتها الدموية مستقرة.'], [
        { q: ['Select the ICD-10 code for this diagnosis.', 'اختر رمز ICD-10 لهذا التشخيص.'], o: [O('O00.1', 'Tubal pregnancy'), O('O00.0', 'Abdominal pregnancy'), O('O20.0', 'Threatened abortion'), O('O03.9', 'Spontaneous abortion, complete or unspecified, without complication')], a: 0, e: ['The mass is in the fallopian tube: tubal pregnancy, O00.1.', 'الكتلة في البوق: حمل أنبوبي O00.1.'] },
        { q: ['Which ICD-10 chapter do obstetric codes belong to?', 'إلى أي فصل في ICD-10 تنتمي الرموز التوليدية؟'], o: [O('XV', 'Pregnancy, childbirth and the puerperium'), O('XVI', 'Perinatal conditions'), O('XIV', 'Genitourinary system'), O('XVIII', 'Symptoms and signs')], a: 0, e: ['Chapter XV is O00–O99.', 'الفصل XV هو O00–O99.'] }]),
    C('asthma', 'internal', ['Pulmonology', 'أمراض الصدر'], 1, 'mask', 15, ['A patient with respiratory distress', 'مريض يعاني من ضائقة تنفسية'], ['A patient presents with severe shortness of breath.', 'مريض يعاني من ضيق تنفس شديد.'],
      ['A 31-year-old man with known asthma arrives with severe shortness of breath and wheeze, speaking in single words, after missing his inhaled steroid for a week.', 'رجل عمره 31 عامًا مصاب بالربو يصل بضيق تنفس شديد وصفير ويتكلم بكلمات مفردة بعد أن توقف عن الستيرويد الاستنشاقي أسبوعًا.'], [
        { q: ['Select the ICD-10 category.', 'اختر فئة ICD-10.'], o: [O('J45', 'Asthma'), O('J44', 'Other chronic obstructive pulmonary disease'), O('J18', 'Pneumonia, organism unspecified'), O('I50', 'Heart failure')], a: 0, e: ['Known asthma with an exacerbation is coded in J45.', 'الربو المعروف مع نوبة حادة يُرمّز ضمن J45.'] },
        { q: ['The attack does not respond to treatment. Which code describes status asthmaticus?', 'لا تستجيب النوبة للعلاج. أي رمز يصف الحالة الربوية؟'], o: [O('J46', 'Status asthmaticus'), O('J45.9', 'Asthma, unspecified'), O('J44.1', 'COPD with acute exacerbation'), O('J96.0', 'Acute respiratory failure')], a: 0, e: ['J46 is status asthmaticus (acute severe asthma).', 'J46 هو الحالة الربوية (الربو الحاد الشديد).'] }]),
    C('diabetes', 'internal', ['Endocrinology', 'الغدد الصماء'], 0, 'woman', 12, ['A woman with thirst and frequent urination', 'امرأة مع عطش وكثرة تبول'], ['A 52-year-old woman with raised blood sugar.', 'امرأة عمرها 52 عامًا مع ارتفاع سكر الدم.'],
      ['A 52-year-old woman with BMI 32 reports thirst and frequent urination for two months. Fasting glucose is 9.4 mmol/L and HbA1c 8.4%. No complications are documented.', 'امرأة عمرها 52 عامًا ومؤشر كتلة جسمها 32 تشكو منذ شهرين من عطش وكثرة تبول. سكر الصيام 9.4 مليمول/لتر وHbA1c 8.4%. لا توجد مضاعفات موثقة.'], [
        { q: ['Select the ICD-10 code.', 'اختر رمز ICD-10.'], o: [O('E11.9', 'Type 2 diabetes mellitus without complications'), O('E10.9', 'Type 1 diabetes mellitus without complications'), O('E14.9', 'Unspecified diabetes mellitus without complications'), O('E66.9', 'Obesity, unspecified')], a: 0, e: ['Adult-onset, overweight, no complications: E11.9.', 'بدء في سن البلوغ مع وزن زائد دون مضاعفات: E11.9.'] },
        { q: ['Two years later she develops diabetic kidney disease. Which 4th-character code applies?', 'بعد سنتين أصيبت باعتلال كلوي سكري. أي رمز بالحرف الرابع ينطبق؟'], o: [O('E11.2', 'Type 2 diabetes mellitus with renal complications'), O('E11.0', 'Type 2 diabetes mellitus with coma'), O('E11.1', 'Type 2 diabetes mellitus with ketoacidosis'), O('E11.9', 'Type 2 diabetes mellitus without complications')], a: 0, e: ['.2 means renal complications.', 'الرمز 2. يعني مضاعفات كلوية.'] }]),
    C('stroke', 'neuro', ['Neurology', 'الأعصاب'], 2, 'man', 20, ['A man with sudden weakness and slurred speech', 'رجل مع ضعف مفاجئ وتداخل في الكلام'], ['A 58-year-old man with a suspected stroke.', 'رجل عمره 58 عامًا يُشتبه بإصابته بسكتة.'],
      ['A 58-year-old man has sudden right-arm weakness and slurred speech. CT excludes haemorrhage; MRI confirms an acute ischaemic infarct in the left middle cerebral artery territory. The cause is not yet determined.', 'رجل عمره 58 عامًا لديه ضعف مفاجئ في الذراع اليمنى وتداخل في الكلام. استبعد التصوير المقطعي النزف وأكد الرنين احتشاءً إقفاريًا حادًا في منطقة الشريان الدماغي الأوسط الأيسر. السبب لم يُحدد بعد.'], [
        { q: ['Select the ICD-10 code.', 'اختر رمز ICD-10.'], o: [O('I63.9', 'Cerebral infarction, unspecified'), O('I61.9', 'Intracerebral haemorrhage, unspecified'), O('G45.9', 'Transient cerebral ischaemic attack, unspecified'), O('I64', 'Stroke, not specified as haemorrhage or infarction')], a: 0, e: ['Imaging confirms infarction, so I64 (not specified) is not appropriate.', 'التصوير أكد الاحتشاء لذلك لا يناسب I64 (غير المحدد).'] },
        { q: ['Which ICD-10 chapter is this code in?', 'في أي فصل من ICD-10 يوجد هذا الرمز؟'], o: [O('IX', 'Diseases of the circulatory system'), O('VI', 'Diseases of the nervous system'), O('XVIII', 'Symptoms and signs'), O('XIX', 'Injury and poisoning')], a: 0, e: ['Cerebrovascular diseases (I60–I69) are in the circulatory chapter.', 'الأمراض الدماغية الوعائية (I60–I69) في فصل الجهاز الدوراني.'] }]),
    C('appendicitis', 'surgery', ['General Surgery', 'الجراحة العامة'], 1, 'man', 15, ['A young man with right lower abdominal pain', 'شاب مع ألم في أسفل البطن الأيمن'], ['A 24-year-old man with migrating abdominal pain.', 'شاب عمره 24 عامًا مع ألم بطني منتقل.'],
      ['A 24-year-old man has 18 hours of periumbilical pain that moved to the right lower quadrant, with nausea, low-grade fever and rebound tenderness. CT shows an inflamed appendix with no perforation or peritonitis.', 'شاب عمره 24 عامًا لديه ألم حول السرة منذ 18 ساعة انتقل إلى الربع السفلي الأيمن مع غثيان وحمى خفيفة وألم ارتدادي. يظهر التصوير زائدة ملتهبة دون ثقب أو التهاب صفاق.'], [
        { q: ['Select the ICD-10 code.', 'اختر رمز ICD-10.'], o: [O('K35.8', 'Other and unspecified acute appendicitis'), O('K35.2', 'Acute appendicitis with generalized peritonitis'), O('K36', 'Other appendicitis'), O('K37', 'Unspecified appendicitis')], a: 0, e: ['Acute appendicitis without peritonitis is K35.8.', 'التهاب الزائدة الحاد بدون التهاب صفاق هو K35.8.'] },
        { q: ['Which ICD-10 chapter does this belong to?', 'إلى أي فصل في ICD-10 ينتمي هذا؟'], o: [O('XI', 'Diseases of the digestive system'), O('XIV', 'Genitourinary system'), O('XVIII', 'Symptoms and signs'), O('XIX', 'Injury and poisoning')], a: 0, e: ['K00–K93 is chapter XI.', 'K00–K93 هو الفصل XI.'] }]),
    C('gastro', 'peds', ['Pediatrics', 'طب الأطفال'], 0, 'toddler', 10, ['A toddler with diarrhoea and vomiting', 'طفل صغير مع إسهال وقيء'], ['A 3-year-old with acute watery diarrhoea.', 'طفل عمره 3 سنوات مع إسهال مائي حاد.'],
      ['A 3-year-old has had two days of watery diarrhoea and vomiting and is mildly dehydrated. Stool testing identifies rotavirus.', 'طفل عمره 3 سنوات يعاني منذ يومين من إسهال مائي وقيء مع جفاف خفيف. يحدد فحص البراز الفيروس العجلي.'], [
        { q: ['Select the ICD-10 code.', 'اختر رمز ICD-10.'], o: [O('A08.0', 'Rotaviral enteritis'), O('A09', 'Diarrhoea and gastroenteritis of presumed infectious origin'), O('K52.9', 'Noninfective gastroenteritis and colitis, unspecified'), O('A08.4', 'Viral intestinal infection, unspecified')], a: 0, e: ['The organism is identified, so use A08.0.', 'تم تحديد الكائن لذلك يُستخدم A08.0.'] },
        { q: ['If no organism had been found and infection was presumed, which category applies?', 'لو لم يُعثر على كائن وافتُرضت العدوى، فأي فئة تنطبق؟'], o: [O('A09', 'Diarrhoea and gastroenteritis of presumed infectious origin'), O('A08.0', 'Rotaviral enteritis'), O('K52.9', 'Noninfective gastroenteritis and colitis, unspecified'), O('A03.9', 'Shigellosis, unspecified')], a: 0, e: ['A09 covers presumed infectious gastroenteritis.', 'A09 يغطي التهاب المعدة والأمعاء المفترض معديًا.'] }])
  ];
  const CASE_CATS = { internal: ['Internal Medicine', 'الباطنة'], surgery: ['Surgery', 'الجراحة'], peds: ['Pediatrics', 'الأطفال'], cardio: ['Cardiology', 'القلب'], neuro: ['Neurology', 'الأعصاب'], ob: ['Obstetrics', 'التوليد'] };

  const FAQ = [
    [['How can I find an ICD-10 code?', 'كيف أجد رمز ICD-10؟'], ['Open Code Search, type a disease name or a code (for example E11.9) and press Search. Open any result to read its definition, inclusion and exclusion terms. You can also browse the 22 chapters.', 'افتح البحث عن الأكواد واكتب اسم المرض أو الرمز (مثل E11.9) ثم اضغط بحث. افتح أي نتيجة لقراءة التعريف وشروط التضمين والاستبعاد. ويمكنك أيضًا تصفح الفصول الاثنين والعشرين.']],
    [['How is an ICD-10 code built?', 'كيف يتكوّن رمز ICD-10؟'], ['A letter and two digits give the category (E11), and a 4th character after the decimal point adds detail (E11.9). See the ICD-10 Guide page.', 'حرف ورقمان يعطيان الفئة (E11) ثم رمز رابع بعد الفاصلة العشرية يضيف التفاصيل (E11.9). راجع صفحة دليل ICD-10.']],
    [['How do I get my certificate?', 'كيف أحصل على شهادتي؟'], ['Certificates are issued automatically. Fundamentals and Structure & Rules: finish that module and pass the ICD-10 Basics quiz (70%+). Coding Specialist: finish Module 3 and pass its six topic quizzes. Advanced: finish Modules 3–4, pass the Full Exam and solve all cases. Open Certificates to print or save as PDF.', 'تُصدر الشهادات تلقائيًا. الأساسيات والبنية والقواعد: أكمل الوحدة واجتز اختبار أساسيات ICD-10 (70% أو أكثر). أخصائي الترميز: أكمل الوحدة 3 واجتز اختباراتها الستة. المتقدمة: أكمل الوحدتين 3 و4 واجتز الامتحان الشامل واحلل كل الحالات. افتح صفحة الشهادات للطباعة أو الحفظ بصيغة PDF.']],
    [['Do I need an account?', 'هل أحتاج إلى حساب؟'], ['No. Everything works without signing up. Your progress is stored in your browser. Add your name in Settings so it appears on your certificates.', 'لا. كل شيء يعمل بدون تسجيل ويُحفظ تقدمك في متصفحك. أضف اسمك من الإعدادات ليظهر على شهاداتك.']],
    [['Why is my progress not updating?', 'لماذا لا يتحدث تقدمي؟'], ['Progress is saved in this browser only. Private mode or clearing site data resets it. Use Settings → Download backup to keep a copy and Restore to move it to another device.', 'يُحفظ التقدم في هذا المتصفح فقط. الوضع الخاص أو مسح بيانات الموقع يعيده للصفر. استخدم الإعدادات ← تنزيل نسخة احتياطية للاحتفاظ بنسخة، ثم استعادتها لنقلها إلى جهاز آخر.']],
    [['Are the certificates official?', 'هل الشهادات رسمية؟'], ['No. They are learning certificates issued by MedCode Academy. They are not an official WHO or professional coding credential.', 'لا. هي شهادات تعلّم صادرة عن MedCode Academy وليست اعتمادًا رسميًا من WHO أو اعتمادًا مهنيًا للترميز.']]
  ];

  window.DATA = { GROUPS, CH10, CH11: CH10, chapterOf, chapterIndex, IDX10: IDX, IDX11: [], DETAIL, FIRST, MODULES, LESSONS, QUIZZES, QUIZ_QS, questionsFor, DIFF, CASES, CASE_CATS, MAP: [], FAQ };
})();
