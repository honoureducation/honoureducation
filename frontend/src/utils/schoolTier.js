/**
 * Decide whether an assessment record is Primary or Secondary.
 *
 * Secondary year groups (Year 7–13) always win, so records saved before the
 * "Year 1"/"Grade 1" matching bug was fixed (which wrongly tagged Year 7 and
 * Years 10–13 as primary) still display correctly.
 */
const SECONDARY_YEAR = /\byear\s*(7|8|9|10|11|12|13)\b/;
const PRIMARY_YEAR = /\b(year|grade)\s*[1-6]\b/;

export const isPrimaryAssessment = (a) => {
  if (!a) return false;
  const type = (a.assessmentType || '').toLowerCase();
  const yg = (a.yearGroupAndClass || '').toLowerCase();
  if (SECONDARY_YEAR.test(yg) || SECONDARY_YEAR.test(type)) return false;
  if (a.schoolTier === 'primary') return true;
  if (a.schoolTier === 'secondary') return false;
  return (
    /fs|kg|phonic/.test(type) ||
    type.startsWith('primary') ||
    PRIMARY_YEAR.test(type) ||
    /fs|kg/.test(yg) ||
    yg.startsWith('y1') ||
    PRIMARY_YEAR.test(yg)
  );
};
