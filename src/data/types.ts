export interface CvData {
  lang: 'vi' | 'en';
  name: string;
  title: string;
  availability: string;
  summary: string;
  contact: { email: string; phone: string; zalo: string; address: string };
  products: { label: string; host: string }[];
  socials: { network: 'facebook' | 'x' | 'github'; label: string; href: string }[];
  ui: {
    help: string; projects: string; others: string; experience: string; education: string; tech: string; contact: string;
    problem: string; work: string; result: string; call: string;
    downloadCv: string; print: string; switchLang: string; langHref: string;
    metaDescription: string;
  };
  help: { title: string; text: string }[];
  projects: { name: string; org: string; period?: string; problem: string; work: string; result: string }[];
  otherProjects: string[];
  note: string;
  experience: { role: string; company: string; period: string; points: string[] }[];
  education: string[];
  skills: { group: string; items: string[] }[];
  pdf: string;
}
