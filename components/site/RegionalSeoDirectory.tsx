import Link from "next/link";

interface KeywordGroup {
  title: string;
  hindiTitle?: string;
  items: { label: string; href: string }[];
}

const groups: KeywordGroup[] = [
  {
    title: "Regional Academy & Coaching Centres",
    hindiTitle: "मेरठ, हापुड़ एवं पश्चिमी उत्तर प्रदेश केंद्र",
    items: [
      { label: "Defence Academy in Meerut", href: "/about" },
      { label: "Best Defence Academy in Meerut", href: "/" },
      { label: "NDA Coaching in Meerut", href: "/exams/nda" },
      { label: "Best NDA Coaching in Meerut", href: "/exams/nda" },
      { label: "Defence Coaching in Meerut", href: "/programs" },
      { label: "Defence Academy Near Me", href: "/admission" },
      { label: "Defence Academy in Hapur", href: "/about" },
      { label: "NDA Coaching in Hapur", href: "/exams/nda" },
      { label: "Defence academy in Kithore", href: "/about" },
      { label: "Defence academy in Atrara", href: "/about" },
      { label: "NDA coaching in Garhmukteshwar", href: "/exams/nda" },
      { label: "Defence coaching near Modinagar", href: "/admission" },
      { label: "Defence academy near Ghaziabad", href: "/about" },
      { label: "NDA coaching near Bulandshahr", href: "/exams/nda" },
      { label: "Army coaching near Baghpat", href: "/exams/agniveer-gd" },
      { label: "Defence coaching near Amroha", href: "/admission" },
      { label: "NDA academy near Muzaffarnagar", href: "/exams/nda" },
      { label: "Best defence academy in Western UP", href: "/" },
      { label: "Defence training academy in Uttar Pradesh", href: "/about" },
      { label: "Defence coaching academy near Delhi NCR", href: "/" },
      { label: "Military Academy in Meerut", href: "/about" },
      { label: "Army Training Academy in Meerut", href: "/physical-training" },
      { label: "Best Defence Coaching in UP", href: "/" },
    ],
  },
  {
    title: "Officer Entries & Written Coaching",
    hindiTitle: "अधिकारी स्तर प्रविष्टियाँ एवं लिखित परीक्षा",
    items: [
      { label: "Best NDA coaching after 12th in Meerut", href: "/exams/nda" },
      { label: "NDA coaching", href: "/exams/nda" },
      { label: "NDA entrance exam coaching", href: "/exams/nda" },
      { label: "NDA preparation after 12th", href: "/exams/nda" },
      { label: "NDA training academy", href: "/exams/nda" },
      { label: "NDA coaching with SSB interview preparation", href: "/programs" },
      { label: "CDS Coaching", href: "/exams/cds" },
      { label: "CDS Coaching in Meerut", href: "/exams/cds" },
      { label: "CDS coaching centre", href: "/exams/cds" },
      { label: "CDS exam preparation", href: "/exams/cds" },
      { label: "CDS written exam coaching", href: "/exams/cds" },
      { label: "AFCAT Coaching in Meerut", href: "/exams/afcat" },
      { label: "AFCAT coaching", href: "/exams/afcat" },
      { label: "Air Force exam coaching", href: "/exams/afcat" },
      { label: "AFCAT preparation", href: "/exams/afcat" },
      { label: "SSB Coaching in Meerut", href: "/programs" },
      { label: "SSB interview coaching", href: "/programs" },
      { label: "SSB preparation centre", href: "/programs" },
      { label: "GTO training", href: "/physical-training" },
      { label: "SSB personality development", href: "/programs" },
      { label: "CAPF Coaching in Meerut", href: "/exams/capf-ac" },
      { label: "CAPF coaching", href: "/exams/capf-ac" },
      { label: "Assistant Commandant coaching", href: "/exams/capf-ac" },
      { label: "Paramilitary coaching", href: "/exams?category=capf" },
    ],
  },
  {
    title: "Agniveer, Police & Boarding Schools",
    hindiTitle: "अग्निवीर, पुलिस एवं रक्षा आवासीय विद्यालय",
    items: [
      { label: "Army Coaching in Meerut", href: "/exams/agniveer-gd" },
      { label: "Indian Army coaching", href: "/exams/agniveer-gd" },
      { label: "Army recruitment coaching", href: "/exams/agniveer-gd" },
      { label: "Army Bharti preparation", href: "/physical-training" },
      { label: "Agniveer Coaching in Meerut", href: "/exams/agniveer-gd" },
      { label: "Agniveer coaching centre", href: "/exams/agniveer-gd" },
      { label: "Army Agniveer preparation", href: "/exams/agniveer-gd" },
      { label: "Agniveer GD coaching", href: "/exams/agniveer-gd" },
      { label: "Army Agniveer written and physical preparation", href: "/physical-training" },
      { label: "Indian Navy coaching", href: "/exams/navy-ssr" },
      { label: "Navy SSR coaching", href: "/exams/navy-ssr" },
      { label: "Navy MR coaching", href: "/exams/navy-mr" },
      { label: "Air Force coaching", href: "/exams/air-force-agniveer-vayu" },
      { label: "Agniveer Vayu coaching", href: "/exams/air-force-agniveer-vayu" },
      { label: "Air Force recruitment preparation", href: "/exams/air-force-agniveer-vayu" },
      { label: "Indian Coast Guard coaching", href: "/exams/indian-coast-guard-navik-gd" },
      { label: "Navik GD coaching", href: "/exams/indian-coast-guard-navik-gd" },
      { label: "Yantrik exam preparation", href: "/exams/indian-coast-guard-navik-gd" },
      { label: "SSC GD Coaching in Meerut", href: "/exams/ssc-gd" },
      { label: "SSC GD coaching", href: "/exams/ssc-gd" },
      { label: "SSC CPO coaching", href: "/exams/ssc-cpo" },
      { label: "SSC Constable preparation", href: "/exams/ssc-gd" },
      { label: "UP Police Coaching in Meerut", href: "/exams/up-police-constable" },
      { label: "UP Police coaching", href: "/exams/up-police-constable" },
      { label: "Police Constable coaching", href: "/exams/up-police-constable" },
      { label: "UP Police SI coaching", href: "/exams/up-police-si" },
      { label: "Sainik School Coaching in Meerut", href: "/exams/sainik-school-class-6" },
      { label: "Best Sainik School entrance coaching in Meerut", href: "/exams/sainik-school-class-6" },
      { label: "Sainik School entrance coaching", href: "/exams/sainik-school-class-6" },
      { label: "AISSEE coaching", href: "/exams/sainik-school-class-6" },
      { label: "Sainik School Class 6 coaching", href: "/exams/sainik-school-class-6" },
      { label: "Sainik School coaching for Class 6 and 9", href: "/exams/sainik-school-class-6" },
      { label: "Rashtriya Military School coaching", href: "/exams/rms-class-6" },
      { label: "RMS Coaching in Meerut", href: "/exams/rms-class-6" },
      { label: "RMS Coaching", href: "/exams/rms-class-6" },
      { label: "RMS CET coaching", href: "/exams/rms-class-6" },
      { label: "Military School entrance coaching", href: "/exams/rms-class-6" },
      { label: "RIMC Coaching in Meerut", href: "/exams/rimc" },
      { label: "RIMC Coaching", href: "/exams/rimc" },
      { label: "RIMC entrance exam coaching", href: "/exams/rimc" },
      { label: "RIMC preparation academy", href: "/exams/rimc" },
      { label: "Army physical training", href: "/physical-training" },
      { label: "Army Physical Training in Meerut", href: "/physical-training" },
      { label: "Defence physical training", href: "/physical-training" },
      { label: "Defence academy with physical training in Meerut", href: "/physical-training" },
      { label: "Police physical test preparation", href: "/physical-training" },
      { label: "Army Bharti physical training centre near me", href: "/physical-training" },
    ],
  },
  {
    title: "Career Guides, Admission & Eligibility",
    hindiTitle: "मार्गदर्शिका, पात्रता एवं प्रवेश 2027",
    items: [
      { label: "Defence academy admission 2027", href: "/admission" },
      { label: "NDA coaching fees in Meerut", href: "/fees" },
      { label: "Defence academy fees in Meerut", href: "/fees" },
      { label: "Defence Academy Fees", href: "/fees" },
      { label: "Defence coaching after 10th class", href: "/programs" },
      { label: "Defence coaching for girls in Meerut", href: "/admission" },
      { label: "How to join Indian Army after 12th", href: "/eligibility-calculator" },
      { label: "How to prepare for Sainik School entrance exam", href: "/exams/sainik-school-class-6" },
      { label: "RIMC entrance exam preparation after Class 7", href: "/exams/rimc" },
      { label: "How to prepare for SSB interview", href: "/programs" },
      { label: "Defence career after graduation", href: "/exams/cds" },
      { label: "NDA Exam 2027: Eligibility, Syllabus and Preparation", href: "/exams/nda" },
      { label: "How to Choose a Defence Academy in Meerut", href: "/about" },
      { label: "Sainik School Admission 2027: Complete Guide", href: "/exams/sainik-school-class-6" },
      { label: "NDA vs CDS: Which Examination Should You Choose?", href: "/exams" },
      { label: "How to Prepare for the Agniveer Physical Test", href: "/physical-training" },
      { label: "SSB Interview Preparation: Complete Guide", href: "/programs" },
      { label: "RIMC vs RMS vs Sainik School", href: "/exams?category=school" },
      { label: "Defence Career Opportunities After Class 10", href: "/eligibility-calculator" },
      { label: "How to Join the Indian Air Force After 12th", href: "/exams/air-force-agniveer-vayu" },
      { label: "UP Police Recruitment Preparation Guide", href: "/exams/up-police-constable" },
      { label: "NDA Physical and Medical Eligibility Requirements", href: "/exams/nda" },
      { label: "Indian Navy SSR and MR Preparation Guide", href: "/exams/navy-ssr" },
      { label: "Defence Career Opportunities for Girls", href: "/admission" },
    ],
  },
  {
    title: "Popular Searches in Hindi",
    hindiTitle: "प्रमुख हिंदी खोज — अहाराडा डिफेंस अकादमी",
    items: [
      { label: "मेरठ में बेस्ट डिफेंस एकेडमी", href: "/hi" },
      { label: "मेरठ में एनडीए कोचिंग", href: "/hi" },
      { label: "हापुड़ में डिफेंस एकेडमी", href: "/hi" },
      { label: "आर्मी भर्ती की तैयारी", href: "/hi" },
      { label: "अग्निवीर भर्ती की तैयारी", href: "/hi" },
      { label: "सैनिक स्कूल प्रवेश परीक्षा की तैयारी", href: "/hi" },
      { label: "सेना भर्ती ट्रेनिंग सेंटर", href: "/hi" },
      { label: "पुलिस भर्ती की तैयारी", href: "/hi" },
      { label: "मेरठ में फौज की तैयारी", href: "/hi" },
      { label: "आर्मी फिजिकल ट्रेनिंग सेंटर", href: "/hi" },
      { label: "12वीं के बाद आर्मी की तैयारी", href: "/hi" },
      { label: "10वीं के बाद डिफेंस की तैयारी", href: "/hi" },
      { label: "एनडीए की तैयारी कैसे करें", href: "/hi" },
      { label: "सैनिक स्कूल कोचिंग मेरठ", href: "/hi" },
      { label: "मेरे पास डिफेंस एकेडमी", href: "/hi" },
    ],
  },
];

export function RegionalSeoDirectory() {
  return (
    <section
      aria-label="Defence Preparation and Regional Coaching Directory"
      className="mt-12 border-t border-white/10 pt-8"
    >
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-olive" aria-hidden="true" />
        <h3 className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-white/50">
          Defence Preparation &amp; Regional Coaching Directory
        </h3>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-white/45">
        Aharada Defence Academy serves candidates across Meerut, Hapur, Kithore, Atrara, Garhmukteshwar,
        Modinagar, Ghaziabad, Bulandshahr, Baghpat, Muzaffarnagar, Western Uttar Pradesh, and Delhi NCR with
        structured academic coaching, ground conditioning, and SSB interview preparation.
      </p>

      <div className="mt-7 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {groups.map((group) => (
          <div key={group.title} className="flex flex-col">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-olive">
              {group.title}
            </h4>
            {group.hindiTitle ? (
              <p className="mt-0.5 font-hindi text-[10px] text-white/35">
                {group.hindiTitle}
              </p>
            ) : null}
            <ul className="mt-3.5 space-y-2">
              {group.items.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-block text-[11.5px] text-white/60 transition-colors hover:text-white hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
