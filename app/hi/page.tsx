import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { readContent } from "@/lib/content/store";
import { openGraphBase } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "मेरठ में बेस्ट डिफेंस एकेडमी — अहाराडा डिफेंस अकादमी | NDA, CDS, अग्निवीर, सैनिक स्कूल कोचिंग",
  description:
    "मेरठ एवं हापुड़ में अग्रणी डिफेंस एकेडमी — एनडीए (NDA), सीडीएस (CDS), आर्मी अग्निवीर भर्ती, सैनिक स्कूल, RIMC और यूपी पुलिस की लिखित परीक्षा व फिजिकल ट्रेनिंग।",
  keywords: [
    "मेरठ में बेस्ट डिफेंस एकेडमी",
    "मेरठ में एनडीए कोचिंग",
    "हापुड़ में डिफेंस एकेडमी",
    "आर्मी भर्ती की तैयारी",
    "अग्निवीर भर्ती की तैयारी",
    "सैनिक स्कूल प्रवेश परीक्षा की तैयारी",
    "सेना भर्ती ट्रेनिंग सेंटर",
    "पुलिस भर्ती की तैयारी",
    "मेरठ में फौज की तैयारी",
    "आर्मी फिजिकल ट्रेनिंग सेंटर",
    "12वीं के बाद आर्मी की तैयारी",
    "10वीं के बाद डिफेंस की तैयारी",
    "एनडीए की तैयारी कैसे करें",
    "सैनिक स्कूल कोचिंग मेरठ",
    "मेरे पास डिफेंस एकेडमी",
    "Defence Academy in Meerut",
    "Best NDA Coaching in Meerut",
    "Agniveer Coaching in Meerut",
    "Sainik School Coaching in Meerut",
  ],
  alternates: {
    canonical: "/hi",
    languages: { "en-IN": "/", "hi-IN": "/hi" },
  },
  openGraph: {
    ...openGraphBase,
    url: "/hi",
    locale: "hi_IN",
    title: "मेरठ में बेस्ट डिफेंस एकेडमी — अहाराडा डिफेंस अकादमी",
    description:
      "मेरठ एवं हापुड़ में अग्रणी डिफेंस एकेडमी — एनडीए (NDA), सीडीएस (CDS), आर्मी अग्निवीर, सैनिक स्कूल और पुलिस भर्ती की तैयारी।",
  },
};

const examGroups = [
  {
    code: "A",
    title: "अधिकारी स्तर",
    body: "NDA, CDS, AFCAT और TES जैसी कमीशन प्रविष्टियाँ — लिखित परीक्षा के बाद पाँच दिवसीय SSB साक्षात्कार।",
    href: "/exams?category=officer",
  },
  {
    code: "B",
    title: "सैनिक, नाविक और वायुसेना सैनिक",
    body: "अग्निवीर और भारतीय तटरक्षक बल की प्रविष्टियाँ — कंप्यूटर आधारित लिखित परीक्षा, शारीरिक दक्षता परीक्षण और मेडिकल।",
    href: "/exams?category=soldier",
  },
  {
    code: "C",
    title: "अर्धसैनिक बल (CAPF)",
    body: "BSF, CISF, CRPF, ITBP, SSB और असम राइफल्स — असिस्टेंट कमांडेंट, सब-इंस्पेक्टर और कांस्टेबल स्तर की भर्ती।",
    href: "/exams?category=capf",
  },
  {
    code: "D",
    title: "राज्य पुलिस",
    body: "राज्य भर्ती बोर्ड की अपनी लिखित परीक्षा, शारीरिक दक्षता परीक्षा और मेडिकल — सब-इंस्पेक्टर और कांस्टेबल पद।",
    href: "/exams?category=police",
  },
  {
    code: "E",
    title: "रक्षा आवासीय विद्यालय",
    body: "सैनिक स्कूल, RIMC और राष्ट्रीय सैन्य विद्यालय — NDA तक की तैयारी स्कूल स्तर से शुरू करने वाली प्रविष्टियाँ।",
    href: "/exams?category=school",
  },
];

