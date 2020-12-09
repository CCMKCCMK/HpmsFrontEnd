import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { HpmsSidebarComponent } from './hpms.sidebar.component';

describe('SidebarComponent', () => {
  let component: HpmsSidebarComponent;
  let fixture: ComponentFixture<HpmsSidebarComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [HpmsSidebarComponent]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HpmsSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
