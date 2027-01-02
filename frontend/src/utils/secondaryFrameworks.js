/**
 * Secondary (Years 7–13) Assessment-to-Instruction Frameworks.
 *
 * One row of guidance per CEFR level for each skill, taken from the
 * client's framework documents:
 *   - Y7-13 Listening Assessment to Instruction Framework
 *   - Y7-13 Reading Assessment to Instruction Framework
 *   - Y7-13 Speaking Assessment to Instruction Framework
 *   - Y7-13 Writing Assessment to Instruction Framework
 *
 * Wording is kept exactly as written in those documents.
 *
 * Used on the Students page to show a student's "next steps" for the
 * CEFR level they reached in their latest secondary assessment.
 */

export const CEFR_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export const CEFR_BAND_NAMES = {
  A1: 'Emerging',
  A2: 'Developing',
  B1: 'Secure',
  B2: 'Proficient',
  C1: 'Advanced',
  C2: 'Mastery',
};

// Score bands used by the secondary Reading and Writing assessments (out of 20)
const READING_WRITING_SCORE_BANDS = {
  A1: '1–4',
  A2: '5–8',
  B1: '9–12',
  B2: '13–15',
  C1: '16–17',
  C2: '18–20',
};

export const SECONDARY_FRAMEWORKS = {
  reading: {
    title: 'Reading',
    columns: [
      ['grammar', 'Grammar Progression'],
      ['vocabulary', 'Vocabulary Progression'],
      ['reading', 'Reading Progression'],
      ['academicLanguage', 'Academic Language Progression'],
      ['accommodations', 'Classroom Accommodations'],
      ['intervention', 'Intervention Targets'],
      ['lookFors', 'Teacher Look-Fors'],
      ['success', 'Student Success Indicators'],
    ],
    sections: [
      {
        title: 'Grammar Progression Explained',
        byLevel: {
          A1: 'Be, Have/Have Got (British/American), Present Simple, Articles and Pronouns.',
          A2: 'Present Continuous, Past Simple, Questions, Adjectives and Conjunctions.',
          B1: 'Modal verbs, Future forms, Comparatives, Superlatives and Complex Sentences.',
          B2: 'Passive voice, Relative clauses, Conditionals and Reported Speech.',
          C1: 'Hedging, Nominalisation, Third/Mixed Conditionals and Academic Cohesion.',
          C2: 'Register Manipulation, Stylistic Manipulation, Rhetorical Devices and Advanced Discourse.',
        },
      },
      {
        title: 'Vocabulary Progression',
        byLevel: {
          A1: 'Everyday and survival vocabulary.',
          A2: 'Topic-specific vocabulary.',
          B1: 'Tier 2 academic vocabulary.',
          B2: 'Subject-specific academic vocabulary.',
          C1: 'Nuanced academic vocabulary.',
          C2: 'Sophisticated literary and disciplinary vocabulary.',
        },
      },
      {
        title: 'Academic Language Examples',
        byLevel: {
          A1: 'This is..., I can see..., There is...',
          A2: 'First..., Then..., The person is...',
          B1: 'The text suggests..., I think this means...',
          B2: 'The author implies..., The evidence indicates...',
          C1: 'It could be argued that..., This appears to suggest...',
          C2: 'On balance..., Conversely..., Nevertheless...',
        },
      },
      {
        title: 'Teacher Look-Fors',
        items: [
          'Reading fluency and accuracy',
          'Vocabulary knowledge',
          'Inference and interpretation',
          'Use of textual evidence',
          'Understanding of author intent',
          'Critical evaluation and synthesis',
        ],
      },
      {
        title: 'Intervention Pathways',
        items: [
          'Tier 1: Universal scaffolds and vocabulary support.',
          'Tier 2: Small-group intervention focused on fluency, comprehension and inference.',
          'Tier 3: Intensive EAL support and personalised reading goals.',
        ],
      },
    ],
    levels: {
      A1: {
        grammar: 'Be; Have/Have got; Present Simple; Articles; Pronouns',
        vocabulary: 'High-frequency and survival vocabulary tier 1 & 2',
        reading: 'Phonics focus, Recognises familiar words and simple information',
        academicLanguage: 'Names, labels and identifies key words using visuals',
        accommodations: 'Visuals, bilingual dictionaries, pre-teaching vocabulary, paired reading',
        intervention: '1:1 needed, Build decoding and vocabulary, translates tier 1,2& words',
        lookFors: 'Tracks print, recognises key words, follows simple text, label and draw academic vocab',
        success: 'Can locate familiar words and basic information tier 1 & 2',
      },
      A2: {
        grammar: 'Present Continuous; Past Simple; Questions; Adjectives',
        vocabulary: 'Topic vocabulary and everyday academic words, Tier 2&3',
        reading: 'Retrieves explicit information and understands simple texts',
        academicLanguage: 'Simple explanations of characters, settings and events, draws and retells',
        accommodations: 'Chunked texts, graphic organisers, guided reading, Draw visuals and translate labels',
        intervention: '1:1 or group work, Check complex phonics, reading fluency daily and literal comprehension oracy',
        lookFors: 'Answers who/what/where/why/when questions, identifies details, makes effort to sound and blend',
        success: 'Can retrieve key information independently, discusses main idea and makes effort to sound',
      },
      B1: {
        grammar: 'Modals; Future Forms; Comparatives; Complex Sentences',
        vocabulary: 'Tier 2 & 3 vocabulary and word families,',
        reading: 'Identifies main ideas and simple inferences',
        academicLanguage: 'Uses evidence to explain understanding, aware of academic vocab and translates when needed',
        accommodations: 'Reciprocal reading, annotation, vocabulary instruction, translate key academic vocab',
        intervention: 'Small group work, Develop inference and summarising skills',
        lookFors: 'Refers to evidence and explains thinking, can identify and use tier 1&2 words often',
        success: 'Can infer meaning and identify themes sometimes, reads with fluency except tier 3 words.',
      },
      B2: {
        grammar: 'Passive Voice; Relative Clauses; Conditionals; Reported Speech',
        vocabulary: 'Subject-specific and figurative vocabulary',
        reading: 'Analyses themes, viewpoints and implied meaning',
        academicLanguage: 'Uses analytical and evidence-based language',
        accommodations: 'Close reading, annotation, text comparison, can translate when needed',
        intervention: 'Universal class learning or small group within the class, develop analytical reading',
        lookFors: 'Explains author choices and evaluates evidence, learning how to translate and understand academic vocab tier 3',
        success: 'Can analyse meaning and perspective, reads with good fluency and blending',
      },
      C1: {
        grammar: 'Hedging; Nominalisation; Advanced Conditionals',
        vocabulary: 'Nuanced academic vocabulary',
        reading: 'Evaluates author intent, bias and cultural perspectives',
        academicLanguage: 'Uses evaluative academic language',
        accommodations: 'Socratic seminars, source analysis, critical literacy',
        intervention: 'Develop critical reading and evaluation',
        lookFors: 'Critiques evidence and explores multiple perspectives',
        success: 'Can evaluate arguments and interpretations',
      },
      C2: {
        grammar: 'Register Manipulation; Stylistic Manipulation; Advanced Discourse',
        vocabulary: 'Sophisticated academic and literary vocabulary',
        reading: 'Interprets nuance, symbolism, rhetoric and bias',
        academicLanguage: 'Synthesises ideas across texts and perspectives',
        accommodations: 'Independent research, comparative criticism, literary analysis',
        intervention: 'Extension and enrichment',
        lookFors: 'Makes sophisticated interpretations supported by evidence',
        success: 'Can critique, synthesise and evaluate complex texts',
      },
    },
  },

  writing: {
    title: 'Writing',
    columns: [
      ['grammar', 'Grammar Progression'],
      ['vocabulary', 'Vocabulary Progression'],
      ['writing', 'Writing Progression'],
      ['academicLanguage', 'Academic Language Progression'],
      ['accommodations', 'Classroom Accommodations'],
      ['intervention', 'Intervention Targets'],
      ['lookFors', 'Teacher Look-Fors'],
      ['success', 'Student Success Indicators'],
    ],
    sections: [
      {
        title: 'Grammar Progression Explained',
        byLevel: {
          A1: 'Be (am/is/are), Have/Have Got (British/American), Present Simple, Articles and Pronouns.',
          A2: 'Present Continuous, Past Simple, Questions, Adjectives and Conjunctions.',
          B1: 'Modal verbs, Future forms, Comparatives, Superlatives and Complex Sentences.',
          B2: 'Passive voice, Relative clauses, Conditionals and Reported Speech.',
          C1: 'Hedging, Nominalisation, Third/Mixed Conditionals and Academic Cohesion.',
          C2: 'Register Manipulation, Stylistic Manipulation, Rhetorical Devices and Advanced Discourse.',
        },
      },
      {
        title: 'Academic Language Examples',
        byLevel: {
          A1: 'This is..., I can see..., There is...',
          A2: 'First..., Then..., I think...',
          B1: 'In my opinion..., The reason is...',
          B2: 'The evidence suggests..., The author implies...',
          C1: 'It could be argued that..., This appears to indicate...',
          C2: 'On balance..., Nevertheless..., Conversely...',
        },
      },
      {
        title: 'Teacher Look-Fors',
        items: [
          'Accuracy of grammar and spelling',
          'Sentence variety and cohesion',
          'Use of academic vocabulary',
          'Paragraph organisation',
          'Audience and purpose awareness',
          'Critical evaluation and synthesis',
        ],
      },
      {
        title: 'Intervention Pathways',
        items: [
          'Tier 1: Universal scaffolds, model texts and writing frames.',
          'Tier 2: Small-group intervention focused on sentence construction, cohesion and organisation.',
          'Tier 3: Intensive EAL support and personalised writing targets.',
        ],
      },
    ],
    levels: {
      A1: {
        grammar: 'Be; Have/Have Got; Present Simple; Articles; Pronouns',
        vocabulary: 'High-frequency vocabulary, tier 1',
        writing: 'Labels, words and simple phrases',
        academicLanguage: 'Names and labels familiar objects',
        accommodations: 'Visuals, word banks, sentence stems, shared writing',
        intervention: '1:1, build confidence and sentence formation',
        lookFors: 'Can form words and simple phrases, can access translation tools',
        success: 'Can write labels and basic sentences',
      },
      A2: {
        grammar: 'Present Continuous; Past Simple; Questions; Conjunctions',
        vocabulary: 'Topic vocabulary and descriptions, tier 1&2',
        writing: 'Simple sentences and short descriptions',
        academicLanguage: 'Sequencing language: first, next, then',
        accommodations: 'Writing frames, model texts, guided writing',
        intervention: '1:1, expand sentences and accuracy',
        lookFors: 'Uses simple connected sentences, translates key words',
        success: 'Can write short descriptions and recounts',
      },
      B1: {
        grammar: 'Modals; Future Forms; Comparatives; Complex Sentences',
        vocabulary: 'Tier 2 & 3 academic vocabulary',
        writing: 'Organised paragraphs and explanations',
        academicLanguage: 'Opinion and justification language',
        accommodations: 'Paragraph planners, peer discussion, editing checklists',
        intervention: '1:1 and small group, develop paragraph structure and cohesion',
        lookFors: 'Uses connectives and supporting detail, translates for meaning and use of vocab',
        success: 'Can write coherent organised paragraphs',
      },
      B2: {
        grammar: 'Passive Voice; Relative Clauses; Conditionals; Reported Speech',
        vocabulary: 'Subject-specific and academic vocabulary',
        writing: 'Analytical and descriptive writing',
        academicLanguage: 'Evidence-based and analytical language',
        accommodations: 'Model texts, annotation, peer review',
        intervention: 'Small group, develop analytical and extended writing',
        lookFors: 'Uses evidence, cohesion and varied vocabulary, translates for key words and complex vocab',
        success: 'Can develop arguments and explanations',
      },
      C1: {
        grammar: 'Hedging; Nominalisation; Advanced Conditionals',
        vocabulary: 'Nuanced academic vocabulary',
        writing: 'Critical and evaluative writing',
        academicLanguage: 'Academic register and evaluation',
        accommodations: 'Writing workshops, redrafting, comparative analysis',
        intervention: 'In class group, develop critical academic writing',
        lookFors: 'Uses precise vocabulary and evaluates ideas',
        success: 'Can write analytical and evaluative responses',
      },
      C2: {
        grammar: 'Register Manipulation; Stylistic Manipulation; Advanced Discourse',
        vocabulary: 'Sophisticated disciplinary vocabulary',
        writing: 'Sophisticated extended writing',
        academicLanguage: 'Synthesis, critique and scholarly voice',
        accommodations: 'Independent projects, research writing, publication tasks',
        intervention: 'Extension and mastery',
        lookFors: 'Adapts style for audience and purpose',
        success: 'Can produce mature, sophisticated texts',
      },
    },
  },

  speaking: {
    title: 'Speaking',
    columns: [
      ['grammar', 'Grammar Progression'],
      ['vocabulary', 'Vocabulary Progression'],
      ['oracy', 'Oracy Progression'],
      ['academicLanguage', 'Academic Language Progression'],
      ['accommodations', 'Classroom Accommodations'],
      ['intervention', 'Intervention Targets'],
      ['lookFors', 'Teacher Look-Fors'],
      ['success', 'Student Success Indicators'],
    ],
    sections: [
      {
        title: 'Grammar Progression Explained',
        byLevel: {
          A1: 'Be (am/is/are), Have/Have Got (British/American), Present Simple, Pronouns, Articles.',
          A2: 'Present Continuous, Past Simple, Questions, Adjectives, Conjunctions.',
          B1: 'Modal verbs, Future forms, Comparatives, Superlatives, Complex sentences.',
          B2: 'Passive voice, Relative clauses, Conditionals, Reported speech.',
          C1: 'Hedging, Nominalisation, Third and Mixed Conditionals, Academic cohesion.',
          C2: 'Register manipulation, Stylistic manipulation, Rhetorical devices, Advanced discourse.',
        },
      },
      {
        title: 'Academic Language Examples',
        byLevel: {
          A1: 'I like..., I can see..., This is...',
          A2: 'First..., Then..., I think...',
          B1: 'In my opinion..., The reason is...',
          B2: 'The evidence suggests..., An alternative view is...',
          C1: 'It could be argued that..., This appears to indicate...',
          C2: 'On balance..., Nevertheless..., Conversely...',
        },
      },
      {
        title: 'Teacher Look-Fors',
        items: [
          'Accuracy of grammar and pronunciation',
          'Ability to sustain talk',
          'Use of academic vocabulary',
          'Ability to justify responses',
          'Ability to evaluate viewpoints',
          'Audience awareness and register control',
        ],
      },
      {
        title: 'Intervention Pathways',
        items: [
          'Tier 1: Visual scaffolds, sentence stems, modelling.',
          'Tier 2: Small-group language intervention and structured speaking.',
          'Tier 3: Intensive EAL support and personalised targets.',
        ],
      },
    ],
    levels: {
      A1: {
        grammar: 'Be; Have/Have got; Present Simple; Pronouns',
        vocabulary: 'High-frequency vocabulary, tier 1, flashcards',
        oracy: 'One-word answers; sentence stems given, word sound and association focus, visuals',
        academicLanguage: 'Names and labels familiar objects, translate for familiarity',
        accommodations: 'Visuals, models, sentence frames, wait time',
        intervention: '1:1, build confidence and core vocabulary',
        lookFors: 'Uses key words; responds to simple questions, uses translation tools',
        success: 'Can introduce self and answer basic questions',
      },
      A2: {
        grammar: 'Present Continuous; Past Simple; Questions; Conjunctions',
        vocabulary: 'Topic vocabulary and descriptions, tier 1&2',
        oracy: 'Retell information; ask simple questions, visuals',
        academicLanguage: 'Simple explanations and sequencing, translation where needed',
        accommodations: 'Speaking frames, paired rehearsal, structured talk',
        intervention: '1:1 or small group work, expand sentences and improve accuracy',
        lookFors: 'Uses simple connected sentences, begins to translate for meaning',
        success: 'Can describe events and explain simple ideas',
      },
      B1: {
        grammar: 'Modals; Future Forms; Comparatives; Complex Sentences',
        vocabulary: 'Tier 2 & 3 academic vocabulary',
        oracy: 'Explain, justify and summarise',
        academicLanguage: 'Opinion language and reasoning, translate key words',
        accommodations: 'Think-pair-share, discussion protocols',
        intervention: 'Group work, develop extended responses',
        lookFors: 'Gives reasons and examples, can translate for meaning',
        success: 'Can explain opinions and support ideas',
      },
      B2: {
        grammar: 'Passive Voice; Relative Clauses; Conditionals; Reported Speech',
        vocabulary: 'Subject-specific vocabulary, translate key words and practise sounding and speaking',
        oracy: 'Debate, presentation and analysis',
        academicLanguage: 'Cause/effect and evidence-based language',
        accommodations: 'Discussion circles, debates, oral presentations',
        intervention: 'In or out of class small group, Develop analytical speaking',
        lookFors: 'Uses evidence and explores viewpoints, translates key words',
        success: 'Can analyse issues and justify arguments',
      },
      C1: {
        grammar: 'Hedging; Nominalisation; Advanced Conditionals',
        vocabulary: 'Nuanced academic vocabulary, translate and practise speaking',
        oracy: 'Evaluate, critique and synthesise',
        academicLanguage: 'Academic discussion and evaluation',
        accommodations: 'Seminars, source evaluation, Socratic discussions',
        intervention: 'In class, Develop critical academic discourse',
        lookFors: 'Uses hedging and precise language',
        success: 'Can evaluate perspectives and communicate fluently',
      },
      C2: {
        grammar: 'Register Manipulation; Stylistic Manipulation; Advanced Discourse',
        vocabulary: 'Sophisticated academic and literary vocabulary',
        oracy: 'Lead, persuade, synthesise and critique',
        academicLanguage: 'Research and scholarly discussion',
        accommodations: 'Panel discussions, debates, conferences',
        intervention: 'Extension and leadership opportunities',
        lookFors: 'Adapts language for audience and purpose',
        success: 'Can communicate persuasively and spontaneously',
      },
    },
  },

  listening: {
    title: 'Listening',
    columns: [
      ['listening', 'Listening Priorities'],
      ['grammar', 'Grammar Priorities'],
      ['vocabulary', 'Vocabulary Priorities'],
      ['oracy', 'Oracy Priorities'],
      ['strategies', 'Classroom Strategies'],
      ['intervention', 'Intervention Focus'],
      ['success', 'Success Indicators'],
    ],
    sections: [
      {
        title: 'Grammar Progression',
        byLevel: {
          A1: 'Be, Have got, Present Simple',
          A2: 'Present Continuous, Past Simple',
          B1: 'Modals, Future Forms, Comparatives',
          B2: 'Passive Voice, Relative Clauses, Conditionals, Reported Speech',
          C1: 'Hedging, Nominalisation, Advanced Conditionals',
          C2: 'Register and stylistic manipulation',
        },
      },
      {
        title: 'Oracy Progression',
        byLevel: {
          A1: 'Repeat and respond',
          A2: 'Describe and retell',
          B1: 'Explain and justify',
          B2: 'Analyse and debate',
          C1: 'Evaluate and critique',
          C2: 'Synthesise and lead discussion',
        },
      },
      {
        title: 'Subject Teacher Adaptations',
        items: [
          'English: annotation and discussion protocols',
          'Science: vocabulary pre-teaching and note-taking scaffolds',
          'Humanities: source analysis and guided inference',
          'Mathematics: explicit language structures and key vocabulary',
          'Performing Arts: rehearsal talk and presentation opportunities',
        ],
      },
      {
        title: 'Intervention Pathways',
        items: [
          'Tier 1: Universal classroom scaffolds',
          'Tier 2: Small-group language intervention',
          'Tier 3: Intensive personalised EAL support',
        ],
      },
    ],
    levels: {
      A1: {
        listening: 'Understand key words, classroom instructions and familiar topics.',
        grammar: 'Be (am/is/are); Have/Have got; Present Simple; Articles; Pronouns; Singular/Plural nouns',
        vocabulary: 'High-frequency and survival vocabulary. Use tier 1 words to familiarise, sound and develop translation for.',
        oracy: 'Single-word responses; sentence stems. Visual flashcards, draw objects, sound, say and translate.',
        strategies: 'Visuals, gestures, TPR, picture matching, vocabulary pre-teaching, repetition.',
        intervention: 'Intensive EAL support and language immersion. Would benefit from 1:1 sessions until tier 1 word understanding is secure.',
        success: 'Identifies familiar words (tier 1) and follows simple instructions.',
      },
      A2: {
        listening: 'Understand main topics and simple details.',
        grammar: 'Present Continuous; Past Simple regular/irregular; Question forms; Adjectives; and/but/because',
        vocabulary: 'Everyday and topic-specific vocabulary. Use tier 1 & 2, words to familiarise, sound and develop translation for.',
        oracy: 'Short explanations, retelling, asking questions. Develop oracy around visual flashcards.',
        strategies: 'Graphic organisers, guided note-taking, structured talk, pair work.',
        intervention: 'Small-group language intervention. Some 1:1 or group work.',
        success: 'Can identify key details in short spoken texts. Can follow and has some idea of the conversation.',
      },
      B1: {
        listening: 'Understand main ideas and supporting detail.',
        grammar: 'Modals (can, could, should, must, might); Future forms; Comparatives/Superlatives; Complex sentences',
        vocabulary: 'Tier 2 & 3 and academic vocabulary.',
        oracy: 'Opinion giving, summarising, explaining ideas.',
        strategies: 'Think-Pair-Share, oral summaries, retrieval practice, collaborative note-making.',
        intervention: 'Targeted language-development intervention. Word wall, word vocabulary lists.',
        success: 'Explains main ideas and reasons accurately using some of the correct vocabulary needed.',
      },
      B2: {
        listening: 'Understand inference, viewpoint and cause/effect.',
        grammar: 'Passive voice; Relative clauses; First/Second Conditionals; Reported speech',
        vocabulary: 'Subject-specific academic vocabulary. Tier 3 vocabulary',
        oracy: 'Discussion, debate, justification and presentations.',
        strategies: 'Podcast analysis, Cornell notes, reciprocal teaching, evidence-based discussion.',
        intervention: 'Analytical listening support and challenge with visuals, further scaffold verbally.',
        success: 'Analyses viewpoints and evidence, uses main academic vocabulary often.',
      },
      C1: {
        listening: 'Analyse bias, perspective and implied meaning.',
        grammar: 'Nominalisation; Third/Mixed Conditionals; Academic cohesion',
        vocabulary: 'Nuanced academic vocabulary.',
        oracy: 'Seminar discussion, critique and evaluation.',
        strategies: 'Debate seminars, source comparison, TED-talk analysis.',
        intervention: 'Extension and critical-thinking opportunities.',
        success: 'Evaluates arguments critically.',
      },
      C2: {
        listening: 'Interpret rhetoric, irony, persuasion and nuance.',
        grammar: 'Register manipulation; Stylistic manipulation; Rhetorical structures; Advanced discourse',
        vocabulary: 'Sophisticated academic and literary vocabulary.',
        oracy: 'Leadership in discussion, synthesis and debate.',
        strategies: 'Research presentations, discourse analysis, panel discussions.',
        intervention: 'Enrichment and leadership pathways.',
        success: 'Synthesises and critiques complex spoken information.',
      },
    },
  },
};

