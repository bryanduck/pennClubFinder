// Quiz copy. Every question maps to a field in the Penn Clubs data;
// see src/lib/match.js for how each answer is scored.
import { GROUPS } from './groups.js'

export const QUESTIONS = [
  {
    key: 'school',
    question: 'Which school are you in?',
    subtitle: "We'll boost clubs built for your school.",
    options: [
      { value: 'college', label: 'The College', hint: 'Arts & Sciences' },
      { value: 'wharton', label: 'Wharton', hint: 'Business' },
      { value: 'engineering', label: 'Penn Engineering', hint: 'SEAS' },
      { value: 'nursing', label: 'Penn Nursing', hint: 'School of Nursing' },
    ],
  },
  {
    key: 'interests',
    question: 'What are you into?',
    subtitle: 'Pick up to 3.',
    multi: 3,
    options: GROUPS.map((g) => ({ value: g.id, label: g.label })),
  },
  {
    key: 'vibe',
    question: 'What matters most?',
    subtitle: 'Pick the one you care about most.',
    options: [
      { value: 'social', label: 'Friends', hint: 'People to hang out with' },
      { value: 'career', label: 'Career', hint: 'Something for the resume' },
      { value: 'creative', label: 'Creative', hint: 'Make stuff' },
      { value: 'service', label: 'Service', hint: 'Help the community' },
      { value: 'culture', label: 'Culture', hint: 'Identity, heritage or faith' },
    ],
  },
  {
    key: 'size',
    question: 'How big a club?',
    subtitle: 'Think about the kind of crowd you want.',
    options: [
      { value: 'small', label: 'Small', hint: 'Under 20 people, everyone knows you' },
      { value: 'mid', label: 'Medium', hint: '20–100 people, room to find your crew' },
      { value: 'big', label: 'Big', hint: '100+ people, always something going on' },
    ],
  },
  {
    key: 'apply',
    question: 'How selective is okay?',
    subtitle: 'Lots of Penn clubs hold applications, interviews or auditions.',
    options: [
      { value: 'open', label: 'Open clubs only', hint: 'Just let me show up' },
      { value: 'apply', label: 'Applications are fine', hint: "I'll write the essay" },
      { value: 'any', label: 'Bring it on', hint: 'Interviews, auditions, tryouts' },
    ],
  },
  {
    key: 'timing',
    question: 'When do you want to join?',
    subtitle: 'Clubs recruit at different times of year.',
    options: [
      { value: 'now', label: 'Right now', hint: 'Clubs accepting members today' },
      { value: 'spring', label: 'This spring', hint: 'Spring recruiting' },
      { value: 'fall', label: 'Next fall', hint: 'Fall recruiting' },
      { value: 'any', label: 'No rush', hint: 'Show me everything' },
    ],
  },
  {
    key: 'popularity',
    question: 'Big names or hidden gems?',
    subtitle: 'Based on how many students follow each club on Penn Clubs.',
    options: [
      { value: 'popular', label: 'The big names', hint: "Clubs everyone's heard of" },
      { value: 'hidden', label: 'Hidden gems', hint: 'Under-the-radar clubs' },
      { value: 'either', label: 'Either', hint: 'Surprise me' },
    ],
  },
]

// True when a saved answers object has every question answered.
export function isComplete(answers) {
  return Boolean(
    answers &&
      QUESTIONS.every((q) =>
        q.multi ? Array.isArray(answers[q.key]) && answers[q.key].length > 0 : answers[q.key],
      ),
  )
}
