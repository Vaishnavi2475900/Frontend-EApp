import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NotificationManagementComponent } from './notification-management.component';

describe('NotificationManagementComponent', () => {
  let component: NotificationManagementComponent;
  let fixture: ComponentFixture<NotificationManagementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NotificationManagementComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(NotificationManagementComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
