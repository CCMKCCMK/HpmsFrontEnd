import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditSupportedServicesComponent } from './edit-supported-services.component';

describe('EditSupportedServicesComponent', () => {
  let component: EditSupportedServicesComponent;
  let fixture: ComponentFixture<EditSupportedServicesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditSupportedServicesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditSupportedServicesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