const steps = [
  {
    title: "पूछताछ और परामर्श",
    body: "वेबसाइट के फ़ॉर्म या अकादमी कार्यालय से पूछताछ दर्ज करें। परामर्श में आयु, शैक्षणिक योग्यता, स्ट्रीम और शारीरिक माप की प्रारंभिक जाँच होती है।",
  },
  {
    title: "दस्तावेज़ सत्यापन",
    body: "कक्षा 10 और 12 की अंकतालिका, स्नातक की अंकतालिका (जहाँ आवश्यक हो), सरकारी पहचान पत्र, जन्म प्रमाण और श्रेणी प्रमाणपत्र मूल रूप में लाएँ।",
  },
  {
    title: "प्रारंभिक शारीरिक जाँच",
    body: "अकादमी में ऊँचाई, वज़न और दौड़ से जुड़े माप दर्ज किए जाते हैं। यह केवल प्रारंभिक मार्गदर्शन है, कोई आधिकारिक चिकित्सीय प्रमाणन नहीं।",
  },
  {
    title: "बैच आवंटन",
    body: "सत्यापन पूरा होने के बाद कार्यालय बैच, समय-सारिणी और फीस की लिखित जानकारी देकर बैच आवंटित करता है। पूछताछ अकादमी कार्यालय में दर्ज रहती है।",
  },
];

const quickLinks = [
  { label: "प्रवेश और पूछताछ", href: "/admission" },
  { label: "फीस विवरण", href: "/fees" },
  { label: "कार्यक्रम", href: "/programs" },
  { label: "सभी परीक्षाएँ", href: "/exams" },
  { label: "शारीरिक प्रशिक्षण", href: "/physical-training" },
  { label: "पात्रता कैलकुलेटर", href: "/eligibility-calculator" },
  { label: "समाचार और सूचनाएँ", href: "/news" },
  { label: "ब्लॉग", href: "/blog" },
  { label: "गैलरी", href: "/gallery" },
  { label: "हमारी टीम", href: "/team" },
  { label: "कैडेट हैंडबुक", href: "/handbook" },
  { label: "परिणाम", href: "/results" },
];

