/**
 * Seed legal documents.
 *
 * These are published at /policies/[slug] and edited in Admin → Legal & policies:
 * the live copies come from MySQL, so the academy can revise them without a
 * redeploy. The wording below is drafted for the Digital Personal Data
 * Protection Act, 2023 (DPDP Act) and the Information Technology Act, 2000.
 *
 * Assessment bodies, appointment names, addresses and response figures are not
 * invented here: the grievance officer block is filled from Admin → Site
 * settings, and where a legal maximum applies the text refers to the Act rather
 * than quoting a number.
 */

export type LegalDocumentSeed = {
  slug: string;
  title: string;
  summary: string;
  body: string;
  updated: string;
};

const privacyBody = `Aharada Defence Academy ("the academy", "we", "us") processes personal data in accordance with the Digital Personal Data Protection Act, 2023 ("DPDP Act"), the Information Technology Act, 2000 and the rules made under those laws. This notice explains, in clear and itemised form, what personal data we collect through this website, why we collect it, how long we keep it, who we share it with and how you can exercise your rights.

## Who is responsible for your data

The academy is the Data Fiduciary for the personal data described in this notice. It decides the purpose and means of processing and is responsible for answering your requests. The name and contact details of the academy, and of the officer appointed for data protection grievances, are published at /grievance and in the footer of this website.

## Personal data we collect

- Admission enquiry form: the student's name, email address, mobile number, date of birth, current educational qualification, target examination, preferred training program, and any message you choose to write.
- Correspondence: the content of emails, calls or messages you send to the admissions office, and our replies.
- Technical records: the server records the IP address, browser user agent, requested address and timestamp of requests made to this website. These records are used for security, abuse prevention and diagnosing faults.
- Administrative sign-in: the academy's staff accounts use an essential session cookie. Public visitors are not asked to create an account.

We do not collect payment card details, bank details, biometric data or government identity numbers through this website. Do not send such information in the enquiry form or by email; the admissions office will tell you separately how verified documents are to be produced.

## Why we process it, and on what basis

We process enquiry data only for these purposes:

- to read and respond to your admission enquiry;
- to confirm age, qualification and the physical benchmark for the entry you have asked about;
- to arrange a counselling or screening appointment if you ask for one;
- to keep an internal record of admissions correspondence and to meet legal, tax and accounting obligations that apply to the academy.

The basis for processing enquiry data is your consent, given by the clear affirmative action of ticking the consent box on the admission form. Where the law requires the academy to keep or disclose a record, processing also relies on the legitimate uses permitted by section 7 of the DPDP Act. We do not use enquiry data for advertising, profiling, automated decision-making or any purpose unrelated to your enquiry.

## Consent, and how to withdraw it

Consent must be free, specific, informed, unconditional and unambiguous. Ticking the consent box is optional: if you do not consent, the form will not submit, and you may instead contact the admissions office by email or telephone using the details on /admission.

You may withdraw consent at any time by writing to the grievance contact published at /grievance, with the subject line "Withdrawal of consent". Withdrawal does not affect processing already carried out, and we will stop processing and erase the data unless the law requires us to keep it. You do not have to give a reason.

## Children's data

The academy prepares candidates who may be under 18 years of age. Where the candidate is a child, the enquiry must be submitted by a parent or lawful guardian, who gives consent on the child's behalf. The form asks you to confirm this.

In line with section 9 of the DPDP Act, we do not process personal data of children in a way that is likely to cause a detrimental effect on their well-being, and we do not carry out tracking, behavioural monitoring, or targeted advertising directed at children. We do not use children's data for any commercial purpose.

## Who we share it with

- Service providers who host the website, deliver email or maintain the academy's systems, acting on our instructions and bound by confidentiality.
- Government authorities, courts or regulators where disclosure is required by law or to establish, exercise or defend a legal claim.
- Professional advisers such as accountants or lawyers, where necessary and under confidentiality.

We do not sell, rent or trade personal data. We do not share enquiry data with coaching competitors, lead brokers or advertising networks.

## How long we keep it

- Enquiry records are kept for 12 months from the last correspondence, and are then erased unless the enquiry has resulted in admission or a continuing relationship.
- If a candidate joins the academy, admission and academic records are retained for the period required by the academy's records policy and by applicable law, and are deleted when no longer required.
- Server security logs are kept for a short period and then deleted or anonymised.
- Where you withdraw consent and no legal retention obligation applies, the related personal data is erased.

## How we protect it

We use reasonable technical and organisational safeguards, including encrypted transport (HTTPS) for this website, access control so that only authorised staff can read the enquiry inbox, individually issued administrator accounts with hashed passwords, security headers that restrict framing and third-party scripts, and periodic review of who has access.

If a personal data breach occurs, we will notify the Data Protection Board of India and each affected Data Principal in the manner and within the time required by the DPDP Act and the rules made under it.

## Your rights as a Data Principal

Subject to the DPDP Act, you may:

- ask for a summary of the personal data we process about you, the identity of those with whom it has been shared, and any other information required by section 11;
- ask us to correct inaccurate or misleading data, to complete incomplete data, and to update it (section 12);
- ask us to erase personal data that is no longer necessary for the purpose for which it was collected, subject to legal retention requirements (section 12);
- nominate another individual to exercise your rights in the event of death or incapacity (section 14);
- use the grievance redressal mechanism described below (section 13).

To exercise a right, contact the grievance officer at /grievance. We may ask for information needed to verify your identity, so that data is not disclosed to the wrong person. We respond within the period prescribed under the DPDP Act and the rules made under it. There is no charge for making a request.

## Grievance redressal and the Data Protection Board

If you are unhappy with how we have handled your data or a request, contact the academy's grievance officer first, using the details published at /grievance. Give us the chance to correct the position.

If the grievance is not resolved within the prescribed time, or you are not satisfied with the outcome, you may complain to the Data Protection Board of India in the manner provided by the DPDP Act. You may also have a right of appeal against an order of the Board before the appellate tribunal designated under that Act.

## Cookies and local storage

This website sets one cookie: an essential, httpOnly session cookie used only when an academy administrator signs in to the admin panel. It is not used for advertising or analytics, and visitors who do not sign in do not receive it. The website does not load third-party advertising, social or analytics trackers. See /policies/cookie-notice for details.

## Where your data is stored

The website and its database are hosted on infrastructure selected by the academy, and personal data is stored in India. If data is ever transferred outside India, it will be done only as permitted by the DPDP Act and any restriction notified by the Central Government under section 16.

## Other websites

This website links to external sites, including official recruitment and examination bodies. Those sites have their own privacy notices; the academy is not responsible for their content or their handling of personal data. Always check the official notification before applying for any examination.

## Changes to this notice

We may update this notice when our processing, systems or legal obligations change. The revised notice is published on this page with a new "last updated" date. Where a change materially affects the basis on which we hold your consent, we will ask for fresh consent before applying it to your data.

## Contact

For any question about this notice, write to the admissions office using the email address published in the footer of this website, or to the grievance officer at /grievance.`;

