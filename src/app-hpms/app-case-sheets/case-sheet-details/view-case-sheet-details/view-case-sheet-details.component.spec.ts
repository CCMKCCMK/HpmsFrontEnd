import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewCaseSheetDetailsComponent } from './view-case-sheet-details.component';

describe('ViewCaseSheetDetailsComponent', () => {
  let component: ViewCaseSheetDetailsComponent;
  let fixture: ComponentFixture<ViewCaseSheetDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewCaseSheetDetailsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewCaseSheetDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
