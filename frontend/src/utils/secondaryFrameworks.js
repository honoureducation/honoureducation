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
      ['examples', 'Academic Language Examples'],
    ],
    levels: {
      A1: {
        grammar: 'Be; Have/Have got; Present Simple; Articles; Pronouns',
        vocabulary: 'High-frequency and survival vocabulary',
        reading: 'Recognises familiar words and simple information',
        academicLanguage: 'Names, labels and identifies key words',
        accommodations: 'Visuals, bilingual dictionaries, pre-teaching vocabulary, paired reading',
        intervention: 'Build decoding and vocabulary',
        lookFors: 'Tracks print, recognises key words, follows simple text',
        success: 'Can locate familiar words and basic information',
        examples: 'This is..., I can see..., There is...',
      },
      A2: {
        grammar: 'Present Continuous; Past Simple; Questions; Adjectives',
        vocabulary: 'Topic vocabulary and everyday academic words',
        reading: 'Retrieves explicit information and understands simple texts',
        academicLanguage: 'Simple explanations of characters, settings and events',
        accommodations: 'Chunked texts, graphic organisers, guided reading',
        intervention: 'Develop reading fluency and literal comprehension',
        lookFors: 'Answers who/what/where questions, identifies details',
        success: 'Can retrieve key information independently',
        examples: 'First..., Then..., The person is...',
      },
      B1: {
        grammar: 'Modals; Future Forms; Comparatives; Complex Sentences',
        vocabulary: 'Tier 2 vocabulary and word families',
        reading: 'Identifies main ideas and simple inferences',
        academicLanguage: 'Uses evidence to explain understanding',
        accommodations: 'Reciprocal reading, annotation, vocabulary instruction',
        intervention: 'Develop inference and summarising skills',
        lookFors: 'Refers to evidence and explains thinking',
        success: 'Can infer meaning and identify themes',
        examples: 'The text suggests..., I think this means...',
      },
      B2: {
        grammar: 'Passive Voice; Relative Clauses; Conditionals; Reported Speech',
        vocabulary: 'Subject-specific and figurative vocabulary',
        reading: 'Analyses themes, viewpoints and implied meaning',
        academicLanguage: 'Uses analytical and evidence-based language',
        accommodations: 'Close reading, annotation, text comparison',
        intervention: 'Develop analytical reading',
        lookFors: 'Explains author choices and evaluates evidence',
        success: 'Can analyse meaning and perspective',
        examples: 'The author implies..., The evidence indicates...',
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
        examples: 'It could be argued that..., This appears to suggest...',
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
        examples: 'On balance..., Conversely..., Nevertheless...',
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
      ['examples', 'Academic Language Examples'],
    ],
    levels: {
      A1: {
        grammar: 'Be; Have/Have Got; Present Simple; Articles; Pronouns',
        vocabulary: 'High-frequency vocabulary',
        writing: 'Labels, words and simple phrases',
        academicLanguage: 'Names and labels familiar objects',
        accommodations: 'Visuals, word banks, sentence stems, shared writing',
        intervention: 'Build confidence and sentence formation',
        lookFors: 'Can form words and simple phrases',
        success: 'Can write labels and basic sentences',
        examples: 'This is..., I can see..., There is...',
      },
      A2: {
        grammar: 'Present Continuous; Past Simple; Questions; Conjunctions',
        vocabulary: 'Topic vocabulary and descriptions',
        writing: 'Simple sentences and short descriptions',
        academicLanguage: 'Sequencing language: first, next, then',
        accommodations: 'Writing frames, model texts, guided writing',
        intervention: 'Expand sentences and accuracy',
        lookFors: 'Uses simple connected sentences',
        success: 'Can write short descriptions and recounts',
        examples: 'First..., Then..., I think...',
      },
      B1: {
        grammar: 'Modals; Future Forms; Comparatives; Complex Sentences',
        vocabulary: 'Tier 2 academic vocabulary',
        writing: 'Organised paragraphs and explanations',
        academicLanguage: 'Opinion and justification language',
        accommodations: 'Paragraph planners, peer discussion, editing checklists',
        intervention: 'Develop paragraph structure and cohesion',
        lookFors: 'Uses connectives and supporting detail',
        success: 'Can write coherent organised paragraphs',
        examples: 'In my opinion..., The reason is...',
      },
      B2: {
        grammar: 'Passive Voice; Relative Clauses; Conditionals; Reported Speech',
        vocabulary: 'Subject-specific and academic vocabulary',
        writing: 'Analytical and descriptive writing',
        academicLanguage: 'Evidence-based and analytical language',
        accommodations: 'Model texts, annotation, peer review',
        intervention: 'Develop analytical and extended writing',
        lookFors: 'Uses evidence, cohesion and varied vocabulary',
        success: 'Can develop arguments and explanations',
        examples: 'The evidence suggests..., The author implies...',
      },
      C1: {
        grammar: 'Hedging; Nominalisation; Advanced Conditionals',
        vocabulary: 'Nuanced academic vocabulary',
        writing: 'Critical and evaluative writing',
        academicLanguage: 'Academic register and evaluation',
        accommodations: 'Writing workshops, redrafting, comparative analysis',
        intervention: 'Develop critical academic writing',
        lookFors: 'Uses precise vocabulary and evaluates ideas',
        success: 'Can write analytical and evaluative responses',
        examples: 'It could be argued that..., This appears to indicate...',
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
        examples: 'On balance..., Nevertheless..., Conversely...',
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
      ['examples', 'Academic Language Examples'],
    ],
    levels: {
      A1: {
        grammar: 'Be; Have/Have got; Present Simple; Pronouns',
        vocabulary: 'High-frequency vocabulary',
        oracy: 'One-word answers; sentence stems',
        academicLanguage: 'Names and labels familiar objects',
        accommodations: 'Visuals, models, sentence frames, wait time',
        intervention: 'Build confidence and core vocabulary',
        lookFors: 'Uses key words; responds to simple questions',
        success: 'Can introduce self and answer basic questions',
        examples: 'I like..., I can see..., This is...',
      },
      A2: {
        grammar: 'Present Continuous; Past Simple; Questions; Conjunctions',
        vocabulary: 'Topic vocabulary and descriptions',
        oracy: 'Retell information; ask simple questions',
        academicLanguage: 'Simple explanations and sequencing',
        accommodations: 'Speaking frames, paired rehearsal, structured talk',
        intervention: 'Expand sentences and improve accuracy',
        lookFors: 'Uses simple connected sentences',
        success: 'Can describe events and explain simple ideas',
        examples: 'First..., Then..., I think...',
      },
      B1: {
        grammar: 'Modals; Future Forms; Comparatives; Complex Sentences',
        vocabulary: 'Tier 2 academic vocabulary',
        oracy: 'Explain, justify and summarise',
        academicLanguage: 'Opinion language and reasoning',
        accommodations: 'Think-pair-share, discussion protocols',
        intervention: 'Develop extended responses',
        lookFors: 'Gives reasons and examples',
        success: 'Can explain opinions and support ideas',
        examples: 'In my opinion..., The reason is...',
      },
      B2: {
        grammar: 'Passive Voice; Relative Clauses; Conditionals; Reported Speech',
        vocabulary: 'Subject-specific vocabulary',
        oracy: 'Debate, presentation and analysis',
        academicLanguage: 'Cause/effect and evidence-based language',
        accommodations: 'Discussion circles, debates, oral presentations',
        intervention: 'Develop analytical speaking',
        lookFors: 'Uses evidence and explores viewpoints',
        success: 'Can analyse issues and justify arguments',
        examples: 'The evidence suggests..., An alternative view is...',
      },
      C1: {
        grammar: 'Hedging; Nominalisation; Advanced Conditionals',
        vocabulary: 'Nuanced academic vocabulary',
        oracy: 'Evaluate, critique and synthesise',
        academicLanguage: 'Academic discussion and evaluation',
        accommodations: 'Seminars, source evaluation, Socratic discussions',
        intervention: 'Develop critical academic discourse',
        lookFors: 'Uses hedging and precise language',
        success: 'Can evaluate perspectives and communicate fluently',
        examples: 'It could be argued that..., This appears to indicate...',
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
        examples: 'On balance..., Nevertheless..., Conversely...',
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
      ['band', 'Typical Score Band'],
    ],
    levels: {
      A1: {
        listening: 'Understand key words, classroom instructions and familiar topics.',
        grammar: 'Be (am/is/are); Have/Have got (UK/US); Present Simple; Articles; Pronouns; Singular/Plural nouns',
        vocabulary: 'High-frequency and survival vocabulary.',
        oracy: 'Single-word responses; sentence stems.',
        strategies: 'Visuals, gestures, TPR, picture matching, vocabulary pre-teaching, repetition.',
        intervention: 'Intensive EAL support and language immersion.',
        success: 'Identifies familiar words and follows simple instructions.',
        band: 'Emerging',
      },
      A2: {
        listening: 'Understand main topics and simple details.',
        grammar: 'Present Continuous; Past Simple regular/irregular; Question forms; Adjectives; and/but/because',
        vocabulary: 'Everyday and topic-specific vocabulary.',
        oracy: 'Short explanations, retelling, asking questions.',
        strategies: 'Graphic organisers, guided note-taking, structured talk, pair work.',
        intervention: 'Small-group language intervention.',
        success: 'Can identify key details in short spoken texts.',
        band: 'Developing',
      },
      B1: {
        listening: 'Understand main ideas and supporting detail.',
        grammar: 'Modals (can, could, should, must, might); Future forms; Comparatives/Superlatives; Complex sentences',
        vocabulary: 'Tier 2 and academic vocabulary.',
        oracy: 'Opinion giving, summarising, explaining ideas.',
        strategies: 'Think-Pair-Share, oral summaries, retrieval practice, collaborative note-making.',
        intervention: 'Targeted language-development intervention.',
        success: 'Explains main ideas and reasons accurately.',
        band: 'Secure',
      },
      B2: {
        listening: 'Understand inference, viewpoint and cause/effect.',
        grammar: 'Passive voice; Relative clauses; First/Second Conditionals; Reported speech',
        vocabulary: 'Subject-specific academic vocabulary.',
        oracy: 'Discussion, debate, justification and presentations.',
        strategies: 'Podcast analysis, Cornell notes, reciprocal teaching, evidence-based discussion.',
        intervention: 'Analytical listening support and challenge.',
        success: 'Analyses viewpoints and evidence.',
        band: 'Proficient',
      },
      C1: {
        listening: 'Analyse bias, perspective and implied meaning.',
        grammar: 'Hedging; Nominalisation; Third/Mixed Conditionals; Academic cohesion',
        vocabulary: 'Nuanced academic vocabulary.',
        oracy: 'Seminar discussion, critique and evaluation.',
        strategies: 'Socratic seminars, source comparison, TED-talk analysis.',
        intervention: 'Extension and critical-thinking opportunities.',
        success: 'Evaluates arguments critically.',
        band: 'Advanced',
      },
      C2: {
        listening: 'Interpret rhetoric, irony, persuasion and nuance.',
        grammar: 'Register manipulation; Stylistic manipulation; Rhetorical structures; Advanced discourse',
        vocabulary: 'Sophisticated academic and literary vocabulary.',
        oracy: 'Leadership in discussion, synthesis and debate.',
        strategies: 'Research presentations, discourse analysis, panel discussions.',
        intervention: 'Enrichment and leadership pathways.',
        success: 'Synthesises and critiques complex spoken information.',
        band: 'Mastery',
      },
    },
  },
};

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
