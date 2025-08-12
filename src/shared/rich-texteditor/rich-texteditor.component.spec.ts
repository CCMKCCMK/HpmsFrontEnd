import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { QuillModule } from 'ngx-quill';
import * as pdfMake from 'pdfmake/build/pdfmake';

import { RichTexteditorComponent } from './rich-texteditor.component';

describe('RichTexteditorComponent', () => {
  let component: RichTexteditorComponent;
  let fixture: ComponentFixture<RichTexteditorComponent>;
  // Spy for the pdfMake library
  let pdfMakeSpy: jasmine.SpyObj<any>;

  beforeEach(async () => {
    // Create a spy object with the methods we want to track
    const pdfSpy = jasmine.createSpyObj('pdfMake', {
      createPdf: jasmine.createSpyObj('createPdf', ['download'])
    });

    await TestBed.configureTestingModule({
      declarations: [RichTexteditorComponent],
      imports: [
        ReactiveFormsModule, // Needed for FormGroup and FormControl
        QuillModule.forRoot() // Needed for ngx-quill editor
      ],
      providers: [{ provide: pdfMake, useValue: pdfSpy }]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RichTexteditorComponent);
    component = fixture.componentInstance;
    pdfMakeSpy = TestBed.inject(pdfMake) as jasmine.SpyObj<any>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not call exportToPdf if content is empty', () => {
    component.form.controls['editorContent'].setValue('');
    component.exportToPdf();
    expect(pdfMakeSpy.createPdf).not.toHaveBeenCalled();
  });

  it('should call exportToPdf with content', () => {
    const testHtml = '<p>Hello World</p>';
    component.form.controls['editorContent'].setValue(testHtml);
    component.exportToPdf();
    expect(pdfMakeSpy.createPdf).toHaveBeenCalled();
    // We can also check that the download function was called on the created PDF object
    expect(pdfMakeSpy.createPdf.calls.mostRecent().returnValue.download).toHaveBeenCalled();
  });

  it('should set editor content when htmlContent input is set', () => {
    const testHtml = '<h1>Test Content</h1>';
    component.htmlContent = testHtml;
    expect(component.form.controls['editorContent'].value).toBe(testHtml);
  });
});
