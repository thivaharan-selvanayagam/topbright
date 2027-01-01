import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "@/app/globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { LanguageProvider } from "@/components/LanguageProvider";
import AnalyticsTracker from "@/components/AnalyticsTracker";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});
const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "Top Bright Academy | ICT Classes in Batticaloa, Grades 6–13",
    template: "%s | Top Bright Academy",
  },
  description:
    "Top Bright Academy offers online and physical ICT classes in Batticaloa and across Sri Lanka for Grades 6–13 with live sessions, past papers, and auto-marked exams.",
  keywords: [
    "Top Bright Academy",
    "ICT Classes in Batticaloa",
    "Online ICT Class",
    "Best Online ICT Class Sri Lanka",
    "topbright.lk",
    "O/L ICT Online Classes",
    "A/L ICT Online Classes",
    "Grade 6 ICT Online",
    "Grade 7 ICT Online",
    "Grade 8 ICT Online",
    "Grade 9 ICT Online",
    "Grade 10 ICT Online",
    "Grade 11 ICT Online",
    "Grade 12 ICT Online",
    "Grade 13 ICT Online",
    "Tamil Medium ICT Online Class",
    "English Medium ICT Online Class",
    "ICT Past Papers and Answers",
    "ICT MCQ Online Exam Portal",
    "ICT Model Papers Download",
    "Top Bright Student Portal",
    "மட்டக்களப்பு ICT வகுப்பு",
    "தமிழ் மூலம் ICT வகுப்பு",
    "O/L ICT தமிழ்",
    "A/L ICT தமிழ்",
    "இணைய ICT வகுப்பு இலங்கை",
  ],
  authors: [{ name: "Top Bright Academy" }],
  creator: "Top Bright Academy",
  publisher: "Top Bright Academy",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://topbright.lk"
  ),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Top Bright Academy | ICT Classes in Batticaloa, Grades 6–13",
    description:
      "Join online and physical ICT classes in Batticaloa for Grades 6–13 at Top Bright Academy (topbright.lk). Interactive lessons, MCQ quizzes, past papers, and unit notes.",
    siteName: "Top Bright Academy",
    locale: "en_LK",
    alternateLocale: ["ta_LK"],
    type: "website",
    url: "https://topbright.lk",
    images: [
      {
        url: "/cover.webp",
        width: 1200,
        height: 630,
        alt: "Top Bright Academy Cover Image",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Top Bright Academy | ICT Classes in Batticaloa, Grades 6–13",
    description:
      "Enroll in online and physical ICT classes for Grades 6–13 in Tamil & English Medium at Top Bright Academy (topbright.lk).",
    images: ["/cover.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    shortcut: "/icon.svg",
    apple: "/logo.jpeg",
  },
};

// Structured Data (JSON-LD) for Search Engines & AI Chatbot Indexing (GEO)
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": "https://topbright.lk/#organization",
      name: "Top Bright Academy",
  alternateName: [
    "TopBright Academy",
    "Top Bright ICT Academy",
    "TopBright Sri Lanka",
    "topbright.lk",
  ],
  disambiguatingDescription:
    "Top Bright Academy is an educational institution in Batticaloa, Sri Lanka providing secondary ICT tuition and online classes for Grades 6–13, founded by Lavanya (BICT Hons). Not affiliated with Topbright toys.",
  url: "https://topbright.lk",
  logo: "https://topbright.lk/icon.svg",
  image: "https://topbright.lk/cover.webp",
  description:
    "Top Bright Academy offers online and physical ICT classes in Batticaloa and across Sri Lanka for Grades 6 through 13 in Tamil and English Medium.",
  telephone: "+94714316092",
  email: "info@topbright.lk",
  sameAs: [
    "https://wa.me/94714316092",
    "https://www.facebook.com/topbrightacademy",
    "https://www.youtube.com/@topbrightacademy",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kallady",
    addressLocality: "Batticaloa",
    addressRegion: "Eastern Province",
    postalCode: "30000",
    addressCountry: "LK",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 7.7102,
    longitude: 81.7088,
  },
  founder: {
    "@type": "Person",
    name: "Lavanya",
    jobTitle: "Founder & Lead ICT Educator",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "University of Jaffna",
    },
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      name: "Bachelor of Information and Communication Technology (Honours)",
    },
  },
  knowsAbout: [
    "Information and Communication Technology",
    "Python Programming",
    "G.C.E. O/L ICT",
    "G.C.E. A/L ICT",
    "Database Management Systems",
    "Computer Networks",
    "Sri Lankan School Curriculum",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+94714316092",
    contactType: "admissions",
    availableLanguage: ["Tamil", "English"],
    areaServed: "LK",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Online & Physical ICT Courses",
    itemListElement: [
      {
        "@type": "Course",
        name: "Grade 6-9 Online ICT Classes",
        description: "Sri Lankan NIE Junior ICT syllabus: computer systems, Scratch, flowcharts, Tamil & English Medium.",
        provider: {
          "@type": "Organization",
          name: "Top Bright Academy",
          sameAs: "https://topbright.lk",
        },
      },
      {
        "@type": "Course",
        name: "O/L ICT Online Classes (Grade 10 & 11)",
        description: "Sri Lankan NIE G.C.E. O/L ICT syllabus: number systems, logic gates, DBMS, Pascal, HTML & past papers.",
        provider: {
          "@type": "Organization",
          name: "Top Bright Academy",
          sameAs: "https://topbright.lk",
        },
      },
      {
        "@type": "Course",
        name: "A/L ICT Online Classes (Grade 12 & 13)",
        description: "Sri Lankan NIE G.C.E. A/L ICT all 13 units: Python, SQL, IPv4 networking, PHP/MySQL, and IoT.",
        provider: {
          "@type": "Organization",
          name: "Top Bright Academy",
          sameAs: "https://topbright.lk",
        },
      },
    ],
  },
    },
    {
      "@type": "WebSite",
      "@id": "https://topbright.lk/#website",
      url: "https://topbright.lk",
      name: "Top Bright Academy",
      inLanguage: ["en", "ta"],
      publisher: {
        "@id": "https://topbright.lk/#organization",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="flex min-h-screen flex-col font-body bg-slate-950 text-white antialiased">
        <LanguageProvider>
          <AnalyticsTracker />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
        </LanguageProvider>
      </body>
    </html>
  );
}