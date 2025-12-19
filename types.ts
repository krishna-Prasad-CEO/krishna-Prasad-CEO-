
export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  link: string;
  tech: string[];
}

export interface Skill {
  name: string;
  icon: string;
  category: 'Frontend' | 'Backend' | 'AI' | 'DevOps';
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  type: 'INTERNSHIP' | 'HACKATHON' | 'RESEARCH';
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  link?: string;
}