export default async function HindiPage() {
  const { settings } = await readContent();

  return (
    <div lang="hi-IN">
      <section className="camo-field relative overflow-hidden pb-16 pt-32 lg:pb-20 lg:pt-40">
        <div className="tactical-grid-light absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="noise-layer" aria-hidden="true" />
        <div className="container-x relative">
          <p className="eyebrow-light mt-8">भारतीय रक्षा · अर्धसैनिक बल · पुलिस · सैनिक स्कूल</p>
          <h1 className="mt-5 max-w-4xl font-hindi text-4xl font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-6xl">
            अनुशासन. साहस. सम्मान.
          </h1>
          <p className="mt-6 max-w-2xl font-hindi text-xl font-medium leading-relaxed text-white/85">
            आज तैयारी करें। कल नेतृत्व करें। राष्ट्र की सेवा करें।
          </p>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/60">
            अधिकारी प्रविष्टियों, अग्निवीर और पुलिस भर्ती तथा रक्षा आवासीय विद्यालयों के लिए
            लिखित तैयारी, मैदान पर शारीरिक प्रशिक्षण और SSB साक्षात्कार प्रशिक्षण।
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link href="/admission" className="btn-primary">
              प्रवेश के लिए पूछताछ
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link href="/exams" className="btn-ghost-light">
              सभी परीक्षाएँ देखें
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 lg:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <span className="eyebrow">अकादमी</span>
            <h2 className="mt-4 font-hindi text-3xl font-semibold leading-tight text-forest sm:text-4xl">
              तैयारी पर बनी संस्था, वादों पर नहीं।
            </h2>
            <p className="mt-6 text-[15px] leading-relaxed text-steel">
              भारत में सशस्त्र बलों, केंद्रीय सशस्त्र पुलिस बलों, राज्य पुलिस और सैन्य विद्यालयों
              के लिए पंद्रह से अधिक प्रमुख भर्ती और प्रवेश परीक्षाएँ होती हैं। हर परीक्षा का चयन
              तरीका अलग है — कहीं लिखित पत्र और पाँच दिवसीय सेवा चयन बोर्ड, तो कहीं कंप्यूटर
              आधारित परीक्षा, समयबद्ध दौड़ और मेडिकल जाँच।
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-steel">
              अकादमी अपने बैच इन्हीं चयन संरचनाओं के अनुसार चलाती है। हर उम्मीदवार उसी पेपर पैटर्न,
              शारीरिक मानक और साक्षात्कार चरण के लिए तैयारी करता है जो उसकी लक्षित प्रविष्टि में
              लागू होता है।
            </p>
          </div>
          <div className="space-y-px self-start overflow-hidden border border-forest/12 bg-forest/12 lg:col-span-5">
            {[
              {
                title: "मिशन",
                body: "सटीक, अधिसूचना के अनुरूप शैक्षणिक शिक्षण, अनुशासित शारीरिक तैयारी और ईमानदार साक्षात्कार कोचिंग।",
              },
              {
                title: "दृष्टि",
                body: "उन परिवारों का भरोसा बनना जिन्हें एक युवा के लिए स्कूल से चयन केंद्र तक स्पष्ट रास्ता चाहिए।",
              },
              {
                title: "दर्शन",
                body: "लिखित तैयारी, मैदानी प्रशिक्षण और व्यक्तित्व विकास एक ही समय-सारिणी पर चलते हैं।",
              },
            ].map((pillar) => (
              <div key={pillar.title} className="bg-white p-6">
                <h3 className="font-hindi text-lg font-semibold text-forest">{pillar.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-steel">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white py-16 lg:py-20">
        <div className="tactical-grid absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="container-x relative">
          <div className="flex flex-col gap-3 border-b border-forest/12 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow">परीक्षा वर्ग</span>
              <h2 className="mt-3 font-hindi text-3xl font-semibold text-forest">किस श्रेणी की तैयारी करनी है?</h2>
            </div>
            <Link
              href="/exams"
              className="inline-flex items-center gap-2 border-b border-olive pb-1 font-mono text-[10.5px] uppercase tracking-[0.2em] text-olive"
            >
              सभी परीक्षाएँ
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {examGroups.map((group) => (
              <Link
                key={group.code}
                href={group.href}
                className="group flex flex-col border border-forest/12 bg-paper p-6 transition-colors hover:border-olive/50 hover:bg-white"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-olive">
                  {group.code}
                </span>
                <h3 className="mt-3 font-hindi text-lg font-semibold text-forest">{group.title}</h3>
                <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-steel">{group.body}</p>
                <span className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-olive">
                  विस्तार से देखें
                  <ArrowRight
                    size={12}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            ))}
            <div className="flex flex-col justify-between border border-forest/12 bg-forest p-6 text-white">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                  सही प्रविष्टि चुनें
                </p>
                <p className="mt-3 font-hindi text-lg font-semibold">
                  पात्रता कैलकुलेटर से अपनी आयु, योग्यता और शारीरिक मानक जाँचें।
                </p>
              </div>
              <Link href="/eligibility-calculator" className="btn-white mt-6 w-full justify-center">
                पात्रता जाँचें
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="camo-soft relative overflow-hidden py-16 lg:py-20">
        <div className="tactical-grid absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="container-x relative">
          <span className="eyebrow">प्रवेश प्रक्रिया</span>
          <h2 className="mt-3 font-hindi text-3xl font-semibold text-forest">चार चरणों में प्रवेश</h2>
          <div className="mt-8 grid gap-px overflow-hidden border border-forest/12 bg-forest/12 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div key={step.title} className="bg-paper p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-olive">
                  {`0${index + 1}`}
                </p>
                <h3 className="mt-3 font-hindi text-base font-semibold text-forest">{step.title}</h3>
                <p className="mt-3 text-[13px] leading-relaxed text-steel">{step.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col items-start gap-4 border border-forest/12 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <ShieldCheck size={20} className="mt-0.5 shrink-0 text-olive" aria-hidden="true" />
              <p className="max-w-2xl text-[13px] leading-relaxed text-steel">
                प्रवेश अकादमी कार्यालय संभालता है, किसी एजेंट के माध्यम से नहीं। परीक्षा की
                पात्रता, शारीरिक मानक और चयन चरणों की पुष्टि हमेशा संबंधित आधिकारिक अधिसूचना से करें।
              </p>
            </div>
            <Link href="/admission" className="btn-primary shrink-0">
              पूछताछ भेजें
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="container-x">
          <span className="eyebrow">उपयोगी पेज</span>
          <h2 className="mt-3 font-hindi text-3xl font-semibold text-forest">आगे क्या देखना है?</h2>
          <div className="mt-8 grid gap-px overflow-hidden border border-forest/12 bg-forest/12 sm:grid-cols-2 lg:grid-cols-3">
            {quickLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center justify-between gap-4 bg-paper px-5 py-4 transition-colors hover:bg-white"
              >
                <span className="font-hindi text-[14px] font-medium text-forest">{item.label}</span>
                <ArrowRight
                  size={14}
                  aria-hidden="true"
                  className="shrink-0 text-olive transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            ))}
          </div>
          <p className="mt-6 text-[12.5px] leading-relaxed text-steel">
            विस्तृत जानकारी वाले पेज अंग्रेज़ी में उपलब्ध हैं। हिंदी में सहायता के लिए अकादमी
            कार्यालय से संपर्क करें।
          </p>
        </div>
      </section>

      <section className="bg-forest py-16 text-white">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow-light">संपर्क</p>
            <h2 className="mt-3 font-hindi text-2xl font-semibold text-white sm:text-3xl">
              {settings.name}
            </h2>
            <p className="mt-4 max-w-xl text-[13.5px] leading-relaxed text-white/60">
              प्रवेश, फीस या बैच के बारे में कोई भी प्रश्न अकादमी कार्यालय को भेजें। हर पूछताछ दर्ज
              होती है और कार्यालय की ओर से उत्तर दिया जाता है।
            </p>
          </div>
          <div className="space-y-4 lg:col-span-6">
            <a
              href={settings.phoneHref}
              className="flex items-center gap-3 border border-white/15 px-5 py-4 text-sm text-white/80 transition-colors hover:border-olive hover:text-white"
            >
              <Phone size={15} className="text-olive" aria-hidden="true" />
              {settings.phone}
            </a>
            <a
              href={`mailto:${settings.email}`}
              className="flex items-center gap-3 border border-white/15 px-5 py-4 text-sm text-white/80 transition-colors hover:border-olive hover:text-white"
            >
              <Mail size={15} className="text-olive" aria-hidden="true" />
              {settings.email}
            </a>
            <p className="flex items-start gap-3 border border-white/15 px-5 py-4 text-sm text-white/60">
              <MapPin size={15} className="mt-0.5 shrink-0 text-olive" aria-hidden="true" />
              {settings.addressLines.join(", ")}
            </p>
            {settings.contactIsPlaceholder ? (
              <p className="text-[11.5px] leading-relaxed text-white/35">
                संपर्क विवरण अभी प्लेसहोल्डर हैं — अकादमी प्रशासन इन्हें लॉन्च से पहले बदलेगा।
              </p>
            ) : null}
          </div>
        </div>
      </section>
    </div>
  );
}
