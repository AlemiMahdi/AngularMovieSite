import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TillToppenKnappComponent } from './till-toppen-knapp.component';

describe('TillToppenKnappComponent', () => {
  let component: TillToppenKnappComponent;
  let fixture: ComponentFixture<TillToppenKnappComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TillToppenKnappComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TillToppenKnappComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
