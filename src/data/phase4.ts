import type { DaySeed } from '../types/curriculum';

export const PHASE_4_SEEDS: DaySeed[] = [
  // =========================================================================
  // DAY 91 — Mixed Conditionals: Past Causes & Present Results
  // =========================================================================
  {
    day: 91,
    phase: 4,
    cefr: 'B2',
    title: 'Mixed Conditionals: Past Causes & Present Results',
    titleAr: 'الجمل الشرطية المختلطة: أسباب ماضية ونتائج حاضرة',
    theme: 'Career Pivots & Long-Term Consequences',
    grammarTitle: 'Mixed Conditional Type 1 (Past Condition → Present Result)',
    grammarTitleAr: 'الشرط المختلط الأول (شرط في الماضي ← نتيجة في الحاضر)',
    grammarFormula: 'If + Subject + had + V3, Subject + would / might / could + base verb (+ now / today)',
    grammarEn:
      'Use this mixed conditional to connect an unreal past decision or event (Third Conditional condition: If + past perfect) with its ongoing consequence in the present (Second Conditional result: would/could/might + base verb). Time markers such as "now", "today", or "still" often clarify the present result.',
    grammarAr:
      'نستخدم هذا النوع من الشرط المختلط للربط بين قرار أو حدث غير حقيقي في الماضي (الماضي التام) وأثره المستمر في الوقت الحاضر (would + المصدر). نستخدم غالباً كلمات مثل now أو today لتوضيح أن النتيجة تقع الآن.',
    mistakeWrong: 'If I had studied software engineering, I would have been a developer now.',
    mistakeRight: 'If I had studied software engineering, I would be a developer now.',
    mistakeTipAr:
      'خطأ شائع لدى المتحدثين بالعربية هو استخدام would have + V3 مع كلمة now لأن العربية لا تفرق صرفياً بين نتيجة ماضية ونتيجة حاضرة في جواب الشرط. إذا كانت النتيجة مستمرة الآن فاستخدم would + المصدر فقط.',
    grammarDrills: {
      mcqPrompt: 'If Nadia had accepted the fellowship in Zurich five years ago, she _____ leading an international lab today.',
      mcqOptions: [
        'would be',
        'would have been',
        'will be',
        'had been',
      ],
      mcqCorrect: 0,
      mcqExplainAr:
        'الشرط في الماضي (had accepted) والنتيجة مستمرة اليوم (today)، لذا نحتاج would + المصدر (would be) وليس would have been.',
      fillBefore: 'If the founders had secured patent protection early, they ',
      fillAfter: ' facing so many copycat competitors now.',
      fillAnswer: "wouldn't be",
      fillHint: 'negative present result (would + not + be)',
      builderSentence: 'If we had diversified our portfolio earlier we would be financially secure today.',
      builderAr: 'لو كنا قد نوّعنا محفظتنا الاستثمارية مبكراً لكنّا آمنين مالياً اليوم.',
    },
    vocab: [
      ['hindsight', '/ˈhaɪnd.saɪt/', 'noun', 'إدراك متأخر / حكمة بعد فوات الأوان', 'In hindsight, turning down that mentorship was a costly miscalculation.', 'بإدراك متأخر، كان رفض ذلك الإرشاد المهني خطأً مكلفاً في الحسابات.'],
      ['repercussion', '/ˌriː.pəˈkʌʃ.ən/', 'noun', 'تداعٍ / أثر سلبي بعيد المدى', 'A rushed hiring decision can have lasting repercussions on team morale.', 'قد يكون لقرار التوظيف المتسرع تداعيات طويلة الأمد على معنويات الفريق.'],
      ['pivotal', '/ˈpɪv.ə.təl/', 'adjective', 'محوري / حاسم', 'Moving abroad proved to be a pivotal moment in her executive career.', 'أثبت الانتقال للخارج أنه لحظة محورية في مسيرتها القيادية.'],
      ['trajectory', '/trəˈdʒek.tər.i/', 'noun', 'مسار / اتجاه تطور', 'One scholarship completely altered the trajectory of his academic life.', 'غيّرت منحة دراسية واحدة مسار حياته الأكاديمية بالكامل.'],
      ['foresee', '/fɔːˈsiː/', 'verb', 'يتنبأ بـ / يستشرف', 'Nobody could foresee how rapidly remote work would reshape urban rents.', 'لم يستطع أحد أن يستشرف مدى سرعة إعادة تشكيل العمل عن بُعد لإيجارات المدن.'],
      ['snowball', '/ˈsnəʊ.bɔːl/', 'verb', 'يتفاقم / يتضخم تدريجياً', 'Minor technical debts quickly snowball into crippling maintenance costs.', 'سرعان ما تتفاقم الديون التقنية الصغيرة لتتحول إلى تكاليف صيانة معيقة.'],
      ['silver lining', '/ˌsɪl.vər ˈlaɪ.nɪŋ/', 'noun phrase', 'جانب مشرق في محنة', 'The silver lining of losing that contract is that we rebuilt our product.', 'الجانب المشرق في خسارة ذلك العقد هو أننا أعدنا بناء منتجنا.'],
      ['trade-off', '/ˈtreɪd.ɒf/', 'noun', 'مقايضة / مفاضلة بين خيارين', 'Every career pivot involves a trade-off between stability and rapid growth.', 'كل تحول مهني ينطوي على مقايضة بين الاستقرار والنمو السريع.'],
      ['compound', '/kəmˈpaʊnd/', 'verb', 'يضاعف / يزيد تعقيداً', 'Ignoring customer complaints only compounds reputational damage over time.', 'تجاهل شكاوى العملاء يضاعف الضرر بالسمعة بمرور الوقت.'],
      ['turning point', '/ˈtɜː.nɪŋ pɔɪnt/', 'noun phrase', 'نقطة تحول', 'Launching the bilingual edition marked a genuine turning point for the publisher.', 'مثّل إطلاق النسخة ثنائية اللغة نقطة تحول حقيقية للناشر.'],
    ],
    dialogue: [
      ['Kareem', "Sometimes I wonder where we'd be if we had licensed our algorithm back in 2021."],
      ['Dina', "Honestly, in hindsight, selling early might have felt safe, but we wouldn't own our core platform today."],
      ['Kareem', "True, though if we'd raised a smaller seed round, we wouldn't still be juggling such aggressive investor deadlines."],
      ['Dina', 'Every decision comes with a trade-off. If you had stayed at the bank, you might be earning a predictable bonus, yet you would feel completely boxed in.'],
      ['Kareem', "Fair point. That risky jump really was the turning point that reshaped my whole trajectory."],
    ],
    listeningContextAr:
      'يتحدث كريم ودينا، وهما شريكان مؤسسان لشركة تقنية ناشئة، حول قرارات الماضي الاستثمارية وكيف لا تزال تؤثر على وضعهما الحالي اليوم.',
    listeningQ: {
      question: 'What is Dina implying about Kareem staying at the bank?',
      options: [
        'He would have been promoted to CEO by now.',
        'He would currently enjoy financial predictability at the cost of personal fulfillment.',
        'He should have licensed the algorithm to the bank in 2021.',
        'He would have avoided all investor pressure and owned the platform.',
      ],
      correct: 1,
      explanation: 'Dina notes that staying at the bank would give him a predictable bonus now, yet he would feel "completely boxed in," illustrating a trade-off.',
    },
    readingParagraphs: [
      'When professionals reflect on their careers, they rarely regret a single afternoon; instead, they examine a pivotal choice whose effects still echo years later. With the clarity of hindsight, it is tempting to assume we should have been able to foresee every shift in the market. If a graduate had chosen data science over traditional print journalism a decade ago, they might be navigating an entirely different financial landscape today. Yet small early compromises often snowball quietly, and delaying necessary upskilling can compound stagnation until switching industries feels daunting.',
      'Still, career psychologists caution against treating alternative histories as flawless. Every professional route contains a hidden trade-off, and a setback that once looked devastating can unexpectedly become a turning point. Many founders admit that if they had not endured an early business failure, they would not possess the resilience driving their current trajectory. Recognizing this silver lining turns unproductive regret into sharper strategic judgment.',
    ],
    readingQ: {
      question: 'According to the passage, why do career psychologists warn against idealizing alternate career paths?',
      options: [
        'Because people usually forget what happened ten years ago.',
        'Because every path involves compromises and past setbacks can build present resilience.',
        'Because upskilling rarely changes a person’s long-term trajectory.',
        'Because print journalism eventually outperformed data science.',
      ],
      correct: 1,
      explanation: 'The second paragraph explains that every route has a trade-off and that past failures can foster present resilience.',
    },
    speakingScenarioAr:
      'تتحدث مع صديق مقرب في مقهى عن قرار مهم اتخذته قبل بضع سنوات (في الدراسة أو العمل أو السفر) وتشرح كيف كان وضعك اليوم سيختلف لو اخترت مساراً آخر.',
    speakingPromptEn:
      'Describe one pivotal decision from your past and use at least two mixed conditionals (If + had V3, would + base verb now) to explain how your life today would be different.',
    speakingPromptAr:
      'صف قراراً محورياً من ماضيك واستخدم جملتين على الأقل من الشرط المختلط لتوضيح كيف كانت حياتك اليوم ستختلف.',
    writingType: 'reflective essay',
    writingPromptEn:
      'Write a short reflective essay (170–220 words) about a pivotal decision in education or career and how its repercussions continue to shape the present. Use mixed conditionals and at least four target words.',
    writingPromptAr:
      'اكتب مقالاً تأملياً قصيراً (170-220 كلمة) عن قرار محوري في التعليم أو العمل وكيف لا تزال تداعياته تشكّل الحاضر، مستخدماً الشرط المختلط وأربع مفردات من الدرس على الأقل.',
    writingModel:
      'Five years ago, I faced a pivotal decision: accept a comfortable administrative role in my hometown or relocate to pursue a demanding analytics traineeship. At the time, nobody around me could foresee how rapidly automation would transform routine office work. Looking back with hindsight, that single choice permanently altered my professional trajectory.\n\nIf I had prioritized short-term comfort back then, I would still be performing repetitive tasks in a shrinking department today. Equally, if my mentor had not pushed me to apply before the deadline, I would not be leading cross-functional projects now. Of course, the transition involved a real trade-off. Moving away meant missing family milestones and enduring two exhausting years of late-night studying, and early financial stress occasionally threatened to compound my self-doubt.\n\nNevertheless, the long-term repercussions have been overwhelmingly positive. Even the rejections I suffered during my first six months carried a silver lining: they forced me to refine my technical portfolio. Ultimately, that uncertain move became a genuine turning point. Had I let fear dictate my past, I might feel safer, yet I would lack the confidence and adaptability I rely on every day.',
  },

  // =========================================================================
  // DAY 92 — Mixed Conditionals: Present States & Past Outcomes
  // =========================================================================
  {
    day: 92,
    phase: 4,
    cefr: 'B2',
    title: 'Mixed Conditionals: Present States & Past Outcomes',
    titleAr: 'الجمل الشرطية المختلطة: حقائق حاضرة ونتائج ماضية',
    theme: 'Character Traits, Habits & Past Decisions',
    grammarTitle: 'Mixed Conditional Type 2 (Present/Permanent State → Past Result)',
    grammarTitleAr: 'الشرط المختلط الثاني (صفة أو حالة دائمة ← نتيجة في الماضي)',
    grammarFormula: 'If + Subject + past simple (were / had / V2), Subject + would / could / might + have + V3',
    grammarEn:
      'Use this structure when an ongoing or permanent present condition (personality trait, ability, nationality, or current situation) explains why something happened—or failed to happen—in the past. The condition uses Past Simple (Second Conditional), while the result uses would/could/might have + V3 (Third Conditional).',
    grammarAr:
      'نستخدم هذا التركيب عندما تكون صفة دائمة أو حالة قائمة في الحاضر (مثل سمة شخصية أو مهارة أو ظرف مستمر) هي السبب في وقوع أو عدم وقوع حدث في الماضي. نضع الماضي البسيط في فعل الشرط، وwould have + التصريف الثالث في جواب الشرط.',
    mistakeWrong: 'If Omar had been more patient by nature, he would not have walked out of yesterday’s negotiation.',
    mistakeRight: 'If Omar were more patient by nature, he would not have walked out of yesterday’s negotiation.',
    mistakeTipAr:
      'عندما تتحدث عن صفة دائمة في الشخص ما زالت موجودة حتى الآن (مثل الصبر أو إتقان لغة)، لا تستخدم الماضي التام had been بل استخدم الماضي البسيط were مع جواب شرط ماضٍ (would have + V3).',
    grammarDrills: {
      mcqPrompt: 'If I _____ fluent in German, I would have applied for the Munich engineering post last autumn.',
      mcqOptions: [
        'were',
        'had been',
        'am',
        'would be',
      ],
      mcqCorrect: 0,
      mcqExplainAr:
        'عدم إتقان الألمانية حالة مستمرة في الحاضر، وأثرت على عدم التقديم في الخريف الماضي، لذا نستخدم الماضي البسيط (were) مع would have applied.',
      fillBefore: 'If the committee trusted external auditors, they ',
      fillAfter: ' rejected the independent report last week.',
      fillAnswer: 'would not have',
      fillHint: 'negative past outcome (would + not + have)',
      builderSentence: 'If Layla were less risk averse she would have joined that startup last year.',
      builderAr: 'لو كانت ليلى أقل نفوراً من المخاطرة لكانت قد انضمت إلى تلك الشركة الناشئة العام الماضي.',
    },
    vocab: [
      ['risk-averse', '/ˌrɪsk.əˈvɜːs/', 'adjective', 'متحفظ / يتجنب المخاطرة', 'Being overly risk-averse prevented the board from backing innovative prototypes.', 'منع التحفظ المفرط تجاه المخاطرة مجلس الإدارة من دعم النماذج الأولية المبتكرة.'],
      ['temperament', '/ˈtem.prə.mənt/', 'noun', 'طبع / مزاج فطري', 'Her calm temperament helped de-escalate a tense client meeting.', 'ساعد طبعها الهادئ في تهدئة اجتماع متوتر مع العميل.'],
      ['pragmatic', '/præɡˈmæt.ɪk/', 'adjective', 'عملي / واقعي', 'We need a pragmatic solution that fits this quarter’s budget.', 'نحتاج إلى حل عملي يناسب ميزانية هذا الربع.'],
      ['meticulous', '/məˈtɪk.jʊ.ləs/', 'adjective', 'دقيق جداً / شديد العناية بالتفاصيل', 'His meticulous proofreading caught three legal ambiguities before signing.', 'التقط تدقيقه اللغوي الدقيق ثلاث نقاط غامضة قانونياً قبل التوقيع.'],
      ['stubbornness', '/ˈstʌb.ən.nəs/', 'noun', 'عناد / تصلب في الرأي', 'Sheer stubbornness kept him from asking for directions until dusk.', 'منعه العناد المحض من السؤال عن الاتجاهات حتى الغسق.'],
      ['inherently', '/ɪnˈher.ənt.li/', 'adverb', 'بطبيعته / جوهرياً', 'Startup funding is inherently uncertain, regardless of how polished the pitch is.', 'تمويل الشركات الناشئة غير مؤكد بطبيعته بغض النظر عن مدى إتقان العرض.'],
      ['complacent', '/kəmˈpleɪ.sənt/', 'adjective', 'متراخٍ / راضٍ عن نفسه بشكل خطير', 'Market leaders often fail when they grow complacent about emerging rivals.', 'غالباً ما يفشل رواد السوق عندما يتراخون تجاه المنافسين الصاعدين.'],
      ['conscientious', '/ˌkɒn.ʃiˈen.ʃəs/', 'adjective', 'حيّ الضمير / متقن لعمله', 'A conscientious analyst always verifies primary sources before publishing.', 'يتحقق المحلل المتقن لعمله دائماً من المصادر الأولية قبل النشر.'],
      ['impulsive', '/ɪmˈpʌl.sɪv/', 'adjective', 'مندفع / متهور', 'An impulsive reply to a harsh email can damage years of goodwill.', 'قد يضر رد مندفع على بريد قاسٍ بسنوات من حسن النية.'],
      ['track record', '/ˈtræk ˌrek.ɔːd/', 'noun phrase', 'سجل إنجازات / سابقة أعمال', 'Investors backed her immediately thanks to her proven track record in logistics.', 'دعمها المستثمرون فوراً بفضل سجل إنجازاتها المثبت في اللوجستيات.'],
    ],
    dialogue: [
      ['Hossam', "I still can't believe Tariq turned down the keynote invitation in London."],
      ['Mona', "If he weren't so terrified of unscripted Q&A sessions, he would have jumped at the chance last month."],
      ['Hossam', "That surprises me—he has such an impressive track record and a pragmatic mindset."],
      ['Mona', "True, he's deeply conscientious, yet his perfectionist temperament makes him dread any live mistake. If he were less meticulous, he would have accepted without overthinking it."],
      ['Hossam', "Well, if the organizers knew how strong his research is, they would have offered him a moderated panel instead."],
    ],
    listeningContextAr:
      'يناقش حسام ومنى سبب رفض زميلهما طارق لدعوة إلقاء كلمة رئيسية في لندن، ويربطان ذلك بسماته الشخصية المستمرة.',
    listeningQ: {
      question: 'Why did Tariq decline the keynote invitation according to Mona?',
      options: [
        'He lacked a strong enough professional track record.',
        'He had a scheduling conflict with a moderated panel.',
        'His fear of unscripted questions and perfectionist nature held him back.',
        'He had an impulsive argument with the London organizers.',
      ],
      correct: 2,
      explanation: 'Mona explains that his ongoing fear of unscripted Q&A and perfectionist, meticulous temperament prevented him from accepting.',
    },
    readingParagraphs: [
      'When teams conduct post-mortems after a failed launch, they frequently blame external timing while overlooking stable organizational traits. Yet an enduring company culture shapes almost every historical decision. If a leadership team were less risk-averse, they might have approved an experimental feature before a competitor captured the niche. Similarly, if an executive board were genuinely pragmatic rather than driven by stubbornness, they would have retired an unprofitable product line two years earlier.',
      'Individual character exerts the same quiet influence. A conscientious project lead with a calm temperament rarely triggers avoidable crises, whereas an impulsive manager might have signed an unfavorable vendor contract without reading the fine print. Even a strong track record can backfire if a firm becomes complacent and assumes past excellence guarantees future relevance. Understanding how permanent dispositions produce past outcomes empowers professionals to design safeguards—such as peer reviews and checklists—rather than merely hoping their habits will magically change.',
    ],
    readingQ: {
      question: 'What practical solution does the passage recommend for managing unhelpful enduring traits?',
      options: [
        'Replacing all senior executives after every failed product launch.',
        'Building structural safeguards like peer reviews and checklists.',
        'Ignoring organizational culture and focusing solely on market timing.',
        'Relying on an existing track record to predict future success.',
      ],
      correct: 1,
      explanation: 'The final sentence advises designing safeguards such as peer reviews and checklists instead of assuming habits will change automatically.',
    },
    speakingScenarioAr:
      'تتحدث في جلسة تقييم مهني مع مدربك حول سمة شخصية لديك (مثل الحذر أو المثالية أو الاندفاع) وتشرح كيف أثرت على قرار معين اتخذته في الماضي.',
    speakingPromptEn:
      'Explain how one of your ongoing personality traits influenced a specific past event, using at least two Type 2 mixed conditionals (If + past simple, would have + V3).',
    speakingPromptAr:
      'اشرح كيف أثرت إحدى سماتك الشخصية المستمرة على حدث محدد في الماضي مستخدماً جملتين على الأقل من الشرط المختلط الثاني.',
    writingType: 'case analysis',
    writingPromptEn:
      'Write a brief case analysis (170–220 words) examining why a fictional company missed a major market opportunity because of its enduring culture. Include Type 2 mixed conditionals and at least four target vocabulary items.',
    writingPromptAr:
      'اكتب تحليلاً قصيراً لدراسة حالة (170-220 كلمة) يوضح سبب إضاعة شركة افتراضية لفرصة سوقية كبرى بسبب ثقافتها المستمرة، مستخدماً الشرط المختلط الثاني وأربع كلمات من الدرس على الأقل.',
    writingModel:
      'When Horizon Retail lost forty percent of its youth market last year, analysts initially blamed supply-chain disruptions. A closer audit, however, revealed that the failure stemmed from permanent cultural habits rather than temporary luck. Horizon had built a remarkable track record during the 2000s, yet that legacy gradually made its executives complacent.\n\nIf the board were less risk-averse, they would have funded a mobile-first checkout platform three years ago when consumer habits shifted. Instead, sheer stubbornness led senior directors to defend legacy in-store promotions long after foot traffic declined. Furthermore, if the chief marketing officer were more pragmatic, she would have listened to junior analysts who flagged declining engagement in quarterly surveys.\n\nTo be fair, Horizon’s operations staff remained deeply conscientious and meticulous; if they had not maintained strict quality standards, the brand would have collapsed entirely. Yet technical excellence alone cannot rescue an organization whose leadership temperament resists adaptation. Moving forward, Horizon must pair its operational discipline with external advisory reviews so that inherited traits do not quietly sabotage its next strategic milestone.',
  },

  // =========================================================================
  // DAY 93 — Negative Inversion for Rhetorical Impact
  // =========================================================================
  {
    day: 93,
    phase: 4,
    cefr: 'B2',
    title: 'Negative Inversion for Rhetorical Impact (Not only... / Rarely...)',
    titleAr: 'القلب النحوي مع أدوات النفي والتقليل للتأثير البلاغي',
    theme: 'Persuasive Rhetoric & Formal Speechmaking',
    grammarTitle: 'Negative & Restrictive Adverbial Inversion',
    grammarTitleAr: 'القلب النحوي بعد ظروف النفي والتقييد',
    grammarFormula: 'Negative / Restrictive Adverbial + Auxiliary (do/did/have/had/modal/be) + Subject + Main Verb',
    grammarEn:
      'When a negative or restrictive expression (Not only, Never, Rarely, Seldom, Little, Under no circumstances, Only after, Not until) is placed at the start of a sentence for dramatic or formal emphasis, invert the subject and auxiliary verb—just like a question. With "Only after" or "Not until", the inversion happens in the main clause, not the subordinate clause.',
    grammarAr:
      'عندما نضع عبارة نفي أو تقييد في بداية الجملة للتوكيد البلاغي أو الرسمي (مثل Not only أو Rarely أو Never)، نقوم بقلب الفاعل والفعل المساعد كما في صيغة السؤال. أما مع Only after و Not until فيحدث القلب في جملة الجواب الرئيسية وليس في الجملة التابعة.',
    mistakeWrong: 'Not only the proposal saves money, but it also cuts emissions.',
    mistakeRight: 'Not only does the proposal save money, but it also cuts emissions.',
    mistakeTipAr:
      'في العربية نضع «ليس فقط» في البداية دون تغيير تركيب الفعل، لذلك ينسى كثيرون إضافة الفعل المساعد (does/did/have) قبل الفاعل في الإنجليزية بعد Not only أو Rarely.',
    grammarDrills: {
      mcqPrompt: 'Rarely _____ such unanimous support from both environmental scientists and industrial lobbyists.',
      mcqOptions: [
        'a policy has received',
        'has a policy received',
        'did a policy received',
        'received a policy',
      ],
      mcqCorrect: 1,
      mcqExplainAr:
        'بعد الظرف Rarely في بداية الجملة يجب قلب الفعل المساعد والفاعل: has + a policy + received.',
      fillBefore: 'Under no circumstances ',
      fillAfter: ' disclose confidential patient records to third-party advertisers.',
      fillAnswer: 'should staff',
      fillHint: 'inverted modal + subject (should + staff)',
      builderSentence: 'Not only did the campaign exceed expectations but it also inspired lasting civic engagement.',
      builderAr: 'لم تتجاوز الحملة التوقعات فحسب، بل ألهمت أيضاً مشاركة مدنية مستدامة.',
    },
    vocab: [
      ['unprecedented', '/ʌnˈpres.ɪ.den.tɪd/', 'adjective', 'غير مسبوق', 'Never before have coastal cities faced such unprecedented heatwaves.', 'لم تواجه المدن الساحلية من قبل موجات حر غير مسبوقة بهذا الشكل.'],
      ['compelling', '/kəmˈpel.ɪŋ/', 'adjective', 'مقنع جداً / آسر', 'She presented a compelling argument backed by ten years of census data.', 'قدّمت حجة مقنعة للغاية مدعومة بعشر سنوات من بيانات التعداد.'],
      ['galvanize', '/ˈɡæl.və.naɪz/', 'verb', 'يحفّز / يستنهض الهمم', 'The documentary galvanized thousands of volunteers to protect local wetlands.', 'استنهض الفيلم الوثائقي آلاف المتطوعين لحماية الأراضي الرطبة المحلية.'],
      ['eloquent', '/ˈel.ə.kwənt/', 'adjective', 'فصيح / بليغ', 'His eloquent closing statement hushed the entire auditorium.', 'أسكت بيانه الختامي البليغ القاعة بأكملها.'],
      ['undermine', '/ˌʌn.dəˈmaɪn/', 'verb', 'يقوّض / يضعف من الداخل', 'Inconsistent enforcement quickly undermines public confidence in regulations.', 'يقوّض التطبيق غير المتسق ثقة الجمهور في اللوائح بسرعة.'],
      ['resounding', '/rɪˈzaʊn.dɪŋ/', 'adjective', 'مدوٍّ / ساحق', 'The initiative was a resounding success, doubling rural clinic attendance.', 'كانت المبادرة نجاحاً مدوياً إذ ضاعفت الإقبال على العيادات الريفية.'],
      ['catastrophic', '/ˌkæt.əˈstrɒf.ɪk/', 'adjective', 'كارثي', 'Seldom has a single software update caused such catastrophic flight delays.', 'نادراً ما تسبب تحديث برمجي واحد في تأخيرات رحلات كارثية كهذه.'],
      ['steadfast', '/ˈsted.fɑːst/', 'adjective', 'ثابت / راسخ', 'Only through steadfast collaboration did the researchers finish the vaccine trial.', 'لم يُنهِ الباحثون تجربة اللقاح إلا من خلال تعاون راسخ.'],
      ['complacency', '/kəmˈpleɪ.sən.si/', 'noun', 'تراخٍ / ركون إلى السكون', 'Little did the regulators realize how costly their complacency would become.', 'قلّما أدرك المنظمون مدى فداحة كلفة تراخيهم.'],
      ['watershed', '/ˈwɔː.tə.ʃed/', 'noun / adjective', 'لحظة فاصلة / نقطة تحول تاريخية', 'The treaty marked a watershed moment for international maritime law.', 'شكّلت المعاهدة لحظة فاصلة في القانون البحري الدولي.'],
    ],
    dialogue: [
      ['Nour', 'Did you catch Dr. Al-Mansoor’s keynote at the urban sustainability summit?'],
      ['Samir', 'I did! Rarely have I heard an economist deliver such an eloquent and compelling defense of public transit.'],
      ['Nour', 'That opening line stopped everyone cold: "Not only does gridlock waste billions in fuel, but it also undermines neighborhood health."'],
      ['Samir', 'And did you notice how he closed? "Under no circumstances can we treat clean air as a luxury." It completely galvanized the audience.'],
      ['Nour', 'Little did the critics expect a resounding standing ovation from the municipal council itself!'],
    ],
    listeningContextAr:
      'يناقش نور وسمير الخطاب المؤثر الذي ألقاه الدكتور المنصور في قمة الاستدامة الحضرية، ويركزان على أساليبه البلاغية القوية.',
    listeningQ: {
      question: 'What surprised critics at the end of Dr. Al-Mansoor’s speech?',
      options: [
        'He canceled the Q&A session unexpectedly.',
        'The municipal council gave him an enthusiastic standing ovation.',
        'He admitted that public transit wastes fuel.',
        'He refused to speak about clean air policies.',
      ],
      correct: 1,
      explanation: 'Nour says, "Little did the critics expect a resounding standing ovation from the municipal council itself!"',
    },
    readingParagraphs: [
      'Great speeches rarely rely on volume; instead, they derive their power from deliberate syntax. By fronting negative or restrictive adverbials, a speaker signals urgency before the main verb even arrives. Consider the contrast between saying "We have seldom witnessed such an unprecedented shift" and "Seldom have we witnessed such an unprecedented shift." The inverted version immediately commands attention, framing the moment as a true watershed rather than routine news. Not only does inversion elevate the formal register, but it also forces listeners to pause and weigh each clause.',
      'However, rhetorical impact depends on restraint. Experienced writers know that overusing inversion quickly undermines credibility, making prose sound theatrical rather than eloquent. Used sparingly at a climactic paragraph, a single inverted sentence can galvanize a skeptical audience and challenge quiet complacency. Only after presenting compelling evidence should an author unleash a line such as "Under no circumstances can society afford another catastrophic delay."',
    ],
    readingQ: {
      question: 'What warning does the author give about using negative inversion?',
      options: [
        'It should only be used in spoken speeches, never in written essays.',
        'Using it too frequently reduces credibility and sounds overly dramatic.',
        'It weakens the formal register of academic arguments.',
        'It should always appear in the opening sentence before any evidence.',
      ],
      correct: 1,
      explanation: 'The second paragraph cautions that overusing inversion undermines credibility and makes prose sound theatrical.',
    },
    speakingScenarioAr:
      'تلقي كلمة ختامية قصيرة (دقيقة واحدة) أمام مجلس جامعي أو بلدي لإقناعهم بتمويل مشروع مجتمعي مهم.',
    speakingPromptEn:
      'Deliver a persuasive 60-second closing appeal for a community library or green-space project. Include at least two inverted sentences starting with "Not only...", "Rarely...", or "Under no circumstances...".',
    speakingPromptAr:
      'ألقِ مناشدة ختامية مقنعة مدتها 60 ثانية لدعم مشروع مكتبة مجتمعية أو حديقة عامة، مع تضمين جملتين على الأقل بصيغة القلب النحوي.',
    writingType: 'persuasive speech',
    writingPromptEn:
      'Write a persuasive formal speech excerpt (175–220 words) advocating for investment in renewable municipal infrastructure. Use at least three negative inversions and four target vocabulary words.',
    writingPromptAr:
      'اكتب مقتطفاً من خطاب رسمي مقنع (175-220 كلمة) يدعو للاستثمار في البنية التحتية المتجددة للمدن، باستخدام ثلاث جمل قلب نحوي وأربع مفردات من الدرس على الأقل.',
    writingModel:
      'Ladies and gentlemen, we gather tonight at a genuine watershed moment for our city. Rarely have municipal leaders faced such an unprecedented convergence of rising energy costs and extreme summer temperatures. For years, quiet complacency convinced many planners that minor patchwork repairs would suffice. Little did we realize how rapidly outdated power grids would strain our hospitals, schools, and small businesses.\n\nNot only does modernizing our municipal energy network protect vulnerable families from catastrophic blackouts, but it also creates thousands of skilled engineering jobs. Some critics claim that transitioning to solar microgrids is too costly; yet seldom has a public investment presented a more compelling financial return over a ten-year horizon. Ignoring the data any longer will only undermine our city’s economic competitiveness.\n\nOnly through steadfast cooperation between civic officials, local universities, and neighborhood associations can we turn this blueprint into a resounding success. Let us be clear: under no circumstances should we pass today’s avoidable burdens onto the next generation. If we act with courage this quarter, our community will galvanize an entire region toward cleaner, smarter urban living.',
  },

  // =========================================================================
  // DAY 94 — Wish / If Only + Past Perfect & Would for Nuanced Regret
  // =========================================================================
  {
    day: 94,
    phase: 4,
    cefr: 'B2',
    title: 'Wish / If Only + Past Perfect & Would for Nuanced Regret',
    titleAr: 'التعبير الدقيق عن الندم والتمني باستخدام Wish و If Only',
    theme: 'Personal Reflections & Frustrations',
    grammarTitle: 'Wish / If Only: Past Regret vs. Present Dissatisfaction vs. Annoying Habits',
    grammarTitleAr: 'تراكيب التمني والندم للماضي والحاضر والعادات المزعجة',
    grammarFormula: 'Wish / If only + Past Simple (present state) | + had + V3 (past regret) | + would + base verb (external annoyance/change)',
    grammarEn:
      'Distinguish three nuances with "wish" and "if only": (1) Past Simple expresses a wish for a different present reality (I wish I lived closer); (2) Past Perfect expresses regret about the past (If only I had negotiated harder); (3) would + base verb expresses irritation at someone else’s recurring behavior or desire for an external situation to change—never use "I wish I would..." for yourself.',
    grammarAr:
      'نميّز ثلاثة معانٍ دقيقة مع wish و if only: الماضي البسيط لتمني تغيير واقع حاضر، والماضي التام للندم على أمر مضى، وwould + المصدر للتعبير عن الانزعاج من سلوك متكرر لشخص آخر أو الرغبة في تغيّر ظرف خارجي (ولا نستخدم I wish I would مع المتكلم نفسه).',
    mistakeWrong: 'I wish I would have more free time, and I wish I didn’t ignore his advice yesterday.',
    mistakeRight: 'I wish I had more free time, and I wish I hadn’t ignored his advice yesterday.',
    mistakeTipAr:
      'لا تستخدم would بعد I wish عندما يكون الفاعل هو نفسه (I wish I...)، وتذكّر أن الندم على فعل في الماضي يتطلب الماضي التام (hadn’t ignored) لا الماضي البسيط.',
    grammarDrills: {
      mcqPrompt: 'If only the neighbors _____ drilling at six in the morning every single weekend!',
      mcqOptions: [
        'stopped',
        'would stop',
        'had stopped',
        'will stop',
      ],
      mcqCorrect: 1,
      mcqExplainAr:
        'هنا تعبير عن انزعاج من سلوك متكرر لطرف آخر في الحاضر ورغبة في توقفه، لذا الصيغة الأدق هي would stop.',
      fillBefore: 'Rami deeply regrets rushing the contract; he wishes he ',
      fillAfter: ' a lawyer before signing.',
      fillAnswer: 'had consulted',
      fillHint: 'past perfect for past regret (consult)',
      builderSentence: 'If only we had backed up the entire database before installing that faulty update.',
      builderAr: 'ليتنا كنا قد أجرينا نسخاً احتياطياً لقاعدة البيانات كاملة قبل تثبيت ذلك التحديث المعيب.',
    },
    vocab: [
      ['remorse', '/rɪˈmɔːs/', 'noun', 'ندم عميق / تأنيب ضمير', 'He expressed genuine remorse for speaking harshly during the review.', 'أعرب عن ندم عميق لتحدثه بقسوة أثناء المراجعة.'],
      ['exasperated', '/ɪɡˈzɑːs.pə.reɪ.tɪd/', 'adjective', 'مُغتاظ / نافد الصبر', 'Commuters grew exasperated as the rail strike entered its fourth day.', 'شعر الركاب بشدة الغيظ مع دخول إضراب القطارات يومه الرابع.'],
      ['oversight', '/ˈəʊ.və.saɪt/', 'noun', 'سهو / إغفال غير مقصود', 'Omitting the appendix was an embarrassing oversight rather than deliberate neglect.', 'كان إغفال الملحق سهواً محرجاً وليس إهمالاً متعمداً.'],
      ['lingering', '/ˈlɪŋ.ɡər.ɪŋ/', 'adjective', 'عالق / باقٍ لفترة طويلة', 'A lingering sense of regret pushed her to apologize years later.', 'دفعها شعور عالق بالندم إلى الاعتذار بعد سنوات.'],
      ['rectify', '/ˈrek.tɪ.faɪ/', 'verb', 'يُصلح / يصحح خطأً', 'We can still rectify the billing error before statements are issued.', 'لا يزال بإمكاننا تصحيح خطأ الفوترة قبل إصدار الكشوفات.'],
      ['inconsiderate', '/ˌɪn.kənˈsɪd.ər.ət/', 'adjective', 'غير مراعٍ لمشاعر الآخرين', 'Leaving shared equipment broken without a note is deeply inconsiderate.', 'ترك المعدات المشتركة معطلة دون ملاحظة تصرف غير مراعٍ إطلاقاً.'],
      ['unspoken', '/ʌnˈspəʊ.kən/', 'adjective', 'غير مُعلن / ضمني', 'I wish we had addressed the unspoken tension before it split the team.', 'ليتنا عالجنا التوتر غير المُعلن قبل أن يقسّم الفريق.'],
      ['reconcile', '/ˈrek.ən.saɪl/', 'verb', 'يتصالح / يوفّق بين أمرين', 'It took patience to reconcile her ambition with her need for rest.', 'تطلب التوفيق بين طموحها وحاجتها للراحة كثيراً من الصبر.'],
      ['bittersweet', '/ˌbɪt.əˈswiːt/', 'adjective', 'حلو ومر في آنٍ واحد', 'Leaving our first studio felt bittersweet despite the exciting expansion.', 'كان مغادرة استوديونا الأول شعوراً حلواً ومراً رغم التوسع المثير.'],
      ['amends', '/əˈmendz/', 'noun (plural)', 'تعويض / جبر ضرر (make amends)', 'She worked tirelessly to make amends for her earlier oversight.', 'عملت بلا كلل لتعويض خطئها السابق.'],
    ],
    dialogue: [
      ['Salma', 'You look completely exasperated. Did the vendor miss another shipment window?'],
      ['Youssef', 'Again! Honestly, I wish they would just communicate honestly instead of promising overnight delivery every Monday.'],
      ['Salma', 'That is really inconsiderate, especially right before your launch.'],
      ['Youssef', 'If only I had kept our backup supplier on retainer last spring. Dropping them was such a naive oversight.'],
      ['Salma', 'Try not to drown in remorse. You can still rectify the schedule if we split the order today and make amends with the early buyers.'],
    ],
    listeningContextAr:
      'يعبّر يوسف لسلمى عن إحباطه الشديد من تأخر أحد الموردين وندمه على الاستغناء عن المورد الاحتياطي الربيع الماضي.',
    listeningQ: {
      question: 'What past decision does Youssef specifically regret?',
      options: [
        'Promising overnight delivery to Salma.',
        'Failing to keep a backup supplier on retainer.',
        'Splitting the customer order too early.',
        'Canceling the product launch in spring.',
      ],
      correct: 1,
      explanation: 'Youssef says, "If only I had kept our backup supplier on retainer last spring."',
    },
    readingParagraphs: [
      'Human regret rarely arrives in a single shade. Psychologists distinguish between sharp remorse over an irreversible action and the quieter frustration of watching an annoying habit continue unchecked. In English, nuanced grammar mirrors this emotional spectrum. When someone sighs, "If only I had double-checked the permit," they confront a past oversight that cannot be undone. Yet when a weary colleague murmurs, "I wish upper management would stop rewriting deadlines every Friday," the sentence voices exasperated helplessness toward an inconsiderate pattern.',
      'Left unexamined, lingering regret can trap people in bitter self-reproach. However, behavioral studies suggest that acknowledging unspoken disappointment honestly is often the first step toward growth. Rather than brooding indefinitely, resilient individuals ask whether they can rectify the damage, make amends to anyone affected, and reconcile who they were with who they aim to become. Even a bittersweet memory can clarify future boundaries and guide wiser choices ahead.',
    ],
    readingQ: {
      question: 'How does the passage connect English grammar to human psychology?',
      options: [
        'It argues that English has fewer words for regret than other languages.',
        'It shows that different wish structures reflect distinct types of regret and frustration.',
        'It claims that grammar errors cause workplace deadlines to slip.',
        'It suggests people should avoid expressing disappointment verbally.',
      ],
      correct: 1,
      explanation: 'The first paragraph illustrates how past perfect reflects irreversible past regret while "would" reflects exasperation with recurring external habits.',
    },
    speakingScenarioAr:
      'تتحدث مع زميل عمل موثوق حول موقف محبط مررت به مؤخراً في مشروع مشترك، وتعبّر عن ندمك على خطأ سابق وانزعاجك من عادة متكررة لدى طرف آخر.',
    speakingPromptEn:
      'Talk for one minute about a frustrating team experience. Use "I wish / If only + past perfect" for one past mistake you made and "I wish + would" for one recurring external annoyance.',
    speakingPromptAr:
      'تحدث لمدة دقيقة عن تجربة عمل جماعي محبطة، مستخدماً صيغة الندم في الماضي التام لخطأ ارتكبته وصيغة would للانزعاج من عادة متكررة لدى غيرك.',
    writingType: 'personal reflection email',
    writingPromptEn:
      'Write a thoughtful email (170–220 words) to a former project partner apologizing for a past oversight, explaining how you wish things had unfolded, and proposing how to make amends. Use varied wish/if only structures and at least four target words.',
    writingPromptAr:
      'اكتب بريداً إلكترونياً صادقاً (170-220 كلمة) لشريك مشروع سابق تعتذر فيه عن سهو قديم، وتوضح ما كنت تتمنى حدوثه وتقترح طريقة لجبر الضرر، مستخدماً تراكيب wish/if only وأربع مفردات من الدرس.',
    writingModel:
      'Dear Rami,\n\nI hope this message finds you well. Over the past few weeks, a lingering sense of remorse has prompted me to write to you about the abrupt way our autumn design collaboration ended. If only I had slowed down and reviewed the client brief more thoroughly, I would have spotted the timeline oversight before our final presentation.\n\nLooking back, I wish I had addressed the unspoken pressure I was feeling instead of letting exhaustion make me defensive. I also realize how exasperated you must have felt when my delayed revisions forced you to work through the weekend; that was genuinely inconsiderate of me, and I deeply regret putting you in that position. Sometimes I wish our industry would stop glorifying impossible turnaround times, yet I know I was still responsible for honoring my commitment to you.\n\nAlthough leaving that project unfinished feels bittersweet, I would truly value the chance to rectify things and make amends. I have already compiled clean handover documentation for the client and would gladly credit your framework in our upcoming case study. If you are open to coffee next week, I would appreciate the opportunity to reconcile properly.\n\nWarm regards,\nTarek',
  },

  // =========================================================================
  // DAY 95 — Subjunctive & Formal Recommendations
  // =========================================================================
  {
    day: 95,
    phase: 4,
    cefr: 'B2',
    title: 'Subjunctive & Formal Recommendations (Suggest that he be...)',
    titleAr: 'صيغة الشرطية الرسمية (Subjunctive) والتوصيات المؤسسية',
    theme: 'Corporate Governance, Policy & Legal Standards',
    grammarTitle: 'The Mandative Subjunctive in Formal English',
    grammarTitleAr: 'صيغة الـ Subjunctive في التوصيات والقرارات الرسمية',
    grammarFormula: 'Verb/Adjective of recommendation (recommend / insist / vital / essential) + that + Subject + base verb / (not) be',
    grammarEn:
      'In formal reports, minutes, legal memos, and proposals, verbs like "recommend", "insist", "demand", "propose", "urge", and adjectives like "essential", "imperative", "vital", or "advisable" can be followed by "that + subject + bare infinitive" (no -s on third-person singular, "be" instead of am/is/are, and "not + base verb" for negatives). British English also commonly uses "should + base verb".',
    grammarAr:
      'في التقارير والمحاضر الرسمية، تتبع أفعال مثل recommend و insist و propose وصفات مثل essential و imperative بـ that + الفاعل + الفعل في المصدر المجرد تماماً (بدون s مع المفرد الغائب، وباستخدام be بدلاً من is/are، وnot قبل المصدر في النفي). ويمكن في الإنجليزية البريطانية إضافة should قبل المصدر.',
    mistakeWrong: 'The audit committee recommended that the director resigns and that the policy is revised.',
    mistakeRight: 'The audit committee recommended that the director resign and that the policy be revised.',
    mistakeTipAr:
      'يميل المتعلمون العرب إلى تصريف الفعل بعد that ليوافق الفاعل (resigns / is)، لكن في صيغة Subjunctive الرسمية يبقى الفعل دائماً في صورته المجردة (resign / be) مهما كان الفاعل أو زمن الجملة الرئيسية.',
    grammarDrills: {
      mcqPrompt: 'It is imperative that every regional branch _____ compliant with the updated privacy framework by June.',
      mcqOptions: [
        'remains',
        'remained',
        'remain',
        'is remaining',
      ],
      mcqCorrect: 2,
      mcqExplainAr:
        'بعد الصفة الرسمية It is imperative that نستخدم صيغة الـ Subjunctive أي الفعل في المصدر المجرد بدون s: remain.',
      fillBefore: 'The safety inspector insisted that the faulty valve ',
      fillAfter: ' replaced immediately before operations resumed.',
      fillAnswer: 'be',
      fillHint: 'passive subjunctive base form of "to be"',
      builderSentence: 'The advisory panel strongly urged that the board not delay the independent investigation.',
      builderAr: 'حثّت اللجنة الاستشارية بقوة على ألا يؤخّر مجلس الإدارة التحقيق المستقل.',
    },
    vocab: [
      ['imperative', '/ɪmˈper.ə.tɪv/', 'adjective', 'حتمي / ضروري للغاية', 'It is imperative that emergency exits remain unobstructed at all times.', 'من الحتمي أن تبقى مخارج الطوارئ خالية من العوائق في جميع الأوقات.'],
      ['mandate', '/ˈmæn.deɪt/', 'verb / noun', 'يفرض رسمياً / تفويض رسمي', 'The new statute mandates that public agencies publish annual energy audits.', 'يفرض القانون الجديد على الهيئات العامة نشر تدقيقات طاقة سنوية.'],
      ['compliance', '/kəmˈplaɪ.əns/', 'noun', 'امتثال / التزام باللوائح', 'Strict regulatory compliance protects both patients and pharmaceutical firms.', 'يحمي الامتثال التنظيمي الصارم المرضى وشركات الأدوية على حد سواء.'],
      ['safeguard', '/ˈseɪf.ɡɑːd/', 'noun / verb', 'ضمانة وقائية / يحمي', 'Legal experts proposed additional safeguards to prevent conflicts of interest.', 'اقترح خبراء قانونيون ضمانات إضافية لمنع تضارب المصالح.'],
      ['stipulate', '/ˈstɪp.jʊ.leɪt/', 'verb', 'ينص على / يشترط رسمياً', 'The contract stipulates that disputes be resolved through neutral arbitration.', 'ينص العقد على أن تُحل النزاعات عبر تحكيم محايد.'],
      ['governance', '/ˈɡʌv.ən.əns/', 'noun', 'حوكمة / إدارة ورقابة مؤسسية', 'Sound corporate governance reduces the risk of misallocated funds.', 'تقلل الحوكمة المؤسسية السليمة من مخاطر سوء تخصيص الأموال.'],
      ['ratify', '/ˈræt.ɪ.faɪ/', 'verb', 'يصادق رسمياً على', 'Member states urged that the parliament ratify the climate accord promptly.', 'حثّت الدول الأعضاء على أن يصادق البرلمان على اتفاق المناخ سريعاً.'],
      ['stringent', '/ˈstrɪn.dʒənt/', 'adjective', 'صارم / مشدد', 'Airlines must meet stringent maintenance benchmarks before every flight.', 'يجب على شركات الطيران استيفاء معايير صيانة صارمة قبل كل رحلة.'],
      ['binding', '/ˈbaɪn.dɪŋ/', 'adjective', 'مُلزم قانونياً', 'The union demanded that the revised wage schedule be legally binding.', 'طالبت النقابة بأن يكون جدول الأجور المعدل ملزماً قانونياً.'],
      ['accountable', '/əˈkaʊn.tə.bəl/', 'adjective', 'خاضع للمساءلة / مسؤول قانونياً', 'Transparent reporting ensures executives remain accountable to shareholders.', 'يضمن الإبلاغ الشفاف بقاء التنفيذيين خاضعين للمساءلة أمام المساهمين.'],
    ],
    dialogue: [
      ['Judge Farouk', 'Before we adjourn, let us confirm the exact wording of the compliance resolution.'],
      ['Amina', 'Certainly. The draft stipulates that every data processor submit quarterly security logs and that encryption keys be rotated monthly.'],
      ['Judge Farouk', 'Good. The privacy coalition also insisted that the firm not share anonymized metadata without explicit consent.'],
      ['Amina', 'I included that safeguard, along with a clause requiring that external oversight remain independent of the executive board.'],
      ['Judge Farouk', 'Excellent. It is imperative that this framework be binding once the council votes to ratify it next Tuesday.'],
    ],
    listeningContextAr:
      'يراجع القاضي فاروق والمستشارة القانونية أمينة الصياغة الرسمية لقرار امتثال وحماية بيانات قبل طرحه للتصديق أمام المجلس.',
    listeningQ: {
      question: 'Which requirement did the privacy coalition specifically insist upon?',
      options: [
        'Rotating encryption keys only once a year.',
        'Allowing the executive board to direct external oversight.',
        'Prohibiting the sharing of anonymized metadata without explicit consent.',
        'Delaying ratification until next month.',
      ],
      correct: 2,
      explanation: 'Judge Farouk states that the privacy coalition insisted that the firm not share anonymized metadata without explicit consent.',
    },
    readingParagraphs: [
      'In corporate governance and international law, precision in wording often determines whether a policy succeeds or fails. When committees draft resolutions, they frequently adopt the mandative subjunctive to distinguish firm directives from casual observations. For example, a charter may stipulate that an external auditor be appointed every three years and that senior officers not hold undisclosed stakes in competing suppliers. Such stringent clauses establish transparent compliance standards while keeping decision-makers accountable.',
      'Although everyday conversation favors "should" constructions, formal institutions still rely on the subjunctive to convey institutional authority. Whenever a regulatory body recommends that an agency ratify new environmental safeguards or demands that a corrective plan be legally binding, the uninflected verb signals obligation rather than mere preference. In high-stakes governance, it is imperative that every stakeholder understand where advisory guidance ends and enforceable mandate begins, so regional teams implement agreed rules consistently across jurisdictions.',
    ],
    readingQ: {
      question: 'Why do formal institutions continue to use the mandative subjunctive in official documents?',
      options: [
        'Because everyday speakers no longer understand the word "should".',
        'Because it conveys authoritative obligation rather than casual preference.',
        'Because it shortens legal contracts by half.',
        'Because it prevents external auditors from challenging corporate charters.',
      ],
      correct: 1,
      explanation: 'The second paragraph explains that the uninflected subjunctive signals institutional authority and obligation rather than mere preference.',
    },
    speakingScenarioAr:
      'تترأس لجنة مراجعة داخلية في شركتك وتلخص شفهياً ثلاث توصيات رسمية لمجلس الإدارة لتحسين أمن البيانات والشفافية.',
    speakingPromptEn:
      'Present three formal governance recommendations to an executive board using the mandative subjunctive (e.g., "We recommend that...", "It is imperative that...", "We insist that... not...").',
    speakingPromptAr:
      'قدّم ثلاث توصيات رسمية للحوكمة أمام مجلس إدارة مستخدماً صيغة الـ Subjunctive الرسمية.',
    writingType: 'formal policy memo',
    writingPromptEn:
      'Write a formal policy memo (170–220 words) from a Compliance Committee proposing stricter remote-work data safeguards. Use at least three mandative subjunctive clauses and four target vocabulary words.',
    writingPromptAr:
      'اكتب مذكرة سياسات رسمية (170-220 كلمة) من لجنة الامتثال تقترح ضمانات أشد لحماية البيانات في العمل عن بُعد، باستخدام ثلاث جمل subjunctive وأربع مفردات من الدرس على الأقل.',
    writingModel:
      'MEMORANDUM\nTo: Executive Board\nFrom: Compliance & Risk Committee\nSubject: Mandatory Data Safeguards for Hybrid Staff\n\nFollowing last quarter’s external security review, the committee concludes that our current remote-work guidelines lack sufficiently stringent protections. To ensure full regulatory compliance and keep department leads accountable, it is imperative that the board ratify an updated, legally binding policy before the end of the fiscal year.\n\nFirst, we recommend that every remote employee complete encrypted-device verification prior to accessing client portals. Second, the committee insists that confidential files not be stored on personal cloud accounts under any circumstances. Third, our updated vendor handbook must stipulate that third-party contractors undergo annual background checks and that access credentials be revoked immediately upon contract completion.\n\nFinally, we propose that an independent oversight officer review audit logs every quarter and report directly to the board rather than to operational management. Adopting these practical safeguards will demonstrate institutional maturity and protect both client trust and organizational resilience. We urge that the leadership team approve this mandate during Thursday’s session so implementation can begin without delay.',
  },

  // =========================================================================
  // DAY 96 — Advanced Passive Reporting
  // =========================================================================
  {
    day: 96,
    phase: 4,
    cefr: 'B2',
    title: 'Advanced Passive Reporting (It is widely believed that / Is thought to have)',
    titleAr: 'المبني للمجهول المتقدم في نقل التقارير والآراء',
    theme: 'Investigative Journalism & Scientific Consensus',
    grammarTitle: 'Impersonal & Personal Passive Reporting Structures',
    grammarTitleAr: 'التراكيب غير الشخصية والشخصية للمبني للمجهول في نقل الأخبار',
    grammarFormula: 'It is + believed/reported/alleged + that... | Subject + is/was + thought/claimed + to V / to be V-ing / to have V3',
    grammarEn:
      'In journalism, academic writing, and objective reports, use passive reporting verbs (allege, assume, believe, estimate, expect, rumor, suspect) to distance the writer from unverified claims or summarize consensus. Match the infinitive to the timeline: "to + V" (general/present), "to be + V-ing" (in progress), and "to have + V3" (completed in the past).',
    grammarAr:
      'في الصحافة والكتابة الأكاديمية، نستخدم أفعال النقل المبنية للمجهول (مثل believe و report و allege) لإظهار الحياد أو تلخيص إجماع عام. ونختار صيغة المصدر حسب الزمن: to + المصدر للحاضر/العام، وto be + V-ing لما يجري الآن، وto have + V3 لما اكتمل في الماضي.',
    mistakeWrong: 'The ancient harbor is believed that it was destroyed by an earthquake in 365 CE.',
    mistakeRight: 'The ancient harbor is believed to have been destroyed by an earthquake in 365 CE.',
    mistakeTipAr:
      'لا تخلط بين التركيبين! إما أن تبدأ بـ It is believed that + جملة كاملة، أو تبدأ بالفاعل الحقيقي (The harbor) وتتبعه بـ is believed + to have been V3 بدون كلمة that.',
    grammarDrills: {
      mcqPrompt: 'The leaked prototype is widely rumored _____ tested in secret across three European cities right now.',
      mcqOptions: [
        'that it is being',
        'to be being',
        'to have been',
        'being',
      ],
      mcqCorrect: 1,
      mcqExplainAr:
        'الحدث جارٍ الآن (right now) وفي صيغة المبني للمجهول، ومع البداية بالفاعل (The leaked prototype) نستخدم المصدر المستمر المبني للمجهول: to be being tested.',
      fillBefore: 'Early trade caravans are estimated ',
      fillAfter: ' carried spices along this mountain pass over two millennia ago.',
      fillAnswer: 'to have',
      fillHint: 'perfect infinitive for a past action (to + have)',
      builderSentence: 'The former treasurer is alleged to have concealed several offshore accounts from auditors.',
      builderAr: 'يُزعم أن أمين الصندوق السابق أخفى عدة حسابات خارجية عن المدققين.',
    },
    vocab: [
      ['allege', '/əˈledʒ/', 'verb', 'يزعم / يدّعي دون إثبات نهائي', 'Prosecutors allege that the firm inflated quarterly revenue figures.', 'يزعم المدعون العامون أن الشركة ضخّمت أرقام الإيرادات الفصلية.'],
      ['consensus', '/kənˈsen.səs/', 'noun', 'إجماع / توافق عام', 'There is a broad scientific consensus regarding glacier retreat rates.', 'يوجد إجماع علمي واسع بشأن معدلات تراجع الأنهار الجليدية.'],
      ['corroborate', '/kəˈrɒb.ə.reɪt/', 'verb', 'يؤيّد / يثبت صحة رواية بدليل', 'Satellite imagery later corroborated the eyewitness accounts.', 'أثبتت صور الأقمار الصناعية لاحقاً صحة شهادات شهود العيان.'],
      ['unverified', '/ˌʌnˈver.ɪ.faɪd/', 'adjective', 'غير موثّق / غير متحقق منه', 'Reputable editors refuse to publish unverified claims from anonymous blogs.', 'يرفض المحررون ذوو السمعة الطيبة نشر ادعاءات غير موثّقة من مدونات مجهولة.'],
      ['speculation', '/ˌspek.jʊˈleɪ.ʃən/', 'noun', 'تكهن / تخمين', 'Currency markets surged amid speculation of an early interest-rate cut.', 'ارتفعت أسواق العملات وسط تكهنات بخفض مبكر لأسعار الفائدة.'],
      ['whistleblower', '/ˈwɪs.əl.bləʊ.ər/', 'noun', 'مبلّغ عن مخالفات داخلية', 'The whistleblower is thought to have handed over thousands of internal memos.', 'يُعتقد أن المبلّغ عن المخالفات سلّم آلاف المذكرات الداخلية.'],
      ['scrutiny', '/ˈskruː.tɪ.ni/', 'noun', 'تمحيص / تدقيق شديد', 'Public procurement contracts now face intense parliamentary scrutiny.', 'تواجه عقود المشتريات العامة الآن تدقيقاً برلمانياً شديداً.'],
      ['attribution', '/ˌæt.rɪˈbjuː.ʃən/', 'noun', 'نسبة الخبر أو القول إلى مصدره', 'Clear source attribution separates serious journalism from gossip.', 'يفصل إسناد المصادر الواضح الصحافة الجادة عن الشائعات.'],
      ['tentatively', '/ˈten.tə.tɪv.li/', 'adverb', 'بشكل مبدئي / بحذر', 'Archaeologists have tentatively dated the manuscript to the twelfth century.', 'أرّخ علماء الآثار المخطوطة مبدئياً إلى القرن الثاني عشر.'],
      ['retract', '/rɪˈtrækt/', 'verb', 'يسحب تصريحاً أو مقالاً / يتراجع عنه', 'The magazine was forced to retract the article after key figures proved inaccurate.', 'اضطرت المجلة إلى سحب المقال بعد ثبوت عدم دقة أرقام رئيسية.'],
    ],
    dialogue: [
      ['Laila', 'Have you seen the breaking story about the maritime logistics merger?'],
      ['Ziad', 'Yes, though most of it is still speculation. The two shipping giants are rumored to be negotiating a joint terminal in Alexandria.'],
      ['Laila', 'Right—notice how carefully the reporter phrased it: "It is widely believed that talks began in January," instead of stating it as confirmed fact.'],
      ['Ziad', 'Smart attribution. Nobody wants to retract a front-page piece if an unverified tip falls apart under scrutiny.'],
      ['Laila', 'Exactly. Until official filings corroborate the leak, the chief negotiator is only said to have met local port authorities informally.'],
    ],
    listeningContextAr:
      'يناقش ليلى وزياد، وهما صحفيان اقتصاديان، طريقة صياغة خبر عاجل عن اندماج محتمل في قطاع الشحن البحري بأسلوب مهني محايد.',
    listeningQ: {
      question: 'Why does Laila praise the reporter’s phrasing in the breaking story?',
      options: [
        'Because the reporter confirmed the merger using official filings.',
        'Because passive reporting avoids presenting unverified speculation as confirmed fact.',
        'Because the reporter interviewed the chief negotiator directly.',
        'Because the article predicted exact share prices.',
      ],
      correct: 1,
      explanation: 'Laila highlights the careful phrasing ("It is widely believed that...") which protects journalistic accuracy before claims are corroborated.',
    },
    readingParagraphs: [
      'When investigative journalists cover developing stories—whether corporate fraud or archaeological discoveries—they walk a delicate line between informing the public and avoiding defamation. Passive reporting structures serve as an indispensable linguistic shield. Writing "The former executive is alleged to have altered inspection logs" conveys serious public scrutiny without declaring guilt before a court verdict. Likewise, stating "It is widely believed that early seafarers navigated by seasonal winds" summarizes scholarly consensus while leaving room for future revisions.',
      'Equally important is matching the infinitive form to the evidence available. If an agency is only tentatively linked to a leak, an editor will verify attribution carefully and distinguish ongoing speculation from facts corroborated by a whistleblower. Careless outlets that strip away hedging language risk publishing unverified allegations—and once public trust is broken, even a prompt decision to retract an inaccurate headline rarely repairs a publication’s hard-earned credibility over time.',
    ],
    readingQ: {
      question: 'What is the main risk for media outlets that omit passive reporting and hedging language?',
      options: [
        'Their articles become too long for online readers.',
        'They may publish unverified claims as fact and permanently harm their credibility.',
        'Whistleblowers will refuse to share internal documents with them.',
        'Historians will disagree with their archaeological dates.',
      ],
      correct: 1,
      explanation: 'The second paragraph notes that stripping away hedging language risks publishing unverified allegations and damaging credibility even after a retraction.',
    },
    speakingScenarioAr:
      'تقدم تقريراً إخبارياً إذاعياً مدته دقيقة واحدة حول اكتشاف أثري حديث أو تحقيق مالي قيد المراجعة مع الالتزام بالحياد التام.',
    speakingPromptEn:
      'Deliver a 60-second objective news briefing about an ongoing discovery or corporate investigation using at least three passive reporting forms (e.g., "is believed to have...", "is alleged to be...", "it is widely expected that...").',
    speakingPromptAr:
      'قدّم موجزاً إخبارياً محايداً مدته 60 ثانية حول اكتشاف أثري أو تحقيق مؤسسي مستخدماً ثلاث صيغ على الأقل من المبني للمجهول في نقل التقارير.',
    writingType: 'investigative news report',
    writingPromptEn:
      'Write a short objective news report (170–220 words) about an unconfirmed archaeological discovery or a high-profile corporate audit under scrutiny. Use both impersonal ("It is...") and personal ("X is believed to...") passive reporting plus at least four target words.',
    writingPromptAr:
      'اكتب تقريراً إخبارياً موضوعياً قصيراً (170-220 كلمة) عن اكتشاف أثري مبدئي أو تدقيق مالي قيد الفحص، مستخدماً الصيغتين الشخصية وغير الشخصية للمبني للمجهول وأربع مفردات من الدرس على الأقل.',
    writingModel:
      'CAIRO — Marine archaeologists working off the northern coast have sparked intense international interest after uncovering a submerged stone warehouse that is tentatively dated to the third century BCE. While full excavation permits are still pending, the structure is widely believed to have served as a major grain and olive-oil hub linking Mediterranean ports.\n\nIt is estimated that more than two hundred sealed amphorae remain buried beneath the silt, and sonar scans are reported to be revealing traces of an adjoining pier. However, project directors have urged patience amid growing online speculation. Several unverified social-media posts claimed that royal inscriptions had already been retrieved, forcing one regional blog to retract its headline after researchers denied the rumor.\n\nIndependent historians emphasize that laboratory analysis will be required to corroborate the initial dating before a firm academic consensus emerges. Until formal underwater documentation undergoes peer scrutiny, clear attribution remains essential. For now, the submerged complex is thought to represent one of the best-preserved commercial ruins found in the eastern Mediterranean in decades, and further diving surveys are expected to resume once autumn currents subside.',
  },

  // =========================================================================
  // DAY 97 — High-Frequency Workplace & Decision Idioms
  // =========================================================================
  {
    day: 97,
    phase: 4,
    cefr: 'B2',
    title: 'High-Frequency Workplace & Decision Idioms',
    titleAr: 'التعبيرات الاصطلاحية الشائعة في بيئة العمل واتخاذ القرار',
    theme: 'Strategy Meetings, Consensus & Execution',
    grammarTitle: 'Collocational Integrity & Register of Workplace Idioms',
    grammarTitleAr: 'ثبات التركيب اللغوي ومستوى الرسمية في التعبيرات الاصطلاحية',
    grammarFormula: 'Fixed Idiomatic Frame (do not swap prepositions/articles) + Appropriate Spoken / Semi-Formal Register',
    grammarEn:
      'Business idioms add natural fluency in meetings, team chats, and presentations, yet their internal words and prepositions are fixed (e.g., "on the same page", never "in the same page"; "cut corners", never "cut the corners"). Avoid crowding overly informal idioms into strict legal or academic documents; pair them with precise literal follow-ups for international clarity.',
    grammarAr:
      'تضفي التعبيرات الاصطلاحية سلاسة طبيعية على الاجتماعات والمحادثات المهنية، لكن كلماتها وحروف الجر فيها ثابتة لا يجوز تعديلها (مثل on the same page وليس in the same page). كما ينبغي تجنب الإفراط فيها في الوثائق القانونية والأكاديمية الصارمة.',
    mistakeWrong: 'Let’s make sure everyone is in the same page before we cut the corners on testing.',
    mistakeRight: 'Let’s make sure everyone is on the same page before anyone tries to cut corners on testing.',
    mistakeTipAr:
      'الترجمة الحرفية لحروف الجر أو إضافة «ال» التعريف (the) تفسد التعبير الاصطلاحي الإنجليزي؛ احفظ التعبير كوحدة كاملة متماسكة (on the same page / cut corners / bite the bullet).',
    grammarDrills: {
      mcqPrompt: 'With the launch only a week away, the director warned the engineering team not to _____ on security testing.',
      mcqOptions: [
        'cut corners',
        'cut the edges',
        'break corners',
        'slice angles',
      ],
      mcqCorrect: 0,
      mcqExplainAr:
        'التعبير الاصطلاحي الصحيح بمعنى «التقصير في الجودة لتوفير الوقت أو المال» هو cut corners دون أداة تعريف.',
      fillBefore: 'Before we email the client, let’s schedule a five-minute call to make sure we are all ',
      fillAfter: ' regarding the budget.',
      fillAnswer: 'on the same page',
      fillHint: 'idiom meaning in full agreement / shared understanding',
      builderSentence: 'We had to go back to the drawing board after users rejected the prototype.',
      builderAr: 'اضطررنا للعودة إلى نقطة الصفر وإعادة التصميم بعد أن رفض المستخدمون النموذج الأولي.',
    },
    vocab: [
      ['on the same page', '/ɒn ðə seɪm peɪdʒ/', 'idiom', 'متفقون / على نفس الموجة والفهم', 'A brief kickoff agenda keeps sales and engineering on the same page.', 'يبقي جدول الأعمال الموجز فريقي المبيعات والهندسة على نفس الفهم.'],
      ['cut corners', '/kʌt ˈkɔː.nəz/', 'idiom', 'يختصر الطريق على حساب الجودة', 'Cutting corners during onboarding always creates costly support tickets later.', 'التقصير في الجودة أثناء الإعداد يولّد دائماً تذاكر دعم مكلفة لاحقاً.'],
      ['back to the drawing board', '/bæk tuː ðə ˈdrɔː.ɪŋ bɔːd/', 'idiom', 'العودة إلى نقطة الصفر لإعادة التخطيط', 'When the pilot failed, we went back to the drawing board with fresh customer interviews.', 'عندما فشلت التجربة عدنا إلى نقطة الصفر بمقابلات جديدة مع العملاء.'],
      ['bite the bullet', '/baɪt ðə ˈbʊl.ɪt/', 'idiom', 'يواجه أمراً صعباً بشجاعة وحسم', 'We finally bit the bullet and migrated our legacy billing database.', 'حسمنا أمرنا أخيراً وترحّلنا عن قاعدة بيانات الفوترة القديمة.'],
      ['ballpark figure', '/ˈbɔːl.pɑːk ˈfɪɡ.ər/', 'idiom', 'رقم تقريبي / تقدير مبدئي', 'Could you give me a ballpark figure for the translation costs before noon?', 'هل يمكنك إعطائي رقماً تقريبياً لتكاليف الترجمة قبل الظهر؟'],
      ['move the needle', '/muːv ðə ˈniː.dəl/', 'idiom', 'يُحدث فرقاً ملموساً / يؤثر بشكل واضح', 'Tweaking button colors rarely moves the needle on enterprise retention.', 'نادراً ما يُحدث تعديل ألوان الأزرار فرقاً ملموساً في الاحتفاظ بالعملاء الكبار.'],
      ['in the pipeline', '/ɪn ðə ˈpaɪp.laɪn/', 'idiom', 'قيد الإعداد / في الطريق للتنفيذ', 'Three regional partnerships are already in the pipeline for Q3.', 'ثلاث شراكات إقليمية قيد الإعداد بالفعل للربع الثالث.'],
      ['touch base', '/tʌtʃ beɪs/', 'idiom', 'يتواصل سريعاً للمتابعة والتحديث', 'Let’s touch base on Thursday to review the designer’s mockups.', 'دعنا نتواصل سريعاً يوم الخميس لمراجعة تصاميم المصمم.'],
      ['get the green light', '/ɡet ðə ɡriːn laɪt/', 'idiom', 'يحصل على الضوء الأخضر / الموافقة الرسمية', 'As soon as finance gives us the green light, recruitment will begin.', 'بمجرد أن تمنحنا الإدارة المالية الضوء الأخضر سيبدأ التوظيف.'],
      ['play it by ear', '/pleɪ ɪt baɪ ɪər/', 'idiom', 'يتصرف حسب المستجدات دون خطة جامدة', 'Since travel weather is unpredictable, we’ll play the afternoon schedule by ear.', 'نظراً لأن طقس السفر غير متوقع سنتصرف في جدول المساء حسب المستجدات.'],
    ],
    dialogue: [
      ['Tamer', 'Thanks for hopping on quickly—I just wanted to touch base before Friday’s board deck goes out.'],
      ['Rania', 'Of course. Are finance and product finally on the same page about the mobile redesign?'],
      ['Tamer', 'Almost. The CFO asked for a ballpark figure on engineering hours before she gives us the green light.'],
      ['Rania', 'Tell her we refuse to cut corners on accessibility, so we need six full weeks. Anything faster won’t move the needle with enterprise clients.'],
      ['Tamer', 'Agreed. If we have to bite the bullet on a slight delay now, it beats going back to the drawing board in October.'],
    ],
    listeningContextAr:
      'يتواصل تامر ورانيا سريعاً قبل عرض مجلس الإدارة لتنسيق الموقف حول إعادة تصميم التطبيق وميزانية التنفيذ.',
    listeningQ: {
      question: 'Why does Rania insist on six full weeks for the redesign?',
      options: [
        'Because she wants to play the project schedule by ear.',
        'Because cutting corners on accessibility would fail to create real value for enterprise clients.',
        'Because the CFO already rejected the ballpark figure.',
        'Because several other partnerships are in the pipeline.',
      ],
      correct: 1,
      explanation: 'Rania states they must not cut corners on accessibility and that rushing will not move the needle with enterprise clients.',
    },
    readingParagraphs: [
      'Walk into any international product review, and you will hear decisions framed through vivid shorthand rather than textbook definitions. Managers frequently pause a debate to ensure stakeholders are on the same page before a major feature gets the green light. When executives evaluate a tight quarterly roadmap, they ask which initiatives will genuinely move the needle and which ideas are merely distractions. Early in budgeting, nobody expects cent-by-cent precision; a realistic ballpark figure is enough to test whether a proposal belongs in the pipeline.',
      'Yet idiomatic fluency is never about sounding clever—it is about communicating trade-offs crisply. Seasoned project leads know when to bite the bullet and retire an outdated tool rather than endlessly patching it. They also resist pressure to cut corners on quality assurance, because a rushed launch often forces the entire team back to the drawing board weeks later. In global teams, pairing an idiom with clear literal facts keeps collaboration swift and misunderstanding-free.',
    ],
    readingQ: {
      question: 'What advice does the passage offer for using idioms in global teams?',
      options: [
        'Avoid all idioms in spoken meetings and use textbook definitions instead.',
        'Combine idioms with clear literal details to avoid misunderstandings.',
        'Use idioms only when negotiating budgets with finance teams.',
        'Replace project roadmaps with informal spoken updates.',
      ],
      correct: 1,
      explanation: 'The final sentence advises pairing idioms with clear literal facts to keep global collaboration swift and free of misunderstanding.',
    },
    speakingScenarioAr:
      'تقود اجتماع متابعة قصير مع مدير المشروع حول ميزة جديدة متأخرة قليلاً وتشرح لماذا يجب عدم التسرع فيها على حساب الجودة.',
    speakingPromptEn:
      'Give a 60-second project update to a colleague naturally incorporating at least four workplace idioms from today’s lesson (e.g., touch base, ballpark figure, cut corners, move the needle).',
    speakingPromptAr:
      'قدّم تحديثاً مهنياً مدته 60 ثانية لزميلك توظّف فيه بسلاسة أربعة تعبيرات اصطلاحية على الأقل من درس اليوم.',
    writingType: 'executive email',
    writingPromptEn:
      'Write a concise semi-formal team update email (170–220 words) summarizing a product decision, timeline estimate, and next steps. Naturally incorporate at least five idioms from today’s vocabulary without sounding cluttered.',
    writingPromptAr:
      'اكتب بريداً إلكترونياً موجزاً وشبه رسمي للفريق (170-220 كلمة) يلخص قراراً حول منتج وتقديراً للجدول الزمني والخطوات التالية، مع توظيف خمسة تعبيرات اصطلاحية على الأقل من مفردات اليوم بطبيعية.',
    writingModel:
      'Subject: Q3 Onboarding Redesign — Alignment & Next Steps\n\nHi Team,\n\nI am writing to touch base following yesterday’s strategy session so that engineering, design, and customer success stay on the same page heading into next week.\n\nAfter reviewing user drop-off metrics, leadership agreed that minor visual tweaks will not move the needle on first-week retention. Rather than patching an outdated signup flow, we have decided to bite the bullet and rebuild the verification sequence properly. Yesterday afternoon, our proposal officially got the green light from the product council, provided we confirm a realistic ballpark figure for external localization costs by Wednesday.\n\nTwo key principles will guide execution. First, we will not cut corners on security testing or accessibility, even if that shifts public release by ten days; rushing a flawed update would only send us back to the drawing board next quarter. Second, while three smaller analytics enhancements remain in the pipeline, our immediate focus stays squarely on onboarding.\n\nBecause beta feedback may surface unexpected edge cases, we will play the second sprint’s minor priorities by ear once initial testing starts. Please review the attached milestones and flag any blockers before Tuesday’s standup.\n\nBest regards,\nMazen',
  },

  // =========================================================================
  // DAY 98 — Everyday Native Idioms for Resilience & Change
  // =========================================================================
  {
    day: 98,
    phase: 4,
    cefr: 'B2',
    title: 'Everyday Native Idioms for Resilience & Change',
    titleAr: 'تعبيرات اصطلاحية أصيلة عن المرونة وتجاوز الأزمات والتغيير',
    theme: 'Adaptability, Setbacks & Personal Growth',
    grammarTitle: 'Integrating Idioms Naturally with Aspect & Modifiers',
    grammarTitleAr: 'دمج التعبيرات الاصطلاحية بسلاسة مع الأزمنة والمعدِّلات اللغوية',
    grammarFormula: 'Contextual Anchor + Idiom (conjugated verb / matched pronoun) + Natural Consequence',
    grammarEn:
      'Native speakers adjust verbs and possessive pronouns inside flexible idioms to fit the grammar of the sentence (e.g., "She kept her head above water", "They weathered the storm", "He landed on his feet"). Pay attention to whether an idiom functions as a verb phrase, a noun phrase ("a blessing in disguise"), or an adverbial ("out of the woods").',
    grammarAr:
      'يكيف المتحدثون الأصليون الأفعال والضمائر داخل التعبيرات الاصطلاحية لتتطابق نحوياً مع الجملة (مثل: She landed on her feet و They kept their heads above water). انتبه كذلك لوظيفة التعبير إن كان جملة فعلية أو اسمية أو وصفية.',
    mistakeWrong: 'After losing his job, he quickly landed on the feet and found a blessing in a disguise.',
    mistakeRight: 'After losing his job, he quickly landed on his feet and realized it was a blessing in disguise.',
    mistakeTipAr:
      'لاحظ تفاصيل الضمائر والأدوات: نقول land on one’s feet (بضمير ملكية: his/her/my) لا on the feet، ونقول a blessing in disguise بدون أداة a قبل disguise.',
    grammarDrills: {
      mcqPrompt: 'Although initial sales have stabilized, the clinic is not completely _____ yet and still needs careful cost control.',
      mcqOptions: [
        'out of the woods',
        'out of the forest',
        'off the trees',
        'beyond the branches',
      ],
      mcqCorrect: 0,
      mcqExplainAr:
        'التعبير الاصطلاحي الثابت بمعنى «تجاوز مرحلة الخطر تماماً» هو out of the woods (دائماً woods لا forest).',
      fillBefore: 'Despite losing two key sponsors in March, the festival organizers managed to ',
      fillAfter: ' and open on schedule.',
      fillAnswer: 'weather the storm',
      fillHint: 'idiom meaning survive a difficult period (weather...)',
      builderSentence: 'Looking back that unexpected relocation turned out to be a blessing in disguise.',
      builderAr: 'بالنظر إلى الماضي، تبيّن أن ذلك الانتقال غير المتوقع كان نعمة في ثوب نقمة.',
    },
    vocab: [
      ['weather the storm', '/ˈweð.ər ðə stɔːm/', 'idiom', 'يصمد في وجه الأزمة حتى تمر', 'Small family bookshops had to innovate online to weather the economic storm.', 'اضطرت المكتبات العائلية الصغيرة للابتكار عبر الإنترنت لتصمد في وجه الأزمة الاقتصادية.'],
      ['blessing in disguise', '/ˈbles.ɪŋ ɪn dɪsˈɡaɪz/', 'idiom', 'نعمة في ثوب نقمة / رب ضارة نافعة', 'Missing the crowded train proved a blessing in disguise when he met his future co-founder.', 'تبيّن أن فوات القطار المزدحم كان نعمة خفية حين التقى شريكه المستقبلي.'],
      ['land on one’s feet', '/lænd ɒn wʌnz fiːt/', 'idiom', 'ينهض سريعاً بعد أزمة ويجد وضعاً جيداً', 'Even after the studio closed, she landed on her feet with a fellowship abroad.', 'حتى بعد إغلاق الاستوديو نهضت سريعاً وحصلت على زمالة بالخارج.'],
      ['out of the woods', '/aʊt əv ðə wʊdz/', 'idiom', 'تجاوز مرحلة الخطر', 'Recovery is encouraging, though the regional airline is not out of the woods yet.', 'التعافي مشجع، لكن شركة الطيران الإقليمية لم تتجاوز مرحلة الخطر بعد.'],
      ['turn over a new leaf', '/tɜːn ˈəʊ.vər ə njuː liːf/', 'idiom', 'يفتح صفحة جديدة ويغيّر سلوكه للأفضل', 'After burnout forced a sabbatical, he turned over a new leaf with strict boundaries.', 'بعد أن فرض الإرهاق إجازة طويلة، فتح صفحة جديدة بحدود واضحة للعمل.'],
      ['keep one’s head above water', '/kiːp wʌnz hed əˈbʌv ˈwɔː.tər/', 'idiom', 'يصمد مالياً أو عملياً بالكاد دون غرق', 'During the slow winter months, freelance work barely kept our heads above water.', 'خلال أشهر الشتاء البطيئة بالكاد أبقانا العمل الحر صامدين مالياً.'],
      ['take something in one’s stride', '/teɪk ˈsʌm.θɪŋ ɪn wʌnz straɪd/', 'idiom', 'يتعامل مع صعوبة بهدوء ودون ارتباك', 'Experienced diplomats take last-minute itinerary changes in their stride.', 'يتعامل الدبلوماسيون المتمرسون مع تغييرات الجدول المفاجئة بهدوء تام.'],
      ['bounce back', '/baʊns bæk/', 'phrasal verb / idiom', 'يتعافى سريعاً ويعود أقوى', 'Tourism along the Red Sea coast bounced back faster than analysts predicted.', 'تعافت السياحة على ساحل البحر الأحمر أسرع مما توقع المحللون.'],
      ['roll with the punches', '/rəʊl wɪð ðə ˈpʌn.tʃɪz/', 'idiom', 'يتأقلم بمرونة مع الصدمات المتتالية', 'In live broadcasting, you learn to roll with the punches when microphones fail.', 'في البث المباشر تتعلم التأقلم بمرونة مع الصدمات حين تتعطل الميكروفونات.'],
      ['a steep learning curve', '/ə stiːp ˈlɜː.nɪŋ kɜːv/', 'idiom', 'منحنى تعلّم حاد / بداية صعبة تتطلب جهداً سريعاً', 'Switching from clinical medicine to health-tech management involved a steep learning curve.', 'انطوى الانتقال من الطب السريري إلى إدارة التقنية الصحية على منحنى تعلّم حاد.'],
    ],
    dialogue: [
      ['Farida', 'How is your brother adjusting after the logistics firm downsized last autumn?'],
      ['Adel', 'Honestly, I was worried he’d struggle to keep his head above water, yet he landed on his feet within two months!'],
      ['Farida', 'That’s wonderful. What did he end up doing?'],
      ['Adel', 'He joined a maritime analytics startup. It’s been a steep learning curve, of course, but he takes technical challenges in his stride.'],
      ['Farida', 'Sounds like leaving the old company turned out to be a blessing in disguise.'],
    ],
    listeningContextAr:
      'تطمئن فريدة من عادل على أحوال شقيقه بعد تقليص العمالة في شركته السابقة، وكيف استطاع التعافي والانتقال لمجال جديد.',
    listeningQ: {
      question: 'What was Adel’s initial concern about his brother?',
      options: [
        'That his brother would refuse to move to another city.',
        'That his brother would struggle financially to get by.',
        'That the startup would close within two months.',
        'That his brother hated maritime analytics.',
      ],
      correct: 1,
      explanation: 'Adel says he was worried his brother would struggle "to keep his head above water," meaning to stay financially afloat.',
    },
    readingParagraphs: [
      'Resilience is seldom dramatic; most of the time, it looks like steady adaptation under pressure. When an industry contracts unexpectedly, seasoned professionals do not wait for ideal conditions—they learn to roll with the punches while quietly rebuilding their skills. During the first uncertain months of a career shift, simply keeping one’s head above water can feel exhausting, especially when new software or unfamiliar regulations create a steep learning curve.',
      'Yet stories of recovery share a remarkably consistent pattern. People who take early setbacks in their stride rather than viewing them as permanent verdicts tend to bounce back far sooner. Even when a business is not completely out of the woods, small operational improvements help teams weather the storm with dignity. Years later, many individuals discover that an unwelcome disruption was actually a blessing in disguise, nudging them to turn over a new leaf and eventually land on their feet in work that suits them far better.',
    ],
    readingQ: {
      question: 'According to the passage, what helps people recover more quickly from career setbacks?',
      options: [
        'Waiting patiently until economic conditions return to normal.',
        'Handling initial difficulties calmly instead of seeing them as permanent failure.',
        'Avoiding industries that involve a steep learning curve.',
        'Relying exclusively on financial reserves during downturns.',
      ],
      correct: 1,
      explanation: 'The second paragraph notes that people who take setbacks in their stride instead of treating them as permanent verdicts bounce back sooner.',
    },
    speakingScenarioAr:
      'تشارك في حلقة نقاش بودكاست شبابي عن التغيير المهني والمرونة النفسية، وتحكي قصة قصيرة عن أزمة مررت بها أو شهدتها وتجاوزتها.',
    speakingPromptEn:
      'Share a one-minute story about overcoming an unexpected setback or major transition. Naturally weave in at least four idioms from today’s lesson (e.g., weather the storm, steep learning curve, bounce back, blessing in disguise).',
    speakingPromptAr:
      'شارك قصة مدتها دقيقة واحدة عن تجاوز عقبة غير متوقعة أو انتقال كبير، مع توظيف أربعة تعبيرات اصطلاحية على الأقل من درس اليوم.',
    writingType: 'magazine feature article',
    writingPromptEn:
      'Write a short lifestyle/career magazine article (175–220 words) about adapting to unexpected career disruption. Naturally integrate at least five idioms from today’s lesson with accurate pronouns and verb forms.',
    writingPromptAr:
      'اكتب مقالاً قصيراً لمجلة مهنية (175-220 كلمة) حول التأقلم مع التغيرات المهنية المفاجئة، مع توظيف خمسة تعبيرات اصطلاحية على الأقل من الدرس بصياغة نحوية دقيقة.',
    writingModel:
      'When rapid automation reshapes an entire sector, even confident professionals can feel momentarily disoriented. Three years ago, Mariam—a veteran print layout editor—watched her magazine cut its staff in half overnight. For the first few months, freelance editing barely kept her head above water, and doubts crept in whenever bills arrived.\n\nInstead of panicking, Mariam chose to roll with the punches and retrain in digital accessibility design. Transitioning into interactive UX tools involved a steep learning curve, yet she took late-night tutorials and early client critiques in her stride. By autumn, she had begun to bounce back, landing retainer contracts with two educational publishers.\n\nAlthough independent consulting meant she was not completely out of the woods during her first winter, disciplined budgeting allowed her small practice to weather the storm. Today, Mariam describes that painful layoff as a genuine blessing in disguise. Forced out of a stagnant routine, she turned over a new leaf, redesigned her work-life rhythm, and landed on her feet in a thriving specialty. Her journey reminds us that disruption rarely marks an ending; handled with humility and curiosity, it often clears space for sturdier growth.',
  },

  // =========================================================================
  // DAY 99 — Nuance in Modality (Needn't have vs. Didn't need to)
  // =========================================================================
  {
    day: 99,
    phase: 4,
    cefr: 'B2',
    title: "Nuance in Modality (Needn't have vs. Didn't need to)",
    titleAr: 'الدقائق الدلالية في الأفعال الناقصة (Needn’t have مقابل Didn’t need to)',
    theme: 'Clarifying Assumptions, Effort & Obligation',
    grammarTitle: 'Past Modals of Unnecessary Action, Deduction & Criticism',
    grammarTitleAr: 'الأفعال الناقصة في الماضي: عدم الضرورة والاستنتاج واللوم الخفيف',
    grammarFormula: "needn't have + V3 (done, but unnecessary) vs. didn't need to + V (unnecessary, usually not done) | could/might have + V3",
    grammarEn:
      'At B2, choosing the right past modal transforms your exact meaning. Use "needn’t have + V3" when someone actually performed an action that turned out to be unnecessary ("You needn’t have printed fifty copies—it’s digital"). Use "didn’t need to + base verb" when an action was unnecessary and therefore usually NOT performed ("I didn’t need to queue because I checked in online"). Also note "might/could have + V3" for gentle reproach ("You might have told me earlier!").',
    grammarAr:
      'في مستوى B2 يصنع اختيار الفعل الناقص فرقاً جوهرياً في المعنى: نستخدم needn’t have + V3 عندما قام الشخص بالفعل فعلاً ثم تبيّن أنه لم يكن ضرورياً، بينما نستخدم didn’t need to + المصدر عندما لم يكن الفعل ضرورياً فغالباً لم يُفعل أصلاً. كما نستخدم might/could have + V3 للعتاب المهذب.',
    mistakeWrong: 'I checked in online, so I needn’t have waited at the airport counter at all.',
    mistakeRight: 'I checked in online, so I didn’t need to wait at the airport counter at all.',
    mistakeTipAr:
      'في العربية نترجم الصيغتين غالباً بـ «لم يكن هناك داعٍ»، لكن في الإنجليزية needn’t have waited تعني أنك انتظرت فعلاً بلا فائدة، أما didn’t need to wait فتعني أنك لم تضطر للانتظار أصلاً.',
    grammarDrills: {
      mcqPrompt: 'You _____ all those reference books with you—there is a complete digital archive right here in the seminar room!',
      mcqOptions: [
        "didn't need to carry",
        "needn't have carried",
        "mustn't have carried",
        "shouldn't carry",
      ],
      mcqCorrect: 1,
      mcqExplainAr:
        'المخاطَب حمل الكتب فعلاً وأحضرها معه رغم عدم الحاجة إليها، لذا نستخدم needn’t have carried.',
      fillBefore: 'Because the embassy waived the translation requirement, applicants ',
      fillAfter: ' pay for notarized copies.',
      fillAnswer: "didn't need to",
      fillHint: 'unnecessary action that was avoided (didn’t...)',
      builderSentence: 'You might have warned us before canceling the shuttle bus during a thunderstorm.',
      builderAr: 'كان بإمكانك على الأقل أن تحذرنا قبل إلغاء الحافلة المكوكية أثناء عاصفة رعدية.',
    },
    vocab: [
      ['redundant', '/rɪˈdʌn.dənt/', 'adjective', 'زائد عن الحاجة / مكرر بلا فائدة', 'Automated backups made manual weekly flash-drive copies completely redundant.', 'جعلت النسخ الاحتياطية الآلية النسخ الأسبوعي اليدوي على الفلاشات زائداً عن الحاجة تماماً.'],
      ['superfluous', '/suːˈpɜː.flu.əs/', 'adjective', 'فاضل عن الحاجة / نافل', 'Cutting superfluous slides tightened the pitch from twenty minutes to nine.', 'أدى حذف الشرائح الفائضة عن الحاجة إلى تقليص العرض من عشرين دقيقة إلى تسع.'],
      ['exemption', '/ɪɡˈzemp.ʃən/', 'noun', 'إعفاء رسمي', 'Students with certified B2 scores received an exemption from the foundation course.', 'حصل الطلاب ذوو شهادات B2 المعتمدة على إعفاء من المساق التأسيسي.'],
      ['reproach', '/rɪˈprəʊtʃ/', 'noun / verb', 'عتاب / لوم مهذب', 'Her tone held mild reproach rather than genuine anger.', 'حملت نبرتها عتاباً لطيفاً أكثر من كونها غضباً حقيقياً.'],
      ['waive', '/weɪv/', 'verb', 'يتنازل عن / يُعفي من شرط أو رسم', 'The hotel agreed to waive the cancellation fee due to the flight disruption.', 'وافق الفندق على الإعفاء من رسوم الإلغاء بسبب تعطل الرحلة.'],
      ['inadvertently', '/ˌɪn.ədˈvɜː.tənt.li/', 'adverb', 'عن غير قصد / سهواً', 'He inadvertently duplicated the invoice while refreshing the portal.', 'ضاعف الفاتورة عن غير قصد أثناء تحديث البوابة الإلكترونية.'],
      ['forego', '/fɔːˈɡəʊ/', 'verb', 'يتخلى عن / يستغني عن', 'We didn’t need to forego quality when switching to local eco-packaging.', 'لم نضطر للاستغناء عن الجودة عند التحول إلى التغليف البيئي المحلي.'],
      ['presume', '/prɪˈzjuːm/', 'verb', 'يفترض مسبقاً دون تحقق', 'Never presume a client prefers printed handouts without asking first.', 'لا تفترض أبداً أن العميل يفضل المطبوعات الورقية دون السؤال أولاً.'],
      ['overprepare', '/ˌəʊ.və.prɪˈpeər/', 'verb', 'يبالغ في التحضير أكثر من اللازم', 'Nervous speakers often overprepare footnotes instead of practicing delivery.', 'غالباً ما يبالغ المتحدثون المتوترون في تحضير الحواشي بدلاً من التدرب على الإلقاء.'],
      ['courtesy', '/ˈkɜː.tə.si/', 'noun', 'لباقة / مجاملة مهنية', 'Sending a quick update when plans shift is basic professional courtesy.', 'إرسال تحديث سريع عند تغير الخطط هو أبسط قواعد اللباقة المهنية.'],
    ],
    dialogue: [
      ['Heba', 'Oh, Karim! You needn’t have brought your own projector—the conference hall installed a laser screen last week.'],
      ['Karim', 'Seriously? You might have mentioned that in yesterday’s email! I lugged this case across three metro transfers.'],
      ['Heba', 'I’m so sorry—I inadvertently left that note out of the logistics brief.'],
      ['Karim', 'No harm done. At least they agreed to waive the exhibitor parking pass, so I didn’t need to pay the downtown garage rate.'],
      ['Heba', 'Small mercies! Still, I promise better courtesy next time so you never overprepare redundant gear again.'],
    ],
    listeningContextAr:
      'يصل كريم إلى قاعة المؤتمر حاملاً جهاز عرض ثقيل، فتخبره هبة أنه لم يكن هناك داعٍ لإحضاره لأنه تم تركيب شاشة جديدة الأسبوع الماضي.',
    listeningQ: {
      question: 'Which statement accurately reflects what actually happened?',
      options: [
        'Karim brought the projector unnecessarily, and he avoided paying the garage fee.',
        'Karim left the projector at home, and he paid the downtown garage fee.',
        'Heba deliberately hid the update about the new laser screen.',
        'Karim received an exemption from giving his presentation.',
      ],
      correct: 0,
      explanation: '"You needn’t have brought" shows he did bring it unnecessarily, while "I didn’t need to pay" shows he avoided paying the fee because it was waived.',
    },
    readingParagraphs: [
      'Subtle shifts in modal verbs reveal far more than grammatical polish—they encode whether an effort actually took place and how a speaker feels about it. Suppose a colleague stays past midnight translating an appendix, only to learn that international partners received an exemption from submitting it. Saying "You needn’t have translated that section" acknowledges the wasted labor with empathy, whereas "We didn’t need to translate it" would suggest the team saved time by skipping redundant work altogether.',
      'Similarly, past modals let speakers express gentle reproach without sounding hostile. Telling a teammate "You could have checked before presuming the venue lacked audio" conveys clear frustration while preserving professional courtesy. In fast-moving workplaces, employees frequently overprepare superfluous materials simply because nobody confirmed whether older requirements had been waived. Mastering these subtle modal distinctions helps you communicate efficiently, prevent duplicated effort, and address avoidable oversights with calm, measured tact.',
    ],
    readingQ: {
      question: 'What is the main difference between "You needn’t have translated it" and "We didn’t need to translate it" in the passage?',
      options: [
        'The first is more formal and used only in written reports.',
        'The first implies the translation was done unnecessarily, while the second implies it was avoided.',
        'The first expresses anger, while the second expresses legal exemption.',
        'The two sentences carry the exact same factual meaning.',
      ],
      correct: 1,
      explanation: 'The first paragraph explicitly contrasts wasted labor already performed ("needn’t have") with skipping unnecessary work ("didn’t need to").',
    },
    speakingScenarioAr:
      'تتحدث مع زميل سهر طويلاً لإعداد تقرير مطبوع لاجتماع تم تأجيله أو تحويله لنسخة رقمية مختصرة، وتعبر عن تقديرك واعتذارك بلباقة.',
    speakingPromptEn:
      'Respond to a teammate who spent hours preparing unnecessary slides because of a miscommunication. Use "needn’t have + V3", "didn’t need to + V", and "could/might have + V3" naturally.',
    speakingPromptAr:
      'رد بلباقة على زميل أمضى ساعات في إعداد شرائح لم تكن ضرورية بسبب سوء تواصل، مستخدماً الصيغ الثلاث للفعل الناقص في الماضي.',
    writingType: 'professional follow-up email',
    writingPromptEn:
      'Write a courteous follow-up email (170–220 words) after a conference event where a guest speaker brought unnecessary printed materials due to an outdated briefing, while also thanking operations for waiving an extra fee. Use needn’t have, didn’t need to, could/might have, and at least four target words.',
    writingPromptAr:
      'اكتب بريداً إلكترونياً مهذباً للمتابعة بعد مؤتمر (170-220 كلمة) تعتذر فيه لمتحدث أحضر مطبوعات غير ضرورية بسبب تعميم قديم وتشكر فريق العمليات على الإعفاء من رسوم إضافية، مستخدماً تراكيب اليوم وأربع مفردات على الأقل.',
    writingModel:
      'Subject: Thank You for Today’s Workshop — Logistics Follow-Up\n\nDear Dr. Nabil,\n\nThank you again for delivering such an engaging session at today’s summit. First, I owe you a sincere apology regarding the workshop handouts. You really needn’t have printed eighty bound booklets—our digital registration app already uploaded your slides last night. I inadvertently sent you last year’s checklist, and I certainly could have verified the updated protocol before you went to the trouble of overpreparing redundant copies.\n\nOut of basic professional courtesy, please forward the printing receipt to our finance desk so we can reimburse you immediately. On a brighter note, because the venue manager kindly agreed to waive the overtime audio surcharge, our team didn’t need to cut the Q&A segment short or forego the closing networking session. Likewise, delegates with prior accreditation received an exemption from the afternoon check-in queue, which prevented superfluous bottlenecks in the lobby.\n\nI completely understand if you felt a hint of reproach when you saw the digital screens already loaded. Never presume we take your preparation for granted—we are revising our speaker briefing pack tomorrow so future guests never face avoidable confusion.\n\nWarmest regards,\nNadine',
  },

  // =========================================================================
  // DAY 100 — Discourse Markers for Persuasive Debating
  // =========================================================================
  {
    day: 100,
    phase: 4,
    cefr: 'B2',
    title: 'Discourse Markers for Persuasive Debating',
    titleAr: 'الروابط الخطابية في المناظرة والإقناع المتقدم',
    theme: 'Public Policy Debates & Structured Argumentation',
    grammarTitle: 'Concessive, Additive & Counter-Argumentative Discourse Markers',
    grammarTitleAr: 'أدوات الربط للاستدراك والإضافة ودحض الحجج المضادة',
    grammarFormula: 'Albeit + Adj/Phrase | Notwithstanding / Granted that + Clause | Much as + Subject + Verb | By the same token / Conversely',
    grammarEn:
      'Move beyond basic "but" and "also" by deploying high-precision B2 discourse markers. Use "Granted (that)..." or "Admittedly..." to concede a valid point before pivoting with "nevertheless" or "nonetheless". Use "albeit" before an adjective or prepositional phrase (never a full finite clause with a verb). Use "conversely" for opposite outcomes and "by the same token" for parallel logic.',
    grammarAr:
      'تجاوز الروابط البسيطة مثل but و also باستخدام روابط دقيقة لمستوى B2: مثل Granted و Admittedly للتسليم بنقطة صحيحة قبل الاستدراك بـ nevertheless، وalbeit قبل صفة أو شبه جملة (لا جملة كاملة بفعل)، وconversely للمقابل العكسي، وby the same token للقياس الموازي.',
    mistakeWrong: 'The congestion charge reduced traffic, albeit it angered several suburban commuters.',
    mistakeRight: 'The congestion charge reduced traffic, albeit at the cost of angering several suburban commuters.',
    mistakeTipAr:
      'انتبه إلى أن albeit لا تتبعها جملة كاملة تحتوي على فاعل وفعل مصرف (مثل it angered)، بل تتبعها صفة أو شبه جملة اسمية أو حرف جر (albeit slowly / albeit at a high cost). للجملة الكاملة استخدم although أو even though.',
    grammarDrills: {
      mcqPrompt: '_____, extending university tuition subsidies places immediate strain on public budgets; nevertheless, the long-term tax return outweighs the cost.',
      mcqOptions: [
        'Albeit',
        'Admittedly',
        'Conversely',
        'Furthermore',
      ],
      mcqCorrect: 1,
      mcqExplainAr:
        'الجملة تبدأ بالتسليم المؤقت بصحة نقطة الخصم قبل الاستدراك بـ nevertheless، لذا الخيار الصحيح هو Admittedly.',
      fillBefore: 'The electric ferry operates smoothly, ',
      fillAfter: ' at a slightly slower cruising speed than diesel vessels.',
      fillAnswer: 'albeit',
      fillHint: 'concessive conjunction used before a phrase/adjective (not a full clause)',
      builderSentence: 'Granted that remote schooling lowers commuting expenses it nonetheless widens digital access gaps.',
      builderAr: 'سلّمنا بأن التعليم عن بُعد يخفض نفقات التنقل، إلا أنه مع ذلك يوسّع فجوات الوصول الرقمي.',
    },
    vocab: [
      ['concede', '/kənˈsiːd/', 'verb', 'يسلّم بنقطة / يعترف بجزئية محقة', 'Even staunch critics concede that the transit expansion eased downtown congestion.', 'حتى أشد المنتقدين يسلّمون بأن توسعة النقل خفّفت الازدحام في وسط المدينة.'],
      ['rebuttal', '/rɪˈbʌt.əl/', 'noun', 'دحض / تفنيد لحجة الخصم', 'Her statistical rebuttal dismantled the claim within sixty seconds.', 'فكّك تفنيدها الإحصائي ذلك الادعاء في غضون ستين ثانية.'],
      ['albeit', '/ɔːlˈbiː.ɪt/', 'conjunction', 'وإن كان / ولو بقدر (قبل صفة أو شبه جملة)', 'Inflation cooled last quarter, albeit more slowly than households hoped.', 'تباطأ التضخم الربع الماضي وإن كان بوتيرة أبطأ مما أملت الأسر.'],
      ['conversely', '/ˈkɒn.vɜːs.li/', 'adverb', 'وعلى النقيض من ذلك', 'Dense neighborhoods support walkable shops; conversely, sprawl deepens car dependency.', 'تدعم الأحياء الكثيفة المتاجر القريبة، وعلى النقيض يعمّق التمدد العمراني الاعتماد على السيارات.'],
      ['by the same token', '/baɪ ðə seɪm ˈtəʊ.kən/', 'discourse marker', 'وبالمنطق ذاته / وبالمثل', 'Freelancers enjoy schedule freedom; by the same token, they carry full income uncertainty.', 'يتمتع المستقلون بحرية الجدول، وبالمنطق ذاته يتحملون تقلب الدخل كاملاً.'],
      ['nuanced', '/ˈnjuː.ɑːnst/', 'adjective', 'دقيق / متوازن يراعي التفاصيل الدقيقة', 'Complex housing shortages demand a nuanced policy rather than slogans.', 'تتطلب أزمات الإسكان المعقدة سياسة متوازنة ودقيقة لا شعارات.'],
      ['premise', '/ˈprem.ɪs/', 'noun', 'فرضية أساسية / مقدمة منطقية', 'The entire proposal rests on the flawed premise that energy demand will fall.', 'يرتكز المقترح بأكمله على فرضية خاطئة مفادها أن الطلب على الطاقة سينخفض.'],
      ['tenuous', '/ˈten.ju.əs/', 'adjective', 'واهٍ / ضعيف الترابط', 'The link between screen brightness and productivity proved tenuous at best.', 'تبيّن أن الصلة بين سطوع الشاشة والإنتاجية واهية في أحسن الأحوال.'],
      ['substantiate', '/səbˈstæn.ʃi.eɪt/', 'verb', 'يدعم بالدليل / يثبت بالأرقام', 'Panelists were asked to substantiate their forecasts with regional figures.', 'طُلب من المشاركين دعم توقعاتهم بأرقام إقليمية.'],
      ['notwithstanding', '/ˌnɒt.wɪðˈstæn.dɪŋ/', 'preposition', 'على الرغم من / بغض النظر عن', 'Notwithstanding initial opposition, the four-day trial boosted output by nine percent.', 'على الرغم من المعارضة الأولية، عززت تجربة الأيام الأربعة الإنتاجية بنسبة تسعة بالمئة.'],
    ],
    dialogue: [
      ['Moderator', 'Should major cities ban private cars from historic centers entirely? Dr. Sherif, your opening view?'],
      ['Dr. Sherif', 'Admittedly, shopkeepers worry about delivery access; nevertheless, pedestrianized squares consistently boost footfall and café revenue.'],
      ['Lina', 'I concede that air quality improves, albeit primarily in narrow heritage zones. Conversely, without reliable peripheral rail, banning cars punishes outer-ring workers.'],
      ['Dr. Sherif', 'That rebuttal rests on the premise that cities ban cars first and build transit later. By the same token, delaying pedestrian zones indefinitely preserves toxic air.'],
      ['Moderator', 'Both speakers highlight why a nuanced timeline—phasing in transit alongside restrictions—is essential.'],
    ],
    listeningContextAr:
      'مناظرة إذاعية بين الدكتور شريف ولينا حول حظر السيارات الخاصة في المراكز التاريخية للمدن الكبرى، وكيفية الموازنة بين البيئة واحتياجات العاملين.',
    listeningQ: {
      question: 'What flaw does Dr. Sherif identify in Lina’s rebuttal?',
      options: [
        'She failed to mention air quality in heritage zones.',
        'She assumes car bans must happen before public transit is improved.',
        'She opposes pedestrianized squares for shopkeepers.',
        'She refuses to accept a phased implementation timeline.',
      ],
      correct: 1,
      explanation: 'Dr. Sherif replies that her rebuttal rests on the premise that cities ban cars first and build transit later.',
    },
    readingParagraphs: [
      'What separates a memorable debater from a loud partisan is not stubbornness, but disciplined structure. Rather than dismissing an opponent’s evidence outright, skilled speakers concede legitimate concerns early. Opening a point with "Granted, automation displaces routine roles" demonstrates fairness and lowers listener defenses. Once credibility is established, a crisp pivot—"nevertheless, targeted retraining consistently generates higher-wage sectors"—carries far greater persuasive weight than flat denial.',
      'Equally vital is testing the underlying premise of any rival argument. When an opponent presents a tenuous correlation without hard data, a focused rebuttal asks them to substantiate the claim rather than attacking their motives. High-level discourse markers sharpen these logical turns effortlessly: "conversely" clarifies opposite consequences, "by the same token" exposes double standards, and "albeit" qualifies a success honestly without surrendering the thesis. Notwithstanding sharp disagreements, nuanced argumentation elevates public debate from partisan noise into genuine, collaborative problem-solving across divided communities.',
    ],
    readingQ: {
      question: 'Why does the passage recommend conceding a valid point early in a debate?',
      options: [
        'It confuses the opponent into abandoning their main thesis.',
        'It builds credibility and makes listeners more receptive to your counter-argument.',
        'It eliminates the need to substantiate your own data.',
        'It allows speakers to avoid using formal discourse markers.',
      ],
      correct: 1,
      explanation: 'The first paragraph states that conceding legitimate concerns demonstrates fairness, lowers defenses, and gives the subsequent pivot greater persuasive weight.',
    },
    speakingScenarioAr:
      'تشارك في مناظرة طلابية أو مهنية حول ما إذا كان ينبغي تطبيق أسبوع عمل من أربعة أيام في جميع الشركات.',
    speakingPromptEn:
      'Deliver a 60-second structured debate argument for or against a mandatory four-day workweek. Concede one rival point first, then pivot using at least three B2 discourse markers (e.g., Admittedly, nevertheless, conversely, albeit, by the same token).',
    speakingPromptAr:
      'قدّم مداخلة مناظرة منظمة مدتها 60 ثانية مؤيدة أو معارضة لأسبوع العمل ذي الأربعة أيام، مسلّماً بنقطة للطرف الآخر أولاً ثم مستدركاً بثلاثة روابط خطابية متقدمة على الأقل.',
    writingType: 'persuasive debate essay',
    writingPromptEn:
      'Write a persuasive debate argument (175–220 words) taking a nuanced stance on whether smartphones should be banned in secondary schools. Concede a counter-argument and incorporate at least four target vocabulary items.',
    writingPromptAr:
      'اكتب حجة مناظرة مقنعة (175-220 كلمة) تتبنى موقفاً متوازناً حول حظر الهواتف الذكية في المدارس الثانوية، مع التسليم بنقطة مقابلة وتوظيف أربع مفردات من الدرس على الأقل.',
    writingModel:
      'Whether secondary schools should enforce daytime smartphone bans has sparked fierce debate among educators and parents alike. Admittedly, families raise an understandable concern regarding emergency communication during afternoon commutes; moreover, defenders often argue that digital devices foster self-regulation. I gladly concede that technology literacy belongs in modern curricula, albeit within structured computer labs rather than unsupervised pockets.\n\nNevertheless, the claim that teenagers naturally resist algorithmically engineered notifications rests on a tenuous premise. Classroom studies across Europe substantiate a clear link between phone-free school days and improved reading comprehension. Conversely, schools that rely solely on "silent mode" rules report constant micro-distractions that fragment adolescent attention spans and heighten social anxiety during breaks.\n\nBy the same token, a blanket ban should not leave parents anxious about safety. Simple lockable pouches kept on campus allow immediate access the moment classes conclude. Notwithstanding initial pushback from students during the first month, pilot schools report calmer hallways and richer face-to-face friendships. A nuanced policy—combining daytime device-free focus with dedicated digital-citizenship courses—delivers the strongest rebuttal to the false choice between innovation and concentration.',
  },

  // =========================================================================
  // DAY 101 — Challenging Assumptions & Diplomatic Disagreement
  // =========================================================================
  {
    day: 101,
    phase: 4,
    cefr: 'B2',
    title: 'Challenging Assumptions & Diplomatic Disagreement',
    titleAr: 'تفنيد الافتراضات والخلاف الدبلوماسي اللبق',
    theme: 'Boardroom Diplomacy & Constructive Pushback',
    grammarTitle: 'Softeners, Hedging Clauses & Negative Questions for Tactful Pushback',
    grammarTitleAr: 'عبارات التخفيف والتحفظ والأسئلة المنفية للاعتراض اللبق',
    grammarFormula: 'While I see your point... | Wouldn’t it be fairer to say that...? | I’m not entirely convinced that... | With respect, I wonder whether...',
    grammarEn:
      'Direct disagreement ("You are wrong") shuts down collaboration in English-speaking workplaces. Instead, B2 speakers use softening frames: tentative verbs ("tend to", "appear to"), adverbial hedges ("entirely", "necessarily", "quite"), and negative interrogatives ("Wouldn’t that risk...?", "Don’t you think that...?") to challenge an assumption while keeping rapport intact.',
    grammarAr:
      'الاعتراض المباشر الحاد (You are wrong) يغلق باب التعاون في بيئات العمل الإنجليزية. بدلاً منه، يستخدم متقنو مستوى B2 قوالب تخفيف مهذبة مثل الأفعال التحفظية (tend to / appear to)، وظروف التلطيف (not entirely / not necessarily)، والأسئلة المنفية اللطيفة (Wouldn’t that risk...?) لمساءلة الافتراضات مع الحفاظ على الود والاحترام.',
    mistakeWrong: 'You are completely wrong; cutting training will definitely destroy our retention.',
    mistakeRight: 'I see the short-term savings, yet I’m not entirely convinced cutting training won’t hurt retention.',
    mistakeTipAr:
      'نقل أسلوب الجزم القاطع حرفياً إلى الإنجليزية يبدو عدائياً في الاجتماعات الدولية؛ استبدل الصيغ القاطعة بـ not entirely convinced أو I’m inclined to question whether مع الإقرار أولاً بزاوية نظر المتحدث.',
    grammarDrills: {
      mcqPrompt: '_____ that relying on a single regional distributor exposes us to avoidable supply bottlenecks?',
      mcqOptions: [
        'Wouldn’t you agree',
        'Are you wrong',
        'Do you fail to see',
        'Won’t you command',
      ],
      mcqCorrect: 0,
      mcqExplainAr:
        'السؤال المنفي اللطيف Wouldn’t you agree that...? يُعدّ أداة دبلوماسية مثالية لإثارة اعتراض أو اختبار افتراض دون صدام.',
      fillBefore: 'While I appreciate the urgency of the campaign, I’m not ',
      fillAfter: ' convinced that discounting our flagship tier is the right lever.',
      fillAnswer: 'entirely',
      fillHint: 'softening adverb before "convinced" (e...)',
      builderSentence: 'With respect I wonder whether our survey truly reflects the views of rural customers.',
      builderAr: 'مع كامل الاحترام، أتساءل عمّا إذا كان استطلاعنا يعكس حقاً آراء العملاء في المناطق الريفية.',
    },
    vocab: [
      ['tactful', '/ˈtækt.fəl/', 'adjective', 'لبق / دبلوماسي في اختيار كلماته', 'A tactful objection keeps senior stakeholders open to revising a flawed plan.', 'الاعتراض اللبق يبقي كبار أصحاب المصلحة منفتحين على تعديل خطة معيبة.'],
      ['devil’s advocate', '/ˌdev.əlz ˈæd.və.kət/', 'noun phrase', 'محامي الشيطان (طرح رأي معاكس لاختبار الفكرة)', 'Let me play devil’s advocate for a moment and test our pricing model.', 'دعني ألعب دور محامي الشيطان لحظة لاختبار نموذج التسعير لدينا.'],
      ['oversimplify', '/ˌəʊ.vəˈsɪm.plɪ.faɪ/', 'verb', 'يبسّط بشكل مخلّ', 'Blaming low sales solely on marketing tends to oversimplify product gaps.', 'إلقاء اللوم في انخفاض المبيعات على التسويق وحده يبسّط فجوات المنتج بشكل مخلّ.'],
      ['pushback', '/ˈpʊʃ.bæk/', 'noun', 'معارضة / اعتراض مهني', 'Constructive pushback from engineers saved us from an unstable rollout.', 'أنقذنا الاعتراض البنّاء من المهندسين من إطلاق غير مستقر.'],
      ['blind spot', '/ˈblaɪnd spɒt/', 'noun phrase', 'نقطة عمياء / جانب غافل عنه', 'Homogeneous committees often share the same strategic blind spot.', 'غالباً ما تشترك اللجان المتجانسة في النقطة العمياء الاستراتيجية ذاتها.'],
      ['beg to differ', '/beɡ tuː ˈdɪf.ər/', 'idiom', 'أختلف معك بأدب', 'I admire the creative direction, though I beg to differ on the launch date.', 'أعجب بالتوجه الإبداعي، غير أنني أختلف بأدب بشأن موعد الإطلاق.'],
      ['caveat', '/ˈkæv.i.æt/', 'noun', 'تحفظ / شرط احترازي', 'I support the expansion, with one crucial caveat regarding staffing levels.', 'أدعم التوسع مع تحفظ جوهري واحد يتعلق بمستويات التوظيف.'],
      ['rapport', '/ræpˈɔːr/', 'noun', 'ألفة / انسجام مهني', 'Maintaining rapport during heated negotiations requires calm body language.', 'يتطلب الحفاظ على الألفة أثناء المفاوضات الساخنة لغة جسد هادئة.'],
      ['untenable', '/ʌnˈten.ə.bəl/', 'adjective', 'غير قابل للاستمرار أو الدفاع عنه', 'Continuing manual invoicing at this volume has become operationally untenable.', 'أصبح الاستمرار في الفوترة اليدوية بهذا الحجم غير قابل للاستمرار تشغيلياً.'],
      ['diplomatic', '/ˌdɪp.ləˈmæt.ɪk/', 'adjective', 'دبلوماسي / متزن', 'She offered a diplomatic way to pause the contract without offending the partner.', 'قدّمت طريقة دبلوماسية لتجميد العقد دون الإساءة للشريك.'],
    ],
    dialogue: [
      ['Walid', 'Given last quarter’s spike, I propose we double our paid-ad spend immediately and freeze customer-support hiring.'],
      ['Soha', 'I see why the revenue jump is encouraging, Walid. If I may play devil’s advocate, though, wouldn’t freezing support risk undermining the exact loyalty driving renewals?'],
      ['Walid', 'Fair question, yet our automated chatbot handles eighty percent of inquiries now.'],
      ['Soha', 'I beg to differ slightly on that figure—with respect, it may oversimplify complex enterprise tickets. That’s a blind spot we shouldn’t ignore.'],
      ['Walid', 'Good catch. I appreciate the tactful pushback; let’s add a staffing caveat before finalizing the budget.'],
    ],
    listeningContextAr:
      'يناقش وليد وسهى ميزانية الربع القادم؛ يقترح وليد تجميد توظيف دعم العملاء لمضاعفة الإعلانات، فتعترض سهى بأسلوب دبلوماسي مدروس.',
    listeningQ: {
      question: 'How does Soha challenge Walid’s claim about the automated chatbot?',
      options: [
        'She bluntly tells him his numbers are fabricated.',
        'She politely disagrees and suggests the statistic oversimplifies complex enterprise issues.',
        'She threatens to resign unless support hiring is doubled.',
        'She agrees to freeze support hiring immediately without caveats.',
      ],
      correct: 1,
      explanation: 'Soha uses "I beg to differ slightly" and "with respect, it may oversimplify complex enterprise tickets" to challenge the assumption diplomatically.',
    },
    readingParagraphs: [
      'High-performing teams do not succeed because everyone agrees on every detail; they succeed because colleagues know how to voice candid pushback without eroding rapport. When an ambitious strategy gains rapid momentum, unspoken groupthink can easily conceal a serious blind spot. Yet interrupting a presenter with flat contradiction rarely changes minds—it triggers defensiveness instead. A tactful challenger separates the person from the hypothesis, signaling genuine respect before probing whether a core assumption might oversimplify messy operational realities.',
      'Linguistic framing makes this balance possible. Opening a critique with "Let me play devil’s advocate" invites curiosity rather than hostility, while adding a clear caveat—"I back the pilot, provided regional managers review workloads"—turns opposition into joint problem-solving. Even when a proposal looks financially untenable, diplomatic language such as "I beg to differ on the timeline" or "Wouldn’t it be safer to test phase one first?" preserves mutual trust and leads to far sturdier collective decisions.',
    ],
    readingQ: {
      question: 'Why does the author suggest separating the person from the hypothesis during disagreements?',
      options: [
        'Because flat contradiction triggers defensiveness rather than productive revision.',
        'Because groupthink only occurs in small teams.',
        'Because caveats prevent teams from launching pilot projects.',
        'Because managers dislike hearing any questions during presentations.',
      ],
      correct: 0,
      explanation: 'The first paragraph notes that flat contradiction triggers defensiveness, whereas a tactful challenger preserves rapport while probing assumptions.',
    },
    speakingScenarioAr:
      'يقترح مديرك إلغاء العمل الهجين والعودة الكاملة للمكتب خمسة أيام أسبوعياً بدءاً من الشهر المقبل؛ تعبر عن اعتراضك بلباقة وتقترح بديلاً وسطاً.',
    speakingPromptEn:
      'Diplomatically challenge a proposal to eliminate hybrid work overnight. Acknowledge one valid concern, question an underlying assumption using a hedge or negative question, and propose a caveat or compromise.',
    speakingPromptAr:
      'اعترض بلباقة ودبلوماسية على مقترح إلغاء العمل الهجين فجأة، مع الإقرار بجانب وجيه، ومساءلة افتراض أساسي، واقتراح حل وسط.',
    writingType: 'diplomatic stakeholder email',
    writingPromptEn:
      'Write a diplomatic email (170–220 words) to a senior director politely pushing back against a plan to replace live onboarding workshops with pre-recorded videos alone. Include hedging structures and at least four target vocabulary words.',
    writingPromptAr:
      'اكتب بريداً إلكترونياً دبلوماسياً (170-220 كلمة) لمدير تنفيذي تعترض فيه بأدب على خطة استبدال ورش التدريب الحية بمقاطع مسجلة فقط، مع استخدام عبارات التخفيف وأربع مفردات من الدرس على الأقل.',
    writingModel:
      'Subject: Thoughts on the Proposed Onboarding Format Transition\n\nDear Khaled,\n\nThank you for sharing the Q4 cost-efficiency brief earlier today. I completely understand the rationale for reducing recurring facilitator travel, and pre-recorded modules clearly offer useful consistency for routine software walkthroughs.\n\nIf I may offer a brief caveat, however, I am not entirely convinced that removing live onboarding workshops altogether will deliver the net savings projected. To play devil’s advocate for a moment, wouldn’t relying exclusively on passive videos risk creating a blind spot around client-specific workflow questions? In past cohorts, real-time Q&A prevented roughly thirty percent of first-month escalation tickets. While automated tutorials handle basic navigation well, I beg to differ on the assumption that enterprise buyers absorb compliance procedures just as effectively without human interaction—that model may slightly oversimplify how complex accounts actually deploy our platform.\n\nI certainly do not suggest keeping an untenable travel budget. Rather, I wonder whether a hybrid compromise—combining concise video primers with one live virtual clinic per account—might preserve strong client rapport while still cutting costs by half. I appreciate your openness to constructive pushback and would gladly model both scenarios ahead of Thursday’s meeting.\n\nBest regards,\nYasmine',
  },

  // =========================================================================
  // DAY 102 — Executive Summaries & Data Commentary
  // =========================================================================
  {
    day: 102,
    phase: 4,
    cefr: 'B2',
    title: 'Executive Summaries & Data Commentary',
    titleAr: 'الملخصات التنفيذية والتعليق الاحترافي على البيانات',
    theme: 'Business Intelligence, Trends & Visual Analytics',
    grammarTitle: 'Prepositions of Change, Participle Clauses & Fractional Quantifiers',
    grammarTitleAr: 'حروف الجر مع التغيرات الرقمية والجمل الوصفية المختصرة للبيانات',
    grammarFormula: 'rise/fall BY [amount] | FROM [X] TO [Y] | peak AT [value] | stand AT [figure] | ..., accounting for / outpacing / widening...',
    grammarEn:
      'Describing charts accurately requires exact prepositions: use "by" for the margin of change ("rose by 14%"), "to" for the endpoint ("rose to 64%"), and "at" for static figures or peaks ("peaked at $4.2M", "stood at 18%"). Pair crisp numbers with participle clauses ("accounting for nearly a third of revenue", "outpacing domestic demand") to synthesize trends like an executive analyst.',
    grammarAr:
      'يتطلب التعليق الدقيق على الرسوم البيانية حروف جر محددة: نستخدم by لمقدار التغير (ارتفع بنسبة 14%)، وto للقيمة النهائية (ارتفع إلى 64%)، وat للقيم الثابتة والذروة (بلغ ذروته عند 4.2 مليون). كما ندمج جمل اسم الفاعل (accounting for / outpacing) لاختصار التحليل بأسلوب تنفيذي رفيع.',
    mistakeWrong: 'Export revenue increased with 18% in Q2, peaking to $6.4 million.',
    mistakeRight: 'Export revenue increased by 18% in Q2, peaking at $6.4 million.',
    mistakeTipAr:
      'من أكثر الأخطاء شيوعاً ترجمة «بنسبة 18%» بـ with 18% أو «بلغ ذروته عند» بـ peaking to؛ الصحيح دائماً هو increased by 18% و peaking at $6.4 million.',
    grammarDrills: {
      mcqPrompt: 'Renewable electricity generation surged _____ 22% last year, _____ nearly two-fifths of total grid supply.',
      mcqOptions: [
        'with / accounted for',
        'by / accounting for',
        'to / accounts for',
        'at / account for',
      ],
      mcqCorrect: 1,
      mcqExplainAr:
        'نستخدم by مع مقدار الزيادة (22%) ثم اسم الفاعل accounting for لبيان الحصة الناتجة من الإجمالي.',
      fillBefore: 'After steady winter growth, mobile checkout conversion finally peaked ',
      fillAfter: ' 4.8% in early April before leveling off.',
      fillAnswer: 'at',
      fillHint: 'preposition used with "peak" and static figures',
      builderSentence: 'Subscription renewals climbed sharply outpacing new customer acquisitions across every European market.',
      builderAr: 'ارتفعت تجديدات الاشتراكات بحدة، متجاوزةً وتيرة اكتساب العملاء الجدد في كل سوق أوروبي.',
    },
    vocab: [
      ['plateau', '/ˈplæt.əʊ/', 'verb / noun', 'يستقر عند مستوى ثابت بعد صعود / مرحلة استقرار', 'After rapid early adoption, podcast listenership began to plateau in autumn.', 'بعد التبني السريع في البداية، بدأ الاستماع للبودكاست يستقر عند مستوى ثابت في الخريف.'],
      ['outpace', '/ˌaʊtˈpeɪs/', 'verb', 'يتجاوز في السرعة أو النمو', 'Regional parcel demand continues to outpace warehouse capacity.', 'يواصل الطلب الإقليمي على الطرود تجاوز سعة المستودعات.'],
      ['fluctuate', '/ˈflʌk.tʃu.eɪt/', 'verb', 'يتذبذب / يتقلب صعوداً وهبوطاً', 'Freight rates fluctuate sharply depending on seasonal port congestion.', 'تتذبذب أسعار الشحن بحدة تبعاً للازدحام الموسمي للموانئ.'],
      ['outlier', '/ˈaʊt.laɪ.ər/', 'noun', 'قيمة شاذة / استثناء خارج النمط العام', 'Removing one bulk government order as an outlier clarified the true retail trend.', 'أوضح استبعاد طلب حكومي ضخم كقيمة شاذة الاتجاه الحقيقي للتجزئة.'],
      ['disparity', '/dɪˈspær.ə.ti/', 'noun', 'تفاوت / فجوة واضحة', 'The dashboard exposed a stark disparity between urban and rural broadband speeds.', 'كشفت لوحة البيانات عن تفاوت صارخ بين سرعات الإنترنت في المدن والريف.'],
      ['marginally', '/ˈmɑː.dʒɪ.nəl.i/', 'adverb', 'بشكل هامشي / طفيف جداً', 'Operating expenses edged up only marginally despite higher utility tariffs.', 'ارتفعت النفقات التشغيلية بشكل هامشي فقط رغم زيادة تعريفات المرافق.'],
      ['correlate', '/ˈkɒr.ə.leɪt/', 'verb', 'يرتبط إحصائياً بـ', 'Faster checkout load times strongly correlate with lower cart abandonment.', 'يرتبط التحميل الأسرع لصفحة الدفع ارتباطاً قوياً بانخفاض هجر سلة التسوق.'],
      ['bottom line', '/ˌbɒt.əm ˈlaɪn/', 'noun phrase', 'صافي الربح / الخلاصة الجوهرية', 'Streamlining packaging boosted the bottom line by $1.3 million annually.', 'عزز تبسيط التغليف صافي الربح بمقدار 1.3 مليون دولار سنوياً.'],
      ['granular', '/ˈɡræn.jʊ.lər/', 'adjective', 'تفصيلي دقيق / على مستوى الجزئيات', 'Open with the executive summary before presenting granular regional tables.', 'ابدأ بالملخص التنفيذي قبل عرض الجداول الإقليمية التفصيلية الدقيقة.'],
      ['benchmark', '/ˈbentʃ.mɑːk/', 'noun / verb', 'معيار مرجعي / يقيس مقارنةً بمعيار', 'Our net retention rate now exceeds the industry benchmark by six points.', 'يتجاوز معدل الاحتفاظ الصافي لدينا الآن المعيار المرجعي للقطاع بست نقاط.'],
    ],
    dialogue: [
      ['Hani', 'Before the CEO joins, what’s the headline takeaway from the Q3 regional dashboard?'],
      ['Reem', 'Overall revenue rose by 16%, peaking at $9.4 million in August, with subscription renewals accounting for sixty percent of the gain.'],
      ['Hani', 'Impressive. Did every region follow the same upward curve?'],
      ['Reem', 'Not quite—there’s a clear disparity. Gulf enterprise accounts outpaced our annual benchmark, whereas southern retail sales began to plateau in September.'],
      ['Hani', 'Got it. And since shipping costs fluctuated only marginally, the net effect on our bottom line should please the board.'],
    ],
    listeningContextAr:
      'يستعرض هاني وريم أبرز نتائج لوحة الأداء للربع الثالث قبل دخول الرئيس التنفيذي لاجتماع مجلس الإدارة.',
    listeningQ: {
      question: 'Which performance disparity does Reem highlight in the Q3 data?',
      options: [
        'Shipping costs rose faster than subscription renewals.',
        'Gulf enterprise accounts beat the benchmark while southern retail sales leveled off.',
        'August revenue fell below the company’s annual target.',
        'One outlier order distorted sixty percent of total sales.',
      ],
      correct: 1,
      explanation: 'Reem contrasts Gulf enterprise accounts (which outpaced the benchmark) with southern retail sales (which began to plateau in September).',
    },
    readingParagraphs: [
      'Busy executives seldom have time to decode dense spreadsheets; they rely on concise data commentary to turn raw columns into strategic action. An effective executive summary opens with the bottom line before descending into granular evidence. Instead of listing twelve monthly figures mechanically, skilled analysts highlight turning points: where demand began to plateau, which product segment outpaced the sector benchmark, and whether an unusual spike represents genuine momentum or a one-time outlier.',
      'Precision in scale matters just as much as brevity. Describing a 0.4% dip as a "collapse" erodes trust, whereas noting that margins narrowed only marginally signals analytical discipline. Equally important is separating association from proof: two metrics may correlate closely on a chart without one directly causing the other. When analysts explain why regional outcomes fluctuate and pinpoint any structural disparity clearly, decision-makers can reallocate capital swiftly rather than debating what the graphs actually mean.',
    ],
    readingQ: {
      question: 'Why does the passage advise against describing a 0.4% dip as a "collapse"?',
      options: [
        'Because executives prefer reading raw spreadsheets instead of summaries.',
        'Because exaggerated wording undermines analytical credibility.',
        'Because small changes always turn out to be statistical outliers.',
        'Because margins never fluctuate during a fiscal quarter.',
      ],
      correct: 1,
      explanation: 'The second paragraph notes that exaggerating tiny dips erodes trust, while accurate modifiers like "marginally" show analytical discipline.',
    },
    speakingScenarioAr:
      'تقدم ملخصاً تنفيذياً شفهياً مدته دقيقة واحدة حول أداء تطبيقك في النصف الأول من العام، مع توضيح النمو والفجوات والنتيجة النهائية.',
    speakingPromptEn:
      'Deliver a 60-second executive data briefing summarizing two positive metrics, one disparity or plateau, and one recommendation. Use exact prepositions (by, to, at) and at least three target words.',
    speakingPromptAr:
      'قدّم موجزاً تنفيذياً شفهياً مدته 60 ثانية يلخص مؤشرين إيجابيين وتفاوتاً أو استقراراً واحداً وتوصية، باستخدام حروف الجر الرقمية الدقيقة وثلاث مفردات من الدرس على الأقل.',
    writingType: 'executive summary',
    writingPromptEn:
      'Write an executive summary (170–220 words) analyzing a company’s H1 digital sales report: mobile sales grew by 28% to $12.6M, desktop traffic plateaued, and customer-acquisition costs rose marginally. Include precise data prepositions and at least four target words.',
    writingPromptAr:
      'اكتب ملخصاً تنفيذياً (170-220 كلمة) يحلل تقرير المبيعات الرقمية للنصف الأول: نمت مبيعات الهاتف 28% إلى 12.6 مليون دولار، واستقر زوار الحاسوب، وارتفعت تكلفة الاستحواذ هامشياً. استخدم حروف الجر الرقمية وأربع مفردات من الدرس على الأقل.',
    writingModel:
      'EXECUTIVE SUMMARY — H1 DIGITAL PERFORMANCE\n\nBottom line: First-half digital revenue rose by 21% year over year to $19.4 million, comfortably outpacing our internal benchmark of 15% growth. Mobile commerce served as the primary growth engine, surging by 28% to $12.6 million and accounting for nearly two-thirds of total online orders.\n\nChannel performance, however, revealed a pronounced disparity. While mobile conversion peaked at 4.9% in May following the redesigned checkout flow, desktop traffic began to plateau in March and stood at roughly 310,000 monthly visits through June. Removing a single wholesale corporate order in April—which acted as a temporary outlier—desktop revenue actually edged down marginally by 1.2%. Encouragingly, page-speed improvements appeared to correlate closely with higher repeat purchases across all smartphone tiers.\n\nOn the cost side, paid-search rates continued to fluctuate during holiday weeks, yet overall acquisition expenses rose only marginally by 2.5%, protecting net margins and lifting the quarterly bottom line by $1.8 million. Going into H2, leadership recommends shifting 20% of stagnant desktop display budgets toward mobile retention campaigns while auditing legacy desktop landing pages.',
  },

  // =========================================================================
  // DAY 103 — Writing Formal Analytical Reports
  // =========================================================================
  {
    day: 103,
    phase: 4,
    cefr: 'B2',
    title: 'Writing Formal Analytical Reports',
    titleAr: 'كتابة التقارير التحليلية الرسمية',
    theme: 'Institutional Audits, Findings & Evidence-Based Recommendations',
    grammarTitle: 'Impersonal Register, Section Cohesion & Hedged Conclusions',
    grammarTitleAr: 'الأسلوب غير الشخصي وترابط الأقسام وصياغة الاستنتاجات المتحفظة',
    grammarFormula: 'The purpose of this report is to... | Findings indicate that... | A notable shortcoming is... | It is therefore recommended that...',
    grammarEn:
      'Formal B2 analytical reports avoid contractions, conversational idioms, and emotional first-person opinions ("I think it’s terrible"). Instead, organize findings under clear headings (Introduction, Key Findings, Limitations/Challenges, Recommendations), use impersonal subjects ("The audit revealed...", "Survey data suggest..."), and hedge interpretations objectively ("appears to stem from", "indicates a likelihood of").',
    grammarAr:
      'تتجنب التقارير التحليلية الرسمية في مستوى B2 الاختصارات والتعبيرات العامية والآراء الشخصية الانفعالية. بدلاً من ذلك، تُنظَّم بعناوين واضحة (مقدمة، أبرز النتائج، التحديات، التوصيات)، وتعتمد على فواعل غير شخصية (أظهر التدقيق، تشير البيانات) واستنتاجات موضوعية متزنة.',
    mistakeWrong: 'In this report I’m gonna talk about why the library’s study rooms are super noisy and bad.',
    mistakeRight: 'This report examines acoustic shortcomings in the university library’s study rooms and outlines feasible remedies.',
    mistakeTipAr:
      'الخلط بين لغة المحادثة ولغة التقرير الرسمي يخصم درجات كبيرة في اختبارات B2؛ استبدل I’m gonna talk about و super noisy بصيغ موضوعية رسمية مثل This report examines و acoustic shortcomings.',
    grammarDrills: {
      mcqPrompt: 'Which opening sentence best suits a formal B2 analytical report submitted to a municipal council?',
      mcqOptions: [
        'Hey everyone, I want to tell you all about our messy bus schedules.',
        'The purpose of this report is to evaluate peak-hour bus reliability and propose targeted scheduling reforms.',
        'Basically, our buses are always late and commuters are super angry about it.',
        'I think this report will prove that the city council failed commuters badly.',
      ],
      mcqCorrect: 1,
      mcqExplainAr:
        'الصياغة الثانية موضوعية ورسمية وتحدد هدف التقرير بوضوح دون اختصارات أو لغة انفعالية.',
      fillBefore: 'Preliminary findings ',
      fillAfter: ' that prolonged evening delays stem primarily from bottlenecks at two central intersections.',
      fillAnswer: 'indicate',
      fillHint: 'formal reporting verb meaning "show/suggest" (i...)',
      builderSentence: 'Based on these empirical findings the committee recommends phasing out paper permits next autumn.',
      builderAr: 'بناءً على هذه النتائج الميدانية، توصي اللجنة بالتخلص التدريجي من التصاريح الورقية الخريف المقبل.',
    },
    vocab: [
      ['scope', '/skəʊp/', 'noun', 'نطاق / حدود الدراسة أو التقرير', 'Evaluating off-campus housing fell outside the scope of this audit.', 'خرج تقييم السكن خارج الحرم الجامعي عن نطاق هذا التدقيق.'],
      ['methodology', '/ˌmeθ.əˈdɒl.ə.dʒi/', 'noun', 'منهجية البحث أو التقييم', 'The appendix details the sampling methodology used across twelve clinics.', 'يوضح الملحق منهجية أخذ العينات المستخدمة عبر اثنتي عشرة عيادة.'],
      ['shortcoming', '/ˈʃɔːtˌkʌm.ɪŋ/', 'noun', 'قصور / نقطة ضعف هيكلية', 'The primary shortcoming of the portal is its poor mobile readability.', 'القصور الرئيسي في البوابة الإلكترونية هو ضعف وضوحها على الهاتف المحمول.'],
      ['feasible', '/ˈfiː.zə.bəl/', 'adjective', 'ممكن عملياً / قابل للتنفيذ', 'Installing acoustic panels represents the most financially feasible upgrade.', 'يمثل تركيب الألواح الصوتية الترقية الأكثر قابلية للتنفيذ مالياً.'],
      ['empirical', '/ɪmˈpɪr.ɪ.kəl/', 'adjective', 'تجريبي / مستند إلى بيانات وملاحظة فعلية', 'Policy reforms should rest on empirical evidence rather than anecdote.', 'يجب أن تستند إصلاحات السياسات إلى أدلة ميدانية لا إلى روايات فردية.'],
      ['bottleneck', '/ˈbɒt.əl.nek/', 'noun', 'عنق زجاجة / نقطة اختناق تعيق التدفق', 'Manual document verification created a severe bottleneck at peak registration.', 'خلق التحقق اليدوي من الوثائق عنق زجاجة حاداً في ذروة التسجيل.'],
      ['remedy', '/ˈrem.ə.di/', 'noun / verb', 'علاج / حل تصحيحي / يعالج', 'The report proposes three low-cost remedies to cut patient wait times.', 'يقترح التقرير ثلاثة حلول تصحيحية منخفضة التكلفة لتقليص أوقات انتظار المرضى.'],
      ['deficiency', '/dɪˈfɪʃ.ən.si/', 'noun', 'نقص / عجز نوعي', 'Auditors flagged a critical deficiency in emergency lighting across Block C.', 'رصد المدققون نقصاً حرجاً في إضاءة الطوارئ في المبنى ج.'],
      ['subsequent', '/ˈsʌb.sɪ.kwənt/', 'adjective', 'لاحق / تالٍ', 'A subsequent review in October will measure whether response times improved.', 'ستقيس مراجعة لاحقة في أكتوبر ما إذا كانت أوقات الاستجابة قد تحسّنت.'],
      ['criterion', '/kraɪˈtɪə.ri.ən/', 'noun', 'معيار تقييم (الجمع: criteria)', 'Energy efficiency was weighted as the decisive criterion during vendor selection.', 'وُزنَت كفاءة الطاقة كمعيار حاسم أثناء اختيار المورد.'],
    ],
    dialogue: [
      ['Dr. Huda', 'I’ve reviewed your draft report on campus shuttle reliability, Bassem. The structure is strong, though the tone slips in section two.'],
      ['Bassem', 'Where exactly did it sound too informal?'],
      ['Dr. Huda', 'You wrote "students hate the terrible scheduling." In a formal report, reframe that objectively—for instance, "survey findings indicate widespread dissatisfaction with off-peak frequency."'],
      ['Bassem', 'That reads much cleaner. Should I also clarify that weekend routes fell outside our scope?'],
      ['Dr. Huda', 'Definitely. Defining your scope and methodology early ensures readers judge your feasible remedies against the right criteria.'],
    ],
    listeningContextAr:
      'تراجع الدكتورة هدى مسودة تقرير تحليلي رسمي أعدّه باسم حول موثوقية حافلات الحرم الجامعي وتوجهه لضبط الأسلوب الموضوعي.',
    listeningQ: {
      question: 'What specific revision does Dr. Huda recommend for section two of Bassem’s report?',
      options: [
        'Adding weekend shuttle routes to the methodology.',
        'Replacing emotional language with objective, impersonal reporting.',
        'Removing the recommendations section completely.',
        'Shortening the introduction to one sentence.',
      ],
      correct: 1,
      explanation: 'Dr. Huda asks him to replace "students hate the terrible scheduling" with objective phrasing like "survey findings indicate widespread dissatisfaction."',
    },
    readingParagraphs: [
      'A well-crafted formal report serves a clear institutional function: it equips busy decision-makers with verifiable, objective insight rather than personal commentary. Before presenting conclusions, an analyst must establish the report’s exact scope and outline its research methodology—explaining how interviews, logs, or field observations were systematically gathered. Grounding observations in empirical metrics transforms subjective complaints into actionable evidence. For instance, instead of labeling an admissions office "disorganized," a rigorous report pinpoints the exact bottleneck causing three-week processing delays.',
      'Equally important is balancing diagnosis with practical solutions. Listing every operational deficiency or structural shortcoming without evaluating realistic remedies leaves executives overwhelmed. Strong closing sections weigh proposed actions against transparent criteria—budget impact, staff capacity, and rollout speed—highlighting which interventions are immediately feasible. Finally, recommending a subsequent review six months after implementation signals institutional accountability and confirms whether the adopted measures actually resolved the underlying issue for everyday service users.',
    ],
    readingQ: {
      question: 'According to the passage, why should a strong report recommend a subsequent review?',
      options: [
        'To extend the consultant’s contract automatically.',
        'To demonstrate accountability and verify whether the chosen remedies worked.',
        'To replace the initial methodology section.',
        'To list additional shortcomings that were missed originally.',
      ],
      correct: 1,
      explanation: 'The final sentence explains that recommending a subsequent review signals accountability and confirms whether adopted measures resolved the issue.',
    },
    speakingScenarioAr:
      'تلخص شفهياً أمام عميد الكلية نتائج تقرير تحليلي أعددته حول مرافق المكتبة الجامعية وتقدم توصيتين عمليتين.',
    speakingPromptEn:
      'Present a concise 60-second formal briefing summarizing the scope, key shortcomings, and two feasible remedies from a campus or workplace facility report.',
    speakingPromptAr:
      'قدّم موجزاً رسمياً مدته 60 ثانية يلخص نطاق التقرير وأبرز نقاط القصور وحلّين عمليين قابلين للتنفيذ لتقرير عن مرافق جامعية أو مهنية.',
    writingType: 'formal report',
    writingPromptEn:
      'Write a structured formal analytical report (180–220 words) with clear section headings evaluating a public library’s digital services and recommending feasible improvements. Use impersonal style and at least four target words.',
    writingPromptAr:
      'اكتب تقريراً تحليلياً رسمياً منظماً بعناوين فرعية (180-220 كلمة) يقيّم الخدمات الرقمية لمكتبة عامة ويوصي بتحسينات عملية، بأسلوب غير شخصي وأربع مفردات من الدرس على الأقل.',
    writingModel:
      'REPORT ON MUNICIPAL LIBRARY DIGITAL SERVICES\n\nIntroduction\nThe purpose of this report is to evaluate user satisfaction with the Central Municipal Library’s online catalog and propose feasible upgrades. Within the scope of this assessment, our methodology combined usage logs from 4,200 active accounts with structured questionnaires completed by 180 patrons.\n\nKey Findings\nEmpirical usage data indicate strong demand for e-book lending, which grew significantly over the past year. Nevertheless, two notable shortcomings emerged. First, an outdated authentication gateway creates a recurring bottleneck during evening hours, causing frequent login timeouts. Second, respondents identified a clear deficiency in Arabic-English bilingual search filters, particularly on mobile screens.\n\nRecommendations\nWeighed against cost efficiency and accessibility as primary criteria, two remedies are recommended:\n1. Migrate user sign-in to a cloud-hosted authentication server to eliminate peak-hour bottlenecks.\n2. Introduce responsive bilingual search indexing and a brief onboarding video for senior patrons.\n\nConclusion\nImplementing these targeted upgrades within Q2 is financially feasible and directly addresses patron concerns. A subsequent usage audit six months post-launch is advised to verify sustained improvement.',
  },

  // =========================================================================
  // DAY 104 — Writing Strategic Proposals & Action Plans
  // =========================================================================
  {
    day: 104,
    phase: 4,
    cefr: 'B2',
    title: 'Writing Strategic Proposals & Action Plans',
    titleAr: 'كتابة المقترحات الاستراتيجية وخطط العمل التنفيذية',
    theme: 'Grant Proposals, Project Roadmaps & Resource Allocation',
    grammarTitle: 'Persuasive Future Framing, Conditional Benefits & Parallel Action Lists',
    grammarTitleAr: 'صياغة المنافع المستقبلية الشرطية والتوازي النحوي في خطط العمل',
    grammarFormula: 'Should this proposal be approved, ... | By investing in X, [Org] will... | Phase 1: Verb... / Phase 2: Verb... (parallelism)',
    grammarEn:
      'Unlike an analytical report (which looks backward at findings), a B2 strategic proposal looks forward to persuade decision-makers to fund or approve an action plan. Use formal conditional inversion ("Should this initiative be approved, annual savings will exceed..."), value-focused cause-effect ("By consolidating vendors, the university stands to reduce..."), and strict grammatical parallelism across phased milestones.',
    grammarAr:
      'على عكس التقرير التحليلي الذي يرصد الواقع الماضي والحاضر، يتطلع المقترح الاستراتيجي للمستقبل لإقناع صناع القرار بتمويل خطة عمل. نستخدم فيه الشرط الرسمي المقلوب (Should this proposal be approved...)، وربط الاستثمار بالعائد (By investing in...)، والتوازي النحوي الصارم في خطوات التنفيذ.',
    mistakeWrong: 'Our action plan includes to hire two tutors, upgrading the lab, and that we launch workshops.',
    mistakeRight: 'Our action plan involves hiring two tutors, upgrading the lab, and launching weekly workshops.',
    mistakeTipAr:
      'كسر التوازي النحوي في القوائم (الخلط بين to + verb و verb-ing و that-clause) يضعف احترافية المقترحات الإنجليزية؛ وحّد الصيغة النحوية لجميع عناصر الخطة (hiring..., upgrading..., launching...).',
    grammarDrills: {
      mcqPrompt: '_____ this mentorship pilot be approved for autumn, first-year retention is projected to rise by twelve percent.',
      mcqOptions: [
        'Should',
        'Would',
        'Had',
        'Unless',
      ],
      mcqCorrect: 0,
      mcqExplainAr:
        'القلب الشرطي الرسمي للمستقبل المحتمل يبدأ بـ Should + الفاعل + المصدر (Should this pilot be approved = If this pilot is approved).',
      fillBefore: 'By automating invoice reconciliation, the finance department ',
      fillAfter: ' to save over forty staff hours every month.',
      fillAnswer: 'stands',
      fillHint: 'formal verb in the collocation "____ to save/gain/benefit"',
      builderSentence: 'The phased roadmap prioritizes auditing legacy systems training local coordinators and deploying solar lighting.',
      builderAr: 'تُعطي خارطة الطريق المرحلية الأولوية لتدقيق الأنظمة القديمة وتدريب المنسقين المحليين ونشر الإضاءة الشمسية.',
    },
    vocab: [
      ['viable', '/ˈvaɪ.ə.bəl/', 'adjective', 'قابل للحياة والاستمرار / مجدٍ عملياً', 'Community solar microgrids have become an economically viable option for small towns.', 'أصبحت شبكات الطاقة الشمسية المجتمعية خياراً مجدياً اقتصادياً للبلدات الصغيرة.'],
      ['allocate', '/ˈæl.ə.keɪt/', 'verb', 'يخصص (ميزانية أو موارد)', 'The council voted to allocate fifteen percent of grant funds to rural clinics.', 'صوّت المجلس على تخصيص خمسة عشر بالمئة من أموال المنحة للعيادات الريفية.'],
      ['deliverable', '/dɪˈlɪv.ər.ə.bəl/', 'noun', 'مُخرَج ملموس / نتيجة متفق على تسليمها', 'Every sprint concludes with a testable deliverable signed off by the client.', 'تنتهي كل دورة عمل بمخرج ملموس قابل للاختبار يوقّع عليه العميل.'],
      ['milestone', '/ˈmaɪl.stəʊn/', 'noun', 'محطة رئيسية / إنجاز مرحلي', 'Completing beta accessibility certification was our biggest Q2 milestone.', 'كان إتمام شهادة إتاحة النسخة التجريبية أكبر محطة رئيسية لنا في الربع الثاني.'],
      ['contingency', '/kənˈtɪn.dʒən.si/', 'noun', 'خطة طوارئ / احتياطي للمخاطر', 'Prudent project budgets include a ten-percent contingency reserve for supply delays.', 'تتضمن ميزانيات المشاريع الحكيمة احتياطي طوارئ بنسبة عشرة بالمئة لتأخيرات التوريد.'],
      ['scalable', '/ˈskeɪ.lə.bəl/', 'adjective', 'قابل للتوسع بمرونة', 'We designed a scalable training kit that works for ten or ten thousand staff.', 'صممنا حقيبة تدريبية قابلة للتوسع تصلح لعشرة موظفين أو لعشرة آلاف.'],
      ['stakeholder', '/ˈsteɪkˌhəʊl.dər/', 'noun', 'صاحب مصلحة / طرف معني بالمشروع', 'Early stakeholder consultations prevented costly zoning disputes later.', 'منعت المشاورات المبكرة مع أصحاب المصلحة نزاعات تخطيطية مكلفة لاحقاً.'],
      ['rollout', '/ˈrəʊl.aʊt/', 'noun', 'إطلاق تدريجي / طرح مرحلي', 'A phased rollout across three pilot branches minimized technical disruption.', 'قلل الطرح التدريجي عبر ثلاثة فروع تجريبية من الاضطراب التقني.'],
      ['return on investment', '/rɪˈtɜːn ɒn ɪnˈvest.mənt/', 'noun phrase', 'العائد على الاستثمار', 'Preventive maintenance delivers a measurable return on investment within eighteen months.', 'تحقق الصيانة الوقائية عائداً ملموساً على الاستثمار خلال ثمانية عشر شهراً.'],
      ['spearhead', '/ˈspɪə.hed/', 'verb', 'يقود / يتصدر تنفيذ مبادرة', 'A cross-departmental task force will spearhead the zero-paper transition.', 'ستقود فرقة عمل متعددة الإدارات مبادرة التحول إلى العمل بلا أوراق.'],
    ],
    dialogue: [
      ['Nasser', 'Do you think the executive board will actually fund our green-commute proposal?'],
      ['Ghada', 'They will if we frame it around measurable return on investment rather than goodwill alone.'],
      ['Nasser', 'Right—I added a phased rollout plan with clear quarterly deliverables and a modest contingency buffer.'],
      ['Ghada', 'Smart move. Make sure the summary opens cleanly: "Should this proposal be approved, the company stands to cut parking leases by thirty percent."'],
      ['Nasser', 'And I’ve already lined up HR and facilities to spearhead the pilot so key stakeholders feel invested from day one.'],
    ],
    listeningContextAr:
      'يضع ناصر وغادة اللمسات الأخيرة على مقترح استراتيجي لمبادرة تنقل صديق للبيئة للموظفين قبل عرضه على مجلس الإدارة.',
    listeningQ: {
      question: 'What does Ghada believe is crucial for winning the board’s funding approval?',
      options: [
        'Eliminating the contingency buffer to look cheaper.',
        'Emphasizing measurable return on investment alongside goodwill.',
        'Launching the program across all branches on day one.',
        'Keeping HR out of the pilot until funding is approved.',
      ],
      correct: 1,
      explanation: 'Ghada advises framing the proposal around measurable return on investment rather than goodwill alone.',
    },
    readingParagraphs: [
      'Even brilliant ideas frequently stall when presented as vague wish lists. Senior decision-makers rarely reject strong proposals out of indifference; instead, they hesitate whenever projected costs, realistic timelines, and clear accountability remain blurry. A persuasive strategic proposal immediately shows why the current status quo is costly, demonstrates that the proposed model is financially viable, and maps exactly how management will allocate staff and capital. Defining each concrete milestone and measurable deliverable reassures reviewers that funding will translate into visible progress rather than endless meetings.',
      'Equally decisive is anticipating risk honestly before critics raise it. Including a disciplined contingency reserve and proposing a scalable phased rollout prove that the authors think like experienced operators, not dreamers. When a document names who will spearhead implementation, details how each stakeholder benefits, and projects a credible return on investment over three quarters, saying yes becomes the lowest-risk decision in the executive room.',
    ],
    readingQ: {
      question: 'Why does including a contingency reserve strengthen a strategic proposal?',
      options: [
        'It guarantees that costs will never rise during implementation.',
        'It shows realistic operational foresight by anticipating risks proactively.',
        'It allows the team to skip defining quarterly milestones.',
        'It replaces the need to consult project stakeholders.',
      ],
      correct: 1,
      explanation: 'The second paragraph explains that a contingency reserve and phased rollout show the authors anticipate risks realistically like experienced operators.',
    },
    speakingScenarioAr:
      'تعرض شفهياً مقترحاً لإنشاء برنامج تدريب وتوجيه داخلي للشباب الجدد في شركتك أمام لجنة التمويل في 60 ثانية.',
    speakingPromptEn:
      'Pitch a 60-second strategic proposal for a workplace wellness or mentorship initiative. Include one formal conditional ("Should this proposal be approved..."), a phased rollout, and at least three target words.',
    speakingPromptAr:
      'اعرض مقترحاً استراتيجياً مدته 60 ثانية لمبادرة إرشاد مهني أو صحة وظيفية، متضمناً شرطاً رسمياً مقلوباً وخطة طرح مرحلية وثلاث مفردات من الدرس على الأقل.',
    writingType: 'strategic proposal',
    writingPromptEn:
      'Write a concise strategic proposal (180–225 words) with headings proposing a pilot bilingual customer-education hub for your company. Include "Should this proposal be approved...", parallel action steps, and at least four target vocabulary items.',
    writingPromptAr:
      'اكتب مقترحاً استراتيجياً موجزاً بعناوين فرعية (180-225 كلمة) يقترح إطلاق منصة تجريبية ثنائية اللغة لتعليم العملاء، متضمناً صيغة الشرط المقلوب وتوازياً نحوياً وأربع مفردات من الدرس على الأقل.',
    writingModel:
      'PROPOSAL: BILINGUAL CUSTOMER-EDUCATION HUB\n\nObjective\nSupport logs show that 42% of recurring inquiries stem from basic setup confusion among Arabic- and English-speaking clients. This proposal outlines a financially viable self-service education hub designed to lower ticket volume and accelerate client onboarding.\n\nPhased Action Plan\nA cross-functional team led by Customer Success will spearhead a twelve-week rollout across three milestones:\n- Phase 1 (Weeks 1–4): Auditing top support queries, scripting twenty concise tutorials, and securing stakeholder sign-off.\n- Phase 2 (Weeks 5–8): Recording interactive guides and launching a scalable pilot for fifty enterprise accounts.\n- Phase 3 (Weeks 9–12): Reviewing completion analytics, refining weak modules, and releasing the full portal publicly.\n\nBudget & Expected Impact\nWe request leadership to allocate $18,000 for studio production and localization, inclusive of a 10% contingency reserve. Each phase ties directly to a testable deliverable before subsequent funds unlock. Should this proposal be approved, the company stands to cut repetitive support hours by 30% within two quarters—delivering a rapid return on investment while noticeably elevating client satisfaction.',
  },

  // =========================================================================
  // DAY 105 — Register Switching: Formal Emails vs. Casual Slack/Messages
  // =========================================================================
  {
    day: 105,
    phase: 4,
    cefr: 'B2',
    title: 'Register Switching: Formal Emails vs. Casual Slack/Messages',
    titleAr: 'التنقل الذكي بين مستويات الرسمية: البريد الرسمي مقابل رسائل العمل اليومية',
    theme: 'Digital Workplace Etiquette & Audience Awareness',
    grammarTitle: 'Lexical & Syntactic Register Shifts (Latinate vs. Phrasal, Contractions & Ellipsis)',
    grammarTitleAr: 'التحول المعجمي والنحوي بين الأسلوب الرسمي والأسلوب العملي السريع',
    grammarFormula: 'Formal: Latinate verbs + full clauses + indirect requests | Casual chat: Phrasal verbs + contractions + crisp bullets',
    grammarEn:
      'True B2 fluency means matching tone to channel and audience. Formal external emails rely on Latinate verbs ("inquire", "expedite", "ascertain"), complete sentences, and indirect politeness ("I would be grateful if you could..."). Internal Slack/Teams messages prefer concise phrasal verbs ("check in", "speed up", "figure out"), contractions, and scannable action lines—friendly yet still respectful, never sloppy.',
    grammarAr:
      'الطلاقة الحقيقية في مستوى B2 تعني مطابقة النبرة للقناة والجمهور. يعتمد البريد الخارجي الرسمي على أفعال رسمية ذات أصل لاتيني وجمل مكتملة وطلبات غير مباشرة، بينما تفضل رسائل Slack أو Teams الداخلية الأفعال المركبة المختصرة والاختصارات والنقاط السريعة—بأسلوب ودي لكنه مهني ومنضبط.',
    mistakeWrong: 'Dear Mr. Henderson, Just pinging u ASAP!! Can u fix the invoice thx??',
    mistakeRight: 'Dear Mr. Henderson, I am writing to follow up on Invoice #408 and would appreciate an update at your earliest convenience.',
    mistakeTipAr:
      'استخدام اختصارات الدردشة (u / thx / !!) في بريد خارجي يضر بالصورة المهنية، وبالمقابل فإن كتابة رسالة Slack داخلية بعبارة "Kindly be advised that per my previous correspondence..." تبدو جامدة ومتكلفة.',
    grammarDrills: {
      mcqPrompt: 'Which message is the most appropriate internal Slack ping to a teammate you work with every day?',
      mcqOptions: [
        'Dear Madam, I hereby beseech you to furnish the Q2 slides forthwith.',
        'Hey Maya! Quick heads-up—could you drop the Q2 slide link here before 3 PM?',
        'Per my previous electronic mail, your tardiness regarding the slides is unacceptable.',
        'yo send slides now thx!!!',
      ],
      mcqCorrect: 1,
      mcqExplainAr:
        'الخيار الثاني يحقق التوازن المثالي لرسالة عمل داخلية: ودي، واضح، مختصر، ويحدد المطلوب والوقت بأدب.',
      fillBefore: 'Formal register prefers "expedite the shipment," whereas casual team chat naturally uses "speed ',
      fillAfter: ' the shipment."',
      fillAnswer: 'up',
      fillHint: 'particle forming the phrasal verb synonym of "expedite"',
      builderSentence: 'I would greatly appreciate your confirmation before we finalize the vendor contract tomorrow.',
      builderAr: 'سأقدّر كثيراً تأكيدكم قبل أن نضع اللمسات الأخيرة على عقد المورد غداً.',
    },
    vocab: [
      ['register', '/ˈredʒ.ɪ.stər/', 'noun', 'مستوى الرسمية اللغوية المناسب للسياق', 'Switching register effortlessly between board emails and team chats marks B2 fluency.', 'يمثل التنقل السلس في مستوى الرسمية بين رسائل الإدارة والدردشة علامة على طلاقة B2.'],
      ['expedite', '/ˈek.spə.daɪt/', 'verb', 'يُعجّل / يُسرّع إجراءً رسمياً', 'Could your customs broker expedite clearance for the medical samples?', 'هل يمكن لمخلّصكم الجمركي تسريع التخليص للعينات الطبية؟'],
      ['concise', '/kənˈsaɪs/', 'adjective', 'موجز ووافٍ دون حشو', 'Busy managers prefer concise bullet points over five-paragraph walls of text.', 'يفضل المديرون المشغولون النقاط الموجزة على نصوص مطوّلة من خمس فقرات.'],
      ['heads-up', '/ˌhedzˈʌp/', 'noun (informal)', 'تنبيه مسبق سريع', 'Just a quick heads-up: the staging server will reboot at 4 PM.', 'مجرد تنبيه سريع: سيعاد تشغيل الخادم التجريبي الساعة الرابعة مساءً.'],
      ['loop in', '/luːp ɪn/', 'phrasal verb', 'يُشرك شخصاً في المحادثة أو البريد', 'Let’s loop in legal before promising a custom privacy addendum.', 'دعنا نشرك الفريق القانوني قبل الوعد بملحق خصوصية مخصص.'],
      ['at your earliest convenience', '/æt jɔːr ˈɜː.li.ɪst kənˈviː.ni.əns/', 'formal phrase', 'في أقرب وقت يناسبكم', 'Please return the signed compliance sheet at your earliest convenience.', 'يرجى إعادة ورقة الامتثال الموقّعة في أقرب وقت يناسبكم.'],
      ['abrupt', '/əˈbrʌpt/', 'adjective', 'جاف / حاد ومقتضب بشكل غير لبق', 'One-word replies like "No" or "Fine" can feel unintentionally abrupt over chat.', 'قد تبدو الردود ذات الكلمة الواحدة مثل No أو Fine جافة بشكل غير مقصود عبر الدردشة.'],
      ['peruse', '/pəˈruːz/', 'verb (formal)', 'يطّلع بدقة / يقرأ بتأنٍّ', 'Please peruse the attached memorandum prior to Wednesday’s hearing.', 'يرجى الاطلاع بدقة على المذكرة المرفقة قبل جلسة الأربعاء.'],
      ['touch-and-go', '/ˌtʌtʃ.ənˈɡəʊ/', 'adjective (informal)', 'غير مضمون / على المحك', 'Getting the prototype ready by Friday is a bit touch-and-go right now.', 'تجهيز النموذج الأولي بحلول الجمعة أمر غير مضمون تماماً الآن.'],
      ['courteous', '/ˈkɜː.ti.əs/', 'adjective', 'مهذب / متأدب', 'Even brief chat messages should remain courteous under deadline pressure.', 'ينبغي أن تبقى حتى رسائل الدردشة القصيرة مهذبة تحت ضغط المواعيد.'],
    ],
    dialogue: [
      ['Nadia', 'Wait—don’t hit send on that client email yet! It still reads like a Slack thread.'],
      ['Fadi', 'Really? I thought keeping it casual sounded friendly and concise.'],
      ['Nadia', 'With our internal design channel, "quick heads-up, the timeline is touch-and-go" works great. With an external VP, though, that register sounds unprepared.'],
      ['Fadi', 'Good point. How would you rewrite it without sounding overly stiff or abrupt?'],
      ['Nadia', 'Try: "We wanted to inform you promptly that we are working to expedite the review and will loop in our engineering lead to confirm delivery at our earliest convenience."'],
    ],
    listeningContextAr:
      'تساعد نادية زميلها فادي على تعديل نبرة بريد إلكتروني موجه لنائب رئيس شركة عميلة، ليصبح أكثر ملاءمة للقناة الرسمية دون تكلف.',
    listeningQ: {
      question: 'Why does Nadia advise Fadi to rewrite his draft email?',
      options: [
        'Because the email contains inaccurate timeline dates.',
        'Because its casual chat register is inappropriate for an external senior client.',
        'Because she thinks external clients prefer abrupt one-word replies.',
        'Because he forgot to attach the engineering resume.',
      ],
      correct: 1,
      explanation: 'Nadia points out that phrases suitable for internal Slack ("heads-up", "touch-and-go") sound unprepared in an email to an external VP.',
    },
    readingParagraphs: [
      'Modern professionals switch digital communication channels dozens of times a day—moving seamlessly from a formal procurement email to a rapid-fire Slack thread within seconds. Mastering workplace register means recognizing that neither strict formality nor casual informality is inherently superior; effectiveness depends entirely on audience and context. Writing "Kindly peruse the enclosed appendix" in an active engineering chat feels painfully robotic, whereas emailing a prospective institutional partner "Hey, quick heads-up, things are touch-and-go" can undermine credibility immediately.',
      'Across every channel, however, two principles stay constant: clarity and courtesy. On instant messaging, concise updates save colleagues valuable time, yet stripping out basic warmth makes brief replies look abrupt or annoyed. Adding a simple courteous opener and clearly noting whom to loop in prevents unnecessary friction. In formal correspondence, choosing precise verbs like "expedite" and polite closers like "at your earliest convenience" conveys seasoned professionalism without drowning readers in stiff, archaic legal jargon.',
    ],
    readingQ: {
      question: 'What is the main message of the passage about workplace register?',
      options: [
        'Formal emails are always more effective than instant messaging.',
        'Appropriate tone depends on audience and channel, while clarity and courtesy matter everywhere.',
        'Archaic legal phrases should be used in engineering chat channels.',
        'Short chat replies should avoid polite openers to save time.',
      ],
      correct: 1,
      explanation: 'The passage stresses that neither register is universally better—channel and audience dictate tone, while clarity and courtesy remain constant.',
    },
    speakingScenarioAr:
      'تُدرّب موظفاً جديداً على كيفية صياغة نفس التحديث (تأخر تسليم ملف لمدة يوم) بطريقتين: مرة كرسالة سريعة لزميل على Slack ومرة كبريد رسمي للعميل.',
    speakingPromptEn:
      'Deliver the same one-day delay update twice aloud: first as a concise, courteous internal Slack message to a teammate, then as a polished formal email to an external client.',
    speakingPromptAr:
      'صُغ نفس التحديث (تأخير يوم واحد) شفهياً بطريقتين: أولاً كرسالة Slack موجزة ومهذبة لزميل، ثم كبريد إلكتروني رسمي مصقول لعميل خارجي.',
    writingType: 'dual-register workplace correspondence',
    writingPromptEn:
      'Write TWO versions of the same update (total 175–220 words): (1) a concise internal Slack message to your team about a 24-hour vendor delay, and (2) a formal email to the client explaining the same adjustment gracefully. Include at least four target words.',
    writingPromptAr:
      'اكتب نسختين لنفس التحديث (إجمالي 175-220 كلمة): (1) رسالة Slack داخلية موجزة للفريق حول تأخر مورد 24 ساعة، و(2) بريداً إلكترونياً رسمياً للعميل يشرح التعديل بلباقة. وظّف أربع مفردات من الدرس على الأقل.',
    writingModel:
      '1) Internal Slack Message (#launch-ops)\nHey team — quick heads-up on the print vendor. Getting the final packaging proof by noon looks a bit touch-and-go because their calibration press went offline this morning. I’m going to loop in Sara from procurement so we can speed up the backup run. Could design keep the bleed files handy just in case? Appreciate the fast turnaround—trying to keep this concise without sounding abrupt!\n\n2) Formal Client Email\nSubject: Updated Delivery Schedule — Q3 Packaging Proof\n\nDear Ms. Al-Harbi,\n\nI hope this message finds you well. I am writing to inform you promptly of a brief adjustment to our proof-delivery schedule. Due to an unforeseen equipment maintenance check at our printing partner’s facility, we are working closely with our procurement lead to expedite quality verification via a secondary press.\n\nConsequently, we anticipate sharing the finalized packaging proof tomorrow by 10:00 AM rather than this afternoon, with no impact on our overall launch date. Please peruse the revised milestone summary attached and let us know at your earliest convenience if your marketing team requires any additional specifications. Thank you for your patience and courteous partnership.\n\nWarm regards,\nOmar Khalil',
  },

  // =========================================================================
  // DAY 106 — Advanced Phrasal Verbs in Leadership & Strategy
  // =========================================================================
  {
    day: 106,
    phase: 4,
    cefr: 'B2',
    title: 'Advanced Phrasal Verbs in Leadership & Strategy',
    titleAr: 'الأفعال المركبة المتقدمة في القيادة والتخطيط الاستراتيجي',
    theme: 'Organizational Change, Delegation & Execution',
    grammarTitle: 'Separable, Inseparable & Three-Part Phrasal Verbs in Formal/Semi-Formal Speech',
    grammarTitleAr: 'الأفعال المركبة القابلة للفصل وغير القابلة للفصل والثلاثية في سياق القيادة',
    grammarFormula: 'Separable: phase [it] out | Inseparable: reckon with [it] | Three-part: follow through on [it] / come up against [it]',
    grammarEn:
      'Advanced B2 phrasal verbs sound crisp and authoritative in leadership discussions ("phase out legacy tools", "iron out bottlenecks", "follow through on commitments"). Remember pronoun placement: with separable transitive phrasal verbs, an object pronoun MUST go in the middle ("iron it out", never "iron out it"). Three-part phrasal verbs (verb + adverb + preposition) are never split ("follow through on it", "stand up to scrutiny").',
    grammarAr:
      'تمنح الأفعال المركبة المتقدمة خطاب القيادة حيوية ووضوحاً (مثل phase out و iron out و follow through on). تذكّر قاعدة الضمير: في الأفعال القابلة للفصل يجب وضع الضمير في الوسط (iron it out لا iron out it)، أما الأفعال الثلاثية فلا تُفصل أبداً ويأتي المفعول بعد حرف الجر الأخير.',
    mistakeWrong: 'The policy had minor ambiguities, so the directors decided to iron out them before Friday.',
    mistakeRight: 'The policy had minor ambiguities, so the directors decided to iron them out before Friday.',
    mistakeTipAr:
      'عند استخدام ضمير مفعول (it / them) مع فعل مركب قابل للفصل مثل iron out أو phase out أو roll out، يجب وضعه بين الفعل والظرف (iron them out / phase it out).',
    grammarDrills: {
      mcqPrompt: 'Great leaders earn trust not by making grand speeches, but by consistently _____ their promises during difficult quarters.',
      mcqOptions: [
        'following through on',
        'following up out',
        'following over with',
        'following down on',
      ],
      mcqCorrect: 0,
      mcqExplainAr:
        'الفعل المركب الثلاثي الصحيح بمعنى «تنفيذ الوعود والالتزامات حتى نهايتها» هو follow through on.',
      fillBefore: 'Rather than canceling the older software overnight, IT plans to phase ',
      fillAfter: ' gradually over twelve months.',
      fillAnswer: 'it out',
      fillHint: 'separable phrasal verb + pronoun "it" (it + out)',
      builderSentence: 'Our regional managers came up against unexpected resistance when restructuring branch workflows.',
      builderAr: 'واجه مديرو المناطق لدينا مقاومة غير متوقعة عند إعادة هيكلة سير العمل في الفروع.',
    },
    vocab: [
      ['phase out', '/feɪz aʊt/', 'phrasal verb', 'يُوقف تدريجياً / يُلغي على مراحل', 'The airline plans to phase out single-use plastic trays by next winter.', 'تعتزم شركة الطيران إلغاء الصواني البلاستيكية أحادية الاستخدام تدريجياً بحلول الشتاء المقبل.'],
      ['iron out', '/ˌaɪ.ən ˈaʊt/', 'phrasal verb', 'يُسوّي تفاصيل أو عقبات صغيرة', 'Legal teams met for two hours to iron out the remaining licensing clauses.', 'اجتمعت الفرق القانونية ساعتين لتسوية بنود الترخيص المتبقية.'],
      ['follow through on', '/ˌfɒl.əʊ ˈθruː ɒn/', 'phrasal verb', 'يُنفذ التزاماً أو خطة حتى النهاية', 'Staff morale soared once executives followed through on flexible scheduling.', 'ارتفعت معنويات الموظفين بمجرد أن نفّذت الإدارة وعدها بالجدول المرن.'],
      ['step down', '/step daʊn/', 'phrasal verb', 'يتنحى عن منصب قيادي', 'After twelve years as chair, she decided to step down and mentor founders.', 'بعد اثني عشر عاماً في رئاسة المجلس، قررت التنحي وإرشاد المؤسسين.'],
      ['clamp down on', '/klæmp ˈdaʊn ɒn/', 'phrasal verb', 'يتشدد في منع / يضيق الخناق على مخالفة', 'Regulators vowed to clamp down on misleading subscription cancellation traps.', 'تعهّد المنظمون بالتشدد ضد فخاخ إلغاء الاشتراكات المضللة.'],
      ['come up against', '/kʌm ʌp əˈɡenst/', 'phrasal verb', 'يصطدم بعقبة أو معارضة', 'Even well-funded expansions often come up against local licensing hurdles.', 'حتى التوسعات جيدة التمويل تصطدم غالباً بعقبات تراخيص محلية.'],
      ['weigh up', '/weɪ ʌp/', 'phrasal verb', 'يوازن بعناية بين الخيارات والعواقب', 'The board spent three days weighing up the merger’s cultural risks.', 'أمضى مجلس الإدارة ثلاثة أيام في الموازنة بعناية بين المخاطر الثقافية للاندماج.'],
      ['bring about', '/brɪŋ əˈbaʊt/', 'phrasal verb', 'يُحدث / يسبب تغييراً جوهرياً', 'Transparent promotion rubrics helped bring about higher retention across engineering.', 'ساعدت معايير الترقية الشفافة في إحداث احتفاظ أعلى بالمهندسين.'],
      ['scale back', '/skeɪl bæk/', 'phrasal verb', 'يُقلص حجم خطة أو إنفاق', 'Rising freight rates forced the retailer to scale back its autumn catalog.', 'أجبرت أسعار الشحن المرتفعة المتجر على تقليص حجم كاتالوغ الخريف.'],
      ['fall back on', '/fɔːl ˈbæk ɒn/', 'phrasal verb', 'يلجأ إلى بديل احتياطي عند الحاجة', 'Having local suppliers gave the factory a reliable option to fall back on.', 'منح وجود موردين محليين المصنع خياراً موثوقاً يلجأ إليه عند الحاجة.'],
    ],
    dialogue: [
      ['Tarek', 'Now that Dr. Sami is preparing to step down as operations director, how is the transition looking?'],
      ['Nourhan', 'Smoother than expected. We came up against a few inventory-software glitches early on, yet the engineering leads managed to iron them out quickly.'],
      ['Tarek', 'Are you still planning to phase out the manual dispatch sheets this quarter?'],
      ['Nourhan', 'Yes, though we’ll keep a simplified backup ledger to fall back on during peak Ramadan shipping weeks.'],
      ['Tarek', 'Smart call. Weighing up operational risks while still following through on modernization is exactly what brings about lasting trust.'],
    ],
    listeningContextAr:
      'يتابع طارق ونورهان خطة انتقال القيادة في قسم العمليات والتخلص التدريجي من سجلات الشحن الورقية قبل موسم الذروة.',
    listeningQ: {
      question: 'Why is Nourhan’s team keeping a simplified backup ledger during the software transition?',
      options: [
        'Because Dr. Sami refused to step down until next year.',
        'To have a reliable fallback option during the busiest shipping period.',
        'Because the engineering leads could not iron out the software glitches.',
        'Because management forced them to scale back modernization entirely.',
      ],
      correct: 1,
      explanation: 'Nourhan explains they will keep a simplified backup ledger "to fall back on during peak Ramadan shipping weeks."',
    },
    readingParagraphs: [
      'Strategic leadership rarely unfolds in straight lines. When senior directors set out to bring about institutional reform, they inevitably come up against entrenched habits, legacy systems, and anxious departments. Announcing an ambitious vision is easy; earning credibility requires leaders to weigh up trade-offs transparently and actually follow through on difficult commitments once initial enthusiasm fades.',
      'In practice, effective execution depends on measured pacing. Rather than abolishing familiar workflows overnight, seasoned managers phase out outdated tools gradually while giving teams a dependable process to fall back on during busy periods. When budgets tighten unexpectedly, disciplined leaders know which peripheral projects to scale back so core operations stay intact, and they devote patient hours to ironing out operational kinks before launching publicly. Even when an organization must clamp down on wasteful spending or manage a founder’s decision to step down, calm consistency turns disruption into renewed momentum.',
    ],
    readingQ: {
      question: 'According to the passage, how do experienced managers handle replacing outdated tools?',
      options: [
        'They abolish old workflows immediately to force rapid adaptation.',
        'They phase out legacy tools gradually while keeping a reliable fallback during peak demand.',
        'They scale back core operations until every employee writes a vision statement.',
        'They wait for senior directors to step down before introducing reforms.',
      ],
      correct: 1,
      explanation: 'The second paragraph notes that seasoned managers phase out outdated tools gradually while maintaining a dependable fallback process.',
    },
    speakingScenarioAr:
      'تتحدث كقائد فريق جديد في أول اجتماع عام بعد توليك المنصب، وتشرح خطتك لتحديث الأنظمة وتقليص الهدر دون إرباك الفريق.',
    speakingPromptEn:
      'Give a 60-second leadership address outlining how you will modernize workflows without disrupting daily operations. Naturally include at least four phrasal verbs from today’s lesson (watch pronoun placement!).',
    speakingPromptAr:
      'ألقِ كلمة قيادية مدتها 60 ثانية تشرح فيها خطتك لتحديث سير العمل دون تعطيل العمليات اليومية، موظفاً أربعة أفعال مركبة على الأقل من درس اليوم.',
    writingType: 'leadership transition memo',
    writingPromptEn:
      'Write a leadership memo (170–220 words) from an incoming department head outlining how the team will modernize legacy reporting, handle minor obstacles, and protect priorities under a tighter budget. Use at least five target phrasal verbs accurately.',
    writingPromptAr:
      'اكتب مذكرة قيادية (170-220 كلمة) من رئيس قسم جديد يوضح خطة تحديث التقارير القديمة، ومعالجة العقبات، وحماية الأولويات ضمن ميزانية أضيق، مع توظيف خمسة أفعال مركبة من الدرس بدقة.',
    writingModel:
      'MEMORANDUM\nTo: Regional Operations Team\nFrom: Incoming Head of Operations\nSubject: Q4 Modernization Priorities & Continuity Plan\n\nAs our founding director prepares to step down next month, I want to thank everyone for sustaining exceptional client service during this transition. Over the past two weeks, I have met with branch leads to weigh up our immediate operational priorities and identify where we can bring about the highest practical improvements.\n\nFirst, we will phase out our fragmented spreadsheet trackers over the next ninety days and transition to a unified cloud dashboard. Whenever teams adopt new systems, they inevitably come up against minor compatibility hiccups; therefore, dedicated IT specialists will join weekly clinics to iron them out promptly. During the initial month, branches will also retain read-only archive sheets to fall back on if any connectivity issue arises.\n\nSecond, given tighter regional travel budgets, we will temporarily scale back non-essential off-site conferences while clamping down on duplicate software subscriptions. These savings protect core staffing and training. Above all, leadership means clarity and follow-through: we will publish monthly progress scores and follow through on every commitment listed here.',
  },

  // =========================================================================
  // DAY 107 — Nominalization for Polished Academic & Business Style
  // =========================================================================
  {
    day: 107,
    phase: 4,
    cefr: 'B2',
    title: 'Nominalization for Polished Academic & Business Style',
    titleAr: 'الاسمية (Nominalization) لإضفاء أناقة أكاديمية ومهنية على الكتابة',
    theme: 'Academic Prose, Concise Synthesis & Policy Writing',
    grammarTitle: 'Transforming Verb/Adjective Clauses into Compact Noun Phrases',
    grammarTitleAr: 'تحويل الأفعال والصفات إلى عبارات اسمية مكثفة وموجزة',
    grammarFormula: 'Clause (When cities expand rapidly, it strains...) → Noun Phrase (Rapid urban expansion strains...)',
    grammarEn:
      'Nominalization converts actions (verbs) or qualities (adjectives) into abstract nouns ("decide" → "decision", "implement" → "implementation", "scarce" → "scarcity", "rely" → "reliance"). At B2, purposeful nominalization compresses wordy spoken clauses into authoritative academic or business prose and lets you link cause and effect cleanly ("The gradual depletion of groundwater necessitated stricter zoning"). Use it selectively—over-nominalizing makes writing heavy and bureaucratic.',
    grammarAr:
      'تُحوّل الاسمية (Nominalization) الأفعال أو الصفات إلى أسماء مجردة (مثل implement ← implementation و scarce ← scarcity). في مستوى B2 تساعد الاسمية المدروسة على تكثيف الجمل الكلامية الطويلة في صياغة أكاديمية أو مؤسسية متماسكة تربط السبب بالنتيجة بدقة، مع الحذر من الإفراط فيها حتى لا يصبح النص ثقيلاً وبيروقراطياً.',
    mistakeWrong: 'Because people consume a lot of plastic and cities do not recycle well, oceans get polluted.',
    mistakeRight: 'Excessive plastic consumption and inadequate municipal recycling accelerate marine pollution.',
    mistakeTipAr:
      'تعتمد الكتابة المبتدئة على كثرة الجمل الفعلية المتتابعة (Because people do X and Y happens...)؛ ارفع مستوى نصك إلى B2 بتحويل الفكرة المتكررة إلى عبارة اسمية دقيقة متبوعة بفعل قوي واحد (accelerate / necessitate / stem from).',
    grammarDrills: {
      mcqPrompt: 'Which revision best applies concise nominalization to: "Because the clinic lacked specialists, patients waited much longer"?',
      mcqOptions: [
        'The doing of lacking specialists made patients do longer waiting.',
        'A shortage of specialists resulted in prolonged patient waiting times.',
        'Because of specialist lacking, patients waited really long.',
        'The clinic’s specialist-lackingness caused long waits.',
      ],
      mcqCorrect: 1,
      mcqExplainAr:
        'حوّلت الجملة الثانية lacked specialists إلى عبارة اسمية طبيعية ودقيقة (A shortage of specialists) مع فعل سببي قوي (resulted in).',
      fillBefore: 'The rapid ',
      fillAfter: ' of coastal wetlands has heightened flood risks across low-lying districts. (Verb: erode)',
      fillAnswer: 'erosion',
      fillHint: 'noun form of the verb "erode"',
      builderSentence: 'Strict adherence to safety protocols prevented widespread disruption during the power outage.',
      builderAr: 'منع الالتزام الصارم ببروتوكولات السلامة حدوث اضطراب واسع أثناء انقطاع الكهرباء.',
    },
    vocab: [
      ['implementation', '/ˌɪm.plɪ.menˈteɪ.ʃən/', 'noun', 'تطبيق / تنفيذ عملي', 'Poor local implementation can derail even the best-funded education policy.', 'يمكن أن يُفشل التطبيق المحلي الضعيف حتى أفضل سياسات التعليم تمويلاً.'],
      ['proliferation', '/prəˌlɪf.əˈreɪ.ʃən/', 'noun', 'انتشار سريع وتكاثر واسع', 'The proliferation of short-form video has altered how teenagers consume news.', 'غيّر الانتشار السريع للفيديوهات القصيرة طريقة استهلاك المراهقين للأخبار.'],
      ['scarcity', '/ˈskeə.sə.ti/', 'noun', 'ندرة / شحّ', 'Acute water scarcity necessitated sweeping irrigation reforms across the basin.', 'استدعت الندرة الحادة في المياه إصلاحات شاملة للري في أنحاء الحوض.'],
      ['adherence', '/ədˈhɪə.rəns/', 'noun', 'التزام صارم / تقيد بـ', 'Consistent adherence to ergonomic guidelines reduces chronic workplace injury.', 'يقلل الالتزام المستمر بإرشادات بيئة العمل من الإصابات المهنية المزمنة.'],
      ['erosion', '/ɪˈrəʊ.ʒən/', 'noun', 'تآكل (مادي أو معنوي)', 'Repeated data breaches caused a steady erosion of subscriber confidence.', 'تسببت خروقات البيانات المتكررة في تآكل مطّرد لثقة المشتركين.'],
      ['necessitate', '/nəˈses.ɪ.teɪt/', 'verb', 'يستلزم / يفرض ضرورة', 'Aging bridges will necessitate substantial municipal investment over the next decade.', 'ستستلزم الجسور المتقادمة استثمارات بلدية كبيرة خلال العقد المقبل.'],
      ['reliance', '/rɪˈlaɪ.əns/', 'noun', 'اعتماد على', 'Over-reliance on imported grain leaves national budgets exposed to price shocks.', 'يُبقي الاعتماد المفرط على الحبوب المستوردة الميزانيات الوطنية عرضة لصدمات الأسعار.'],
      ['stagnation', '/stæɡˈneɪ.ʃən/', 'noun', 'ركود / جمود اقتصادي أو مهني', 'Decades of underinvestment in rail contributed to regional economic stagnation.', 'أسهمت عقود من ضعف الاستثمار في السكك الحديدية في ركود اقتصادي إقليمي.'],
      ['mitigation', '/ˌmɪt.ɪˈɡeɪ.ʃən/', 'noun', 'تخفيف (حدة خطر أو ضرر)', 'Early heatwave mitigation includes shaded transit stops and reflective rooftops.', 'يشمل التخفيف المبكر لموجات الحر محطات نقل مظللة وأسطحاً عاكسة للحرارة.'],
      ['viability', '/ˌvaɪ.əˈbɪl.ə.ti/', 'noun', 'جدوى / قابلية للاستمرار', 'Rising energy tariffs forced analysts to reassess the project’s commercial viability.', 'أجبرت تعريفات الطاقة المرتفعة المحللين على إعادة تقييم الجدوى التجارية للمشروع.'],
    ],
    dialogue: [
      ['Prof. Mansour', 'Your essay arguments are insightful, Jana, yet your sentences still read a bit like spoken notes.'],
      ['Jana', 'Could you show me an example I should tighten?'],
      ['Prof. Mansour', 'You wrote: "Because companies rely too much on one supplier and raw materials are scarce, prices jump." Try nominalizing the causes.'],
      ['Jana', 'So something like: "Heavy reliance on a single supplier, combined with raw-material scarcity, drives sharp price volatility"?'],
      ['Prof. Mansour', 'Spot on! Notice how pairing crisp nouns with one strong verb—drives—immediately elevates the academic precision without adding fluff.'],
    ],
    listeningContextAr:
      'يوجّه البروفيسور منصور طالبته جنى لتحسين أسلوب مقالها الأكاديمي عبر تحويل الجمل الكلامية المطوّلة إلى عبارات اسمية دقيقة ومكثفة.',
    listeningQ: {
      question: 'What made Jana’s revised sentence stronger according to Professor Mansour?',
      options: [
        'It doubled the word count using passive verbs.',
        'It compressed the causes into crisp noun phrases linked by one strong verb.',
        'It removed all mention of suppliers and price changes.',
        'It switched to a casual conversational tone.',
      ],
      correct: 1,
      explanation: 'Professor Mansour praises pairing crisp nominalized nouns ("reliance", "scarcity") with a single strong verb ("drives").',
    },
    readingParagraphs: [
      'A defining leap between intermediate and upper-intermediate writing lies in information density. Spoken English naturally chains clauses together with "when," "because," and "so." Academic journals and executive briefs, however, favor nominalization—packaging complex processes into compact noun phrases so writers can examine relationships objectively. Compare "When apps multiply quickly, people stop trusting privacy rules" with "The rapid proliferation of tracking apps has accelerated the erosion of public trust." The second version isolates both cause and consequence in half the structural clutter.',
      'Nevertheless, stylistic mastery requires moderation. Stringing together four abstract nouns around weak verbs like "occur" or "take place"—for example, "The implementation of mitigation resulted in a reduction of stagnation"—produces fog rather than elegance. The golden rule is simple: nominalize background ideas to establish focus, then anchor every sentence with a vivid active verb such as "necessitate," "threaten," or "restore." Done thoughtfully, nominalization clarifies complex policy issues from water scarcity to long-term economic viability.',
    ],
    readingQ: {
      question: 'What "golden rule" does the author give to avoid heavy, bureaucratic nominalization?',
      options: [
        'Avoid abstract nouns altogether in academic essays.',
        'Use nominalization selectively while anchoring sentences with strong active verbs.',
        'Pair at least four abstract nouns with verbs like "occur" and "take place".',
        'Write academic articles exactly the way people speak in meetings.',
      ],
      correct: 1,
      explanation: 'The second paragraph advises nominalizing background concepts thoughtfully while anchoring each sentence with a vivid active verb.',
    },
    speakingScenarioAr:
      'تلخص مقدمة بحث جامعي أو ورقة سياسات شفهياً أمام لجنة تحكيم بأسلوب رسمي موجز ودقيق.',
    speakingPromptEn:
      'Summarize an urban or environmental challenge (e.g., water scarcity, traffic congestion, or digital privacy) in 60 seconds using polished nominalized phrases (e.g., "over-reliance on...", "rapid proliferation of...", "strict adherence to...").',
    speakingPromptAr:
      'لخّص تحدياً حضرياً أو بيئياً (مثل شح المياه أو الخصوصية الرقمية) شفهياً في 60 ثانية مستخدماً عبارات اسمية مصقولة وأفعالاً قوية.',
    writingType: 'academic policy brief',
    writingPromptEn:
      'Write a polished academic policy brief (170–220 words) examining how urban sprawl and climate stress affect coastal cities. Deliberately apply balanced nominalization paired with strong active verbs, using at least four target vocabulary words.',
    writingPromptAr:
      'اكتب ورقة سياسات أكاديمية مصقولة (170-220 كلمة) تتناول أثر التمدد العمراني والإجهاد المناخي على المدن الساحلية، مع توظيف متوازن للاسمية والأفعال القوية وأربع مفردات من الدرس على الأقل.',
    writingModel:
      'URBAN RESILIENCE IN COASTAL METROPOLISES\n\nAcross the Mediterranean basin, rapid population growth and unplanned coastal expansion have intensified environmental pressure on historic port cities. Over-reliance on impermeable asphalt surfaces, combined with the steady erosion of protective sand dunes, amplifies seasonal flash flooding and strains municipal drainage networks. Simultaneously, recurring summer heatwaves and acute freshwater scarcity necessitate urgent infrastructure redesign rather than piecemeal emergency repairs.\n\nAlthough national ministries have drafted ambitious resilience charters, uneven local implementation frequently stalls measurable progress. In several municipalities, weak adherence to shoreline zoning rules has permitted the proliferation of high-density developments in flood-prone lowlands, jeopardizing long-term commercial viability and driving up public insurance burdens. Prolonged administrative stagnation only magnifies future reconstruction costs.\n\nEffective climate mitigation therefore demands coordinated regional governance. Expanding permeable urban parks, incentivizing municipal greywater recycling, and enforcing transparent coastal setbacks can safeguard both ecological stability and neighborhood livelihoods. Ultimately, protecting coastal economies hinges not on announcing broader environmental pledges, but on pairing clear regulatory accountability with sustained financial commitment across every municipal budget cycle.',
  },

  // =========================================================================
  // DAY 108 — Gradable vs. Non-Gradable Adjectives & Intensifiers
  // =========================================================================
  {
    day: 108,
    phase: 4,
    cefr: 'B2',
    title: 'Gradable vs. Non-Gradable Adjectives & Intensifiers',
    titleAr: 'الصفات المتدرجة وغير المتدرجة ومعززات الشدة الدقيقة',
    theme: 'Vivid Reviews, Critique & Expressive Precision',
    grammarTitle: 'Matching Intensifiers to Gradable vs. Extreme/Absolute Adjectives',
    grammarTitleAr: 'مطابقة ظروف الشدة مع الصفات المتدرجة والصفات المطلقة/القصوى',
    grammarFormula: 'Gradable: very / fairly / deeply / bitterly + tired, cold, disappointed | Non-gradable: absolutely / utterly / completely + exhausted, freezing, devastated',
    grammarEn:
      'Gradable adjectives sit on a scale (cold → very cold → fairly cold) and pair with "very", "slightly", "extremely", or specific collocations ("bitterly disappointed", "deeply concerned"). Non-gradable (extreme or absolute) adjectives already represent the limit (freezing, exhausted, furious, unanimous, essential) and CANNOT take "very" or "fairly"—pair them with "absolutely", "utterly", "completely", or "totally". Note that "quite" means "fairly" with gradable adjectives, yet "completely" with non-gradable ones ("quite impossible").',
    grammarAr:
      'الصفات المتدرجة تقبل التدرج وتُسبق بـ very و fairly و extremely (مثل very cold / deeply concerned). أما الصفات غير المتدرجة (القصوى أو المطلقة مثل freezing و exhausted و unanimous) فتعبر أصلاً عن الحد الأقصى، فلا تقبل very أبداً، بل تُسبق بـ absolutely أو utterly أو completely. وانتبه إلى أن quite تعني «إلى حد ما» مع المتدرجة و«تماماً» مع غير المتدرجة.',
    mistakeWrong: 'The audience was very thrilled, though the opening act looked very exhausted and fairly furious.',
    mistakeRight: 'The audience was absolutely thrilled, though the opening act looked utterly exhausted and completely furious.',
    mistakeTipAr:
      'لأن كلمة «جداً» في العربية تُستخدم مع كل الصفات، يقع كثيرون في خطأ very exhausted أو very furious أو very huge. استبدل very بـ absolutely أو utterly مع الصفات القصوى.',
    grammarDrills: {
      mcqPrompt: 'After reading the independent safety audit, the residents were _____ appalled by the contractor’s negligence.',
      mcqOptions: [
        'very',
        'slightly',
        'utterly',
        'fairly',
      ],
      mcqCorrect: 2,
      mcqExplainAr:
        'الصفة appalled (مصدوم ومستاء بشدة) صفة قصوى غير متدرجة، لذا لا تقبل very أو fairly، وإنما تقترن بـ utterly أو absolutely.',
      fillBefore: 'Although the forecast warned of mild showers, the mountain wind turned ',
      fillAfter: ' freezing before sunset.',
      fillAnswer: 'absolutely',
      fillHint: 'intensifier for extreme adjectives like "freezing" (a...)',
      builderSentence: 'Critics were bitterly disappointed that the director wasted such a breathtaking musical score.',
      builderAr: 'شعر النقاد بخيبة أمل مريرة لأن المخرج أهدر موسيقى تصويرية خلابة كهذه.',
    },
    vocab: [
      ['appalled', '/əˈpɔːld/', 'adjective (extreme)', 'مصدوم ومستاء للغاية', 'Commuters were utterly appalled by the sudden forty-percent fare hike.', 'أُصيب الركاب بصدمة واستياء بالغ من الزيادة المفاجئة في الأجرة بنسبة أربعين بالمئة.'],
      ['exhilarating', '/ɪɡˈzɪl.ə.reɪ.tɪŋ/', 'adjective (extreme)', 'مبهج / مثير للحماس بقوة', 'Reaching the mountain ridge at dawn felt absolutely exhilarating.', 'كان بلوغ قمة الجبل عند الفجر شعوراً مبهجاً للغاية.'],
      ['breathtaking', '/ˈbreθˌteɪ.kɪŋ/', 'adjective (extreme)', 'خلّاب / يحبس الأنفاس', 'The restored courtyard displays truly breathtaking geometric stonework.', 'يعرض الفناء المُرمَّم أعمالاً حجرية هندسية خلابة بحق.'],
      ['utterly', '/ˈʌt.ə.li/', 'adverb', 'تماماً / كلياً (مع الصفات القصوى وغالباً السلبية)', 'Without clear signage, first-time visitors looked utterly bewildered.', 'دون لافتات واضحة، بدا الزوار لأول مرة مرتبكين تماماً.'],
      ['bitterly', '/ˈbɪt.ə.li/', 'adverb', 'بمرارة / بشدة (مع disappointed / cold / regret)', 'Fans were bitterly disappointed when rain canceled the final match.', 'أُصيب المشجعون بخيبة أمل مريرة حين ألغى المطر المباراة النهائية.'],
      ['unanimous', '/juːˈnæn.ɪ.məs/', 'adjective (absolute)', 'بالإجماع التام', 'The jury’s verdict was completely unanimous after only twenty minutes.', 'كان قرار لجنة التحكيم بالإجماع التام بعد عشرين دقيقة فقط.'],
      ['riveting', '/ˈrɪv.ɪ.tɪŋ/', 'adjective (extreme)', 'آسر / شديد التشويق', 'The archival documentary kept a packed theater completely riveted.', 'أبقى الفيلم الوثائقي الأرشيفي قاعة ممتلئة في حالة تشويق تام.'],
      ['ludicrous', '/ˈluː.dɪ.krəs/', 'adjective (extreme)', 'سخيف / غير معقول إطلاقاً', 'Charging extra for basic seat belts sounds utterly ludicrous.', 'يبدو فرض رسوم إضافية على أحزمة الأمان الأساسية أمراً غير معقول إطلاقاً.'],
      ['immaculate', '/ɪˈmæk.jʊ.lət/', 'adjective (extreme)', 'ناصع / متقن بلا شائبة', 'The heritage train carriages were kept in absolutely immaculate condition.', 'حُفظت عربات القطار التراثي في حالة متقنة بلا أدنى شائبة.'],
      ['bewildered', '/bɪˈwɪl.dəd/', 'adjective (extreme)', 'مذهول / حائر تماماً', 'Longtime readers felt totally bewildered by the magazine’s abrupt rebrand.', 'شعر القراء القدامى بحيرة تامة من تغيير هوية المجلة المفاجئ.'],
    ],
    dialogue: [
      ['Maha', 'So, did the new opera house production live up to the hype?'],
      ['Sherif', 'Parts of it were genuinely extraordinary! The stage design was absolutely breathtaking, and the orchestra’s timing was immaculate.'],
      ['Maha', 'Wait—I hear a "but" coming.'],
      ['Sherif', 'Honestly, I was bitterly disappointed by the second-act pacing. Half the audience looked utterly bewildered when the plot jumped forward thirty years without a cue.'],
      ['Maha', 'That’s a shame. Still, at least the music sounds riveting enough to justify going once!'],
    ],
    listeningContextAr:
      'يسأل شريف ومها عن انطباعه حول العرض الجديد في دار الأوبرا، ويوازن بين الإشادة بالإخراج الموسيقي وانتقاد إيقاع الفصل الثاني.',
    listeningQ: {
      question: 'What specifically disappointed Sherif about the opera production?',
      options: [
        'The orchestra sounded out of tune during the opening.',
        'The stage design looked cheap and poorly lit.',
        'The second act moved abruptly through time and confused viewers.',
        'The ticket prices were utterly ludicrous.',
      ],
      correct: 2,
      explanation: 'Sherif says he was bitterly disappointed by the second-act pacing because a sudden thirty-year jump left viewers utterly bewildered.',
    },
    readingParagraphs: [
      'When learners advance to upper-intermediate B2 fluency, one of the fastest ways to sound genuinely expressive—whether writing a cultural review or evaluating a public service—is retiring the tired adverb "very." Repeating generic phrases like "very good," "very angry," and "very clean" flattens emotional nuance and immediately signals intermediate habits. Replacing those tired pairs with precise extreme adjectives like "riveting," "appalled," and "immaculate" immediately sharpens imagery without bloating sentence length.',
      'Crucially, however, powerful adjectives obey strict collocational grammar. Because non-gradable words already sit at maximum intensity, pairing them with "very" or "fairly" creates an unnatural clash. Instead, reserve "absolutely," "completely," and "utterly" for extreme states ("utterly ludicrous," "absolutely exhilarating") and match gradable emotions with natural partners such as "bitterly disappointed" or "deeply skeptical." Even absolute terms like "unanimous" refuse half-measures: a jury vote cannot be "slightly unanimous." Mastering these expressive pairings consistently turns flat commentary into vivid, persuasive, and memorable critique.',
    ],
    readingQ: {
      question: 'Why does the passage state that a vote cannot be "slightly unanimous"?',
      options: [
        'Because committees rarely agree on anything.',
        'Because "unanimous" is an absolute, non-gradable adjective that does not allow partial degrees.',
        'Because "slightly" can only modify negative feelings.',
        'Because film reviews avoid discussing votes.',
      ],
      correct: 1,
      explanation: 'The second paragraph explains that absolute adjectives like "unanimous" represent a complete state and refuse gradable half-measures.',
    },
    speakingScenarioAr:
      'تتحدث في برنامج إذاعي ثقافي لتقديم مراجعة سريعة مدتها دقيقة واحدة لمعرض أو فيلم أو مطعم زرته مؤخراً، موضحاً جوانب الإبهار وجانب خيبة الأمل.',
    speakingPromptEn:
      'Give a vivid 60-second review of a recent film, exhibition, hotel, or app without using the word "very". Pair at least four extreme or gradable adjectives with accurate intensifiers.',
    speakingPromptAr:
      'قدّم مراجعة حيوية مدتها 60 ثانية لفيلم أو معرض أو تطبيق حديث دون استخدام كلمة very إطلاقاً، مستخدماً أربع صفات قصوى أو متدرجة مع معززاتها الدقيقة.',
    writingType: 'critical review',
    writingPromptEn:
      'Write an engaging critical review (170–220 words) of a newly renovated museum or theater venue, highlighting both its standout strengths and one clear flaw. Avoid "very" completely and use accurate intensifier + adjective collocations including at least four target words.',
    writingPromptAr:
      'اكتب مراجعة نقدية جذابة (170-220 كلمة) لمتحف أو مسرح مُجدَّد حديثاً تبرز نقاط تميزه المبهرة وعيبًا واضحًا واحدًا، دون استخدام كلمة very إطلاقاً مع توظيف أربع مفردات من الدرس على الأقل.',
    writingModel:
      'THE MARITIME PAVILION: A STUNNING RESTORATION WITH ONE FIXABLE FLAW\n\nFollowing a three-year renovation, the Harbor Maritime Pavilion reopened this week to near-unanimous architectural praise—and rightly so. Stepping into the sunlit central atrium is genuinely exhilarating. Restorers have preserved the nineteenth-century timber arches in absolutely immaculate condition, while the panoramic terrace overlooking the breakwater offers truly breathtaking views at dusk.\n\nInside the galleries, the curators’ storytelling is equally riveting. Rather than crowding glass cases with dusty labels, interactive trade maps trace ancient spice routes so vividly that both historians and teenagers remain thoroughly absorbed for hours.\n\nYet one operational misstep left several opening-night guests bitterly disappointed. The newly introduced timed-entry mobile app proved utterly bewildering for older visitors, and forcing patrons with pre-paid paper vouchers to rejoin a forty-minute help-desk queue felt completely ludicrous. Staff looked deeply apologetic, though clearly overwhelmed by the software glitch.\n\nStill, this flaw is easily fixed with clearer lobby signage and two dedicated ticket kiosks. Once management resolves the ticketing bottleneck, the Maritime Pavilion will stand as an unmissable cultural landmark—impressive enough to justify a second visit.',
  },

  // =========================================================================
  // DAY 109 — Ellipsis & Substitution for Natural Spoken Fluency
  // =========================================================================
  {
    day: 109,
    phase: 4,
    cefr: 'B2',
    title: 'Ellipsis & Substitution for Natural Spoken Fluency',
    titleAr: 'الحذف والاستبدال النحوي لتحقيق الطلاقة الشفهية الطبيعية',
    theme: 'Natural Conversations, Cohesion & Avoiding Repetition',
    grammarTitle: 'Substitution (so / not / one / ones / do so) & Auxiliary Ellipsis',
    grammarTitleAr: 'الاستبدال بـ so و not و one و do so والحذف بعد الأفعال المساعدة',
    grammarFormula: 'I hope so / I’m afraid not | the blue one / newer ones | I meant to [go] | She didn’t apply, though she could have.',
    grammarEn:
      'Native speakers rarely repeat long verb phrases or nouns unnecessarily; instead, they use ellipsis (leaving out recoverable words after an auxiliary or "to") and substitution ("so/not" for whole clauses after think/hope/expect/be afraid; "one/ones" for countable nouns; "do so" for formal verb phrases). Notice negative differences: "I hope not" and "I’m afraid not" (never "I don’t hope so"), versus "I don’t think so" and "I don’t suppose so".',
    grammarAr:
      'نادراً ما يكرر المتحدثون الأصليون عبارات فعلية طويلة؛ بل يعتمدون على الحذف بعد الفعل المساعد أو to (مثل She could have / I meant to) والاستبدال (so/not للجمل الكاملة، وone/ones للأسماء المعدودة، وdo so في الأسلوب الرسمي). انتبه للنفي: نقول I hope not و I’m afraid not (لا I don’t hope so)، بينما نقول I don’t think so.',
    mistakeWrong: 'Will the flight be delayed again? — I don’t hope so, because I need to catch my connection.',
    mistakeRight: 'Will the flight be delayed again? — I hope not, because I need to catch my connection.',
    mistakeTipAr:
      'خطأ متكرر جداً بسبب القياس على I don’t think so: الفعل hope لا يُنفى هكذا مع so، بل نستخدم دائماً I hope not (وكذلك I’m afraid not و I suspect not).',
    grammarDrills: {
      mcqPrompt: '“Did the board approve the revised travel stipend?” — “_____, though they promised to revisit it in November.”',
      mcqOptions: [
        'I’m afraid not',
        'I don’t afraid so',
        'I hope not so',
        'I didn’t so',
      ],
      mcqCorrect: 0,
      mcqExplainAr:
        'للرد السلبي اللبق بالاستبدال عن جملة كاملة بعد afraid نستخدم الصيغة الثابتة I’m afraid not.',
      fillBefore: 'Applicants wishing to defer enrollment for one semester may ',
      fillAfter: ' by submitting Form B before August 15.',
      fillAnswer: 'do so',
      fillHint: 'formal verb-phrase substitution (2 words: d... s...)',
      builderSentence: 'I wanted to attend the closing reception yesterday but I had no time to.',
      builderAr: 'أردت حضور حفل الاستقبال الختامي أمس، لكن لم يكن لدي وقت لذلك.',
    },
    vocab: [
      ['ellipsis', '/ɪˈlɪp.sɪs/', 'noun', 'الحذف النحوي المفهوم من السياق', 'Spoken English relies heavily on ellipsis to keep exchanges brisk and natural.', 'تعتمد الإنجليزية المحكية كثيراً على الحذف النحوي لإبقاء الحوارات سريعة وطبيعية.'],
      ['verbatim', '/vɜːˈbeɪ.tɪm/', 'adverb / adjective', 'حرفياً / كلمة بكلمة', 'Repeating a colleague’s question verbatim often sounds robotic in conversation.', 'غالباً ما يبدو تكرار سؤال زميل حرفياً آلياً في المحادثة.'],
      ['streamline', '/ˈstriːm.laɪn/', 'verb', 'يُبسّط ويُرشّق (إجراءً أو أسلوباً)', 'Using substitution helps streamline dense paragraphs without sacrificing clarity.', 'يساعد استخدام الاستبدال على ترشيق الفقرات الكثيفة دون التضحية بالوضوح.'],
      ['stilted', '/ˈstɪl.tɪd/', 'adjective', 'متكلّف / جامد وغير طبيعي', 'Textbook dialogues often feel stilted because characters never drop repeated words.', 'غالباً ما تبدو حوارات الكتب المدرسية جامدة لأن الشخصيات لا تحذف الكلمات المكررة أبداً.'],
      ['cadence', '/ˈkeɪ.dəns/', 'noun', 'إيقاع الكلام ونغمته', 'Natural ellipsis gives everyday speech its relaxed rhythm and cadence.', 'يمنح الحذف الطبيعي الكلام اليومي إيقاعه السلس والمرتاح.'],
      ['implicit', '/ɪmˈplɪs.ɪt/', 'adjective', 'ضمني / مفهوم دون تصريح مباشر', 'In "She could have," the omitted verb remains completely implicit from context.', 'في عبارة She could have يبقى الفعل المحذوف مفهوماً ضمنياً بالكامل من السياق.'],
      ['defer', '/dɪˈfɜːr/', 'verb', 'يُؤجّل (موعداً أو قراراً)', 'Students who wish to defer their exam may do so with medical documentation.', 'يمكن للطلاب الراغبين في تأجيل امتحانهم فعل ذلك بوثيقة طبية.'],
      ['long-winded', '/ˌlɒŋˈwɪn.dɪd/', 'adjective', 'مُسهب ومطوّل بلا داعٍ', 'Trimming repetitive clauses saved the presentation from sounding long-winded.', 'أنقذ تقليص الجمل المكررة العرض من أن يبدو مطوّلاً ومملاً.'],
      ['crisp', '/krɪsp/', 'adjective', 'مختصر وحاد الوضوح', 'Her crisp replies during the panel kept the discussion energetic.', 'أبقت ردودها المختصرة الواضحة أثناء الندوة النقاشَ حيوياً.'],
      ['recoverable', '/rɪˈkʌv.ər.ə.bəl/', 'adjective', 'قابل للاستنتاج والاسترجاع من السياق', 'Only omit words when the missing meaning is instantly recoverable to the listener.', 'لا تحذف الكلمات إلا عندما يكون المعنى المحذوف سهل الاستنتاج فوراً للمستمع.'],
    ],
    dialogue: [
      ['Rami', 'Are we still presenting the southern-branch case study first tomorrow?'],
      ['Dalia', 'I believe so—unless marketing asks to swap slots. They haven’t yet, have they?'],
      ['Rami', 'I’m afraid not, or at least nobody told me. Did you manage to update the older slides?'],
      ['Dalia', 'I updated the financial ones, and I meant to polish the appendix too, though I never got a chance to.'],
      ['Rami', 'No worries—I’ll do so right after lunch. Just hope the projector doesn’t glitch again! — I certainly hope not!'],
    ],
    listeningContextAr:
      'يتحاور رامي وداليا بعفوية وسلاسة حول ترتيب عرض الغد وتحديث الشرائح، مستخدمين الحذف والاستبدال النحوي الطبيعي.',
    listeningQ: {
      question: 'Which task did Dalia intend to finish but did not complete?',
      options: [
        'Updating the financial slides.',
        'Polishing the appendix slides.',
        'Asking marketing to swap presentation slots.',
        'Testing the conference room projector.',
      ],
      correct: 1,
      explanation: 'Dalia says, "I meant to polish the appendix too, though I never got a chance to," using ellipsis after "to".',
    },
    readingParagraphs: [
      'Why do some grammatically spotless learners still sound slightly stilted in fast conversation? Often the culprit is not vocabulary, but over-repetition. In authentic speech, repeating full phrases verbatim sounds long-winded and disrupts natural cadence. Instead, fluent speakers rely on ellipsis and substitution to keep dialogue crisp while leaving shared meaning implicit. Answering "Will the ferry run in this fog?" with "I certainly hope so—though the captain thinks not" communicates swiftly without echoing a single unnecessary word.',
      'The same economy elevates formal writing when handled precisely. Rather than repeating a twelve-word instruction, policy documents use "do so" ("Members wishing to appeal a decision may do so within fourteen days") to streamline complex clauses. Likewise, replacing repeated countable nouns with "one" or "ones" keeps comparisons readable. The single boundary to respect is clarity: omit only what is immediately recoverable from the preceding line, so briskness never slides into ambiguity.',
    ],
    readingQ: {
      question: 'What is the main reason grammatically accurate learners can still sound stilted in conversation?',
      options: [
        'They use too many informal contractions.',
        'They repeat full phrases instead of using natural ellipsis and substitution.',
        'They rely too heavily on the formal expression "do so".',
        'They speak faster than native listeners can follow.',
      ],
      correct: 1,
      explanation: 'The first paragraph states that over-repetition of full phrases verbatim sounds long-winded and stilted.',
    },
    speakingScenarioAr:
      'تدور بينك وبين زميلك محادثة سريعة قبل السفر لحضور مؤتمر، وتجيب على أسئلته بطلاقة طبيعية باستخدام الحذف والاستبدال دون تكرار ممل.',
    speakingPromptEn:
      'Roleplay a 60-second brisk pre-travel conversation (or monologue with imagined questions) naturally incorporating "I hope not", "I suppose so", "the newer one", "I meant to", and "do so".',
    speakingPromptAr:
      'تحدث لمدة 60 ثانية في حوار سريع قبل السفر موظفاً بطبيعية عبارات الحذف والاستبدال (I hope not / I suppose so / the newer one / I meant to / do so).',
    writingType: 'polished dialogue & commentary',
    writingPromptEn:
      'Write a short workplace coaching guide (170–220 words) that includes a brief 4-line natural dialogue example demonstrating ellipsis and substitution, followed by practical advice on avoiding stilted repetition. Include at least four target words.',
    writingPromptAr:
      'اكتب دليلاً تدريبياً مهنياً قصيراً (170-220 كلمة) يتضمن مثالاً حوارياً طبيعياً من أربعة أسطر يوضح الحذف والاستبدال، متبوعاً بنصائح عملية لتجنب التكرار الجامد، مستخدماً أربع مفردات من الدرس على الأقل.',
    writingModel:
      'SOUNDING NATURAL IN FAST MEETINGS: THE ART OF ELLIPSIS\n\nConsider how crisp an authentic workplace exchange sounds when speakers avoid repeating clauses verbatim:\n\nMaya: "Did the client request the updated pricing sheet or the older one?"\nAdel: "The updated one—and they asked if we could trim delivery by a week."\nMaya: "Could we actually do so without rushing QA?"\nAdel: "I’m afraid not, though I meant to check with logistics before lunch."\n\nNotice how effortlessly both speakers streamline their turns. Rather than producing long-winded answers like "No, I am afraid we cannot trim delivery by a week," Adel relies on substitution ("I’m afraid not") and ellipsis ("I meant to"), preserving an energetic cadence. Without these small devices, even accurate English quickly feels stilted.\n\nTo apply this skill professionally, follow two simple habits. First, in spoken updates, shorten follow-up clauses whenever the omitted verb remains instantly recoverable and implicit from context—using "I hope not," "I believe so," or auxiliary endings like "She already has." Second, in formal guidelines, adopt "do so" ("Staff wishing to defer training may do so online") to keep policies concise and readable.',
  },

  // =========================================================================
  // DAY 110 — Job Interviews: Answering Behavioral STAR Questions
  // =========================================================================
  {
    day: 110,
    phase: 4,
    cefr: 'B2',
    title: 'Job Interviews: Answering Behavioral STAR Questions',
    titleAr: 'مقابلات العمل الاحترافية: إجابة الأسئلة السلوكية بطريقة STAR',
    theme: 'Career Advancement, Leadership Stories & Quantified Impact',
    grammarTitle: 'Narrative Tenses + Result Clauses for Crisp STAR Storytelling',
    grammarTitleAr: 'توظيف أزمنة السرد وجمل النتيجة لصياغة قصص STAR المقنعة',
    grammarFormula: 'Situation (Past Continuous/Perfect) → Task (had to / was tasked with) → Action (Past Simple active verbs) → Result (consequently / resulting in + metric)',
    grammarEn:
      'Behavioral interviews ("Tell me about a time you handled conflict / failed / led under pressure") test structured storytelling, not memorized adjectives. Use the STAR arc with crisp tense control: set background briefly with Past Continuous/Past Perfect ("We were migrating servers after a vendor had pulled out"), highlight personal ownership using active Past Simple verbs ("I audited...", "I negotiated..." — not vague "we"), and close with a quantified Result ("resulting in a 22% drop in downtime").',
    grammarAr:
      'تختبر المقابلات السلوكية قدرتك على السرد المنظم لا حفظ الصفات العامة. طبّق إطار STAR بضبط دقيق للأزمنة: اختصر الموقف والمهمة بالماضي المستمر والتام، ثم أبرز دورك الشخصي بأفعال ماضٍ بسيط نشطة (I audited / I proposed بدلاً من we الغامضة)، واختم بنتيجة رقمية ملموسة.',
    mistakeWrong: 'In my last job I am very hardworking and we fixed a big client problem and everyone was happy.',
    mistakeRight: 'When a key enterprise client threatened to cancel, I audited their onboarding logs, redesigned two workflows, and retained the $180,000 account.',
    mistakeTipAr:
      'يتجنب كثيرون استخدام ضمير I بدافع التواضع الثقافي ويقولون we في كل الجمل، لكن المحاور في المقابلات الدولية يحتاج لمعرفة ما فعلته «أنت» تحديداً وبأرقام واضحة للنتيجة.',
    grammarDrills: {
      mcqPrompt: 'Which STAR Result sentence sounds strongest to an international hiring panel?',
      mcqOptions: [
        'In the end, everything turned out okay and my manager liked my effort.',
        'As a result, quarterly onboarding time dropped by 35%, and our team adopted the checklist company-wide.',
        'So basically we were very successful and did great teamwork.',
        'Therefore, I prove that I am always a motivated problem-solver.',
      ],
      mcqCorrect: 1,
      mcqExplainAr:
        'النتيجة الثانية مقنعة لأنها تقدم أثراً رقمياً قابلاً للقياس (35%) وتأثيراً مؤسسياً مستداماً (اعتماد القائمة على مستوى الشركة).',
      fillBefore: 'Because two senior analysts had resigned unexpectedly, I was ',
      fillAfter: ' with stabilizing the monthly audit schedule within ten days.',
      fillAnswer: 'tasked',
      fillHint: 'passive verb used in STAR Task statements (be t... with)',
      builderSentence: 'By renegotiating supplier lead times I cut quarterly warehouse delays by nearly forty percent.',
      builderAr: 'من خلال إعادة التفاوض على مهل التوريد، خفضت تأخيرات المستودع الفصلية بنحو أربعين بالمئة.',
    },
    vocab: [
      ['quantify', '/ˈkwɒn.tɪ.faɪ/', 'verb', 'يُعبّر عن الأثر بالأرقام / يقيس كمياً', 'Always quantify your achievements using percentages, hours saved, or revenue impact.', 'عبّر دائماً عن إنجازاتك بالأرقام باستخدام النسب أو الساعات الموفّرة أو أثر الإيرادات.'],
      ['cross-functional', '/ˌkrɒsˈfʌŋk.ʃən.əl/', 'adjective', 'متعدد التخصصات والإدارات', 'She led a cross-functional squad uniting product, legal, and customer operations.', 'قادت فريقاً متعدد الإدارات يجمع بين المنتج والقانون وعمليات العملاء.'],
      ['de-escalate', '/ˌdiːˈes.kə.leɪt/', 'verb', 'يُهدئ توتراً أو نزاعاً متصاعداً', 'Listening without interrupting helped him de-escalate a heated client call.', 'ساعده الإصغاء دون مقاطعة في تهدئة مكالمة متوترة مع العميل.'],
      ['ownership', '/ˈəʊ.nə.ʃɪp/', 'noun', 'تحمّل المسؤولية الكاملة والمبادرة', 'Interviewers value candidates who take ownership of setbacks instead of blaming peers.', 'يقدّر المحاورون المرشحين الذين يتحملون مسؤولية الإخفاقات بدلاً من لوم الزملاء.'],
      ['initiative', '/ɪˈnɪʃ.ə.tɪv/', 'noun', 'روح المبادرة / خطوة استباقية', 'Showing initiative, she built an onboarding FAQ before her manager asked.', 'بإظهار روح المبادرة، أعدّت دليل أسئلة شائعة قبل أن يطلب مديرها ذلك.'],
      ['deliver under pressure', '/dɪˈlɪv.ər ˈʌn.dər ˈpreʃ.ər/', 'collocation', 'يُنجز بكفاءة تحت الضغط', 'Launching the tax module before the statutory deadline proved he could deliver under pressure.', 'أثبت إطلاق وحدة الضرائب قبل الموعد القانوني قدرته على الإنجاز تحت الضغط.'],
      ['pivot', '/ˈpɪv.ət/', 'verb / noun', 'يعدّل المسار سريعاً بمرونة', 'When beta testing exposed latency, we pivoted to a lighter architecture in forty-eight hours.', 'حين كشف الاختبار التجريبي عن بطء، عدّلنا المسار إلى بنية أخف خلال 48 ساعة.'],
      ['stakeholder buy-in', '/ˈsteɪkˌhəʊl.dər ˈbaɪ.ɪn/', 'noun phrase', 'كسب تأييد ودعم أصحاب القرار', 'Securing stakeholder buy-in early prevented last-minute scope freezes.', 'منع كسب تأييد أصحاب القرار مبكراً تجميد النطاق في اللحظة الأخيرة.'],
      ['takeaway', '/ˈteɪk.ə.weɪ/', 'noun', 'الدرس المستفاد / الخلاصة العملية', 'My biggest takeaway from that missed deadline was building earlier review checkpoints.', 'كان أكبر درس مستفاد من ذلك الموعد الفائت هو وضع محطات مراجعة مبكرة.'],
      ['align', '/əˈlaɪn/', 'verb', 'يُوائم / يُوحّد الرؤى والأهداف', 'I ran a twenty-minute workshop to align sales and engineering on release priorities.', 'أدرت ورشة من عشرين دقيقة لتوحيد رؤية المبيعات والهندسة حول أولويات الإطلاق.'],
    ],
    dialogue: [
      ['Interviewer', 'Tell me about a time you had to de-escalate a serious disagreement across two teams.'],
      ['Sami', 'Last year, while we were preparing a regional app launch, sales and engineering clashed over a custom reporting request. I was tasked with resolving the deadlock within forty-eight hours.'],
      ['Interviewer', 'What specific steps did you take personally?'],
      ['Sami', 'First, I interviewed both leads separately to separate core needs from noise. Then I took initiative to propose a two-stage release—delivering essential exports immediately while scheduling custom charts for sprint two—which secured stakeholder buy-in.'],
      ['Interviewer', 'And the outcome? — We shipped on time with zero defects, retained a $240,000 contract, and aligned both departments around a shared request rubric.'],
    ],
    listeningContextAr:
      'يجيب سامي في مقابلة عمل دولية على سؤال سلوكي حول حل نزاع بين قسمَي المبيعات والهندسة باستخدام هيكل STAR بدقة واحترافية.',
    listeningQ: {
      question: 'How did Sami achieve stakeholder buy-in between sales and engineering?',
      options: [
        'He asked senior executives to cancel the custom reporting request entirely.',
        'He proposed a two-stage release delivering essential exports immediately and custom charts next sprint.',
        'He delayed the regional app launch by two months.',
        'He replaced the engineering lead with an external contractor.',
      ],
      correct: 1,
      explanation: 'Sami interviewed both leads and proposed a phased release that met urgent client needs on time while protecting engineering quality.',
    },
    readingParagraphs: [
      'Behavioral job interviews operate on a straightforward premise: past behavior predicts future performance far more accurately than rehearsed self-praise. Anyone can claim to "deliver under pressure," yet hiring panels look for concrete evidence structured through the STAR framework—Situation, Task, Action, and Result. Weak answers spend ninety seconds rambling through background context and finish with a vague generalization. Strong B2 candidates spend twenty percent of their answer setting the scene, sixty percent detailing their personal actions, and twenty percent quantifying measurable results.',
      'Equally important is demonstrating mature ownership, particularly when asked about a mistake or conflict. Rather than deflecting blame onto colleagues, credible interviewees explain how they stepped in to de-escalate friction, align cross-functional priorities, or pivot rapidly when assumptions failed. Closing a story with one concise takeaway—showing how a setback reshaped your subsequent habits—proves self-awareness and transforms an ordinary project anecdote into memorable proof of leadership potential.',
    ],
    readingQ: {
      question: 'According to the passage, what proportion of a strong STAR answer should focus on personal Actions?',
      options: [
        'Roughly twenty percent.',
        'Roughly sixty percent.',
        'Ninety seconds of background context.',
        'Zero percent—candidates should only discuss team results.',
      ],
      correct: 1,
      explanation: 'The first paragraph recommends 20% Situation/Task, 60% personal Actions, and 20% quantified Result.',
    },
    speakingScenarioAr:
      'أنت في مقابلة لوظيفة قيادية ويسألك المحاور: «أخبرني عن موقف اضطررت فيه للعمل تحت ضغط شديد أو إنقاذ مشروع مهدد بالتأخير».',
    speakingPromptEn:
      'Answer this behavioral interview question in 75–90 seconds using the full STAR structure: "Tell me about a time you took ownership to rescue a project under tight deadline pressure." Quantify your result.',
    speakingPromptAr:
      'أجب عن هذا السؤال السلوكي في 75-90 ثانية باستخدام إطار STAR كاملاً مع نتيجة رقمية ملموسة: «أخبرني عن موقف تحمّلت فيه المسؤولية لإنقاذ مشروع تحت ضغط زمني شديد».',
    writingType: 'behavioral STAR interview script',
    writingPromptEn:
      'Write a polished written STAR answer (175–220 words) to the interview prompt: "Describe a time you showed initiative to solve a recurring operational problem." Clearly highlight Situation, Task, Action (using "I"), Result (quantified), and one closing takeaway, incorporating at least four target words.',
    writingPromptAr:
      'اكتب إجابة مقابلة احترافية وفق إطار STAR (175-220 كلمة) عن موقف أظهرت فيه روح المبادرة لحل مشكلة تشغيلية متكررة، مع إبراز دورك الشخصي ونتيجة رقمية ودرس مستفاد وتوظيف أربع مفردات من الدرس على الأقل.',
    writingModel:
      'Situation & Task: Two years ago, while I was coordinating regional client onboarding at a logistics SaaS firm, our support queue spiked whenever enterprise accounts imported warehouse spreadsheets. Because formatting errors had been causing three-day activation delays, I was tasked with reducing handover friction without requesting extra engineering headcount.\n\nAction: Taking ownership of the bottleneck, I audited sixty failed imports and discovered that 78% stemmed from just four recurring column mismatches. Showing initiative, I drafted a plain-language pre-import validator in Google Sheets and organized a thirty-minute cross-functional review to align account managers and technical support around a single checklist. After securing stakeholder buy-in from our customer-success director, I ran two brief training clinics and piloted the tool across fifteen incoming accounts. When early feedback flagged confusing error labels, I pivoted within twenty-four hours to add bilingual tooltips.\n\nResult & Takeaway: Within one quarter, we quantified a 44% reduction in onboarding tickets and trimmed average client activation from five days to under thirty-six hours, helping our team deliver under pressure during peak season. My lasting takeaway was that diagnosing root patterns before requesting costly software rebuilds consistently creates faster, higher-trust solutions.',
  },

  // =========================================================================
  // DAY 111 — Crisis Communication & Managing Expectations
  // =========================================================================
  {
    day: 111,
    phase: 4,
    cefr: 'B2',
    title: 'Crisis Communication & Managing Expectations',
    titleAr: 'التواصل وقت الأزمات وإدارة توقعات العملاء والجمهور',
    theme: 'Public Relations, Service Outages & Rebuilding Trust',
    grammarTitle: 'Active Accountability vs. Strategic Passive + Realistic Future Modals',
    grammarTitleAr: 'المبني للمعلوم في تحمّل المسؤولية والمبني للمجهول الاستراتيجي وتوقعات المستقبل الواقعية',
    grammarFormula: 'We take full responsibility for... | While the root cause is being isolated, we expect to... | Rather than promising X, we commit to...',
    grammarEn:
      'During an outage, recall, or public error, grammar shapes public trust. Avoid evasive "non-apology" passives ("Mistakes were made") that anger stakeholders; instead, use active ownership for apologies ("We failed to detect the faulty patch") and reserve the passive for objective technical diagnosis ("Affected servers are currently being restored"). Manage expectations using realistic modals ("aim to", "expect to", "will provide an update at 14:00") rather than risky over-promises.',
    grammarAr:
      'أثناء الأعطال أو الأزمات العامة يصنع التركيب النحوي الفارق في ثقة الجمهور. تجنّب صيغ المبني للمجهول المراوغة (Mistakes were made) التي تثير الغضب؛ واستخدم المبني للمعلوم لتحمل المسؤولية الصادقة (We failed to...)، واحتفظ بالمبني للمجهول لوصف إجراءات الإصلاح التقنية. واضبط التوقعات بأفعال واقعية (aim to / expect to) بدل الوعود المبالغ فيها.',
    mistakeWrong: 'Mistakes were unfortunately made by someone, and we promise everything will definitely be 100% fixed in ten minutes.',
    mistakeRight: 'We take full responsibility for this service interruption; our engineers are isolating the fault and will share a verified timeline by 14:00.',
    mistakeTipAr:
      'الجمع بين التهرب من المسؤولية بالمبني للمجهول وتقديم وعد قطعي غير مضمون (100% fixed in ten minutes) يضاعف الأزمة؛ تحمّل المسؤولية بالمعلوم والتزم بموعد التحديث القادم لا بوقت إصلاح غير مؤكد.',
    grammarDrills: {
      mcqPrompt: 'Which statement demonstrates transparent accountability without making an unrealistic technical promise?',
      mcqOptions: [
        'Regrettably, an error occurred somewhere and users were slightly inconvenienced.',
        'We apologize for the billing outage; our engineers are restoring services now and will post our next verified update at 16:00 UTC.',
        'Nothing serious happened, and everything will definitely be perfect within five minutes.',
        'Customers should wait calmly because errors were caused by external luck.',
      ],
      mcqCorrect: 1,
      mcqExplainAr:
        'الصياغة الثانية تجمع بين الاعتذار الواضح بالمعلوم (We apologize)، وتوضيح الإجراء الجاري، والالتزام بموعد تحديث موثوق دون وعود متسرعة.',
      fillBefore: 'Rather than speculating prematurely, our incident team commits ',
      fillAfter: ' publishing a full root-cause summary within forty-eight hours.',
      fillAnswer: 'to',
      fillHint: 'preposition required after "commit" before a gerund (-ing)',
      builderSentence: 'Prompt transparent updates calm anxious stakeholders far more effectively than delayed polished statements.',
      builderAr: 'تهدئ التحديثات السريعة والشفافة قلق المعنيين بفاعلية أكبر بكثير من البيانات المصقولة المتأخرة.',
    },
    vocab: [
      ['outage', '/ˈaʊ.tɪdʒ/', 'noun', 'انقطاع مؤقت للخدمة أو الطاقة', 'A two-hour payment outage disrupted regional e-commerce checkouts nationwide.', 'عطّل انقطاع خدمة الدفع لساعتين عمليات الشراء الإلكتروني على مستوى البلاد.'],
      ['transparent', '/trænˈspær.ənt/', 'adjective', 'شفاف / صريح وواضح', 'Transparent incident updates earn far more goodwill than corporate silence.', 'تكسب تحديثات الحوادث الشفافة ثقة أكبر بكثير من صمت الشركات.'],
      ['evasive', '/ɪˈveɪ.sɪv/', 'adjective', 'مراوغ / متهرّب من الإجابة المباشرة', 'Journalists immediately pushed back against the spokesperson’s evasive answers.', 'اعترض الصحفيون فوراً على إجابات المتحدث المراوغة.'],
      ['root cause', '/ˌruːt ˈkɔːz/', 'noun phrase', 'السبب الجذري للمشكلة', 'Restoring power came first; identifying the root cause followed overnight.', 'جاءت إعادة الكهرباء أولاً، وتبعها تحديد السبب الجذري خلال الليل.'],
      ['damage control', '/ˈdæm.ɪdʒ kənˌtrəʊl/', 'noun phrase', 'احتواء الأضرار / إدارة تداعيات الأزمة', 'Swift recalls are essential damage control when product safety is questioned.', 'الاستدعاء السريع ضرورة لاحتواء الأضرار حين تُثار تساؤلات حول سلامة المنتج.'],
      ['reassure', '/ˌriː.əˈʃʊər/', 'verb', 'يطمئن / يزيل القلق', 'Clear hourly status logs helped reassure anxious enterprise administrators.', 'ساعدت سجلات الحالة الساعية الواضحة في طمأنة مديري الأنظمة القلقين.'],
      ['preempt', '/ˌpriːˈempt/', 'verb', 'يستبق (شائعة أو أزمة) بخطوة مبكرة', 'Publishing an honest FAQ helped preempt social-media panic.', 'ساعد نشر أسئلة شائعة صريحة في استباق الذعر على وسائل التواصل.'],
      ['candor', '/ˈkæn.dər/', 'noun', 'صراحة متزنة ومباشرة', 'Clients praised the CEO’s candor when she disclosed the shipping backlog early.', 'أشاد العملاء بصراحة الرئيسة التنفيذية حين أفصحت مبكراً عن تكدس الشحنات.'],
      ['remediation', '/rɪˌmiː.diˈeɪ.ʃən/', 'noun', 'معالجة تصحيحية / خطة إصلاح جذرية', 'The post-incident report outlined three technical remediation steps.', 'حدّد تقرير ما بعد الحادث ثلاث خطوات معالجة تقنية جذرية.'],
      ['under-promise', '/ˌʌn.dəˈprɒm.ɪs/', 'verb', 'يقدّم تقديراً متحفظاً وواقعياً (لتجاوزه عملياً)', 'During supply crises, seasoned managers under-promise on delivery windows and over-deliver.', 'في أزمات التوريد، يقدّم المديرون المتمرسون تقديرات متحفظة لمواعيد التسليم ويتجاوزونها عملياً.'],
    ],
    dialogue: [
      ['Tamer', 'Our cloud portal just suffered a regional outage—support lines are flooding. Should we wait until engineers finish fixing it before posting anything?'],
      ['Leila', 'Definitely not! Silence looks evasive and fuels rumors. Post an initial transparent notice within ten minutes to preempt panic.'],
      ['Tamer', 'Should I tell customers we’ll be fully back online by 2 PM?'],
      ['Leila', 'No—under-promise until we isolate the root cause. Say we take full responsibility, share what is currently being restored, and commit to another update at 2 PM.'],
      ['Tamer', 'That candor makes total sense. Reassuring people with honest cadence is the smartest damage control we have.'],
    ],
    listeningContextAr:
      'يتشاور تامر وليلى على وجه السرعة أثناء انقطاع مفاجئ في بوابة الحوسبة السحابية لصياغة أول بيان رسمي للعملاء.',
    listeningQ: {
      question: 'Why does Leila advise against promising full restoration by 2 PM?',
      options: [
        'Because engineers have not yet identified the root cause, so an unverified promise could backfire.',
        'Because she wants to keep the outage secret until tomorrow.',
        'Because customers do not read status updates posted before evening.',
        'Because remediation usually takes several weeks.',
      ],
      correct: 0,
      explanation: 'Leila advises under-promising until the root cause is isolated, committing instead to a verified update at 2 PM.',
    },
    readingParagraphs: [
      'Organizations are rarely judged solely by whether an unexpected outage occurs; they are judged by how they communicate during the first critical hour. When teams panic and retreat into silence—or release evasive statements claiming "unforeseen difficulties were experienced"—customer frustration hardens into lasting distrust. Effective damage control begins with prompt candor: acknowledging the disruption in plain active language, stating clearly who is affected, and outlining immediate workarounds to reassure anxious users.',
      'Equally decisive is managing expectations with discipline. Under intense pressure, spokespeople often feel tempted to guess an optimistic recovery time, yet missing a public deadline destroys credibility twice as fast. Experienced crisis leads deliberately under-promise on uncertain technical timelines while over-delivering on communication frequency. Publishing regular transparent updates helps preempt wild speculation online. Once stability returns, sharing an honest root cause analysis and concrete remediation commitments transforms an embarrassing failure into evidence of institutional reliability.',
    ],
    readingQ: {
      question: 'What double mistake do spokespeople often make under crisis pressure according to the passage?',
      options: [
        'Sharing too many hourly status updates and apologizing too clearly.',
        'Retreating into evasive language or guessing overly optimistic recovery deadlines.',
        'Publishing a root-cause report before customers notice an outage.',
        'Delegating technical remediation to software engineers.',
      ],
      correct: 1,
      explanation: 'The passage warns against both evasive statements/silence and guessing optimistic recovery times that get missed.',
    },
    speakingScenarioAr:
      'أنت مدير العمليات في منصة حجز تذاكر، وتواجهون تعطلاً مفاجئاً في الدفع الإلكتروني قبل حفل كبير؛ تسجّل بياناً صوتياً هادئاً وشفافاً للمستخدمين في 60 ثانية.',
    speakingPromptEn:
      'Deliver a calm, 60-second crisis update to customers experiencing a checkout outage. Take active responsibility, explain what is being done, set a realistic next-update window, and use at least three target words.',
    speakingPromptAr:
      'ألقِ تحديث أزمة هادئاً مدته 60 ثانية للعملاء أثناء عطل في الدفع الإلكتروني، متحملاً المسؤولية بوضوح ومحدداً موعد التحديث القادم بواقعية، مع توظيف ثلاث مفردات من الدرس.',
    writingType: 'public incident advisory',
    writingPromptEn:
      'Write a formal public incident email (175–220 words) from a fintech company addressing a three-hour mobile-transfer outage, confirming user funds are safe, explaining immediate remediation, and committing to transparent follow-up. Use at least four target words.',
    writingPromptAr:
      'اكتب رسالة بيان رسمي للعملاء (175-220 كلمة) من شركة تقنية مالية تعالج فيها انقطاعاً لمدة ثلاث ساعات في التحويلات البنكية، مطمئنةً العملاء على أمان أموالهم وموضحة خطوات المعالجة، باستخدام أربع مفردات من الدرس على الأقل.',
    writingModel:
      'Subject: Service Update & Apology — Today’s Mobile Transfer Outage\n\nDear Valued Customer,\n\nWe are writing with complete candor regarding today’s three-hour outage affecting mobile bank transfers between 09:15 and 12:20 local time. First and foremost, we want to reassure you that all customer balances and personal credentials remained fully encrypted and untouched throughout the incident.\n\nWe take full responsibility for this disruption. Rather than offering evasive assurances, we want to share what we know right now: preliminary diagnostics indicate that a faulty routing update triggered severe database congestion. While core transfer services are now restored, pending queued transactions are currently being reconciled in chronological order. To under-promise responsibly, we expect all delayed receipts to clear by 16:00 today, and we commit to posting hourly transparent progress logs on our status page to preempt any confusion.\n\nImmediate damage control also includes waiving all instant-transfer fees for the next seventy-two hours. Within forty-eight hours, our engineering team will publish a detailed root cause report outlining permanent remediation safeguards so this failure cannot recur. Thank you for your patience and trust.\n\nSincerely,\nOperations Leadership Team',
  },

  // =========================================================================
  // DAY 112 — Technology Ethics & Algorithmic Accountability
  // =========================================================================
  {
    day: 112,
    phase: 4,
    cefr: 'B2',
    title: 'Technology Ethics & Algorithmic Accountability',
    titleAr: 'أخلاقيات التكنولوجيا والمساءلة الخوارزمية',
    theme: 'AI Governance, Digital Rights & Ethical Design',
    grammarTitle: 'Complex Relative Clauses (Preposition + which/whom) & Cleft Sentences for Focus',
    grammarTitleAr: 'جمل الوصل الرسمية المتقدمة (حرف جر + which/whom) والجمل الانقسامية للتأكيد',
    grammarFormula: 'the dataset on which the model relies | the framework within which AI operates | What matters most is... | It is opaque bias that...',
    grammarEn:
      'Discussing abstract technological and ethical dilemmas at B2 demands crisp subordination. Use formal relative clauses with prepositions ("the criteria by which applicants are ranked", "the safeguards without which public trust erodes") and cleft sentences ("What troubles ethicists most is the lack of recourse", "It is historical bias—not malicious intent—that distorts outcomes") to spotlight exact arguments cleanly.',
    grammarAr:
      'يتطلب النقاش حول أخلاقيات التكنولوجيا والذكاء الاصطناعي في مستوى B2 دقة في الجمل التابعة. نستخدم جمل الوصل الرسمية المسبوقة بحرف جر (the criteria by which... / the safeguards without which...)، والجمل الانقسامية للتأكيد (What troubles ethicists most is... / It is X that...) لتسليط الضوء بدقة على جوهر الحجة.',
    mistakeWrong: 'The training data which the hiring algorithm depends on it contains historic gender bias.',
    mistakeRight: 'The training data on which the hiring algorithm depends contains historic gender bias.',
    mistakeTipAr:
      'تأثير العربية («البيانات التي تعتمد الخوارزمية *عليها*») يدفع المتعلم لإضافة ضمير عائد زائد (it) في نهاية جملة الوصل الإنجليزية. احذف الضمير العائد تماماً وضع حرف الجر قبل which في الأسلوب الرسمي (on which... depends).',
    grammarDrills: {
      mcqPrompt: 'Regulators must audit the historical datasets _____ automated credit-scoring models are trained.',
      mcqOptions: [
        'on which',
        'on that',
        'which on them',
        'in whom',
      ],
      mcqCorrect: 0,
      mcqExplainAr:
        'في جملة الوصل الرسمية نضع حرف الجر on مباشرة قبل which (ولا يُستخدم that أبداً بعد حرف جر ولا نضيف ضميراً عائداً).',
      fillBefore: '',
      fillAfter: ' concerns privacy advocates most is how effortlessly biometric data can be repurposed without informed consent.',
      fillAnswer: 'What',
      fillHint: 'word opening a Wh-cleft sentence for emphasis (W...)',
      builderSentence: 'It is algorithmic opacity rather than automation itself that undermines civic accountability.',
      builderAr: 'إن غموض الخوارزميات—لا الأتمتة بحد ذاتها—هو ما يقوّض المساءلة المدنية.',
    },
    vocab: [
      ['algorithmic', '/ˌæl.ɡəˈrɪð.mɪk/', 'adjective', 'خوارزمي / متعلق بالخوارزميات', 'Independent audits help detect algorithmic discrimination in loan approvals.', 'تساعد التدقيقات المستقلة في كشف التمييز الخوارزمي في الموافقات الائتمانية.'],
      ['opacity', '/əʊˈpæs.ə.ti/', 'noun', 'غموض / انعدام الشفافية ("الصندوق الأسود")', 'Model opacity makes it nearly impossible for rejected applicants to appeal.', 'يجعل غموض النماذج من شبه المستحيل على المتقدمين المرفوضين تقديم طعن.'],
      ['consent', '/kənˈsent/', 'noun / verb', 'موافقة مستنيرة / يوافق', 'Buried forty-page terms rarely represent meaningful user consent.', 'نادراً ما تمثل الشروط المدفونة في أربعين صفحة موافقة مستنيرة حقيقية للمستخدم.'],
      ['surveillance', '/sɜːˈveɪ.ləns/', 'noun', 'مراقبة واسعة النطاق', 'Cities must weigh public safety against intrusive facial-recognition surveillance.', 'يجب على المدن الموازنة بين السلامة العامة والمراقبة المتطفلة بالتعرف على الوجوه.'],
      ['autonomy', '/ɔːˈtɒn.ə.mi/', 'noun', 'استقلالية إنسانية وحرية قرار', 'Ethical software design respects human autonomy instead of exploiting impulses.', 'يحترم التصميم البرمجي الأخلاقي استقلالية الإنسان بدلاً من استغلال اندفاعاته.'],
      ['recourse', '/rɪˈkɔːs/', 'noun', 'حق التظلم / ملاذ قانوني للمراجعة', 'Citizens denied benefits by automated tools must have rapid human recourse.', 'يجب أن يمتلك المواطنون المرفوضون من أدوات آلية ملاذاً سريعاً للمراجعة البشرية.'],
      ['disproportionate', '/ˌdɪs.prəˈpɔː.ʃən.ət/', 'adjective', 'غير متناسب / متفاوت بشكل ظالم', 'Flawed screening tools often impose a disproportionate burden on minority groups.', 'غالباً ما تفرض أدوات الفرز المعيبة عبئاً غير متناسب على الأقليات.'],
      ['proprietary', '/prəˈpraɪ.ə.tər.i/', 'adjective', 'حصري / مملوك لشركة ومغلق المصدر', 'Because the scoring engine is proprietary, outside auditors cannot inspect its code.', 'نظراً لأن محرك التقييم حصري ومغلق المصدر، لا يستطيع المدققون الخارجيون فحص شيفرته.'],
      ['perpetuate', '/pəˈpetʃ.u.eɪt/', 'verb', 'يُكرّس / يُديم (مشكلة أو تحيزاً)', 'Unchecked training archives can perpetuate decades-old hiring inequalities.', 'يمكن لأرشيفات التدريب غير المفحوصة أن تكرّس تفاوتات توظيف عمرها عقود.'],
      ['traceable', '/ˈtreɪ.sə.bəl/', 'adjective', 'قابل للتتبع والتوثيق', 'High-stakes medical software requires traceable decision logs for every diagnosis.', 'تتطلب البرمجيات الطبية الحساسة سجلات قرار قابلة للتتبع لكل تشخيص.'],
    ],
    dialogue: [
      ['Dr. Amira', 'What troubles me most about automated résumé screening isn’t the speed—it’s the opacity.'],
      ['Karim', 'How so? Doesn’t software remove subjective human prejudice from hiring?'],
      ['Dr. Amira', 'Only in theory. The historical hiring records on which those models are trained often perpetuate past inequities, creating disproportionate rejections for qualified career-switchers.'],
      ['Karim', 'So without traceable criteria and human recourse, rejected candidates never even know why they were filtered out.'],
      ['Dr. Amira', 'Exactly. It is meaningful consent and independent auditing—not blind faith in code—that protect human autonomy.'],
    ],
    listeningContextAr:
      'تتحاور الدكتورة أميرة مع كريم في ندوة عن الذكاء الاصطناعي حول مخاطر فرز السير الذاتية الآلي وأهمية الشفافية وحق المراجعة البشرية.',
    listeningQ: {
      question: 'Why does Dr. Amira disagree that automated screening automatically eliminates bias?',
      options: [
        'Because hiring software runs too slowly for large companies.',
        'Because models trained on biased historical records can perpetuate existing inequalities.',
        'Because career-switchers refuse to submit digital résumés.',
        'Because human reviewers never read algorithmic logs.',
      ],
      correct: 1,
      explanation: 'Dr. Amira explains that training models on flawed historical records perpetuates past inequities rather than removing prejudice.',
    },
    readingParagraphs: [
      'From credit limits to hospital triage, automated decision systems quietly shape opportunities once reserved for human judgment. Proponents argue that algorithmic scoring accelerates bureaucracy and minimizes inconsistent decisions. Yet what worries technology ethicists most is the institutional opacity within which many commercial tools operate. When proprietary models rely on historical records skewed by social inequities, automation does not erase prejudice—it can silently perpetuate disparities at massive scale while imposing disproportionate harms on under-represented communities.',
      'Addressing these risks requires more than voluntary corporate pledges. First, the criteria by which high-stakes systems evaluate citizens must remain traceable to independent regulators. Second, meaningful user consent should never be buried inside unreadable legal banners, nor should constant workplace surveillance erode employee autonomy. Above all, it is accessible human recourse—the guaranteed right to ask for a clear explanation and challenge an automated verdict—that separates responsible digital innovation from unchecked algorithmic governance.',
    ],
    readingQ: {
      question: 'According to the passage, what is the key safeguard that distinguishes responsible innovation from unchecked governance?',
      options: [
        'Voluntary corporate ethics pledges signed each year.',
        'Removing all automation from hospitals and financial institutions.',
        'Accessible human recourse allowing people to request explanations and appeal automated verdicts.',
        'Replacing legal terms with longer privacy banners.',
      ],
      correct: 2,
      explanation: 'The final sentence highlights accessible human recourse—the right to explanation and appeal—as the decisive boundary.',
    },
    speakingScenarioAr:
      'تشارك في مؤتمر تقني للإجابة على سؤال الجمهور: «هل ينبغي السماح للشركات باستخدام الذكاء الاصطناعي لتقييم المتقدمين للوظائف؟».',
    speakingPromptEn:
      'Present a balanced 60-second ethical argument on automated hiring or facial-recognition technology. Include at least one formal preposition+which clause and one cleft sentence ("What matters most is..." / "It is... that...").',
    speakingPromptAr:
      'قدّم حجة أخلاقية متوازنة مدتها 60 ثانية حول التوظيف الآلي أو تقنيات التعرف على الوجوه، موظفاً جملة وصل رسمية مع حرف جر وجملة انقسامية للتأكيد.',
    writingType: 'opinion essay',
    writingPromptEn:
      'Write a focused B2 opinion essay (175–220 words) on why algorithmic systems used in public services (healthcare, lending, or hiring) require mandatory independent audits and human recourse. Use cleft sentences, formal relative clauses, and at least four target words.',
    writingPromptAr:
      'اكتب مقال رأي مركزاً بمستوى B2 (175-220 كلمة) حول ضرورة التدقيق المستقل وحق المراجعة البشرية في الأنظمة الخوارزمية للخدمات العامة، باستخدام الجمل الانقسامية وجمل الوصل الرسمية وأربع مفردات من الدرس على الأقل.',
    writingModel:
      'Automated scoring tools promise faster public administration, yet efficiency without accountability carries severe social costs. When banks, hospitals, or ministries deploy predictive models, it is the hidden opacity of proprietary software—rather than deliberate malice—that poses the greatest democratic risk. The historical archives on which such algorithmic systems depend frequently encode outdated social gaps; left unexamined, code can perpetuate systemic bias at industrial speed, inflicting disproportionate setbacks on vulnerable families.\n\nWhat citizens need most is enforceable transparency rather than vague industry slogans. First, any automated platform through which essential services are allocated must maintain traceable audit trails open to independent reviewers. Second, genuine user consent requires plain-language disclosure whenever predictive analytics—or workplace surveillance tools—monitor behavior, ensuring technology supports rather than shrinks human autonomy.\n\nFinally, no automated verdict affecting a person’s livelihood should ever be final. Guaranteeing rapid human recourse allows individuals to contest errors and forces institutions to correct faulty training data promptly. Innovation thrives on public confidence; embedding ethical accountability from the design stage is the only foundation on which trustworthy digital services can endure.',
  },

  // =========================================================================
  // DAY 113 — Behavioral Economics & Cognitive Biases
  // =========================================================================
  {
    day: 113,
    phase: 4,
    cefr: 'B2',
    title: 'Behavioral Economics & Cognitive Biases',
    titleAr: 'الاقتصاد السلوكي والتحيزات المعرفية في اتخاذ القرار',
    theme: 'Decision Science, Consumer Psychology & Rationality',
    grammarTitle: 'Complex Comparative Correlatives (The more..., the more...) & Participial Reduction',
    grammarTitleAr: 'تراكيب المقارنة التلازمية (كلما... كلما...) واختصار الجمل بأسماء الفاعل والمفعول',
    grammarFormula: 'The + comparative + Subject + Verb, the + comparative + Subject + Verb | Faced with / Driven by / Anchored to..., people tend to...',
    grammarEn:
      'Behavioral science writing constantly links variables proportionally and describes mental triggers concisely. Use double comparatives ("The more options consumers face, the less satisfied they often feel") and past-participle opening clauses ("Anchored to an inflated original price, shoppers misjudge a discount’s true value"). Watch for dangling participles: the subject immediately after the comma MUST be the one affected by the participle!',
    grammarAr:
      'تكثر في نصوص الاقتصاد السلوكي صيغ التناسب الطردي والعكسي (The more..., the less...) والجمل الافتتاحية باسم المفعول (Faced with... / Anchored to...) لوصف المحفزات الذهنية بإيجاز. احذر من «اسم المفعول المعلّق»: يجب أن يكون الفاعل بعد الفاصلة مباشرة هو الشخص أو الشيء الذي يصفه اسم المفعول.',
    mistakeWrong: 'Influenced by loss aversion, the failing investment was kept by the manager for three more years.',
    mistakeRight: 'Influenced by loss aversion, the manager held onto the failing investment for three more years.',
    mistakeTipAr:
      'الخطأ في الجملة الأولى هو أن اسم المفعول Influenced يصف «المدير» وليس «الاستثمار»، لذا يجب أن يبدأ الجزء الثاني بـ the manager لا the failing investment.',
    grammarDrills: {
      mcqPrompt: '_____ consumers invest in a struggling project, _____ reluctant they become to abandon it.',
      mcqOptions: [
        'More / more',
        'The more / the more',
        'As more / so more',
        'The most / the most',
      ],
      mcqCorrect: 1,
      mcqExplainAr:
        'التركيب القياسي للتناسب الطردي («كلما... كلما...») في الإنجليزية هو The + صيغة مقارنة، The + صيغة مقارنة (The more..., the more...).',
      fillBefore: '',
      fillAfter: ' with twelve nearly identical insurance tiers, many applicants postpone choosing altogether.',
      fillAnswer: 'Faced',
      fillHint: 'past participle opening clause meaning "when confronted with" (F...)',
      builderSentence: 'Driven by confirmation bias investors often ignore warnings that contradict their original forecast.',
      builderAr: 'بدافع من التحيز التأكيدي، غالباً ما يتجاهل المستثمرون التحذيرات التي تناقض توقعهم الأصلي.',
    },
    vocab: [
      ['cognitive bias', '/ˈkɒɡ.nə.tɪv ˈbaɪ.əs/', 'noun phrase', 'تحيّز معرفي / خطأ منهجي في التفكير', 'Recognizing our own cognitive bias is the first step toward fairer hiring.', 'إدراك تحيزنا المعرفي هو الخطوة الأولى نحو توظيف أكثر عدالة.'],
      ['sunk-cost fallacy', '/ˌsʌŋkˈkɒst ˈfæl.ə.si/', 'noun phrase', 'مغالطة التكلفة الغارقة (الاستمرار لئلا يضيع ما أُنفق)', 'The sunk-cost fallacy keeps companies funding obsolete software simply because they paid millions already.', 'تُبقي مغالطة التكلفة الغارقة الشركات تنفق على برامج متقادمة لمجرد أنها دفعت ملايين سابقاً.'],
      ['loss aversion', '/ˈlɒs əˌvɜː.ʃən/', 'noun phrase', 'النفور من الخسارة (ألم الخسارة أشد من فرحة الربح)', 'Due to loss aversion, losing $100 hurts roughly twice as much as winning $100 feels good.', 'بسبب النفور من الخسارة، يؤلم فقدان مئة دولار بنحو ضعف فرحة ربحها.'],
      ['anchoring', '/ˈæŋ.kər.ɪŋ/', 'noun', 'الارتكاز الذهني على أول رقم أو معلومة', 'Listing a $900 "original price" uses anchoring to make $450 look like a bargain.', 'يستخدم عرض «سعر أصلي» 900 دولار تأثير الارتكاز ليبدو 450 دولاراً صفقة رائعة.'],
      ['nudge', '/nʌdʒ/', 'noun / verb', 'دَفعة سلوكية لطيفة لتوجيه الخيار دون إكراه', 'Making organ donation opt-out acts as a powerful policy nudge.', 'يعمل جعل التبرع بالأعضاء افتراضياً كدفعة سلوكية قوية في السياسات العامة.'],
      ['heuristic', '/hjʊəˈrɪs.tɪk/', 'noun', 'اختصار ذهني سريع لاتخاذ القرار', 'Mental heuristics save energy daily, yet they misfire in unfamiliar statistical problems.', 'توفر الاختصارات الذهنية الطاقة يومياً، لكنها تخطئ في المسائل الإحصائية غير المألوفة.'],
      ['confirmation bias', '/ˌkɒn.fəˈmeɪ.ʃən ˈbaɪ.əs/', 'noun phrase', 'تحيّز تأكيدي (البحث عما يؤيد قناعتنا فقط)', 'Confirmation bias leads readers to share headlines that flatter their existing views.', 'يقود التحيز التأكيدي القراء لمشاركة العناوين التي توافق قناعاتهم المسبقة.'],
      ['irrational', '/ɪˈræʃ.ən.əl/', 'adjective', 'غير عقلاني / منافٍ للمنطق المحض', 'Behavioral economists show that human spending is predictably irrational.', 'يُظهر علماء الاقتصاد السلوكي أن إنفاق البشر غير عقلاني بنمط يمكن التنبؤ به.'],
      ['framing', '/ˈfreɪ.mɪŋ/', 'noun', 'تأطير المعلومة وطريقة عرضها', 'Subtle framing—"90% fat-free" instead of "10% fat"—dramatically alters sales.', 'يغيّر التأطير الدقيق—«خالي من الدهون 90%» بدل «10% دهون»—المبيعات بشكل كبير.'],
      ['default', '/dɪˈfɔːlt/', 'noun / adjective', 'خيار افتراضي تلقائي', 'Setting automatic retirement savings as the default doubled employee participation.', 'ضاعف جعل الادخار التقاعدي التلقائي هو الخيار الافتراضي مشاركة الموظفين.'],
    ],
    dialogue: [
      ['Hatem', 'Why on earth did our studio spend another six months polishing an app nobody downloads?'],
      ['Nour', 'Classic sunk-cost fallacy! The more money leadership poured into version one, the harder they found it to walk away.'],
      ['Hatem', 'True—and driven by confirmation bias, we kept celebrating the two glowing reviews while ignoring forty uninstall notes.'],
      ['Nour', 'Plus, look at our pricing page: anchoring users to a pricey enterprise tier actually helped, yet twelve confusing add-ons paralyzed signups.'],
      ['Hatem', 'Good lesson. Next launch, let’s simplify the default plan and design an honest nudge instead of fighting human psychology.'],
    ],
    listeningContextAr:
      'يحلل حاتم ونور سبب استمرار شركتهما طويلاً في تطوير تطبيق ضعيف الإقبال، ويربطان ذلك بمفاهيم الاقتصاد السلوكي والتحيزات الذهنية.',
    listeningQ: {
      question: 'How did confirmation bias affect the studio’s team according to Hatem?',
      options: [
        'They lowered the enterprise tier price too early.',
        'They focused on two positive reviews while ignoring dozens of negative signals.',
        'They deleted all customer feedback after version one.',
        'They simplified the default plan too aggressively.',
      ],
      correct: 1,
      explanation: 'Hatem notes that confirmation bias made them celebrate two glowing reviews while ignoring forty uninstall notes.',
    },
    readingParagraphs: [
      'Classical economics long assumed that shoppers and investors weigh costs calmly like pocket calculators. Behavioral economists dismantled that myth by showing how predictably irrational everyday choices actually are. Relying on mental heuristics to navigate busy lives, people fall prey to systematic cognitive bias. Anchored to the first number heard in a negotiation, buyers misjudge fair value; driven by loss aversion, savers cling to declining shares far longer than logic justifies. Similarly, the sunk-cost fallacy traps teams in failing ventures: the more effort an organization has already spent, the more reluctant executives feel to cut their losses.',
      'Crucially, understanding these quirks empowers smarter institutional design—not manipulation. Rather than lecturing citizens about willpower, policymakers use ethical framing and a gentle nudge to align convenience with long-term wellbeing. Making clean-energy billing or pension enrollment the automatic default dramatically boosts participation while preserving full freedom to opt out. The more consciously leaders account for confirmation bias and decision fatigue, the wiser their strategies become.',
    ],
    readingQ: {
      question: 'How do policymakers ethically apply behavioral economics according to the second paragraph?',
      options: [
        'By removing citizens’ freedom to choose their own pension plans.',
        'By using helpful defaults and gentle nudges while preserving the freedom to opt out.',
        'By lecturing consumers more frequently about willpower and calculation.',
        'By exploiting loss aversion to sell more consumer products.',
      ],
      correct: 1,
      explanation: 'The second paragraph explains that ethical nudges and helpful defaults boost beneficial participation while keeping full freedom to opt out.',
    },
    speakingScenarioAr:
      'تتحدث في لقاء معرفي قصير وتشرح لزملائك مثالاً واقعياً من حياتك أو عملك أثّر فيه تحيز معرفي (مثل التكلفة الغارقة أو الارتكاز السعري) على قرار ما.',
    speakingPromptEn:
      'Explain one cognitive bias you have noticed in shopping, investing, or project management in 60 seconds. Use one "The more..., the more..." sentence and one participial opening clause ("Driven by..." / "Faced with...").',
    speakingPromptAr:
      'اشرح في 60 ثانية تحيزاً معرفياً لاحظته في التسوق أو العمل أو إدارة المشاريع، مستخدماً صيغة «كلما... كلما...» وجملة افتتاحية باسم المفعول.',
    writingType: 'explanatory essay',
    writingPromptEn:
      'Write a clear explanatory essay (175–220 words) illustrating how two cognitive biases—such as the sunk-cost fallacy, anchoring, or confirmation bias—affect workplace or consumer decisions, and how teams can counteract them. Use double comparatives, participial openers, and at least four target words.',
    writingPromptAr:
      'اكتب مقالاً تفسيرياً واضحاً (175-220 كلمة) يشرح كيف يؤثر تحيزان معرفيان على قرارات العمل أو المستهلكين، وكيف يمكن للفرق التغلب عليهما، مستخدماً صيغة التناسب وجمل اسم المفعول وأربع مفردات من الدرس على الأقل.',
    writingModel:
      'Even seasoned professionals pride themselves on objective analysis, yet behavioral economics reveals how subtly cognitive bias bends everyday judgment. Faced with uncertainty, the human brain defaults to fast mental heuristics that often produce predictably irrational outcomes.\n\nTwo patterns appear constantly in modern offices. First, driven by the sunk-cost fallacy, managers frequently extend troubled software or marketing projects simply to avoid admitting earlier budgets were wasted. The longer a team defends a struggling initiative, the more painful canceling it feels—a classic expression of loss aversion. Second, confirmation bias quietly distorts strategy reviews: convinced of an initial hypothesis, leaders celebrate supportive anecdotes while dismissing contradictory customer data. Even simple framing or price anchoring can skew vendor negotiations before real comparisons begin.\n\nFortunately, organizations can design structural counterweights rather than relying on willpower alone. Making independent pre-launch reviews the default procedure forces teams to examine opposing evidence early. Similarly, adopting a "fresh-eyes" nudge—asking whether a new director would fund the project today—breaks emotional attachment to past spending. The more transparently teams surface hidden assumptions, the sharper and calmer their strategic choices become.',
  },

  // =========================================================================
  // DAY 114 — Cross-Cultural Leadership & Global Teams
  // =========================================================================
  {
    day: 114,
    phase: 4,
    cefr: 'B2',
    title: 'Cross-Cultural Leadership & Global Teams',
    titleAr: 'القيادة عبر الثقافات وإدارة الفرق العالمية متعددة الجنسيات',
    theme: 'Intercultural Intelligence, Communication Styles & Hybrid Norms',
    grammarTitle: 'Contrastive Clause Architecture (Whereas / While / Unlike) & Generic Tendency Hedging',
    grammarTitleAr: 'تراكيب المقارنة الثقافية الدقيقة وتجنب التعميم النمطي بالتحفظ اللغوي',
    grammarFormula: 'Whereas [Culture A] tends to favor..., [Culture B] often prioritizes... | Rather than assuming X, leaders should...',
    grammarEn:
      'Discussing cultural differences without slipping into crude stereotypes requires linguistic precision. Pair balanced contrast structures ("Whereas low-context communicators value explicit written recaps, high-context colleagues often read subtle relational cues") with careful tendency verbs ("tend to", "often lean toward", "are generally accustomed to"). Never write absolute generalizations like "All Germans are blunt" or "All Arabs are indirect."',
    grammarAr:
      'يتطلب الحديث عن الفروق الثقافية دون الوقوع في القوالب النمطية دقة لغوية عالية. اجمع بين تراكيب المقارنة المتوازنة (Whereas / While) وأفعال الميل والاحتمال (tend to / often prioritize / are generally accustomed to) بدلاً من التعميم المطلق الخاطئ.',
    mistakeWrong: 'Northern Europeans are always rude in feedback, while Middle Eastern managers never criticize anyone directly.',
    mistakeRight: 'Whereas northern European teams often favor direct, explicit critique, many Middle Eastern workplaces tend to cushion negative feedback to preserve harmony.',
    mistakeTipAr:
      'تجنّب كلمات التعميم المطلق (always / never) والأوصاف الحكمية (rude) عند مناقشة الثقافات؛ استخدم وصفاً محايداً مهنياً مع tend to و often و whereas.',
    grammarDrills: {
      mcqPrompt: '_____ some international colleagues treat silence as thoughtful reflection, others may interpret a long pause as hesitation or disagreement.',
      mcqOptions: [
        'Despite',
        'Whereas',
        'However',
        'Because of',
      ],
      mcqCorrect: 1,
      mcqExplainAr:
        'الرابط Whereas يربط بين جملتين كاملتين لإبراز التباين المباشر بين نمطين ثقافيين داخل جملة واحدة متماسكة.',
      fillBefore: 'Rather than ',
      fillAfter: ' that a brief email signals anger, ask clarifying questions to understand your colleague’s norms.',
      fillAnswer: 'assuming',
      fillHint: 'gerund (-ing) following "Rather than" (assume)',
      builderSentence: 'Explicit team charters prevent misunderstandings across time zones and contrasting communication styles.',
      builderAr: 'تمنع مواثيق الفريق الصريحة سوء الفهم عبر المناطق الزمنية وأساليب التواصل المتباينة.',
    },
    vocab: [
      ['high-context', '/ˌhaɪˈkɒn.tekst/', 'adjective', 'عالي السياق (يعتمد على التلميح والعلاقة والسياق)', 'In high-context cultures, reading unspoken cues matters as much as literal words.', 'في الثقافات عالية السياق، لا تقل قراءة الإشارات غير المنطوقة أهمية عن الكلمات الحرفية.'],
      ['low-context', '/ˌləʊˈkɒn.tekst/', 'adjective', 'منخفض السياق (صريح ومباشر ومفصّل لفظياً)', 'Low-context teams typically confirm every meeting action item in explicit bullet points.', 'تؤكد الفرق ذات السياق المنخفض عادةً كل بند عمل في نقاط مكتوبة صريحة.'],
      ['hierarchy', '/ˈhaɪə.rɑː.ki/', 'noun', 'تسلسل هرمي / تراتبية وظيفية', 'Flat Nordic workplaces minimize formal hierarchy during brainstorming sessions.', 'تُقلّص بيئات العمل الإسكندنافية المسطحة من التراتبية الرسمية أثناء العصف الذهني.'],
      ['psychological safety', '/ˌsaɪ.kəlˈɒdʒ.ɪ.kəl ˈseɪf.ti/', 'noun phrase', 'الأمان النفسي (القدرة على إبداء الرأي دون خوف)', 'Psychological safety enables junior engineers across every country to flag risks early.', 'يمكّن الأمان النفسي المهندسين المبتدئين في كل بلد من الإبلاغ عن المخاطر مبكراً.'],
      ['asynchronous', '/eɪˈsɪŋ.krə.nəs/', 'adjective', 'غير متزامن (لا يتطلب الحضور في اللحظة ذاتها)', 'Clear asynchronous documentation protects teammates in Manila and Cairo from midnight calls.', 'يحمي التوثيق غير المتزامن الواضح الزملاء في مانيلا والقاهرة من مكالمات منتصف الليل.'],
      ['stereotype', '/ˈster.i.ə.taɪp/', 'noun / verb', 'صورة نمطية جامدة / ينمّط', 'Cultural frameworks describe broad averages, never rigid stereotypes of individuals.', 'تصف الأطر الثقافية متوسطات عامة لا صوراً نمطية جامدة للأفراد.'],
      ['empathy', '/ˈem.pə.θi/', 'noun', 'تعاطف وتفهّم لزاوية نظر الآخر', 'Leading global squads requires curiosity, patience, and genuine cultural empathy.', 'تتطلب قيادة الفرق العالمية فضولاً وصبراً وتعاطفاً ثقافياً حقيقياً.'],
      ['norms', '/nɔːmz/', 'noun (plural)', 'أعراف وقواعد عمل مشتركة', 'Co-creating explicit communication norms avoids friction over response speeds.', 'يمنع وضع أعراف تواصل واضحة بشكل مشترك الاحتكاك حول سرعة الردود.'],
      ['blunt', '/blʌnt/', 'adjective', 'صريح بحدة / مباشر دون تلطيف', 'Feedback perceived as refreshingly honest in Amsterdam can feel unexpectedly blunt in Tokyo.', 'قد تبدو الملاحظات الصريحة المرحَّب بها في أمستردام حادة على نحو غير متوقع في طوكيو.'],
      ['consensus-driven', '/kənˈsen.səsˌdrɪv.ən/', 'adjective', 'قائم على بناء التوافق الجماعي', 'Consensus-driven decisions take longer upfront yet enjoy faster execution later.', 'تستغرق القرارات القائمة على التوافق وقتاً أطول بدايةً لكنها تُنفّذ أسرع لاحقاً.'],
    ],
    dialogue: [
      ['Hanan', 'Our Cairo design team felt slightly deflated after the Berlin lead’s review yesterday—his comments sounded pretty blunt.'],
      ['Jonas', 'I’m glad you flagged that, Hanan. Knowing Markus, he wasn’t upset at all; low-context German engineering reviews tend to skip praise and jump straight to fixes.'],
      ['Hanan', 'Whereas our designers are accustomed to more high-context framing—starting with what worked well before discussing revisions.'],
      ['Jonas', 'Classic mismatch in norms, not respect! Let’s run a brief team charter session next week so we build psychological safety across both hubs.'],
      ['Hanan', 'Great idea—and switching routine status updates to asynchronous memos will also spare everyone exhausting late-night calls.'],
    ],
    listeningContextAr:
      'تناقش حنان ويوناس سوء تفاهم ثقافي حدث بعد مراجعة تصميم بين فريق القاهرة وقائد الفريق في برلين، ويضعان خطة لبناء أعراف عمل مشتركة.',
    listeningQ: {
      question: 'What caused the Cairo design team to feel discouraged after the review?',
      options: [
        'Markus rejected their entire project budget.',
        'A mismatch between direct low-context critique and more relational high-context expectations.',
        'Late-night scheduling conflicts prevented them from attending.',
        'Strict hierarchy stopped junior designers from speaking.',
      ],
      correct: 1,
      explanation: 'Jonas and Hanan identify a difference in communication norms: direct low-context critique sounded blunt to a team expecting balanced high-context framing.',
    },
    readingParagraphs: [
      'As remote engineering hubs span continents, misunderstandings rarely stem from bad intentions—they usually arise from invisible workplace norms. Intercultural researchers often map communication along a spectrum from low-context styles, where clarity depends on explicit literal statements, to high-context traditions, where shared relationships, tone, and subtle cues carry vital weight. Whereas a manager trained in a flat hierarchy might expect junior analysts to interrupt openly during meetings, a colleague from a more formal, consensus-driven culture may wait to share sensitive objections privately.',
      'Effective global leaders never reduce individuals to a rigid stereotype; instead, they treat cultural maps as starting points for empathy and dialogue. Rather than assuming that blunt feedback signals hostility or that quiet reflection signals disengagement, skilled managers co-design explicit team norms covering meeting etiquette, response expectations, and asynchronous documentation. When global squads invest early in psychological safety, differing viewpoints stop creating friction and become a genuine strategic advantage.',
    ],
    readingQ: {
      question: 'How should global managers use intercultural communication frameworks according to the passage?',
      options: [
        'As strict rules predicting how every individual from a country will behave.',
        'As starting points for empathy and designing explicit shared team norms.',
        'As a reason to divide international staff into single-nationality offices.',
        'As a substitute for asynchronous written documentation.',
      ],
      correct: 1,
      explanation: 'The second paragraph stresses never reducing people to stereotypes, instead using frameworks to foster empathy and co-create explicit norms.',
    },
    speakingScenarioAr:
      'تقود فريقاً دولياً يضم أعضاء من القاهرة وبرلين وسنغافورة، وتفتتح جلسة لوضع «ميثاق تواصل مشترك» يوضح كيفية تقديم الملاحظات وتنظيم العمل غير المتزامن.',
    speakingPromptEn:
      'Introduce a 60-second global team charter explaining how your distributed team will balance directness, psychological safety, and asynchronous updates across time zones. Use "whereas" and tendency hedging ("tend to").',
    speakingPromptAr:
      'قدّم في 60 ثانية ميثاق تواصل لفريق عالمي موزع يشرح كيفية الموازنة بين الصراحة والأمان النفسي والتحديثات غير المتزامنة عبر المناطق الزمنية، مستخدماً whereas وعبارات التخفيف.',
    writingType: 'global team charter',
    writingPromptEn:
      'Write a concise global team communication charter (175–220 words) for a newly merged international department bridging high-context and low-context styles. Include balanced contrastive clauses ("Whereas..."), avoid stereotypes, and use at least four target words.',
    writingPromptAr:
      'اكتب ميثاق تواصل موجزاً لفريق عالمي (175-220 كلمة) لقسم دولي مدمج حديثاً يجمع بين أساليب التواصل المباشرة والسياقية، مستخدماً جمل المقارنة المتوازنة وتجنّب التعميم مع أربع مفردات من الدرس على الأقل.',
    writingModel:
      'GLOBAL COLLABORATION CHARTER — PRODUCT & OPERATIONS\n\nAs our Cairo, Amsterdam, and Singapore hubs unite into one international division, our strength depends on turning differing backgrounds into seamless collaboration. Rather than relying on cultural stereotypes, we commit to explicit, shared norms built on empathy and psychological safety.\n\n1. Feedback & Clarity\nWhereas low-context traditions often prioritize concise, direct critique, high-context colleagues tend to value relational framing that balances strengths with improvements. To bridge both styles, all written reviews will follow a simple structure: state one clear positive takeaway, outline specific revisions objectively without sounding blunt, and confirm agreed next steps in writing.\n\n2. Decision-Making & Voice\nWhile some team members are accustomed to flat, rapid debate, others prefer consensus-driven preparation before speaking in open forums regardless of hierarchy. Meeting leads will therefore circulate agendas twenty-four hours in advance so everyone can reflect and contribute equally.\n\n3. Time-Zone Respect\nTo protect work-life balance across regions, routine updates will default to clear asynchronous summaries rather than late-night calls, reserving live sessions strictly for complex problem-solving.',
  },

  // =========================================================================
  // DAY 115 — Public Speaking: Hooks, Pacing & Rhetorical Questions
  // =========================================================================
  {
    day: 115,
    phase: 4,
    cefr: 'B2',
    title: 'Public Speaking: Hooks, Pacing & Rhetorical Questions',
    titleAr: 'فن الإلقاء والخطابة العامة: الاستهلال الجذاب والإيقاع والأسئلة البلاغية',
    theme: 'Keynote Delivery, Audience Engagement & Storytelling Structure',
    grammarTitle: 'Rule of Three, Rhetorical Questions & Signposting Transitions',
    grammarTitleAr: 'قاعدة الثلاثيات والأسئلة البلاغية وإشارات الانتقال الخطابية',
    grammarFormula: 'Imagine if... | Ask yourself: why do we...? | It is faster, cleaner, and far more resilient. | Which brings me to my next point...',
    grammarEn:
      'Memorable English presentations sound dramatically different from written essays. Capture attention in the first fifteen seconds with a vivid hook (a surprising statistic, micro-story, or rhetorical question). Maintain audience focus using spoken signposting ("Let’s step back for a moment", "Here is the catch", "Which brings me to..."), deliberate pauses, and the rhythmic "Rule of Three" (parallel triads of words or clauses).',
    grammarAr:
      'تختلف العروض التقديمية الإنجليزية الناجحة كثيراً عن المقالات المكتوبة. اجذب الانتباه في أول 15 ثانية باستهلال حيوي (إحصائية صادمة، قصة قصيرة، أو سؤال بلاغي)، وحافظ على تركيز الجمهور بإشارات الانتقال الواضحة (signposting)، والوقفات المدروسة، وقاعدة الثلاثيات الإيقاعية (ثلاث كلمات أو عبارات متوازية).',
    mistakeWrong: 'Good morning everyone, today I am going to read forty slides about urban water pipelines and thank you.',
    mistakeRight: 'Every morning before breakfast, our city loses enough treated water through aging pipes to fill sixty Olympic pools. So why are we still treating leaks as invisible?',
    mistakeTipAr:
      'البدء التقليدي الجاف ("Today I will talk about...") يفقد انتباه المستمعين خلال ثوانٍ؛ ابدأ بصورة ملموسة أو سؤال بلاغي يربط الموضوع بحياة الجمهور فوراً ثم اربطه بـ signposting واضح.',
    grammarDrills: {
      mcqPrompt: 'Which closing line best applies the rhythmic "Rule of Three" with clean grammatical parallelism?',
      mcqOptions: [
        'This blueprint is affordable, easy to maintain, and we can scale it fast.',
        'This blueprint is affordable, practical, and built to endure.',
        'This blueprint is affordable, to maintain easily, and enduring.',
        'This blueprint saves money, is practical, and durability.',
      ],
      mcqCorrect: 1,
      mcqExplainAr:
        'الخيار الثاني يحقق توازي الصفات الثلاث (affordable, practical, and built to endure) بإيقاع خطابي سلس ومؤثر.',
      fillBefore: 'We have examined the hidden cost of traffic congestion—',
      fillAfter: ' brings me to my second point: smart bus corridors.',
      fillAnswer: 'which',
      fillHint: 'relative pronoun forming the classic spoken signpost "____ brings me to..."',
      builderSentence: 'Ask yourself what happens when brilliant research stays locked inside unreadable academic journals.',
      builderAr: 'اسأل نفسك ماذا يحدث حين تبقى الأبحاث الباهرة حبيسة المجلات الأكاديمية غير المقروءة.',
    },
    vocab: [
      ['signposting', '/ˈsaɪnˌpəʊs.tɪŋ/', 'noun', 'إشارات توجيهية ترشد المستمع لهيكل الحديث', 'Clear signposting helps listeners follow complex arguments without getting lost.', 'تساعد الإشارات التوجيهية الواضحة المستمعين على تتبع الحجج المعقدة دون تشتت.'],
      ['rhetorical question', '/rɪˌtɒr.ɪ.kəl ˈkwes.tʃən/', 'noun phrase', 'سؤال بلاغي (للتفكير والتأثير لا لطلب إجابة)', 'Opening with a sharp rhetorical question immediately invites the room to lean in.', 'يدعو الاستهلال بسؤال بلاغي ذكي الحضور فوراً للإنصات والانخراط.'],
      ['pacing', '/ˈpeɪ.sɪŋ/', 'noun', 'ضبط إيقاع وسرعة الإلقاء', 'Measured pacing and brief pauses make key statistics land with authority.', 'يجعل ضبط الإيقاع والوقفات القصيرة الإحصائيات المهمة تقع بأثر قوي.'],
      ['captivate', '/ˈkæp.tɪ.veɪt/', 'verb', 'يأسر انتباه الجمهور', 'A personal anecdote can captivate a restless hall far better than bullet points.', 'يمكن لقصة شخصية أن تأسر قاعة متململة أفضل بكثير من النقاط الجامدة.'],
      ['monotone', '/ˈmɒn.ə.təʊn/', 'noun / adjective', 'نبرة رتيبة على وتيرة واحدة', 'Reading directly off a script traps even experts in a dull monotone.', 'يُوقع القراءة الحرفية من الورقة حتى الخبراء في نبرة رتيبة مملة.'],
      ['call to action', '/ˌkɔːl tuː ˈæk.ʃən/', 'noun phrase', 'دعوة واضحة ومحددة للتحرك في الختام', 'Every persuasive talk should finish with one concrete call to action.', 'ينبغي أن يختتم كل خطاب مقنع بدعوة عملية واحدة ومحددة للتحرك.'],
      ['resonate', '/ˈrez.ə.neɪt/', 'verb', 'يُحدث صدى وتفاعلاً وجدانياً لدى المستمع', 'Concrete neighborhood stories resonate longer than abstract percentages.', 'تُحدث القصص الواقعية القريبة من الناس صدى يدوم أطول من النسب المجردة.'],
      ['anecdote', '/ˈæn.ɪk.dəʊt/', 'noun', 'حكاية قصيرة معبّرة / موقف شخصي', 'She opened her keynote with a thirty-second anecdote from her first clinic.', 'استهلّت كلمتها الرئيسية بحكاية مدتها ثلاثون ثانية من أول عيادة عملت بها.'],
      ['articulate', '/ɑːˈtɪk.jʊ.lət/', 'adjective / verb', 'فصيح وواضح التعبير / يعبّر بوضوح', 'Pause for two seconds before you articulate your core takeaway.', 'توقف لثانيتين قبل أن تصوغ خلاصتك الجوهرية بوضوح.'],
      ['filler words', '/ˈfɪl.ər wɜːdz/', 'noun phrase', 'كلمات الحشو والتردد (مثل um / like / basically)', 'Replacing nervous filler words with silent breaths immediately boosts poise.', 'يعزز استبدال كلمات الحشو المتوترة بأنفاس صامتة الحضور والثقة فوراً.'],
    ],
    dialogue: [
      ['Coach Mira', 'Your content is terrific, Omar, yet your first rehearsal rushed straight past the climax.'],
      ['Omar', 'I get nervous on stage, so I speed up and start throwing in filler words.'],
      ['Coach Mira', 'Try trimming twenty percent of your text and treating silence as an ally. Right after your opening anecdote, pause two full seconds before asking your rhetorical question.'],
      ['Omar', 'And what about moving from the problem into the budget slide?'],
      ['Coach Mira', 'Use crisp signposting—"Which brings me to how we fund this"—then slow your pacing so your final call to action truly resonates.'],
    ],
    listeningContextAr:
      'تدرّب ميرا زميلها عمر على إلقاء عرضه المسرحي، وتساعده على التخلص من التسرع وكلمات الحشو عبر ضبط الإيقاع والوقفات والانتقالات.',
    listeningQ: {
      question: 'What specific technique does Coach Mira recommend right after Omar’s opening anecdote?',
      options: [
        'Adding twenty percent more technical data to the slide.',
        'Pausing for two full seconds before delivering his rhetorical question.',
        'Skipping the budget transition entirely.',
        'Reading directly from index cards to prevent filler words.',
      ],
      correct: 1,
      explanation: 'Coach Mira advises treating silence as an ally by pausing two full seconds after the opening anecdote before the rhetorical question.',
    },
    readingParagraphs: [
      'A brilliant idea loses half its force when delivered in a hurried monotone. Unlike readers, who can re-read a dense paragraph at leisure, live audiences process speech in real time. That is why accomplished speakers obsess over opening hooks, pacing, and structural signposting. Rather than reciting a dry table of contents, an effective talk begins with a human anecdote or a pointed rhetorical question that forces listeners to picture the stakes immediately. Once curiosity is sparked, clear spoken signposts guide the room smoothly from problem to proof to solution.',
      'Delivery mechanics matter just as much as wording. Nervous presenters often speed up and plug every breath with filler words such as "um" or "basically," draining authority from their own evidence. Replacing anxious chatter with deliberate pauses gives powerful phrases room to resonate. When you articulate a memorable triad—a clean Rule of Three—and close with a concrete call to action, you do far more than inform an auditorium: you captivate people and move them to act.',
    ],
    readingQ: {
      question: 'Why does the passage say live audiences require stronger signposting than readers?',
      options: [
        'Because live audiences usually care less about evidence.',
        'Because listeners process speech in real time and cannot re-read earlier paragraphs.',
        'Because spoken presentations never contain statistics.',
        'Because signposting eliminates the need for a closing call to action.',
      ],
      correct: 1,
      explanation: 'The first paragraph notes that unlike readers who can re-read dense text, live audiences process speech in real time.',
    },
    speakingScenarioAr:
      'تقف على منصة TEDx محلية لتقديم مقدمة وختام كلمة ملهمة مدتها دقيقة واحدة حول موضوع شغوف به (التعلم الذاتي أو المدن الخضراء أو صحة النوم).',
    speakingPromptEn:
      'Deliver a high-impact 60-second mini-talk featuring: (1) a vivid hook or short anecdote, (2) one rhetorical question, (3) one clear signposting transition, and (4) a Rule-of-Three call to action.',
    speakingPromptAr:
      'ألقِ كلمة مصغرة مؤثرة مدتها 60 ثانية تتضمن: استهلالاً جذاباً أو قصة قصيرة، وسؤالاً بلاغياً، وإشارة انتقال واضحة، ودعوة ختامية بقاعدة الثلاثيات.',
    writingType: 'keynote speech script',
    writingPromptEn:
      'Write a short keynote speech script (175–220 words) advocating for lifelong skill-building or neighborhood green spaces, marking brief `[PAUSE]` cues for pacing. Include a hook, a rhetorical question, crisp signposting, a Rule of Three, a call to action, and at least four target words.',
    writingPromptAr:
      'اكتب نص كلمة رئيسية قصيرة (175-220 كلمة) تدعو للتعلم مدى الحياة أو المساحات الخضراء بالأحياء، مع وضع إشارات `[PAUSE]` لضبط الإيقاع وتضمين استهلال وسؤال بلاغي وإشارة انتقال وقاعدة ثلاثيات وأربع مفردات من الدرس.',
    writingModel:
      'Last July, I watched an elderly grandfather sit on a plastic crate beside a concrete parking lot because his entire neighborhood lacked a single shaded bench. [PAUSE] Ask yourself: how did we build modern cities with smart highways yet forget to leave space for a simple tree?\n\nThat small afternoon anecdote still haunts me—which brings me to why I am here today. Too often, public planning discussions drone on in a technical monotone about zoning ratios while missing what actually makes neighborhoods resonate with human life. You don’t need a billion-dollar megaproject to captivate a community and transform daily wellbeing.\n\n[PAUSE] Look at what happens when residents reclaim just one neglected corner lot. Within twelve months, street temperatures drop, neighbors actually learn one another’s names, and local shopfronts thrive. Pocket parks are affordable, practical, and built to endure.\n\nBefore I leave this stage, let me articulate one simple call to action. [PAUSE] Do not wait for someone else’s five-year master plan. This week, walk two blocks from your front door, photograph one unused strip of concrete, and bring three neighbors to your next district council meeting. Let us trade excuses for shade—one street corner at a time.',
  },

  // =========================================================================
  // DAY 116 — Complex Listening: Detecting Attitude, Irony & Implication
  // =========================================================================
  {
    day: 116,
    phase: 4,
    cefr: 'B2',
    title: 'Complex Listening: Detecting Attitude, Irony & Implication',
    titleAr: 'الاستماع المعقد: التقاط النبرة والسخرية الخفية والمعنى الضمني',
    theme: 'Subtext, Understatement & Pragmatic Listening Skills',
    grammarTitle: 'Pragmatic Meaning: Understatement, Rising/Falling Intonation & Indirect Criticism',
    grammarTitleAr: 'المعنى التداولي: التقليل المهذب (Understatement) والنقد غير المباشر وتغير النبرة',
    grammarFormula: 'Literally positive words + flat/skeptical tone / "Interesting..." / "Not exactly..." / "To put it mildly..." = implied criticism',
    grammarEn:
      'At B2 listening exams and real English workplaces, what speakers MEAN often diverges from their literal words. Watch for classic pragmatic signals: British/academic understatement ("It wasn’t our finest hour" = it was a disaster; "a slight hiccup" = a major setback), hedging qualifiers ("interesting choice", "bold, to say the least"), and dry irony ("Oh, fantastic—another three-hour alignment meeting!"). Always check context, contrast markers ("though", "mind you"), and attitude.',
    grammarAr:
      'في الاستماع المتقدم بمستوى B2 غالباً ما يختلف المعنى المقصود عن ظاهر الكلمات الحرفية. انتبه لإشارات التداولية الشهيرة: التقليل الساخر أو المهذب (It wasn’t our finest hour أي كانت كارثة)، والعبارات الحذرة (bold, to say the least)، والسخرية الجافة (Oh, fantastic—another endless meeting). اقرأ دائماً السياق وعلامات الاستدراك مثل mind you و though.',
    mistakeWrong: 'My British manager said my report was "quite ambitious, to say the least," so I know she loved every page!',
    mistakeRight: 'My British manager said my report was "quite ambitious, to say the least," which likely signals polite skepticism about its feasibility.',
    mistakeTipAr:
      'التعامل الحرفي مع عبارات المجاملة الإنجليزية مثل "quite ambitious, to say the least" أو "that’s one way of looking at it" يؤدي لسوء فهم كبير؛ فهي غالباً نقد مهذب وتشكيك لطيف وليس مديحاً خالصاً.',
    grammarDrills: {
      mcqPrompt: 'After watching the software crash three times during the client demo, Tariq sighed and muttered, “Well, that went smoothly.” What attitude is Tariq expressing?',
      mcqOptions: [
        'Genuine relief that the demo succeeded.',
        'Dry irony and frustration over a disastrous presentation.',
        'Optimism that the client did not notice the crashes.',
        'Enthusiasm to repeat the demo immediately.',
      ],
      mcqCorrect: 1,
      mcqExplainAr:
        'في سياق تعطل البرنامج ثلاث مرات، عبارة "Well, that went smoothly" مثال واضح على السخرية الجافة (dry irony) التي تعكس الإحباط.',
      fillBefore: 'Calling a six-month construction delay a minor scheduling snag is putting it ',
      fillAfter: '.',
      fillAnswer: 'mildly',
      fillHint: 'adverb in the understatement idiom "to put it _____" (m...)',
      builderSentence: 'Her polite remark about the ambitious budget actually concealed serious doubts about funding.',
      builderAr: 'أخفت ملاحظتها المهذبة حول الميزانية الطموحة في الواقع شكوكاً جدية بشأن التمويل.',
    },
    vocab: [
      ['subtext', '/ˈsʌb.tekst/', 'noun', 'المعنى الخفي بين السطور', 'Skilled negotiators listen closely for the unspoken subtext beneath polite small talk.', 'ينصت المفاوضون المهرة جيداً للمعنى الخفي تحت المجاملات المهذبة.'],
      ['understatement', '/ˌʌn.dəˈsteɪt.mənt/', 'noun', 'التقليل المقصود في الوصف (للتأدب أو السخرية)', 'Saying the hurricane caused "a bit of rain" is classic British understatement.', 'وصف الإعصار بأنه «قليل من المطر» هو تقليل بريطاني تقليدي مقصود.'],
      ['sardonic', '/sɑːˈdɒn.ɪk/', 'adjective', 'ساخر بمرارة خفية / متهكم', 'He offered a sardonic smile when told the "quick sync" would take two hours.', 'ابتسم ابتسامة ساخرة حين أُخبر أن «الاجتماع السريع» سيستغرق ساعتين.'],
      ['lukewarm', '/ˌluːkˈwɔːm/', 'adjective', 'فاتر / خالٍ من الحماس الحقيقي', 'The committee gave the rebranding proposal a noticeably lukewarm reception.', 'استقبلت اللجنة مقترح تغيير الهوية بفتور ملحوظ.'],
      ['skeptical', '/ˈskep.tɪ.kəl/', 'adjective', 'متشكك / غير مقتنع بسهولة', 'Analysts remained skeptical despite the startup’s glossy growth slides.', 'بقي المحللون متشككين رغم شرائح النمو البرّاقة للشركة الناشئة.'],
      ['backhanded', '/ˌbækˈhæn.dɪd/', 'adjective', 'مبطّن بالنقد (مثل مديح مبطن بذم)', 'Telling a speaker "that was surprisingly coherent" sounds like a backhanded compliment.', 'قولك لمتحدث «كان كلامك متماسكاً بشكل مفاجئ» يبدو مجاملة مبطنة بالنقد.'],
      ['tongue-in-cheek', '/ˌtʌŋ.ɪnˈtʃiːk/', 'adjective / adverb', 'مازح بسخرية لطيفة غير جادة', 'Her tongue-in-cheek remark about office coffee lightened the tense debrief.', 'خفّفت ملاحظتها المازحة حول قهوة المكتب من توتر جلسة التقييم.'],
      ['implication', '/ˌɪm.plɪˈkeɪ.ʃən/', 'noun', 'دلالة ضمنية / ما يُفهم ضمناً', 'The clear implication of his silence was that finance had not signed off.', 'كانت الدلالة الضمنية الواضحة لصمته أن الإدارة المالية لم توافق بعد.'],
      ['deadpan', '/ˈded.pæn/', 'adjective / adverb', 'بملامح جادة جامدة تخفي المزاح أو السخرية', 'He delivered a deadpan joke that took half the room five seconds to catch.', 'ألقى نكتة بملامح جادة جامدة استغرق نصف الحضور خمس ثوانٍ لالتقاطها.'],
      ['to put it mildly', '/tuː pʊt ɪt ˈmaɪld.li/', 'idiom', 'على أقل تقدير / بعبارة مخفّفة جداً', 'The launch rollout was chaotic, to put it mildly.', 'كان إطلاق المنتج فوضوياً، على أقل تقدير.'],
    ],
    dialogue: [
      ['Nabil', 'Did you hear what the external reviewer said after my pitch? She called my revenue projections "remarkably imaginative."'],
      ['Samar', 'Uh-oh. Was she smiling warmly, or did she say it completely deadpan?'],
      ['Nabil', 'Pretty deadpan, actually—and she added, "I’d love to see the spreadsheet behind that, mind you."'],
      ['Samar', 'That sounds like polite understatement rather than praise, Nabil. The implication is she’s skeptical of your assumptions—to put it mildly!'],
      ['Nabil', 'Good thing I checked with you before celebrating a lukewarm reaction as a victory. I’ll tighten the numbers tonight.'],
    ],
    listeningContextAr:
      'يناقش نبيل وسمر تعليق المقيِّمة الخارجية على عرضه الاستثماري، وتساعده سمر على قراءة المعنى الضمني خلف عبارتها المهذبة.',
    listeningQ: {
      question: 'What is the reviewer’s most likely attitude toward Nabil’s revenue projections?',
      options: [
        'She admires his creativity and wants to invest immediately.',
        'She is politely skeptical and doubts whether his figures are backed by solid data.',
        'She is making a lighthearted tongue-in-cheek joke about spreadsheets.',
        'She thinks the projections are too conservative.',
      ],
      correct: 1,
      explanation: 'Calling financial projections "remarkably imaginative" in a deadpan tone while asking for the spreadsheet implies polite skepticism.',
    },
    readingParagraphs: [
      'Literal comprehension gets learners comfortably through intermediate English, yet real-world listening at B2 demands decoding subtext. In podcasts, panel interviews, and international boardrooms, speakers routinely soften criticism with polite understatement or mask exasperation behind dry irony. A manager who remarks that a delayed rollout was "hardly ideal, to put it mildly" is signaling serious concern, while a colleague who delivers a deadpan "Oh, brilliant—another surprise policy change" is expressing sardonic fatigue rather than approval.',
      'Recognizing attitude requires integrating three clues simultaneously: word choice, vocal contrast, and context. Qualifiers like "interesting," "ambitious," or "surprisingly clear" can mask a lukewarm verdict or even a backhanded compliment depending on intonation. Similarly, a playful tongue-in-cheek comment differs sharply from genuine sarcasm because its goal is warmth, not hostility. Training your ear to spot implication prevents awkward misreadings and lets you respond with poise whether someone is joking, hesitating, or politely warning you to rethink a plan.',
    ],
    readingQ: {
      question: 'According to the passage, what distinguishes a tongue-in-cheek remark from genuine sarcasm?',
      options: [
        'Tongue-in-cheek remarks are always written rather than spoken.',
        'A tongue-in-cheek remark is playful and warm rather than hostile.',
        'Sarcasm never uses understatement or irony.',
        'Tongue-in-cheek comments only appear in formal boardrooms.',
      ],
      correct: 1,
      explanation: 'The second paragraph distinguishes tongue-in-cheek humor by its playful goal of warmth rather than hostility.',
    },
    speakingScenarioAr:
      'تروي لصديق موقفاً طريفاً أو محرجاً أخطأت فيه (أو أخطأ شخص آخر) في تفسير عبارة إنجليزية مبطّنة أو سخرية مهذبة، وتشرح المعنى الحقيقي وراءها.',
    speakingPromptEn:
      'Describe a real or realistic scenario where someone’s literal words differed from their implied attitude (understatement, polite skepticism, or dry irony). Explain the subtext in 60 seconds using at least three target words.',
    speakingPromptAr:
      'صف في 60 ثانية موقفاً واقعياً اختلفت فيه الكلمات الحرفية للمتحدث عن موقفه الضمني (تقليل مهذب أو تشكيك لطيف أو سخرية جافة) واشرح المعنى الخفي مستخدماً ثلاث مفردات من الدرس.',
    writingType: 'intercultural listening guide',
    writingPromptEn:
      'Write an engaging short article (170–220 words) for international professionals titled "Reading Between the Lines in English Meetings," decoding three common indirect phrases (understatement, lukewarm praise, and dry irony). Include at least four target words.',
    writingPromptAr:
      'اكتب مقالاً قصيراً جذاباً للمهنيين الدوليين (170-220 كلمة) بعنوان «قراءة ما بين السطور في الاجتماعات الإنجليزية» يشرح ثلاث عبارات غير مباشرة شائعة (التقليل المهذب، المديح الفاتر، السخرية الجافة)، موظفاً أربع مفردات من الدرس على الأقل.',
    writingModel:
      'READING BETWEEN THE LINES IN ENGLISH MEETINGS\n\nPassing a grammar exam does not always prepare professionals for the subtle subtext of live English boardrooms. When colleagues soften disagreement to maintain harmony, taking every sentence literally can trigger costly misunderstandings.\n\nFirst, watch for polite understatement. If a British or Irish director notes that your timeline looks "a touch optimistic, to put it mildly," the real implication is clear: she is deeply skeptical that your team can hit the deadline without extra resources. Second, listen closely to lukewarm praise and backhanded compliments. Calling a detailed proposal "an interesting first pass" or "surprisingly readable" rarely signals green-light enthusiasm; it gently invites another round of revisions.\n\nThird, distinguish friendly tongue-in-cheek humor from sardonic frustration. When a tired teammate mutters deadpan, "Nothing beats a Friday-evening software migration," nobody actually loves overtime—the dry irony simply vents shared stress. Rather than guessing anxiously after a meeting ends, practice a calm clarifying question: "Just to make sure I caught your concern accurately, which risk worries you most?" Turning unspoken cues into open dialogue builds both accuracy and trust.',
  },

  // =========================================================================
  // DAY 117 — Critical Reading: Distinguishing Fact, Inference & Bias
  // =========================================================================
  {
    day: 117,
    phase: 4,
    cefr: 'B2',
    title: 'Critical Reading: Distinguishing Fact, Inference & Bias',
    titleAr: 'القراءة النقدية: التمييز بين الحقيقة والاستنتاج والتحيّز',
    theme: 'Media Literacy, Source Evaluation & Rhetorical Analysis',
    grammarTitle: 'Loaded Lexis vs. Neutral Reporting & Epistemic Modality in Arguments',
    grammarTitleAr: 'المفردات المشحونة عاطفياً مقابل النقل المحايد ودرجات اليقين في الحجج',
    grammarFormula: 'Neutral fact (reported / declined by 4%) vs. Loaded bias (slammed / plunged catastrophically) | Modal certainty: proves vs. suggests / may indicate',
    grammarEn:
      'Critical B2 readers look past surface summaries to interrogate HOW a text persuades. Notice three levers of hidden bias: (1) loaded verbs and adjectives ("slammed", "reckless", "visionary") that smuggle opinion inside news prose; (2) selective omission of counter-evidence ("cherry-picking"); and (3) epistemic overreach—turning a tentative correlation ("may correlate with") into an unproven certainty ("proves beyond doubt").',
    grammarAr:
      'يتجاوز القارئ الناقد في مستوى B2 المعنى الظاهر ليفحص كيف يقنع النص قارئه، منتبهاً لثلاث أدوات للتحيز الخفي: الكلمات المشحونة عاطفياً التي تدس الرأي داخل الخبر، والانتقاء المتحيز للأدلة (cherry-picking)، والمبالغة في الجزم بتحويل احتمال أولي إلى «إثبات قاطع».',
    mistakeWrong: 'Because the article cites two statistics and sounds formal, every claim in it must be an objective fact.',
    mistakeRight: 'Even a formal article citing real statistics can frame them selectively, so readers must separate verifiable facts from inference and bias.',
    mistakeTipAr:
      'الأسلوب الأكاديمي أو وجود أرقام في المقال لا يضمن الحياد؛ فرّق دائماً بين الرقم القابل للتحقق (fact)، وما يستنتجه الكاتب منه (inference)، وما يمرره من انحياز عبر الصفات المشحونة (bias).',
    grammarDrills: {
      mcqPrompt: 'Which headline is written in the most neutral, fact-based journalistic style without loaded bias?',
      mcqOptions: [
        'Reckless Council Rams Through Disastrous Parking Fee Hike',
        'City Council Approves 15% Increase in Downtown Parking Fees Starting May',
        'Visionary Leaders Rescue Downtown Streets With Smart Parking Reform',
        'Outrageous Parking Tax Punishes Hardworking Local Families Again',
      ],
      mcqCorrect: 1,
      mcqExplainAr:
        'العنوان الثاني ينقل الحدث والرقم والتاريخ بحياد كامل دون صفات مشحونة مثل reckless أو disastrous أو visionary أو outrageous.',
      fillBefore: 'Critics accused the lobby group of ',
      fillAfter: ' only the three months of data that supported their preferred narrative.',
      fillAnswer: 'cherry-picking',
      fillHint: 'gerund idiom meaning selecting only convenient evidence (c...-p...)',
      builderSentence: 'Discerning readers always verify primary sources before treating dramatic editorial commentary as fact.',
      builderAr: 'يتحقق القراء الواعون دائماً من المصادر الأولية قبل التعامل مع التعليق التحريري المثير كحقيقة.',
    },
    vocab: [
      ['loaded', '/ˈləʊ.dɪd/', 'adjective', 'مشحون عاطفياً / موجَّه للإيحاء بحكم مسبق', 'Loaded adjectives like "reckless" reveal editorial slant disguised as reporting.', 'تكشف الصفات المشحونة مثل «متهور» عن انحياز تحريري متنكر في صورة خبر.'],
      ['cherry-picking', '/ˈtʃer.iˌpɪk.ɪŋ/', 'noun', 'انتقاء متحيز للأدلة الموافقة وتجاهل الباقي', 'Cherry-picking one sunny week does not disprove a ten-year drought trend.', 'انتقاء أسبوع مشمس واحد لا يدحض اتجاه جفاف يمتد لعشر سنوات.'],
      ['inference', '/ˈɪn.fər.əns/', 'noun', 'استنتاج منطقي غير مصرح به حرفياً', 'Drawing a valid inference requires weighing clues across the whole paragraph.', 'يتطلب استخلاص استنتاج سليم وزن القرائن عبر الفقرة بأكملها.'],
      ['slant', '/slɑːnt/', 'noun', 'ميل تحريري / انحياز في زاوية التغطية', 'Comparing two outlets exposes each publication’s subtle political slant.', 'تكشف مقارنة منصتين إعلاميتين الميل التحريري الخفي لكل مطبوعة.'],
      ['verifiable', '/ˈver.ɪ.faɪ.ə.bəl/', 'adjective', 'قابل للتحقق الموضوعي', 'Distinguish verifiable budget figures from speculative editorial predictions.', 'ميّز بين أرقام الميزانية القابلة للتحقق والتوقعات التحريرية التخمينيه.'],
      ['discerning', '/dɪˈsɜː.nɪŋ/', 'adjective', 'حصيف / ثاقب النظرة وقادر على التمييز', 'Discerning readers check who funded a study before sharing its headline.', 'يتحقق القراء الحصيفون من الجهة الممولة للدراسة قبل مشاركة عنوانها.'],
      ['anecdotal', '/ˌæn.ɪkˈdəʊ.təl/', 'adjective', 'قائم على روايات فردية لا إحصاء علمي', 'Anecdotal stories move emotions, yet they cannot replace representative clinical trials.', 'تحرّك الروايات الفردية المشاعر، لكنها لا تحل محل التجارب السريرية الممثلة.'],
      ['sensationalist', '/senˈseɪ.ʃən.əl.ɪst/', 'adjective', 'مثير للضجة والمبالغة لجذب الانتباه', 'Sensationalist clickbait thrives on outrage rather than careful context.', 'يزدهر المحتوى المثير للضجة على الغضب بدلاً من السياق الدقيق.'],
      ['unsubstantiated', '/ˌʌn.səbˈstæn.ʃi.eɪ.tɪd/', 'adjective', 'غير مدعوم بدليل / بلا سند', 'The editorial repeated several unsubstantiated claims about local transit costs.', 'كرر المقال الافتتاحي عدة ادعاءات غير مدعومة بدليل حول تكاليف النقل المحلي.'],
      ['objectivity', '/ˌɒb.dʒekˈtɪv.ə.ti/', 'noun', 'موضوعية وحياد مهني', 'Complete objectivity is rare, yet disclosing conflicts of interest protects readers.', 'الموضوعية الكاملة نادرة، لكن الإفصاح عن تضارب المصالح يحمي القراء.'],
    ],
    dialogue: [
      ['Yara', 'Have you read this viral column claiming remote work is "single-handedly destroying urban culture"?'],
      ['Tarek', 'I skimmed it—honestly, it felt pretty sensationalist. Notice all the loaded verbs like "gutting" and "wrecking"?'],
      ['Yara', 'Yes, and the author relied almost entirely on anecdotal quotes from three café owners while cherry-picking one downtown vacancy figure.'],
      ['Tarek', 'Right—there’s a big gap between a verifiable drop in weekday footfall and an unsubstantiated leap blaming remote staff for every civic problem.'],
      ['Yara', 'Exactly. Separating genuine inference from obvious editorial slant is half the battle in critical reading.'],
    ],
    listeningContextAr:
      'تحلل يارا وطارق مقال رأي واسع الانتشار حول العمل عن بُعد، ويكشفان أدوات الإثارة وانتقاء الأدلة والانحياز التحريري فيه.',
    listeningQ: {
      question: 'What methodological weakness does Yara point out in the viral column?',
      options: [
        'It failed to quote any local business owners.',
        'It leaned on a few anecdotal quotes and selective statistics rather than balanced evidence.',
        'It used overly dry academic language with no verbs.',
        'It ignored weekday downtown footfall altogether.',
      ],
      correct: 1,
      explanation: 'Yara notes that the column relied on anecdotal quotes from three café owners and cherry-picked a single vacancy figure.',
    },
    readingParagraphs: [
      'In an era of algorithmic feeds and sensationalist headlines, reading quickly is no longer enough—discerning citizens must read critically. Every persuasive article blends three distinct layers: verifiable facts (dates, measurements, direct transcripts), logical inference (reasonable conclusions drawn from those facts), and editorial slant. Trouble begins when writers disguise personal opinion inside clinical prose. Loaded adjectives—describing a modest tax adjustment as a "crushing raid"—push readers toward an emotional verdict before evidence is even examined.',
      'Equally subtle is bias by omission. An essay can contain zero outright falsehoods and still mislead through cherry-picking convenient quarters, elevating vivid anecdotal stories above representative data, or slipping unsubstantiated leaps into its closing paragraph. True objectivity rarely means pretending a writer has no viewpoint; rather, it means representing rival evidence fairly, checking primary sources, and matching modal certainty to the strength of the proof. Practicing this three-step filter—fact, inference, or slant—protects both exam comprehension and everyday civic judgment.',
    ],
    readingQ: {
      question: 'How can an article mislead readers even if it contains zero outright false statements?',
      options: [
        'By avoiding loaded adjectives and quoting primary transcripts.',
        'By cherry-picking selective data and omitting relevant counter-evidence.',
        'By clearly labeling which paragraphs are editorial opinions.',
        'By matching modal verbs to the strength of available proof.',
      ],
      correct: 1,
      explanation: 'The second paragraph explains "bias by omission"—cherry-picking convenient data and elevating anecdotes over representative evidence without telling explicit lies.',
    },
    speakingScenarioAr:
      'تشرح لزملائك في ورشة وعي إعلامي كيف يفحصون خبراً مثيراً للجدل خلال دقيقة واحدة للتمييز بين الحقائق والاستنتاج والانحياز.',
    speakingPromptEn:
      'Walk a friend through a 60-second critical-reading checklist for evaluating a viral news headline or opinion column. Distinguish fact, inference, and bias using at least three target words.',
    speakingPromptAr:
      'اشرح لصديق في 60 ثانية قائمة فحص للقراءة النقدية لتقييم خبر أو مقال رأي منتشر، مميّزاً بين الحقيقة والاستنتاج والتحيز باستخدام ثلاث مفردات من الدرس على الأقل.',
    writingType: 'critical media analysis',
    writingPromptEn:
      'Write a concise critical analysis (175–220 words) evaluating how sensationalist media coverage can distort a complex public topic (such as AI in schools or urban transit). Explain how discerning readers separate verifiable facts from loaded slant, using at least four target words.',
    writingPromptAr:
      'اكتب تحليلاً نقدياً موجزاً (175-220 كلمة) يوضح كيف يمكن للتغطية الإعلامية المثيرة أن تشوّه قضية عامة معقدة، وكيف يميّز القارئ الحصيف بين الحقائق القابلة للتحقق والانحياز المشحون، باستخدام أربع مفردات من الدرس على الأقل.',
    writingModel:
      'HOW TO SPOT HIDDEN BIAS IN EVERYDAY HEADLINES\n\nWhen complex debates—such as integrating generative AI into classrooms—reach viral news feeds, nuanced research often gives way to sensationalist framing. Because dramatic outrage travels faster than balanced reporting, discerning readers need a disciplined method for separating verifiable facts from persuasive slant.\n\nFirst, examine word choice closely. Neutral journalism reports that "district test scores fell by three percent," whereas loaded commentary declares that new tools are "crippling an entire generation." Such emotionally charged verbs quietly smuggle an unsubstantiated verdict into what looks like factual reporting. Second, check the scope of the evidence. Many viral columns build sweeping claims on anecdotal interviews with two frustrated teachers while cherry-picking a single pilot study and ignoring broader longitudinal data.\n\nThird, test the bridge between evidence and inference. Does a survey showing increased student screen time actually prove declining creativity, or merely suggest a correlation requiring closer study? Complete objectivity may be impossible for any human author, yet transparent outlets link primary studies and acknowledge rival interpretations. Applying these three checks turns passive scrolling into sharper independent thinking.',
  },

  // =========================================================================
  // DAY 118 — Balanced For-and-Against B2 Essays
  // =========================================================================
  {
    day: 118,
    phase: 4,
    cefr: 'B2',
    title: 'Balanced For-and-Against B2 Essays',
    titleAr: 'كتابة المقالات الجدلية المتوازنة (مع وضد) بمستوى B2',
    theme: 'Academic Essay Architecture, Cohesion & Synthesized Conclusions',
    grammarTitle: 'Four-Paragraph Balanced Architecture & Synthesizing Concessive Clauses',
    grammarTitleAr: 'البنية الرباعية المتوازنة للمقال الجدلي وصياغة الخاتمة التركيبية',
    grammarFormula: 'Intro (Hook + Neutral Thesis) → Body 1 (Proponents argue...) → Body 2 (Critics counter...) → Conclusion (Weighing both sides + Synthesized Verdict)',
    grammarEn:
      'A top-scoring B2 for-and-against essay (IELTS/Cambridge/TOEFL) never dumps all arguments into one messy paragraph or announces an angry verdict in line one. Follow a crisp four-paragraph spine: (1) frame the debate neutrally; (2) develop the strongest arguments in favor with concrete support; (3) give equal intellectual rigor to counter-arguments; (4) synthesize both perspectives in the conclusion ("On balance, while X offers undeniable benefits, Y suggests that a regulated middle path is preferable").',
    grammarAr:
      'المقال الجدلي المتوازن الممتاز في اختبارات B2 لا يخلط الحجج في فقرة واحدة ولا يصدر حكماً متسرعاً من السطر الأول، بل يتبع بنية رباعية متماسكة: مقدمة تطرح القضية بحياد، فقرة لأقوى الحجج المؤيدة بأمثلة، فقرة مماثلة في القوة للحجج المعارضة، وخاتمة تركيبية توازن بين الكفتين وتخلص إلى حكم رصين.',
    mistakeWrong: 'In this essay I will show both sides, and first of all I totally hate remote work because it is bad.',
    mistakeRight: 'While remote work offers clear flexibility for modern households, its long-term impact on mentorship and urban economies warrants careful examination.',
    mistakeTipAr:
      'في المقال الجدلي المتوازن (For-and-Against) لا تُظهر تحيزاً انفعالياً في المقدمة؛ أرجئ موقفك الشخصي المتزن إلى الخاتمة بعد عرض الطرفين بإنصاف وموضوعية.',
    grammarDrills: {
      mcqPrompt: 'Which concluding sentence best synthesizes a balanced B2 for-and-against essay on congestion pricing?',
      mcqOptions: [
        'In conclusion, cars are terrible and drivers should simply take the train.',
        'On balance, while congestion pricing raises legitimate equity concerns, pairing fees with subsidized public transit makes the policy both fair and effective.',
        'To sum up, there are good points and bad points, so everyone can decide for themselves.',
        'Finally, I forgot to mention parking lots, which are also very expensive.',
      ],
      mcqCorrect: 1,
      mcqExplainAr:
        'الخاتمة الثانية مثالية لمستوى B2 لأنها توازن بين الكفتين (On balance, while...) وتقدم حكماً تركيبياً محدداً دون طرح أفكار جديدة أو تردد سطحي.',
      fillBefore: '',
      fillAfter: ' balance, the educational advantages of bilingual immersion outweigh its initial administrative costs.',
      fillAnswer: 'On',
      fillHint: 'preposition forming the classic concluding synthesizer "____ balance" (O...)',
      builderSentence: 'Proponents emphasize broader access to higher education whereas skeptics warn against declining instructional quality.',
      builderAr: 'يؤكد المؤيدون على توسيع الوصول إلى التعليم العالي، في حين يحذّر المتشككون من تراجع جودة التدريس.',
    },
    vocab: [
      ['proponent', '/prəˈpəʊ.nənt/', 'noun', 'مؤيد / مناصر لفكرة أو سياسة', 'Proponents of cashless transit argue that tap-to-pay speeds up boarding.', 'يرى مؤيدو النقل غير النقدي أن الدفع باللمس يسرّع صعود الركاب.'],
      ['detractor', '/dɪˈtræk.tər/', 'noun', 'منتقد / معارض لفكرة أو سياسة', 'Detractors warn that abolishing cash excludes unbanked senior citizens.', 'يحذر المعارضون من أن إلغاء النقد يستبعد كبار السن غير المتعاملين مع البنوك.'],
      ['on balance', '/ɒn ˈbæl.əns/', 'discourse marker', 'بالموازنة الإجمالية / بعد وزن الكفتين', 'On balance, hybrid schedules deliver stronger retention despite occasional coordination friction.', 'بالموازنة الإجمالية، تحقق الجداول الهجينة احتفاظاً أعلى رغم بعض صعوبات التنسيق.'],
      ['drawback', '/ˈdrɔː.bæk/', 'noun', 'عيب / جانب سلبي مقابل', 'The principal drawback of open-plan offices is persistent background noise.', 'العيب الرئيسي في المكاتب المفتوحة هو الضوضاء الخلفية المستمرة.'],
      ['outweigh', '/ˌaʊtˈweɪ/', 'verb', 'يفوق وزناً / يرجح على', 'Long-term preventive health savings clearly outweigh upfront clinic subsidies.', 'تفوق وفورات الصحة الوقائية طويلة الأمد بوضوح تكلفة دعم العيادات المبدئي.'],
      ['double-edged sword', '/ˌdʌb.əl.edʒd ˈsɔːd/', 'idiom', 'سلاح ذو حدين', 'Tourism growth is a double-edged sword for fragile historic island towns.', 'نمو السياحة سلاح ذو حدين للبلدات الجزرية التاريخية الهشة.'],
      ['merit', '/ˈmer.ɪt/', 'noun', 'ميزة / وجاهة حجة', 'Both sides of the zoning debate hold genuine merit worth weighing calmly.', 'يمتلك طرفا نقاش التخطيط العمراني حججاً ذات وجاهة حقيقية تستحق الموازنة الهادئة.'],
      ['cohesion', '/kəʊˈhiː.ʒən/', 'noun', 'ترابط وتماسك النص أو المجتمع', 'Topic sentences and purposeful transitions give academic essays seamless cohesion.', 'تمنح الجمل المفتاحية والروابط الهادفة المقالات الأكاديمية تماسكاً سلساً.'],
      ['mitigate', '/ˈmɪt.ɪ.ɡeɪt/', 'verb', 'يخفف من حدة (أثر سلبي)', 'Targeted travel vouchers can mitigate the financial burden on low-income commuters.', 'يمكن لقسائم النقل الموجَّهة أن تخفف العبء المالي عن ذوي الدخل المحدود.'],
      ['middle ground', '/ˌmɪd.əl ˈɡraʊnd/', 'noun phrase', 'حل وسط متوازن', 'A phased regulation offers sensible middle ground between innovation and safety.', 'يوفر التنظيم المرحلي حلاً وسطاً منطقياً بين الابتكار والسلامة.'],
    ],
    dialogue: [
      ['Salma', 'I’m practicing for my B2 writing exam, and my for-and-against essay always feels lopsided—my conclusion just says "both sides have pros and cons."'],
      ['Mr. Adel', 'That’s a very common trap! Think of a balanced essay like a fair courtroom, not an indecisive shrug.'],
      ['Salma', 'So I should represent both proponents and detractors with equal depth, then actually take a reasoned stance at the end?'],
      ['Mr. Adel', 'Exactly. Start paragraph four with "On balance..."—show which drawbacks can be mitigated, explain why one set of merits outweighs the other, or recommend a smart middle ground.'],
      ['Salma', 'That gives the whole essay real cohesion instead of trailing off vaguely!'],
    ],
    listeningContextAr:
      'يساعد الأستاذ عادل طالبته سلمى على تحسين خاتمة المقال الجدلي المتوازن لامتحان B2 لتصبح خاتمة تركيبية حاسمة بدلاً من التردد السطحي.',
    listeningQ: {
      question: 'What mistake in Salma’s essay conclusions does Mr. Adel help her fix?',
      options: [
        'Writing overly aggressive personal attacks in paragraph one.',
        'Ending passively with "both sides have pros and cons" instead of offering a reasoned synthesis.',
        'Forgetting to include any arguments from detractors.',
        'Exceeding the maximum word limit by two hundred words.',
      ],
      correct: 1,
      explanation: 'Mr. Adel advises moving from an indecisive shrug to an "On balance..." synthesis explaining which side outweighs the other or proposing middle ground.',
    },
    readingParagraphs: [
      'A compelling for-and-against essay showcases two skills examiners prize above memorized phrases: intellectual fairness and structural cohesion. Almost every serious civic question—from cashless cities to university entrance exams—acts as a double-edged sword. Strong B2 writers resist opening with a partisan slogan. Instead, they frame why the issue divides thoughtful observers, devote one well-developed paragraph to the strongest case made by proponents, and dedicate an equally rigorous paragraph to the primary drawback raised by detractors.',
      'Where many candidates stumble is the final paragraph. Repeating earlier topic sentences verbatim adds little value, while closing with "everyone has their own opinion" feels evasive. A high-scoring conclusion synthesizes both perspectives with calm authority. Opening with "On balance" allows you to acknowledge genuine merit on the opposing side, explain whether its risks can be mitigated through sensible safeguards, and state clearly why one path—or a pragmatic middle ground—should outweigh the alternative.',
    ],
    readingQ: {
      question: 'Why does the passage criticize ending a balanced essay with "everyone has their own opinion"?',
      options: [
        'Because it uses informal slang inappropriate for B2 exams.',
        'Because it avoids synthesizing the evidence and sounds evasive rather than authoritative.',
        'Because examiners forbid mentioning opposing viewpoints.',
        'Because it contradicts the neutral introduction.',
      ],
      correct: 1,
      explanation: 'The second paragraph describes that ending as evasive, urging writers to synthesize both sides with calm authority using "On balance".',
    },
    speakingScenarioAr:
      'تُجيب في الجزء الأخير من اختبار محادثة B2 عن سؤال جدلي: «هل يؤدي الانتقال إلى مجتمع غير نقدي (Cashless Society) إلى فوائد أكثر أم أضرار أكثر؟».',
    speakingPromptEn:
      'Give a balanced 75-second spoken mini-essay weighing the pros and cons of a cashless society. Present one strong argument for, one clear drawback, and close with an "On balance..." middle-ground verdict.',
    speakingPromptAr:
      'قدّم مقالاً شفهياً متوازناً مدته 75 ثانية يوازن بين مزايا وعيوب المجتمع غير النقدي، مع حجة مؤيدة وعيب واضح وخاتمة تركيبية تبدأ بـ On balance.',
    writingType: 'balanced essay',
    writingPromptEn:
      'Write a complete 4-paragraph B2 balanced for-and-against essay (185–225 words) on whether cities should transition to fully cashless public services and retail. Include clear paragraph cohesion, a synthesized "On balance" conclusion, and at least four target words.',
    writingPromptAr:
      'اكتب مقالاً جدلياً متوازناً من أربع فقرات بمستوى B2 (185-225 كلمة) حول تحول المدن إلى خدمات وتجزئة غير نقدية بالكامل، بتماسك واضح وخاتمة تركيبية وأربع مفردات من الدرس على الأقل.',
    writingModel:
      'Rapid growth in contactless cards and mobile wallets has led several municipalities to consider moving toward fully cashless commerce. While digital payments promise remarkable efficiency, eliminating physical currency remains a double-edged sword whose social consequences merit careful scrutiny.\n\nProponents emphasize both speed and transparency. Contactless transactions shorten retail queues, lower cash-handling expenses for small shops, and create verifiable accounting records that curb tax evasion and street theft. For younger urban commuters, paying for metro passes or utility bills via smartphone offers undeniable daily convenience.\n\nNevertheless, detractors highlight a serious drawback: social exclusion. Millions of older residents, rural visitors, and unbanked workers still rely on banknotes for daily budgeting. Moreover, digital infrastructure remains vulnerable to network outages and privacy intrusion whenever every modest purchase generates a commercial data trail.\n\nOn balance, while the efficiency gains of digital payment systems carry genuine merit, a sudden total ban on banknotes would cause avoidable hardship. The wisest middle ground is expanding affordable contactless access while legally protecting cash acceptance at essential venues—such as pharmacies, transit kiosks, and grocery stores—so modernization benefits outweigh its risks without leaving vulnerable citizens behind.',
  },

  // =========================================================================
  // DAY 119 — High-Precision Editing & Self-Correction Strategies
  // =========================================================================
  {
    day: 119,
    phase: 4,
    cefr: 'B2',
    title: 'High-Precision Editing & Self-Correction Strategies',
    titleAr: 'استراتيجيات التحرير الدقيق والتصحيح الذاتي عالي المستوى',
    theme: 'Proofreading Discipline, Error-Hunting & Sentence Polish',
    grammarTitle: 'Targeted B2 Proofreading Checklist (Comma Splices, Articles, Prepositions & Parallelism)',
    grammarTitleAr: 'قائمة التدقيق النحوي لمستوى B2 (فصل الجمل، الأدوات، حروف الجر، والتوازي)',
    grammarFormula: 'Fix comma splices (; / . / although) | Check subject-verb agreement across long phrases | Trim wordiness | Verify exact collocations',
    grammarEn:
      'Even strong B2 writers lose avoidable points to "fossilized" micro-errors—especially comma splices ("Sales rose, however costs surged" → "; however,"), uncountable nouns ("informations", "advices", "equipments"), subject-verb agreement across long prepositional phrases ("The range of hybrid courses IS expanding"), and redundant pairs ("return back", "discuss about"). Editing in separate targeted passes catches triple the errors of casual re-reading.',
    grammarAr:
      'حتى الكتّاب المتميزون في مستوى B2 قد يفقدون درجات ثمينة بسبب أخطاء دقيقة مترسخة: مثل وصل جملتين بفاصلة فقط مع however (Comma Splice)، وجمع الأسماء غير المعدودة (informations / advices)، وعدم مطابقة الفعل للفاعل البعيد، والحشو المكرر (discuss about / return back). المراجعة عبر جولات مركّزة تلتقط ثلاثة أضعاف الأخطاء مقارنة بالقراءة السريعة.',
    mistakeWrong: 'The list of revised guidelines were emailed yesterday, however many staffs still requested more informations.',
    mistakeRight: 'The list of revised guidelines was emailed yesterday; however, many staff members still requested further information.',
    mistakeTipAr:
      'انظر إلى أربعة أخطاء B2 كلاسيكية في جملة واحدة: الفاعل هو The list (مفرد ← was)، وقبل however نحتاج فاصلة منقوطة (;) لا فاصلة فقط، وكلمتا staff و information لا تُجمعان بـ s.',
    grammarDrills: {
      mcqPrompt: 'Which sentence is completely free of comma splices, agreement errors, and redundant prepositions?',
      mcqOptions: [
        'We discussed about the revised timetable, however the board delayed voting.',
        'The collection of archival manuscripts were cataloged accurately, therefore scholars celebrated.',
        'The committee reviewed the revised timetable; however, several members requested additional funding.',
        'Despite of the heavy fog, the ferry returned back safely to port.',
      ],
      mcqCorrect: 2,
      mcqExplainAr:
        'الجملة الثالثة سليمة تماماً: لا تحتوي على حرف جر زائد بعد الفعل، وتستخدم فاصلة منقوطة قبل however وفاصلة بعدها، مع تطابق تام للأفعال.',
      fillBefore: 'Replacing a comma splice with a ',
      fillAfter: ' before "however" immediately fixes one of the most frequent B2 punctuation errors.',
      fillAnswer: 'semicolon',
      fillHint: 'punctuation mark (;) used between two independent clauses (s...)',
      builderSentence: 'Reading your draft aloud exposes awkward rhythm and missing prepositions faster than silent skimming.',
      builderAr: 'يكشف قراءة مسودتك بصوت عالٍ الإيقاع المرتبك وحروف الجر الناقصة أسرع من التصفح الصامت.',
    },
    vocab: [
      ['comma splice', '/ˈkɒm.ə splaɪs/', 'noun phrase', 'خطأ ربط جملتين مستقلتين بفاصلة فقط دون رابط', 'Correcting every comma splice with a period or semicolon immediately polishes formal prose.', 'يُحسّن تصحيح كل خطأ ربط بالفاصلة باستخدام نقطة أو فاصلة منقوطة أناقة النص الرسمي فوراً.'],
      ['redundancy', '/rɪˈdʌn.dən.si/', 'noun', 'حشو لفظي / تكرار زائد عن المعنى', 'Cut phrases like "advance planning" or "basic fundamentals" to eliminate redundancy.', 'احذف عبارات مثل «تخطيط مسبق» للتخلص من الحشو اللفظي الزائد.'],
      ['proofread', '/ˈpruːf.riːd/', 'verb', 'يُدقّق نصاً لغوياً وإملائياً قبل التسليم', 'Always reserve five uninterrupted minutes to proofread exam essays line by line.', 'خصص دائماً خمس دقائق هادئة لتدقيق مقالات الامتحان سطراً بسطر.'],
      ['wordiness', '/ˈwɜː.di.nəs/', 'noun', 'إطناب / كثرة كلمات بلا فائدة', 'Trimming wordiness sharpened the grant summary from two pages to one.', 'أدى تقليص الإطناب إلى تكثيف ملخص المنحة من صفحتين إلى صفحة واحدة.'],
      ['syntax', '/ˈsɪn.tæks/', 'noun', 'بنية الجملة وتركيبها النحوي', 'Varied syntax—mixing crisp short sentences with complex clauses—keeps readers engaged.', 'يُبقي تنوع بنية الجمل—بالمزج بين الجمل القصيرة والمركبة—القراء مندمجين.'],
      ['collocation', '/ˌkɒl.əˈkeɪ.ʃən/', 'noun', 'تلازم لفظي طبيعي بين الكلمات', 'Saying "make a mistake" instead of "do a mistake" demonstrates accurate collocation.', 'قول make a mistake بدلاً من do a mistake يبرهن على دقة التلازم اللفظي.'],
      ['fossilized', '/ˈfɒs.əl.aɪzd/', 'adjective', 'مترسخ / خطأ قديم متكرر يصعب الانتباه له', 'Maintaining a personal error log helps learners uproot fossilized preposition slips.', 'يساعد الاحتفاظ بسجل أخطاء شخصي المتعلمين على اقتلاع أخطاء حروف الجر المترسخة.'],
      ['clarity', '/ˈklær.ə.ti/', 'noun', 'وضوح ونقاء التعبير', 'Sophisticated vocabulary should always serve clarity rather than obscure your point.', 'ينبغي أن تخدم المفردات المتقدمة الوضوح دائماً لا أن تُغرق فكرتك في الغموض.'],
      ['revise', '/rɪˈvaɪz/', 'verb', 'يُنقّح ويُعيد صياغة مسودة للأفضل', 'Strong writers expect to revise their opening paragraph twice before submitting.', 'يتوقع الكتّاب المتمكنون تنقيح فقرتهم الافتتاحية مرتين قبل التسليم.'],
      ['precision', '/prɪˈsɪʒ.ən/', 'noun', 'دقة متناهية في الاختيار والصياغة', 'Self-editing transforms rough fluency into genuine B2 precision.', 'يحوّل التحرير الذاتي الطلاقة الأولية إلى دقة حقيقية بمستوى B2.'],
    ],
    dialogue: [
      ['Hossam', 'I finished my B2 practice report with six minutes to spare—should I just submit it early?'],
      ['Nermine', 'Never submit early! Use those six minutes to proofread in two fast, focused passes.'],
      ['Hossam', 'What should I hunt for specifically instead of just staring at the screen?'],
      ['Nermine', 'Pass one: hunt fossilized grammar traps—comma splices before "however," uncountable nouns, and subject-verb agreement across long phrases. Pass two: trim wordiness and verify collocations.'],
      ['Hossam', 'Whoa—I just spotted "discussed about" and a comma splice in paragraph two already! That checklist is gold.'],
    ],
    listeningContextAr:
      'تشرح نرمين لزميلها حسام كيفية استثمار الدقائق الست الأخيرة من اختبار الكتابة في التدقيق الذاتي المنظم عبر جولتين مركزتين.',
    listeningQ: {
      question: 'What two-pass editing routine does Nermine recommend for the final minutes of an exam?',
      options: [
        'Rewriting the entire introduction first, then counting every syllable.',
        'Checking fossilized grammar traps first, then trimming wordiness and verifying collocations.',
        'Submitting early to avoid second-guessing good ideas.',
        'Replacing every simple word with a longer Latinate synonym.',
      ],
      correct: 1,
      explanation: 'Nermine recommends pass one for grammar traps (comma splices, uncountables, agreement) and pass two for trimming wordiness and checking collocations.',
    },
    readingParagraphs: [
      'Fluency gets ideas onto the page; editing elevates them to B2 precision. Yet most learners proofread inefficiently by reading their own draft from start to finish once, allowing the brain to glide right over missing articles or an awkward comma splice. Professional editors rely on a smarter strategy: separating content review from mechanical error-hunting. Rather than scanning vaguely for "mistakes," keep a personal checklist of your top five fossilized slips—such as pluralizing uncountable nouns, adding stray prepositions after "discuss" or "emphasize," or losing subject-verb agreement across lengthy clauses.',
      'Once grammar and punctuation are spotless, perform a quick stylistic pass for clarity and natural collocation. Cutting routine redundancy ("in my own personal opinion," "past history") immediately removes wordiness and sharpens rhythm. Reading sentences quietly under your breath—or scanning paragraphs backward sentence by sentence—exposes clunky syntax that silent skimming hides. Learning to revise your own prose calmly turns six spare minutes into the highest-return habit in advanced language mastery.',
    ],
    readingQ: {
      question: 'Why does reading a draft casually once from start to finish often fail to catch errors?',
      options: [
        'Because the brain predicts what you meant to write and glides past small slips.',
        'Because B2 essays contain no punctuation rules.',
        'Because trimming redundancy always ruins sentence syntax.',
        'Because editing only works when another person reads your text.',
      ],
      correct: 0,
      explanation: 'The first paragraph explains that reading once from start to finish lets the brain glide over missing articles, comma splices, and fossilized slips.',
    },
    speakingScenarioAr:
      'تتحدث كمدرب كتابة إنجليزية وتنصح متدرباً في دقيقة واحدة بأهم ثلاث خطوات للتصحيح الذاتي قبل إرسال بريد مهم أو تسليم امتحان.',
    speakingPromptEn:
      'Explain your personal 3-step self-editing checklist aloud in 60 seconds, naming two fossilized English errors Arabic speakers should always verify before submitting a formal text.',
    speakingPromptAr:
      'اشرح شفهياً في 60 ثانية قائمة التحرير الذاتي الخاصة بك من 3 خطوات، مع ذكر خطأين مترسخين ينبغي لمتحدثي العربية فحصهما دائماً قبل تسليم أي نص رسمي.',
    writingType: 'editing & revision workshop',
    writingPromptEn:
      'Write a concise self-editing guide (175–220 words) for upper-intermediate professionals explaining how to transform a rough draft into a crisp, error-free B2 document using targeted passes. Include at least one brief "Before → After" micro-example and four target words.',
    writingPromptAr:
      'اكتب دليلاً موجزاً للتحرير الذاتي (175-220 كلمة) للمهنيين في المستوى فوق المتوسط يشرح كيفية تحويل مسودة أولية إلى وثيقة B2 نقية وخالية من الأخطاء عبر جولات مراجعة مركزة، مع مثال قصير (قبل ← بعد) وأربع مفردات من الدرس على الأقل.',
    writingModel:
      'THREE PASSES TO B2 WRITING PRECISION\n\nDrafting quickly captures strong ideas, yet unedited first drafts almost always carry hidden friction. To polish any report or exam essay reliably, reserve the final ten percent of your time to proofread in three targeted passes.\n\nPass 1 — Structural Mechanics: Hunt specifically for fossilized errors rather than reading casually. Check subject-verb agreement across long noun phrases, verify uncountable nouns, and repair every comma splice before connectors like "however" or "therefore." Consider this quick transformation:\n- Before: "We discussed about the new policy, however the range of options were unclear."\n- After: "We discussed the new policy; however, the range of options was unclear."\n\nPass 2 — Clarity & Concision: Attack wordiness and verbal redundancy aggressively. Replace padded expressions ("due to the fact that," "return back") with direct verbs, and double-check high-frequency collocations ("reach a consensus," "conduct an audit").\n\nPass 3 — Cadence & Syntax: Read your paragraphs quietly aloud to test flow and clarity. Mixing concise declarations with well-punctuated complex clauses ensures every sentence lands cleanly. Mastering how to revise calmly transforms good English into genuinely authoritative communication.',
  },

  // =========================================================================
  // DAY 120 — B2 Capstone: Integrated Fluency & Mastery Synthesis
  // =========================================================================
  {
    day: 120,
    phase: 4,
    cefr: 'B2',
    title: 'B2 Capstone: Integrated Fluency & Mastery Synthesis',
    titleAr: 'مشروع التخرج لمستوى B2: دمج الطلاقة وإتقان المهارات المتكاملة',
    theme: 'Lifelong Fluency, Autonomous Mastery & Global Voice',
    grammarTitle: 'Synthesizing Advanced B2 Structures Seamlessly in Real Communication',
    grammarTitleAr: 'التوظيف المتكامل لتراكيب B2 المتقدمة بسلاسة وتلقائية في التواصل الحقيقي',
    grammarFormula: 'Mixed Conditionals + Negative Inversion + Passive Reporting + Hedged Diplomacy + Crisp Nominalization + Natural Ellipsis',
    grammarEn:
      'Reaching CEFR B2 Mastery is not about stuffing every complex tense into a single paragraph—it is about selecting the exact structure each moment demands. Across Days 91–119, you built a full B2 toolkit: mixed conditionals for complex causality, inversion and clefts for persuasive impact, subjunctives and passive reporting for institutional rigor, idioms and ellipsis for natural spoken agility, and diplomatic hedging for global leadership. True autonomy begins when grammar serves thought effortlessly.',
    grammarAr:
      'بلوغ إتقان مستوى B2 لا يعني حشر كل القواعد المعقدة في فقرة واحدة، بل اختيار التركيب الدقيق الذي يقتضيه كل سياق بتلقائية. على مدار الأيام من 91 إلى 119 امتلكت صندوق أدوات متكاملاً: الشرط المختلط، والقلب النحوي، والـ Subjunctive، والمبني للمجهول المتقدم، والتعبيرات الاصطلاحية، والحذف الطبيعي، والدبلوماسية اللغوية. تبدأ الاستقلالية الحقيقية حين تخدم القواعد أفكارك بسلاسة دون تكلف.',
    mistakeWrong: 'Now that I finished 120 days, I know every English rule forever and don’t need to practice anymore.',
    mistakeRight: 'Had I not built daily immersion habits over these 120 days, I would not be communicating with such confidence today—and sustaining that momentum will carry me toward C1.',
    mistakeTipAr:
      'إتقان اللغة مهارة حية تنمو بالممارسة المستمرة؛ استخدم الشرط المختلط والقلب الشرطي (Had I not...) لتقييم رحلتك بدقة وبناء خطة انغماس ذاتي مستدامة بعد اليوم 120.',
    grammarDrills: {
      mcqPrompt: 'Not only _____ a resilient B2 command of English over these 120 days, but you have also cultivated the autonomy to keep growing independently.',
      mcqOptions: [
        'you have built',
        'have you built',
        'did you built',
        'you built',
      ],
      mcqCorrect: 1,
      mcqExplainAr:
        'بعد Not only في بداية الجملة نطبق القلب النحوي الصحيح بين الفعل المساعد والفاعل: have you built.',
      fillBefore: 'Had you not persisted through challenging listening and speaking drills, you ',
      fillAfter: ' ready to lead complex international discussions today.',
      fillAnswer: 'would not be',
      fillHint: 'mixed conditional present result (negative: would + not + be)',
      builderSentence: 'Rarely does genuine linguistic fluency emerge overnight without deliberate daily practice and reflection.',
      builderAr: 'نادراً ما تنشأ الطلاقة اللغوية الحقيقية بين عشية وضحاها دون ممارسة يومية واعية وتأمل مستمر.',
    },
    vocab: [
      ['capstone', '/ˈkæp.stəʊn/', 'noun', 'ذروة الإنجاز / مشروع التتويج الختامي', 'Her bilingual policy presentation served as a fitting capstone to the twelve-month fellowship.', 'شكّل عرضها للسياسات ثنائي اللغة تتويجاً لائقاً لزمالة الاثني عشر شهراً.'],
      ['command', '/kəˈmɑːnd/', 'noun', 'تمكّن وإتقان راسخ (لمهارة أو لغة)', 'By day 120, she had developed an impressive command of formal and spoken English.', 'بحلول اليوم 120، طوّرت تمكّناً مثيراً للإعجاب من الإنجليزية الرسمية والمحكية.'],
      ['synthesis', '/ˈsɪn.θə.sɪs/', 'noun', 'توليفة متكاملة / دمج إبداعي للمهارات', 'Authentic fluency represents a synthesis of grammar control, listening agility, and cultural tact.', 'تمثل الطلاقة الأصيلة توليفة متكاملة من ضبط القواعد ومرونة الاستماع واللباقة الثقافية.'],
      ['autonomous', '/ɔːˈtɒn.ə.məs/', 'adjective', 'مستقل ذاتياً في التعلّم والأداء', 'An autonomous learner spots subtle register shifts in podcasts without needing a teacher.', 'يلتقط المتعلم المستقل تحولات الرسمية الدقيقة في البودكاست دون حاجة لمعلم.'],
      ['immersion', '/ɪˈmɜː.ʃən/', 'noun', 'انغماس لغوي يومي طبيعي', 'Sustained daily immersion through essays, interviews, and debates keeps B2 reflexes sharp.', 'يبقي الانغماس اليومي المستمر عبر المقالات والمقابلات والمناظرات بديهة B2 حادة.'],
      ['versatility', '/ˌvɜː.səˈtɪl.ə.ti/', 'noun', 'تعدد القدرات والمرونة الأسلوبية', 'Moving smoothly from a formal board report to witty banter proves true linguistic versatility.', 'يثبت الانتقال السلس من تقرير إداري رسمي إلى حديث ودي مرونة لغوية حقيقية.'],
      ['poise', '/pɔɪz/', 'noun', 'رباطة جأش / اتزان وحضور واثق', 'She fielded challenging audience questions with remarkable calm and poise.', 'تعاملت مع أسئلة الجمهور الصعبة بهدوء واتزان لافتين.'],
      ['lifelong', '/ˈlaɪf.lɒŋ/', 'adjective', 'مستمر مدى الحياة', 'Treating communication as a lifelong craft transforms every conversation into growth.', 'يحوّل التعامل مع التواصل كحرفة مستمرة مدى الحياة كل محادثة إلى فرصة نمو.'],
      ['launchpad', '/ˈlɔːntʃ.pæd/', 'noun', 'منصة انطلاق لمرحلة أعلى', 'Treat completing Day 120 not as a finish line, but as a launchpad toward C1.', 'تعامل مع إتمام اليوم 120 لا كخط نهاية، بل كمنصة انطلاق نحو مستوى C1.'],
      ['threshold', '/ˈθreʃ.həʊld/', 'noun', 'عتبة / بوابة انتقال لمرحلة أرقى', 'Crossing the B2 threshold unlocks international fellowships, global teams, and C1 horizons.', 'يفتح عبور عتبة B2 أبواب الزمالات الدولية والفرق العالمية وآفاق مستوى C1.'],
    ],
    dialogue: [
      ['Mentor Nadia', 'Congratulations on reaching Day 120! How does speaking in English feel now compared with Day 1?'],
      ['Karim', 'Honestly, it feels like a completely different world. Had I not forced myself to shadow native cadence and write weekly reports, I wouldn’t feel this poise in international meetings today.'],
      ['Mentor Nadia', 'What stood out most during your capstone review was your versatility—switching register from analytical data commentary to diplomatic pushback without hesitation.'],
      ['Karim', 'Not only has my command of grammar grown steadier, but I’ve also become an autonomous listener who catches understatement and implication in real time.'],
      ['Mentor Nadia', 'You have officially crossed the B2 threshold. Keep daily immersion alive as a lifelong craft, and C1 fluency will feel entirely natural.'],
    ],
    listeningContextAr:
      'تحتفي المرشدة نادية مع كريم ببلوغه اليوم 120، ويتأملان معاً كيف تحولت مهاراته من قواعد متفرقة إلى طلاقة متكاملة ومرنة عبر كل المواقف.',
    listeningQ: {
      question: 'Which quality impressed Mentor Nadia most during Karim’s capstone review?',
      options: [
        'His ability to memorize 300 isolated dictionary definitions.',
        'His stylistic versatility in shifting smoothly between formal analysis and diplomatic dialogue.',
        'His decision to stop practicing English after Day 120.',
        'His speed when reading slides in a monotone.',
      ],
      correct: 1,
      explanation: 'Mentor Nadia highlights his versatility in shifting smoothly from analytical data commentary to diplomatic pushback.',
    },
    readingParagraphs: [
      'Crossing the CEFR B2 threshold represents one of the most liberating milestones in language learning. At earlier stages, learners constantly translate thoughts word by word and hesitate whenever a topic drifts outside familiar routines. True B2 mastery, however, is defined by synthesis and versatility: the ability to decode unspoken subtext in a rapid podcast, challenge a flawed business assumption with quiet poise, draft a well-structured strategic proposal, and shift effortlessly into natural, idiom-rich conversation when the meeting wraps up.',
      'Not only does this integrated command open doors to global careers and academic fellowships, but it also transforms you into an autonomous communicator. Rarely does lasting excellence depend on memorizing obscure grammar trivia; instead, it flourishes through lifelong immersion—reading discerning journalism, revising your own writing with calm precision, and welcoming unfamiliar debates. Completing a 120-day capstone is therefore less a finish line than a launchpad: equipped with reliable self-correction habits and authentic voice, you are ready to operate confidently anywhere English is spoken.',
    ],
    readingQ: {
      question: 'Why does the passage describe Day 120 as a "launchpad" rather than a finish line?',
      options: [
        'Because learners must immediately repeat Day 1 from scratch.',
        'Because B2 autonomy equips learners to keep growing independently through lifelong immersion.',
        'Because 120 days is not long enough to learn any grammar structures.',
        'Because global careers only accept speakers who avoid idioms.',
      ],
      correct: 1,
      explanation: 'The second paragraph explains that crossing the B2 threshold equips learners with autonomy and self-correction habits for lifelong growth.',
    },
    speakingScenarioAr:
      'تقدم كلمة تخرج وتأمل ذاتي مدتها 90 ثانية تلخص رحلتك خلال 120 يوماً نحو طلاقة B2، وتستعرض كيف ستوظف إنجليزيتك في أهدافك المهنية أو الأكاديمية القادمة.',
    speakingPromptEn:
      'Deliver your 90-second B2 Capstone reflection! Synthesize at least three advanced structures you mastered (e.g., a mixed conditional, a negative inversion, and diplomatic hedging or natural ellipsis) to explain how your English voice has evolved and your next lifelong goal.',
    speakingPromptAr:
      'ألقِ كلمة تخرجك لـ B2 مدتها 90 ثانية! ادمج فيها بسلاسة ثلاثة تراكيب متقدمة على الأقل أتقنتها (مثل الشرط المختلط، والقلب النحوي، والتحفظ الدبلوماسي أو الحذف الطبيعي) لتشرح تطور صوتك الإنجليزي وهدفك المستقبلي.',
    writingType: 'capstone synthesis essay',
    writingPromptEn:
      'Write your B2 Capstone essay (185–225 words) reflecting on what genuine upper-intermediate fluency means in a globalized world and outlining your autonomous post-Day-120 immersion plan. Seamlessly weave in one mixed conditional, one negative inversion, one formal recommendation or passive reporting structure, and at least four target words.',
    writingPromptAr:
      'اكتب مقال التتويج الختامي لمستوى B2 (185-225 كلمة) تتأمل فيه معنى الطلاقة الحقيقية في عالم مترابط وتضع خطة انغماس ذاتي بعد اليوم 120، مدمجاً بسلاسة شرطاً مختلطاً وقلباً نحوياً وتوصية رسمية أو مبنياً للمجهول متقدماً وأربع مفردات من الدرس على الأقل.',
    writingModel:
      'Reaching this 120-day capstone has reshaped how I understand language mastery. Early on, I equated fluency with flawless textbook sentences; today, I recognize it as a practical synthesis of clarity, cultural versatility, and calm poise under real-world pressure. Had I not committed to consistent daily speaking, critical reading, and disciplined revision, I would not feel prepared to debate complex policies or lead cross-functional meetings in English today.\n\nNot only has crossing the B2 threshold strengthened my professional command, but it has also turned me into a genuinely autonomous learner. It is widely acknowledged that upper-intermediate progress stalls unless learners transition from guided exercises to authentic engagement. Accordingly, it is imperative that my post-program routine prioritize purposeful lifelong immersion: listening to long-form analytical podcasts each morning, summarizing one international article weekly with crisp nominalization, and practicing diplomatic pushback in live discussion groups.\n\nOn balance, every challenging drill—from mixed conditionals to high-precision self-editing—was well worth the effort. Rather than viewing Day 120 as an ending, I treat it as a confident launchpad toward C1 expression, ready to contribute my voice clearly and thoughtfully across global communities.',
  },
];
