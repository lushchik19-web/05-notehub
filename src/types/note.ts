export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  tag: NoteTag;
}

export type NoteTag = "Todo" | "Work" | "Personal" | "Meeting" | "Shopping";

// search: string;
// tag: string;
// page: number;
// perPage: number;
// sortBy: string;
// id: string;
