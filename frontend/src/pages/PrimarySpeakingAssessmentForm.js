import React, { useState, useEffect } from "react";
import StudentPicker from "../components/StudentPicker";
import PrintAssessmentButton from "../components/PrintAssessmentButton";
import { studentLabel, studentYearClass } from "../utils/students";
import StageSelector, { PRIMARY_STAGES, formatYearFirstStage } from '../components/StageSelector';
import { speakingAutoLevel } from '../utils/speakingAutoLevel';
import {
  useNavigate,
  useSearchParams,
  useLocation,
  Link,
} from "react-router-dom";
import { toast } from "react-toastify";
import { assessmentAPI } from "../services/api";
import QuestionVoiceControls from "../components/QuestionVoiceControls";
// Photo credits: see src/assets/IMAGE_CREDITS.md
import familyPhoto from "../assets/speaking-family-meal.jpg";
import fs1SpeakingSheet from "../assets/fs1-speaking-sheet.jpg";
import fs2SpeakingSheet from "../assets/fs2-speaking-sheet.png";
import kg2SpeakingSheet from "../assets/kg2-speaking-sheet.png";
import grade1SpeakingSheet from "../assets/grade1-year2-speaking-sheet.jpg";
import grade1StoryImg from "../assets/grade1-speaking-story.jpg";
import grade2SpeakingSheet from "../assets/grade2-year3-speaking-sheet.jpg";
import grade2ClassroomStoryImg from "../assets/grade2-speaking-classroom.jpg";
import grade2Pic1 from "../assets/grade2-speaking-photo1.jpg";
import grade2Pic2 from "../assets/grade2-speaking-photo2.jpg";
import grade2Pic3 from "../assets/grade2-speaking-photo3.jpg";
import grade3SpeakingSheet from "../assets/grade3-year4-speaking-sheet.png";
import grade3SpeakingTable from "../assets/grade3-speaking-photo1.jpg";
import grade3SpeakingTablet from "../assets/grade3-speaking-photo2.jpg";
import grade3SpeakingRocket from "../assets/grade3-speaking-photo3.jpg";
import grade4SpeakingSheet from "../assets/grade4-year5-speaking-sheet.jpg";
import grade4SpeakingReef from "../assets/grade4-speaking-coral-reef-hd.jpg";
import grade4SpeakingShark from "../assets/grade4-speaking-shark-kelp-hd.jpg";
import grade5SpeakingSheet from "../assets/grade5-year6-speaking-sheet.jpg";
import grade5SpeakingWalk from "../assets/grade5-speaking-mountain-walk.jpg";
import grade5SpeakingCliff from "../assets/grade5-speaking-cliff.jpg";
import grade5SpeakingGlide from "../assets/grade5-speaking-paragliding.jpg";

// ==========================================
// 6 QUESTIONS FROM FS1 / FS2 / KG2 SPEAKING ASSESSMENT
// ==========================================
const FS1_SPEAKING_QUESTIONS = [
  { id: 1, text: "Can you explain what is happening in the picture?" },
  { id: 2, text: "What are they eating?" },
  { id: 3, text: "How do they eat?" },
  { id: 4, text: "Who has no food on their plate?" },
  { id: 5, text: "How are they feeling?" },
  { id: 6, text: "How do you know this?" },
];

// ==========================================
// KEY WORDS PER STAGE — internal marking only, NEVER shown on screen.
// Grade 3 and Grade 5 lists are from the 2026 Primary pack sheets; the others
// describe what is in each stage's pictures. Answers that use none of these
// words are treated as off-topic and pull the CEFR level down.
// ==========================================
// Story connectives ("then", "first") are left out on purpose: any answer can use them.
const SPEAKING_KEYWORDS = {
  family: [
    "family", "mum", "mom", "mother", "dad", "father", "brother", "sister", "baby", "grandma",
    "table", "dinner", "lunch", "eat", "eating", "food", "plate", "rice", "chicken", "bread",
    "spoon", "fork", "knife", "hands", "chopsticks", "happy", "sad", "smiling", "hungry",
    "laughing", "together", "no food", "empty",
  ],
  grade1: [
    "paul", "grandma", "grandmother", "granny", "car", "arrive", "came",
    "tennis", "racket", "ball", "walk", "walking", "park", "beach", "sea", "sand", "horse",
    "riding", "video game", "game", "games", "playing", "play", "tv", "happy", "fun",
  ],
  grade2: [
    "class", "classroom", "teacher", "children", "students", "pupils",
    "talking", "discussion", "discussing", "girl", "board", "chalkboard", "writing",
    "presenting", "reading", "book", "books", "circle", "carpet", "sitting", "listening",
    "school", "learning",
  ],
  grade3: [
    "talking", "speaking", "conversation", "discussing", "listening", "sharing",
    "sitting", "table", "friends", "people", "explaining", "asking", "answering", "headphones",
    "watching", "reading", "learning", "studying", "tablet", "screen", "child", "technology",
    "audio", "rocket", "space", "launch", "flying", "blasting off", "sky", "adventure",
    "astronaut", "fire", "smoke", "countdown", "mission",
  ],
  grade4: [
    "ocean", "sea", "underwater", "water", "coral", "reef", "fish", "colourful",
    "colorful", "shark", "swimming", "swim", "deep", "kelp", "seaweed", "diving", "diver",
    "dangerous", "scary", "teeth", "plants",
  ],
  grade5: [
    "mountain", "walking", "climbing", "grass", "rocks", "journey", "exploring",
    "cliff", "clouds", "mountains", "sitting", "thinking", "view", "landscape", "parachute",
    "flying", "forest", "houses", "sky", "gliding", "paragliding", "canopy", "adventure",
    "hiking", "path", "valley",
  ],
};

// ==========================================
// 4 QUESTIONS FROM GRADE 1 / YEAR 2 SPEAKING ASSESSMENT
// Exact from uploaded sheet
// ==========================================
const GRADE1_SPEAKING_QUESTIONS = [
  { id: 1, text: "What is happening in picture 1?" },
  { id: 2, text: "Can you explain what happens next?" },
  { id: 3, text: "Can you tell the story in order?" },
  { id: 4, text: "Can you tell me what you like about this story?" },
];

// ==========================================
// 4 QUESTIONS FROM GRADE 2 / YEAR 3 SPEAKING ASSESSMENT
// Exact from uploaded sheet
// ==========================================
const GRADE2_SPEAKING_QUESTIONS = [
  { id: 1, text: "What is happening in picture 1?" },
  { id: 2, text: "Can you explain what happens next?" },
  { id: 3, text: "Can you tell the story in order?" },
  { id: 4, text: "Can you tell me what you like about this story?" },
];

// ==========================================
// 4 QUESTIONS FROM GRADE 3 / YEAR 4 SPEAKING ASSESSMENT
// Exact from uploaded sheet
// ==========================================
const GRADE3_SPEAKING_QUESTIONS = [
  { id: 1, text: "What is happening in picture 1?" },
  { id: 2, text: "Can you explain what happens next?" },
  { id: 3, text: "Can you tell the story in order?" },
  { id: 4, text: "Can you tell me what you like about this story?" },
];

