import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component/admin-dashboard.component';
import { StudentDashboardComponent } from './student-dashboard/student-dashboard.component/student-dashboard.component';
import { Sidebar } from './admin-dashboard/sidebar/sidebar';
import { Header } from './admin-dashboard/header/header';

import { EnrollmentComponent } from './Features/enrollmentcomponent/enrollment.component';

import { FormsModule } from '@angular/forms';
import { AttendanceManagementComponent } from './Features/attendance-management.component/attendance-management.component';
import { ContentManagementComponent } from './Features/content-management.component/content-management.component';
import { AcademicReportAdminComponent } from './Features/academic-report-admin.component/academic-report-admin.component';
import { ProgressManagementComponent } from './Features/progress-management.component/progress-management.component';
import { NotificationManagementComponent } from './Features/notification-management.component/notification-management.component';
import { AssessmentManagementComponent } from './Features/assessment-management.component/assessment-management.component';
import { SubmissionManagementComponent } from './Features/submission-management.component/submission-management.component';
import { CourseManagementComponent } from './Features/course-management.component/course-management.component';
import { ModuleManagementComponent } from './Features/module-management.component/module-management.component';
import { ProgramManagementComponent } from './Features/program-management.component/program-management.component';

import { StudentAssessmentComponent } from './student-features/student-assessment.component/student-assessment.component';
import { StudentSubmissionComponent } from './student-features/student-submission.component/student-submission.component';
import { StudentCourseComponent } from './student-features/student-course.component/student-course.component';

@NgModule({
  declarations: [
    App,
    AdminDashboardComponent,

    EnrollmentComponent,
    AttendanceManagementComponent,
    ContentManagementComponent,
    AcademicReportAdminComponent,
    ProgressManagementComponent,
    NotificationManagementComponent,
    AssessmentManagementComponent,
    SubmissionManagementComponent,
    CourseManagementComponent,
    ModuleManagementComponent,
    ProgramManagementComponent,
    Sidebar,
    Header,
    StudentDashboardComponent,
    StudentAssessmentComponent,
    StudentSubmissionComponent,
    StudentCourseComponent,
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule, HttpClientModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
