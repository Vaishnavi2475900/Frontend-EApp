export interface Assessment {
  assessmentID: number;
  courseID: number;
  type: string;
  maxMarks: number;
  dueDate: Date;
  status: string;
}