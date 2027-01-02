// Module 1 — Building an Inclusive School Design (from the client's PDF).
const text = (t) => ({ type: 'text', text: t });
const image = (name, alt) => ({ type: 'image', asset: `module-1/${name}.jpg`, alt });
const activity = (id, title, prompt, labels) => ({
  type: 'activity',
  id,
  title,
  prompt,
  fields: labels.map((label, i) => ({ id: `${id}-${i + 1}`, label })),
});
const reveal = (title, t) => ({ type: 'reveal', title, text: t });
const lesson = (title, blocks) => ({ type: 'lesson', title, blocks });
const q = (prompt, options, letter) => ({ prompt, options, correct: 'ABCD'.indexOf(letter) });

module.exports = {
  title: 'Module 1 — Building an Inclusive School Design',
  materials: [
    lesson('Course Overview', [
      image('course-overview', 'Two people studying an open book together and taking notes.'),
      text(`- Module 1 - Building an Inclusive School Design
- Module 2 - Leadership & Whole‑School Culture
- Module 3 - Admissions and Assessments
- Module 4 - Classroom Practice
- Module 5 - Curriculum Access & Language Development
- Module 6 - Multilingual Mapping Programme
- Module 7 - EAL Data Development & Use
- Module 8 - Leading KG/EYFS in Schools
- Module 9 - Leading EAL in Primary/Elementary School
- Module 10 - Leading EAL in Secondary/Middle School
- Module 11 - Identity and culture
- Module 12 - Success factors`),
    ]),

    lesson('Welcome & Learning Intentions', [
      text(`**SECTION 1 — Welcome & Learning Intentions (3 minutes)**

## Learning Intentions
- Understand the principles of inclusive school design
- Identify whole‑school structures that support multilingual learners
- Clarify roles & responsibilities
- Analyse real case studies from international schools`),
      image('benefits-of-multilingualism', 'Infographic: Benefits of Multilingualism. It promotes creativity, increases focus, supports multitasking and boosts brain health.'),
    ]),

    lesson('Principles of Inclusive School Design', [
      text(`**Section 2 — Principles of Inclusive School Design**
Estimated Duration: 7 minutes (including a 1-minute micro-activity)

Let’s begin with the foundations. Inclusive school design is not about adding extra support — it’s about designing learning so that multilingual learners can access it from the start.

Instead of treating accessibility as a retrofit or an intervention delivered after a student hits a barrier, inclusive school design builds flexibility and language support into the core architecture of instruction and school life.`),
      image('principles', 'Infographic: the three principles of inclusive school design — Universal Design for Learning, language-rich environments and cultural responsiveness.'),
      {
        type: 'table',
        rows: [
          ['Principle', 'Core Focus', 'Practical Applications for Multilingual Learners'],
          [
            '1. Universal Design for Learning (UDL)',
            'Planning lessons with multiple ways to **access content**, **express learning**, and **stay engaged** from the outset.',
            'Visual anchors, sentence frames, bilingual resources, glossaries, and scaffolded tasks.',
          ],
          [
            '2. Language-Rich Environments',
            'Treating every school space—corridors, classrooms, displays, and digital platforms—as active language support. "Language is not only taught; it is lived."',
            'Clear visual signage, annotated anchor charts, accessible digital LMS layouts, and authentic peer-to-peer talk routines.',
          ],
          [
            '3. Cultural Responsiveness',
            'Honouring students’ **identities, languages, and backgrounds** to cultivate belonging as a foundation for academic success.',
            'Texts and examples reflecting diverse backgrounds, validation of home languages, and culturally relevant tasks.',
          ],
        ],
      },
      image('support-tiers', 'Pyramid of support: Tier 1 for Bands A to E at the base, Tier 2 for Bands A to D, and Tier 3 for Bands A to B at the top.'),
      activity(
        'm1-principles',
        'Micro-activity',
        `For each principle explain how you respond in your class, school or leadership team.
i.e. 1. Universal design: Ensuring students with EAL have academic vocabulary for the unit or lesson.`,
        ['1. Universal Design for Learning (UDL)', '2. Language-Rich Environments', '3. Cultural Responsiveness']
      ),
      text('Reference: Bell Foundation. (n.d.). EAL Assessment Framework for Schools: Levels of Proficiency in English. The Bell Foundation.'),
    ]),

    lesson('Whole‑School Structures for Multilingual Learners', [
      text(`**SECTION 3 — Whole‑School Structures for Multilingual Learners (8 minutes)**

Inclusive EAL provision is not just about classroom strategies — it’s about systems.
Here are the structures that high‑performing international schools use:

## 1. Clear EAL Policy
A strong policy outlines placement, exit criteria, assessment cycles, and intervention pathways.

## 2. CEFR‑Aligned Assessment
CEFR gives us a shared language for progress.
It helps teachers understand what learners can do, not just what they struggle with.

## 3. Intervention Models
Schools typically use one or a combination of:
- Push‑in support
- Pull‑out intervention
- Sheltered instruction
- Co‑teaching
Each model has strengths — the key is consistency.

## 4. Data Dashboards
Tracking progress visually helps teams make decisions quickly and collaboratively.`),
      image('funds-of-knowledge', 'Students don’t come to class with empty slates: they bring first language, traditions, culture, life experiences and beliefs. How can we leverage their funds of knowledge?'),
      activity('m1-structures', 'Micro-Activity (1 minute)', 'Think about your school.', [
        'Which of these structures already exist?',
        'Which ones need strengthening?',
        'Note down one gap you’ve identified.',
      ]),
    ]),

    lesson('Key Takeaways', [
      text(`## Key Takeaways for Facilitators & Participants
- **Proactive over reactive:** Design removes predictable barriers before learners encounter them.
- **School-wide reach:** Language support extends beyond the language classroom into hallways, displays, and online spaces.
- **Belonging drives achievement:** Affirming who students are and the languages they bring strengthens engagement and learning outcomes.`),
      image('mother-tongue', 'The Importance of Mother Tongue: cultural identity, cognitive benefits, future opportunities and family bonds.'),
      activity(
        'm1-reflection',
        'Micro-Activity (1 Minute)',
        `Pause for a moment and think of one lesson you taught recently or saw.
What is one thing you could add to make it more accessible for multilingual learners?
Write it down — you’ll use it later.

**Participant Reflection Prompt**`,
        ['Recent lesson', 'One addition to improve accessibility (UDL, language-rich environment, or cultural responsiveness)']
      ),
      text('**How you’ll apply it later:** Keep this note handy for upcoming activities and discussions in the course.'),
    ]),

    lesson('Case Study: Identifying EAL Barriers', [
      text(`**Case Study Exercise: Identifying EAL Barriers (2 Minutes)**

Before we look at how international schools structure their support, let’s examine a realistic student profile.
Read the case study below and identify the specific barriers—both linguistic and systemic—that are holding this student back.

## Student Profile: Mateo (Year 5 / Grade 4)
**Background:** Mateo joined an English-medium international school three months ago after moving from Spain. In his previous school, he excelled in mathematics and science in Spanish.

## Current Classroom Reality:
- During daily literacy and science blocks, Mateo sits quietly at the back of the room and rarely asks for help.
- His teacher gives rapid, verbal-only instructions for multi-step lab experiments while students are already moving into groups. Mateo often watches his peers to guess what to do, resulting in incomplete or incorrect work.
- For a recent unit on ecosystems, Mateo was given the same dense, text-heavy worksheet as native English speakers, with no glossary or visual supports. He left most of it blank.
- Because his written work is minimal, the teacher assumes Mateo lacks foundational science knowledge and has placed him in a lower-ability remedial group that focuses on basic phonics worksheets instead of grade-level concepts.
- Outside of class, Mateo only speaks Spanish with two classmates during break times and avoids participating in whole-class discussions out of fear of making mistakes.`),
      image('eal-barriers', 'Infographic: EAL barriers to learning — motivation, language challenges, developmental differences, stigma or misinformation, teacher experience, and discomfort and behavioural issues.'),
      activity('m1-mateo', 'Micro-activity', 'In pairs or small groups, identify three specific barriers Mateo is experiencing:', ['Barrier 1', 'Barrier 2', 'Barrier 3']),
      // Covered up in the PDF: "These should be answers they can uncover"
      reveal(
        'The three barriers',
        `- An Instructional / UDL Barrier (How content or instructions are delivered)
- An Assessment / Placement Barrier (How his knowledge is being judged)
- An Environmental / Confidence Barrier (How the classroom culture affects his participation)`
      ),
      reveal(
        'Facilitator Answer Key (For Debrief)',
        `**Instructional / UDL Barrier:** Heavy reliance on fast, verbal-only instructions and text-dense worksheets without visual anchors, bilingual glossaries, or scaffolding.

**Assessment / Placement Barrier:** Confusing language proficiency with cognitive/academic ability. Mateo knows the science concepts in Spanish, so placing him in a low-ability phonics group denies him access to grade-level content.

**Environmental / Confidence Barrier:** Lack of low-stakes, structured peer talk routines (like think-pair-share or sentence frames) leaves him isolated and hesitant to take risks in English.`
      ),
    ]),

    lesson('Reflection & Application', [
      text('**SECTION 6 — Reflection & Application (2 minutes)**'),
      image('research-findings', 'Findings from educational research: reading parity by Year 7, KS3 catch-up phase, two to three years to reach parity, and targeted support as an accelerator.'),
      activity('m1-application', 'Reflection', 'Take a moment to reflect.', [
        'Which case study aligns most closely with your school’s context?',
        'What is one idea you could adapt immediately?',
        'Reflection notes',
      ]),
    ]),

    lesson('Module 1 Summary', [
      text(`**SECTION 7**

Thank you for completing Module 1.

You now have a clearer understanding of what an inclusive EAL system looks like and how your role contributes to it.

In the next module, we will dive into CEFR‑aligned assessment and explore how to measure progress effectively and consistently.`),
      image('student-experience', 'The EAL student experience: feeling displaced, and strategies for confidence and inclusion such as class buddies, interventions, one-to-one teacher time and keeping in touch with parents.'),
    ]),

    {
      type: 'quiz',
      title: 'Module 1 - Quiz Questions',
      quiz: {
        passMark: 6,
        questions: [
          q('What is the primary goal of inclusive school design?', ['To provide extra support only when students struggle', 'To design learning so all students can access it from the start', 'To separate multilingual learners into specialised classes', 'To reduce teacher workload'], 'B'),
          q('Which principle of inclusive design focuses on offering multiple ways to access and express learning?', ['Cultural responsiveness', 'Sheltered instruction', 'Universal Design for Learning (UDL)', 'Intervention cycles'], 'C'),
          q('A language‑rich environment means:', ['Only EAL classrooms display vocabulary', 'Language development happens in every space across the school', 'Students learn only through textbooks', 'Teachers avoid using visuals'], 'B'),
          q('Cultural responsiveness involves:', ['Ignoring students’ home languages', 'Prioritising English over all other languages', 'Honouring students’ identities, languages, and backgrounds', 'Using the same lesson plan for all learners'], 'C'),
          q('Which of the following is a whole‑school structure that supports multilingual learners?', ['Randomised placement into classes', 'CEFR‑aligned assessment', 'Unmonitored intervention sessions', 'Teacher‑led grading without criteria'], 'B'),
          q('Which intervention model places EAL specialists inside mainstream classrooms?', ['Pull‑out', 'Push‑in', 'Sheltered instruction', 'Co‑teaching'], 'B'),
          q('What is the main responsibility of school leadership in EAL provision?', ['Delivering all EAL lessons', 'Setting the vision and ensuring accountability', 'Designing classroom seating plans', 'Writing all lesson plans for teachers'], 'B'),
          q('Teachers support multilingual learners by:', ['Avoiding differentiation', 'Using scaffolding and formative assessment', 'Removing visuals from lessons', 'Limiting group work'], 'B'),
          q('What is one key responsibility of the EAL/Inclusion team?', ['Creating school-wide behaviour policies', 'Managing student cases and monitoring progress', 'Teaching only high‑achieving students', 'Designing the school timetable'], 'B'),
          q('What makes the case studies in this module successful?', ['They use identical strategies in every school', 'They rely on unstructured, flexible approaches', 'They are consistent, aligned, and fit the school’s curriculum', 'They avoid data and assessment'], 'C'),
        ],
      },
    },
  ],
};
