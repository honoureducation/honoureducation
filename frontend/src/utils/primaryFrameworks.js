import { isPrimaryAssessment } from './schoolTier';

/**
 * Primary (FS1–Year 6) Assessment-to-Instruction Frameworks.
 *
 * One row of guidance per CEFR band for each skill. Wording is kept exactly
 * as written in the client's documents:
 *   - Primary Reading Assessment-to-Instruction Framework
 *   - Primary Writing Assessment-to-Instruction Framework
 *   - Primary Speaking & Oracy Assessment-to-Instruction Framework
 *   - Primary Listening and Oracy Assessment-to-Instruction Framework
 */

export const PRIMARY_FRAMEWORKS = {
  reading: {
    title: 'Reading',
    columns: [
      ['phonics', 'Phonics & Decoding'],
      ['fluency', 'Fluency Development'],
      ['vocabulary', 'Vocabulary Development'],
      ['comprehension', 'Reading Comprehension'],
      ['accommodations', 'Classroom Accommodations'],
      ['intervention', 'Intervention Targets'],
      ['lookFors', 'Teacher Look-Fors'],
      ['success', 'Student Success Indicators'],
    ],
    levels: {
      'Pre-A1': {
        phonics: 'Recognises sounds; limited blending',
        fluency: 'Relies on adult support, flashcards and sounds practise',
        vocabulary: 'Colours, numbers, family, classroom objects, instructions',
        comprehension: 'Matches pictures to meaning, sound out labels',
        accommodations: 'Visual prompts, oral modelling, repetition',
        intervention: '1:1, small group, sound recognition and oral blending',
        lookFors: 'Recognition of initial sounds, reading voice identified',
        success: 'Identifies some letters and sounds',
      },
      'A1.0–A1.2': {
        phonics: 'Beginning Phase 2 blending; frequent decoding errors',
        fluency: 'Word-by-word reading, flashcards and sounds read to them',
        vocabulary: 'Family, colours, animals, classroom objects, instructions',
        comprehension: 'Limited understanding of text, sound labels and translate for meaning',
        accommodations: 'Picture support, guided reading, echo reading',
        intervention: '1:1, small group, secure Phase 2 phonics',
        lookFors: 'Ability to blend CVC words, effort in sounding and blending',
        success: 'Reads some words independently',
      },
      'A2.0–A2.2': {
        phonics: 'Developing Phase 2-3 phonics; some digraph recognition',
        fluency: 'Non fluent reading with hesitations, read to and with, translate for meaning, chunk sounds and blends',
        vocabulary: 'Everyday and familiar topic, tier 1&2 vocabulary',
        comprehension: 'Understands some literal information, translate key words, sound key words',
        accommodations: 'Chunk text, repeated reading, paired reading',
        intervention: '1:1, small group, phase 3 graphemes and blending',
        lookFors: 'Recognition of digraphs, can sound and blend',
        success: 'Reads familiar sentences with support',
      },
      'A2.3–B1.1': {
        phonics: 'Blends most words accurately',
        fluency: 'Developing pace and expression with translated meanings, chunk sounds and blends',
        vocabulary: 'Tier 1 and emerging Tier 2 vocabulary',
        comprehension: 'Retrieves information and simple inferences, translate key words',
        accommodations: 'Guided reading groups, vocabulary instruction',
        intervention: 'Small group, check phonics, fluency and accuracy',
        lookFors: 'Self-correction and tracking, sounds and blends comfortably',
        success: 'Reads age-appropriate text with support',
      },
      'B1.2–B1.3': {
        phonics: 'Secure decoding of familiar and unfamiliar words',
        fluency: 'Reads in phrases with good pace',
        vocabulary: 'Curriculum vocabulary tier 3 and word families',
        comprehension: 'Understands main ideas and simple inference, read over to secure fluency and meaning',
        accommodations: 'Reciprocal reading, annotation, discussion',
        intervention: 'Small group, reading stamina and inference',
        lookFors: 'Accuracy and expression, blends often and mostly fluent',
        success: 'Reads confidently with few mistakes',
      },
      'B2–C1': {
        phonics: 'Automatic decoding and word recognition',
        fluency: 'Fluent, expressive reading',
        vocabulary: 'Sophisticated and subject-specific vocabulary',
        comprehension: 'Inference, prediction, interpretation and evaluation',
        accommodations: 'Independent reading and literature circles',
        intervention: 'Higher-order comprehension',
        lookFors: 'Fluency, inference and author awareness',
        success: 'Reads accurately, fluently and critically',
      },
    },
  },
  writing: {
    title: 'Writing',
    columns: [
      ['phonics', 'Phonics & Spelling Development'],
      ['vocabulary', 'Vocabulary Development'],
      ['writing', 'Writing Development'],
      ['sentence', 'Sentence Construction'],
      ['accommodations', 'Classroom Accommodations'],
      ['intervention', 'Intervention Targets'],
      ['lookFors', 'Teacher Look-Fors'],
      ['success', 'Student Success Indicators'],
    ],
    levels: {
      'Pre-A1': {
        phonics: 'Mark-making; emerging pencil control; random letters and symbols',
        vocabulary: 'Names familiar objects and people',
        writing: 'Scribbles, symbols, pictures and emergent writing',
        sentence: 'No independent sentence construction',
        accommodations: 'Fine-motor support, tracing, modelling, oral rehearsal, picture prompts',
        intervention: '1:!, small group, pencil grip, letter formation, sound awareness',
        lookFors: 'Attempts marks with meaning; recognises some letters\nUse of word wall',
        success: 'Produces marks, drawings and symbols to communicate meaning',
      },
      'A1.0–A1.2': {
        phonics: 'Writes initial sounds of CVC words; beginning sound-symbol correspondence',
        vocabulary: 'Everyday vocabulary (cat, dog, cup, sit, book), CVC word, classroom objects',
        writing: 'Writes initial letters and some complete CVC words, sounds and writes sometimes',
        sentence: 'Copies single words and labels pictures, beginning to identify sounds in writing',
        accommodations: 'Alphabet mats, sound mats, teacher modelling, tracing activities',
        intervention: '1:1, small group, initial sound recognition and CVC encoding',
        lookFors: 'Writes beginning sounds correctly; forms letters accurately, use of word wall',
        success: 'Writes some familiar words independently',
      },
      'A2.0–A2.2': {
        phonics: 'Writes CVC, CVCC and CCVC words accurately',
        vocabulary: 'Familiar topic vocabulary and high-frequency words',
        writing: 'Writes familiar words independently; labels and short phrases, uses sounds often',
        sentence: 'Begins simple sentence construction, uses sounds to construct often',
        accommodations: 'Word banks, phonics prompts, sentence starters',
        intervention: '1:1, small group, secure Phase 2–3 phonics and spelling patterns',
        lookFors: 'Applies phonics to spelling; spaces between words, access to dictionary and spellings/sounds',
        success: 'Writes familiar words and short phrases accurately',
      },
      'A2.3–B1.1': {
        phonics: 'Increasingly accurate spelling of common words',
        vocabulary: 'Tier 1 and emerging Tier 2 vocabulary',
        writing: 'Writes simple sentences independently with errors, uses sounds often to build words',
        sentence: 'Uses capital letters and full stops, writes tier 1&2 well, struggles with tier 3',
        accommodations: 'Sentence frames, shared writing, guided writing',
        intervention: '1:1, small group, sentence construction and punctuation',
        lookFors: 'Writes complete sentences; uses basic punctuation, can use dictionary and sounds',
        success: 'Produces simple sentences independently',
      },
      'B1.2–B1.3': {
        phonics: 'Uses common spelling patterns and exceptions accurately',
        vocabulary: 'Emerging tier 3 vocab, curriculum and topic vocabulary',
        writing: 'Produces several connected sentences',
        sentence: 'Uses conjunctions (and, but, because, so), confident with tier 3 word construction',
        accommodations: 'Graphic organisers, paragraph planners, writing conferences',
        intervention: 'Small grou[, cohesion, organisation and sentence variety',
        lookFors: 'Links ideas together logically; applies punctuation accurately, uses dictionary for sounds and spellings tier 3',
        success: 'Writes short connected texts and explanations',
      },
      'B2–C1': {
        phonics: 'Accurate spelling of familiar and unfamiliar words',
        vocabulary: 'Academic and subject-specific vocabulary',
        writing: 'Produces extended descriptions, explanations and narratives',
        sentence: 'Uses varied sentence structures',
        accommodations: 'Editing checklists, exemplars, independent planning and drafting',
        intervention: 'Composition, vocabulary precision and authorial voice, uses dictionary confidently',
        lookFors: 'Demonstrates control, organisation, audience awareness and editing skills',
        success: 'Produces fluent, accurate and purposeful writing independently',
      },
    },
  },
  speaking: {
    title: 'Speaking',
    columns: [
      ['listening', 'Listening & Comprehension'],
      ['oracy', 'Oracy Development'],
      ['vocabulary', 'Vocabulary Development'],
      ['storytelling', 'Storytelling & Narrative Skills'],
      ['discussion', 'Discussion & Interaction Skills'],
      ['accommodations', 'Classroom Accommodations'],
      ['intervention', 'Intervention Targets'],
      ['lookFors', 'Teacher Look-Fors'],
      ['success', 'Student Success Indicators'],
    ],
    levels: {
      'Pre-A1': {
        listening: 'Recognises familiar words and instructions',
        oracy: 'Single words and gestures, repeat after',
        vocabulary: 'Family, colours, classroom objects, label, sound and repeat words for identification',
        storytelling: 'Names objects in pictures',
        discussion: 'Responds when prompted, looks interested, sounds and repeats',
        accommodations: 'Visuals, gestures, modelling, Listening tools (repeat and practise)',
        intervention: 'Vocabulary acquisition, word wall, tier vocab cards',
        lookFors: 'Attempts communication, begins to repeat after, shares ideas in own language',
        success: 'Names familiar objects and people',
      },
      'A1.0–A1.2': {
        listening: 'Understands simple questions',
        oracy: '1-3 word responses, repeats after',
        vocabulary: 'Personal information vocabulary, instructional, develop tier 1&2 vocab',
        storytelling: 'Labels and describes simple pictures, translate key words',
        discussion: 'Answers familiar questions, sounds and repeats often',
        accommodations: 'Sentence stems and repetition, practise key words for use',
        intervention: 'Confidence building, can access translation tool',
        lookFors: 'Gives and understands short responses, uses repeated words',
        success: 'Answers personal information questions',
      },
      'A2.0–A2.2': {
        listening: 'Understands familiar conversations',
        oracy: 'Simple sentences (2-5 words), repeats full sentences',
        vocabulary: 'Everyday vocabulary, tier 2 speaking vocab practise',
        storytelling: 'Describes pictures and simple events, translate key words',
        discussion: 'Participates in structured talk, use of some key words',
        accommodations: 'Speaking frames and paired discussion, practise key words for use',
        intervention: 'Extend sentence length, uses translate tool',
        lookFors: 'Uses simple sentences independently, asks for word meanings or translation',
        success: 'Describes people, places and events',
      },
      'A2.3–B1.1': {
        listening: 'Understands main ideas',
        oracy: 'Extended sentences (5-10 words), correct when hesitates with key words',
        vocabulary: 'Tier 2 &3 vocabulary practise, repeat and sound, translate for meaning',
        storytelling: 'Sequences events and retells stories, translate key words',
        discussion: 'Gives simple opinions and explanations, use of many key words',
        accommodations: 'Oral rehearsal and storytelling scaffolds, key words at hand to use',
        intervention: 'Explanation and sequencing, translates some words for meaning',
        lookFors: 'Uses conjunctions and sequencing language, checks when unsure using translate tools',
        success: 'Retells events logically',
      },
      'B1.2–B1.3': {
        listening: 'Understands explanations and viewpoints',
        oracy: 'Fluent explanations',
        vocabulary: 'Subject-specific and academic vocabulary, translate tier 3 for meaning',
        storytelling: 'Tells coherent stories with supporting detail',
        discussion: 'Justifies opinions and responds to others, key word usage',
        accommodations: 'Discussion protocols and presentations',
        intervention: 'Elaboration and justification, translates if needed',
        lookFors: 'Adds relevant detail and reasons',
        success: 'Explains and justifies ideas confidently',
      },
      'B2–C1': {
        listening: 'Understands inference and nuance',
        oracy: 'Sustained discussion and presentation',
        vocabulary: 'Sophisticated vocabulary choices',
        storytelling: 'Creates detailed coherent narratives',
        discussion: 'Evaluates, debates and critiques',
        accommodations: 'Debates, seminars and presentations',
        intervention: 'Critical speaking and academic discourse',
        lookFors: 'Uses precise vocabulary and audience awareness',
        success: 'Communicates fluently and persuasively',
      },
    },
  },
  listening: {
    title: 'Listening',
    columns: [
      ['listening', 'Listening Progression'],
      ['grammar', 'Grammar Progression'],
      ['vocabulary', 'Vocabulary Progression'],
      ['oracy', 'Oracy Progression'],
      ['academicLanguage', 'Academic Language Progression'],
      ['accommodations', 'Classroom Accommodations'],
      ['intervention', 'Intervention Targets'],
      ['lookFors', 'Teacher Look-Fors'],
      ['success', 'Student Success Indicators'],
    ],
    levels: {
      'Pre-A1': {
        listening: 'Recognises own name and familiar classroom language',
        grammar: 'Single words/sounds and chunks',
        vocabulary: 'Colours, numbers, family, classroom objects flashcards tier 1 vocab',
        oracy: 'Gestures, pointing, single-word responses, practise repeating words',
        academicLanguage: 'Names objects and people, instructions',
        accommodations: 'Visuals, gestures, modelling, home language support',
        intervention: '1:1, small group, listening comprehension and survival vocabulary',
        lookFors: 'Responds non-verbally; follows routines, listens to translated words',
        success: 'Recognises key words and familiar instructions',
      },
      'A1.0–A1.2': {
        listening: 'Understands personal information questions',
        grammar: 'Be, Have/Have Got, Present Simple, Pronouns',
        vocabulary: 'Personal information, family, home, school, flashcards tier 2 vocab',
        oracy: '1-3 word responses, speaking in own language to identify English words',
        academicLanguage: 'My name is..., I live in…\nTier 1&2 vocab used sometimes',
        accommodations: 'Sentence stems, visuals, repetition, paired talk',
        intervention: '1:1 or small group, build confidence responding to questions',
        lookFors: 'Gives understandable short responses, uses translate tools',
        success: 'Answers familiar personal questions',
      },
      'A2.0–A2.2': {
        listening: 'Understands simple details and familiar topics',
        grammar: 'Present Continuous, Past Simple, Questions, Adjectives',
        vocabulary: 'Food, hobbies, routines, community, flashcards tier 1&2',
        oracy: '2-5 word responses and simple sentences, speaks in own language to identify English words',
        academicLanguage: 'First..., Then..., I like... because…\ntier 1&2 vocab used often, some tier 3',
        accommodations: 'Graphic organisers, speaking frames, vocabulary banks',
        intervention: 'Small group, expand sentences and comprehension',
        lookFors: 'Uses simple sentences accurately, translates for meanings',
        success: 'Describes experiences and preferences',
      },
      'A2.3–B1.1': {
        listening: 'Understands main ideas and supporting detail',
        grammar: 'Modals, Future Forms, Comparatives, Conjunctions',
        vocabulary: 'Tier 2 and curriculum vocabulary, translates when needed to identify words',
        oracy: '5-10 word explanations, speaks in own language to identify key English words',
        academicLanguage: 'In my opinion..., The reason is…\nKey words used sometimes, fluent tier 1&2 vocab',
        accommodations: 'Structured discussion and oral rehearsal',
        intervention: 'Small group or in class, develop explanation and justification',
        lookFors: 'Provides reasons and relevant details, translates key words',
        success: 'Explains ideas appropriately',
      },
      'B1.2–B1.3': {
        listening: 'Understands viewpoints and explanations',
        grammar: 'Passive Voice, Relative Clauses, Conditionals, Reported Speech',
        vocabulary: 'Academic and subject vocabulary, translates key words for meaning',
        oracy: 'Extended responses and discussion, translates key words for meaning and response',
        academicLanguage: 'The evidence suggests..., This shows…\nTier 1&2 fluency and tier 3 used often',
        accommodations: 'Discussion protocols and note-taking frames',
        intervention: 'Small group work or in class group, develop analytical speaking and listening',
        lookFors: 'Uses evidence and explores viewpoints, uses translated words',
        success: 'Justifies responses confidently',
      },
      'B2–C1': {
        listening: 'Understands inference, perspective and nuance',
        grammar: 'Hedging, Nominalisation, Register Awareness, Stylistic Manipulation',
        vocabulary: 'Sophisticated academic vocabulary',
        oracy: 'Extended discussion, evaluation and critique',
        academicLanguage: 'It could be argued that..., On balance…\nConfident and fluent with most academic vocab used',
        accommodations: 'Socratic seminars and presentations',
        intervention: 'Critical listening and academic discourse',
        lookFors: 'Evaluates and synthesises information',
        success: 'Analyses and communicates ideas fluently',
      },
    },
  },
};

