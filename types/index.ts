// types/index.ts
export type Task = {
  id: string;
  type: string;   // <- allow any string
  date: string;
  done: boolean;
};

export type Pet = {
  id: string;
  name: string;
  type: string;
  age: number;
  image?: string | null;    // uploaded image URL
  tasks: Task[];
  details?: string;         // optional description
  defaultImage?: string;    // optional default image for UI
  breed?: string;
  gender?: string;
  weight?: number;
  vaccinations?: string;
  favoriteFood?: string;
  personality?: string;
  dateAdded?: string;
  
};