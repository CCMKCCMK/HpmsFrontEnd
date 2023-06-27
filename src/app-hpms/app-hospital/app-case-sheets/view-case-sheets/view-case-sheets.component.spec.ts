import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewCaseSheetsComponent } from './view-case-sheets.component';

describe('ViewCaseSheetsComponent', () => {
  let component: ViewCaseSheetsComponent;
  let fixture: ComponentFixture<ViewCaseSheetsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewCaseSheetsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewCaseSheetsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