/**
 * Which primary framework an assessment record belongs to, or null.
 * Phonics assessments have no framework of their own. Writing is matched by
 * name, so "Writing Assessment (Phonics)" still counts as writing.
 */
export const primarySkillOf = (assessment) => {
  if (!isPrimaryAssessment(assessment)) return null;
  const match = String(assessment.assessmentType || '')
    .toLowerCase()
    .match(/reading|writing|speaking|listening/);
  return match ? match[0] : null;
};

/** The framework band a saved level falls in, e.g. "A2.0-A2.2" → "A2.0–A2.2". */
export const primaryBandOf = (assessment) => {
  const value = String(assessment?.cefrLevel || assessment?.level || '').toUpperCase();
  if (/PRE-?\s?A1/.test(value)) return 'Pre-A1';
  const match = value.match(/\b([ABC][12])(?:\.(\d))?/);
  if (!match) return null;
  const [, level, step = '0'] = match;
  if (level === 'A1') return 'A1.0–A1.2';
  if (level === 'A2') return step < '3' ? 'A2.0–A2.2' : 'A2.3–B1.1';
  if (level === 'B1') return step < '2' ? 'A2.3–B1.1' : 'B1.2–B1.3';
  return 'B2–C1';
};

/** Latest result per primary skill: { reading: { assessment, level }, ... }. */
export const latestPrimaryResults = (assessments = []) => {
  const sorted = [...assessments].sort(
    (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0),
  );
  const out = {};
  for (const a of sorted) {
    const skill = primarySkillOf(a);
    const level = primaryBandOf(a);
    if (skill && level && !out[skill]) out[skill] = { assessment: a, level };
  }
  return out;
};
