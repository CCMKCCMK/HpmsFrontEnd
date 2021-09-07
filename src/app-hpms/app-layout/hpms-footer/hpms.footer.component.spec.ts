import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { HpmsFooterComponent } from './hpms.footer.component';

describe('FooterComponent', () => {
  let component: HpmsFooterComponent;
  let fixture: ComponentFixture<HpmsFooterComponent>;

  beforeEach(waitForAsync(() => {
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
