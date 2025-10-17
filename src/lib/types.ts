export interface PersonalInfo {
  name: string;
  title: string;
  contact: {
    email: string;
    phone: string;
    address: string;
  };
  summary: string;
}

export interface Education {
  institution: string;
  degree: string;
  years: string;
  details: string;
}

export interface Experience {
  role: string;
  company: string;
  years: string;
  description: string;
}

export interface Achievement {
  title: string;
  year: string;
  description: string;
}

export interface Certification {
  name:string;
  issuer: string;
  year: string;
  verifyUrl: string;
}
