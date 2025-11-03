import { Id } from "../convex/_generated/dataModel";

export type Todo = {
  _id: Id<"todos">;
  text: string;
  completed: boolean;
  order: number;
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
