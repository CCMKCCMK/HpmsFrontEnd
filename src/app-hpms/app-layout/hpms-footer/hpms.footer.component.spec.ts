import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { HpmsFooterComponent } from './hpms.footer.component';

describe('FooterComponent', () => {
  let component: HpmsFooterComponent;
  let fixture: ComponentFixture<HpmsFooterComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [HpmsFooterComponent]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HpmsFooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