/**
 * The sections that follow the main table in each document, as
 * [{ title, items }]. Level-by-level sections give only the line for `level`.
 */
export const frameworkSectionsFor = (framework, level) =>
  (framework.sections || []).map(({ title, items, byLevel }) => ({
    title,
    items: items || [byLevel[level]],
  }));

export const SECONDARY_SKILL_ORDER = ['reading', 'writing', 'speaking', 'listening'];

// The secondary assessment forms save exactly these assessmentType values.
const SECONDARY_TYPES = {
  'listening part 1': 'listening',
  'listening part 2': 'listening',
  'reading assessment': 'reading',
  'speaking assessment': 'speaking',
  'writing assessment': 'writing',
};

/** Which secondary skill an assessment record belongs to (or null if it isn't a secondary one). */
export const secondarySkillOf = (assessment) =>
  SECONDARY_TYPES[String(assessment?.assessmentType || '').trim().toLowerCase()] || null;

/**
 * Pull the CEFR level out of a saved assessment.
 * Forms store it in different shapes: "A2", "A2 - Developing", "B1 - Secure Writer", "C1-C2".
 * When a range is given (e.g. "C1-C2") the lower level is used.
 */
export const cefrOf = (assessment) => {
  if (!assessment) return null;
  const candidates = [
    assessment.cefrLevel,
    assessment.readingScore,
    assessment.writingScore,
    assessment.level,
  ];
  for (const value of candidates) {
    const match = String(value || '').toUpperCase().match(/\b([ABC][12])\b/);
    if (match) return match[1];
  }
  return null;
};

/** Short score description for display, e.g. "Score band 5–8 / 20" or "Score 7". */
export const scoreTextOf = (assessment, skill, level) => {
  if ((skill === 'reading' || skill === 'writing') && level) {
    return `Score band ${READING_WRITING_SCORE_BANDS[level]} / 20`;
  }
  if (typeof assessment?.totalScore === 'number') return `Score ${assessment.totalScore}`;
  return '';
};

/**
 * Latest result per secondary skill, newest first.
 * Returns { reading: { assessment, level } | undefined, ... }.
 * Records without a recognisable CEFR level (e.g. unmarked student writing sheets) are skipped.
 */
export const latestSecondaryResults = (assessments = []) => {
  const sorted = [...assessments].sort(
    (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0),
  );
  const out = {};
  for (const a of sorted) {
    const skill = secondarySkillOf(a);
    const level = cefrOf(a);
    if (skill && level && !out[skill]) out[skill] = { assessment: a, level };
  }
  return out;
};