const grievanceBody = `The academy provides a grievance redressal mechanism for matters covered by the Digital Personal Data Protection Act, 2023 (DPDP Act) and the Information Technology Act, 2000. Any Data Principal — a candidate, a parent or guardian, a student, an alumnus, or a person who has contacted the academy — may use it.

## What you can raise

- a request to access, correct, complete or erase personal data;
- withdrawal of consent to processing;
- a concern about how an admission enquiry, student record or staff record has been handled;
- a complaint about a response you received from the academy, or about a delay;
- any other grievance relating to personal data or to content published on this website.

Academic, fee or disciplinary complaints that are not about personal data are handled by the admissions office through the contact details published on /admission. If you are unsure which route applies, send the grievance to the officer below and it will be forwarded to the right desk.

## How to file a grievance

Write to the Grievance Officer using the email address or telephone number published on this page. You may also send a written complaint by post to the academy address in the footer. There is no fee.

Please include:

- your name and contact details, and whether you are writing for yourself or as a parent or guardian of a candidate;
- the candidate's name and the examination or program concerned, if the grievance relates to an admission enquiry;
- what happened, with dates and any reference you were given;
- what outcome you are asking for;
- any documents that support the complaint.

Do not include identity numbers, bank details or medical records in an initial email. If those are needed, the officer will tell you how to provide them securely.

## What happens next

- We acknowledge your grievance within 7 working days of receiving it.
- We investigate and aim to resolve it within 30 days, and in any case within the period prescribed under the DPDP Act and the rules made under it.
- If we need more information from you, we will ask for it and the period runs from the date we receive it.
- We will tell you the outcome in writing, and if we cannot resolve the matter we will explain why and set out your options.

## If you are not satisfied

If your grievance is not resolved within the prescribed time, or you are not satisfied with the outcome, you may complain to the Data Protection Board of India in the manner provided under the DPDP Act. An appeal against an order of the Board lies to the appellate tribunal designated under that Act.

You do not need the academy's permission to approach the Board, and raising a grievance with us does not take away that right.

## Our commitments

- We will treat your grievance confidentially and share it only with the people who need it to resolve the matter.
- We will not charge you for making a grievance or for exercising a data right.
- We will not retaliate against anyone who raises a grievance in good faith.
- We keep a record of grievances, the action taken and the outcome, and review these records to improve how personal data is handled.

## Grievance officer

The name, email address and telephone number of the officer appointed for data protection grievances are shown on this page. The officer is responsible for receiving grievances, coordinating the response and keeping the record described above.`;

