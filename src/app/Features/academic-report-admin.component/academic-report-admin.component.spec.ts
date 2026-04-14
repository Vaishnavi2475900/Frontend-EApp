import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AcademicReportAdminComponent } from './academic-report-admin.component';

describe('AcademicReportAdminComponent', () => {
  let component: AcademicReportAdminComponent;
  let fixture: ComponentFixture<AcademicReportAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AcademicReportAdminComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AcademicReportAdminComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