// ==========================================
// CEFR RUBRIC TABLE FOR GRADE 3 / YEAR 4 SPEAKING
// Exact from uploaded Grade 3 / Year 4 sheet
// ==========================================
const GRADE3_SPEAKING_RUBRIC = [
  {
    level: "A1.0–A1.2",
    description:
      "Uses 1–3 words or none; cannot explain the picture. Very limited output.",
    badgeBg: "bg-orange-100 text-orange-800 border-orange-200",
    activeBg: "bg-orange-50 border-orange-400 text-orange-900",
    indicator: "bg-orange-500",
  },
  {
    level: "A2.0–A2.2",
    description:
      "Uses 2–5 words; confused explanation; short, simple sentences.",
    badgeBg: "bg-amber-100 text-amber-800 border-amber-200",
    activeBg: "bg-amber-50 border-amber-400 text-amber-900",
    indicator: "bg-amber-500",
  },
  {
    level: "A2.3–B1.1",
    description:
      "Uses 5–10 words; includes conjunctions; mixes short and longer sentences; relevant vocabulary.",
    badgeBg: "bg-blue-100 text-blue-800 border-blue-200",
    activeBg: "bg-blue-50 border-blue-400 text-blue-900",
    indicator: "bg-blue-600",
  },
  {
    level: "B1.2–B1.3",
    description:
      "Speaks more fluently in short and long sentences; explains the gist confidently; adds details.",
    badgeBg: "bg-indigo-100 text-indigo-800 border-indigo-200",
    activeBg: "bg-indigo-50 border-indigo-400 text-indigo-900",
    indicator: "bg-indigo-600",
  },
  {
    level: "B2–C1",
    description:
      "Fluent, confident, detailed explanation; strong vocabulary and sentence structure; adds supporting information.",
    badgeBg: "bg-emerald-100 text-emerald-800 border-emerald-200",
    activeBg: "bg-emerald-50 border-emerald-400 text-emerald-900",
    indicator: "bg-emerald-600",
  },
];

// ==========================================
// 4 PROMPTS FROM GRADE 4 / YEAR 5 SPEAKING ASSESSMENT
// Exact from uploaded Grade 4 / Year 5 sheet
// ==========================================
const GRADE4_SPEAKING_QUESTIONS = [
  { id: 1, text: "What is happening in picture 1?" },
  { id: 2, text: "Can you explain what happens next?" },
  { id: 3, text: "Can you tell the story in order?" },
  { id: 4, text: "Can you tell me what you like about this story?" },
];

// ==========================================
// GRADE 5 / YEAR 6 SPEAKING — exact from the 2026 Primary pack sheet
// ==========================================
const GRADE5_SPEAKING_QUESTIONS = [
  { id: 1, text: "What is happening in picture 1?" },
  { id: 2, text: "Can you explain what happens next?" },
  { id: 3, text: "Can you tell the story in order?" },
  { id: 4, text: "Can you tell me what you like about this story?" },
];

const GRADE5_SPEAKING_PICTURES = [
  { src: grade5SpeakingWalk, alt: "Two people walking up a mountain path", label: "1. Walking to the Mountain" },
  { src: grade5SpeakingCliff, alt: "Person sitting on a cliff edge above the valley", label: "2. On the Cliff" },
  { src: grade5SpeakingGlide, alt: "Two people paragliding over a forest", label: "3. Paragliding" },
];

const GRADE5_SPEAKING_RUBRIC = [
  {
    level: "A1.0–A1.2",
    description:
      "Uses 1–3 word answers or none; cannot explain the picture; extremely limited spoken output.",
    badgeBg: "bg-orange-100 text-orange-800 border-orange-200",
    activeBg: "bg-orange-50 border-orange-400 text-orange-900",
    indicator: "bg-orange-500",
  },
  {
    level: "A2.0–A2.2",
    description:
      "Uses 2–5 word answers; confused explanation; short, simple sentences with limited clarity.",
    badgeBg: "bg-amber-100 text-amber-800 border-amber-200",
    activeBg: "bg-amber-50 border-amber-400 text-amber-900",
    indicator: "bg-amber-500",
  },
  {
    level: "A2.3–B1.1",
    description:
      "Uses 5–10 words in a sentence; includes conjunctions; mixes short and longer sentences with relevant vocabulary.",
    badgeBg: "bg-blue-100 text-blue-800 border-blue-200",
    activeBg: "bg-blue-50 border-blue-400 text-blue-900",
    indicator: "bg-blue-600",
  },
  {
    level: "B1.2–B1.3",
    description:
      "Speaks more fluently; explains the gist without hesitation; uses conjunctions and adds extra details confidently.",
    badgeBg: "bg-indigo-100 text-indigo-800 border-indigo-200",
    activeBg: "bg-indigo-50 border-indigo-400 text-indigo-900",
    indicator: "bg-indigo-600",
  },
  {
    level: "B2–C1",
    description:
      "Fluent, confident explanation; adds supporting details; uses strong vocabulary and clear sentence structures; fully coherent storytelling.",
    badgeBg: "bg-emerald-100 text-emerald-800 border-emerald-200",
    activeBg: "bg-emerald-50 border-emerald-400 text-emerald-900",
    indicator: "bg-emerald-600",
  },
];

// ==========================================
// EXACT RUBRIC FROM GRADE 4 / YEAR 5 SPEAKING ASSESSMENT
// Exact from uploaded Grade 4 / Year 5 sheet
// ==========================================
const GRADE4_SPEAKING_RUBRIC = [
  {
    level: "A1.0–A1.2",
    description:
      "Uses 1–3 word answers or none; cannot explain the picture; very limited output.",
    badgeBg: "bg-orange-100 text-orange-800 border-orange-200",
    activeBg: "bg-orange-50 border-orange-400 text-orange-900",
    indicator: "bg-orange-500",
  },
  {
    level: "A2.0–A2.2",
    description:
      "Uses 2–5 word answers; confused explanation; short, simple sentences.",
    badgeBg: "bg-amber-100 text-amber-800 border-amber-200",
    activeBg: "bg-amber-50 border-amber-400 text-amber-900",
    indicator: "bg-amber-500",
  },
  {
    level: "A2.3–B1.1",
    description:
      "Uses 5–10 words; includes conjunctions; mixes short and longer sentences with relevant vocabulary.",
    badgeBg: "bg-blue-100 text-blue-800 border-blue-200",
    activeBg: "bg-blue-50 border-blue-400 text-blue-900",
    indicator: "bg-blue-600",
  },
  {
    level: "B1.2–B1.3",
    description:
      "Speaks more fluently; explains the gist without hesitation; adds details; uses conjunctions confidently.",
    badgeBg: "bg-indigo-100 text-indigo-800 border-indigo-200",
    activeBg: "bg-indigo-50 border-indigo-400 text-indigo-900",
    indicator: "bg-indigo-600",
  },
  {
    level: "B2–C1",
    description:
      "Fluent, confident explanation; adds supporting details; uses strong vocabulary and clear sentence structures.",
    badgeBg: "bg-emerald-100 text-emerald-800 border-emerald-200",
    activeBg: "bg-emerald-50 border-emerald-400 text-emerald-900",
    indicator: "bg-emerald-600",
  },
];