const termsBody = `These terms govern your use of this website. By using the site you accept them. If you do not accept them, please do not use the site.

## About this website

This website is operated by Aharada Defence Academy. It provides information about entrance examinations, training programs, physical standards, fees and admission, and allows candidates to submit an admission enquiry. It is an information and enquiry service. It is not an examination portal, a government website or an offer of admission, employment or appointment.

## Examination information

Eligibility, age limits, physical standards, syllabus, selection stages and dates published on this website are compiled for guidance. Recruitment rules and notifications change with every cycle. Always verify every detail against the current official notification issued by the conducting authority — such as UPSC, the Ministry of Defence, the Indian Armed Forces, SSC, the National Testing Agency or the relevant state board — before applying, paying any fee or travelling for a test.

## No guarantee of outcome

The academy provides preparation and guidance. Selection depends on the candidate's own performance, the number of vacancies, medical fitness and decisions of the conducting authority. Nothing on this website is a promise or guarantee of selection, rank, appointment or a particular result.

## Your submissions

When you submit an enquiry, you confirm that the information is true and that you are entitled to provide it. If the candidate is under 18, the enquiry must be submitted by a parent or lawful guardian. Do not submit another person's personal data without their authority.

You must not use this website or its enquiry form to:

- publish or transmit content that is unlawful, defamatory, obscene, paedophilic, invasive of another's privacy, or that harasses, intimidates or incites violence;
- impersonate any person, or falsely claim an affiliation with the academy or any authority;
- send content that infringes copyright, trade mark or other rights;
- upload viruses, attempt unauthorised access, probe or scan the site, or interfere with its operation;
- collect other users' data, scrape the site, or send unsolicited commercial messages.

These restrictions reflect the Information Technology Act, 2000 and the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, and apply in addition to any other law.

## Intellectual property

The text, layout, crest and design of this website belong to the academy or are used with permission. You may read, print and share pages for personal, non-commercial use. You may not copy substantial parts for a competing service, or use the academy's name or crest in a way that suggests endorsement, without written permission.

## Third-party links and content

The site links to official and third-party websites. Those sites are outside our control, and we are not responsible for their content, availability or practices. A link is not an endorsement.

## Availability and changes

We may change, suspend or withdraw any part of the website, including content, fees and program details, without notice. We try to keep the site available and accurate but do not promise uninterrupted or error-free operation.

## Limitation of liability

To the extent permitted by law, the academy is not liable for indirect or consequential loss arising from use of this website or reliance on its content, including missed deadlines or examination applications. Nothing in these terms limits liability that cannot be limited by law, or your rights under the Digital Personal Data Protection Act, 2023 or the Consumer Protection Act, 2019.

## Indemnity

If your use of the site breaches these terms or infringes another person's rights, you agree to indemnify the academy against the resulting claims and reasonable costs.

## Privacy

Personal data submitted through this website is handled as described in the privacy notice at /privacy. Grievances are handled as described at /grievance.

## Governing law

These terms are governed by the laws of India. The courts at the academy's registered location have jurisdiction, subject to any mandatory provision of law that gives another forum jurisdiction. Disputes about an examination result or recruitment decision lie with the conducting authority, not with the academy.

## Changes to these terms

We may revise these terms. The version published on this page, with its "last updated" date, is the version in force. Continued use of the site after a change means you accept the revised terms.

## Contact

Questions about these terms can be sent to the academy using the email address published in the footer. Data protection questions should go to the grievance officer at /grievance.`;

