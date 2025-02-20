import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditUtilityServicesComponent } from './edit-utility-services.component';

describe('EditUtilityServicesComponent', () => {
  let component: EditUtilityServicesComponent;
  let fixture: ComponentFixture<EditUtilityServicesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditUtilityServicesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditUtilityServicesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
