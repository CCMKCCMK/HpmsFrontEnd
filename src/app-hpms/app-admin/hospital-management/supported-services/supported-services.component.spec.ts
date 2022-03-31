import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SupportedServicesComponent } from './supported-services.component';

describe('SupportedServicesComponent', () => {
  let component: SupportedServicesComponent;
  let fixture: ComponentFixture<SupportedServicesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SupportedServicesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SupportedServicesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
