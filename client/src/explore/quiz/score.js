// Scoring of a "which X is for you" quiz. Pure, so it can be tried (and checked by
// scripts/check-quiz.js) without a browser.

// `picks` has, for each question in order, the position of the option the visitor chose.
// Returns every result with its `score` (the sum of the points its answers gave it), best first.
// Ties go to the result listed first in the file. `affinity` is the score as a percentage of the
// winner's, so the winner is always 100 and the list never shows a lower-ranked result above it.
export function rank(quiz, picks) {
  const totals = new Map(quiz.results.map((result) => [result.id, 0]));
  quiz.questions.forEach((question, index) => {
    const option = question.options[picks[index]];
    if (!option) return;
    for (const [resultId, points] of Object.entries(option.points)) {
      totals.set(resultId, (totals.get(resultId) ?? 0) + points);
    }
  });

  const ranked = quiz.results
    .map((result, order) => ({ result, score: totals.get(result.id), order }))
    .sort((a, b) => b.score - a.score || a.order - b.order);
  const top = ranked[0]?.score ?? 0;
  return ranked.map(({ result, score }) => ({
    result,
    score,
    affinity: top > 0 ? Math.round((100 * score) / top) : 0,
  }));
}

// The answers that favor one result the most: in each question, the option giving it more
// points (the first one if several tie). Used to check that a result can actually win.
export function bestPicksFor(quiz, resultId) {
  return quiz.questions.map((question) => {
    let best = 0;
    question.options.forEach((option, index) => {
      if ((option.points[resultId] ?? 0) > (question.options[best].points[resultId] ?? 0)) best = index;
    });
    return best;
  });
}
