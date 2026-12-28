export const practice = [
  {
    id: 'research',
    skill: 'User Research & Usability Evaluation',
    question: 'Where do people get stuck?',
    decision: 'I watch where people hesitate and decide what to fix first.',
    support: null,
  },
  {
    id: 'architecture',
    skill: 'Complex Workflows & Information Architecture',
    question: 'Who can approve a change?',
    decision: 'I decide where each role needs a different path.',
    support: 'AI turns requirements into flowcharts.',
  },
  {
    id: 'prototype',
    skill: 'Interaction Design & Prototyping',
    question: 'How do I know my changes were saved?',
    decision: 'I choose the layout, timing and feedback for each action.',
    support: 'AI builds clickable prototypes to compare layouts.',
  },
  {
    id: 'responsive',
    skill: 'Responsive UI & Accessibility',
    question: 'Does it work with a keyboard or a thumb?',
    decision: 'I decide what stays visible and test keyboard access.',
    support: 'AI adapts my layouts to different screens.',
  },
  {
    id: 'systems',
    skill: 'Design Systems & Component Libraries',
    question: 'Which patterns can we reuse?',
    decision: 'I design the components and their variants in Figma.',
    support: 'AI reuses them across related screens.',
  },
  {
    id: 'charts',
    skill: 'Data Visualisation',
    question: 'Is the trend or the exact value more useful?',
    decision: 'I choose a chart based on what people need to compare.',
    support: null,
  },
  {
    id: 'delivery',
    skill: 'Stakeholder Alignment & Implementation QA',
    question: 'Can I fix one field without retyping the rest?',
    decision: 'I check expected outcomes, log results and retest fixes.',
    support: 'Codex drafts a checklist for each flow and its edge cases.',
  },
] as const;

export const toolkit = [
  { name: 'Figma', src: '/slshub/tools/figma.svg' },
  { name: 'Jira', src: '/slshub/tools/jira.svg' },
  { name: 'Confluence', src: '/slshub/tools/confluence.svg' },
  { name: 'Adobe Photoshop', initials: 'Ps' },
  { name: 'Adobe Illustrator', initials: 'Ai' },
  // Lobe Icons, MIT. License included alongside the four static icons.
  { name: 'Claude', src: '/studio/tools/claude-color.svg' },
  { name: 'ChatGPT', src: '/studio/tools/openai.svg' },
  { name: 'Codex', src: '/studio/tools/codex-color.svg' },
  { name: 'Gemini', src: '/studio/tools/gemini-color.svg' },
];
