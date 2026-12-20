export const EVENT_TEMPLATES = {
  intro: {
    name: "Intro Call",
    title: "15-min Intro Call",
    slug: "intro-call",
    duration: 15,
    description: "A quick hello to see if we're a good fit.",
    blurb: "A quick hello",
  },
  review: {
    name: "Resume Review",
    title: "30-min Resume Review",
    slug: "resume-review",
    duration: 30,
    description: "Live feedback on your resume and next steps.",
    blurb: "Focused feedback",
  },
  tutoring: {
    name: "Tutoring",
    title: "60-min Tutoring",
    slug: "tutoring",
    duration: 60,
    description: "A one-on-one session to work through your questions.",
    blurb: "A deep dive",
  },
} as const;

export type TemplateKey = keyof typeof EVENT_TEMPLATES;
