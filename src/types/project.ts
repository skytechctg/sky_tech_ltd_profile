export type Project = {
  id: number;
  title: string;
  category: string;
  description: string;
  tags: string[];
  gradient: string;
  monogram: string;
  year: string;
  featured?: boolean;
  demo?: boolean;
  url?: string;
  image?: string;
};
