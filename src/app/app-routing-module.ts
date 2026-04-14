import { NgModule } from '@angular/core';
import { Sidebar } from './admin-dashboard/sidebar/sidebar';
import { Header } from './admin-dashboard/header/header';

import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component/admin-dashboard.component';
import { RouterModule, Routes } from '@angular/router';
import { EnrollmentComponent } from './Features/enrollmentcomponent/enrollment.component';
import { AttendanceManagementComponent } from './Features/attendance-management.component/attendance-management.component';
import { ContentManagementComponent } from './Features/content-management.component/content-management.component';
import { AcademicReportAdminComponent } from './Features/academic-report-admin.component/academic-report-admin.component';
import{ ProgressManagementComponent } from './Features/progress-management.component/progress-management.component';
import { NotificationManagementComponent } from './Features/notification-management.component/notification-management.component';
import { AssessmentManagementComponent } from './Features/assessment-management.component/assessment-management.component';
import { SubmissionManagementComponent } from './Features/submission-management.component/submission-management.component';
import { CourseManagementComponent } from './Features/course-management.component/course-management.component';
import { ModuleManagementComponent } from './Features/module-management.component/module-management.component';
import { ProgramManagementComponent } from './Features/program-management.component/program-management.component';
import { StudentDashboardComponent } from './student-dashboard/student-dashboard.component/student-dashboard.component';
import { StudentAssessmentComponent } from './student-features/student-assessment.component/student-assessment.component';
import { StudentSubmissionComponent } from './student-features/student-submission.component/student-submission.component';
import { StudentCourseComponent } from './student-features/student-course.component/student-course.component';  

const routes: Routes = [
  
  {path: 'admin-dashboard', component: AdminDashboardComponent },
  {path: '', redirectTo: '/admin-dashboard', pathMatch: 'full' },
  {path: 'sidebar', component: Sidebar },
  {path: 'header', component: Header },
  { path: 'enrollment', component: EnrollmentComponent },
  { path: 'attendance', component: AttendanceManagementComponent },
  { path: 'content', component: ContentManagementComponent },
  { path: 'reports', component: AcademicReportAdminComponent },
  { path: 'progress', component: ProgressManagementComponent },
  { path: 'notifications', component: NotificationManagementComponent },
  { path: 'assessments', component: AssessmentManagementComponent },
  { path: 'submissions', component: SubmissionManagementComponent },
  { path: 'courses', component: CourseManagementComponent },
  { path: 'modules', component: ModuleManagementComponent },
  { path: 'programs', component: Sidebar},
  {path:'showprograms', component: ProgramManagementComponent },
{ path: 'student-dashboard', component: StudentDashboardComponent },
  {path: '', redirectTo: '/student-dashboard', pathMatch: 'full' },
  {path: 'student-assessment', component: StudentAssessmentComponent }, 
  {path: 'student-submission', component: StudentSubmissionComponent },
  {path: 'student-course', component: StudentCourseComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
