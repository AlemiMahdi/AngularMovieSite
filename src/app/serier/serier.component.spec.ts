import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SerierComponent } from './serier.component';

describe('SerierComponent', () => {
  let component: SerierComponent;
  let fixture: ComponentFixture<SerierComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SerierComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SerierComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
