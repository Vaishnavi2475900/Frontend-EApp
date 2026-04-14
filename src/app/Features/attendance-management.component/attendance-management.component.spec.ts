import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AttendanceManagementComponent } from './attendance-management.component';

describe('AttendanceManagementComponent', () => {
  let component: AttendanceManagementComponent;
  let fixture: ComponentFixture<AttendanceManagementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AttendanceManagementComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AttendanceManagementComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
