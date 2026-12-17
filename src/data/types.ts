export interface CvData {
  lang: 'vi' | 'en';
  name: string;
  title: string;
  summary: string;
  contact: { email: string; phone: string; address: string };
  products: { label: string; host: string }[];
  socials: { network: 'facebook' | 'x' | 'github'; label: string; href: string }[];
  ui: {
    experience: string; skills: string; projects: string; contact: string; others: string;
    downloadCv: string; print: string; switchLang: string; langHref: string;
    metaDescription: string;
    lanes: Record<'erp' | 'low' | 'rpa', string>;
    chip: string; contactCta: string; stats: { value?: string; label: string }[]; // no value = project count
    tiles: { featured: string; featuredSub: string; exp: string; skills: string; others: string };
  };
  experience: { role: string; company: string; period: string; points: string[] }[];
  skills: { group: string; items: string[] }[];
  projects: { name: string; lane: 'erp' | 'low' | 'rpa'; org: string; period: string; tech?: string; points: string[] }[];
  otherProjects: string[];
  note: string;
  pdf: string;
}
