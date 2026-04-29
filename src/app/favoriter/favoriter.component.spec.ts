import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FavoriterComponent } from './favoriter.component';

describe('FavoriterComponent', () => {
  let component: FavoriterComponent;
  let fixture: ComponentFixture<FavoriterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FavoriterComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FavoriterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
