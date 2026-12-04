// Quiz copy. Penn Clubs has no hours data, so the first question asks
// about club size instead.
export const QUESTIONS = [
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
    key: 'vibe',
    question: 'What are you looking for?',
    subtitle: 'Pick the one that matters most.',
    options: [
      { value: 'social', label: 'Friends', hint: 'People to hang out with' },
      { value: 'career', label: 'Career', hint: 'Something for the resume' },
      { value: 'creative', label: 'Creative', hint: 'Make stuff' },
      { value: 'service', label: 'Service', hint: 'Help the community' },
      { value: 'culture', label: 'Culture', hint: 'Identity, heritage or faith' },
    ],
  },
  {
    key: 'apply',
    question: 'Okay with applying?',
    subtitle: 'Lots of Penn clubs hold applications or interviews.',
    options: [
      { value: 'yes', label: 'Sure', hint: "I'll write the essay" },
      { value: 'no', label: 'No thanks', hint: 'Just let me show up' },
    ],
  },
]
