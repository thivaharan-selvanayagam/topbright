export type BlogCta = {
  label: string;
  href: string;
  description: string;
};

export type BlogSection = {
  heading: string;
  body: string;
  bullets?: string[];
};

export type BlogFaq = {
  q: string;
  a: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  category:
    | "ICT Classes"
    | "O/L ICT"
    | "A/L ICT"
    | "Junior ICT"
    | "Exam Strategy";
  grade: string;
  readTime: string;
  publishedAt: string;
  keywords: string[];
  quickAnswer: string;
  sections: BlogSection[];
  faqs: BlogFaq[];
  ctaLinks: BlogCta[];
};
