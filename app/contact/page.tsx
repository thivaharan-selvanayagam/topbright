import type { Metadata } from "next";
import settings from "@/data/settings.json";
import ContactForm from "@/components/ContactForm";
import { T } from "@/components/LocalizedText";

export const metadata: Metadata = {
  title: "Contact & ICT Admissions in Batticaloa",
  description:
    "Contact Top Bright Academy in Batticaloa. Inquire about ICT class admissions, schedules, or online portal access via WhatsApp, phone, or direct email.",
  alternates: {
    canonical: "/contact",
  },
};

function PhoneIcon() {
  return (
    <svg className="w-5 h-5 text-[#f0822b]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.826-1.47-5.114-3.758-6.584-6.584l1.293-.97c.362-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg className="w-5 h-5 fill-current text-[#27c93f]" viewBox="0 0 24 24">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg className="w-5 h-5 text-[#8a00c2]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg className="w-5 h-5 text-[#f0822b]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
  );
}

const contactFaqs = [
  {
    q: "How can I enroll a student at Top Bright Academy?",
    a: "You can enroll directly through our online enrollment page (/enroll), by messaging us on WhatsApp (+94 71 431 6092), calling directly, or submitting the contact form on this page. Our admissions desk will confirm batch schedules and send registration details.",
  },
  {
    q: "Are admissions open for both physical and online classes?",
    a: "Yes, we accept new student registrations for in-person physical classes at Kallady, Batticaloa, as well as live interactive online batches for students across Sri Lanka.",
  },
  {
    q: "What are the visiting hours for the Kallady, Batticaloa center?",
    a: "Parents and students can visit our physical center on Saturdays and Sundays between 8:00 AM and 6:00 PM, or schedule a weekday appointment via WhatsApp.",
  },
  {
    q: "What payment options are supported for monthly course fees?",
    a: "We support direct commercial bank transfers, online banking transfers, and cash payments during physical class sessions in Batticaloa.",
  },
];

export default function ContactPage() {
  const contactJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": "https://topbright.lk/contact",
        name: "Contact Top Bright Academy",
        url: "https://topbright.lk/contact",
        description:
          "Contact information, WhatsApp inquiries, ICT student admissions, and campus location for Top Bright Academy in Batticaloa, Sri Lanka.",
        mainEntity: {
          "@type": "EducationalOrganization",
          name: "Top Bright Academy",
          telephone: "+94714316092",
          email: "info@topbright.lk",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Kallady",
            addressLocality: "Batticaloa",
            addressCountry: "LK",
          },
          sameAs: [
            "https://wa.me/94714316092",
            "https://www.facebook.com/topbrightacademy",
            "https://www.youtube.com/@topbrightacademy",
          ],
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://topbright.lk/contact#faq",
        mainEntity: contactFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white select-none relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      {/* Background Lighting Elements */}
      <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-[#8a00c2]/20 blur-[150px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-[#f0822b]/15 blur-[150px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative z-10">
        
        {/* TOP HERO HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8a00c2]/40 bg-[#8a00c2]/20 px-4 py-1.5 text-xs font-mono font-bold tracking-widest text-purple-200 uppercase shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#f0822b] animate-ping" />
            <T en="Admissions & Support" ta="பதிவு & உதவி மையம்" />
          </span>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight uppercase leading-tight">
            <T en="Connect With" ta="தொடர்பு கொள்ளுங்கள் —" /> <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-[#8a00c2] via-purple-300 to-[#f0822b] bg-clip-text text-transparent">
              Top Bright Academy
            </span>
          </h1>
          <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed font-medium">
            <T
              en="Get in touch with Top Bright Academy for ICT student admissions, course enrollment inquiries, timetable scheduling, and technical portal support via WhatsApp, direct phone, or email."
              ta="ICT வகுப்புப் பதிவு, நேர அட்டவணை மற்றும் மாணவர் இணையத்தள உதவிக்கு WhatsApp, நேரடி தொலைபேசி அல்லது மின்னஞ்சல் மூலம் Top Bright Academy ஐத் தொடர்பு கொள்ளுங்கள்."
            />
          </p>
        </div>

        {/* MAIN SPLIT LAYOUT */}
        <div className="grid gap-8 lg:grid-cols-12 items-stretch">
          
          {/* LEFT COLUMN: UNIFIED CONTACT PANEL (5 COLS) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-white mb-4">
                Contact Channels &amp; Direct Support
              </h2>
              <p className="text-xs text-slate-400 mb-6">
                Reach out across our official communication lines for admissions and student assistance.
              </p>
            </div>
            
            <ul className="space-y-4 list-none p-0 m-0">
              {/* WHATSAPP ACTION CARD */}
              <li>
                <div className="relative overflow-hidden rounded-2xl border border-emerald-500/30 bg-slate-900/90 p-6 sm:p-7 shadow-2xl transition-all duration-300 hover:border-emerald-500/60">
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 uppercase tracking-wider">
                      <WhatsAppIcon />
                      Instant Messaging
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">Daily 8 AM – 9 PM</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">WhatsApp Inquiry</h3>
                  <p className="text-xs text-slate-300 font-medium mt-1">Get immediate responses regarding fees, batch times, and study tutes.</p>
                  
                  <a
                    href={`https://wa.me/${settings.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 flex items-center justify-center gap-2.5 w-full rounded-xl bg-[#27c93f] px-6 py-3.5 text-xs font-extrabold text-slate-950 shadow-lg shadow-[#27c93f]/20 transition-all hover:bg-[#22b538] hover:scale-[1.02]"
                  >
                    <WhatsAppIcon />
                    <span>Chat Directly on WhatsApp</span>
                  </a>
                </div>
              </li>

              {/* PHONE CARD */}
              <li>
                <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 sm:p-7 shadow-xl transition-all duration-300 hover:border-[#f0822b]/50 hover:bg-slate-900">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f0822b]/10 border border-[#f0822b]/20">
                      <PhoneIcon />
                    </div>
                    <div>
                      <h4 className="font-display text-sm font-bold text-white">Direct Phone Call</h4>
                      <p className="text-[11px] text-slate-400 font-medium">Speak with Lavanya Teacher</p>
                    </div>
                  </div>
                  <a 
                    href={`tel:+${settings.whatsapp}`} 
                    className="mt-2 block font-mono text-lg sm:text-xl font-extrabold text-[#f0822b] hover:underline"
                  >
                    {settings.phone}
                  </a>
                </div>
              </li>

              {/* LOCATION CARD */}
              <li>
                <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 sm:p-7 shadow-xl transition-all duration-300 hover:border-[#8a00c2]/50 hover:bg-slate-900">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#8a00c2]/10 border border-[#8a00c2]/20">
                      <MapPinIcon />
                    </div>
                    <div>
                      <h4 className="font-display text-sm font-bold text-white">Academy Location</h4>
                      <p className="text-[11px] text-slate-400 font-medium">Batticaloa, Sri Lanka</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-200 font-semibold leading-relaxed">{settings.address}</p>
                </div>
              </li>

              {/* EMAIL CARD */}
              <li>
                <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 sm:p-7 shadow-xl transition-all duration-300 hover:border-[#f0822b]/50 hover:bg-slate-900">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f0822b]/10 border border-[#f0822b]/20">
                      <MailIcon />
                    </div>
                    <div>
                      <h4 className="font-display text-sm font-bold text-white">Email Address</h4>
                      <a 
                        href={`mailto:${settings.email}`} 
                        className="font-mono text-xs font-bold text-[#f0822b] hover:underline"
                      >
                        {settings.email}
                      </a>
                    </div>
                  </div>
                </div>
              </li>
            </ul>

          </div>

          {/* RIGHT COLUMN: HIGH-CONTRAST FORM CONTAINER (7 COLS) */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-purple-500/30 bg-slate-900/90 p-6 sm:p-8 shadow-2xl backdrop-blur-md relative overflow-hidden">
            <div>
              <div className="mb-6 pb-4 border-b border-white/10 flex items-center justify-between">
                <div>
                  <h2 className="font-display text-xl font-bold text-white uppercase tracking-wider">Send A Message</h2>
                  <p className="text-xs text-slate-400 font-medium mt-1">Complete the form below and we will respond promptly.</p>
                </div>
                <span className="hidden sm:inline-block font-mono text-[10px] font-bold text-[#8a00c2] bg-[#8a00c2]/20 px-3 py-1 rounded-full border border-[#8a00c2]/30 uppercase tracking-widest">
                  Quick Form
                </span>
              </div>

              {/* Form Component */}
              <ContactForm whatsapp={settings.whatsapp} />
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>Top Bright Academy</span>
              <span className="text-[#f0822b] font-bold">Batticaloa &amp; Online</span>
            </div>
          </div>

        </div>

        {/* SECTION: SUPPORT CHANNELS & OPERATING HOURS (TABLE) */}
        <div className="mt-16 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/80 shadow-2xl">
          <div className="border-b border-white/10 bg-white/5 px-6 py-4">
            <h2 className="font-display text-lg font-bold text-white uppercase tracking-wider">
              Admissions &amp; Support Channels Directory
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Official contact methods, operating hours, and average response times.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-slate-950 font-mono text-[11px] uppercase tracking-wider text-[#f0822b]">
                  <th scope="col" className="py-3.5 px-4 sm:px-6">Channel</th>
                  <th scope="col" className="py-3.5 px-4 sm:px-6">Contact Detail</th>
                  <th scope="col" className="py-3.5 px-4 sm:px-6">Operating Hours</th>
                  <th scope="col" className="py-3.5 px-4 sm:px-6">Average Response</th>
                  <th scope="col" className="py-3.5 px-4 sm:px-6">Best For</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-300">
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 sm:px-6 font-bold text-white whitespace-nowrap">WhatsApp Desk</td>
                  <td className="py-4 px-4 sm:px-6 font-mono text-[#27c93f] whitespace-nowrap">+94 71 431 6092</td>
                  <td className="py-4 px-4 sm:px-6 whitespace-nowrap">Daily: 8 AM – 9 PM</td>
                  <td className="py-4 px-4 sm:px-6 text-emerald-400 font-semibold whitespace-nowrap">Same Day (Usually 1–2 hrs)</td>
                  <td className="py-4 px-4 sm:px-6">Batch admission inquiries, fee slips &amp; portal login help</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 sm:px-6 font-bold text-white whitespace-nowrap">Direct Phone Call</td>
                  <td className="py-4 px-4 sm:px-6 font-mono text-[#f0822b] whitespace-nowrap">+94 71 431 6092</td>
                  <td className="py-4 px-4 sm:px-6 whitespace-nowrap">8:00 AM – 8:00 PM</td>
                  <td className="py-4 px-4 sm:px-6 text-emerald-400 font-semibold whitespace-nowrap">During Call Hours</td>
                  <td className="py-4 px-4 sm:px-6">Direct academic discussion with Lavanya Teacher</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 sm:px-6 font-bold text-white whitespace-nowrap">Kallady Campus</td>
                  <td className="py-4 px-4 sm:px-6 whitespace-nowrap">Kallady, Batticaloa</td>
                  <td className="py-4 px-4 sm:px-6 whitespace-nowrap">Sat &amp; Sun: 8 AM – 6 PM</td>
                  <td className="py-4 px-4 sm:px-6 text-emerald-400 font-semibold whitespace-nowrap">In-Person</td>
                  <td className="py-4 px-4 sm:px-6">Physical classroom sessions &amp; textbook/tute collection</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 sm:px-6 font-bold text-white whitespace-nowrap">Official Email</td>
                  <td className="py-4 px-4 sm:px-6 font-mono text-purple-300 whitespace-nowrap">info@topbright.lk</td>
                  <td className="py-4 px-4 sm:px-6 whitespace-nowrap">Monday – Friday</td>
                  <td className="py-4 px-4 sm:px-6 text-emerald-400 font-semibold whitespace-nowrap">Within 24 Hours</td>
                  <td className="py-4 px-4 sm:px-6">Formal academic records &amp; institutional verifications</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* SECTION: ADMISSIONS FREQUENTLY ASKED QUESTIONS */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#f0822b]">
              Admissions FAQ
            </span>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-white uppercase">
              Frequently Asked Admissions Questions
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-400">
              Find quick answers regarding our admission process, payment methods, and batch schedules.
            </p>
          </div>

          <div className="space-y-4">
            {contactFaqs.map((faq, idx) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-white/10 bg-slate-900/80 p-5 transition-all duration-300 hover:border-purple-500/40"
                open={idx === 0}
              >
                <summary className="flex cursor-pointer items-center justify-between font-display text-sm sm:text-base font-bold text-white group-hover:text-[#f0822b]">
                  <span>{faq.q}</span>
                  <span className="ml-4 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 font-mono text-xs text-[#f0822b] transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-300 font-medium">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
