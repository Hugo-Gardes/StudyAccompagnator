export interface Task {
  title: string;
  dueText: string;
  tagName: string;
  tagClass: string;
}

export interface DayTask extends Task {
  day: number;
}
