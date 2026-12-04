// Quiz copy from reference/demo.html.
export const QUESTIONS = [
  {
    key: 'hours',
    question: 'How much time do you have?',
    subtitle: 'Per week, on top of classes.',
    options: [
      { value: 'light', label: '1–3 hours', hint: 'Keep it chill' },
      { value: 'mid', label: '4–7 hours', hint: 'A real commitment' },
      { value: 'heavy', label: '8+ hours', hint: 'Make it my thing' },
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
