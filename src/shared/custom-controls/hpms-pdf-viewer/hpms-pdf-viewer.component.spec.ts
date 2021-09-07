import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { HpmsPdfViewerComponent } from './hpms-pdf-viewer.component';

describe('HpmsPdfViewerComponent', () => {
  let component: HpmsPdfViewerComponent;
  let fixture: ComponentFixture<HpmsPdfViewerComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ HpmsPdfViewerComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HpmsPdfViewerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
