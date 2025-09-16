
export interface Chapter {
  title: string;
  content: string;
}

export interface Book {
  title: string;
  summary: string;
  chapters: Chapter[];
}
