export interface SkillType {
  id: number;
  name: string;
  level: string;
  experience: string;
  description: string;
}

export interface StudentType {
  id: number;
  firstName: string;
  lastName: string;
  specialty: string;
  course: number;
  skills: SkillType[];
}
