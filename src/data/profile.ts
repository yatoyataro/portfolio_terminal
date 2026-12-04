export interface IdReadoutLine {
  label: string;
  value: string;
  hideOnShortDesktop?: boolean;
}

export interface ProfileBrief {
  eyebrow: string;
  pitch: string;
  overview: string;
  mindset: string;
  collaboration: string;
  approach: string;
}

export interface Profile {
  name: string;
  title: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  /** Optional: put a PDF in /public and set e.g. "cv.pdf" to show a CV button in the hero. */
  resumeFile?: string;
  /**
   * Optional Formspree endpoint, e.g. "https://formspree.io/f/abcdwxyz". When set, the contact
   * form POSTs here instead of opening mailto and hides plaintext email everywhere on the page.
   */
  formEndpoint?: string;
  summary: string;
  brief: ProfileBrief;
  philosophy: string[];
  /** Describes the portrait for screen readers. Describe what is visible, not who is looking. */
  portraitAlt: string;
  /** Short lines shown under the portrait in the SUBJECT_ID card. */
  idReadout: IdReadoutLine[];
}

export const profile: Profile = {
  name: "Dwight Jairo C. Pingul",
  title: "Software Engineer // Systems, Web & Applied Tech",
  location: "Pandacaqui, Mexico, Pampanga, Philippines",
  email: "dwightjairo.pingul23@gmail.com",
  github: "https://github.com/yatoyataro",
  linkedin: "https://www.linkedin.com/in/dwightjairopingul/",
  resumeFile: "cv.pdf",
  formEndpoint: "https://formspree.io/f/xaeoqgvk",
  summary:
    "BS Computer Science graduate who genuinely enjoys untangling complex problems into clear, dependable software — curious across the stack and ready to adapt wherever meaningful work needs doing.",
  brief: {
    eyebrow: "AVAILABLE FOR OPPORTUNITIES // BSCS '26 MAGNA_CUM_LAUDE · PAMPANGA, PH",
    pitch:
      "BS Computer Science graduate who genuinely enjoys untangling complex problems into clear, dependable software — curious across the stack and ready to adapt wherever meaningful work needs doing.",
    overview:
      "I care deeply about the details people feel even when they never see the code — calm structure, honest error handling, and software that respects everyone's time. Whether stepping into backend services, full-stack web apps, mobile tooling, or data workflows, I bring steady curiosity, fast ownership, and pride in building things that hold up cleanly.",
    mindset: "Curious builder who learns unfamiliar stacks quickly by shipping real things",
    collaboration: "Clear, steady communicator — verified records & operations at PhilHealth",
    approach:
      "Comfortable jumping into unfamiliar codebases, asking practical questions, and bridging product intent with solid engineering constraints — open to Software Engineering, Full-Stack, Backend, Frontend, Mobile, or Systems roles.",
  },
  philosophy: [
    "Maintain analog integrity — keep data boundaries, records, and contracts truthful under real use.",
    "Reduce latency in human interface — make software feel crisp, responsive, and considerate of people's time.",
    "Observe. Record. Deploy — verify assumptions early, document clearly, and own the outcome.",
  ],
  portraitAlt:
    "Portrait of Dwight Jairo C. Pingul wearing a cream embroidered barong against a slate-blue studio backdrop.",
  idReadout: [
    { label: "DEGREE", value: "BS Computer Science" },
    { label: "HONORS", value: "Magna cum laude", hideOnShortDesktop: true },
    { label: "ROLES", value: "Open / Software Eng.", hideOnShortDesktop: true },
    { label: "BASE", value: "Pampanga, Philippines" },
  ],
};
