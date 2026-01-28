
export interface Project {
  id: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  problem: string;
  solution: string;
  features: string[];
  techStack: string[];
  thumbnail: string;
  liveLink: string;
  githubLink: string;
}

export interface SkillGroup {
  category: string;
  skills: { name: string; icon: string }[];
}
