export const EVENT_TEMPLATES = {
  intro: {
    name: "Intro Call",
    title: "15-min Intro Call",
    slug: "intro-call",
    duration: 15,
    description:
      "A relaxed first chat to meet, share context and see if working together makes sense. Great for new clients and referrals.",
  },
  review: {
    name: "Resume Review",
    title: "30-min Resume Review",
    slug: "resume-review",
    duration: 30,
    description:
      "Walk through your resume together. Get honest, line-by-line feedback and clear next steps to land more interviews.",
  },
  tutoring: {
    name: "Tutoring",
    title: "60-min Tutoring",
    slug: "tutoring",
    duration: 60,
    description:
      "A full hour of focused one-on-one help. Bring your toughest problems and leave with real understanding.",
  },
} as const;

export type TemplateKey = keyof typeof EVENT_TEMPLATES;
