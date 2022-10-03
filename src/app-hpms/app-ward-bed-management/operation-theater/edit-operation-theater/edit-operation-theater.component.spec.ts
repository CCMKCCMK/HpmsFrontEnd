import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditOperationTheaterComponent } from './edit-operation-theater.component';

describe('EditOperationTheaterComponent', () => {
  let component: EditOperationTheaterComponent;
  let fixture: ComponentFixture<EditOperationTheaterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditOperationTheaterComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditOperationTheaterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
