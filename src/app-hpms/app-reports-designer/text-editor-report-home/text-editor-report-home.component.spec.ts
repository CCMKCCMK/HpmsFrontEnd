import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextEditorReportHomeComponent } from './text-editor-report-home.component';

describe('TextEditorReportHomeComponent', () => {
  let component: TextEditorReportHomeComponent;
  let fixture: ComponentFixture<TextEditorReportHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TextEditorReportHomeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TextEditorReportHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
