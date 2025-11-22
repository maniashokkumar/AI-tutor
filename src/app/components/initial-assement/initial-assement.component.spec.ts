import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InitialAssementComponent } from './initial-assement.component';

describe('InitialAssementComponent', () => {
  let component: InitialAssementComponent;
  let fixture: ComponentFixture<InitialAssementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InitialAssementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InitialAssementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