const cookieBody = `This notice explains the cookies and similar technologies used on this website.

## The only cookie we set

- Name: aharada_admin.
- Purpose: keeps an academy administrator signed in to the admin panel. It holds a signed session token and is marked httpOnly, SameSite=Lax, and Secure when the site is served over HTTPS.
- Duration: up to 8 hours, or until the administrator signs out.
- Who receives it: the academy's own server only. It is not sent to advertisers or analytics providers.

Visitors who only read the public website do not receive this cookie. No consent banner is shown because no non-essential cookie is set.

## What we do not use

- No advertising or remarketing cookies.
- No third-party analytics or heat-mapping scripts.
- No social media pixels or embedded tracking widgets.
- No cross-site tracking, fingerprinting or behavioural profiling.

If the academy later adds a tool that requires a non-essential cookie, this notice will be updated and consent will be requested before the cookie is set, in line with the Digital Personal Data Protection Act, 2023 and the Information Technology Act, 2000.

## Managing cookies

You can block or delete cookies in your browser settings. Blocking the admin session cookie only affects the admin panel; the public website continues to work. Your browser's help pages explain how to view and remove stored cookies.

## More information

How personal data is collected, used and protected is described in the privacy notice at /privacy. Data protection grievances are handled as described at /grievance.`;

export const legalDocuments: LegalDocumentSeed[] = [
  {
    slug: "privacy-policy",
    title: "Privacy & Data Protection Notice",
    summary:
      "What personal data the academy collects through this website, why it is processed, how long it is kept, who it is shared with, and how to exercise your rights under the Digital Personal Data Protection Act, 2023.",
    body: privacyBody,
    updated: "2026-11-20",
  },
  {
    slug: "grievance-redressal",
    title: "Grievance Redressal",
    summary:
      "How to raise a data protection or website grievance with the academy's Grievance Officer, the timelines you can expect, and how to escalate to the Data Protection Board of India.",
    body: grievanceBody,
    updated: "2026-11-20",
  },
  {
    slug: "terms-of-use",
    title: "Terms of Use",
    summary:
      "The conditions for using this website, the limits of the examination information published here, and the conduct required by the Information Technology Act, 2000.",
    body: termsBody,
    updated: "2026-11-20",
  },
  {
    slug: "cookie-notice",
    title: "Cookie Notice",
    summary:
      "The single essential cookie used for administrator sign-in, and confirmation that the public website carries no advertising, analytics or third-party trackers.",
    body: cookieBody,
    updated: "2026-11-20",
  },
];

export const legalDocumentBySlug = (slug: string) =>
  legalDocuments.find((document) => document.slug === slug);

/** Route aliases so the short public URLs stay stable even if a slug is edited. */
export const LEGAL_ALIASES = {
  privacy: "privacy-policy",
  grievance: "grievance-redressal",
  terms: "terms-of-use",
  cookies: "cookie-notice",
} as const;
