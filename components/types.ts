export type Todo = {
  id: string;
  text: string;
  completed: boolean;
};

export type Filter = 'All' | 'Active' | 'Completed';

export type Theme = {
  bg: string;
  card: string;
  text: string;
  muted: string;
  border: string;
  placeholder: string;
  icon: string;
};
