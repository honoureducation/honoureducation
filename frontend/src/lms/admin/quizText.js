// Turns pasted quiz text into questions. Expected shape (as in the module PDFs):
//   1. Question?
//   A. First option
//   B. Second option
//   Correct answer: B
// Lines that wrap onto the next line are joined back together.
export const parseQuizText = (text) => {
  const questions = [];
  let q = null;
  String(text || '').split(/\r?\n/).forEach((raw) => {
    const line = raw.trim();
    if (!line) return;
    const answer = line.match(/^(?:correct\s+)?answer\s*[:\-–]\s*([A-H])\b/i);
    const option = line.match(/^([A-H])[.)]\s+(.+)/);
    const question = line.match(/^\d{1,3}[.)]\s+(.+)/);
    if (answer && q) {
      q.correct = answer[1].toUpperCase().charCodeAt(0) - 65;
      q.closed = true;
    } else if (question) {
      q = { prompt: question[1], options: [], correct: null, closed: false };
      questions.push(q);
    } else if (option && q && !q.closed) {
      q.options.push(option[2]);
    } else if (q && !q.closed) {
      if (q.options.length) q.options[q.options.length - 1] += ` ${line}`;
      else q.prompt += ` ${line}`;
    }
  });
  return questions.map(({ prompt, options, correct }) => ({
    prompt,
    options,
    correct: correct !== null && correct < options.length ? correct : null,
  }));
};
