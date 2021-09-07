import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ErrorsComponent } from './errors.component';
import { ActivatedRoute } from '@angular/router';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

describe('ErrorsComponent', () => {
  let component: ErrorsComponent;
  const mockActivateRoute = {
    snapshot: {
      queryParams: {}
    }
  };
  let fixture: ComponentFixture<ErrorsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [TranslateModule.forRoot()],
      declarations: [ErrorsComponent],
      providers: [{ provide: ActivatedRoute, useValue: mockActivateRoute }],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ErrorsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
