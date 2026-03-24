// types/index.ts
export type Task = {
  id: string;
  type: string;  
  date: string;
  done: boolean;
};

export type Pet = {
  id: string;
  name: string;
  type: string;
  age: number;
  image?: string | null;    
  tasks: Task[];
  details?: string;        
  defaultImage?: string;    
  breed?: string;
  gender?: string;
  weight?: number;
  vaccinations?: string;
  favoriteFood?: string;
  personality?: string;
  dateAdded?: string;
  
};