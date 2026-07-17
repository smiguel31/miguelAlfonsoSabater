export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
}

export interface SkillCategory {
  title: string;
  skills: { name: string; level?: string }[];
}

export interface GraphicDesignProject {
  id: string;
  title: string;
  category: "Graphic Design" | "Marketing" | "Branding" | "Digital Painting" | "Chibi Art";
  imageUrl: string;
  description: string;
  tags: string[];
  imageGallery?: string[];
}


export interface WebProject {
  id: string;
  title: string;
  imageUrl: string;
  description: string;
  tags: string[];
  demoUrl: string;
  role: string;
  imageGallery?: string[];
}



export interface Certification {
  name: string;
  issuer: string;
}
