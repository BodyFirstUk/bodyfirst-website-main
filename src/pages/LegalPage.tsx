import SEO from "../components/SEO";

interface LegalSection {
  heading: string;
  paragraphs: string[];
}

const termsSections: LegalSection[] = [
  {
    heading: "About Us",
    paragraphs: [
      "Body First UK is a physiotherapy and wellness clinic at 38 High Street, Hampton Hill, London TW12 1PD. Our physiotherapists are registered with the Health and Care Professions Council (HCPC) and are members of the Chartered Society of Physiotherapy (CSP).",
    ],
  },
  {
    heading: "Appointments and Booking",
    paragraphs: [
      "Appointments can be booked online through our booking portal, by phone on 020 3818 1238, or by email at info@bodyfirst.uk. Please arrive a few minutes early for your first appointment so we can complete any necessary paperwork.",
      "The information on this website is general information about our services and is not a substitute for individual medical advice. In an emergency, always call 999 or attend your nearest A&E department.",
    ],
  },
  {
    heading: "Cancellation Policy",
    paragraphs: [
      "We value your time and ours. Appointments cancelled with less than 24 hours' notice may be subject to the full appointment fee. Please contact us as soon as possible if you need to reschedule.",
    ],
  },
  {
    heading: "Payment and Insurance",
    paragraphs: [
      "We accept all major credit and debit cards, including contactless, and cash (a digital receipt is provided for cash transactions). Treatment prices are published on our Pricing & Insurance page and apply at the time of your appointment.",
      "We are registered with major private health insurers including Bupa, AXA, Aviva and Vitality. If you plan to claim through insurance, please check your cover and obtain any authorisation your insurer requires before treatment; you remain responsible for any amount your insurer does not pay.",
    ],
  },
  {
    heading: "Treatment",
    paragraphs: [
      "Your physiotherapist will assess you and agree a treatment plan with you before treatment begins. You may decline or stop any treatment at any time. While we work to the highest clinical standards, no specific outcome from treatment can be guaranteed.",
      "Please tell your physiotherapist about any relevant medical conditions, medication, allergies or changes in your health, as these may affect your treatment.",
    ],
  },
  {
    heading: "Website Use",
    paragraphs: [
      "The content of this website is provided for general information only and may change without notice. Links to third-party websites are provided for convenience; we are not responsible for their content.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [
      "If you have any questions about these terms, contact us at info@bodyfirst.uk or 020 3818 1238.",
    ],
  },
];

const privacySections: LegalSection[] = [
  {
    heading: "Who We Are",
    paragraphs: [
      "Body First UK (\"we\", \"us\") is a physiotherapy and wellness clinic at 38 High Street, Hampton Hill, London TW12 1PD. We are the data controller for the personal information described in this policy. You can contact us at info@bodyfirst.uk or 020 3818 1238.",
    ],
  },
  {
    heading: "Information We Collect",
    paragraphs: [
      "We collect information you give us when you book or attend an appointment, contact us, or use our booking portal: your name, contact details, date of birth, and relevant health information needed to assess and treat you safely.",
      "We may also collect information from your insurer or referring clinician where you ask us to bill them, and basic technical information (such as cookies and analytics data) when you use this website.",
    ],
  },
  {
    heading: "How We Use Your Information",
    paragraphs: [
      "We use your information to provide your treatment, manage appointments, take payment, and communicate with you about your care. Health information is used only for your care and is handled in line with our professional obligations as HCPC-registered clinicians.",
      "Our legal bases include performing our contract with you, complying with legal and professional record-keeping duties, and — for health data — providing health care under the responsibility of regulated professionals.",
    ],
  },
  {
    heading: "Who We Share It With",
    paragraphs: [
      "We share information only where necessary: with your insurer if you ask us to bill them, with other healthcare professionals involved in your care (with your knowledge), and with service providers who run our booking and IT systems under contract. We never sell your personal information.",
    ],
  },
  {
    heading: "How Long We Keep It",
    paragraphs: [
      "Clinical records are kept for the periods required by law and professional guidance (generally at least 8 years after your last treatment, and longer for children). Contact and enquiry information is kept only as long as needed for the purpose it was collected.",
    ],
  },
  {
    heading: "Your Rights",
    paragraphs: [
      "Under UK data protection law you have rights to access your information, have it corrected, and in some circumstances to have it erased, restricted or transferred, and to object to its use. To exercise any right, contact info@bodyfirst.uk. You can also complain to the Information Commissioner's Office (ico.org.uk) if you are unhappy with how we handle your information.",
    ],
  },
  {
    heading: "Cookies",
    paragraphs: [
      "This website uses cookies and similar technologies to make the site work and to understand how visitors use it. You can control cookies through your browser settings.",
    ],
  },
];

const LegalPage = ({ kind }: { kind: "terms" | "privacy" }) => {
  const isTerms = kind === "terms";
  const sections = isTerms ? termsSections : privacySections;
  const title = isTerms ? "Terms & Conditions" : "Privacy Policy";

  return (
    <div className="min-h-screen bg-transparent">
      <SEO
        title={`${title} | Body First UK`}
        description={
          isTerms
            ? "Terms and conditions for appointments, payments and cancellations at Body First UK physiotherapy clinic, Hampton Hill, London."
            : "How Body First UK, Hampton Hill, collects, uses and protects your personal and health information. Read our privacy policy."
        }
        canonical={`https://bodyfirst.uk/${isTerms ? "terms" : "privacy"}`}
      />
      <section className="py-20">
        <div className="container px-4 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">{title}</h1>
          <p className="text-slate-500 mb-12">Body First UK · Last updated December 2026</p>
          {sections.map((s) => (
            <div key={s.heading} className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-3">{s.heading}</h2>
              {s.paragraphs.map((p, i) => (
                <p key={i} className="text-slate-600 leading-relaxed mb-3">
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default LegalPage;
