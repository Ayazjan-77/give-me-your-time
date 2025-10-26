export interface Subject {
  name: string;
  tips: string[];
  learning_objectives: string[];
  assessment_methods: string[];
}

export interface Course {
  title: string;
  introduction: string;
  subjects: Subject[];
}