// AI Keywords for Conductor comprehension (internal evaluation)
// ==========================================
// CEFR RUBRIC TABLE FOR GRADE 2 / YEAR 3 SPEAKING
// Exact from uploaded Grade 2 / Year 3 sheet
// ==========================================
const GRADE2_SPEAKING_RUBRIC = [
  {
    level: "A1.0–A1.2",
    description: "Uses 1–3 word answers or none because they cannot explain.",
    badgeBg: "bg-orange-100 text-orange-800 border-orange-200",
    activeBg: "bg-orange-50 border-orange-400 text-orange-900",
    indicator: "bg-orange-500",
  },
  {
    level: "A2.0–A2.2",
    description:
      "Uses 2–5 word answers; explains in a confused way. Short sentences.",
    badgeBg: "bg-amber-100 text-amber-800 border-amber-200",
    activeBg: "bg-amber-50 border-amber-400 text-amber-900",
    indicator: "bg-amber-500",
  },
  {
    level: "A2.3–B1.1",
    description:
      "Uses 5–10 words in a sentence and includes conjunctions. Mix of short and longer sentences with relevant vocabulary.",
    badgeBg: "bg-blue-100 text-blue-800 border-blue-200",
    activeBg: "bg-blue-50 border-blue-400 text-blue-900",
    indicator: "bg-blue-600",
  },
  {
    level: "B1.2–B1.3",
    description:
      "Speaks more fluently in short and long sentences; explains the gist of the picture without hesitation. Uses conjunctions and adds details.",
    badgeBg: "bg-indigo-100 text-indigo-800 border-indigo-200",
    activeBg: "bg-indigo-50 border-indigo-400 text-indigo-900",
    indicator: "bg-indigo-600",
  },
  {
    level: "B2–C1",
    description:
      "Fluently and confidently explains the picture; adds additional information that supports the picture and story. Uses strong vocabulary and sentence structures.",
    badgeBg: "bg-emerald-100 text-emerald-800 border-emerald-200",
    activeBg: "bg-emerald-50 border-emerald-400 text-emerald-900",
    indicator: "bg-emerald-600",
  },
];

// ==========================================
// CEFR RUBRIC TABLE FOR GRADE 1 / YEAR 2 SPEAKING
// Exact from uploaded Grade 1 / Year 2 sheet
// ==========================================
const GRADE1_SPEAKING_RUBRIC = [
  {
    level: "A1.0–A1.2",
    description: "Gives no response or only 1 word.",
    badgeBg: "bg-orange-100 text-orange-800 border-orange-200",
    activeBg: "bg-orange-50 border-orange-400 text-orange-900",
    indicator: "bg-orange-500",
  },
  {
    level: "A2.0–A2.2",
    description:
      "Gives a very short response (2–3 words), explains simple order (first, then).",
    badgeBg: "bg-amber-100 text-amber-800 border-amber-200",
    activeBg: "bg-amber-50 border-amber-400 text-amber-900",
    indicator: "bg-amber-500",
  },
  {
    level: "A2.3–B1.1",
    description:
      "Uses 3–6 words to explain. Gives a basic description with some detail.",
    badgeBg: "bg-blue-100 text-blue-800 border-blue-200",
    activeBg: "bg-blue-50 border-blue-400 text-blue-900",
    indicator: "bg-blue-600",
  },
  {
    level: "B1.2–B1.3",
    description:
      "Explains the story more confidently in sentences, with some fluency.",
    badgeBg: "bg-indigo-100 text-indigo-800 border-indigo-200",
    activeBg: "bg-indigo-50 border-indigo-400 text-indigo-900",
    indicator: "bg-indigo-600",
  },
  {
    level: "B2–C1",
    description:
      "Gives a full explanation with extra details, clear vocabulary, and confidence.",
    badgeBg: "bg-emerald-100 text-emerald-800 border-emerald-200",
    activeBg: "bg-emerald-50 border-emerald-400 text-emerald-900",
    indicator: "bg-emerald-600",
  },
];

// ==========================================
// CEFR RUBRIC TABLE FOR FS1 & FS2 - KG1
// ==========================================
const CEFR_RUBRIC_LEVELS = [
  {
    level: "Pre-A1",
    description:
      "Points, gestures, single sounds; no meaningful verbal response.",
    badgeBg: "bg-rose-100 text-rose-800 border-rose-200",
    activeBg: "bg-rose-50 border-rose-400 text-rose-900",
    indicator: "bg-rose-500",
  },
  {
    level: "A1.0–A1.2",
    description: "1–3 word answers; names objects; cannot explain clearly.",
    badgeBg: "bg-orange-100 text-orange-800 border-orange-200",
    activeBg: "bg-orange-50 border-orange-400 text-orange-900",
    indicator: "bg-orange-500",
  },
  {
    level: "A2.0–A2.2",
    description:
      "2–5 word answers; simple sentences; attempts basic explanation.",
    badgeBg: "bg-amber-100 text-amber-800 border-amber-200",
    activeBg: "bg-amber-50 border-amber-400 text-amber-900",
    indicator: "bg-amber-500",
  },
  {
    level: "A2.3–B1.1",
    description: "5–10 word sentences; uses conjunctions; relevant vocabulary.",
    badgeBg: "bg-blue-100 text-blue-800 border-blue-200",
    activeBg: "bg-blue-50 border-blue-400 text-blue-900",
    indicator: "bg-blue-600",
  },
  {
    level: "B1.2–B1.3",
    description: "Fluent short/long sentences; explains gist; adds details.",
    badgeBg: "bg-indigo-100 text-indigo-800 border-indigo-200",
    activeBg: "bg-indigo-50 border-indigo-400 text-indigo-900",
    indicator: "bg-indigo-600",
  },
  {
    level: "B2–C1",
    description:
      "Confident, extended explanation; strong vocabulary; justifies ideas.",
    badgeBg: "bg-emerald-100 text-emerald-800 border-emerald-200",
    activeBg: "bg-emerald-50 border-emerald-400 text-emerald-900",
    indicator: "bg-emerald-600",
  },
];

// ==========================================
// CEFR RUBRIC TABLE FOR KG2 / YEAR 1 SPEAKING
// ==========================================
const KG2_SPEAKING_RUBRIC = [
  {
    level: "A1.0–A1.2",
    description:
      "Uses 1–3 word answers or none because they cannot explain.",
    badgeBg: "bg-orange-100 text-orange-800 border-orange-200",
    activeBg: "bg-orange-50 border-orange-400 text-orange-900",
    indicator: "bg-orange-500",
  },
  {
    level: "A2.0–A2.2",
    description:
      "Uses 2–5 word answers; explains in a confused way. Short sentences.",
    badgeBg: "bg-amber-100 text-amber-800 border-amber-200",
    activeBg: "bg-amber-50 border-amber-400 text-amber-900",
    indicator: "bg-amber-500",
  },
  {
    level: "A2.3–B1.1",
    description:
      "Uses 5–10 words in a sentence and includes conjunctions. Mix of short and longer sentences with relevant vocabulary.",
    badgeBg: "bg-blue-100 text-blue-800 border-blue-200",
    activeBg: "bg-blue-50 border-blue-400 text-blue-900",
    indicator: "bg-blue-600",
  },
  {
    level: "B1.2–B1.3",
    description:
      "Speaks more fluently in short and long sentences; explains the gist of the picture without hesitation. Uses conjunctions and adds details.",
    badgeBg: "bg-indigo-100 text-indigo-800 border-indigo-200",
    activeBg: "bg-indigo-50 border-indigo-400 text-indigo-900",
    indicator: "bg-indigo-600",
  },
  {
    level: "B2–C1",
    description:
      "Fluently and confidently explains the picture; adds additional information that supports the picture and story. Uses strong vocabulary and sentence structures.",
    badgeBg: "bg-emerald-100 text-emerald-800 border-emerald-200",
    activeBg: "bg-emerald-50 border-emerald-400 text-emerald-900",
    indicator: "bg-emerald-600",
  },
];

export default function PrimarySpeakingAssessmentForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const preSelectedTerm = searchParams.get("term") || "T1";

  const isGrade5Initial =
    location.pathname.includes("grade5") ||
    location.pathname.includes("year6") ||
    ["grade5", "year6"].includes(searchParams.get("grade")) ||
    ["grade5", "year6"].includes(searchParams.get("stage"));

  const isGrade4Initial =
    !isGrade5Initial &&
    (location.pathname.includes("grade4") ||
    location.pathname.includes("year5") ||
    searchParams.get("grade") === "grade4" ||
    searchParams.get("grade") === "year5" ||
    searchParams.get("stage") === "grade4" ||
    searchParams.get("stage") === "year5");

  const isGrade3Initial =
    !isGrade5Initial &&
    !isGrade4Initial &&
    (location.pathname.includes("grade3") ||
      location.pathname.includes("year4") ||
      searchParams.get("grade") === "grade3" ||
      searchParams.get("grade") === "year4" ||
      searchParams.get("stage") === "grade3" ||
      searchParams.get("stage") === "year4");

  const isGrade2Initial =
    !isGrade4Initial &&
    !isGrade3Initial &&
    (location.pathname.includes("grade2") ||
      location.pathname.includes("year3") ||
      searchParams.get("grade") === "grade2" ||
      searchParams.get("grade") === "year3" ||
      searchParams.get("stage") === "grade2" ||
      searchParams.get("stage") === "year3");

  const isGrade1Initial =
    !isGrade4Initial &&
    !isGrade3Initial &&
    !isGrade2Initial &&
    (location.pathname.includes("grade1") ||
      location.pathname.includes("year2") ||
      searchParams.get("grade") === "grade1" ||
      searchParams.get("grade") === "year2" ||
      searchParams.get("stage") === "grade1" ||
      searchParams.get("stage") === "year2");

  const isKG2Initial =
    !isGrade4Initial &&
    !isGrade3Initial &&
    !isGrade2Initial &&
    !isGrade1Initial &&
    (location.pathname.includes("kg2") ||
      location.pathname.includes("year1") ||
      searchParams.get("grade") === "kg2" ||
      searchParams.get("grade") === "year1" ||
      searchParams.get("stage") === "kg2" ||
      searchParams.get("stage") === "year1");

  const isFS2Initial =
    !isGrade4Initial &&
    !isGrade3Initial &&
    !isGrade2Initial &&
    !isGrade1Initial &&
    !isKG2Initial &&
    (location.pathname.includes("fs2") ||
      searchParams.get("grade") === "fs2" ||
      searchParams.get("stage") === "fs2");

  const initialStage = isGrade5Initial
    ? "Grade 5 / Year 6"
    : isGrade4Initial
    ? "Grade 4 / Year 5"
    : isGrade3Initial
    ? "Grade 3 / Year 4"
    : isGrade2Initial
    ? "Grade 2 / Year 3"
    : isGrade1Initial
    ? "Grade 1 / Year 2"
    : isKG2Initial
    ? "KG2 / Year 1"
    : isFS2Initial
    ? "FS2 - KG1"
    : "FS1";

  const [selectedStage, setSelectedStage] = useState(initialStage);
  const [showSheetModal, setShowSheetModal] = useState(false);

  const isGrade5Stage = selectedStage === "Grade 5 / Year 6";

  const isGrade4Stage =
    selectedStage === "Grade 4 / Year 5" ||
    selectedStage.includes("Grade 4") ||
    selectedStage.includes("Year 5");

  const isGrade3Stage =
    !isGrade4Stage &&
    (selectedStage === "Grade 3 / Year 4" ||
      selectedStage.includes("Grade 3") ||
      selectedStage.includes("Year 4"));

  const isGrade2Stage =
    !isGrade4Stage &&
    !isGrade3Stage &&
    (selectedStage === "Grade 2 / Year 3" ||
      selectedStage.includes("Grade 2") ||
      selectedStage.includes("Year 3"));

  const isGrade1Stage =
    !isGrade4Stage &&
    !isGrade3Stage &&
    (selectedStage === "Grade 1 / Year 2" ||
      selectedStage.includes("Grade 1") ||
      selectedStage.includes("Year 2"));

  const activeQuestions = isGrade5Stage
    ? GRADE5_SPEAKING_QUESTIONS
    : isGrade4Stage
    ? GRADE4_SPEAKING_QUESTIONS
    : isGrade3Stage
    ? GRADE3_SPEAKING_QUESTIONS
    : isGrade2Stage
    ? GRADE2_SPEAKING_QUESTIONS
    : isGrade1Stage
    ? GRADE1_SPEAKING_QUESTIONS
    : FS1_SPEAKING_QUESTIONS;

  useEffect(() => {
    localStorage.setItem("assessmentSchoolTier", "primary");
  }, []);

  // Form Details
  const [formData, setFormData] = useState({
    email: "",
    studentName: "",
    yearGroupAndClass: initialStage,
    teacherName: "",
    term: preSelectedTerm,
  });

  const handleStageSwitch = (newStage) => {
    setSelectedStage(newStage);
    setActiveStoryPicIndex(0);
    setFormData((prev) => ({
      ...prev,
      yearGroupAndClass:
        prev.yearGroupAndClass === "FS1" ||
        prev.yearGroupAndClass === "FS2 - KG1" ||
        prev.yearGroupAndClass === "KG2 / Year 1" ||
        prev.yearGroupAndClass === "Grade 1 / Year 2" ||
        prev.yearGroupAndClass === "Grade 2 / Year 3" ||
        prev.yearGroupAndClass === "Grade 3 / Year 4" ||
        prev.yearGroupAndClass === "Grade 4 / Year 5" ||
        prev.yearGroupAndClass === "Grade 5 / Year 6"
          ? newStage
          : prev.yearGroupAndClass,
    }));
  };

  const activeRubric = isGrade5Stage
    ? GRADE5_SPEAKING_RUBRIC
    : isGrade4Stage
    ? GRADE4_SPEAKING_RUBRIC
    : isGrade3Stage
    ? GRADE3_SPEAKING_RUBRIC
    : isGrade2Stage
    ? GRADE2_SPEAKING_RUBRIC
    : isGrade1Stage
    ? GRADE1_SPEAKING_RUBRIC
    : selectedStage === "KG2 / Year 1"
    ? KG2_SPEAKING_RUBRIC
    : CEFR_RUBRIC_LEVELS;

  const activeSheet = isGrade5Stage
    ? grade5SpeakingSheet
    : isGrade4Stage
    ? grade4SpeakingSheet
    : isGrade3Stage
    ? grade3SpeakingSheet
    : isGrade2Stage
    ? grade2SpeakingSheet
    : isGrade1Stage
    ? grade1SpeakingSheet
    : selectedStage === "KG2 / Year 1"
    ? kg2SpeakingSheet
    : selectedStage === "FS2 - KG1"
    ? fs2SpeakingSheet
    : fs1SpeakingSheet;

  const activePromptImage = isGrade5Stage
    ? grade5SpeakingWalk
    : isGrade2Stage
    ? grade2ClassroomStoryImg
    : isGrade1Stage
    ? grade1StoryImg
    : familyPhoto;

  // Observations and per-question notes
  const [questionNotes, setQuestionNotes] = useState(
    Array(8).fill(""),
  );
  // Teacher override — null means "use the AI-selected level"
  const [manualLevel, setSelectedLevel] = useState(null); // 'Pre-A1' | 'A1.0–A1.2' etc.
  const stageKeywords = isGrade5Stage
    ? SPEAKING_KEYWORDS.grade5
    : isGrade4Stage
    ? SPEAKING_KEYWORDS.grade4
    : isGrade3Stage
    ? SPEAKING_KEYWORDS.grade3
    : isGrade2Stage
    ? SPEAKING_KEYWORDS.grade2
    : isGrade1Stage
    ? SPEAKING_KEYWORDS.grade1
    : SPEAKING_KEYWORDS.family;
  const aiLevel = speakingAutoLevel(
    questionNotes,
    activeQuestions.length,
    activeRubric,
    stageKeywords,
  );
  const selectedLevel =
    manualLevel && activeRubric.some((r) => r.level === manualLevel)
      ? manualLevel
      : aiLevel.level;
  const isAiLevel = selectedLevel && selectedLevel !== manualLevel;
  const [usedKeywords] = useState([]);
  const [teacherGeneralComments, setTeacherGeneralComments] = useState("");
  const [showFullPicture, setShowFullPicture] = useState(false);
  const [activeStoryPicIndex, setActiveStoryPicIndex] = useState(0);
  const [loading, setLoading] = useState(false);

  const activeStoryPictures = isGrade3Stage
    ? [
        { src: grade3SpeakingTable, label: "Picture 1", alt: "Two people talking at a table" },
        { src: grade3SpeakingTablet, label: "Picture 2", alt: "Child with headphones holding a tablet" },
        { src: grade3SpeakingRocket, label: "Picture 3", alt: "Rocket launching into space" },
      ]
    : isGrade2Stage
    ? [
        { src: grade2Pic1, label: "Picture 1", alt: "Classroom Discussion" },
        { src: grade2Pic2, label: "Picture 2", alt: "Girl at Board" },
        { src: grade2Pic3, label: "Picture 3", alt: "Reading Circle" },
      ]
    : null;

  // Stages whose prompt pictures print full width under the prompts, with section 2 on page 2
  const printStacked = isGrade1Stage || isGrade4Stage || isGrade5Stage || !!activeStoryPictures;

  useEffect(() => {
    if (preSelectedTerm) {
      setFormData((prev) => ({ ...prev, term: preSelectedTerm }));
    }
    const savedTeacher =
      localStorage.getItem("teacherName") ||
      localStorage.getItem("userName") ||
      "";
    const savedEmail =
      localStorage.getItem("userEmail") ||
      localStorage.getItem("teacherEmail") ||
      "";
    if (savedTeacher || savedEmail) {
      setFormData((prev) => ({
        ...prev,
        teacherName: prev.teacherName || savedTeacher,
        email: prev.email || savedEmail,
      }));
    }
  }, [preSelectedTerm]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNoteChange = (index, value) => {
    setQuestionNotes((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.studentName.trim()) {
      toast.error("Please enter the student name.");
      return;
    }
    if (!formData.email.trim()) {
      toast.error("Please enter the assessor/student email.");
      return;
    }
    if (!selectedLevel) {
      toast.error(
        "No level yet. Let the pupil answer first, or select a CEFR level from the rubric table.",
      );
      return;
    }

    setLoading(true);
    const assessmentType =
      selectedStage === "Grade 5 / Year 6"
        ? "Grade 5 / Year 6 Speaking Assessment"
        : selectedStage === "Grade 4 / Year 5"
        ? "Grade 4 / Year 5 Speaking Assessment"
        : selectedStage === "Grade 3 / Year 4"
        ? "Grade 3 / Year 4 Speaking Assessment"
        : selectedStage === "Grade 2 / Year 3"
        ? "Grade 2 / Year 3 Speaking Assessment"
        : selectedStage === "Grade 1 / Year 2"
        ? "Grade 1 / Year 2 Speaking Assessment"
        : selectedStage === "KG2 / Year 1"
        ? "KG2 / Year 1 Speaking Assessment"
        : selectedStage === "FS2 - KG1"
        ? "FS2 - KG1 Speaking Assessment"
        : "FS1 Speaking Assessment";

    try {
      const selectedRubricObj = activeRubric.find(
        (r) => r.level === selectedLevel,
      );

      const payload = {
        assessmentType,
        schoolTier: "primary",
        skillType: "speaking",
        yearGroupType: "junior",
        email: formData.email,
        studentName: formData.studentName,
        yearGroupAndClass: formData.yearGroupAndClass,
        teacherName: formData.teacherName,
        term: formData.term,
        cefrLevel: selectedLevel,
        level: selectedLevel,
        totalScore:
          activeRubric.findIndex((r) => r.level === selectedLevel) + 1,
        speakingAssessmentAnswers: activeQuestions.map((q, idx) => ({
          questionId: q.id,
          question: q.text,
          studentResponse: questionNotes[idx] || "",
          score: selectedLevel,
        })),
        keywordsUsed: usedKeywords,
        comments: teacherGeneralComments,
        notes: selectedRubricObj?.description || "",
      };

      await assessmentAPI.createAssessment(payload);
      toast.success(`${assessmentType} saved successfully! (${selectedLevel})`);

      setTimeout(() => {
        navigate("/assessments?tier=primary");
      }, 1500);
    } catch (err) {
      console.error("Submission error:", err);
      toast.error(`Failed to save: ${err.message || "Error occurred"}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8 print:min-h-0 print:bg-white print:py-0 print:px-0">
      <div className="max-w-5xl mx-auto space-y-8 print:max-w-none print:space-y-4">
        {/* Navigation Breadcrumb & Stage Switcher */}
        <div className="space-y-4 print:hidden">
          <Link
            to="/assessments?tier=primary"
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-800 transition-colors"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
              />
            </svg>
            Back to Assessments
          </Link>

          <StageSelector
            stages={[...PRIMARY_STAGES, "Grade 5 / Year 6"]}
            value={selectedStage}
            onChange={handleStageSwitch}
            theme="violet"
          />
        </div>

        {/* Title Header Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 print:p-5 border border-slate-200 shadow-xs print:shadow-none print:break-inside-avoid relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-violet-500 via-purple-500 to-indigo-600" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 print:flex-row print:items-start print:gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[11px] font-black uppercase tracking-widest text-violet-600">
                  Primary Assessment · Speaking
                </span>
                <span className="text-slate-300 font-bold">•</span>
                <span className="text-xs font-extrabold text-slate-500">
                  {selectedStage}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-slate-900 mt-1">
                {formatYearFirstStage(selectedStage)} Speaking Assessment
              </h1>
              <p className="text-slate-500 text-sm mt-2 max-w-2xl">
                {isGrade5Stage
                  ? "3-picture mountain adventure story prompts (Mountain Walk, Cliff, Paragliding), sequential storytelling, and CEFR level evaluation for Grade 5 / Year 6 pupils."
                  : selectedStage === "Grade 3 / Year 4"
                  ? "3-picture story prompts (Conversation, Tablet, Space Launch), sequential storytelling, and CEFR level evaluation for Grade 3 / Year 4 pupils."
                  : selectedStage === "Grade 2 / Year 3"
                  ? "Classroom 3-picture story prompts, sequential storytelling, fluency, and CEFR level evaluation for Grade 2 / Year 3 pupils."
                  : selectedStage === "Grade 1 / Year 2"
                  ? "Paul & Grandma 5-picture story prompts, sequential storytelling, fluency, and CEFR level evaluation for Year 2 pupils."
                  : selectedStage === "KG2 / Year 1"
                  ? "Picture-based oral response evaluation with sentence structures and conjunctions for Year 1 pupils."
                  : selectedStage === "FS2 - KG1"
                  ? "Picture-based oral response evaluation for FS2 - KG1 students."
                  : "Picture-based oral response evaluation for Foundation Stage 1 students."}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 self-start md:self-auto">
              <PrintAssessmentButton iconClassName="text-violet-600" />

              {/* Selected Level Badge */}
              <div className="bg-violet-50 border-2 border-violet-200 rounded-2xl p-4 flex items-center gap-4 shadow-xs print:p-2 print:px-3 print:border print:rounded-lg">
                <div>
                  <span className="text-[10px] font-black text-violet-700 uppercase tracking-wider block">
                    Evaluated Level
                  </span>
                  <span
                    className={`inline-block px-3 py-1 mt-1 rounded-xl text-sm font-black ${
                      selectedLevel
                        ? "bg-violet-600 text-white shadow-xs"
                        : "bg-slate-200 text-slate-600 print:hidden"
                    }`}
                  >
                    {selectedLevel || "Not Selected"}
                  </span>
                  {!selectedLevel && (
                    <span className="hidden print:block mt-2 w-24 border-b border-slate-500">&nbsp;</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal for Full Picture Zoom */}
        {showFullPicture && (
          <div
            onClick={() => setShowFullPicture(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xs cursor-pointer"
          >
            <div
              className="bg-white rounded-3xl p-4 max-w-3xl w-full shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-sm font-black text-slate-800">
                  {selectedStage} Speaking Prompt Image
                </h3>
                <button
                  onClick={() => setShowFullPicture(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold flex items-center justify-center"
                >
                  ✕
                </button>
              </div>
              {isGrade5Stage ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {GRADE5_SPEAKING_PICTURES.map((pic) => (
                    <figure key={pic.label} className="flex flex-col items-center">
                      <img
                        src={pic.src}
                        alt={pic.alt}
                        className="w-full max-h-[60vh] object-contain rounded-2xl border"
                      />
                    </figure>
                  ))}
                </div>
              ) : isGrade4Stage ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { src: grade4SpeakingReef, alt: "Coral reef with colourful fish" },
                    { src: grade4SpeakingShark, alt: "Shark swimming through kelp" },
                  ].map((pic) => (
                    <img
                      key={pic.alt}
                      src={pic.src}
                      alt={pic.alt}
                      className="w-full max-h-[70vh] object-cover rounded-2xl border"
                    />
                  ))}
                </div>
              ) : activeStoryPictures ? (
                <div className="flex flex-col items-center gap-3">
                  <div className="flex items-center justify-center gap-2">
                    {activeStoryPictures.map((pic, idx) => (
                      <button
                        key={pic.label}
                        type="button"
                        onClick={() => setActiveStoryPicIndex(idx)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                          activeStoryPicIndex === idx
                            ? "bg-violet-600 text-white shadow-sm"
                            : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                        }`}
                      >
                        {pic.label}
                      </button>
                    ))}
                  </div>
                  <img
                    src={activeStoryPictures[activeStoryPicIndex].src}
                    alt={activeStoryPictures[activeStoryPicIndex].alt}
                    className="w-full max-h-[70vh] object-contain rounded-2xl border bg-slate-50"
                  />
                </div>
              ) : (
                <img
                  src={activePromptImage}
                  alt={`${selectedStage} speaking prompt large`}
                  className="w-full max-h-[75vh] object-contain rounded-2xl border"
                />
              )}
            </div>
          </div>
        )}

        {/* Assessment Form */}
        <form onSubmit={handleSubmit} className="space-y-8 print:space-y-3">
          {/* Student & Assessment Details */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 print:p-4 border border-slate-200 shadow-xs print:shadow-none">
            <h2 className="text-base font-black text-slate-900 mb-6 flex items-center gap-2">
              <span className="w-7 h-7 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center text-xs font-extrabold">
                1
              </span>
              Student & Assessment Details
            </h2>

            <div className="print:hidden">
              <StudentPicker
                tier="primary"
                value={formData.studentName}
                onSelect={(s) => {
                  if (['FS1', 'FS2 - KG1', 'KG2 / Year 1', 'Grade 1 / Year 2', 'Grade 2 / Year 3', 'Grade 3 / Year 4', 'Grade 4 / Year 5', 'Grade 5 / Year 6'].includes(s.yearGroup)) handleStageSwitch(s.yearGroup);
                  setFormData((p) => ({
                    ...p,
                    studentName: studentLabel(s),
                    yearGroupAndClass: studentYearClass(s),
                  }));
                }}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 print:grid-cols-4 gap-4 print:gap-2">
              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                  Student Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  name="studentName"
                  value={formData.studentName}
                  onChange={handleInputChange}
                  placeholder="e.g. Liam Smith"
                  className="w-full bg-slate-50 border border-slate-200 focus:border-violet-500 focus:bg-white rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-800 transition-all focus:outline-none focus:ring-4 focus:ring-violet-100"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                  Assessor Email <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="assessor@school.edu"
                  className="w-full bg-slate-50 border border-slate-200 focus:border-violet-500 focus:bg-white rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-800 transition-all focus:outline-none focus:ring-4 focus:ring-violet-100"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                  Year Group / Class
                </label>
                <input
                  type="text"
                  name="yearGroupAndClass"
                  value={formData.yearGroupAndClass}
                  onChange={handleInputChange}
                  placeholder="e.g. FS1 - Dolphins"
                  className="w-full bg-slate-50 border border-slate-200 focus:border-violet-500 focus:bg-white rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-800 transition-all focus:outline-none focus:ring-4 focus:ring-violet-100"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                  Academic Term
                </label>
                <select
                  name="term"
                  value={formData.term}
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-violet-500 focus:bg-white rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-800 transition-all focus:outline-none focus:ring-4 focus:ring-violet-100"
                >
                  <option value="T1">Term 1 (T1)</option>
                  <option value="T2">Term 2 (T2)</option>
                  <option value="T3">Term 3 (T3)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Picture Prompt & Instructions Box (Exact purple border from source image) */}
          <div className="mt-8 border-3 border-violet-500 rounded-3xl p-5 sm:p-6 bg-slate-50/60 shadow-xs print:break-inside-avoid">
            <div className={`grid grid-cols-1 lg:grid-cols-12 gap-6 items-center ${printStacked ? "print:grid-cols-1 print:gap-4" : "print:grid-cols-12"}`}>
              {/* Left Column: Instructions and Questions */}
              <div className={`lg:col-span-7 space-y-5 print:space-y-3 ${printStacked ? "print:col-span-1 print:order-2" : "print:col-span-7"}`}>
                <div>
                  <h3 className="text-xs font-black uppercase tracking-wider text-violet-900 flex items-center gap-2 mb-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-violet-600"></span>
                    {isGrade5Stage || isGrade4Stage || isGrade3Stage || isGrade2Stage || isGrade1Stage ? "Speaking Prompts" : "Instructions for assessor"}
                  </h3>
                  {isGrade5Stage ? (
                    <p className="text-xs text-slate-700 font-bold print:text-[12px]">
                      Show the student the 3 story pictures <span className="print:hidden">below</span><span className="hidden print:inline">above</span>. Ask each speaking prompt in order to assess story sequencing, description, and fluency.
                    </p>
                  ) : isGrade4Stage ? (
                    <p className="text-xs text-slate-700 font-bold print:text-[12px]">
                      Show the student the 2 ocean story pictures <span className="print:hidden">below</span><span className="hidden print:inline">above</span>. Ask each speaking prompt in order to assess story sequencing, description, and fluency.
                    </p>
                  ) : isGrade3Stage ? (
                    <p className="text-xs text-slate-700 font-bold print:text-[12px]">
                      Show the student the 3 story pictures <span className="print:hidden">below</span><span className="hidden print:inline">above</span>. Ask each speaking prompt in order to assess story sequencing, description, and fluency.
                    </p>
                  ) : isGrade2Stage ? (
                    <p className="text-xs text-slate-700 font-bold print:text-[12px]">
                      Show the student the 3 classroom story pictures <span className="print:hidden">below</span><span className="hidden print:inline">above</span>. Ask each speaking prompt in order to assess story sequencing, description, and fluency.
                    </p>
                  ) : isGrade1Stage ? (
                    <p className="text-xs text-slate-700 font-bold print:text-[12px]">
                      Show the student the 5 story pictures <span className="print:hidden">below</span><span className="hidden print:inline">above</span>. Ask each speaking prompt in order to assess story sequencing, description, and fluency.
                    </p>
                  ) : (
                    <ul className="text-xs text-slate-700 font-bold space-y-1 list-disc list-inside">
                      <li>Show the student the picture.</li>
                      <li>Ask each question once only.</li>
                      <li>Accept the first answer given.</li>
                      <li>Do not probe or repeat.</li>
                    </ul>
                  )}
                </div>

                <div className="border-t border-slate-200/80 pt-4 print:pt-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 mb-2">
                    {isGrade2Stage || isGrade1Stage ? "Speaking Prompts:" : "Questions for the student"}
                  </h4>
                  <ul className="text-xs sm:text-sm text-slate-800 font-semibold space-y-2 print:grid print:grid-cols-2 print:gap-x-6 print:gap-y-2 print:space-y-0 print:text-[13px]">
                    {activeQuestions.map((q) => (
                      <li key={q.id} className="flex items-start gap-2">
                        <span className="text-violet-600 font-extrabold">
                          {q.id}.
                        </span>
                        <span>{q.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column: Photo Prompt */}
              <div className={`lg:col-span-5 flex flex-col items-center ${printStacked ? "print:col-span-1 print:order-1" : "print:col-span-5"}`}>
                <div
                  onClick={() => setShowFullPicture(!showFullPicture)}
                  className="cursor-pointer group relative rounded-2xl overflow-hidden border-2 border-violet-300 shadow-md bg-white transition-all hover:scale-102 hover:shadow-xl w-full"
                  title="Click to view large prompt image"
                >
                  {isGrade5Stage ? (
                    <div className="grid grid-cols-3 gap-1.5 p-2 bg-slate-50">
                      {GRADE5_SPEAKING_PICTURES.map((pic) => (
                        <div key={pic.label} className="flex flex-col items-center print:h-[250px]">
                          <img
                            src={pic.src}
                            alt={pic.alt}
                            className="h-40 sm:h-48 w-full object-cover rounded-xl border border-slate-200 shadow-xs"
                          />
                        </div>
                      ))}
                    </div>
                  ) : isGrade4Stage ? (
                    <div className="grid grid-cols-2 gap-2 p-2 bg-slate-50">
                      <div className="flex flex-col items-center print:h-[280px]">
                        <img
                          src={grade4SpeakingReef}
                          alt="Coral reef with fish"
                          className="h-40 sm:h-48 w-full object-cover bg-white rounded-xl border border-slate-200 shadow-xs"
                        />
                      </div>
                      <div className="flex flex-col items-center print:h-[280px]">
                        <img
                          src={grade4SpeakingShark}
                          alt="Shark swimming in deep water"
                          className="h-40 sm:h-48 w-full object-cover bg-white rounded-xl border border-slate-200 shadow-xs"
                        />
                      </div>
                    </div>
                  ) : activeStoryPictures ? (
                    <>
                      {/* On screen: one picture at a time (carousel) */}
                      <div className="relative bg-slate-50 print:hidden">
                        <img
                          src={activeStoryPictures[activeStoryPicIndex].src}
                          alt={activeStoryPictures[activeStoryPicIndex].alt}
                          className="w-full h-64 sm:h-72 object-cover object-center"
                        />
                        <span className="absolute top-2.5 left-2.5 bg-slate-900/75 text-white text-[11px] font-extrabold px-2.5 py-1 rounded-lg backdrop-blur-xs">
                          {activeStoryPictures[activeStoryPicIndex].label} of {activeStoryPictures.length}
                        </span>
                      </div>
                      {/* In print: every picture, two per row (third centred) so they fill page 1 */}
                      <div className="hidden print:flex flex-wrap justify-center gap-x-[2%] gap-y-2 p-2 bg-white">
                        {activeStoryPictures.map((pic) => (
                          <div key={pic.label} className="w-[48%] flex flex-col items-center gap-1">
                            <div className="w-full h-[230px] rounded-lg overflow-hidden border border-slate-300">
                              <img src={pic.src} alt={pic.alt} className="w-full h-full object-cover object-center" />
                            </div>
                            <span className="text-[11px] font-extrabold text-slate-700">{pic.label}</span>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <img
                      src={activePromptImage}
                      alt={isGrade1Stage ? "Paul and Grandma Story" : "Family dinner prompt"}
                      className={`w-full ${isGrade1Stage ? 'h-64 sm:h-72 object-contain bg-slate-100 p-1 print:!w-full print:!h-[430px] print:!max-h-[430px] print:bg-white' : 'h-56 sm:h-64 object-cover'} object-center`}
                    />
                  )}
                  <div className="absolute inset-0 bg-violet-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center print:hidden">
                    <span className="bg-white/90 text-violet-900 text-xs font-extrabold px-3 py-1.5 rounded-xl shadow-md">
                      🔍 Tap to Zoom Prompt
                    </span>
                  </div>
                </div>

                {activeStoryPictures && (
                  <div className="mt-3 flex items-center justify-center gap-2 w-full print:hidden">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveStoryPicIndex((prev) =>
                          prev === 0 ? activeStoryPictures.length - 1 : prev - 1
                        )
                      }
                      className="px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 text-xs font-extrabold"
                      title="Previous picture"
                    >
                      ←
                    </button>
                    {activeStoryPictures.map((pic, idx) => (
                      <button
                        key={pic.label}
                        type="button"
                        onClick={() => setActiveStoryPicIndex(idx)}
                        className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-extrabold transition-all ${
                          activeStoryPicIndex === idx
                            ? "bg-violet-600 text-white shadow-sm shadow-violet-600/25"
                            : "bg-white border border-slate-200 text-slate-700 hover:bg-violet-50 hover:border-violet-200"
                        }`}
                      >
                        {pic.label}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() =>
                        setActiveStoryPicIndex((prev) =>
                          prev === activeStoryPictures.length - 1 ? 0 : prev + 1
                        )
                      }
                      className="px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 text-xs font-extrabold"
                      title="Next picture"
                    >
                      →
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Student Verbal Responses Logging (Optional notes per question) */}
          <div className={`bg-white rounded-3xl p-6 sm:p-8 print:p-5 border border-slate-200 shadow-xs print:shadow-none ${
            isGrade4Stage || isGrade5Stage
              ? "" /* Flows straight after the pictures to fill page 1; each question card still stays whole */
              : printStacked
              ? "print:break-inside-avoid print:break-before-page"
              : "print:break-inside-avoid"
          }`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
                  <span className="w-7 h-7 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center text-xs font-extrabold">
                    2
                  </span>
                  Question Responses & Observed Speech
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  {isGrade1Stage
                    ? "Record brief notes of the student’s response to each story prompt."
                    : "Record brief notes of the student’s first answer for each question (e.g. single words, phrases, complete sentences)."}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {activeQuestions.map((q, idx) => (
                <div
                  key={q.id}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 transition-all hover:bg-slate-100/50 print:bg-white print:border-slate-300 print:rounded-xl print:break-inside-avoid"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-extrabold text-slate-800 print:text-[13px]">
                      <span className="text-violet-600 mr-2">Q{q.id}.</span>{" "}
                      {q.text}
                    </span>
                  </div>
                  <div className="print:hidden">
                    <QuestionVoiceControls
                      key={`${selectedStage}-${q.id}`}
                      question={q.text}
                      answer={questionNotes[idx] || ""}
                      onAnswerChange={(text) => handleNoteChange(idx, text)}
                      alwaysShowAnswer
                      placeholder={
                        isGrade1Stage
                          ? `Student's response to Prompt ${q.id} appears here — or type a note...`
                          : "Child's answer appears here as they speak — or type a note..."
                      }
                    />
                  </div>
                  {/* Print: the recorded answer, or ruled lines to write it by hand */}
                  <div className="hidden print:block">
                    {questionNotes[idx] && questionNotes[idx].trim() ? (
                      <p className="text-[13px] text-slate-900 leading-relaxed border-b border-slate-400 pb-1">
                        {questionNotes[idx]}
                      </p>
                    ) : (
                      <div className="space-y-6 pt-4 pb-1">
                        <div className="border-b border-dotted border-slate-500" />
                        <div className="border-b border-dotted border-slate-500" />
                        <div className="border-b border-dotted border-slate-500" />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CEFR Level Rubric Selection (100% exact copy of image 1) */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 print:p-5 border border-slate-200 shadow-xs print:shadow-none print:break-inside-avoid space-y-6 print:space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
                  <span className="w-7 h-7 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center text-xs font-extrabold">
                    3
                  </span>
                  CEFR Level Rubric & Evaluation
                </h2>
                <p className="text-xs text-slate-500 mt-1 print:hidden">
                  The AI selects the level from the pupil's answers. Click a
                  different row only if you disagree.
                </p>
                <p className="hidden print:block text-xs text-slate-500 mt-1">
                  Tick the one level that best matches the pupil's answers.
                </p>
              </div>

              {selectedLevel && (
                <div className="bg-violet-50 border border-violet-200 px-4 py-2 rounded-2xl flex flex-wrap items-center gap-2 print:hidden">
                  <span className="text-xs font-bold text-violet-700">
                    {isAiLevel ? "✨ AI selected:" : "Selected Level:"}
                  </span>
                  <span className="text-xs font-black text-violet-900 bg-white px-2 py-0.5 rounded-lg border border-violet-200">
                    {selectedLevel}
                  </span>
                  {isAiLevel && (
                    <span className="text-[11px] font-semibold text-violet-600">
                      {aiLevel.reason}
                    </span>
                  )}
                  {!isAiLevel && aiLevel.level && aiLevel.level !== selectedLevel && (
                    <button
                      type="button"
                      onClick={() => setSelectedLevel(null)}
                      className="text-[11px] font-bold text-violet-700 underline"
                    >
                      Use AI level ({aiLevel.level})
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Exact CEFR Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse border border-slate-200 rounded-2xl overflow-hidden text-xs">
                <thead>
                  <tr className="bg-slate-100 text-slate-800 font-black uppercase tracking-wider border-b border-slate-200">
                    <th className="py-3.5 px-4 w-36">CEFR Level</th>
                    <th className="py-3.5 px-4">Description</th>
                    <th className="py-3.5 px-4 w-28 text-center">
                      <span className="print:hidden">Select</span>
                      <span className="hidden print:inline">Tick ✓</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-800">
                  {activeRubric.map((item, i) => {
                    const isSelected = selectedLevel === item.level;

                    return (
                      <tr
                        key={i}
                        onClick={() => setSelectedLevel(item.level)}
                        className={`cursor-pointer transition-all duration-150 ${
                          isSelected
                            ? "bg-violet-50/90 font-extrabold border-l-4 border-l-violet-600 shadow-2xs"
                            : "hover:bg-slate-50"
                        }`}
                      >
                        <td className="py-4 px-4 font-black">
                          <span
                            className={`inline-block px-3 py-1.5 rounded-xl text-xs font-black transition-all ${
                              isSelected
                                ? "bg-violet-600 text-white shadow-xs scale-105"
                                : item.badgeBg
                            }`}
                          >
                            {item.level}
                          </span>
                        </td>
                        <td className="py-4 px-4 leading-relaxed font-medium">
                          {item.description}
                        </td>
                        <td className="py-4 px-4 text-center">
                          <input
                            type="radio"
                            name="cefrLevelRadio"
                            checked={isSelected}
                            onChange={() => setSelectedLevel(item.level)}
                            className="w-4 h-4 text-violet-600 focus:ring-violet-500 cursor-pointer print:hidden"
                          />
                          <span className="hidden print:inline-flex items-center justify-center w-6 h-6 border-2 border-slate-600 rounded text-sm font-black text-violet-700">
                            {isSelected ? "✓" : ""}
                          </span>
                        </td>
                      </tr>
                    );
                  })}

                </tbody>
              </table>
            </div>

            {/* General Assessor Comments / Teacher Comments */}
            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                {isGrade1Stage ? "Teacher Comments:" : "Assessor General Comments / Observations"}
              </label>
              <textarea
                value={teacherGeneralComments}
                onChange={(e) => setTeacherGeneralComments(e.target.value)}
                rows={3}
                placeholder={
                  isGrade1Stage
                    ? "Enter teacher comments, story sequencing observations, and fluency remarks..."
                    : "Additional notes on pronunciation, confidence, non-verbal gestures..."
                }
                className="w-full bg-slate-50 border border-slate-200 focus:border-violet-500 focus:bg-white rounded-xl px-3.5 py-2.5 text-xs font-medium text-slate-800 transition-all focus:outline-none focus:ring-4 focus:ring-violet-100 print:hidden"
              />
              {/* Print: the typed comments, or ruled lines to write them by hand */}
              <div className="hidden print:block">
                {teacherGeneralComments.trim() ? (
                  <p className="text-[13px] text-slate-900 leading-relaxed border-b border-slate-400 pb-1">
                    {teacherGeneralComments}
                  </p>
                ) : (
                  <div className="space-y-5 pt-3">
                    <div className="border-b border-dotted border-slate-500" />
                    <div className="border-b border-dotted border-slate-500" />
                    <div className="border-b border-dotted border-slate-500" />
                  </div>
                )}
              </div>
            </div>

            {/* Print-only sign-off to fill in by hand */}
            <div className="hidden print:grid grid-cols-3 gap-x-6 pt-4 text-xs font-bold text-slate-700">
              {[
                ["Level awarded", selectedLevel || ""],
                ["Assessor name", ""],
                ["Date", ""],
              ].map(([label, value]) => (
                <div key={label} className="flex items-end gap-2">
                  <span className="shrink-0">{label}:</span>
                  <span className="flex-1 border-b border-slate-600 pb-0.5 font-black text-slate-900 text-center">
                    {value || "\u00A0"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Submission Bar */}
          <div className="print:hidden bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-500 font-medium">
              {selectedLevel ? (
                <span>
                  {isAiLevel ? "✨ AI-selected level" : "Assigned Level"}:{" "}
                  <strong className="text-violet-700 font-black">
                    {selectedLevel}
                  </strong>
                  <span className="text-slate-400"> · ready to submit</span>
                </span>
              ) : (
                <span className="text-slate-600 font-bold">
                  The level is selected automatically once the pupil answers.
                </span>
              )}
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => navigate("/assessments?tier=primary")}
                className="w-1/2 sm:w-auto px-5 py-3 rounded-2xl border border-slate-300 text-slate-700 font-bold text-xs hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading || !selectedLevel}
                className="w-1/2 sm:w-auto px-8 py-3 rounded-2xl bg-violet-600 hover:bg-violet-700 text-white font-extrabold text-xs shadow-lg shadow-violet-600/25 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <span>Submit {selectedStage} Speaking</span>
                    <span>→</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Printable Sheet Modal */}
      {showSheetModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-violet-50">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-violet-500"></span>
                <h3 className="font-black text-slate-800 text-sm uppercase tracking-wider">
                  {selectedStage} Speaking Assessment · Original Document
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowSheetModal(false)}
                className="w-8 h-8 rounded-full bg-white border border-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center font-bold text-sm"
              >
                ✕
              </button>
            </div>
            <div className="p-4 overflow-y-auto flex-1 flex justify-center bg-slate-100">
              <img
                src={activeSheet}
                alt={`${selectedStage} Speaking Assessment Document`}
                className="max-w-full h-auto rounded-xl shadow-lg border border-slate-300"
              />
            </div>
            <div className="px-6 py-3 border-t border-slate-200 flex justify-end bg-white">
              <button
                type="button"
                onClick={() => setShowSheetModal(false)}
                className="px-5 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
