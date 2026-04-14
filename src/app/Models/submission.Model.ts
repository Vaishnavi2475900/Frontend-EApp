export interface Submission {
  submissionID: number;
  assessmentID: number;
  studentID: number;
  submittedDate: Date;
  score: number;
  feedback: string;
}