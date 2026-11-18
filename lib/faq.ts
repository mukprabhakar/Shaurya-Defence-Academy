export type Faq = { q: string; a: string; group: "admission" | "exams" | "training" };

export const faqs: Faq[] = [
  {
    group: "admission",
    q: "How do I apply to the academy?",
    a: "Submit the admission enquiry form with the student's details, the target examination and the preferred training program. The admissions office reviews the enquiry and responds with the next available batch and the documents required at enrolment.",
  },
  {
    group: "admission",
    q: "Is there an entrance test for admission?",
    a: "Every applicant goes through the pre-admission physical and medical screening, which records height, chest expansion, flat feet, knock knees, carrying angle, eyesight and colour vision. The screening is preliminary guidance for batch and entry counselling — it is not an official medical fitness certification.",
  },
  {
    group: "admission",
    q: "Which class should my child be in for the Foundation Batch?",
    a: "The Foundation Batch is built for Class V to Class VIII, aligned to the AISSEE Class VI and Class IX papers, the RMS Common Entrance Test and the RIMC Class VIII entry.",
  },
  {
    group: "exams",
    q: "Does the academy guarantee selection or a rank?",
    a: "No. The academy provides structured academic preparation, physical conditioning and SSB interview training. Selection rests entirely with the recruiting authority and its written examination, physical tests, medical examination and interview boards.",
  },
  {
    group: "exams",
    q: "Are the eligibility details on this website final?",
    a: "No. They are compiled from a reference guide and summarised for planning. Age limits, qualifications, physical standards and selection stages change with each notification, so always verify against the latest official notification from UPSC, the Ministry of Defence, SSC, the National Testing Agency or the relevant state recruitment board.",
  },
  {
    group: "exams",
    q: "Which entries can I prepare for at the academy?",
    a: "Officer-level entries (NDA, CDS, AFCAT, Territorial Army, TES, TGC/SSC Tech, NCC Special Entry, CAPF AC), soldier, sailor and airman entries (Army Agniveer, Agniveer Vayu, Navy Agniveer SSR/MR, Coast Guard Navik and Yantrik), CAPF and state police posts, and defence boarding schools (AISSEE, RMS CET, RIMC).",
  },
  {
    group: "training",
    q: "How is the SSB module structured?",
    a: "The officer-entry SSB module runs for 14 to 21 days and covers Officer Intelligence Rating tests, the Picture Perception & Description Test, the psychological tests (TAT, WAT, SRT and Self-Description), GTO outdoor tasks and mock personal interviews.",
  },
  {
    group: "training",
    q: "What physical training happens each day?",
    a: "Ground conditioning runs in the morning and evening. Morning sessions handle endurance running at the distance prescribed for the target entry; evening sessions cover agility, jumps, obstacle technique and a recovery run, with the strength block scheduled between them.",
  },
  {
    group: "training",
    q: "Can a candidate with a vision or posture issue still apply?",
    a: "Several conditions are correctable or can be assessed early. That is exactly what the pre-admission screening is for — it flags gaps early so a candidate can seek professional advice before the official recruitment medical. Only the official medical authority decides fitness.",
  },
];

export const faqsByGroup = (group: Faq["group"]) => faqs.filter((faq) => faq.group === group);
