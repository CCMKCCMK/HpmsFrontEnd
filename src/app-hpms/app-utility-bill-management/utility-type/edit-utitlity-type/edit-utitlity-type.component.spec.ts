import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditUtitlityTypeComponent } from './edit-utitlity-type.component';

describe('EditUtitlityTypeComponent', () => {
  let component: EditUtitlityTypeComponent;
  let fixture: ComponentFixture<EditUtitlityTypeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditUtitlityTypeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditUtitlityTypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
