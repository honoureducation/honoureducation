// A quiz. The server marks it; correct answers only arrive once the learner has passed.
import React, { useRef, useState } from 'react';
import { toast } from 'react-toastify';
import { errorMessage } from '../api';
import { btnPrimary } from '../components';

const LETTERS = 'ABCDEFGH';

// onSubmit(answers) → { score, passed, quiz }. Without it the quiz is shown read-only.
export default function QuizView({ material, onSubmit }) {
  const [quiz, setQuiz] = useState(material.quiz);
  const [answers, setAnswers] = useState({});
  const [failedScore, setFailedScore] = useState(null);
  const [busy, setBusy] = useState(false);
  const topRef = useRef(null);
  const { questions, passMark, total, passed } = quiz;
  const answered = Object.keys(answers).length;

  const jumpTo = (i) => {
    const el = document.getElementById(`quiz-q-${i}`);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const input = el.querySelector('input:checked') || el.querySelector('input');
    if (input) input.focus({ preventScroll: true });
  };

  const submit = async (e) => {
    e.preventDefault();
    const firstMissing = questions.findIndex((_, i) => answers[i] === undefined);
    if (firstMissing >= 0) {
      toast.error(`Please answer question ${firstMissing + 1}`);
      jumpTo(firstMissing);
      return;
    }
    setBusy(true);
    try {
      const result = await onSubmit(questions.map((_, i) => answers[i]));
      setQuiz(result.quiz);
      setFailedScore(result.passed ? null : result.score);
      if (topRef.current) topRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const gotRight = (i) => passed && (quiz.given || [])[i] === quiz.correct[i];

  return (
    <form onSubmit={submit} className="space-y-8">
      <div ref={topRef} role="status">
        {passed ? (
          <Result tone="pass" score={quiz.bestScore} total={total} title="You passed">
            {quiz.attempts > 1 ? `It took you ${quiz.attempts} attempts. ` : ''}Your answers and the correct answers are below.
          </Result>
        ) : failedScore !== null ? (
          <Result tone="fail" score={failedScore} total={total} title="Not passed yet">
            You need {passMark} to pass. Look back over the lessons, change your answers and try again.
          </Result>
        ) : (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-6">
            <p className="text-lg font-bold text-slate-900">Get at least {passMark} out of {total} to pass</p>
            <p className="mt-1 max-w-[65ch] text-slate-700">
              Passing unlocks the next part of the course and shows you the correct answers. You can try as many times as you need.
            </p>
            {quiz.attempts > 0 && <p className="mt-2 font-semibold text-slate-900">Your best score so far is {quiz.bestScore} out of {total}.</p>}
          </div>
        )}
      </div>

      {/* Question map */}
      <nav aria-label="Questions" className="grid grid-cols-5 gap-2 sm:flex sm:flex-wrap">
        {questions.map((_, i) => {
          const tone = passed
            ? gotRight(i) ? 'border-emerald-300 bg-emerald-50 text-emerald-900' : 'border-rose-300 bg-rose-50 text-rose-900'
            : answers[i] !== undefined ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50';
          const state = passed ? (gotRight(i) ? 'correct' : 'incorrect') : answers[i] !== undefined ? 'answered' : 'not answered';
          return (
            <button key={i} type="button" onClick={() => jumpTo(i)} aria-label={`Question ${i + 1}, ${state}`} className={`h-11 rounded-lg border text-sm font-bold focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:w-11 ${tone}`}>
              {i + 1}
            </button>
          );
        })}
      </nav>

      <ol className="divide-y divide-slate-200 border-y border-slate-200">
        {questions.map((q, i) => {
          const chosen = passed ? (quiz.given || [])[i] : answers[i];
          return (
            <li key={i} id={`quiz-q-${i}`} className="py-7 sm:py-8">
              <fieldset disabled={passed || busy} className="min-w-0">
                <legend className="w-full">
                  <span className="flex items-center justify-between gap-3 text-sm text-slate-600">
                    <span>Question {i + 1} of {total}</span>
                    {passed && <span className={`font-bold ${gotRight(i) ? 'text-emerald-800' : 'text-rose-800'}`}>{gotRight(i) ? 'Correct' : 'Incorrect'}</span>}
                  </span>
                  <span className="mt-1 block text-lg font-bold leading-snug text-slate-900">{q.prompt}</span>
                </legend>
                <div className="mt-4 space-y-2.5">
                  {q.options.map((o, oi) => {
                    const isChosen = chosen === oi;
                    const isCorrect = passed && quiz.correct[i] === oi;
                    let tone = isChosen ? 'border-blue-600 bg-blue-50 ring-1 ring-blue-600' : 'border-slate-300';
                    if (passed) tone = isCorrect ? 'border-emerald-500 bg-emerald-50' : isChosen ? 'border-rose-400 bg-rose-50' : 'border-slate-200';
                    return (
                      <label
                        key={oi}
                        className={`flex min-h-[48px] items-start gap-3 rounded-lg border px-4 py-3 text-slate-800 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-blue-600 ${tone} ${passed ? '' : 'cursor-pointer hover:bg-slate-50'}`}
                      >
                        <input
                          type="radio"
                          name={`q-${i}`}
                          className="mt-1 h-4 w-4 shrink-0 accent-blue-600 focus:outline-none"
                          checked={isChosen}
                          onChange={() => setAnswers((a) => ({ ...a, [i]: oi }))}
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block leading-relaxed"><span className="font-bold">{LETTERS[oi]}.</span> {o}</span>
                          {passed && (isCorrect || isChosen) && (
                            <span className={`mt-0.5 block text-sm font-bold ${isCorrect ? 'text-emerald-800' : 'text-rose-800'}`}>
                              {isCorrect ? (isChosen ? 'Your answer, correct' : 'Correct answer') : 'Your answer'}
                            </span>
                          )}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            </li>
          );
        })}
      </ol>

      {!passed && onSubmit && (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-slate-700">{answered === total ? 'All questions answered. You can change any answer before you submit.' : `${answered} of ${total} answered`}</p>
          <button disabled={busy} className={`${btnPrimary} min-h-[48px] w-full shrink-0 sm:w-auto`}>{busy ? 'Checking…' : failedScore !== null ? 'Submit again' : 'Submit answers'}</button>
        </div>
      )}
    </form>
  );
}

function Result({ tone, score, total, title, children }) {
  const pass = tone === 'pass';
  return (
    <div className={`flex items-center gap-4 rounded-xl border p-4 sm:gap-6 sm:p-6 ${pass ? 'border-emerald-200 bg-emerald-50 text-emerald-950' : 'border-rose-200 bg-rose-50 text-rose-950'}`}>
      <p className="shrink-0 whitespace-nowrap text-4xl font-black tabular-nums sm:text-5xl">{score}<span className="text-xl font-bold sm:text-2xl">/{total}</span></p>
      <div className="min-w-0">
        <p className="text-lg font-bold">{title}</p>
        <p className="mt-0.5 max-w-[60ch]">{children}</p>
      </div>
    </div>
  );
}
